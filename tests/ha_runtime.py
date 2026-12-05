"""Exercise generated automations on HA Core with simulated sun, sensor and cover services."""
import asyncio
import json
import tempfile
import shutil
from datetime import datetime
from pathlib import Path

from homeassistant.helpers.template import Template
from homeassistant import bootstrap, loader
from homeassistant.core import HomeAssistant, callback


async def exercise():
    source = json.loads(Path("/config/configuration.yaml").read_text())
    fixtures = {"guard","daily","independent","tracked", "hold", "north","combined","elevation","scheduled_open","scheduled_close"}
    policies = [p for p in source["automation"] if p["id"] in fixtures]
    with tempfile.TemporaryDirectory() as folder:
        shutil.copytree("/config/custom_components", Path(folder) / "custom_components")
        hass = HomeAssistant(folder)
        loader.async_setup(hass)
        config = {
            "homeassistant": {"name": "Test", "latitude": 51, "longitude": 10,
                              "elevation": 100, "unit_system": "metric", "time_zone": "Europe/Berlin"},
            "automation": policies,
            "modern_shutter_lab": {},
            "input_boolean": {f"msc_shade_{i}": {"name": i} for i in ["guard","daily","independent","tracked", "north","combined","elevation"]},
        }
        assert await bootstrap.async_from_config_dict(config, hass)
        assert "modern_shutter_lab" in hass.config.components
        await hass.async_start()
        calls = {key: [] for key in fixtures}

        @callback
        def move(call):
            ids = call.data["entity_id"]
            for entity in ([ids] if isinstance(ids, str) else ids):
                calls[entity.split(".")[1]].append(call.data.get("position",call.service))

        for service in ["stop_cover","set_cover_position","open_cover","close_cover"]:
            hass.services.async_register("cover", service, move)
        for key in fixtures:
            hass.states.async_set("cover."+key, "open", {"current_position": 50})
        async def update(az, temp, elevation=None):
            hass.states.async_set("sensor.outdoor", str(temp), {"unit_of_measurement": "°C"})
            hass.states.async_set("sun.sun", "above_horizon", {"azimuth": az, "elevation": elevation})
            await hass.async_block_till_done()

        await update(110, 30)
        await update(140, 26)
        assert calls["tracked"] == [], calls
        await update(140, 27)
        assert calls["tracked"] == [65] and calls["hold"] == [65], calls
        assert hass.states.is_state("input_boolean.msc_shade_tracked", "on")
        await update(200, 21)
        await update(None, 21)
        await update(240, 21)
        assert calls["tracked"] == [65], calls
        await update(241, 21)
        await update(250, 21)
        assert calls["tracked"] == [65, 90] and calls["hold"] == [65], calls
        assert hass.states.is_state("input_boolean.msc_shade_tracked", "off")
        await update(320, 30)
        await update(0, 30)
        await update(45, 30)
        assert calls["north"] == [65], calls
        await update(46, 30)
        assert calls["north"] == [65, 90], calls
        await update(150, 20)
        await update(245, 20)
        assert calls["tracked"] == [65, 90], calls
        assert calls["combined"] == calls["elevation"] == []
        await update(80, 29, 15)
        assert calls["elevation"] == [65] and not calls["combined"], calls
        await update(180, 29, 45)
        assert calls["combined"] == [65], calls
        await update(None, 29, None)
        assert calls["combined"] == [65] and calls["elevation"] == [65], calls
        await update(180, 29, 46)
        assert calls["combined"] == calls["elevation"] == [65,90], calls
        assert calls["scheduled_open"] == ["open_cover"], calls
        assert calls["scheduled_close"] == ["close_cover"], calls
        async def sensor(entity, value):
            hass.states.async_set("sensor."+entity, str(value))
            await hass.async_block_till_done()
        for temperature in (20, 28, 29, 21):
            await sensor("daily_temperature", temperature)
        assert calls["daily"] == [42,88], calls
        assert calls["guard"] == [], calls
        hass.states.async_set("binary_sensor.guard", "off")
        await sensor("daily_temperature", 30)
        assert calls["guard"] == [42], calls
        hass.states.async_set("cover.guard", "closing", {"current_position":95,"supported_features":15})
        hass.states.async_set("binary_sensor.guard", "on")
        await hass.async_block_till_done()
        assert calls["guard"] == [42,"stop_cover"], calls
        # The return target of 88 would lower a shutter reporting 95 percent open.
        await sensor("daily_temperature", 20)
        assert calls["guard"] == [42,"stop_cover"], calls
        for contact in ("on","unknown","unavailable","off"):
            hass.states.async_set("binary_sensor.guard", contact)
            hass.states.async_set("cover.guard","open",{"current_position":60,"supported_features":15})
            await hass.async_block_till_done()
            before = len(calls["guard"])
            for service in ("close_cover","open_cover"):
                hass.bus.async_fire("guard_test_"+service)
                await hass.async_block_till_done()
            expected = ["close_cover","open_cover"] if contact == "off" else ["open_cover"]
            assert calls["guard"][before:] == expected, (contact,calls)
        await sensor("band", 15)
        await sensor("azimuth", 100)
        await sensor("band", 25)
        assert calls["independent"] == [65], calls
        await sensor("azimuth", 180)
        await sensor("band", 32)
        await sensor("band", 33)
        assert calls["independent"] == [65,90], calls
        await sensor("azimuth", 255)
        await sensor("azimuth", 190)
        await sensor("azimuth", "unavailable")
        assert calls["independent"] == [65,90,65], calls
        # Render the actual compiled calendar gates in HA for a fixed Thursday.
        for policy, expected in [("weekday", True), ("weekend", False), ("custom", True), ("skip", False)]:
            config = next(item for item in source["automation"] if item["id"] == "calendar_"+policy)
            hass.states.async_set("cover.calendar_"+policy, "open")
            hass.states.async_set("binary_sensor.holiday", "on")
            variables = dict(trigger={"id":"open"}, this={"attributes":{"current":0}}, now=lambda:datetime(2026,12,3,7,0))
            condition = Template(config["conditions"][0]["value_template"], hass)
            assert condition.async_render(variables) == expected, policy
            if policy == "custom":
                choices = config["actions"][0]["choose"]
                choice = next(choice for choice in choices if "trigger.id == 'open_holiday'" in choice["conditions"])
                variables["trigger"]={"id":"open_holiday"}
                assert Template(choice["conditions"], hass).async_render(variables)
            hass.states.async_set("binary_sensor.holiday", "off")
            variables["trigger"]={"id":"open"}
            assert condition.async_render(variables), policy
        await hass.async_stop()
        print("HA runtime checks passed:", calls)


asyncio.run(exercise())
