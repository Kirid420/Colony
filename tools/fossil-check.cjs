const fs=require('fs'),{chromium}=require('playwright');
(async()=>{let b=await chromium.launch({executablePath:'/usr/bin/chromium'});try{let p=await b.newPage({viewport:{width:820,height:636}});p.on('pageerror',e=>console.log(e.message));await p.route('http://colony.test/',r=>r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html')}));await p.addInitScript(()=>{let n=42;Math.random=()=>((n=(n*1664525+1013904223)>>>0)/4294967296)});await p.goto('http://colony.test/');
let result=await p.evaluate(()=>{
document.querySelector('#nglandb').click();setSpeed(0);cam={x:28.5,y:27.5,z:58};time=.44;eco.weather='clear';ov=false;
for(let y=18;y<37;y++)for(let x=17;x<40;x++){
const i=idx(x,y);ter[i]=0;soil[i]=0;st[i]=items[i]=obj[i]=null;zone[i]=0;gh[i]=140}
const counts=[];
for(const offset of [0,N]){
 let n=0,first;
 for(let i=offset;i<offset+N;i++){ter[i]=3;rockT[i]=0;ore[i]=0;if(hiddenFossil(i)){n++;first??=i}}
 counts.push([n,N]);
 if(!n)throw Error('none');
 const i=first;items[i]=null;st[i]=null;
 ore[i]=1;if(hiddenFossil(i))throw Error('ore');
 ore[i]=5;if(visibleOre(i)||!hiddenFossil(i))throw Error('legacy');
 ore[i]=0;mineDone(i,cols[0]);if(items[i]?.t!=='fossil'||hiddenFossil(i))throw Error('drop '+JSON.stringify(items[i]));
}
const im=artImg('fossil',0,.52,false);if(!im)throw Error('sprite');
drawPile('fossil',1,0,0,64,false);return [counts,im.width,im.height]
});console.log(result)}finally{await b.close()}})()
