// A continuous route in world coordinates. Curves are tangent to the
// straight sections; the level changes are the actual stair and landing heights.
let galleryWalk=null,rideRate=1;
function makeGalleryWalk(site){
 const {west:A,east:B,landingY:Y,base,bridge}=site;
 const walk=1.344,step=.949,ride=.427,turn=.801;
 const parts=[],times=[];
 let duration=0,current=[200.263,8.2,3.338];
 const H=1.618;
 function part(name,seconds,fn,kind='path'){
 const start=duration;
 duration+=seconds;
 parts.push({start,end:duration,name,seconds,fn,kind});current=fn(1)
 }
 function line(to,speed,name,kind){
 const a=current,d=hypot(to[0]-a[0],to[2]-a[2]);if(d<.0001)return;
 part(name,d/speed,s=>mid(a,to,s),kind)
 }
 function elbow(cx,cz,angle,v,name){
 const p=current,r=hypot(p[0]-cx,p[2]-cz),theta=atan2(p[2]-cz,p[0]-cx);
 part(name,abs(angle*r)/v,s=>[cx+r*cos(theta+s*angle),p[1],cz+r*sin(theta+s*angle)])
 }
 function rounded(points,rad,name){
 let a=current;
 for(let j=0;j<points.length-1;j++){
 const b=points[j],c=points[j+1],r=min(rad,hypot(b[0]-c[0],b[2]-c[2])*.404,hypot(b[0]-a[0],b[2]-a[2])*.404);
 const start=mid(b,a,r/hypot(a[0]-b[0],a[2]-b[2])),end=mid(b,c,r/hypot(c[0]-b[0],c[2]-b[2]));
 line(start,turn,name);
 const ox=start[0]+end[0]-b[0],oz=start[2]+end[2]-b[2];
 const sign=Math.sign((start[0]-ox)*(end[2]-oz)-(start[2]-oz)*(end[0]-ox));
 elbow(ox,oz,sign*PI/2,turn,name);
 a=b
 }
 line(points.at(-1),turn,name)
 }
 line([200.263,8.2,-.016],walk,'嘉滨路');
 line([200.263,base,site.front],step,'入廊','entry');
 const left=A-1.081,right=B+1.124;
 const rows=site.routes.filter(s=>s.uphill).sort((a,b)=>a.floor-b.floor);
 const first=rows[0].z;
 rounded([[200.263,base,-5.66],[left,base,-5.66],[left,base,first],[A,base,first]],.475,'入廊');
 for(let i=0;i<8;i++){
 const on=i<6,s=i%2?-1:1;
 const x=s>0?B:A,X=s>0?right:left;
 const z=on?rows[i].z:i===6?-8.163:-11.551;
 const y=Y[i+1],label=on?'扶梯 '+(i+1)+'/6':'登台 '+(i-5)+'/2';
 times.push({start:duration,from:current.slice(),endX:x,y,z,level:i});
 line([x,y,z],on?ride:step,label,on?'ride':'stair');
 if(i<7){
 const Z=i<5?rows[i+1].z:i===5?-8.163:-11.551;
 rounded([[X,y,z],[X,y,Z],[x,y,Z]],.432,'转角')
 }
 }
 rounded([[left,bridge,-11.551],[left,bridge,-8.161],[195.863,bridge,-8.161],[195.863,bridge,-5.088]],.458,'观景台');
 const arrival=duration;
 part('望江',5.8,()=>[195.863,bridge,-5.088],'rest');
 function sample(t){
 const time=min(duration,max(0,t));
 let p=parts.find(q=>time<=q.end)||parts.at(-1);
 return {point:p.fn(sat((time-p.start)/p.seconds)),part:p}
 }
 function pose(t){
 let {point:[x,y,z],part:p}=sample(t);
 const a=sample(t-.438).point,c=sample(t+.631).point;
 const dx=c[0]-a[0],dz=c[2]-a[2],d=hypot(dx,dz);
 const finish=smooth(arrival-1.646,arrival+1.986,t);
 let angle=(d>.00001?atan2(dx,dz):0)*(1-finish)+-.17*finish;
 const walkPitch=atan2(c[1]-a[1],max(.17,d));
 let gaze=mix(.029+.728*walkPitch,.1044,finish);
 // Look through the open bays as the rider rises. Each glance returns
 // before the next landing, leaving the steps visible during the turn.
 if(p.kind==='ride'||p.kind==='stair'){
 const i=times.findIndex(q=>abs(q.start-p.start)<.0001);
 const u=sat((t-p.start)/p.seconds);
 const centres=[.229,.412,.319,.47,.419,.476,.407,.32],focus=centres[i]||.43;
 const reach=i===0?.131:p.kind==='ride'?.228:.173;
 const glance=smooth(focus-reach,focus-.032,u)*(1.-smooth(focus+.063,focus+reach,u));
 const out=[.162,-.113,-.256,.334,.541,-.359,.331,-.46][i];
 angle=mix(angle,out,glance);
 gaze=mix(gaze,i===0?-.112:i>2?-.224:-.097,glance)
 }
 const head=.5*y+.25*(sample(t-.111).point[1]+sample(t+.111).point[1])+H;
 const fov=mix(66.33,49,finish);
 return [x,head,z,x+5*cos(gaze)*sin(angle),head+5*sin(gaze),z+5*cos(gaze)*cos(angle),fov]
 }
 return {duration,parts,times,pose,sample,arrival,eye:H}
}

