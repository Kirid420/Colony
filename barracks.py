"""Run a controlled adaptive founding scenario with an open expansion lot."""
import shutil
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(("127.0.0.1", 0), SimpleHTTPRequestHandler)
Thread(target=server.serve_forever, daemon=True).start()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page()
    page.set_default_timeout(45000)
    errors = []
    page.on("pageerror", lambda e: (errors.append(str(e)), print(e)))
    url = f"http://127.0.0.1:{server.server_port}/index.html"
    page.goto(url+"?seed=4242")
    page.evaluate("""() => {
      const i=idx(4,4),cells=Array.from({length:25},(_,k)=>idx(4+k%5,4+Math.floor(k/5)));
      for(let y=3;y<=14;y++)for(let x=3;x<=9;x++){
        const j=idx(x,y);
        ter[j]=zone[j]=0;items[j]=obj[j]=st[j]=des[j]=null;
      }
      eco.labClearance={i,cells};
      labFast=labAutoManagement=true;
      labDevelop();
    }""")
    for _ in range(7):
        state=page.evaluate("""() => {
          const start=dayCount;
          while(dayCount===start)step(.05);
          const wing=eco.labShelters.find(s=>s.annex);
          if(!wing)return {dayCount,plans:eco.labShelters.length};
          const h=homes[homeOf[wing.cells[7]]];
          const placed=wing.cells.slice(5).map(i=>st[i]).filter(b=>b&&b.t!=='bedfoot');
          return {dayCount, plannedBeds:placed.filter(b=>b.t==='bed').length,
            demand:cols.filter(c=>c.alive).length, bedsElsewhere:homes.filter(q=>q!==h).reduce((n,q)=>n+homeStats(q).beds,0),
            built:placed.filter(b=>b.built).length, beds:h&&homeStats(h).beds,mode:h?.mode,occupants:h?.residents.length}
        }""")
        print(state,flush=True)
        if state.get("built") and state["built"] == 11 + state["plannedBeds"] and state["occupants"] == state["plannedBeds"]:
            break
    assert not errors, errors
    assert state.get("mode") == "barracks"
    assert state["beds"] == state["plannedBeds"] == state["occupants"]
    assert state["beds"] == min(2, state["demand"] - state["bedsElsewhere"])
    assert state["beds"] > 0 and state["built"] == 11 + state["beds"]
    browser.close()
