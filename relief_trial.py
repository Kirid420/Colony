"""Compare three simultaneous casualties with one assigned doctor on a clear lot."""
import csv
from pathlib import Path
import shutil
import sys
from playwright.sync_api import sync_playwright

writer = csv.writer(sys.stdout, lineterminator='\n')
writer.writerow('seed staffing firstAssignmentMinutes firstFeedMinutes lastFeedMinutes bleedingStoppedMinutes reliefVisits volunteerVisits'.split())
html = Path('index.html').read_text()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for seed in (4242, 8127, 13337):
        for enabled in (False, True):
            page = browser.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.route('**/*', lambda route: route.fulfill(body=html, content_type='text/html')
                       if route.request.resource_type == 'document' else route.abort())
            page.goto(f'http://localhost/index.html?seed={seed}')
            page.evaluate("labUI()")
            toggle = page.locator('#labRelief').last
            assert not toggle.is_checked()
            toggle.set_checked(enabled)
            page.evaluate("document.querySelector('dialog[open]').close()")
            result = page.evaluate("""enabled=>{
              const check=(v,m)=>{if(!v)throw Error(m)};
              check(labSample().reliefEnabled===enabled,'Lab switch');
              for(let x=2;x<=20;x++)for(let y=2;y<=16;y++){
                const i=idx(x,y);ter[i]=0;obj[i]=st[i]=null;
              }
              const [doc,wounded,a,b]=cols;
              for(const [n,c] of cols.entries()){
                endJob(c);c.x=5.5+n;c.y=7.5;c.z=0;
                c.pri.Doctor=c===doc?1:0;c.health=100;c.rest=c.food=90;
                c.bleed=c.inf=c.sick=c.thinkT=0;c.wounds=[];
              }
              for(const c of [wounded,a,b]){c.downed=true;c.health=18}
              wounded.bleed=.06;a.food=b.food=4;
              const pri=cols.map(c=>c.pri.Doctor);
              labFast=labAutoManagement=true;
              let assigned=null,first=null,last=null,treated=null;
              for(let t=1;t<=1000;t++){
                step(.05);
                const minutes=+(t*.05*1440/DAY).toFixed(2);
                const jobs=cols.filter(c=>c.job?.type==='Doctor');
                check(new Set(jobs.map(c=>c.job.p)).size===jobs.length,'duplicate');
                check(jobs.every(c=>!c.job.relief||c.pri.Doctor||c.job.feedOnly),'untrained treatment');
                if(jobs.length)assigned??=minutes;
                if(!wounded.bleed)treated??=minutes;
                if(Math.max(a.food,b.food)>4)first??=minutes;
                if(Math.min(a.food,b.food)>4)last??=minutes;
                if(last!=null&&treated!=null)break;
              }
              check(last!=null&&treated!=null,'incomplete care');
              check(cols.every((c,i)=>pri[i]===c.pri.Doctor),'changed priorities');
              const m=eco.medAudit||{};
              if(enabled)check(m.reliefVolunteers>=2&&last!=null,'missed hungry patients');
              else check(!m.reliefAssigned,'disabled policy dispatched');
              return [assigned,first,last,treated,m.reliefAssigned||0,m.reliefVolunteers||0];
            }""", enabled)
            assert not errors, errors
            writer.writerow([seed, 'on' if enabled else 'off', *result])
            sys.stdout.flush()
            page.close()
    browser.close()
