// Run from repo root with Playwright installed. No server or persistent saves needed.
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const out='docs/graphics/character-style/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
 try{
  const page=await browser.newPage({viewport:{width:1366,height:768}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('http://colony.test/',route=>route.fulfill({contentType:'text/html',body:fs.readFileSync('index.html')}));
  await page.addInitScript(()=>{let n=42;Math.random=()=>((n=(n*1664525+1013904223)>>>0)/4294967296)});
  await page.goto('http://colony.test/');
  await page.evaluate(()=>{document.querySelector('#nglandb').click();setSpeed(0);cam.z=42});
  await page.waitForFunction(()=>BA.ready&&ANI.ready);
  await page.evaluate(()=>{for(let n=0;n<5;n++)draw()});
  await page.screenshot({path:out+'landing.jpg',quality:92});
  const data=await page.evaluate(()=>{
   const sun=SUNF,old=cx,sheet=artCanvas(960,584);cx=sheet.getContext('2d');
   try{
    SUNF=null;const tile=64;
    const text=(s,x,y,c,size)=>{cx.fillStyle=c;cx.font='600 '+size+'px system-ui';cx.fillText(s,x,y)};
    cx.fillStyle='#251c16';cx.fillRect(0,0,960,584);
    text('Colony    /    Character reference',26,34,'#ecd39e',21);
    text('64 px per tile     ·     1.6 px outer contour',623,32,'#dac6a7',15);
    const row=(y,label)=>{
     cx.fillStyle='#8e9661';cx.fillRect(18,y,924,149);
     cx.fillStyle='#7e8553';cx.fillRect(18,y+120,924,29);
     text(label,32,y+24,'#292715',13);
    };
    const actor=(x,y,j)=>drawPerson({...cols[j],job:null,path:[],carry:null,emo:null,face:1},x,y-.36*tile,tile);
    row(54,'SCALE');
    [0,1,2].forEach((j)=>actor(79+j*76,174,j));
    ['rabbit','goat','deer','wolf','bear'].forEach((t,j)=>drawBeast({t,id:4,x:j,y:1,face:1,hp:45},335+j*129,174-.28*tile,tile));
    row(221,'FORAGE');
    actor(79,341,0);
    [[1,0],[1,2],[1,4],[1,-4],[2,3],[3,0]].forEach(([s,f],j)=>drawArt(shrubSprite(j,s,f,false),138+j*89,341-.95*tile,tile));
    for(const [j,k] of ['fern','flowers','boulder'].entries())drawPlant({t:'plant',k,v:.45},679+j*88,341-.95*tile,tile,15,15);
    row(388,'OBJECTS');
    actor(79,508,2);
    ['chest','table','armchair','torch','wardrobe','stove','bookcase'].forEach((t,j)=>{
     const item=PAINT.get(t,{rot:0});
     if(item)cx.drawImage(item,144+j*90,508-(PAINT.S+PAINT.OH+3)*tile/PAINT.S,item.width*tile/PAINT.S,item.height*tile/PAINT.S);
     else drawFurniture({t,rot:0,built:true},idx(15,15),144+j*90,444,tile);
    });
    drawPile('wood',30,779,444,tile);drawPile('stone',25,853,444,tile);
    text('Compare feet, roots and furniture bases along each ground line. Check berry color and leaf spacing at play zoom.',25,565,'#dac6a7',14);
    return sheet.toDataURL();
   }finally{cx=old;SUNF=sun}
  });
  fs.writeFileSync(out+'reference.png',Buffer.from(data.split(',')[1],'base64'));
  assert.deepEqual(errors,[]);
  console.log('Reference rendered');
 }finally{await browser.close()}
})()
