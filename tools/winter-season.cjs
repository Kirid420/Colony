const fs=require('fs'),{chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium'});try{let p=await b.newPage({viewport:{width:820,height:636}});p.on('pageerror',e=>console.log(e.message));await p.route('http://colony.test/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html')}));await p.addInitScript(()=>{let n=42;Math.random=()=>((n=(n*1664525+1013904223)>>>0)/4294967296)});await p.goto('http://colony.test/');
let result=await p.evaluate(()=>{
document.querySelector('#nglandb').click();setSpeed(0);cam={x:28.5,y:27.5,z:58};time=.44;eco.weather='clear';ov=false;
// Isolate first-winter access to a stocked, heated shelter in standard play.
if(labFast||eco.labFounding)throw Error('unexpected mode');
dayCount=3*SEASON_LEN+1;time=dayCount-1+.26;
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
 const t=['veg','meat','wood','parka'][y+4];
 if(t!=='parka'||x<0)items[i]={t,q:stackLimit(t)};
}
eco.companyRetail=true;eco.welfare=true;stockDirty=true;LST.t=-1;recalcRooms();
const ids=cols.map(c=>c.id);
return ids
});console.log('founders',result);
for(let d=0;d<15;d++){
const snapshot=await p.evaluate(ids=>{
 for(let j=0;j<12000;j++)step(.05);
 const a=cols.filter(c=>ids.includes(c.id)&&c.alive);
 const S=stock(),batch=mealBatch(S);
 return {veg:S.veg||0,meat:S.meat||0,batchPossible:!!batch,woodLeft:S.wood||0,parkaStock:S.parka||0,
  cooking:a.filter(c=>c.job?.type==='Cook').length,storedFood:Object.entries(S).filter(([t])=>FOOD[t]).reduce((n,[t,q])=>n+q,0),
  dayCount,alive:a.length,lowFood:a.filter(c=>c.food<20).length,coats:a.filter(c=>wornIn(c,'garment')==='parka').length,cooked:eco.cookCycles||0,foodTrips:eco.foodCollections||0,wood:eco.fuelWoodUsed||0,hp:a.map(c=>Math.round(c.health)),meals:stock().meal||0}
},result);console.log(JSON.stringify(snapshot));if(!snapshot.alive)break
}
}finally{await b.close()}})()
