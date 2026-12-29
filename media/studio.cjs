const path=require('path'),fs=require('fs'),url=require('url'),{chromium}=require('playwright-core');
const dec=s=>Buffer.from(s.split(',').at(-1),'base64');
async function stage(name,fn){
 for(let dir of ['prints','footage','.temp'])fs.mkdirSync(dir,{recursive:true});
 process.env.TMP=process.env.TEMP=path.resolve('.temp');
 const b=await chromium.launchPersistentContext(path.resolve('.temp/'+name),{channel:'chrome',headless:true,offline:true,viewport:{width:1366,height:768},args:['--disable-background-networking','--enable-unsafe-swiftshader','--disable-renderer-backgrounding']});
 try{
 const p=b.pages()[0],err=[];
 p.on('pageerror',e=>err.push(e.message.slice(0,460)));p.on('console',m=>{if(m.type()==='error')err.push(m.text().slice(-700))});
 await p.goto(url.pathToFileURL(path.resolve('prints/set.html')).href+'?inspect');await p.waitForFunction(()=>!!window.night,null,{timeout:90000});
 await p.addScriptTag({path:path.resolve('media/director.js')});
 await p.evaluate(()=>{
 const n=night;
 window.paint=(a,i=0,sampleCount=1)=>{
 let [pos,t,focus=0,blur=0,ev=1,halo=0,boatOffset=0,sec=73]=a;n.setSecond(sec);
 window.boatOffset=boatOffset;
 const w=n.canvas.width,h=n.canvas.height;
 n.view(pos);n.camera.near=pos[2]<0?.125:.307;
 if(sampleCount>1){
 const h2=(u,b)=>{let v=0,x=1;for(;u>0;u=Math.floor(u/b)){x/=b;v+=x*(u%b)}return v};
 n.camera.setViewOffset(w,h,h2(i+1,2)-.5,h2(i+1,3)-.5,w,h)
 }else n.camera.clearViewOffset();
 n.glassRig.set(focus,blur,1,i*2.39996);n.shadeRig.set(ev,halo,.233,0);
 n.frame(t);
 if(n.renderer.getContext().isContextLost())throw Error('lost')
 }
 });
 await fn(p,err);
 if(err.length)throw Error(err[0])
 }finally{await b.close()}
}
async function scout(p){
 let [name='proof',list='all',w='468',range='0.01,0.5,0.99']=process.argv.slice(2);
 w=Number(w);let h=Math.round(w*1204/2880),ratios=range.split(',').map(Number);
 const shots=await p.evaluate(ids=>ids==='all'?film.cuts.map((_,i)=>i):ids.split(',').map(Number),list);
 const data=await p.evaluate(({w,h,shots,ratios})=>{
 const n=night;n.resize(w*2,h*2,1);const out=Object.assign(document.createElement('canvas'),{width:w*ratios.length,height:(h+19)*shots.length}),ctx=out.getContext('2d');
 ctx.fillStyle='#090e17';ctx.fillRect(0,0,out.width,out.height);ctx.fillStyle='#ffce90';ctx.font='12px Consolas';
 for(const [j,i] of shots.entries())ratios.forEach((u,k)=>{
 const a=film.pose(i,u);paint(a);
 ctx.drawImage(n.canvas,k*w,j*(h+19),w-1,h);
 ctx.fillText(i+' / '+u+'    '+a[0].slice(0,3).map(q=>q.toFixed(1)).join('   '),k*w+4,j*(h+19)+h+13)
 });
 return [out.toDataURL('image/jpeg',.975),window.roofs]
 },{w,h,shots,ratios});
 fs.writeFileSync('prints/'+name+'.jpg',dec(data[0]));
 fs.writeFileSync('prints/roofs.json',JSON.stringify(data[1]))
}
if(require.main===module)stage('scouts',scout);
module.exports={stage,dec};

