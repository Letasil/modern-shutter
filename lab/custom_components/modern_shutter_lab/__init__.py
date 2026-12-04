"""Dashboard-owned rules for the local Modern Shutter Lab card."""
import asyncio
from copy import deepcopy
from datetime import timedelta
import logging
import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.components.lovelace import const as lovelace
from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.auth.permissions.const import POLICY_READ
from homeassistant.core import callback, valid_entity_id
from homeassistant.helpers import config_validation as cv, trigger
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.helpers.template import Template

DOMAIN = "modern_shutter_lab"
LOG = logging.getLogger(__name__)
CONFIG_SCHEMA = cv.empty_config_schema(DOMAIN)
FIELDS = {vol.Required("dashboard"): str, vol.Required("owner"): str, vol.Required("cover"): cv.entity_id}


def owner_configs(node, owner, cover):
    if isinstance(node, list):
        for child in node:
            yield from owner_configs(child, owner, cover)
    elif isinstance(node, dict):
        if node.get("type") == "custom:modern-shutter-lab" and node.get("lab_id") == owner:
            for item in node.get("entities") or [node.get("entity")]:
                config = {**node, **(item if isinstance(item, dict) else {"entity": item})}
                if config.get("entity") == cover:
                    yield config
        else:
            for child in node.values():
                yield from owner_configs(child, owner, cover)


def guard_sensor(config):
    if not config.get("block_close_if_open"):
        return None
    sensor = config.get("window_sensor")
    if not isinstance(sensor, str) or not sensor.startswith("binary_sensor.") or not valid_entity_id(sensor):
        return ""
    return sensor


def permits_move(hass, sensor, cover, service, position):
    if sensor is None or sensor and hass.states.is_state(sensor, "off"):
        return True
    if service == "close_cover":
        return False
    if service != "set_cover_position" or position == 100:
        return True
    state = hass.states.get(cover)
    current = state.attributes.get("current_position") if state and state.state not in ("unknown", "unavailable") else None
    return type(current) in (float, int) and type(position) in (float, int) and 0 <= current <= position <= 100


class Rules:
    def __init__(self, hass):
        self.hass = hass
        self.store = Store(hass, 1, DOMAIN)
        self.records = {}
        self.listeners = {}
        self.lock = asyncio.Lock()

    async def owners(self, item):
        data = self.hass.data[getattr(lovelace, "LOVELACE_DATA", "lovelace")]
        dashboards = data["dashboards"] if isinstance(data, dict) else data.dashboards
        path = item["dashboard"]
        board = dashboards.get(path) or (dashboards.get(None) if path == "lovelace" else None)
        if board is None:
            return []
        try:
            config = await board.async_load(False)
        except lovelace.ConfigNotFound:
            return []
        return list(owner_configs(config, item["owner"], item["cover"]))

    def detach(self, key):
        remove = self.listeners.pop(key, None)
        if remove:
            remove()

    async def prepare(self, key, record):
        plan = record["plan"]
        conditions = {name: Template(choice["when"], self.hass) for name, choice in plan["choices"].items()}
        for name, condition in conditions.items():
            condition.ensure_valid()
            if plan["choices"][name]["service"] not in (None, "open_cover", "close_cover", "set_cover_position"):
                raise ValueError("Invalid cover service")
        configs = deepcopy(plan["triggers"])
        sensor = record.get("window_guard")
        if sensor is not None:
            contact = f"not is_state('{sensor}','off')" if sensor else "true"
            expr = f"is_state('{record['cover']}','closing') and {contact}"
            configs.append({"trigger": "template", "value_template": "{{ "+expr+" }}", "id": "window_guard_stop"})
        if not configs:
            return lambda: None
        configs = await trigger.async_validate_trigger_config(self.hass, cv.TRIGGER_SCHEMA(configs))

        async def run(variables, context=None):
            name = variables["trigger"]["id"]
            async with self.lock:
                if self.records.get(key) is not record or key not in self.listeners:
                    return
                owners = await self.owners(record)
                if len(owners) != 1:
                    return
                sensor = guard_sensor(owners[0])
                if name == "window_guard_stop":
                    cover = self.hass.states.get(record["cover"])
                    if (sensor is not None and not (sensor and self.hass.states.is_state(sensor, "off"))
                            and cover and cover.state == "closing" and cover.attributes.get("supported_features", 0) & 8):
                        await self.hass.services.async_call("cover", "stop_cover", {"entity_id": record["cover"]}, blocking=True, context=context)
                    return
                if name == "shade" and record["active"] or name == "shade_end" and not record["active"]:
                    return
                if not conditions[name].async_render(variables, parse_result=True):
                    return
                choice = plan["choices"][name]
                if choice["service"]:
                    if not permits_move(self.hass, sensor, record["cover"], choice["service"], choice["data"].get("position")):
                        return
                    await self.hass.services.async_call("cover", choice["service"], {
                        **choice["data"], "entity_id": record["cover"]
                    }, blocking=True, context=context)
                active = name == "shade"
                if active != record["active"]:
                    record["active"] = active
                    await self.store.async_save(self.records)
        remove = await trigger.async_initialize_triggers(self.hass, configs, run, DOMAIN, key, LOG.log)
        if remove is None:
            raise ValueError("Could not attach triggers")
        if record.get("active") and "shade_end" in conditions:
            self.hass.async_create_task(run({"trigger":{"id":"shade_end"}}))
        return remove

    async def reconcile(self, *_):
        async with self.lock:
            for key, record in list(self.records.items()):
                try:
                    owners = await self.owners(record)
                    if not owners:
                        self.detach(key)
                        kept = {k:v for k,v in self.records.items() if k != key}
                        await self.store.async_save(kept)
                        self.records = kept
                    elif len(owners) > 1:
                        self.detach(key)
                    elif key not in self.listeners or record.get("window_guard") != guard_sensor(owners[0]):
                        self.detach(key)
                        record["window_guard"] = guard_sensor(owners[0])
                        self.listeners[key] = await self.prepare(key, record)
                except Exception:
                    LOG.exception("Could not reconcile local card %s", key)

    async def handle(self, msg):
        key = "|".join(msg[field] for field in ("dashboard","owner","cover"))
        async with self.lock:
            owners = await self.owners(msg)
            count = len(owners)
            if count != 1:
                return None, "owner_duplicate" if count else "owner_missing"
            old = self.records.get(key, {})
            revision = old.get("revision", 0)
            if msg["type"].endswith("/save"):
                if revision != msg["revision"]:
                    return None, "conflict"
                record = {field: msg[field] for field in ("dashboard","owner","cover","rules","plan")}
                record.update(window_guard=guard_sensor(owners[0]), revision=revision+1, active=bool(old.get("active") and msg["rules"].get("shade")))
                remove = await self.prepare(key, record)
                try:
                    await self.store.async_save({**self.records, key:record})
                except Exception:
                    remove()
                    raise
                self.detach(key)
                self.records[key] = record
                self.listeners[key] = remove
                old = record
            return {"rules":old.get("rules", {}), "revision":old.get("revision", 0)}, None


async def answer(hass, connection, msg):
    try:
        result, error = await hass.data[DOMAIN].handle(msg)
        if error:
            connection.send_error(msg["id"], error, error)
        else:
            connection.send_result(msg["id"], result)
    except Exception:
        LOG.exception("Local card request failed")
        connection.send_error(msg["id"], "invalid_rule", "invalid_rule")


@websocket_api.websocket_command({vol.Required("type"):DOMAIN+"/read", **FIELDS})
@websocket_api.require_admin
@websocket_api.async_response
async def read_rules(hass, connection, msg):
    await answer(hass, connection, msg)


@websocket_api.websocket_command({vol.Required("type"):DOMAIN+"/save", **FIELDS, vol.Required("rules"):dict,
                                  vol.Required("plan"):dict, vol.Required("revision"):int})
@websocket_api.require_admin
@websocket_api.async_response
async def save_rules(hass, connection, msg):
    await answer(hass, connection, msg)


@websocket_api.websocket_command({vol.Required("type"):DOMAIN+"/appearance", **FIELDS})
@callback
def appearance(hass, connection, msg):
    if not connection.user.permissions.check_entity(msg["cover"], POLICY_READ):
        connection.send_error(msg["id"], "unauthorized", "unauthorized")
        return
    key = "|".join(msg[field] for field in ("dashboard","owner","cover"))
    rules = hass.data[DOMAIN].records.get(key, {}).get("rules", {})
    connection.send_result(msg["id"], {"appearance": rules.get("appearance", {}),
                                       "active": bool(rules.get("enabled") or rules.get("shade"))})


async def async_setup(hass, config):
    manager = Rules(hass)
    manager.records = await manager.store.async_load() or {}
    hass.data[DOMAIN] = manager
    websocket_api.async_register_command(hass, read_rules)
    websocket_api.async_register_command(hass, save_rules)
    websocket_api.async_register_command(hass, appearance)
    hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, manager.reconcile)
    hass.bus.async_listen(lovelace.EVENT_LOVELACE_UPDATED, manager.reconcile)
    async_track_time_interval(hass, manager.reconcile, timedelta(minutes=2))
    return True
