"""Exercise generated automations on HA Core with simulated sun, sensor and cover services."""
import asyncio
import json
import tempfile
from pathlib import Path

from homeassistant import bootstrap, loader
from homeassistant.core import HomeAssistant, callback


async def exercise():
    source = json.loads(Path("/config/configuration.yaml").read_text())
    fixtures = {"independent","tracked", "hold", "north","combined","elevation","scheduled_open","scheduled_close"}
    policies = [p for p in source["automation"] if p["id"] in fixtures]
    with tempfile.TemporaryDirectory() as folder:
        hass = HomeAssistant(folder)
        loader.async_setup(hass)
        config = {
            "homeassistant": {"name": "Test", "latitude": 51, "longitude": 10,
                              "elevation": 100, "unit_system": "metric", "time_zone": "Europe/Berlin"},
            "automation": policies,
            "input_boolean": {f"msc_shade_{i}": {"name": i} for i in ["independent","tracked", "north","combined","elevation"]},
        }
        assert await bootstrap.async_from_config_dict(config, hass)
        await hass.async_start()
        calls = {key: [] for key in fixtures}

        @callback
        def move(call):
            ids = call.data["entity_id"]
            for entity in ([ids] if isinstance(ids, str) else ids):
                calls[entity.split(".")[1]].append(call.data.get("position",call.service))

        for service in ["set_cover_position","open_cover","close_cover"]:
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
        await hass.async_stop()
        print("HA runtime checks passed:", calls)


asyncio.run(exercise())
