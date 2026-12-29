// The three contour lanes follow the gaps between rows. Stair flights cross the terrace
// bands through real openings, rather than ending against a wall or the edge of a mesh.
const laneBands={west:[18.925,41.32,64.37],east:[20.33,41.81,65.547]};
const laneNetwork={steps:[],paths:[],junctions:[],occupied:[],trees:[],edgelights:[]};
function cityLaneAt(x,row){
 const s=x<0?'west':'east';
 const distance=laneBands[s][row]+.331*sin(x*.069+row*.94)+.251*sin(x*.032);
 const spread=[1.18,1.23,1.48][row];
 const z=bend(x)-distance;
 const grade=max(...[-.48,0,.48].flatMap(a=>[-spread,0,spread].map(b=>shoreHeight(x+a,z+b,true))));
 return [x,grade+.291,z,spread]
}
function publicWay(x,z,radius){
 if(cliffReserve(x,z,radius*.188))return true;
 if(x> -148&&x<213)return false;
 if(abs(x)>536)return false;
 let r=bend(x)-z;
 for(let lane of laneBands[x<0?'west':'east'])if(abs(lane-r)<1.39+.36*radius)return true;
 for(let route of laneNetwork.steps)if(abs(route.x-x)<route.wing+radius*.32+1.19&&r>route.r0-2.18&&r<route.r1+2.16)return true;
 return false
}
function planSlopeLanes(){
 // Find slots clear of the full shop envelope at every bend in the flight.
 const desired=[[-173,-223,-285,-367,-403],[ -201,-231,-364,-403],[-224,-321,-344,-393],
  [231,294,342,366,389,452],[253,316,363,389,423],[321,370,423]];
 for(let k=0;k<desired.length;k++){
 const row=k%3;
 for(let request of desired[k]){
 if(k===1&&request===-201)continue;
 let best=null;
 for(let shift=0;shift<=37&&!best;shift++){
 let x=Math.round(request+.5*ceil(shift/2)*(shift%2?-1:1));
 if(x>0&&(row>=1?x<246:x<217)||abs(x)>462)continue;
 if(laneNetwork.steps.some(r=>r.row===row&&abs(r.x-x)<10))continue;
 let low=row===0?[x,8.2,bend(x),0]:cityLaneAt(x,row-1),high=cityLaneAt(x,row);
 let z0=low[2]-low[3],z1=high[2]+high[3];
 let dz=z1-z0,h=high[1]-low[1];
 for(let swing of [0,1.48,2.06,2.89,3.72,4.538]){
 // The route starts and ends normal to its landing. Vary the lateral swing to keep treads usable.
 let knots=swing?[0,0,.97,-.97,.97,0,0]:[0,0];
 let points=[],distance=0;
 let ts=swing?[0,.067,.241,.508,.766,.929,1]:[0,1];
 for(let j=0;j<knots.length-1;j++){
 let a=[x+swing*knots[j],mix(z0,z1,ts[j])],b=[x+swing*knots[j+1],mix(z0,z1,ts[j+1])];
 let len=hypot(b[0]-a[0],b[1]-a[1]),N=max(1,ceil(len/.244));distance+=len;
 for(let t=0;t<N;t++)points.push(mid(a,b,(t+.5)/N))
 }
 if(h>points.length*.187)continue;
 let invalid=false;
 const width=1.571;
 for(let [xx,zz] of points)if(reservedStreet(xx,zz,width*.545)){invalid=true;break}
 if(invalid)continue;
 let maxRise=.184;
 let y=points.map(([xx,zz],j)=>{
 const target=low[1]+(j+1)*h/(points.length+1);
 const bed=max(...[-.763,0,.763].map(u=>shoreHeight(xx+u,zz,true)));
 return max(target,bed+.049)
 });
 // Keep rise and fall bounded at both landings.
 for(let i=y.length-2;i>=0;i--)y[i]=max(y[i],y[i+1]-maxRise);
 for(let i=1;i<y.length;i++)y[i]=max(y[i],y[i-1]-maxRise);
 if(abs(y[0]-low[1])>.188||abs(y.at(-1)-high[1])>.188)continue;
 best={x,row,low,high,r0:bend(x)-z0,r1:bend(x)-z1,wing:swing,width,distance,points,y,indices:[]};
 break
 }
 }
 if(best)laneNetwork.steps.push(best)
 }
 }
}
function slopeLanes(){
 const old=rng;rng=23057;
 const b=new Batch('山巷 · 等高街道与排水台阶');
 for(let group of ['west','east'])for(let row=0;row<3;row++){
 const left=group==='west'?-515:(row===2?247:217),right=group==='west'?-150:510;
 const ends=[left,right],safe=laneNetwork.steps.filter(a=>(a.row===row||a.row===row+1)&&a.x>=left&&a.x<=right);
 if(group==='west')safe.push({x:[-173,-158,-184][row]});
 let lampGap=0,metres=0,prior;
 const nodes=[];
 for(let i=left;i<=right;i++){
 let v=cityLaneAt(i,row);
 let fade=min(smooth(0,12,i-left),smooth(0,12,right-i));
 if(safe.some(t=>abs(t.x-i)<3))fade=1;
 if(fade<1)v[1]-=(1-fade)*4.259;
 nodes.push(v)
 }
 const point=(p,sign,dy=0)=>[p[0],p[1]+dy,p[2]+sign*p[3]];
 for(let j=0;j<nodes.length-1;j++){
 const p=nodes[j],q=nodes[j+1],a=point(p,1),c=point(p,-1),d=point(q,-1),e=point(q,1);
 metres+=1;
 b.ribbon(a,e,d,c,rgb(0x8a7973),12);
 for(let s of [-1,1]){
 let u=point(p,s),v=point(q,s);
 b.ribbon(u,v,offset(v,0,-4.21,0),offset(u,0,-4.21,0),districtStone,38,.041);
 if(safe.some(r=>abs(r.x-p[0]-.5)<1.47))continue;
 b.rod(u,v,.138,stone,12);
 if(s===1){
 b.box(u[0],u[1]+.417,u[2],.086,.934,.09,brass,14);
 b.box(v[0],v[1]+.418,v[2],.078,.924,.079,districtIron,14);
 b.rod(offset(u,0,.819,0),offset(v,0,.819,0),.087,districtIron,14)
 }
 }
 }
 // Join short parapets only where all their posts can bear on the coping.
 for(let j=8;j<nodes.length-5;j++){
 const p=nodes[j],x=p[0],intensity=(1-smooth(192.,610.,abs(x)))*(.732+.267*cos(x*.035+row));
 if(x<lampGap&&prior)continue;
 if(safe.some(a=>abs(a.x-x)<2.36))continue;
 const pt=point(p,.807);
 const h=2.943+.437*sin(x*.571);
 b.put(pipe,pt[0],pt[1]+h*.5,pt[2],.129,h+.166,.128,brass,14);
 b.put(pipe,pt[0],pt[1]+.249,pt[2],.331,.57,.331,stone,12);
 b.box(pt[0],pt[1]+h,pt[2],.463,.494,.426,scale(j%3===0?frost:pearl,.54*intensity),1);
 b.box(pt[0],pt[1]+h+.317,pt[2],.711,.186,.696,districtIron,9);
 emit(pt[0],pt[1]+h-.296,pt[2]-.321,j%3===0?[.51,.674,.872]:[1,.482,.122],38.31*intensity,8.581,-1);
 lampGap=x+random(9,19);prior=pt;
 laneNetwork.edgelights.push(pt);
 }
 laneNetwork.paths.push({group,row,metres})
 }
 for(let t of laneNetwork.steps){
 const N=t.points.length,flight=new Batch('临江坡道 '+t.x+' · '+t.row);
 t.g=flight.g;
 let prior=null,sidePoints=[];
 for(let i=0;i<N;i++){
 let [x,z]=t.points[i],y=t.y[i],a=t.points[max(i-1,0)],d=t.points[min(i+1,N-1)];
 let q=qy(atan2(a[1]-d[1],d[0]-a[0]));
 let bed=min(...[-.782,0,.782].map(s=>shoreHeight(x+s,z,true)))-.63;
 const h=max(.38,y-bed);
 let length=.29;
 let idx=flight.box(x,y-h*.5,z,length,h,t.width,rgb(0x786353),12,0,0,q);
 t.indices.push(idx);
 const across=V(0,0,t.width*.438).applyQuaternion(q);
 if(i%6===1)flight.box(x,y+.006,z,.067,.021,t.width-.198,scale(honey,.208*taperDistrict(x)),1,0,0,q);
 for(let s of [-1,1]){
 let point=[x+s*across.x,y+.882,z+s*across.z];
 if(i%4===0||i===N-1||abs(q.y)>.85)flight.put(pipe,point[0],y+.421,point[2],.084,.965,.085,districtIron,14);
 if(prior){
 let start=sidePoints[s>0?1:0];flight.rod(start,point,.067,brass,14);
 flight.rod(offset(start,0,-.557,0),offset(point,0,-.557,0),.041,districtIron,14)
 }
 if(i%17===1&&s===1){
 flight.put(pipe,point[0],y+.796,point[2],.119,1.722,.119,brass,14);
 flight.put(globe,point[0],y+1.749,point[2],.341,.417,.341,scale(pearl,.53*taperDistrict(x)),1);
 emit(point[0],y+1.693,point[2],[1,.451,.108],19.6*taperDistrict(x),4.97,-1)
 }
 sidePoints[s>0?1:0]=point;
 }
 prior=[x,y,z]
 }
 flight.finish()
 }
 b.finish();rng=old
}
function taperDistrict(x){return .168+.832*(1-smooth(150,530,abs(x)))}
