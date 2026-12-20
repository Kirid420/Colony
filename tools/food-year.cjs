const fs=require('fs'),{chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium'});try{let p=await b.newPage({viewport:{width:820,height:636}});p.on('pageerror',e=>console.log(e.message));await p.route('http://colony.test/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html')}));await p.addInitScript(()=>{let n=42;Math.random=()=>((n=(n*1664525+1013904223)>>>0)/4294967296)});await p.goto('http://colony.test/');
// Defaults reproduce the 72-tile stress scenario. --normal uses the game's 0.05 step.
const normal=process.argv.includes('--normal');
const days=Number(process.env.DAYS||60),width=Number(process.env.FIELD_WIDTH||12);
if(!Number.isInteger(width)||width<1||width>12||!Number.isInteger(days)||days<1)throw Error('Invalid test dimensions');
let result=await p.evaluate(width=>{
document.querySelector('#nglandb').click();setSpeed(0);cam={x:28.5,y:27.5,z:58};time=.44;eco.weather='clear';ov=false;
// Isolate food production from a prepared spring farm in standard play.
if(labFast||eco.labFounding)throw Error('unexpected mode');
dayCount=1;time=.26;
items.fill(null);zone.fill(0);st.fill(null);crop.fill(null);zcrop.fill(null);
const x0=Math.floor(cols[0].x),y0=Math.floor(cols[0].y);
const at=(x,y)=>idx(x0+x,y0+y);
for(let x=-8;x<=8;x++)for(let y=-6;y<=6;y++){
 const i=at(x,y);ter[i]=0;soil[i]=0;obj[i]=items[i]=st[i]=null;zone[i]=0;
 if(Math.abs(x)===8||Math.abs(y)===6)st[i]={t:'wall',built:true};
}
st[at(0,6)]={t:'door',built:true,dtype:'front'};
st[at(4,0)]={t:'stove',built:true,fuel:0};
for(let j=0;j<cols.length;j++){
 const c=cols[j];endJob(c);c.x=x0+j+.5;c.y=y0+2.5;
 st[at(j*2-5,4)]={t:'bed',built:true};
}
for(let x=-6;x<=6;x++)for(let y=-4;y<=-1;y++){
 const i=at(x,y);zone[i]=1;
}
for(const [x,t,q] of [[-6,'meal',25],[-5,'veg',35],[-4,'wood',65],[-3,'parka',5]])items[at(x,-3)]={t,q};
for(const x of [-6,-5])st[at(x,-2)]={t:'cellar',built:true,inv:{}};
st[at(6,0)]={t:'meatrack',built:true};
for(let x=-Math.floor(width/2);x<Math.ceil(width/2);x++)for(let y=8;y<14;y++){
 const i=at(x,y);ter[i]=0;soil[i]=0;obj[i]=null;zone[i]=2;zcrop[i]='veg';
}
cols[0].pri.Farm=1;cols[1].pri.Cook=1;cols[2].pri.Haul=1;
eco.companyRetail=true;eco.welfare=true;stockDirty=true;LST.t=-1;recalcRooms();
const ids=cols.map(c=>c.id);
return ids
},width);console.log('founders',result);
for(let d=0;d<days;d++){
const snapshot=await p.evaluate(({ids,normal})=>{
 let hungry=0;
 const ticks=normal?12000:3000;
 for(let j=0;j<ticks;j++){step(600/ticks);if(j%(ticks/24)===0&&cols.some(c=>c.alive&&c.food<20))hungry++}
 const a=cols.filter(c=>ids.includes(c.id)&&c.alive);
 const S=stock(),batch=mealBatch(S);
 const foodValue=inventory=>Object.entries(inventory||{}).reduce((n,[t,q])=>n+(FOOD[t]?.f||0)*q,0);
 const pocketFood=a.reduce((n,c)=>n+foodValue(c.pocket),0);
 const looseVeg=items.reduce((n,it,i)=>n+(it?.t==='veg'&&zone[i]!==1?it.q:0),0);
 const P=pantry(),F=eco.foodProduction||{};
 const founderDeaths=labEvents.filter(e=>e.type==='death'&&ids.includes(e.id))
  .map(({day,id,reason})=>({day,id,reason}));
 const foundersAway=awayCols.filter(c=>ids.includes(c.id)).length;
 return {day:dayCount,founderDeaths,foundersAway,founders:a.length,pop:cols.filter(c=>c.alive).length,hungry,
 harvested:F.veg||0,mealsMade:F.meal||0,spoiled:eco.foodSpoiledTotal||0,
 veg:S.veg||0,meals:S.meal||0,canCook:+!!batch,days:+P.days.toFixed(1),preserved:[...WINTER_FOOD].reduce((v,t)=>v+(S[t]||0),0),
 exportedVeg:eco.foodExports?.veg||0,looseVeg,pocketFood,parkaStock:S.parka||0,
 coats:a.filter(c=>wornIn(c,'garment')==='parka').length,health:Math.min(...a.map(c=>Math.round(c.health)))}
},{ids:result,normal});console.log(JSON.stringify(snapshot))
}
}finally{await b.close()}})()
