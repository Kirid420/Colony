const fs=require('fs'),{chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium'});try{let p=await b.newPage({viewport:{width:820,height:636}});p.on('pageerror',e=>console.log(e.message));await p.route('http://colony.test/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html')}));await p.addInitScript(()=>{let n=42;Math.random=()=>((n=(n*1664525+1013904223)>>>0)/4294967296)});await p.goto('http://colony.test/');
let result=await p.evaluate(()=>{
document.querySelector('#nglandb').click();setSpeed(0);cam={x:28.5,y:27.5,z:58};time=.44;eco.weather='clear';ov=false;
// Isolate perishable stock, indoor company storage and private ownership.
if(labFast||eco.labFounding)throw Error('Unexpected Lab mode');
const failures=[],expect=(ok,msg)=>{if(!ok)failures.push(msg)};
const reset=()=>{stockDirty=true;LST.t=-1;pantC={t:-1}};
st.fill(null);zone.fill(0);items.fill(null);
for(let x=20;x<=30;x++)for(let y=20;y<=30;y++){
 const i=idx(x,y);ter[i]=0;obj[i]=null;
 if(x===20||x===30||y===20||y===30)st[i]={t:'wall',built:true}
}
const bin=idx(25,25),outside=idx(35,25),privateBox=idx(23,24);
ter[outside]=0;obj[outside]=null;
for(const i of [bin,outside,privateBox]){st[i]={t:'cellar',built:true,inv:{}};zone[i]=1}
st[privateBox].owner=cols[0].id;
recalcRooms();reset();
expect(corporateChest(bin),'indoor cellar ignored');
expect(!corporateChest(privateBox),'private inventory exposed');
zone[bin]=zone[privateBox]=0;
const s=st[outside];
s.inv={veg:4*stackLimit('veg')};reset();
expect(hasSpace('carrot'),'free cellar slots overlooked');
expect(!hasSpace('wood'),'wrong category');
s.inv={};reset();
expect(!hasSpace('wood'),'empty cellar advertises wood space');
for(const t of ['apple','beans','veg']){
 s.inv={[t]:10};reset();
 const f=pantry().have/(10*FOOD[t].f);
 expect(f<=1&&f>0,t+' credit '+f);
}
s.inv={};const ground=idx(34,25);ter[ground]=0;zone[ground]=1;
items[ground]={t:'fish',q:20};reset();
expect(pantry().have<20*FOOD.fish.f,'fish treated as preserved');
dayCount=20;time=19.6;eco.weather='heat';s.t='chest';
s.inv={fish:stackLimit('fish')};reset();
const before=s.inv.fish+20,prior=eco.foodSpoiledTotal||0;
spoilFood();spoilBins();
const lost=before-(s.inv.fish||0)-(items[ground]?.q||0);
expect(s.inv.fish<stackLimit('fish'),'missing bin loss fixture');
expect(lost===eco.foodSpoiledToday&&lost===eco.foodSpoiledTotal-prior,'missing spoilage');
dayCount=2*SEASON_LEN;expect(pantrySeason(),'final summer day');
const energy=100000,v=FOOD.veg.f;
expect(protectedExport('veg',50,energy,5,0)===0,'exports during shortfall');
const first=protectedExport('veg',50,energy,5,3.1*v);
expect(first===3,'excess export');
expect(protectedExport('meal',50,energy,5,3.1*v-first*v*reserveCredit('veg'))===0,'shared reserve');
expect(protectedExport('stone',5,energy,5,0)===5,'non-food export');
// A real craft job must pick up the roots and consume them once.
zone[outside]=zone[ground]=0;zone[bin]=1;
items.fill(null);st[bin].inv={veg:4};
const rack=idx(28,26);st[rack]={t:'meatrack',built:true,auto:true};
const c=cols.find(c=>c.alive&&!c.kid);endJob(c);
c.x=22.5;c.y=23.5;c.z=0;c.food=c.rest=90;
recalcRooms();reset();
dayCount=20;time=19.6;eco.weather='heat';
expect(!pantry().open.includes('chuno'),'warm recipe');
dayCount=46;time=45.26;eco.weather='blizzard';
expect(freezing()&&pantry().open.includes('chuno'),'cold recipe');
expect(tryJob(c,'Craft'),'craft plan');
for(let j=0;c.job&&j<1600;j++){time+=.05/DAY;doJob(c,.05)}
const made=items.reduce((n,o)=>n+(o?.t==='chuno'?o.q:0),0);
expect(!st[bin].inv.veg&&made===3&&eco.foodProduction?.chuno===3,'cellar to rack');
dayCount=60;expect(winterDaysNeeded()===1&&guardingPantry(),'winter countdown');
dayCount=61;expect(!guardingPantry(),'spring release');
st[bin].inv={veg:30};reset();statusRows.t=-1;
expect(statusRows().some(r=>r.t.includes('Ingredients ready')),'kitchen hint');
// Exercise the real ship manifest. A raw calorie surplus can hide a pantry deficit.
dayCount=47;time=46.3;eco.autoExport=true;eco.keep={veg:0};eco.medAutoSupply=false;
zone.fill(0);items.fill(null);
const supply=n=>{
 zone.fill(0);items.fill(null);
 for(let j=0;n>0;j++){
  const i=idx(40+j%10,20+Math.floor(j/10)),q=Math.min(stackLimit('veg'),n);
  st[i]=null;zone[i]=1;items[i]={t:'veg',q};n-=q;
 }
 reset();
};
const manifest=()=>{shipArrives();return eco.deliv.filter(d=>d.kind==='ship'&&d.t==='veg').reduce((n,d)=>n+d.n,0)};
const need=cols.filter(c=>c.alive).length*70*winterDaysNeeded();
supply(Math.ceil(need*1.3/FOOD.veg.f));
expect(pantry().have<need&&manifest()===0,'short pantry shipment');
supply(1745);const shipped=manifest();
expect(shipped>0&&(stock().veg-shipped)*KEEP_RAW.veg*FOOD.veg.f>=need,'winter dispatch');
const order=eco.deliv.find(d=>d.kind==='ship'&&d.t==='veg');
expect(order?.automaticShip&&automaticFoodPickup(order,40)===40,'surplus pickup');
// The stove uses the surplus while the hauler is en route to the stockpile.
supply(Math.ceil(need*1.3/FOOD.veg.f));
const source=items.findIndex(it=>it?.t==='veg');
const beforePickup=items[source].q;
c.job={type:'Haul',lg:'deliver',deliv:order.id,need:[['veg',10]],src:source,srcT:'veg'};
doFetch(c,c.job);
expect(items[source].q===beforePickup&&!c.bag?.veg&&!c.job.need[0][1],'stale order pickup');
endJob(c);
// A manual order may explicitly spend the reserve.
askDelivery('ship','veg',10,order.price);
const manual=eco.deliv.find(d=>d!==order&&d.kind==='ship'&&d.t==='veg');
expect(manual&&automaticFoodPickup(manual,10)===10,'manual override');
return {shipped,made,lost,reported:eco.foodSpoiledToday,failures}
});console.log(result);if(result.failures.length)process.exitCode=1;
}finally{await b.close()}})()
