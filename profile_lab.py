"""Profile adaptive Lab days without rendering. Usage: python profile_lab.py SEED DAYS"""
import json
import argparse
import shutil
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("seed", type=int)
parser.add_argument("days", type=int)
parser.add_argument("--peaceful", action="store_true")
parser.add_argument("--climate", choices=["standard","desert","mountain"], default="standard")
args = parser.parse_args()
if not 1 <= args.seed <= 2**53 - 1 or args.days < 1:
    parser.error("Provide a positive safe integer seed and a positive day count")

server = ThreadingHTTPServer(("127.0.0.1", 0), SimpleHTTPRequestHandler)
Thread(target=server.serve_forever, daemon=True).start()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page()
    page.set_default_timeout(120000)
    page.goto(f"http://127.0.0.1:{server.server_port}/index.html?seed={args.seed}&climate={args.climate}")
    if not page.evaluate("!!eco.labFounding"):
        raise SystemExit("No matching Lab site on this seed")
    page.evaluate("""peaceful => {
        labFast=labAutoManagement=true;
        labPeaceful=peaceful;
        window.ticks=0;
        window.raidSizes=[];
        const spawn=spawnRaid;
        spawnRaid=(...args)=>{
            const first=animals.length;
            const result=spawn(...args);
            raidSizes.push({day:dayCount,count:animals.slice(first).filter(a=>a.t==='raider').length});
            return result;
        };
        labDevelop();
    }""", args.peaceful)
    for day in range(args.days):
        result = page.evaluate("""() => {
        const start=performance.now(),d=dayCount;
        while(dayCount===d){
          if(performance.now()-start>120000)throw Error("Day exceeded two minutes");
          step(.05);ticks++
        }
        if(dayCount!==d+1||labRows.at(-1).day!==dayCount)throw Error("Missing daily sample");
        const {annexesPlanned,barracksBeds,barracksResidents,climate,site,biome,exposure,ledgerYesterday,ledgerToday,population,foodDays,unhoused,treasury,beds,events,storageRelocatedUnits}=labRows.at(-1);
        const a=eco.labDevelopment;
        return {
          annexesPlanned, barracksBeds, barracksResidents, climate, site, biome, exposure, ledgerYesterday, ledgerToday, seed:world.seed, peaceful:labPeaceful, dayCount, population, foodDays,
          unhoused, treasury, beds, storageRelocatedUnits,
          ms:Math.round(performance.now()-start), ticks, events, raids:raidSizes.splice(0),
          plans:a.plannedShelters, done:a.shelters, waiting:a.clearanceRemaining,
          wood:stock().wood, planks:stock().planks, orders:a.orders
        }
        }""")
        assert result["seed"] == args.seed and result["dayCount"] == day + 2
        print(json.dumps(result), flush=True)
        if not result['population']:
            break
    browser.close()
