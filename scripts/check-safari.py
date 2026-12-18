"""Standard WebDriver test against the shipped preview, no live HA connection."""
from contextlib import contextmanager
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import threading
import time
from urllib.request import Request, urlopen
from urllib.error import HTTPError


def check(run, click, key, size):
    def until(expr):
        for _ in range(100):
            if run("return Boolean(" + expr + ")"):
                return
            time.sleep(.05)
        raise AssertionError(expr)

    def open_menu(menu):
        click(f"c.querySelector('[data-menu={menu}]')")
        until("r?.querySelector('form')")

    def close_menu():
        click("c.querySelector('dialog header button')")
        until("!c.querySelector('dialog').open")

    for width, height in [(1280, 960), (820, 1024), (390, 844)]:
        size(width, height)
        open_menu("settings")
        click("q('.entity-dropdown > button')")
        until("q('[role=listbox]:not([hidden])')")
        key("\ue013")  # ArrowUp selects the last matching entity.
        key("\ue007")
        until("q('.entity-dropdown input').value==='sun.sun'")
        assert run("return r.host.rules.azEntity==='sun.sun'")
        click("q('.entity-dropdown > button')")
        click("q('[data-entity=\"sensor.azimuth\"]')")
        assert run("return r.host.rules.azEntity==='sensor.azimuth'")
        click("q('.entity-dropdown > button')")
        key("\ue00c")
        until("c.querySelector('dialog').open && !q('[role=listbox]:not([hidden])')")
        run("""const el=q('.entity-dropdown input');el.focus();el.value='sun.sun';
             el.dispatchEvent(new Event('input',{bubbles:true}));""")
        click("all('.entity-dropdown > button')[1]")
        assert run("return r.host.rules.azEntity==='sun.sun' && all('[role=listbox]:not([hidden])').length===1")
        click("all('.entity-dropdown > button')[1]")
        for name in ("rollo_color","window_background","shadeMode","shadeExit"):
            select = f"q('select[data-field={name}]')"
            values = run("return Array.from("+select+".options,o=>o.value)")
            assert values
            if name=="shadeMode":values.reverse()
            for value in values:
                run("const el="+select+";el.focus();el.value="+json.dumps(value)+";el.dispatchEvent(new Event('change',{bubbles:true}))")
                assert run("return "+select+".value") == value
                assert run("return r.activeElement==="+select)
        click("q('button.apply')")
        until("q('output').textContent && !q('fieldset').disabled")
        assert run("return r.host.original.variables.msc_rules.azEntity==='sun.sun'")
        close_menu()
        open_menu("settings")
        assert run("return q('.entity-dropdown input').value==='sun.sun'")
        assert run("return q('select[data-field=shadeExit]').value==='position'")
        close_menu()
        open_menu("schedule")
        click("all('.entity-dropdown > button').at(-1)")
        click("q('[data-entity=\"binary_sensor.workday\"]')")
        until("q('select[data-field=holidayPolicy]')")
        close_menu()
        print("PASS", run("return [navigator.userAgent,innerWidth,innerHeight]"), flush=True)


@contextmanager
def preview():
    class Handler(SimpleHTTPRequestHandler):
        def __init__(self,*args,**kwargs):
            super().__init__(*args,directory=str(Path("dist").resolve()),**kwargs)
    server=ThreadingHTTPServer(("127.0.0.1",0),Handler)
    threading.Thread(target=server.serve_forever,daemon=True).start()
    try:
        yield f"http://127.0.0.1:{server.server_port}/vorschau.html"
    finally:
        server.shutdown()
        server.server_close()


def safari(url):
    endpoint="http://127.0.0.1:18631/session"
    def request(path, data=None):
        req=Request(endpoint+path,method="POST" if data is not None else "DELETE",
                    data=json.dumps(data).encode() if data is not None else None,
                    headers={"Content-Type":"application/json"})
        try:
            with urlopen(req,timeout=40) as res:
                return json.load(res)["value"]
        except HTTPError as error:
            raise RuntimeError(error.read().decode()) from error
    session=request("",{"capabilities":{"alwaysMatch":{"browserName":"safari"}}})
    endpoint+="/"+session["sessionId"]
    def run(script):
        prefix="""const c=document.querySelector('modern-shutter').shadowRoot,
           r=c.querySelector('modern-shutter-rule-form')?.shadowRoot,
           q=s=>r.querySelector(s),all=s=>[...r.querySelectorAll(s)];"""
        return request("/execute/sync",{"script":prefix+script,"args":[]})
    def click(expr):
        element=run("const el="+expr+";el.scrollIntoView({block:'center'});return el;")
        request("/element/"+element["element-6066-11e4-a52e-4f735466cecf"]+"/click",{})
    def key(value):
        request("/actions",{"actions":[{"type":"key","id":"keys","actions":[
            {"type":kind,"value":value} for kind in ("keyDown","keyUp")]}]})
    try:
        request("/url",{"url":url})
        check(run,click,key,lambda w,h:request("/window/rect",{"width":w,"height":h}))
    finally:
        request("")


if __name__=="__main__":
    with preview() as url:
        safari(url)
