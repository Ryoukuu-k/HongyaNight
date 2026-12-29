// Off-axis optical detail view. Geometry is rendered again at full resolution.
let magnification=1,cropX=0,cropY=0;
function applyLens(cam,mirrorPass=false){
 cam.zoom=magnification;cam.updateProjectionMatrix();
 let e=cam.projectionMatrix.elements;
 e[8]+=(mirrorPass?-1:1)*(2*cropX+1-magnification);
 e[9]+=magnification-1-2*cropY;
 cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
}
function lens(value,x=.5,y=.5,dx=0,dy=0){
 let k=min(12,max(1,value)),s=k/magnification;
 cropX=min(k-1,max(0,(cropX+x)*s-x-dx));
 cropY=min(k-1,max(0,(cropY+y)*s-y-dy));
 magnification=k;
 controls.enabled=k===1&&active!==strollIndex&&!comparison;
 applyLens(camera);dirty=true;
 document.querySelector('#ratio').textContent=Number(k.toFixed(1))+'×';
 document.querySelector('#minus').disabled=k===1;document.querySelector('#plus').disabled=k===12;
 if(k>1)spin(false)
}
function zoomTools(){
 const relative=(x,y)=>{let b=canvas.getBoundingClientRect();return [(x-b.left)/b.width,(y-b.top)/b.height]};
 const zoom=(k,x=.5,y=.5,dx=0,dy=0)=>{if(transition){setPose(transition.to);transition=null;clampView(active)}lens(k,x,y,dx,dy)};
 byId('plus').onclick=()=>zoom(magnification*1.5);
 byId('minus').onclick=()=>zoom(magnification/1.5);
 byId('ratio').onclick=()=>zoom(1);
 canvas.addEventListener('wheel',e=>{
 if(e.altKey&&magnification===1)return;
 e.preventDefault();e.stopImmediatePropagation();
 zoom(magnification*Math.exp(-max(-500,min(500,e.deltaY*(e.deltaMode===1?22:1)))*.00194),...relative(e.clientX,e.clientY))
 },{capture:true,passive:false});
 canvas.addEventListener('dblclick',e=>zoom(magnification>1?1:3,...relative(e.clientX,e.clientY)));
 let last=null;
 canvas.addEventListener('pointerdown',e=>{
 if(magnification>1&&e.pointerType!=='touch'){canvas.setPointerCapture(e.pointerId);last=relative(e.clientX,e.clientY)}
 },true);
 canvas.addEventListener('pointermove',e=>{
 if(!last||!e.buttons||e.pointerType==='touch')return;
 let a=relative(e.clientX,e.clientY);zoom(magnification,.5,.5,a[0]-last[0],a[1]-last[1]);last=a
 });
 for(let event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,()=>last=null);
 let previous=null;
 function read(t){let a=t[0],b=t[1]||a;return [...relative((a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2),hypot(b.clientX-a.clientX,b.clientY-a.clientY)]}
 function sync(e){previous=e.touches.length?read(e.touches):null}
 for(let event of ['touchstart','touchend','touchcancel'])canvas.addEventListener(event,sync,{passive:true});
 controls.touches.TWO=null;
 canvas.addEventListener('touchmove',e=>{
 let p=read(e.touches);
 if(previous&&(p[2]>0||magnification>1)){
 e.preventDefault();let r=p[2]&&previous[2]?p[2]/previous[2]:1;
 zoom(magnification*r,previous[0],previous[1],p[0]-previous[0],p[1]-previous[1])
 }
 previous=p;
 },{passive:false});
 addEventListener('keydown',e=>{if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(e.key==='0')zoom(1);else if(['+','='].includes(e.key))zoom(magnification*1.5);else if(e.key==='-')zoom(magnification/1.5)
 });
 lens(1)
}
