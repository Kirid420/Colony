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
 const surface=roofSurface(roof,'slate'),{c,tile}=surface,g=c.getContext('2d');
 const w=c.width-10,h=c.height-10;
 g.translate(5,5);
 function box(x,y,a,b,color){g.fillStyle=color;g.fillRect(x,y,a,b)}
 function windows(x,y,n){
  for(let i=0;i<n;i++){
   const l=x+i*33;
   box(l-2,y-2,28,21,'#372b24');box(l,y,24,17,'#e0a259');
   for(let j=0;j<3;j++){box(l+1+8*j,y+1,6,15,'#43576a');box(l+1+j*8,y+1,6,5,'#8cabb4')}
  }
 }
 function deck(x,y,a,b){
  box(x,y,a,b,'#534536');
  for(let j=0;j<b;j+=13)for(let i=-(j%2)*13;i<a;i+=26){
   const left=Math.max(i,0);
   box(x+left,y+j,Math.min(i+25,a)-left,Math.min(12,b-j),'hsl(35,17%,'+(54+hx(i,j)*9)+'%)');
  }
  for(const [off,col] of [[0,'#302620'],[2,'#c2ae8d'],[7,'#786249'],[10,'#342b25']]){
   g.strokeStyle=col;g.lineWidth=2;g.strokeRect(x+off+1,y+off+1,a-2*off-2,b-2*off-2)
  }
  box(x+11,y+11,a-22,8,'#241b184f');box(x+11,y+11,5,b-22,'#241b183a');
 }
 if(name==='terrace'){
  deck(0,0,w,h);
  for(const x of [0,w-14])for(const y of [0,h-14]){box(x,y,14,14,'#35251b');box(x+2,y+2,10,10,'#d2b995')}
 }
 if(name==='mansard'){
  deck(49,49,w-98,h-98);
  for(const x of [36,136,236]){
   box(x-5,h-41,42,36,'#1c18218a');box(x,h-40,34,31,'#925736');windows(x+5,h-32,1);
   for(let i=0;i<17;i++)box(x-5+i,h-40-i,44-2*i,2,i%5?'#627e94':'#283442')
  }
 }
 if(name==='monitor'){
  box(19,64,w-32,67,'#100e19aa');box(20,66,w-40,55,'#67412a');
  windows(26,98,8);
  for(let i=0;i<7;i++){
   box(13,43+i*8,w-26,8,'#213345');
   for(let j=0;j<16;j++)box(14+17*j,43+i*8,16,7,i<3?'#83a1b7':'#49647a')
  }
  box(12,66,w-24,5,'#a3b8c7');box(12,97,w-24,4,'#251b18');
 }
 roof.surface=surface;draw();data[name]=cv.toDataURL('image/jpeg',.96)
}
home.roofTier=5;
const saved=JSON.parse(JSON.stringify(serialize()));
deserialize(saved);
if(occupiedRoofFinish(roofProfile().get(idx(25,25)))!=="copper")throw Error("roof save round trip");
return data
});for(const [k,v] of Object.entries(result))fs.writeFileSync('docs/graphics/style-'+k+'.jpg',Buffer.from(v.split(',')[1],'base64'));
}finally{await b.close()}})()
