const {chromium}=require("playwright-core"),path=require("path"),fs=require("fs"),url=require("url");
process.env.TMP=process.env.TEMP=path.resolve(".work/temp");
(async()=>{let b=await chromium.launchPersistentContext(path.resolve(".work/mini-gallery"),{channel:'chrome',headless:true,offline:true});try{
const p=b.pages()[0];await p.goto(url.pathToFileURL(path.resolve('洪崖洞.html')).href+'?inspect');await p.waitForFunction(()=>window.night?.canvas,null,{timeout:120000});
const obj=await p.evaluate(()=>{
let a={};const n=night;
for(let [key,v] of Object.entries({'5':8,'6':5,'7':10,'compare':n.comparisonPose(.45),'bridgeQuarter41':'bridgeQuarter41','upperWide39':'upperWide39','cliffFace':'cliffFace','court43':'court43'})){
 n.view(typeof v==='string'?n.scouts.find(x=>x[0]===v)[2]:v);
 n.resize(384,204,1);n.lens(1);n.frame(10);a[key]=n.canvas.toDataURL('image/webp',.832);
}
return a
});fs.writeFileSync('src/presets.js','const cameraPreviews='+JSON.stringify(obj)+';');console.log('thumbs',Object.keys(obj).length,fs.statSync('src/presets.js').size)
}finally{await b.close()}})();
