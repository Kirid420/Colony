const fs=require('fs'),{chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium'});try{let p=await b.newPage({viewport:{width:1360,height:1020}});p.on('pageerror',e=>console.log(e.message));await p.route('http://colony.test/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html')}));await p.addInitScript(()=>{let n=42;Math.random=()=>((n=(n*1664525+1013904223)>>>0)/4294967296)});await p.goto('http://colony.test/');
let result=await p.evaluate(()=>{
document.querySelector('#nglandb').click();setSpeed(0);cam={x:32,y:28,z:34};time=.44;eco.weather='clear';ov=false;
for(let y=10;y<46;y++)for(let x=10;x<54;x++){
const i=idx(x,y);ter[i]=0;soil[i]=0;st[i]=items[i]=obj[i]=null;zone[i]=0;gh[i]=140}
// Run from repo root with Playwright and Chromium. All edits are in a disposable page.
const put=(x,y,t)=>st[idx(x,y)]={t,built:true,dtype:'interior'};
const floors=new Set();
for(const [l,t,r,b] of [
 [21,20,28,25],[28,20,36,25],[36,20,42,25],
 [21,25,27,32],[36,25,42,32],[21,32,30,37],[30,32,38,37],[38,32,42,37],
 [23,15,28,20],[32,17,36,20],[38,14,44,20],
 [14,22,21,28],[16,28,21,35],[42,23,46,26],[46,19,50,30],
 [42,33,48,39],[24,37,29,41],[31,37,36,39],[17,35,20,38]
]){
 for(let x=l;x<=r;x++)for(let y=t;y<=b;y++)
  if(x===l||x===r||y===t||y===b)put(x,y,'wall');else floors.add(idx(x,y));
}
for(const [x,y] of [[26,20],[34,20],[40,20],[28,22],[36,23],[24,25],[39,25],[24,32],[39,32],[30,34],[38,35],[21,24],[21,31],[18,28],[42,24],[46,24],[42,35],[26,37],[33,37],[18,35],[18,38],[26,41],[33,39],[45,39],[31,32],[31,25]])put(x,y,'door');
for(const [x,y] of [[22,37],[28,41],[35,39],[40,37],[47,39],[48,30],[15,28],[38,32],[23,25],[24,15],[42,14]])put(x,y,'window');
const yard=idx(32,29);
for(const [x,y,k] of [[32,29,'maple'],[29,30,'birch'],[15,18,'pine'],[45,16,'oak'],[40,41,'pine'],[22,40,'birch']])obj[idx(x,y)]={t:'tree',k,v:.15};
recalcRooms();baseDirty=true;
const data={};
for(let n=0;n<32;n++)draw();
for(const v of [0,1]){
 roofView=v;draw();data[v?'roof':'open']=cv.toDataURL('image/jpeg',.95);
}
const profile=roofProfile();
const stats={floors:floors.size,missing:[...floors].filter(i=>!profile.has(i)).length,
 buildings:new Set(profile.values()).size,coveredYard:profile.has(yard),overGrass:[...profile.keys()].filter(i=>!floors.has(i)&&!st[i]).length};
for(const name of Object.keys(roofColors)){roofFinish=name;draw();data['material-'+name]=cv.toDataURL('image/jpeg',.96)}roofFinish='slate';
for(const z of [9,14,24,48]){cam.z=z;draw()}
obj[yard]=obj[idx(29,30)]=null;
recalcRooms();stats.bareYardRoof=roofProfile().has(yard);
cam.z=34;baseDirty=true;for(let n=0;n<12;n++)draw();data.bare=cv.toDataURL("image/jpeg",.95);
return {data,stats}
});
console.log(result.stats);
for(const [k,v] of Object.entries(result.data))fs.writeFileSync('docs/graphics/stress-'+k+'.jpg',Buffer.from(v.split(',')[1],'base64'));
if(result.stats.missing||result.stats.overGrass)process.exitCode=1;
}finally{await b.close()}})()
