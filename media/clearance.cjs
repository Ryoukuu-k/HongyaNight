// Conservative clearance check: compare the sphere enclosing the near
// rectangle against the actual triangle surfaces and oriented instance boxes.
// The hull and moving vehicles are distant; shader displacement is not baked.
const {stage}=require('./studio.cjs'),fs=require('fs');
stage('safety',async(p)=>{
 const s=require('esbuild').buildSync({stdin:{contents:"import {Box3,Vector3,Matrix4,Triangle} from 'three';window.geometryLib={Box3,Vector3,Matrix4,Triangle}",resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text;
 await p.addScriptTag({content:s});
 const report=await p.evaluate(()=>{
 const {Box3,Vector3,Matrix4,Triangle}=geometryLib;
 const n=night;n.scene.updateMatrixWorld(true);
 const shots=film.cuts.map((cut,i)=>{
 const count=Math.round((film.end(i)-cut[0])*24),samples=[],range=new Box3();
 for(let k=0;k<count;k++){
 const [a,clock]=film.pose(i,(k+.5)/count);
 const center=new Vector3(...a);
 const radius=(a[2]<0?.125:.307)*Math.hypot(1,Math.tan(a[6]*Math.PI/360)*Math.hypot(2880/1204,1));
 range.expandByPoint(center);samples.push({center,radius})
 }
 return {count,range:range.expandByScalar(3.),samples,margin:2.5,hit:0,index:i}
 });
 const m=new Matrix4(),inv=new Matrix4(),v=new Vector3(),w=new Vector3(),bb=new Box3(),tri=new Triangle();
 const vector=k=>new Vector3();
 let comparisons=0;
 function test(tag,instance){
 let ready=false;
 for(let shot of shots){
 if(!shot.range.intersectsBox(bb))continue;
 for(let {center,radius} of shot.samples){
 if(bb.distanceToPoint(center)-radius>shot.margin)continue;
 comparisons++;
 if(instance){
 if(!ready){inv.copy(m).invert();ready=true}
 v.copy(center).applyMatrix4(inv);
 instance.clampPoint(v,w);w.applyMatrix4(m)
 }else tri.closestPointToPoint(center,w);
 let d=w.distanceTo(center)-radius;
 if(d<shot.margin){shot.margin=d;shot.element=tag}
 if(d<=0)shot.hit++
 }
 }
 }
 n.scene.traverse(o=>{
 if(!o.isMesh||!o.geometry||!o.visible)return;
 const g=o.geometry,tag=o.parent.name||o.name||'scene';
 if(!g.boundingBox)g.computeBoundingBox();
 if(o.isInstancedMesh){
 for(let j=0;j<o.count;j++){
 o.getMatrixAt(j,m);m.premultiply(o.matrixWorld);
 bb.copy(g.boundingBox).applyMatrix4(m);
 test(tag,g.boundingBox)
 }
 }else{
 const a=g.attributes.position,t=g.index;
 const N=t?t.count:a.count;
 const fill=(P,j)=>P.fromBufferAttribute(a,t?t.getX(j):j).applyMatrix4(o.matrixWorld);
 for(let k=0;k<N;k+=3){
 fill(tri.a,k);fill(tri.b,k+1);fill(tri.c,k+2);
 bb.makeEmpty();bb.expandByPoint(tri.a);bb.expandByPoint(tri.b);bb.expandByPoint(tri.c);
 test(tag)
 }
 }
 });
 return {poses:shots.reduce((a,v)=>a+v.count,0),comparisons,shots:shots.map(({samples,range,...r})=>r)}
 });
 fs.writeFileSync('prints/clearance.json',JSON.stringify(report,null,2));
 console.log('positions',report.poses,'minimum clearances',report.shots.map(t=>t.margin.toFixed(3)).join(','));
 if(report.poses!==1728||report.shots.some(s=>s.hit))throw Error('See prints/clearance.json')
})

