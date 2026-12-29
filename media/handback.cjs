const path=require('path'),fs=require('fs'),url=require('url'),{chromium}=require('playwright-core'),assert=require('node:assert/strict');
const temp=path.resolve('.temp/player');fs.mkdirSync(temp,{recursive:true});process.env.TMP=process.env.TEMP=temp;
fs.mkdirSync('prints',{recursive:true});
(async()=>{
const b=await chromium.launchPersistentContext(path.resolve('.temp/player-profile'),{channel:'chrome',headless:true,offline:true,viewport:{width:1392,height:784},args:['--disable-background-networking','--mute-audio']});
try{
 const p=b.pages()[0],errors=[];
 p.on('pageerror',err=>errors.push(err.message));
 await p.goto(url.pathToFileURL(path.resolve(process.argv[2]||'洪崖洞.html')).href);
 await p.waitForFunction(()=>window.night&&document.body.classList.contains('ready'),null,{timeout:90000});
 const btn=p.locator('#showFilm'),v=p.locator('#trailer');
 await btn.waitFor({state:'visible',timeout:12000});
 const snap=name=>p.screenshot({path:path.resolve('prints/'+name+'.jpg'),quality:92});
 const press=k=>p.keyboard.press(k);
 const after=async()=>{await p.waitForFunction(()=>!document.querySelector('#cinema').open,null,{timeout:17000});await p.waitForTimeout(350)};
 const jump=t=>v.evaluate((el,time)=>{el.currentTime=time;return el.play()},t);
 const state=()=>p.evaluate(()=>[...night.camera.position.toArray(),...night.controls.target.toArray(),night.camera.fov,night.renderer.getContext().getError(),document.body.classList.contains('arriving'),document.querySelector('video').controls]);
 await press('2');await p.waitForTimeout(2830);
 const prev=await state();
 await btn.click();await jump(66.32);await p.waitForFunction(()=>document.querySelector('video').currentTime>66.53);
 await press('Escape');await after();
 const restored=await state();
 assert.ok(Math.hypot(...prev.slice(0,6).map((j,k)=>j-restored[k]))<.05);
 await btn.click();await p.waitForFunction(()=>document.querySelector('video').currentTime<1.64);
 await jump(68.27);await p.waitForFunction(()=>document.querySelector('video').currentTime>=69.17);await snap('window');
 await p.waitForFunction(()=>document.body.classList.contains('arriving'),null,{timeout:10000});
 await p.waitForTimeout(774);await snap('handover');await after();
 const values=await state();console.log('landing',values.map(n=>typeof n==='number'?n.toFixed(3):n));
 assert.ok(Math.hypot(...[-177,90.88,501,40,45.81,58].map((n,k)=>values[k]-n))<.012);
 assert.equal(values[7],0);assert.equal(values[8],false);assert.equal(values[9],true);
 await snap('interactive');
 await p.mouse.move(714,419);await p.mouse.down();await p.mouse.move(872,426,{steps:8});await p.mouse.up();
 await p.waitForTimeout(514);
 let moved=await state();assert.ok(Math.hypot(...values.slice(0,3).map((q,k)=>q-moved[k]))>1);
 await p.setViewportSize({width:393,height:852});await btn.click();await jump(69.3);await after();
 assert.equal((await state())[7],0);
 await p.locator('#plus').click();assert.notEqual(await p.locator('#ratio').textContent(),'1×');
 await press('0');await press('3');await p.waitForTimeout(200);
 assert.deepEqual(errors,[]);console.log('OK: close, replay, seamless desktop end, orbit, mobile end, zoom')
}finally{await b.close()}
})()
