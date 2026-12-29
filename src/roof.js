// 3a. Curved hipped roofs. The eave rises only near the corner, and tile ridges follow the pitched patch.
// Wheel-thrown round ends. All tiles reuse this small closed relief, scaled and rotated to each eave.
const endTile=(()=>{
 const g=new T.BufferGeometry(),positions=[],faces=[],coords=[];
 const rims=[[.001,-.52],[.5,-.52],[.5,.33],[.46,.5],[.405,.5],[.38,.21],[.31,.21],[.24,.26],[.144,.25],[.09,.48],[.001,.51]];
 const segments=24;
 for(let j=0;j<rims.length;j++){
 for(let k=0;k<=segments;k++){
 let a=k*tau/segments,[r,y]=rims[j];
 if(j===7)y+=.19*(.5+.5*cos(a*6));
 positions.push(r*cos(a),y,r*sin(a));coords.push(k/segments,j/(rims.length-1));
 if(j>0&&k>0){
 let i=j*(segments+1)+k;
 faces.push(i-1,i,i-segments-1,i-1,i-segments-1,i-segments-2)
 }
 }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(coords,2));
 g.setIndex(faces);g.computeVertexNormals();return g
})();
function roof(b,fine,cx,cy,cz,width,depth,rise,style=0){
 // The long roofs of the shops have a greater ridge-to-eave ratio and a
 // shallower corner rise than the lookout pavilions.
 const lowBay=style===5;
 const longRidge=style===3||style===4||lowBay;
 let x=width/2,z=depth/2;
 const crest=longRidge?x*(style===3?.686:.543):max(.29,x-.77*z);
 const fling=lowBay?min(.163,.174*rise):longRidge?min(.753,rise*(style===3?.169:.236)):min(1.48,rise*.39);
 const corners=[[-x,z,-crest],[x,z,crest],[x,-z,crest],[-x,-z,-crest]];
 for(let side=0;side<4;side++){
 let A=corners[side],B=corners[(side+1)%4],W=side%2?depth:width;
 let nt=ceil(W/(style===2?.28:.34))*2,N=ceil(W/1.54)+8;
 function pos(u,v,lift=0){
 let e=pow(abs(u*2-1),5.1),bend=fling*e*pow(1-v,2.4);
 return [cx+mix(mix(A[0],B[0],u),mix(A[2],B[2],u),v),
 cy+rise*(longRidge?.458*v+.542*pow(v,1.612):.15*v+.85*pow(v,1.8))+bend+lift,cz+mix(A[1],B[1],u)*(1-v)]
 }
 let nc=7;
 for(let i=0;i<N;i++){
 let u=i/N,v=(i+1)/N;
 let lower=pos(u,0,-.29),right=pos(v,0,-.29);
 b.ribbon(lower,right,pos(v,0),pos(u,0),chestnut,2,1);
 b.rod(pos(u,0,-.155),pos(v,0,-.155),style===2?.068:.073,scale(amber,lowBay?.297:style===1?.39:.68),1);
 b.ribbon(lower,right,pos(v,.051,-.43),pos(u,.051,-.43),chestnut,2,.6);
 b.rod(pos(u,.014,-.315),pos(v,.014,-.315),.093,scale(honey,lowBay?.103:.24),1);
 b.rod(pos(u,.032,-.391),pos(v,.032,-.391),.171,ebony,2);
 for(let j=0;j<nc;j++){
 let t=j/nc,r=(j+1)/nc;
 b.ribbon(pos(u,t),pos(v,t),pos(v,r),pos(u,r),clay,3,0,0,[u*nt/2,t*z*2.66,v*nt/2,t*z*2.66,v*nt/2,r*z*2.66,u*nt/2,r*z*2.66]);
 b.ribbon(pos(u,t,-.27),pos(v,t,-.27),pos(v,r,-.27),pos(u,r,-.27),ebony,2,.12);
 }
 }
 // Half-round capping tiles and pendant circular end caps.
 for(let i=1;i<nt;i+=2){
 let u=i/nt,tone=rgb(pick(0x42404a,0x39363b,0x343038,0x504841));
 for(let j=0;j<nc;j++){
 let v=j/nc,V=(j+1)/nc;
 for(let a of [-1,1]){
 let du=a*.088/W;
 fine.ribbon(pos(u,v,.091),pos(u+du,v,-.014),pos(u+du,V,-.014),pos(u,V,.091),tone,3,2,0,[0,v*z*2.77,1,v*z*2.77,1,V*z*2.77,0,V*z*2.77]);
 }
 }
 let tileEnd=pos(u,0,.057);
 let exitDirection=V(...tileEnd).sub(V(...pos(u,.031,.099))).normalize();
 let orientation=new T.Quaternion().setFromUnitVectors(up,exitDirection);
 fine.put(endTile,...tileEnd,.205,.16,.205,tone,29,orientation,.43+.57*abs(cos(i*1.8+cx)),.12);
 if(i%4===1)fine.rod(pos(u,.018,-.26),pos(u,.32,-.39),.13,chestnut,2);
 }
 for(let l=0;l<nc;l++){
 let v=l/nc,r=(l+1)/nc;
 b.rod(pos(0,v,.13),pos(0,r,.13),.34,clay,19,.35,pipe,.37,.17);
 b.rod(pos(0,v,.33),pos(0,r,.33),.093,longRidge?scale(honey,.56):honey,1);
 }
 const p=pos(0,0,.13),tip=offset(p,Math.sign(A[0])*(lowBay?.157:.59),fling*.57,Math.sign(A[1])*(lowBay?.18:.62));
 b.rod(p,tip,.25,brass,2);b.rod(offset(p,0,.17,0),offset(tip,0,.12,0),.079,lowBay?scale(amber,.37):amber,1);
 b.put(globe,...tip,.24,lowBay?.256:.39,.24,brass,14);
 }
 b.box(cx,cy+rise+.14,cz,crest*2+.66,.42,.4,rgb(0x585057),19,.28,.12);
 b.box(cx,cy+rise+.354,cz,crest*2+.76,.084,.14,lowBay?scale(honey,.37):honey,1);
 for(let s of [-1,1]){
 let p=[cx+s*crest,cy+rise+.24,cz];
 for(let i=1;i<=5;i++){
 let t=i/5,U=[cx+s*(crest+t*(lowBay?.318:longRidge?.601:.88)),cy+rise+.24+t*t*(lowBay?.16:longRidge?.354:.93),cz];
 b.rod(p,U,.38-.055*i,brass,14);b.rod(offset(p,0,.16,0),offset(U,0,.16,0),.073,lowBay?scale(amber,.31):amber,1);p=U
 }
 }
}
const lampShapes=[];
const silkBody=(()=>{
 const g=new T.SphereGeometry(.5,54,20),p=g.attributes.position,t=g.attributes.uv;
 for(let i=0;i<p.count;i++){
 let height=p.getY(i),radius=(.995-.026*cos(t.getX(i)*18*tau))*(.99+.27*height*height);
 p.setX(i,p.getX(i)*radius);p.setZ(i,p.getZ(i)*radius)
 }
 g.computeVertexNormals();return g
})();
function lantern(b,x,y,z,size,phase,drop=0){
 emit(x,y-size-drop,z,[1,.063,.002],3.7,3.5);
 let c=new T.Group();c.position.set(x,y,z);b.g.add(c);
 let unit=lampShapes[size];
 if(!unit){
 let a=new Batch('宫灯',c);
 a.box(0,-.32,0,.035,.64,.035,brass,14);
 a.put(silkBody,0,-.96,0,.94,1.12,.94,[2.51,.019,.004],11);
 for(let t of [-1,1]){
 a.put(pipe,0,-.96+t*.54,0,.44,.119,.44,brass,14);
 a.put(pipe,0,-.96+t*.46,0,.561,.045,.561,honey,1);
 }
 a.put(pipe,0,-1.74,0,.066,.39,.066,vermilion,1);
 a.put(globe,0,-1.633,0,.16,.146,.16,amber,1);
 for(let k=0;k<12;k++){
 let u=k*tau/12;
 a.rod([.018*cos(u),-1.83,.018*sin(u)],[.072*cos(u),-2.195+.045*sin(u*3.),.072*sin(u)],.023,scale(vermilion,.22+.32*abs(sin(u))),1);
 }
 a.put(pipe,0,-1.85,0,.123,.076,.123,brass,14);
 unit=a.finish();lampShapes[size]=unit;
 }else{unit=unit.clone();c.add(unit)}
 unit.position.y=-drop/size;
 c.scale.setScalar(size);
 motion.push(t=>{c.rotation.z=.062*sin(t*1.58+phase)+.031*sin(t*.53+x*.13);c.rotation.x=.04*cos(t*1.23+phase)})
}

// A straight lean-to and a street-facing gable share the same curved tile courses.
function courses(b,fine,a,u,v,distance,run){
 let count=round(distance/.274);
 let point=(s,t,h=0)=>[a[0]+u[0]*s+v[0]*t,a[1]+u[1]*s+v[1]*t+h+.17*pow(abs(s*2-1),5)-.35*t*(1-t),a[2]+u[2]*s+v[2]*t];
 for(let i=0;i<count;i++){
 let k=i/count,w=(i+1)/count;
 let glaze=scale([1.,.192,.004],random(.39,1.19));
 for(let j=0;j<3;j++){
 let l=j/3,r=(j+1)/3;
 b.ribbon(point(k,l),point(w,l),point(w,r),point(k,r),clay,3,1,0,[i,l*run*2.87,i+1,l*run*2.87,i+1,r*run*2.87,i,r*run*2.87]);
 b.ribbon(point(k,l,-.142),point(w,l,-.142),point(w,r,-.142),point(k,r,-.142),ebony,2);
 fine.rod(point(k,l,.029),point(k,r,.029),.108,scale(clay,.46+glaze[0]*.41),19,.114,pipe,glaze[0],l)
 }
 b.rod(point(k,0,-.069),point(w,0,-.069),.21,ebony,2);
 b.rod(point(k,0,.05),point(w,0,.05),.077,scale(glaze,1.21),1);
 fine.put(globe,...point(k,0,.033),.16,.18,.16,brass,14)
 }
 for(let i of [0,1])b.rod(point(i,0),point(i,1),.174,brass,2);
}
function lean(b,fine,x,y,z,w,d,h){
 courses(b,fine,[x-w*.5,y,z+d],[w,0,0],[0,h,-d],w,d);
 for(let i=-w*.44;i<w*.5;i+=2.19)b.rod([x+i,y-.14,z+d],[x+i,y+h-.31,z],.13,chestnut,2);
}
function gable(b,fine,x,y,z,w,d,h){
 for(let side of [-1,1]){
 courses(b,fine,[x+side*w*.5,y,z-d*.5],[0,0,d],[-side*w*.5,h,0],d,w*.5);
 for(let facing of [-1,1]){
 let f=z+facing*(d*.5-.71);
 let A=[x+side*(w*.5-.39),y-.14,f],B=[x,y+h-.12,f],C=[x,y-.14,f];
 b.ribbon(A,B,C,mid(A,C),rgb(0xa27446),13);
 b.rod(A,B,.29,ebony,2);
 b.rod(offset(A,0,.14,facing*.68),offset(B,0,.14,facing*.68),.163,scale(amber,.63),1);
 b.rod(offset(A,0,.03,facing*.69),offset(B,0,.03,facing*.69),.26,ebony,2);
 b.rod(C,A,.28,ebony,2);
 for(let j=0;j<4;j++){
 let pt=mid(B,A,(j+.1)/4);
 b.box(pt[0],(pt[1]+y)*.5-.09,f+.01,.163,max(.13,pt[1]-y),.26,ebony,2);
 }
 let p=mid(A,B,.53),q=mid(C,B,.53);
 b.rod(p,q,.167,ebony,2);
 }
 }
 b.box(x,y+h+.11,z,.39,.28,d+.35,brass,14)
}
