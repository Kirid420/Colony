"""Isolate farm zoning and the first barracks wing on desert seed 9."""
import csv
import shutil
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

# Apply instrumentation to an in-memory copy only. Fail if the code moves.
def replace_once(source, marker, replacement):
    assert source.count(marker) == 1, marker
    return source.replace(marker, replacement)


def instrument(source, mode):
    harvest = "foodOutput(cr.t||'veg',n);"
    source = replace_once(source, harvest, "window.harvestUnits+=n;" + harvest)
    for label, suffix in [('expansion', 'audit.added++'), ('founding', 'audit.farms++')]:
        marker = "zone[i]=2;zcrop[i]='veg';" + suffix
        source = replace_once(source, marker, f"if(inFront(i))changes.push('{label}@'+i);" + marker)
    if mode != 'baseline':
        for suffix in ['||a-b);\n for(const i of ranked.slice', '||dist(a)-dist(b)).slice(0,Math.min(12']:
            marker = 'localFertility(b)-localFertility(a)' + suffix
            source = replace_once(source, marker, 'Number(inFront(a))-Number(inFront(b))||' + marker)
    if mode == 'farms_only':
        marker = 'if(parent.annex||!shared(parent))continue;'
        source = replace_once(source, marker, 'if(parent===shelters[0])continue;' + marker)
    return source


if __name__ == '__main__':
    source = Path('index.html').read_text()
    writer = csv.writer(sys.stdout, lineterminator='\n')
    fields = 'day population unhoused annexesPlanned farms harvestUnits foodDays treasury haulDelivered haulLoads'.split()
    writer.writerow(['policy', *fields, 'frontageFarmOrders'])
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        for mode in ('baseline', 'farms_only', 'farms_and_wing'):
            page = browser.new_page()
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            html = instrument(source, mode)
            page.route('**/*', lambda route: route.fulfill(body=html, content_type='text/html')
                       if route.request.resource_type == 'document' else route.abort())
            page.goto('http://localhost/index.html?seed=9&climate=desert')
            page.evaluate("""()=>{
              window.harvestUnits=0;window.changes=[];
              window.inFront=i=>{
                const s=eco.labShelters?.[0];
                if(!s)return false;
                const dx=X(i)-X(s.origin),dy=Y(i)-Y(s.origin);
                return (dx>=0&&dx<5&&dy>=5&&dy<9)||(dx===2&&dy===9);
              };
              eco.floorRest=false;labFast=labAutoManagement=true;labDevelop();
              if(eco.labShelters[0].origin!==2758)throw Error('First lot changed');
            }""")
            for day in range(2, 9):
                row = page.evaluate("""()=>{
                  const d=dayCount;
                  while(dayCount===d)step(.05);
                  return {...labRows.at(-1),harvestUnits,farms:zone.filter(z=>z===2).length,
                          changes:changes.splice(0)};
                }""")
                assert not errors and row['day'] == day and row['climate'] == 'desert', errors
                writer.writerow([mode, *(row[k] for k in fields), ' '.join(row['changes'])])
                sys.stdout.flush()
            page.close()
        browser.close()
