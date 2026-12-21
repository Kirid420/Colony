import json,sys,os,shutil,time,pathlib
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright
seed=int(sys.argv[1]);layout=sys.argv[2];enabled=sys.argv[3]=='on';years=int(sys.argv[4])
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler);Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,args=['--no-sandbox']);p=b.new_page(accept_downloads=True)
 errors=[];p.on('pageerror',lambda e: errors.append(str(e)))
 p.on('console',lambda m: errors.append(m.text) if 'Lab sample failed' in m.text else None)
 p.goto(f'http://127.0.0.1:{server.server_port}/index.html?seed={seed}&layout={layout}')
 p.evaluate('labUI()');dlg=p.locator('dialog[open]')
 dlg.get_by_role('checkbox',name='Adaptive development',exact=False).check()
 dlg.get_by_role('checkbox',name='Zone private residential',exact=False).set_checked(enabled)
 print('START',seed,layout,enabled,flush=True)
 for yr in range(years):
  dlg.get_by_role('button',name='Fast run 1 year',exact=True).click()
  # The dialog is recreated after the actual Lab finishes.
  p.get_by_role('button',name='Export JSON',exact=True).wait_for(timeout=40*60*1000)
  dlg=p.locator('dialog[open]')
  with p.expect_download() as download:p.get_by_role('button',name='Export JSON',exact=True).click()
  report=json.loads(download.value.path().read_text()); rows=report['records'];d=report['current']
  fp=pathlib.Path(f'lab-plots2-{seed}-{layout}-{sys.argv[3]}-year{yr+1}.json');fp.write_text(json.dumps(report))
  print('RESULT',yr+1,'day',d['day'],'pop',d['population'],'food',d['foodDays'],'unhoused',d['unhoused'],'retailers',d['retailers'],'manufacturers',d['manufacturers'],'plots',json.dumps(d['privateDevelopment']), 'errors',errors,flush=True)
  assert not errors and report['seed']==seed and report['adaptive'] and not report['peaceful']
  days=[r['day'] for r in rows];assert days==list(range(days[0],days[-1]+1)),days
  assert d['day']==1+(yr+1)*60 or not d['population'],d['day']
  assert all(x['privateDevelopment']['enabled']==enabled for x in rows[1:])
  for r in rows:
   dev=r['privateDevelopment']
   assert dev['layout']==layout
   for q in dev['plots']:
    if q['labZoned']:
     assert q['layout']==layout and q['x1']-q['x0']==4 and q['y1']-q['y0']==4,q
     assert not q['reserved'] or (not q['listed'] and q['owner'] is None),q
  for r in rows:
   if r['day']<=yr*60:continue
   print('DAILY',json.dumps({k:r[k] for k in ['day','population','foodDays','unhoused','treasury','retailers','manufacturers','privateDevelopment']},separators=(',',':')),flush=True)
  if not d['population']:break
 b.close()
