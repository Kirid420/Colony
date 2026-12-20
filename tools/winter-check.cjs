const fs=require('fs'),{chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium'});try{let p=await b.newPage({viewport:{width:820,height:636}});p.on('pageerror',e=>console.log(e.message));await p.route('http://colony.test/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html')}));await p.addInitScript(()=>{let n=42;Math.random=()=>((n=(n*1664525+1013904223)>>>0)/4294967296)});await p.goto('http://colony.test/');
let result=await p.evaluate(()=>{
document.querySelector('#nglandb').click();setSpeed(0);cam={x:28.5,y:27.5,z:58};time=.44;eco.weather='clear';ov=false;
// Controlled first winter, real job movement and inventory, no Lab or autonomous schedule.
if(labFast||eco.labFounding)throw Error('unexpected mode');
dayCount=3*SEASON_LEN+1;time=dayCount-1+.44;
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
let c=cols.find(o=>o.alive&&!o.kid);
const reload=()=>{const id=c.id;deserialize(JSON.parse(JSON.stringify(serialize())));c=colById(id)};
const run=(stop=()=>false)=>{
 for(let n=0;c.job&&!stop()&&n<1200;n++){time+=.05/DAY;doJob(c,.05)}
 check(!c.job||stop(),'stalled '+JSON.stringify(c.job));
};
for(const a of cols)endJob(a);
st.fill(null);items.fill(null);zone.fill(0);res.clear();
for(let y=18;y<38;y++)for(let x=16;x<41;x++){
 const i=idx(x,y);ter[i]=0;obj[i]=null;
 if(x>=20&&x<=36&&y>=22&&y<=32&&(x===20||x===36||y===22||y===32))st[i]={t:'wall',built:true};
}
c.x=24.5;c.y=26.5;c.z=0;c.food=75;c.rest=90;
const at=x=>idx(x,26),oven=at(32),source=at(22),one=at(28),two=at(26);
st[oven]={t:'stove',built:true,fuel:0};recalcRooms();
const supply=(i,t,q)=>{zone[i]=1;items[i]={t,q};stockDirty=true;LST.t=-1};
const count=t=>items.reduce((n,it)=>n+(it?.t===t?it.q:0),0)+(c.cargo?.[t]||0)+(c.bag?.[t]||0);
items[source]={t:'veg',q:9};zone[one]=1;zone[two]=1;LST.t=-1;stockDirty=true;
check(tryJob(c,'Haul'),'pickup');run(()=>cargoCount(c)>0);
check(c.job?.stage===1,'no cargo');const blocked=c.job.dst;
reload();check(count('veg')===9,'save loss');
supply(blocked,'stone',stackLimit('stone'));run();
check(count('veg')===9&&!cargoCount(c)&&stock().veg===9,'reroute '+JSON.stringify(c.cargo));
const alt=at(24);zone[alt]=1;LST.t=-1;stockDirty=true;
items[source]={t:'wood',q:4};LST.t=-1;
check(tryJob(c,'Haul'),'second pickup');run(()=>cargoCount(c)>0);
check(c.job?.dst===alt,'unexpected wood destination');
pileAt(alt).filter=['meal'];zone[at(31)]=1;LST.t=-1;stockDirty=true;run();
check(!items[alt]&&items[at(31)]?.q===4&&!cargoCount(c),'filter reroute');
supply(at(30),'wood',11);supply(at(25),'parka',1);
check(planFuelCold(c),'fuel plan');run();const fuel=st[oven].fuel;
check(fuel>0&&fuel+count('wood')===15,'fuel '+fuel);
// Simulate exhaustion of normal reserves before a cold-room emergency.
for(const i of items.keys())if(items[i]?.t==='wood')items[i]=null;
for(const [kind,amount] of [['wood',1],['coal',2]]){
 supply(at(30),kind,1);st[oven].fuel=0;
 check(planFuelCold(c),'last '+kind);run();
 check(st[oven].fuel===amount&&count(kind)===0,'emergency '+kind);
}
check(planGear(c,'garment'),'gear');run();check(wornIn(c,'garment')==='parka','coat');
supply(at(25),'parka',1);
check(!planGear(c,'garment'),'a good coat should keep its spare in stock');
c.warmUntil=time+1;
c.gearCD=0;
check(planGear(c),'automatic replacement before expiry');
reload();run();
check(wornIn(c,'garment')==='parka'&&c.warmUntil>time+24&&count('parka')===0,
 'replacement must consume one spare across save and reload');

supply(at(27),'meat',8);eco.mealTarget=2;
check(tryJob(c,'Cook'),'cook '+JSON.stringify(stock()));run(()=>c.job?.paid);
check(c.job?.paid,'no paid batch');const batch=c.job.input;
reload();endJob(c);endJob(c);
const refund=[count('veg'),count('meat')];
for(const [i,it] of items.entries())if(it&&['veg','meat'].includes(it.t))zone[i]=1;
LST.t=-1;stockDirty=true;
check(tryJob(c,'Cook'),'retry');run();
const meals=count('meal');check(meals>0,'no meals');
const where=items.findIndex(it=>it?.t==='meal');zone[where]=1;stockDirty=true;LST.t=-1;
c.food=10;c.money=100;eco.companyRetail=true;
for(const [i,it] of items.entries())if(it&&['veg','meat'].includes(it.t))zone[i]=0;
c.pocket={};LST.t=-1;stockDirty=true;
check(planEat(c)&&c.job?.t==='meal','meal planner');run();
check(c.food>10,'hungry');
check(count('veg')===6&&count('meat')===6,'completed input balance');
c.job={type:'Cook',paid:true,input:['veg',2]};endJob(c);endJob(c);
check(count('veg')===8,'legacy refund');
return {season:seasonIdx(),fuel,batch,refund,meals,food:c.food}
});console.log(JSON.stringify(result));if(result.refund.join()!=='9,8')throw Error('interrupted ingredients lost')
}finally{await b.close()}})()
