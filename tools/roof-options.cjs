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
roofView=1;
const mask=roofProfile();
// Visual prototype only. Coordinates relative to the stress scene's NW corner.
const blocks=[[24,0,31,6],[9,1,15,6],[18,3,23,6],[32,5,37,16],
 [7,6,29,11],[0,8,7,14],[29,9,32,12],[22,11,29,18],[2,14,14,21],
 [7,11,14,14],[14,18,28,23],[28,18,29,19],[28,19,35,25],[3,21,14,23],
 [3,23,7,24],[10,23,16,27],[17,23,23,25]];
const tile=34;
function renderOption(style,raised){
 const connected=style==='joined'||style==='hybrid';
 const layer=artCanvas(cv.width,cv.height),g=layer.getContext('2d');
 g.translate(sx(14),sy(14));
 function build(rects,upper){
  const w=37*tile,h=28*tile,n=w*h,Ht=new Uint16Array(n),group=new Uint8Array(n);
  rects.forEach(([l,t,r,b],id)=>{
   for(let y=t*tile;y<b*tile;y++)for(let x=l*tile;x<r*tile;x++){
    const dx=Math.min(x-l*tile+1,r*tile-x),dy=Math.min(y-t*tile+1,b*tile-y);
    const i=y*w+x;group[i]=id+1;
    Ht[i]=connected?999:style==='hip'?Math.min(dx,dy):r-l>=b-t?dy:dx;
   }
  });
  if(!upper)for(let y=0;y<28;y++)for(let x=0;x<37;x++)
   if(!!group[y*tile*w+x*tile]!==mask.has(idx(x+14,y+14)))throw Error('Mismatch '+x+','+y);
  if(connected)for(const s of [1,-1])for(let j=0;j<n;j++){
   const i=s>0?j:n-1-j;
   if(Ht[i])Ht[i]=i<w||i>=n-w||i%w===0||i%w===w-1?1:Math.min(Ht[i],1+Math.min(Ht[i-s],Ht[i-s*w],Ht[i-s*w-1],Ht[i-s*w+1]));
  }
  // Preserve continuous valleys on the core. Give selected projecting
  // wings independent hips with their own eaves at the junction.
  if(style==='hybrid'){
   const wings=upper?[[22,5,28,14]]:[[24,0,31,6],[32,5,37,16],[2,14,14,21],[28,19,35,25]];
   group.fill(1);
   wings.forEach(([l,t,r,b],id)=>{
    for(let y=t*tile;y<b*tile;y++)for(let x=l*tile;x<r*tile;x++){
     const i=y*w+x;
     if(!Ht[i])throw Error('Wing outside roof');
     group[i]=id+2;
     Ht[i]=Math.min(x-l*tile+1,r*tile-x,y-t*tile+1,b*tile-y);
    }
   });
  }
  const c=artCanvas(w,h),ctx=c.getContext('2d'),im=ctx.createImageData(w,h),d=im.data;
  for(let i=0;i<n;i++){
   const z=Ht[i];if(!z)continue;
   const x=i%w,y=i/w|0;
   const near=j=>Ht[j]&&(style==='joined'||group[j]===group[i])?Ht[j]:0;
   const l=near(i-1),r=near(i+1),t=near(i-w),b=near(i+w);
   const side=Math.abs(r-l)>Math.abs(b-t),u=side?y:x,v=side?x:y;
   const row=v/9|0, col=(u+row%2*9)/18|0;
   let light=1+Math.sign(r-l)*.16+Math.sign(b-t)*.24+Math.min(z,110)*.001;
   light+=(hx(row,col)-.5)*.14+(hx(i,73)-.5)*.055;
   if(v%9===0)light*=.55;
   if(v%9===1)light+=.11;
   if((u+row%2*9)%18===0)light*=.68;
   let cap=0;
   for(const step of [1,w]){
    const a=near(i-step*4),b2=near(i+step*4);
    if(!a||!b2)continue;
    cap=Math.max(cap,2*z-a-b2);
    if(a+b2-2*z>4)light*=.68;
   }
   if(cap>0)light=cap<2?.37:cap<4?.72:cap<6?1.38:1.15;
   if(!l||!r||!t||!b)light=.27;
   else if(!near(i-3)||!near(i+3)||!near(i-3*w)||!near(i+3*w))light=.52;
   else if(!near(i-4)||!near(i-4*w))light=1.42;
   d[i*4]=light*94;d[i*4+1]=light*121;d[i*4+2]=light*142;d[i*4+3]=255;
  }
  ctx.putImageData(im,0,0);g.save();g.shadowColor='#120e09bb';g.shadowBlur=upper?13:5;g.shadowOffsetY=upper?10:4;g.drawImage(c,0,0);g.restore();
 }
 build(blocks,false);
 if(raised){
  const top=[[8,5,28,9],[9,2,15,5],[22,9,28,14]];
  for(const [a,b,c,e] of [top[0],top[2]]){
   const y=e*tile,end=e===9?22:c;
   g.fillStyle='#180e09aa';g.fillRect(a*tile,y,(end-a)*tile,46);
   for(let x=a*tile;x<end*tile;x+=8){
    g.fillStyle=hx(x,4)>.5?'#945835':'#80492a';g.fillRect(x,y,7,33);
   }
   for(let x=a+1;x<end;x+=3){
    g.fillStyle='#362117';g.fillRect(x*tile,y+5,23,25);
    g.fillStyle='#faCF83';for(const u of [3,13])for(const v of [8,18])g.fillRect(x*tile+u,y+v,7,8);
   }
   g.fillStyle='#42281b';g.fillRect(a*tile,y+31,(end-a)*tile,4);
  }
  build(top,true);
 }
 return layer;
}
drawConnectedRoof=()=>{};
draw();
const base=artCanvas(cv.width,cv.height);base.getContext('2d').drawImage(cv,0,0);
for(const style of ['gable','hip','joined','hybrid'])for(const raised of [false,true]){
 cx.drawImage(base,0,0);cx.drawImage(renderOption(style,raised),0,0);
 data[style+(raised?'-upper':'')]=cv.toDataURL('image/jpeg',.93);
}
return data
});for(const [k,v] of Object.entries(result))fs.writeFileSync('docs/graphics/option-'+k+'.jpg',Buffer.from(v.split(',')[1],'base64'));
}finally{await b.close()}})()
