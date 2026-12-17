"""Exercise the actual Chop handler and verify the saved species after a reload."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import shutil
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"))
 p=b.new_page(viewport={'width':1200,'height':760})
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 html=Path("index.html").read_text()
 p.route("**/*",lambda r:r.fulfill(body=html,content_type="text/html") if r.request.resource_type=="document" else r.abort())
 p.goto("http://localhost/index.html?seed=8127")
 p.wait_for_timeout(800)
 p.evaluate("""()=>{labFast=true;setSpeed(0);cam={x:24,y:20,z:55};time=Math.floor(time)+.4;
 for(let y=14;y<=26;y++)for(let x=14;x<=34;x++){
  let i=idx(x,y);ter[i]=0;obj[i]=items[i]=st[i]=null;ore[i]=0;
 }
 window.kinds=['oak','birch','pine','maple','willow','acacia','jungle','dead','burnt','pine'];
 window.ids=kinds.map((k,j)=>idx(17+3*(j%5),19+3*Math.floor(j/5)));
 for(let j=0;j<ids.length;j++)obj[ids[j]]={t:'tree',k:kinds[j],v:j===9?.01:.42};
 baseDirty=true;for(let n=0;n<16;n++)draw()}""")
 p.screenshot(path='docs/graphics/terrain/trees.jpg',quality=94)
 saved=p.evaluate("""()=>{const oldShadow=SHC,c=cols[0];endJob(c);
 for(const i of ids){c.path=[];c.job={type:'Chop',tgt:i,w:4};doJob(c,.05)}
 if(!baseDirty)throw Error('cache retained');draw();
 if(!SHC||oldShadow===SHC)throw Error('stale shadow after harvest');
 return saveStr()}""")
 p.screenshot(path='docs/graphics/terrain/chop.jpg',quality=94)
 print(p.evaluate("""s=>{deserialize(JSON.parse(s));setSpeed(0);labFast=true;cam={x:24,y:20,z:55};
 for(let j=0;j<ids.length;j++){
 const i=ids[j],o=obj[i];
 if(!isStump(o)||o.sourceTree!==kinds[j]||o.treeVariant!==(j===9?0:8))throw Error(JSON.stringify(o));
 items[i]=null;des[i]=null;
 }
 for(let n=0;n<16;n++)draw();return ids.map(i=>obj[i].sourceTree)}""",saved))
 p.screenshot(path='docs/graphics/terrain/stumps.jpg',quality=94)
 p.evaluate("""()=>{
 const old=[];decObj([0,2,40,'stump',1,2,25,'stump_p',2,2,90,'stump_b'],old);
 if(old.map(stumpSpecies).join()!=='oak,pine,burnt')throw Error('legacy stump');
 const c=cols[0];c.path=[];c.job={type:'Chop',tgt:ids[0],w:2};doJob(c,.05);
 if(obj[ids[0]])throw Error('stump clearance');
 }""")
 assert not errors,errors
 b.close()
