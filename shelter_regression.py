"""Exercise a real floor reservation and its lifecycle in a fresh Lab game."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    page = browser.new_page(viewport={'width':390,'height':800}, has_touch=True)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    html = Path('index.html').read_text()
    page.route('**/*', lambda route: route.fulfill(body=html, content_type='text/html')
               if route.request.resource_type == 'document' else route.abort())
    page.goto('http://localhost/index.html?seed=8127')
    page.evaluate("()=>{if(!document.querySelector('dialog[open]'))labUI()}")
    toggle = page.locator('#labFloorRest')
    assert toggle.is_checked()
    toggle.uncheck()
    assert page.evaluate('!labSample().floorRest')
    toggle.check()
    assert page.evaluate('labSample().floorRest')
    page.evaluate("document.querySelector('dialog[open]').close()")
    print(page.evaluate("""()=>{
      const check=(ok,msg)=>{if(!ok)throw Error(msg)};
      labFast=labAutoManagement=true;labDevelop();
      const resting=()=>cols.find(c=>c.job?.restTile!=null);
      while(dayCount<3&&!resting())step(.05);
      const c=resting();
      check(c&&c.path.length,'no natural reservation');
      const i=c.job.restTile,k='rest'+i,id=c.id,other=cols.find(o=>o!==c);
      check(c.job.bed===-1&&indoorT(i)&&res.get(k)===id&&isRes(k,other),'exclusivity');
      check(!reserve(other,k),'double booking');
      check(jobText(c).includes('reserved'),'walking label');
      const h=homes[homeOf[i]];
      check(restFloorOpen(c,i),'floor not available');
      for(const j of h.tiles)if(nb4(j).some(n=>st[n]?.t==='door'))
        check(!restFloorOpen(c,j),'door threshold');
      fireA[i]=1;check(!restFloorOpen(c,i),'fire');fireA[i]=0;
      zone[i]=1;check(!restFloorOpen(c,i),'storage');zone[i]=0;
      h.mode='owned';check(!restFloorOpen(c,i),'private');h.mode='barracks';
      const temp=tileTemp;
      try{
        tileTemp=()=>-20;check(!restTemperatureOK(c,i),'cold');
        tileTemp=()=>55;check(!restTemperatureOK(c,i),'heat');
      }finally{tileTemp=temp}
      const snapshot=saveStr();
      endJob(c);check(!res.has(k),'interruption cleanup');
      startJob(c,{type:'Sleep',bed:-1,recover:true},[]);c.sleeping=true;
      reconsiderColdRest(c);
      check(c.job.recover&&!c.sleeping&&restFloorOpen(c,c.job.restTile)&&res.get('rest'+c.job.restTile)===id,'cold recovery reroute');
      endJob(c);
      check(deserialize(JSON.parse(snapshot)),'restore');
      const sleeper=colById(id);
      check(sleeper.job.restTile===i&&res.get(k)===id&&sleeper.rk.includes(k),'restore reservation');
      for(let t=0;t<1200&&sleeper.job?.restTile===i&&!sleeper.sleeping;t++)doJob(sleeper,.05);
      check(sleeper.sleeping&&tileOf(sleeper)===i,'arrival');
      check(jobText(sleeper).includes('barracks floor'),'sleep label');
      const before=sleeper.rest;sleeper.food=80;sleeper.rest=10;
      doJob(sleeper,.05);check(Math.abs(sleeper.rest-10.1)<.001,'ground recovery speed');
      sleeper.rest=99.99;doJob(sleeper,.05);
      check(!sleeper.sleeping&&!res.has(k),'wake cleanup');
      check(deserialize(JSON.parse(snapshot)),'second restore');
      const redirected=colById(id);
      homes[homeOf[i]].mode='owned';doJob(redirected,.05);
      check(!redirected.job&&!res.has(k),'private conversion cleanup');
      return {id,i,restBefore:before};
    }"""))
    assert not errors, errors
    browser.close()
