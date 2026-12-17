"""Inspect failed ground-sleep searches before the mountain 4242 death."""
from pathlib import Path
import csv
import shutil
import sys
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page()
    source = Path("index.html").read_text()
    page.route("**/*", lambda route: route.fulfill(body=source, content_type="text/html")
               if route.request.resource_type == "document" else route.abort())
    page.goto("http://localhost/index.html?seed=4242&climate=mountain")
    result = page.evaluate("""()=>{
      const original=planFloorRest,rows=[];
      planFloorRest=c=>{
        const assigned=original(c);
        if(assigned||c.z||indoorT(tileOf(c)))return assigned;
        const open=[],free=[],safe=[];
        for(let i=0;i<N;i++){
          if(!restFloorOpen(c,i)||items[i])continue;
          open.push(i);
          if(res.has('rest'+i)||cols.some(p=>p.alive&&p!==c&&tileOf(p)===i))continue;
          free.push(i);
          if(restTemperatureOK(c,i))safe.push(i);
        }
        rows.push([dayCount,hour().toFixed(2),c.id,tileOf(c),c.health.toFixed(1),tileTemp(tileOf(c)),
                   c.downed||c.food<12?1:0,open.length,free.length,safe.length]);
        return assigned;
      };
      labFast=labAutoManagement=true;labDevelop();
      while(dayCount<3)step(.05);
      return {rows,deaths:labEvents.filter(e=>e.type==='death')};
    }""")
    assert len(result['deaths']) == 1 and result['deaths'][0]['id'] == 2
    print(result['deaths'], file=sys.stderr)
    writer = csv.writer(sys.stdout, lineterminator='\n')
    writer.writerow("day hour id origin health tempC skipped clearFloor freeFloor safeFloor".split())
    writer.writerows(result['rows'])
    browser.close()
