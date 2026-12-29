// Transparent pass with the current, offline page controls, captured at 2x.
const path=require('path'),{chromium}=require('playwright-core'),fs=require('fs'),{pathToFileURL}=require('url');
(async()=>{
 const dir=path.resolve('.temp');fs.mkdirSync(dir,{recursive:true});process.env.TEMP=process.env.TMP=dir;
 fs.mkdirSync('prints',{recursive:true});
 const b=await chromium.launchPersistentContext(path.resolve('.temp/browser-preview'),{channel:'chrome',headless:true,offline:true,viewport:{width:1440,height:602},deviceScaleFactor:2,args:['--disable-background-networking']});
 try{
 const page=b.pages()[0];
 await page.goto(pathToFileURL(path.resolve('洪崖洞.html')).href);
 await page.waitForFunction(()=>window.night&&document.body.classList.contains('ready'),null,{timeout:90000});
 await page.addStyleTag({content:'html,body{background:transparent!important} canvas,#tip,#cover{visibility:hidden!important}#showFilm{display:inline-flex!important} *{animation:none!important;transition:none!important}'});
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:'prints/controls.png',omitBackground:true});
 console.log('captured')
 }finally{await b.close()}
})();
