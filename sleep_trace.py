"""Trace the first two days of sleep starts on the standard 8127 map."""
import csv
import shutil
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
from zoning_trial import replace_once

marker = "if(!c.sleeping){c.sleeping=true;"
source = replace_once(Path("index.html").read_text(), marker, marker + """
 if(!c.z&&!indoorT(tileOf(c))){
  const beds=[],free=[];
  st.forEach((s,i)=>{
   if(!s?.built||s.t!=='bed'||s.medical)return;
   beds.push(i);
   const h=homes[homeOf[i]];
   if(!s.occ&&!isRes('bed'+i,c)&&(!h||h.id===c.homeId||h.mode==='barracks'))free.push(i);
  });
  const floor=seekOn(c,i=>{
    if(!indoorT(i)||st[i]||items[i]||zone[i]||planMode.has(i)||plotAt(i))return false;
    const h=homes[homeOf[i]];
    if(!h||h.mode!=='barracks'||h.owner!=='company')return false;
    if(cols.some(p=>p.alive&&tileOf(p)===i))return false;
    return !nb4(i).some(j=>j>=0&&st[j]?.t==='door');
  });
  window.sleepEvents.push([dayCount,(time%1*24).toFixed(2),c.id,tileOf(c),j.bed,
    beds.length,beds.filter(indoorT).length,free.length,free.filter(indoorT).length,
    floor?.tgt??-1,floor?.path.length??-1]);
 }
""")
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/*", lambda route: route.fulfill(body=source, content_type="text/html")
               if route.request.resource_type == "document" else route.abort())
    page.goto("http://localhost/index.html?seed=8127&climate=standard")
    rows = page.evaluate("""()=>{
      window.sleepEvents=[];eco.floorRest=false;labFast=labAutoManagement=true;labDevelop();
      while(dayCount<3)step(.05);
      return sleepEvents;
    }""")
    assert not errors, errors
    writer = csv.writer(sys.stdout, lineterminator="\n")
    writer.writerow("day hour colonist tile assignedBed builtBeds indoorBeds freeEligible freeEligibleIndoor floorCandidate routeSteps".split())
    writer.writerows(rows)
    browser.close()
