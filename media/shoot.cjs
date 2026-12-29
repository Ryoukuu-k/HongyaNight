// Native 2.39:1 negative with integrated sub-frame motion and lens samples.
const fs=require('fs'),path=require('path'),{stage,dec}=require('./studio.cjs');
const dir='footage';
stage('negative',async(p,errors)=>{
 const manifest=await p.evaluate(()=>{
 const n=night,W=2880,H=1204;n.resize(W,H,1);n.view(0);n.lens(1);
 const canvas=Object.assign(document.createElement('canvas'),{width:W,height:H});
 const ctx=canvas.getContext('2d',{alpha:false});
 window.printFrame=(i,frame,count)=>{
 const F=film,a=F.cuts[i][0],b=F.end(i),pos=(frame+.5-24*a);
 const shutter=[.43,.604,.528,.49,.548,.46,.472,.523,.547,.556][i];
 for(let j=0;j<count;j++){
 const u=(pos+shutter*((j+.5)/count-.5))/(24*(b-a));
 paint(F.pose(i,u),j,count);ctx.globalAlpha=1/(j+1);ctx.drawImage(n.canvas,0,0)
 }
 ctx.globalAlpha=1;
 if(n.renderer.getContext().getError())throw Error('GPU error');
 return canvas.toDataURL('image/jpeg',.993).split(',')[1]
 };
 return film.cuts.map((a,i)=>[a[0]*24,film.end(i)*24])
 });
 const skip=process.env.RESUME==='1',jobs=process.argv.slice(2).map(Number);
 const S=[12,10,10,10,10,9,9,10,12,10],begin=Date.now();
 fs.writeFileSync('prints/timeline.json',JSON.stringify(manifest));
 for(let i of jobs.length?jobs:manifest.map((_,i)=>i)){
 const [left,b]=manifest[i],a=i===8?left-24:left;
 for(let k=a;k<b;k++){
 const name=path.join(dir,(k<left?'r':'h')+String(k).padStart(4,'0')+'.jpg');
 if(skip&&fs.existsSync(name)&&fs.statSync(name).size>72000)continue;
 const bytes=Buffer.from(await p.evaluate(q=>window.printFrame(...q),[i,k,S[i]]),'base64');
 if(errors.length||bytes.length<72000||bytes.readUInt16BE(0)!==65496||bytes.readUInt16BE(bytes.length-2)!==65497)throw Error(errors[0]||'Frame incomplete '+k);
 fs.writeFileSync(name,bytes);
 if(k%48===0||k===b-1)console.log(i,k,Math.round((Date.now()-begin)*.001),bytes.length)
 }
 }
 console.log('negative complete')
});
