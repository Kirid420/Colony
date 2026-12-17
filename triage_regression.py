"""Exercise a blocked casualty, hungry patient, and last standing responder."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    html = Path("index.html").read_text()
    page.route("**/*", lambda route: route.fulfill(body=html, content_type="text/html")
               if route.request.resource_type == "document" else route.abort())
    page.goto("http://localhost/index.html?seed=4242")
    print(page.evaluate("""()=>{
      const check=(v,msg)=>{if(!v)throw Error(msg)};
      const [doc,blocked,hungry,stable]=cols;
      for(let x=2;x<=18;x++)for(let y=2;y<=12;y++){
        const i=idx(x,y);
        ter[i]=Math.max(Math.abs(x-6),Math.abs(y-6))===2?2:0;
        obj[i]=st[i]=null;
      }
      for(const [p,x] of [[doc,10],[blocked,6],[stable,11],[hungry,16]]){
        endJob(p);p.x=x+.5;p.y=6.5;p.z=0;
        p.downed=p!==doc;p.health=p.downed?20:100;p.food=80;
        p.wounds=[];p.bleed=p.sick=p.inf=0;
      }
      blocked.bleed=.05;hungry.food=5;
      const initial={...stock()};
      check(initial.meal>0&&initial.medicine>0,'fixture stock');
      check(tryJob(doc,'Doctor')&&doc.job.p===hungry.id&&doc.job.feedOnly,'reachable hunger priority');
      check(eco.medAudit.initialPathFailed===1&&!res.has('doc'+blocked.id),'blocked skipped');
      check(isRes('doc'+hungry.id,stable),'missing patient reservation');
      check(stock().medicine===initial.medicine,'reserved medicine for food');
      endJob(doc);
      check(!res.has('doc'+hungry.id)&&stock().meal===initial.meal,'cancelled feeding');
      check(tryJob(doc,'Doctor')&&doc.path.length,'did not travel');
      for(let i=0;i<1200&&doc.job;i++)doJob(doc,.05);
      check(!doc.job&&hungry.food>5&&stock().meal===initial.meal-1,'meal delivery');
      check(hungry.health===20&&stock().medicine===initial.medicine&&eco.medAudit.patientsFed===1,'food granted healing or spent medicine');
      blocked.x=14.5;hungry.food=0;
      check(tryJob(doc,'Doctor')&&doc.job.p===blocked.id&&doc.job.medReserved,'bleeding priority');
      endJob(doc);
      // Make one available volunteer and make everyone else ineligible.
      for(const p of cols){endJob(p);p.drafted=true;p.downed=false;p.bleed=0;p.food=80}
      hungry.drafted=false;hungry.downed=true;hungry.food=3;
      doc.pri.Doctor=0;doc.food=doc.rest=90;doc.health=100;
      dispatchRelief();check(!doc.job,'drafted worker redirected');
      doc.drafted=false;doc.sleeping=true;
      dispatchRelief();check(!doc.job,'sleeper redirected');
      doc.sleeping=false;hungry.bleed=.1;
      dispatchRelief();check(!doc.job,'unassigned worker treating bleeding');
      hungry.bleed=0;
      const meals=stock().meal;
      animals.push({t:'raider',alive:true,x:60,y:40});
      dispatchRelief();
      check(!doc.job&&eco.medAudit.reliefRaidDeferrals===1,'active raid dispatched');
      animals.pop();
      doc.job={type:'Haul'};
      dispatchRelief();check(doc.job.type==='Haul','interrupted hauling');
      doc.job=null;
      dispatchRelief();dispatchRelief();
      check(doc.job?.relief&&doc.job.feedOnly&&eco.medAudit.reliefAssigned===1,'duplicate or missed volunteer');
      endJob(doc);
      check(eco.medAudit.reliefInterrupted===1&&!res.has('doc'+hungry.id)&&
            stock().meal===meals&&doc.pri.Doctor===0,'interruption leaked resources or priority');
      for(const p of cols){p.drafted=false;p.downed=true;p.food=5}
      dispatchRelief();
      const row=labSample();
      check(row.standingAdults===0&&row.hungryDowned===cols.length&&row.activeDoctors===0,'care audit');
      labUI();
      check(document.querySelector('dialog[open]').textContent.includes('No standing adult'),'missing warning');
      return 'Triage, blocked route, reservations, feeding cost and collapse warning passed';
    }"""))
    assert not errors, errors
    browser.close()
