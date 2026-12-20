const fs=require('fs'),{chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium'});try{let p=await b.newPage({viewport:{width:820,height:636}});p.on('pageerror',e=>console.log(e.message));await p.route('http://colony.test/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html')}));await p.addInitScript(()=>{let n=42;Math.random=()=>((n=(n*1664525+1013904223)>>>0)/4294967296)});await p.goto('http://colony.test/');
let result=await p.evaluate(()=>{
document.querySelector('#nglandb').click();setSpeed(0);cam={x:28.5,y:27.5,z:58};time=.44;eco.weather='clear';ov=false;
for(let y=18;y<37;y++)for(let x=17;x<40;x++){
const i=idx(x,y);ter[i]=0;soil[i]=0;st[i]=items[i]=obj[i]=null;zone[i]=0;gh[i]=140}
for(const [x,y,k] of [[22,26,'oak'],[35,25,'pine'],[34,31,'birch'],[23,32,'maple']])obj[idx(x,y)]={t:'tree',k,v:.15};
placePlan('p_house',24,24);for(let i=0;i<N;i++)if(st[i])st[i].built=true;
recalcRooms();baseDirty=true;
const data={};for(let n=0;n<7;n++)draw();
roofView=1;
const roof=roofProfile().get(idx(25,25));
const home=[...roof.households][0];
const worker=cols.find(c=>!c.kid&&c.alive);
const initial=home.residents;
home.residents=[worker.id];
worker.roofBaseline=roofEarnings(worker);
for(const [i,amount] of [2,8,14,20,28,40].entries()){
 worker.roofIncome=amount;worker.roofBaseline=roofEarnings(worker)-amount;
 updateRoofIncome([worker]);
 if(occupiedRoofFinish(roof)!==roofTiers[i])throw Error('tier '+i);
}
home.residents=initial;delete home.roofTier;
roofFinish='slate';
for(const name of ['connected','terrace','mansard','monitor']){
 sel={k:'home',id:home.id};renderInfo();
 const picker=document.querySelector('[data-a="roofstyle"]');
 if(!picker)throw Error('missing roof control');
 picker.value=name;picker.dispatchEvent(new Event('change',{bubbles:true}));
 if(buildingStyle(roof)!==name)throw Error('style '+name);
 draw();data[name]=cv.toDataURL('image/jpeg',.96)

}
home.roofTier=5;
const saved=JSON.parse(JSON.stringify(serialize()));
deserialize(saved);
if(buildingStyle(roofProfile().get(idx(25,25)))!=='monitor')throw Error('style persistence');
if(occupiedRoofFinish(roofProfile().get(idx(25,25)))!=="copper")throw Error("roof save round trip");
return data
});for(const [k,v] of Object.entries(result))fs.writeFileSync('docs/graphics/style-'+k+'.jpg',Buffer.from(v.split(',')[1],'base64'));
}finally{await b.close()}})()
