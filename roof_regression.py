"""Exercise roof coverage on a temporary stepped hall. No player saves involved."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

hall = """() => {
 setSpeed(0); time=Math.floor(time)+.5; cam={x:23,y:23,z:25.5};
 const at=(x,y)=>idx(x+10,y+13);
 // U-shaped court opens south. West tower projects north. East annex shares a wall.
 const inside=(x,y)=>(x>=1&&x<=6&&y>=1&&y<=17)||
  (x>=7&&x<=18&&y>=4&&y<=8)||(x>=14&&x<=19&&y>=6&&y<=15)||
  (x>=20&&x<=24&&y>=9&&y<=13)||(x>=7&&x<=9&&y>=14&&y<=17);
 for(let y=-2;y<=20;y++)for(let x=-2;x<=27;x++){
  const i=at(x,y);ter[i]=0;obj[i]=null;st[i]=null;zone[i]=0;items[i]=null;
  let wall=x===19&&y>=8&&y<=14;
  if(!inside(x,y))for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)
   if(inside(x+dx,y+dy))wall=true;
  if(wall)st[i]={t:'wall',built:true};
 }
 for(const [x,y] of [[3,0],[0,8],[7,11],[11,3],[15,16],[25,11],[22,8],[4,18]]){
  if(!st[at(x,y)])throw Error('missing frame');
  st[at(x,y)].t='window';
 }
 for(const [x,y] of [[19,11],[12,9],[6,18]])st[at(x,y)].t='door';
 baseDirty=true;recalcRooms();refreshHomes();
 const check=()=>{
  let count=0;
  for(let y=0;y<=18;y++)for(let x=0;x<=25;x++){
   const i=at(x,y),expected=inside(x,y)&&!st[i];
   if(indoorT(i)!==expected)throw Error('coverage '+x+','+y);
   if(expected)count++;
  }
  return count;
 };
 const count=check(),breach=at(0,5),wall=st[breach];
 st[breach]=null;recalcRooms();draw();
 if(indoorT(at(4,5))||!indoorT(at(22,11)))throw Error('breach leaked across annex');
 st[breach]=wall;recalcRooms();refreshHomes();baseDirty=true;check();
 // Temporarily close the courtyard mouth, then reopen it.
 const gap=[];
 for(let x=11;x<=12;x++){
  const i=at(x,15);gap.push(i);st[i]={t:'wall',built:true};
 }
 recalcRooms();
 const enclosedCourt=indoorT(at(11,12));
 for(const i of gap)st[i]=null;
 recalcRooms();refreshHomes();baseDirty=true;check();
 return {count,enclosedCourt};
}"""

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
    page = browser.new_page(viewport={"width": 1160, "height": 780})
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    html = Path("index.html").read_text()
    page.route("**/*", lambda r: r.fulfill(body=html, content_type="text/html")
               if r.request.resource_type == "document" else r.abort())
    page.goto("http://localhost/index.html?seed=8127")
    page.wait_for_timeout(800)
    print("Hall checks", page.evaluate(hall))
    page.wait_for_timeout(1200)
    for name in ("hall", "coverage", "interior"):
        page.locator("#roofb").click(timeout=4000)
        page.evaluate("()=>{for(let n=0;n<12;n++)draw()}")
        if name == "hall":
            page.evaluate("""() => {
              const roof=drawRoofTile,door=tileDoor,pane=drawWindowPane;
              const areas=[],doors=[],windows=[];
              try {
                drawRoofTile=(i,s,...args)=>{areas.push(s.area);roof(i,s,...args)};
                tileDoor=(b,i,...args)=>{doors.push(i);door(b,i,...args)};
                drawWindowPane=(i,d)=>{windows.push(i);pane(i,d)};
                drawArchitecture(0,10,35,13,31,cam.z);
              } finally {
                drawRoofTile=roof;tileDoor=door;drawWindowPane=pane;
              }
              if(areas.length!==237||areas.some((a,i)=>i&&a<areas[i-1]))
                throw Error('Large roof must cover smaller extensions');
              const at=(x,y)=>idx(10+x,13+y);
              if(doors.join()!==[at(12,9),at(6,18)].join()||
                 windows.join()!==[at(15,16),at(4,18)].join())
                throw Error('Expected only south exterior openings');
            }""")
        page.screenshot(path=f"docs/graphics/{name}.jpg", quality=92)
    assert not errors, errors
    browser.close()
