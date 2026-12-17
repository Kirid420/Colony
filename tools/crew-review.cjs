// Run with node tools/crew-review.cjs and Playwright. Uses an isolated browser.
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:760}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('http://colony.test/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html')}));
  await page.addInitScript(()=>{let n=42;Math.random=()=>((n=(n*1664525+1013904223)>>>0)/4294967296)});
  await page.goto('http://colony.test/');
  await page.evaluate(()=>{document.querySelector('#nglandb').click();setSpeed(0);cam.z=50});
  await page.waitForFunction(()=>BA.ready&&ANI.ready);
  const click=sel=>page.click(sel,{timeout:12000});
  await click('[data-menu=Crew]');await click('[data-opentab=col]');
  assert.equal(await page.locator('.resident').count(),5);
  if(process.env.CAPTURE)await page.screenshot({path:'docs/graphics/character-style/people.jpg',quality:92});
  await click('[data-crew=jobs]');
  const first=page.locator('.wg th[data-a=pricol]').first();
  await first.hover();
  assert.match(await page.locator('#hoverNote').innerText(),/Doctor/);
  await click('[data-crew=sched]');await click('[data-crew=work]');
  assert.equal(await page.locator('.paygrid .jobGlyph').count(),15);
  const header=page.locator('.paygrid .jobGlyph').first();
  await header.hover();
  assert.equal(await page.locator('#hoverNote').innerText(),'Doctor');
  assert.equal(await page.locator('.paygrid').evaluate(t=>t.offsetWidth<=t.parentElement.clientWidth+1),true);
  if(process.env.CAPTURE)await page.screenshot({path:'docs/graphics/character-style/contracts.jpg',quality:92});
  await click('.nameToggle');await click('.expandedPay [data-a=nego]');
  assert.ok(await page.locator('[data-a=negoset]').count());
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>{fitW=-1;renderBar()});
  await click('[data-crew=col]');await click('[data-crew=work]');
  assert.equal(await page.evaluate(()=>panel.scrollWidth===panel.clientWidth),true);
  const last=page.locator('.paygrid .jobGlyph').last();
  await last.focus();
  assert.equal(await page.locator('#hoverNote').innerText(),'Research');
  assert.equal(await page.evaluate(()=>{const r=note.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth}),true);
  const preserved=await page.evaluate(()=>{
   const grid=panel.querySelector('.gridScroll');grid.scrollLeft=grid.scrollWidth;
   const before=grid.scrollLeft;
   grid.querySelector('td[data-a=pri][data-v=Research]').click();
   return before>0&&panel.querySelector('.gridScroll').scrollLeft===before;
  });
  assert.equal(preserved,true);
  console.log('Crew tabs, hover, keyboard, negotiation, desktop and mobile widths passed.');
  // Project an opaque silhouette due north across one column of map cells.
  // Check pixels before, inside and beyond the blocker, including a map edge.
  const checks=await page.evaluate(()=>{
   const canvas=artCanvas(120,240),g=canvas.getContext('2d',{willReadFrequently:true});
   const mask=artCanvas(16,64);mask.getContext('2d').fillRect(0,0,16,64);
   const x=20,y=15,block=idx(x,y-1);
   for(let j=0;j<20;j++)for(let i=x-3;i<x+4;i++){
    const k=idx(i,j);ter[k]=0;st[k]=null;roomId[k]=-1
   }
   const samples=(origin=y+.8,limit=3.2)=>{
    g.resetTransform();g.clearRect(0,0,120,240);g.translate(60,220);g.scale(60,60);
    projectMask(g,mask,x+.5,origin,.5,4,4,limit,1);
    return [.35,1.35,2.45].map(n=>g.getImageData(60,220-60*n,1,1).data[3]);
   };
   SUNF={vx:0,vy:-2,a:.3};
   const out={clear:samples(),edge:samples(.8),cap:samples(y+.8,.8)};
   for(const t of ['wall','window','door']){st[block]={t,built:true};out[t]=samples()}
   st[block]=null;ter[block]=3;out.rock=samples();ter[block]=0;
   roomId[block]=rooms.length;rooms.push({out:false});out.room=samples();
   roomId[idx(x,y)]=roomId[block];out.indoors=samples();roomId[idx(x,y)]=roomId[block]=-1;rooms.pop();
   VL=1;out.underground=samples();VL=0;SUNF=null;out.night=samples();
   return out;
  });
  console.log(checks);
  for(const [test,pixels] of Object.entries(checks)){
   const expected=test==='clear'?[255,255,255]:['night','underground','indoors'].includes(test)?[0,0,0]:[255,0,0];
   assert.deepEqual(pixels,expected,test)
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})()
