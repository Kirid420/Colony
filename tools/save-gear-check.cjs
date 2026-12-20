const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');

(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium'});
 try{
  const page=await browser.newPage({viewport:{width:1280,height:800}});
  page.setDefaultTimeout(45000);
  // Drive the UI and game jobs explicitly while the seasonal runs use the same host.
  await page.addInitScript(()=>{window.requestAnimationFrame=()=>0});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('dialog',dialog=>dialog.accept());
  await page.route('http://colony.test/',route=>route.fulfill({
   contentType:'text/html',body:fs.readFileSync('index.html')
  }));
  await page.goto('http://colony.test/',{timeout:60000});
  await page.locator('#ngsize').selectOption('small');
  await page.locator('#nglandb').click({timeout:60000});
  console.log('Testing equipment movement');
  const id=await page.evaluate(()=>{
   setSpeed(0);
   const fail=(result,msg)=>{if(!result)throw Error(msg)};
   const c=cols[0];
   const area=(x,y)=>idx(x,y);
   for(const o of cols)endJob(o);
   st.fill(null);items.fill(null);zone.fill(0);res.clear();
   for(let y=20;y<31;y++)for(let x=20;x<35;x++){
    const i=area(x,y);ter[i]=0;obj[i]=null;
   }
   c.kid=false;c.x=24.5;c.y=25.5;c.z=0;c.sk.craft=10;
   const chest=area(28,25),source=area(23,25);
   st[chest]={t:'chest',built:true,inv:{}};zone[chest]=1;
   recalcRooms();LST.t=-1;stockDirty=true;
   c.weapon='fists';
   const spear=makeEquipment('spear',c,{wood:3,stone:2});
   fail(spear.quality==='Fine'&&spear.material==='Wood and stone','craft stock stats');
   spear.remaining=4;dropItem(source,'spear',1,null,[spear]);
   const run=()=>{for(let i=0;c.job&&i<1600;i++){time+=.05/DAY;doJob(c,.05)}fail(!c.job,'job stall')};
   reserve(c,'it'+source);
   startJob(c,{type:'Haul',tgt:source,stage:0},seekOn(c,i=>i===source).path);
   run();fail(st[chest].gearStock?.spear?.[0]?.remaining===4,'piece lost in haul');
   fail(planGear(c,'weapon'),'weapon equip unavailable');run();
   const wielded=equipmentOn(c,'weapon');
   fail(c.weapon==='spear'&&wielded.remaining===4&&wielded.quality==='Fine','piece lost in equip');
   const enemy={x:c.x+.7,y:c.y,z:0,t:'raider',hp:1000,alive:true};
   shoot(c,enemy);
   fail(equipmentOn(c,'weapon').remaining===3,'attack did not wear weapon');
   dropGear(c,'weapon');
   fail(items.some(it=>it?.pieces?.some(piece=>piece.type==='spear'&&piece.remaining===3)),'wear lost on return');
   wearGear(c,'parka',true,makeEquipment('parka',c));
   fail(garmentColor(c)==='#65767c'&&equipmentOn(c,'garment').quality==='Fine','clothing profile');
   wearGear(c,'spear',true,{...spear,remaining:1});
   shoot(c,enemy);fail(c.weapon==='fists','weapon did not break');
   wearGear(c,'club',true,{...makeEquipment('club'),remaining:5});
   return c.id;
  });
  await page.locator('#top [data-tab="game"]').click();
  await page.locator('[data-a="saveslot"][data-v="1"]').click();
  console.log('Saved an equipped colonist');
  const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('colony_1')));
  assert.equal(saved.cols.find(c=>c.id===id).equipment.weapon.remaining,5);
  const downloadEvent=page.waitForEvent('download',{timeout:20000});
  await page.locator('[data-a="downloadsave"]').click();
  const downloaded=await downloadEvent;
  const fileText=fs.readFileSync(await downloaded.path(),'utf8');
  assert.equal(JSON.parse(fileText).cols.find(c=>c.id===id).equipment.garment.quality,'Fine');
  const input=page.locator('#gamesavefile');
  await input.setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{"v":4}')});
  await page.getByText('This file is not a supported Colony save.').waitFor();
  saved.cols.find(c=>c.id===id).equipment.weapon.remaining=2;
  await input.setInputFiles({name:'colony.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(saved))});
  await page.waitForFunction(id=>colById(id).equipment.weapon.remaining===2,id,{polling:100});
  console.log('Imported save file');
  await page.reload({timeout:60000});
  await page.locator('#ngsaveslot').selectOption('1');
  await page.locator('[data-ng="loadslot"]').click();
  await page.waitForFunction(id=>!NG&&colById(id).equipment.weapon.remaining===5,id,{polling:100});
  const legacy=await page.evaluate(id=>{
   setSpeed(0);
   const previous=JSON.parse(saveStr());
   for(const c of previous.cols)delete c.equipment;
   if(!restoreGameSave(previous))throw Error('old save rejected');
   const c=colById(id);
   return [equipmentOn(c,'weapon').quality,equipmentOn(c,'garment').quality,c.weapon];
  },id);
  assert.deepEqual(legacy,['Standard','Standard','club']);
  await page.setViewportSize({width:390,height:720});
  await page.evaluate(()=>renderBar());
  const mobile=await page.locator('#bar').evaluate(bar=>bar.classList.contains('tiny'));
  if(mobile){
   await page.locator('[data-menu="Manage"]').click();
   await page.locator('[data-opentab="game"]').click();
  }else await page.locator('#top [data-tab="game"]').click();
  await page.getByRole('heading',{name:'Game menu',exact:true}).waitFor();
  assert.deepEqual(errors,[]);
  console.log('Save slots, portable files, mobile menu, gear hauling and durability passed');
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
