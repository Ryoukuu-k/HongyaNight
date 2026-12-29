const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),{chromium}=require('playwright-core'),assert=require('assert/strict');
process.env.TEMP=process.env.TMP=path.resolve('.work/temp');fs.mkdirSync(process.env.TEMP,{recursive:true});
(async()=>{
 const ctx=await chromium.launchPersistentContext(path.resolve('.work/final-ui-check'),{channel:'chrome',headless:true,offline:true,acceptDownloads:true,downloadsPath:process.env.TEMP,viewport:{width:1440,height:900}});
 try{
 const p=ctx.pages()[0],errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
 const file=pathToFileURL(path.resolve('洪崖洞.html')).href;
 await p.goto(file);await p.waitForFunction(()=>document.body.classList.contains('ready'),null,{timeout:60000});
 const picker=p.locator('#districtPicker'),slider=p.locator('#laneRange');
 const click=async id=>p.locator('#'+id).click({timeout:5000});
 const open=async()=>{await click('more');await p.locator('#views').waitFor({state:'visible',timeout:5000})};
 const pick=async id=>{await open();await p.locator('[data-pick="'+id+'"]').click({timeout:4000})};
 const snap=async name=>p.screenshot({path:path.resolve('.work/finish-'+name+'.jpg'),quality:93});
 const check=async width=>assert.ok(await p.evaluate(()=>{
 const items=['#dock','aside','#zoomBar','#status','#lane','header'].map(s=>document.querySelector(s).getBoundingClientRect()).filter(r=>r.width);
 return items.every((r,k)=>r.left>=-.1&&r.right<=innerWidth+.1&&r.top>=0&&r.bottom<=innerHeight&&items.slice(k+1).every(b=>Math.min(b.right,r.right)-Math.max(b.left,r.left)<.1||Math.min(b.bottom,r.bottom)-Math.max(b.top,r.top)<.1))
 }),'intersection '+width);
 await click('pause');await snap('desktop');await open();await snap('menu');
 assert.equal(await p.locator('#gallery img').count(),8);
 assert.ok(await p.evaluate(()=>[...document.querySelectorAll('#gallery img')].every(o=>o.complete&&o.naturalWidth>100)));
 await p.keyboard.press('Escape');await pick('compare');assert.ok(await slider.isVisible());
 for(let [width,height] of [[320,640],[393,852],[780,398],[768,1024],[1024,768],[1366,768],[1440,900]]){
 await p.setViewportSize({width,height});await p.waitForTimeout(142);
 if(width===393||width===320)await snap('small'+width);
 await check(width);
 }
 await click('laneSwap');assert.equal(await slider.inputValue(),'1000');
 await p.keyboard.press('v');await p.keyboard.press('g');assert.equal(await p.locator('#laneSwap').textContent(),'1×');
 await click('laneSwap');assert.equal(await p.locator('#laneSwap').textContent(),'2×');
 await pick('8');assert.equal(await p.locator('#laneSwap').textContent(),'⇄ 上街');
 await pick('9');assert.equal(await p.locator('#laneSwap').textContent(),'⇄ 入巷');
 await pick('6');await p.waitForTimeout(260);
 for(let j=0;j<7;j++)await p.keyboard.press('+');assert.equal(await p.locator('#ratio').textContent(),'12×');
 await p.keyboard.press('0');await pick('upperWide39');await p.waitForTimeout(130);
 await p.keyboard.press('h');assert.ok(!await p.locator('#dock').isVisible());await click('reveal');
 const ids=await p.evaluate(()=>night.scouts.map(q=>q[0]));
 for(const id of ids){
 await open();await picker.selectOption(id,{timeout:3000});await p.waitForTimeout(96);
 const state=await p.evaluate(key=>{let n=night,t=n.scouts.find(v=>v[0]===key);return [n.camera.position.distanceTo(n.camera.position.clone().fromArray(t[2])),n.renderer.getContext().getError()]},id);
 assert(state[0]<.033&&state[1]===0,id+state)
 }
 await open();let down=p.waitForEvent('download',{timeout:10000});await click('save');let d=await down;
 await d.saveAs(path.resolve('.work/ui-download.png'));
 await p.keyboard.press('1');await p.waitForTimeout(400);
 if(fs.existsSync('../嘉陵夜色·洪崖洞.mp4')){
 await click('showFilm');await p.waitForFunction(()=>document.querySelector('video').currentTime>.12);const trailer=p.locator('#trailer');
 const meta=await trailer.evaluate(v=>[v.videoWidth,v.videoHeight,v.duration]);
 assert.equal(meta[0],2880);assert.equal(meta[1],1204);assert.ok(Math.abs(meta[2]-72)<.03);
 for(let t of [2.37,14.55,19.6,23.6,26.3,30.89,38.91,45.3,48.3,55.4,68.4]){
 await trailer.evaluate((el,s)=>{el.pause();el.currentTime=s},t);
 await p.waitForFunction(s=>{const m=document.querySelector('#trailer');return !m.seeking&&m.readyState>=2&&Math.abs(m.currentTime-s)<.1&&!m.error},t,{timeout:12000});
 }
 await p.waitForTimeout(150);await snap('film');await p.keyboard.press('Escape');assert.ok(!await p.locator('#cinema').isVisible());
 }
 assert.deepEqual(errors,[]);console.log('OK',ids.length,'scouts, V, G, 8/9, zoom, download and film, no network, seven screens');
 }finally{await ctx.close()}
})()
