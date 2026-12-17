"""Paired adaptive Lab runs. Control uses the former stay-put sleep fallback."""
import argparse
import csv
from pathlib import Path
import shutil
import sys
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--days', type=int, default=7)
parser.add_argument('--case', action='append', help='climate/seed, repeatable')
parser.add_argument('--care', action='store_true', help='Run only the shelter policy and include care counts')
parser.add_argument('--staffing', choices=['on','off'], default='off')
args = parser.parse_args()
cases = args.case or ['standard/8127', 'mountain/4242', 'desert/9',
                      'mountain/13337', 'desert/2', 'standard/4242']
fields = 'day population unhoused foodDays treasury haulDelivered'.split()
if args.care:
    fields = ['downedCount', 'infectedCount', 'hungryDowned', 'activeDoctors'] + fields
relief = 'reliefAssigned reliefCompleted reliefInterrupted reliefVolunteers reliefRaidDeferrals reliefUnsafe reliefUnavailable patientsFed'.split() if args.care else []
sleep = 'bed sheltered outdoor reserved invalidated coldDamageChecks'.split()
writer = csv.writer(sys.stdout, lineterminator='\n')
writer.writerow(['climate', 'seed', 'policy', 'staffing', *fields, *sleep, *relief, 'coldChecks', 'deaths'])
html = Path('index.html').read_text()
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for case in cases:
        climate, seed = case.split('/')
        for policy in (['shelter'] if args.care else ['stay', 'shelter']):
            page = browser.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.route('**/*', lambda route: route.fulfill(body=html, content_type='text/html')
                       if route.request.resource_type == 'document' else route.abort())
            page.goto(f'http://localhost/index.html?seed={int(seed)}&climate={climate}')
            page.evaluate("""([control,staffing])=>{
              eco.reliefEnabled=staffing;
              eco.floorRest=!control;
              labFast=labAutoManagement=true;labDevelop();
            }""", [policy == 'stay', args.staffing == 'on'])
            for day in range(2, args.days+2):
                r = page.evaluate("""()=>{
                  const d=dayCount;
                  while(dayCount===d)step(.05);
                  const used=new Set();
                  for(const c of cols){
                    const i=c.job?.restTile;
                    if(i==null)continue;
                    if(used.has(i)||res.get('rest'+i)!==c.id)throw Error('Invalid floor reservation');
                    used.add(i);
                  }
                  return {...labRows.at(-1),deaths:labEvents.filter(e=>e.type==='death'&&e.day===d)
                    .map(e=>e.id+' '+e.reason).join(' / ')};
                }""")
                assert not errors and r['day']==day and r['climate']==climate, errors
                writer.writerow([climate, seed, policy, args.staffing, *(r[k] for k in fields),
                                 *(r['sleepAudit'].get(k, 0) for k in sleep),
                                 *(r['medicalAudit'].get(k, 0) for k in relief),
                                 sum(a['cold'] for a in r['exposure'].values()), r['deaths']])
                sys.stdout.flush()
                if not r['population']:
                    break
            page.close()
    browser.close()
