"""Focused browser regressions for the game and Lab."""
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
    page.goto(url)
    page.locator("#nglandb").click()
    page.wait_for_function("!NG && cols.length > 0 && time > 0")
    page.evaluate("setSpeed(0); dawn()")
    page.wait_for_function("localStorage.getItem('colony_auto') !== null")
    print("Landing and normal autosave passed")
    page.goto(url)
    page.get_by_role("button",name="Continue").click()
    page.wait_for_function("!NG && cols.length>0 && !eco.labFounding")
    page.goto(url)
    page.locator("#labseed").fill("8127")
    page.get_by_role("button", name="Open Lab").click()
    page.wait_for_function("world.seed===8127 && eco.labFounding")
    for width in (390,1280):
        page.set_viewport_size({"width":width,"height":800})
        lab = page.locator("#labButton").bounding_box()
        for selector in ("[data-sp='4']", "#pop"):
            other = page.locator(selector).bounding_box()
            assert lab["x"]+lab["width"] <= other["x"] or lab["y"]+lab["height"] <= other["y"]
    page.locator("#labButton").click()
    page.get_by_label("Suppress new raids").check()
    assert page.evaluate("labPeaceful")
    page.get_by_role("button", name="Close", exact=True).click()
    assert page.evaluate("""() => {
      const c=cols[0],other=cols[1], seek=seekOn;
      animals.push({alive:true,hunt:true,id:99999,x:1,y:1});
      seekOn=()=>null;
      const audit={reasons:{}};
      try{tryJobCore(c,'Hunt',audit)}finally{seekOn=seek;animals.pop()}
      if(audit.reasons.noRoute!==1)throw Error('Route audit');
      c.downed=true;
      const old=JSON.stringify([c,other]);
      fight(c,other);fight(other,c);
      if(old!==JSON.stringify([c,other]))throw Error('Downed interaction');
      c.downed=false;
      Object.assign(c,{health:92,rest:70,food:60,sick:0,job:{type:'Sleep',recover:true,bed:-1}});
      doJob(c,.05);if(!c.job)throw Error('Early discharge');
      c.health=95;c.sick=1;doJob(c,.05);if(!c.job)throw Error('Still sick');
      c.sick=0;doJob(c,.05);if(c.job)throw Error('Failed discharge');
      fx.length=0;labFast=true;pop(c,'test');labFast=false;
      return !fx.length;
    }""")
    page.evaluate("""window.origStep=step;step=()=>{throw Error('test fault')};setSpeed(1)""")
    page.wait_for_function("speed===0 && LOG[0].m.includes('Simulation paused')")
    page.evaluate("step=window.origStep;window.before=time;setSpeed(1)")
    page.wait_for_function("time>window.before")
    assert not errors, errors
    print("Lab controls, route failure, downed guard, recovery, effects and frame recovery passed")
    page.evaluate("""() => {
      setSpeed(0);
      const i=idx(3,3),cells=Array.from({length:25},(_,k)=>idx(3+k%5,3+Math.floor(k/5)));
      for(const j of cells){ter[j]=0;items[j]=obj[j]=st[j]=null;zone[j]=0}
      eco.labClearance={i,cells};obj[i]={t:'tree',k:'oak'};
      labDevelop();
      if(!eco.labClearance||des[i]!=='chop'||st[i])throw Error('Built before clearing');
      obj[i]=null;des[i]=null;
      labDevelop();
      if(!st[i]||eco.labClearance)throw Error('No shelter order');
      const beds=()=>cells.filter(j=>st[j]?.t==='bed');
      if(beds().length!==3||beds().some(j=>st[j].built)||st[cells[17]])
        throw Error('Expected three pending beds and a clear approach to the door');
      labDevelop();
      if(beds().length!==3||eco.labDevelopment.orders.includes('shelter bed'))
        throw Error('Repeated pending orders');
      st[i]=null;
      labDevelop();
      if(st[i]?.t!=='wall'||st[i].built||!eco.labDevelopment.orders.includes('rebuild wall'))
        throw Error('No rebuild order');
    }""")
    print("Site clearance and paid wall replacement orders passed")
    page.goto(url)
    page.locator("#labClimate").select_option("desert")
    page.get_by_role("button", name="Open Lab").click()
    page.wait_for_function("world.labClimate==='desert' && world.env.biome==='desert'")
    page.locator("#labButton").click()
    page.get_by_label("Climate", exact=True).select_option("mountain")
    page.locator("dialog[open] input[type=number]").fill("13337")
    page.once("dialog", lambda dialog: dialog.accept())
    page.get_by_role("button", name="New Lab run").click()
    page.wait_for_function("world.seed===13337 && world.labClimate==='mountain' && world.env.hill===3")
    page.locator("#labButton").click()
    with page.expect_download() as download:
        page.get_by_role("button", name="Export JSON").click()
    import json
    data = json.loads(download.value.path().read_text())
    assert data["current"]["climate"] == "mountain"
    assert data["current"]["terrain"] == 3
    assert data["current"]["exposure"] == {}
    assert not errors, errors
    print("Desert launch, mountain restart and climate export passed")
    # Create an isolated empty lot. Use instant completion only to check the resulting room geometry.
    page.goto(url+"?seed=4242")
    page.evaluate("""() => {
      const i=idx(4,4),cells=Array.from({length:25},(_,k)=>idx(4+k%5,4+Math.floor(k/5)));
      for(let y=3;y<=14;y++)for(let x=3;x<=9;x++){
        const j=idx(x,y);
        ter[j]=zone[j]=0;items[j]=obj[j]=st[j]=des[j]=null;
      }
      const worker=cols.find(c=>c.alive),lot={i,cells};
      if(!labAccessibleLot(lot,worker))throw Error('Open approach rejected');
      // A small detour is worthwhile only when a wing is usable and needed.
      const fallback={i:idx(3,4),score:0,cells:cells.map(j=>j-1)};
      const choose=(extra,gap,open=j=>j!==idx(3,9),access=()=>true)=>{
        lot.score=extra;
        return labChooseLot([fallback,lot],access,open,worker,gap,{});
      };
      if(choose(.1,4)!==lot||choose(8,4)!==fallback||choose(.1,3)!==fallback||
         choose(.1,4,()=>false)!==fallback||choose(.1,4,undefined,q=>q===fallback)!==fallback)
        throw Error('Expansion, access or distance preference failed');
      // Only exit from the doorstep would be through the planned wall.
      const blocked=[idx(5,9),idx(7,9),idx(6,10)];
      for(const j of blocked)ter[j]=2;
      if(labAccessibleLot(lot,worker))throw Error('Trapped approach accepted');
      for(const j of blocked)ter[j]=0;
      eco.labClearance={i,cells};
      labDevelop();
      for(const j of cells)if(st[j])st[j].built=true;
      recalcRooms();refreshHomes();
      const wall=cells.slice(20).map(j=>st[j]);
      const h=homes[homeOf[cells[7]]];
      if(h?.mode!=='barracks')throw Error('No shared room');
      const prior=h.mode;
      h.mode='owned';
      if(labAnnexSite(eco.labShelters,()=>true,()=>true))throw Error('Private conversion');
      h.mode=prior;
      const select=(gap,wood=49,planks=12,food=3,slots=3)=>
        labHousingChoice(gap,wood,planks,food,slots).choice;
      const estimate=labHousingChoice(3,49,12,3,3);
      if(estimate.room.work!==57||estimate.wing.work!==39||
         select(3)!=='barracks'||select(4)!=='wing'||select(5)!=='barracks'||select(2)!=='wing'||select(1,34,4)!=='wing'||
         select(7,48)!=='wing'||select(7,49,11)!=='wing'||select(7,49,12,2.9)!=='wing'||
         select(7,49,12,3,2)!=='wing'||select(3,33)!=='wait'||select(3,49,7)!=='wait')
        throw Error('Housing capacity or budget comparison failed');
      const occupied=idx(6,9);
      if(labAnnexSite(eco.labShelters,()=>true,j=>j!==occupied))throw Error('Blocked approach');
      // Leave two unmet beds so the geometry test exercises the wing.
      cols.slice(5).forEach(c=>c.alive=false);
      labDevelop();
      const wing=eco.labShelters.find(s=>s.annex);
      if(!wing)throw Error('Expected annex '+JSON.stringify(eco.labDevelopment));
      if(wall.some((b,k)=>b!==st[wing.cells[k]]||!b.built))throw Error('Changed original wall');
      const fresh=wing.cells.slice(5).map(j=>st[j]).filter(Boolean);
      if(fresh.filter(b=>b.t==='wall').length!==10||fresh.filter(b=>b.t==='door').length!==1||
         fresh.filter(b=>b.t==='bed').length!==2||fresh.some(b=>b.t!=='bedfoot'&&(b.built||b.paid)))
        throw Error('Incorrect annex cost or construction state');
      if([7,12,17].some(k=>st[wing.cells[k]]))throw Error('Blocked aisle');
      for(const b of fresh)b.built=true;
      recalcRooms();refreshHomes();
      if(homes[homeOf[wing.cells[7]]]?.mode!=='barracks'||homes[homeOf[cells[7]]]?.mode!=='barracks')
        throw Error('Failed to enclose both rooms');
    }""")
    print("Barracks extension, original wall, aisle and private room checks passed")
    browser.close()
