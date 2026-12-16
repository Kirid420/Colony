"""Exercise real worker movement and inventory from isolated corporate chests."""
import shutil
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

server = ThreadingHTTPServer(("127.0.0.1", 0), SimpleHTTPRequestHandler)
Thread(target=server.serve_forever, daemon=True).start()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page()
    for interrupt in (False, True):
        page.goto(f"http://127.0.0.1:{server.server_port}/index.html?seed=4242")
        result = page.evaluate("""interrupt => {
          // Isolate the worker's own path, pickup and delivery code from production.
          const worker=cols[0], origin=idx(4,4), destination=idx(14,4);
          zone.fill(0); items.fill(null);
          for(let y=2;y<=6;y++)for(let x=2;x<=16;x++){
            const i=idx(x,y);
            ter[i]=0; obj[i]=st[i]=null; homeOf[i]=-1;
          }
          for(const i of [origin,destination]){
            zone[i]=1;
            st[i]={t:'chest',built:true,storagePriority:1,storageFilter:['wood'],inv:{}};
          }
          Object.assign(worker,{x:3.5,y:4.5,z:0});
          if(chestInsert(st[origin],'wood',75)!==75)throw Error('initial load');
          stockDirty=true;
          st[destination].storagePriority=5;
          const counts=()=>[st[origin].inv.wood||0,cargoCount(worker),st[destination].inv.wood||0];
          const trace=[counts()];
          let ticks=0, interrupted=false;
          if(!tryJob(worker,'Haul'))throw Error('No initial job');
          if(tryJob(cols[1],'Haul'))throw Error('Duplicate source claim');
          while(counts()[2]<75 && ticks++<2000){
            if(!worker.job&&!tryJob(worker,'Haul'))throw Error('No assignment '+JSON.stringify(counts()));
            if(worker.path.length)move(worker,.05);
            else{
              doJob(worker,.05);
              if(interrupt&&!interrupted&&cargoCount(worker)){
                endJob(worker);
                if([...res.values()].includes(worker.id))throw Error('Stale reservation');
                interrupted=true;
              }
              const now=counts();
              if(now.reduce((a,b)=>a+b,0)!==75)throw Error('Lost stock');
              if(now.join()!=trace.at(-1).join())trace.push(now);
            }
          }
          const claims=[...res].filter(([key,id])=>id===worker.id);
          return {interrupted,trace,ticks,claims,units:labSample().storageRelocatedUnits,loop:tryJob(worker,'Haul')};
        }""", interrupt)
        print(result)
        assert result["interrupted"] == interrupt
        assert result["trace"][-1] == [0,0,75] and any(row[1] for row in result["trace"])
        assert result["units"] == 75 and not result["claims"] and not result["loop"]
    browser.close()
