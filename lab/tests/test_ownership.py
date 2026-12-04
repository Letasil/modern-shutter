"""Contract tests with in-memory HA dependencies. No HA server is contacted."""
import asyncio
import importlib.util
import pathlib
import sys
import unittest
from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock, patch

def load_lab():
    path = pathlib.Path(__file__).resolve().parents[1] / "custom_components/modern_shutter_lab/__init__.py"
    spec = importlib.util.spec_from_file_location("test_lab_component", path)
    lab = importlib.util.module_from_spec(spec)
    deps = {name:MagicMock() for name in [
        "voluptuous","homeassistant","homeassistant.components","homeassistant.components.lovelace",
        "homeassistant.const","homeassistant.core","homeassistant.auth","homeassistant.auth.permissions","homeassistant.auth.permissions.const",
        "homeassistant.helpers","homeassistant.helpers.event","homeassistant.helpers.storage","homeassistant.helpers.template"
    ]}
    with patch.dict(sys.modules, deps):
        spec.loader.exec_module(lab)
    return lab


class OwnershipTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.lab = load_lab()
        self.board = SimpleNamespace(async_load=AsyncMock())
        self.hass = SimpleNamespace(data={"lovelace":{"dashboards":{None:self.board}}},
                                    services=SimpleNamespace(async_call=AsyncMock()))
        self.lab.lovelace = SimpleNamespace(ConfigNotFound=KeyError)
        self.rules = self.lab.Rules(self.hass)
        self.rules.store = SimpleNamespace(async_save=AsyncMock())
        self.card = {"type":"custom:modern-shutter-lab","lab_id":"tile","entity":"cover.office"}
        self.board.async_load.return_value={"views":[{"cards":[self.card]}]}
        self.base={"type":"modern_shutter_lab/save","dashboard":"lovelace","owner":"tile","cover":"cover.office",
                   "revision":0,"rules":{"shade":True},
                   "plan":{"triggers":[{"trigger":"template"}],"choices":{
                       "shade":{"when":"true","service":"set_cover_position","data":{"position":40}},
                       "shade_end":{"when":"true","service":"set_cover_position","data":{"position":90}}
                   }}}
        self.lab.cv.TRIGGER_SCHEMA=lambda cfg:cfg
        self.lab.Template=lambda *_: SimpleNamespace(ensure_valid=lambda:None,async_render=lambda *_,**kw:True)
        self.lab.trigger.async_validate_trigger_config=AsyncMock(return_value=[])
        self.detach=MagicMock()
        async def attach(hass, config, run, *args):
            self.run=run
            return self.detach
        self.lab.trigger.async_initialize_triggers=attach

    async def test_only_confirmed_dashboard_deletion_cleans_up(self):
        result, error = await self.rules.handle(self.base)
        self.assertIsNone(error)
        await self.rules.reconcile()
        self.detach.assert_not_called()
        self.assertEqual(len(self.rules.records),1)
        self.board.async_load.return_value={"views":[{"cards":[]}]}
        await self.rules.reconcile()
        self.detach.assert_called_once()
        self.assertEqual(self.rules.records,{})
        self.rules.store.async_save.assert_awaited_with({})

    async def test_ownership_conflicts(self):
        self.assertIsNone((await self.rules.handle(self.base))[1])
        self.assertEqual((await self.rules.handle(self.base))[1],"conflict")
        self.board.async_load.return_value=[self.card,self.card]
        self.assertEqual((await self.rules.handle(self.base))[1],"owner_duplicate")
        await self.rules.reconcile()
        self.detach.assert_called_once()
        self.assertEqual(len(self.rules.records),1)

    async def test_terminal_position_exactly_once(self):
        await self.rules.handle(self.base)
        for event in ("shade_end","shade","shade","shade_end","shade_end"):
            await self.run({"trigger":{"id":event}})
        positions=[call.args[2]["position"] for call in self.hass.services.async_call.await_args_list]
        self.assertEqual(positions,[40,90])

    async def test_failed_registration_does_not_replace_working_record(self):
        await self.rules.handle(self.base)
        self.lab.trigger.async_initialize_triggers=AsyncMock(return_value=None)
        with self.assertRaises(ValueError):
            await self.rules.handle({**self.base,"revision":1})
        self.detach.assert_not_called()
        self.assertEqual(next(iter(self.rules.records.values()))["revision"],1)

    async def test_same_cover_other_tile_does_not_own_this_rule(self):
        self.board.async_load.return_value=[{**self.card,"lab_id":"other"},
                                           {**self.card,"type":"custom:modern-shutter"}]
        self.assertEqual((await self.rules.handle(self.base))[1],"owner_missing")

    async def test_open_contact_blocks_shading_and_does_not_arm_return(self):
        self.card.update(block_close_if_open=True, window_sensor="binary_sensor.window")
        self.hass.states=MagicMock()
        self.hass.states.is_state.return_value=False
        self.hass.states.get.return_value=SimpleNamespace(state="open",attributes={"current_position":70})
        await self.rules.handle(self.base)
        await self.run({"trigger":{"id":"shade"}})
        self.hass.services.async_call.assert_not_awaited()
        self.assertFalse(next(iter(self.rules.records.values()))["active"])
        self.hass.states.is_state.return_value=True
        await self.run({"trigger":{"id":"shade"}})
        self.hass.services.async_call.assert_awaited_once()
