"""Drive the release preview with desktop and mobile browsers."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


PREVIEW = Path("dist/vorschau.html").read_text()


def interact(locator, touch):
    if touch:
        locator.tap()
    else:
        locator.click()


def choose_entity(root, label, entity, touch):
    dropdown = root.locator(f".entity-dropdown:has(input[aria-label={json.dumps(label)}])").first
    interact(dropdown.get_by_role("button", name=label, exact=True), touch)
    interact(dropdown.locator(f'[data-entity="{entity}"]'), touch)


def check_dropdowns(page, panel, touch):
    """Use real button activations and focus transitions, not only select_option."""
    azimuth = panel.get_by_role("combobox", name="Azimuth source")
    elevation = panel.get_by_role("button", name="Elevation source", exact=True)
    azimuth.fill("sun.sun")
    interact(elevation, touch)
    assert panel.evaluate("el => el.rules.azEntity") == "sun.sun"
    assert panel.locator('[role=listbox]:visible').count() == 1
    assert elevation.get_attribute("aria-expanded") == "true"
    page.keyboard.press("Escape")
    assert panel.is_visible() and not panel.locator('[role=listbox]:visible').count()

    azimuth.fill("")
    interact(elevation, touch)
    assert panel.evaluate("el => el.rules.azEntity") == ""
    assert elevation.get_attribute("aria-expanded") == "true"
    interact(elevation, touch)
    interact(panel.get_by_role("button", name="Azimuth source", exact=True), touch)
    page.keyboard.press("ArrowUp")
    page.keyboard.press("Enter")
    assert azimuth.input_value() == "sun.sun"
    assert azimuth.get_attribute("aria-expanded") == "false"
    mode = panel.get_by_label("Shade by", exact=True)
    mode.focus()
    mode.select_option("legacy")
    assert mode.evaluate("el => el.getRootNode().activeElement === el")
    mode.select_option("combined")


def cycle_options(select):
    values = select.evaluate("el => Array.from(el.options, o => o.value)")
    assert values and select.evaluate("el => Array.from(el.options).every(o => o.text.trim())")
    initial = select.input_value()
    for value in values:
        select.select_option(value)
        assert select.input_value() == value
    select.select_option(initial)


def check_controls(page, touch):
    card = page.locator("modern-shutter")
    panel = card.locator("modern-shutter-rule-form")
    interact(card.locator('[data-menu="settings"]'), touch)
    shade = panel.get_by_role("checkbox", name="Shading enabled")
    shade.wait_for()
    if not shade.is_checked():
        interact(shade, touch)
    check_dropdowns(page, panel, touch)
    for label in ("Cover colour", "Window background", "Shade by", "After leaving the solar range"):
        cycle_options(panel.get_by_label(label, exact=True))
    panel.get_by_label("Cover colour", exact=True).select_option("sage")
    panel.get_by_label("Window background", exact=True).select_option("snowy")
    assert card.locator(".pane").get_attribute("data-scene") == "snowy"

    panel.get_by_label("Shade by", exact=True).select_option("legacy")
    panel.get_by_label("Shade by", exact=True).select_option("combined")
    choose_entity(panel, "Azimuth source", "sensor.azimuth", touch)
    choose_entity(panel, "Elevation source", "sun.sun", touch)
    choose_entity(panel, "Outdoor temperature source", "sensor.temperature", touch)
    panel.get_by_label("After leaving the solar range", exact=True).select_option("position")
    azimuth = panel.get_by_role("combobox", name="Azimuth source")
    assert azimuth.input_value() == "sensor.azimuth"
    azimuth.fill("SUN.SUN")
    azimuth.press("ArrowDown")
    azimuth.press("ArrowDown")
    azimuth.press("Enter")
    assert azimuth.input_value() == "sun.sun"
    page.evaluate("card.shadowRoot.querySelector('dialog').close()")

    interact(card.locator('[data-menu="schedule"]'), touch)
    for label in ("Open by", "Close by"):
        cycle_options(panel.get_by_label(label, exact=True))
    panel.get_by_label("Open by", exact=True).select_option("solar")
    panel.get_by_label("Close by", exact=True).select_option("timeSolar")
    coordinates = panel.get_by_label("Solar coordinates", exact=True)
    cycle_options(coordinates.nth(0))
    cycle_options(coordinates.nth(1))
    coordinates.nth(0).select_option("both")
    coordinates.nth(1).select_option("el")
    choose_entity(panel, "Holiday sensor (on = holiday)", "binary_sensor.workday", touch)
    cycle_options(panel.get_by_label("Weekday holiday behaviour", exact=True))
    panel.get_by_label("Weekday holiday behaviour", exact=True).select_option("custom")
    page.evaluate("card.shadowRoot.querySelector('dialog').close()")

    page.evaluate("""() => {
      const editor=card.constructor.getConfigElement();
      editor.setConfig({entity:id,backgroundImage:"/local/test.jpg",temperature:"weather.demo"});
      editor.hass=h;
      editor.addEventListener("config-changed", event=>{window.updatedConfig=event.detail.config;});
      document.body.append(editor);
      editor.shadowRoot.querySelector("details").open=true;
    }""")
    editor = page.locator("modern-shutter-editor")
    choose_entity(editor, "Window sensor", "binary_sensor.workday", touch)
    choose_entity(editor, "Current weather entity", "weather.demo", touch)
    cycle_options(editor.get_by_label("Cover type", exact=True).first)
    editor.get_by_label("Cover type", exact=True).first.select_option("venetian")
    editor.get_by_label("Cover colour", exact=True).select_option("white")
    editor.get_by_label("Window background", exact=True).select_option("weather")
    assert page.evaluate("""() => updatedConfig.cover_type==="venetian" &&
      updatedConfig.rollo_color==="white" && updatedConfig.window_background==="weather" &&
      updatedConfig.window_sensor==="binary_sensor.workday" && updatedConfig.weather_entity==="weather.demo" &&
      updatedConfig.backgroundImage==="/local/test.jpg" && !("temperature" in updatedConfig)
    """)

    page.evaluate("document.querySelector('modern-shutter-editor').remove()")
    for service, requested in [("open_cover", 100), ("close_cover", 0)]:
        interact(card.locator(f'[data-svc="{service}"]'), touch)
        assert card.locator(".amount").inner_text() == f"{requested}%"
    page.evaluate("""() => {
      h.states[id]={...h.states[id],state:"opening"};
      card.hass=h;
      const previous=h.callService;
      h.callService=(...args)=>{window.lastService=args[1];return previous(...args);};
    }""")
    interact(card.locator('[data-svc="stop_cover"]'), touch)
    assert page.evaluate("lastService") == "stop_cover"
    interact(card.locator('[data-preset="50"]'), touch)
    assert card.locator(".amount").inner_text() == "50%"


def check_weather(page):
    pane=page.locator("modern-shutter .pane")
    read="""() => {
      const pane=card.shadowRoot.querySelector(".pane");
      const layer=pane.querySelector(".weather-front");
      const s=getComputedStyle(layer);
      const img=getComputedStyle(pane.querySelector("img"));
      return [s.transform,s.opacity,s.animationName,s.animationPlayState,img.transform];
    }"""
    expected={
        "rainy":"pane-rain","pouring":"pane-rain","snowy":"pane-snow",
        "snowy-rainy":"pane-rain","hail":"pane-snow","cloudy":"pane-clouds",
        "partlycloudy":"pane-clouds","fog":"pane-clouds","clear-night":"pane-glow",
    }
    page.evaluate("h.callService('cover','open_cover',{})")
    for scene, animation in expected.items():
        page.evaluate("""scene => {
          h.states["weather.demo"]={...h.states["weather.demo"],state:scene};
          card.hass=h;
        }""", scene)
        pane.scroll_into_view_if_needed()
        page.wait_for_function(f'() => ({read})()[2] === "{animation}" && ({read})()[3] === "running"')
        before=pane.screenshot()
        first=page.evaluate(read)
        page.wait_for_function(f"""first => {{
          const current=({read})();
          const position=t=>t==="none"?0:new DOMMatrixReadOnly(t).m41+new DOMMatrixReadOnly(t).m42;
          return Math.abs(position(current[0])-position(first[0]))>2 ||
            Math.abs(Number(current[1])-Number(first[1]))>.09;
        }}""",arg=first)
        assert pane.screenshot()!=before, scene
        assert first[4]=="none"

    page.emulate_media(reduced_motion="reduce")
    assert page.evaluate(read)[2]=="none"
    page.emulate_media(reduced_motion="no-preference")
    page.evaluate("""() => {
      document.body.prepend(Object.assign(document.createElement("div"),{style:"height:180vh"}));
      window.scrollTo(0,0);
    }""")
    page.wait_for_function(f'() => ({read})()[3] === "paused"')
    pane.scroll_into_view_if_needed()
    page.wait_for_function(f'() => ({read})()[3] === "running"')
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")


def check_profile(browser, label, options):
    context=browser.new_context(locale="en-US",reduced_motion="no-preference",**options)
    page=context.new_page()
    errors=[]
    page.on("pageerror",lambda error: errors.append(str(error)))
    # An embedded view can block photo requests. Weather effects must still be visible.
    page.route("https://shutter.test/",lambda route:route.fulfill(
        content_type="text/html",body=PREVIEW,headers={"Content-Security-Policy":"img-src 'none'"}
    ))
    page.goto("https://shutter.test/")
    check_controls(page,options.get("has_touch",False))
    check_weather(page)
    assert not errors, (label,errors)
    print(f"{label}: editor, card dialogs, cover controls, nine weather states and animation pause passed",flush=True)
    context.close()


with sync_playwright() as pw:
    chrome=os.environ.get("CHROME_BIN","/usr/bin/google-chrome")
    chromium=pw.chromium.launch(executable_path=chrome,args=["--no-sandbox"])
    for profile in ("Desktop Chrome","Pixel 7","Galaxy Tab S4"):
        check_profile(chromium,profile,pw.devices[profile])
    chromium.close()
    webkit=pw.webkit.launch()
    for profile in ("iPhone 16","iPad (gen 7)"):
        check_profile(webkit,profile,pw.devices[profile])
    webkit.close()
