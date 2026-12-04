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
from homeassistant.core import callback
from homeassistant.helpers import config_validation as cv, trigger
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.helpers.template import Template

DOMAIN = "modern_shutter_lab"
LOG = logging.getLogger(__name__)
CONFIG_SCHEMA = cv.empty_config_schema(DOMAIN)
FIELDS = {vol.Required("dashboard"): str, vol.Required("owner"): str, vol.Required("cover"): cv.entity_id}


def count_owners(node, owner, cover):
    if isinstance(node, list):
        return sum(count_owners(child, owner, cover) for child in node)
    if not isinstance(node, dict):
        return 0
    if node.get("type") == "custom:modern-shutter-lab" and node.get("lab_id") == owner:
        entities = node.get("entities") or [node.get("entity")]
        return sum((item.get("entity") if isinstance(item, dict) else item) == cover for item in entities)
    return sum(count_owners(child, owner, cover) for child in node.values())


class Rules:
    def __init__(self, hass):
        self.hass = hass
        self.store = Store(hass, 1, DOMAIN)
        self.records = {}
        self.listeners = {}
        self.lock = asyncio.Lock()

    async def owner_count(self, item):
        data = self.hass.data[getattr(lovelace, "LOVELACE_DATA", "lovelace")]
        dashboards = data["dashboards"] if isinstance(data, dict) else data.dashboards
        path = item["dashboard"]
        board = dashboards.get(path) or (dashboards.get(None) if path == "lovelace" else None)
        if board is None:
            return 0
        try:
            config = await board.async_load(False)
        except lovelace.ConfigNotFound:
            return 0
        return count_owners(config, item["owner"], item["cover"])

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
        if not plan["triggers"]:
            return lambda: None
        configs = await trigger.async_validate_trigger_config(self.hass, cv.TRIGGER_SCHEMA(deepcopy(plan["triggers"])))

        async def run(variables, context=None):
            name = variables["trigger"]["id"]
            async with self.lock:
                if self.records.get(key) is not record or key not in self.listeners:
                    return
                if name == "shade" and record["active"] or name == "shade_end" and not record["active"]:
                    return
                if not conditions[name].async_render(variables, parse_result=True):
                    return
                choice = plan["choices"][name]
                if choice["service"]:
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
                    owners = await self.owner_count(record)
                    if owners == 0:
                        self.detach(key)
                        kept = {k:v for k,v in self.records.items() if k != key}
                        await self.store.async_save(kept)
                        self.records = kept
                    elif owners > 1:
                        self.detach(key)
                    elif key not in self.listeners:
                        self.listeners[key] = await self.prepare(key, record)
                except Exception:
                    LOG.exception("Could not reconcile local card %s", key)

    async def handle(self, msg):
        key = "|".join(msg[field] for field in ("dashboard","owner","cover"))
        async with self.lock:
            count = await self.owner_count(msg)
            if count != 1:
                return None, "owner_duplicate" if count else "owner_missing"
            old = self.records.get(key, {})
            revision = old.get("revision", 0)
            if msg["type"].endswith("/save"):
                if revision != msg["revision"]:
                    return None, "conflict"
                record = {field: msg[field] for field in ("dashboard","owner","cover","rules","plan")}
                record.update(revision=revision+1, active=bool(old.get("active") and msg["rules"].get("shade")))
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
