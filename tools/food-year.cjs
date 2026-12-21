const fs=require('fs'),{chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:process.env.CHROMIUM||(fs.existsSync('/usr/lib/chromium/chromium')?'/usr/bin/chromium':undefined)});try{let p=await b.newPage({viewport:{width:820,height:636}});const pageErrors=[];p.on('pageerror',e=>{pageErrors.push(e.message);console.error(e.message)});await p.route('http://colony.test/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html')}));await p.addInitScript(()=>{let n=42;Math.random=()=>((n=(n*1664525+1013904223)>>>0)/4294967296)});await p.goto('http://colony.test/');
// Defaults reproduce the 72-tile stress scenario. --normal uses the game's 0.05 step.
const normal=process.argv.includes('--normal'),prepared=process.argv.includes('--prepared');
const days=Number(process.env.DAYS||60),width=Number(process.env.FIELD_WIDTH||12);
if(!Number.isInteger(width)||width<1||width>12||!Number.isInteger(days)||days<1)throw Error('Invalid test dimensions');
let result=await p.evaluate(width=>{
const site={seed:NG.seed,cell:NG.cell,name:NG.siteObj?.name};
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
return {ids,site,origin:[x0,y0]}
},width);console.log(JSON.stringify({scenario:prepared?'winter-provisioned':'baseline',normal,days,width,...result}));
for(let d=0;d<days;d++){
const snapshot=await p.evaluate(({ids,normal,prepared,origin})=>{
 let provisioned=null;
 // Controlled day-46 intervention, not free resources in ordinary play.
 // Separate, reachable floor stock; do not overwrite existing inventory or furniture.
 if(prepared&&dayCount===46){
  const [ox,oy]=origin, targets={hardtack:250,wood:300,parka:10}, placed={};
  for(const [t,q] of Object.entries(targets)){
   let remaining=q;for(let y=-5;y<=5&&remaining;y++)for(let x=-7;x<=7&&remaining;x++){
    const i=idx(ox+x,oy+y);
    if(st[i]||items[i]||solid(i)||furnitureBlocks(i)||cols.some(c=>c.alive&&tileOf(c)===i))continue;
    const n=Math.min(remaining,stackLimit(t));
    zone[i]=1;items[i]={t,q:n};remaining-=n;
   }
   if(remaining)throw Error('Insufficient test storage for '+t);
   placed[t]=q;
  }
  stockDirty=true;LST.t=-1;pantC={t:-1};
  provisioned={...placed,pantryDays:+pantry().days.toFixed(2)};
 }
 let hungry=0,minFood=null,minHealth=null;

 const ticks=normal?12000:3000;
 for(let j=0;j<ticks;j++){step(600/ticks);if(j%(ticks/24)===0){const active=cols.filter(c=>ids.includes(c.id)&&c.alive);if(cols.some(c=>c.alive&&c.food<20))hungry++;for(const c of active){minFood=Math.min(minFood??100,c.food);minHealth=Math.min(minHealth??100,c.health)}}}
 const a=cols.filter(c=>ids.includes(c.id)&&c.alive);
 const S=stock(),batch=mealBatch(S);
 const foodValue=inventory=>Object.entries(inventory||{}).reduce((n,[t,q])=>n+(FOOD[t]?.f||0)*q,0);
 const pocketFood=a.reduce((n,c)=>n+foodValue(c.pocket),0);
 const looseVeg=items.reduce((n,it,i)=>n+(it?.t==='veg'&&zone[i]!==1?it.q:0),0);
 const P=pantry(),F=eco.foodProduction||{};
 const founderDeaths=labEvents.filter(e=>e.type==='death'&&ids.includes(e.id))
  .map(({day,id,reason})=>({day,id,reason}));
 const foundersAway=awayCols.filter(c=>ids.includes(c.id)).length;
 return {day:dayCount,provisioned,founderDeaths,foundersAway,founders:a.length,pop:cols.filter(c=>c.alive).length,hungry,minFood:minFood==null?null:+minFood.toFixed(1),minHealth:minHealth==null?null:+minHealth.toFixed(1),
 harvested:F.veg||0,mealsMade:F.meal||0,spoiled:eco.foodSpoiledTotal||0,
 veg:S.veg||0,meals:S.meal||0,canCook:+!!batch,days:+P.days.toFixed(1),preserved:[...WINTER_FOOD].reduce((v,t)=>v+(S[t]||0),0),
 exportedVeg:eco.foodExports?.veg||0,looseVeg,pocketFood,parkaStock:S.parka||0,
 coats:a.filter(c=>wornIn(c,'garment')==='parka').length,health:a.length?Math.min(...a.map(c=>Math.round(c.health))):null,
 hardtack:S.hardtack||0,wood:S.wood||0,coal:S.coal||0,fuel:eco.fuelWoodUsed||0,
 temp:+outTemp().toFixed(1),founderState:a.map(c=>({id:c.id,food:Math.round(c.food),health:Math.round(c.health),rest:Math.round(c.rest),job:c.job?.type||null,garment:wornIn(c,'garment'),indoors:indoorT(tileOf(c)),downed:!!c.downed}))}
},{ids:result.ids,normal,prepared,origin:result.origin});console.log(JSON.stringify(snapshot));if(pageErrors.length)throw Error('Uncaught page error: '+pageErrors.join('; '))
}
}finally{await b.close()}})()
