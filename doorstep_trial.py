"""Compare current crop placement with ranking barracks doorsteps last."""
import csv
import shutil
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from zoning_trial import instrument, replace_once

source = Path("index.html").read_text()
source = replace_once(source, "function move(c,dt){",
                      "function move(c,dt){if(cols.includes(c))window.travel+=dt;")
source = replace_once(source, "if(!c.sleeping){c.sleeping=true;",
                      """if(!c.sleeping){c.sleeping=true;
                      if(!c.z && (rooms[roomId[tileOf(c)]]?.out??true))window.outside++;""")
cases = [('desert', 9), ('mountain', 13337), ('standard', 8127),
         ('desert', 2), ('mountain', 4242), ('standard', 4242)]
fields = 'day population unhoused annexesPlanned farms harvestUnits foodDays treasury haulDelivered moveHours outdoorSleepStarts'.split()
writer = csv.writer(sys.stdout, lineterminator='\n')
writer.writerow(['climate', 'seed', 'policy', *fields, 'doorstepFarmOrders'])
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    for climate, seed in cases:
        for mode in ('baseline', 'doorstep'):
            page = browser.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            html = instrument(source, mode)
            page.route("**/*", lambda route: route.fulfill(body=html, content_type='text/html')
                       if route.request.resource_type == 'document' else route.abort())
            page.goto(f"http://localhost/index.html?seed={seed}&climate={climate}")
            page.evaluate("""()=>{
              window.harvestUnits=window.travel=window.outside=0;
              window.changes=[];
              window.inFront=i=>(eco.labShelters||[]).some(s=>i===s.origin+5*W+2);
              eco.floorRest=false;labFast=labAutoManagement=true;labDevelop();
            }""")
            for day in range(2, 9):
                r = page.evaluate("""()=>{
                  const d=dayCount;
                  while(dayCount===d)step(.05);
                  return {...labRows.at(-1),harvestUnits,farms:zone.filter(z=>z===2).length,
                          moveHours:Math.round(travel*24/DAY*100)/100,
                          outdoorSleepStarts:outside,changes:changes.splice(0)};
                }""")
                assert not errors and r['day']==day and r['climate']==climate, errors
                writer.writerow([climate, seed, mode, *(r[k] for k in fields), ' '.join(r['changes'])])
                sys.stdout.flush()
            page.close()
    browser.close()
