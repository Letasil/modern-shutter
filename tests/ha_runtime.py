"""Exercise generated automations on HA Core with simulated sun, sensor and cover services."""
import asyncio
import json
import sys
import tempfile
from datetime import datetime
from pathlib import Path

from homeassistant.helpers.template import Template
from homeassistant import bootstrap, loader
from homeassistant.core import HomeAssistant, callback


async def exercise():
    source = json.loads(Path(sys.argv[1] if len(sys.argv)>1 else "/config/configuration.yaml").read_text())
    native = {"guard", "daily", "daily_hold", "daily_sunset","buero_rolloschalter","west","bright","classic","restart"}
    fixtures = native | {"independent","tracked", "hold", "north","combined","elevation","scheduled_open","scheduled_close"}
    policies = [p for p in source["automation"] if p["id"] in fixtures]
    with tempfile.TemporaryDirectory() as folder:
        hass = HomeAssistant(folder)
        loader.async_setup(hass)
        config = {
            "homeassistant": {"name": "Test", "latitude": 51, "longitude": 10,
                              "elevation": 100, "unit_system": "metric", "time_zone": "Europe/Berlin"},
            "automation": policies,
            "input_boolean": {f"msc_shade_{i}": {"name": i} for i in native | {"independent","tracked","north","combined","elevation"}},
        }
        assert await bootstrap.async_from_config_dict(config, hass)
        assert "modern_shutter_lab" not in hass.config.components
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
        hass.states.async_set("sun.sun","above_horizon",{"azimuth":110})
        hass.states.async_set("sensor.restart","28",{"unit_of_measurement":"°C"})
        async def settle():
            # Include zero-duration HA template callbacks scheduled via call_later.
            await asyncio.sleep(0)
            await asyncio.sleep(0)
            await hass.async_block_till_done()

        await hass.async_start()
        await settle()
        async def update(az, temp, elevation=None):
            hass.states.async_set("sensor.outdoor", str(temp), {"unit_of_measurement": "°C"})
            hass.states.async_set("sun.sun", "above_horizon", {"azimuth": az, "elevation": elevation})
            await settle()

        assert calls["restart"] == [37], calls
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
            hass.states.async_set("sensor."+entity, str(value), {"unit_of_measurement":"°C"} if entity in ("band","daily_temperature") else {})
            await settle()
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

        await sensor("daily_temperature", 20)
        await sensor("daily_elevation", 25)
        await sensor("daily_azimuth", 130)
        await sensor("daily_temperature", 28)
        assert calls["daily_sunset"] == [42] and not calls["daily"], calls
        await sensor("daily_azimuth", 140)
        assert calls["daily"] == calls["daily_hold"] == [42] and not calls["guard"], calls
        assert hass.states.is_state("input_boolean.msc_shade_daily_hold", "on")

        # A manual lift survives changes in both start conditions and missing azimuth data.
        hass.states.async_set("cover.daily", "open", {"current_position":100})
        hass.states.async_set("cover.daily_hold", "open", {"current_position":100})
        await sensor("daily_temperature", 20)
        await sensor("daily_elevation", 46)
        await sensor("daily_azimuth", "unavailable")
        await sensor("daily_temperature", 30)
        await sensor("daily_elevation", 25)
        await sensor("daily_azimuth", 240)
        assert calls["daily"] == calls["daily_hold"] == [42], calls
        assert calls["daily_sunset"] == [42], calls

        await sensor("daily_azimuth", 240.1)
        assert calls["daily"] == [42] and calls["daily_hold"] == [42], calls
        assert hass.states.is_state("input_boolean.msc_shade_daily_hold", "off")
        assert hass.states.is_state("input_boolean.msc_shade_daily", "off")
        # A manual lowering survives further measurements after the one-time exit.
        hass.states.async_set("cover.daily", "open", {"current_position":75})
        await sensor("daily_azimuth", 250)
        await sensor("daily_temperature", 20)
        await sensor("daily_temperature", 30)
        assert calls["daily"] == [42], calls

        hass.states.async_set("binary_sensor.guard", "off")
        await sensor("daily_azimuth", 180)
        assert calls["daily"] == [42,42] and calls["daily_hold"] == [42,42], calls
        assert calls["guard"] == [42], calls
        hass.states.async_set("cover.guard", "closing", {"current_position":95,"supported_features":15})
        hass.states.async_set("binary_sensor.guard", "on")
        await settle()
        assert calls["guard"] == [42,"stop_cover"], calls
        hass.states.async_set("sun.sun", "below_horizon", {"azimuth":180,"elevation":-1})
        await settle()
        assert calls["daily"] == [42,42,100] and calls["daily_sunset"] == [42,100], calls
        # Even a guarded sunset exit consumes the event. Opening the contact clears no pending move.
        assert calls["guard"] == [42,"stop_cover"], calls
        assert hass.states.is_state("input_boolean.msc_shade_guard", "off")
        await sensor("daily_temperature", 20)
        await sensor("daily_temperature", 30)
        await sensor("daily_azimuth", 245)
        assert calls["daily"] == [42,42,100] and calls["daily_sunset"] == [42,100], calls

        for contact in ("on","unknown","unavailable","off"):
            hass.states.async_set("binary_sensor.guard", contact)
            hass.states.async_set("cover.guard","open",{"current_position":60,"supported_features":15})
            await settle()
            before = len(calls["guard"])
            for service in ("close_cover","open_cover"):
                hass.bus.async_fire("guard_test_"+service)
                await settle()
            expected = ["close_cover","open_cover"] if contact == "off" else ["open_cover"]
            assert calls["guard"][before:] == expected, (contact,calls)
        # Real generated rules with independent simulated sensors.
        await update(180, 21, 21)
        office = "buero_rolloschalter"
        az = "sensor.sun_solar_azimuth"
        temp = "sensor.dachboden_dachboden_temperatur_temperatur"
        async def put(key, value, **attrs):
            hass.states.async_set(key, str(value), attrs)
            await settle()

        await put(az, 180)
        for value in [10, 24, -10, "unknown", "none", "null", "", "noise", "NaN", "inf", "unavailable"]:
            await put(temp, value, unit_of_measurement="°C")
            assert not calls[office], (value, calls)
        await put(temp, 100)
        await put(temp, 100, unit_of_measurement="K")
        await put(temp, 75.2, unit_of_measurement="°F")
        assert not calls[office], calls
        for value in [250, 139.9, -1, 361, "unknown", "unavailable"]:
            await put(az, value)
            await put(temp, 28, unit_of_measurement="°C")
            assert not calls[office], (value, calls)
        await put(temp, 10, unit_of_measurement="°C")
        await put(az, 180)
        # A stale rising edge must not pass the action check after a simultaneous drop.
        hass.states.async_set(temp, "25", {"unit_of_measurement":"°C"})
        hass.states.async_set(temp, "10", {"unit_of_measurement":"°C"})
        await settle()
        assert not calls[office], calls
        await put(temp, 25, unit_of_measurement="°C")
        assert calls[office] == [40], calls
        for value in ["unavailable", 10, 26, 24, 26]:
            await put(temp, value, unit_of_measurement="°C")
        await put(az, "unavailable")
        await put(az, 240)
        assert calls[office] == [40], calls
        await put(az, 250)
        assert hass.states.is_state("input_boolean.msc_shade_"+office,"off")
        await put(temp, 77, unit_of_measurement="°F")
        await put(az, 140)
        assert calls[office] == [40,40], calls
        await put(az, 130)
        for status,attrs in [("open",{"current_position":40}),("closing",{}),("opening",{}),
                             ("open",{"supported_features":3}),("unavailable",{})]:
            await put("cover."+office,status,**attrs)
            await put(az, 180)
            await put(az, 130)
            assert calls[office] == [40,40], calls
        await put("cover."+office,"open",supported_features=15)
        await put(az, 240)
        assert calls[office] == [40,40,40], calls

        await put("sensor.bright", "unavailable")
        await put("sensor.bright", 500)
        await put("sensor.lamp", 301)
        await put("sensor.classic", "unavailable", unit_of_measurement="°C")
        assert not calls["bright"] and not calls["classic"], calls
        await put("sensor.bright", 501)
        await put("sensor.classic", 21, unit_of_measurement="°C")
        assert calls["bright"] == [33] and calls["classic"] == [27], calls
        await put("sensor.bright", 499)
        await put("sensor.bright", 510)
        assert calls["bright"] == [33]

        await put("sensor.west_elevation", 15)
        await put("sun.sun","above_horizon",elevation=22)
        await put("sun.sun","above_horizon",azimuth=280,elevation=22)
        for state,attrs in [("sunny",{}),("sunny",{"temperature":90}),
                            ("unavailable",{"temperature":90,"temperature_unit":"°F"}),
                            ("sunny",{"temperature":86,"temperature_unit":"°F"})]:
            await put("weather.west",state,**attrs)
            assert not calls["west"], calls
        await put("sensor.west_elevation","unknown")
        await put("weather.west","sunny",temperature=95,temperature_unit="°F")
        await put("sensor.west_elevation",46)
        assert not calls["west"], calls
        await put("sensor.west_elevation",45)
        assert calls["west"] == [60], calls
        await put("weather.west","unavailable")
        await put("sun.sun","unavailable",azimuth=340)
        assert calls["west"] == [60], calls
        await put("sun.sun","above_horizon",azimuth=340)
        assert calls["west"] == [60,88], calls
        # Reactivating with an already true template must start one cycle.
        await put(az, 100)
        auto = next(s.entity_id for s in hass.states.async_all("automation") if s.attributes.get("id")==office)
        await hass.services.async_call("automation","turn_off",{"entity_id":auto},blocking=True)
        await put(az, 180)
        assert calls[office] == [40]*3
        await hass.services.async_call("automation","turn_on",{"entity_id":auto},blocking=True)
        await settle()
        assert calls[office] == [40]*4, calls
        hass.bus.async_fire("automation_reloaded")
        await settle()
        assert calls[office] == [40]*4, calls
        await hass.async_stop()
        print("HA runtime checks passed:", calls)


asyncio.run(exercise())
