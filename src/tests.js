// Exposed to the local renderer for repeatable measurements. No special beauty lighting or camera-dependent assets.
function IDpass(){
 let a=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide}),b=new T.MeshBasicMaterial({color:0,side:T.DoubleSide});
 const store=[];
 scene.traverse(o=>{
 if(!o.material)return;
 let name='',p=o;while(p){name+=p.name;p=p.parent}
 store.push([o,o.material,o.visible]);
 if(o.isPoints||o.renderOrder===-100||[16,17,26].includes(o.userData.kind)){o.visible=false;return}
 o.material=/穿斗房|城垣与山门|唯一主匾/.test(name)?a:b
 });
 renderer.setRenderTarget(null);renderer.setClearColor(0,1);renderer.render(scene,camera);
 let uri=canvas.toDataURL('image/png');
 for(let [o,m,v] of store){o.material=m;o.visible=v}
 a.dispose();b.dispose();return uri
}
function verifyGrade(){
 const ray=new T.Raycaster(),land=scene.children.filter(x=>/渝中半岛山体|江北山脊/.test(x.name));
 let out={};
 for(let [name,start,end] of [['south',-104,-35],['north',658,858]]){
 let maximum=-Infinity,count=0,point=null;
 for(let z=start;z<=end;z++)for(let x=168;x<=188;x++){
 ray.set(V(x,222,z),V(0,-1,0));
 let south=z<0,r=south?bend(x)-z:z-north(x);if(r<0)continue;
 let hit=ray.intersectObjects(land,true)[0];if(!hit)continue;
 count++;if(hit.point.y>maximum){maximum=hit.point.y;point=hit.point.toArray()}
 }
 out[name]={start,end,count,highest:point,minimumGapBelowPavement:62.985-maximum}
 }
 return out
}

// Audit the built instance matrices directly, including the inter-storey gaps hidden at long focal lengths.
function supportReport(){
 scene.updateMatrixWorld(true);
 const stats={},fail=[];
 const rayTop=new T.Raycaster(),roadway=scene.getObjectByName('两江城区 · 塔楼、裙房及设备层'),stairs=scene.getObjectByName('桥东石梯与背街入口');
 function topAt(group,x,z){
 rayTop.set(V(x,98,z),V(0,-1,0));
 let hit=rayTop.intersectObject(group,true)[0];return hit?hit.point.y:null;
 }
 let landing=topAt(stairs,212,-93.52),street=topAt(roadway,212,-94.39);
 Object.assign(inclineCheck,{landing,street,arrivalGap:abs(landing-street),pass:street!==null&&landing!==null&&abs(landing-street)<.01&&inclineCheck.lowerGap<.19});
 let groups=[];
 function instances(g,cb){
 for(let b of g.children)if(b.isInstancedMesh){
 let mx=new T.Matrix4(),m=new T.Vector3(),s=new T.Vector3(),q=new T.Quaternion();
 for(let j=0;j<b.count;j++){
 b.getMatrixAt(j,mx);mx.premultiply(b.matrixWorld);mx.decompose(m,q,s);
 cb(m,s,q,b.userData.kind,b,j)
 }
 }
 }
 let contacts=(id,gap,p)=>{
 let item=stats[id]??={tested:0,maxGap:-Infinity,failures:0};
 item.tested++;item.maxGap=max(item.maxGap,gap);
 if(gap>.001){item.failures++;if(fail.length<12)fail.push({id,gap,at:p.toArray()})}
 };
 const deck=scene.getObjectByName('千厮门 · 主塔与钢桁梁');
 const wires=[],shoe=[],tang=[],sleeves=[],gateBack=[];
 let datum,capY,posts=[],flanges=[],beacons=[],holders=[],girder,caps=[],bearings=[];
 instances(deck,(p,s,q,k)=>{
 if(k===20&&abs(s.x-.198)<.0005){
 const offset=V(0,s.y/2,0).applyQuaternion(q);
 wires.push([p.clone().sub(offset),p.clone().add(offset)])
 }
 if(k===20&&abs(s.x-.342)<.0005)sleeves.push(p.clone());
 if(abs(s.x-.827)<.0005&&abs(s.z-1.368)<.0005)shoe.push([p.clone(),s.clone()]);
 if(abs(s.x-1.56)<.0005&&abs(s.y-1.21)<.0005)tang.push([p.clone(),s.clone()]);
 if(abs(s.x-23.76)<.0005&&abs(s.z-.44)<.0005)gateBack.push([p.clone(),s.clone()]);
 if(abs(s.x-18.3)<.001&&s.z>800)girder=[p.clone(),s.clone()];
 if(abs(s.x-21)<.001&&abs(s.z-8.6)<.001)caps.push([p.clone(),s.clone()]);
 if([3.67,3.32,2.96,3.48].some(w=>abs(s.x-w)<.0001)&&abs(p.y-52.8)<.6)bearings.push([p.clone(),s.clone()]);
 if(abs(s.x-23.7)<.001&&s.z>800)datum=p.y+s.y/2;
 if(abs(s.x-7.7)<.001&&p.y>152)capY=p.y+s.y/2;
 if(abs(s.x-.482)<.001)flanges.push([p.clone(),s.clone()]);
 if(abs(s.x-.164)<.001&&p.y>63&&p.y<70)posts.push([p.clone(),s.clone()]);
 if(abs(s.x-.47)<.001&&p.y>153)beacons.push([p.clone(),s.clone()]);
 if(abs(s.x-.24)<.001&&p.y>153)holders.push([p.clone(),s.clone()]);
 });
 if(wires.length!==68||shoe.length!==68||tang.length!==68||sleeves.length!==68||gateBack.length!==2)throw Error('Incomplete stay or portal schedule');
 const byDistance=(point,boxes)=>boxes.reduce((a,b)=>a[0].distanceToSquared(point)<b[0].distanceToSquared(point)?a:b);
 for(let [start,end] of wires){
 for(let [point,boxes,key] of [[start,tang,'tower sockets'],[end,shoe,'deck sockets']]){
 const [p,s]=byDistance(point,boxes);
 let gap=max(abs(point.x-p.x)-s.x*.5,abs(point.y-p.y)-s.y*.5,abs(point.z-p.z)-s.z*.5);
 if(boxes===shoe)gap=max(gap,p.y-s.y*.5-datum);
 contacts(key,gap,point)
 }
 const dir=start.clone().sub(end).normalize(),loc=end.clone().addScaledVector(dir,1.57);
 contacts('sleeve alignment',min(...sleeves.map(p=>p.distanceTo(loc))),loc);
 const inside=abs(end.x-BX)-abs(dir.x)*3.49/dir.y-.32;
 contacts('stay vehicle clearance',8.47+trafficProbe.bounds.car[0]-inside,end)
 }
 for(let [p,s] of gateBack){
 const clearance=p.z<0?p.z-s.z/2-trafficProbe.bridgeLo:trafficProbe.bridgeHi-p.z-s.z/2;
 contacts('portal vehicle concealment',trafficProbe.bounds.bus[1]-clearance,p)
 }
 for(let [feet,poles,planeY,key] of [[flanges,posts,datum,'bridge mast'],[holders,beacons,capY,'aviation beacon']]){
 for(let [p,s] of poles){
 let [m,b]=feet.find(([t])=>hypot(p.x-t.x,p.z-t.z)<.005);
 contacts(key,max(m.y-b.y*.5-planeY,p.y-s.y*.5-m.y-b.y*.5),p);
 }
 }
 for(let item of caps)for(let s of [-1,1]){
 let pile=bearings.filter(([p])=>abs(p.z-item[0].z)<.001&&(p.x-item[0].x)*s>0).sort((a,b)=>a[0].y-b[0].y);
 if(pile.length!==4)throw Error('Missing bearing layers');
 let assembly=[item,...pile,girder];
 for(let i=0;i<5;i++){
 let [p,a]=assembly[i],[q,b]=assembly[i+1];
 contacts('bearing joint',max(q.y-b.y*.5-p.y-a.y*.5,abs(p.x-q.x)-(a.x+b.x)*.5,abs(p.z-q.z)-(a.z+b.z)*.5),p)
 }
 }
 let cars=scene.getObjectByName('双向交通与车灯');
 instances(cars,(p,s,q,k,b)=>{
 if(k!==0||b.geometry.type!=='CylinderGeometry')return;
 contacts('tires',abs(p.y-s.x*.5-(p.y>48?datum:8.18)),p)
 });
 scene.traverse(g=>{
 if(!/^(瓦当与花格|城楼瓦当)/.test(g.name))return;
 // Test the actual overlap of the axis-aligned pin and the centre of each metal insert.
 // This remains exact under a change of storey height, unlike a rounded nominal centre.
 let pins=[],inserts=[];
 const sy=g.getWorldScale(V()).y;
 instances(g,(p,s,q,k)=>{
 if(k===2&&abs(s.x-.049)<.0001&&abs(s.y-.633*sy)<.0001)pins.push({p:p.clone(),s:s.clone()});
 if(k===14&&abs(s.x-.13)<.0001)inserts.push(p.clone())
 });
 for(let p of inserts){
 let gap=Infinity;
 for(let pin of pins){
 let q=pin.p,h=pin.s;
 gap=min(gap,max(abs(q.x-p.x)-h.x*.5,abs(q.y-p.y)-h.y*.5,abs(q.z-p.z)-h.z*.5))
 }
 contacts('balustrade',gap,p)
 }
 });
 const shopGroup=scene.getObjectByName('上层街市与滨江挑台');
 const glass=[],rebates=[],backings=[];
 instances(shopGroup,(p,s,q,k,b)=>{
 if(k===23&&abs(p.z+38.98)<.001&&b.geometry.type==='PlaneGeometry')glass.push([p.clone(),s.clone()]);
 if(abs(p.z+39.041)<.001)rebates.push([p.clone(),s.clone()]);
 if(abs(p.z+39.27)<.001&&abs(p.y-35.83)<.001)backings.push([p.clone(),s.clone()]);
 });
 if(glass.length!==8||rebates.length!==32||backings.length!==8)throw Error('Window schedule mismatch');
 for(let [p,s] of glass){
 let [a,h]=backings.find(([a])=>abs(a.x-p.x)<.002);
 let edges=rebates.filter(([v])=>abs(v.x-p.x)<2.02);
 if(edges.length!==4)throw Error('Missing rebate');
 for(let [v,t] of edges){
 let gap=max(abs(v.x-p.x)-(s.x+t.x)/2,abs(v.y-p.y)-(s.y+t.y)/2,abs(v.z-p.z)-t.z/2,abs(v.z-a.z)-(h.z+t.z)/2);
 contacts('shop glazing to frame and wall',gap,v);
 }
 }
 return {stats,fail,deckSurface:datum,lightCount:bulbs.length,people:pedestrians.length}
}

// Sweep the longest vehicle around every bend. Test the road cross section at the four body corners,
// its two exterior mirrors and the mid-door. The swept clearance is measured along the same Z offsets as the kerbs.
function trafficSweep(){
 let clearance=Infinity,lamp=Infinity,at=0,n=0,adjacent=Infinity;
 const {bus,car,glazing}=trafficProbe.bounds;
 for(let i=-18180;i<=18180;i++){
 let u=i*.1,F=curveAt(u);
 for(let side of [-1,1])for(let across of [-1,1])for(let z of [-bus[1],0,bus[1],4.28]){
 let x=bus[0]*across;
 let worldX=u+F.c*z+F.s*x,worldZ=F.z+10.84+side*(4.85-F.s*z+F.c*x);
 worldX=side===1?worldX:2*u-worldX;
 let local=worldZ-curveAt(worldX).z;
 let gap=min(local-4.365,17.345-local);
 if(gap<clearance){clearance=gap;at=u}
 n++
 }
 adjacent=min(adjacent,F.c*3.21-car[0]-bus[0]-.11);
 let X=24*round(u/24),dx=X-u,dz=bend(X)+18.5-F.z-15.69;
 let forward=F.c*dx-F.s*dz,edge=F.s*dx+F.c*dz;
 lamp=min(lamp,hypot(max(0,abs(forward)-bus[1]),max(0,abs(edge)-bus[0]))-.075);
 }
 return {count:n,lanes:trafficProbe.lanes,minKerbMargin:clearance,at,nearestMastMargin:lamp,conservativeParallelLaneMargin:adjacent,bodyHalfSizes:{bus,car,glazing},busGlassToEnd:4.685-glazing[1]}
}

// Additional broad-phase isolation scan. AABB contact alone does not establish mesh-level contact.
function isolationReport(pad=0){
 let parts=[],grid=new Map(),K=3;
 scene.updateMatrixWorld(true);
 function add(ext,id,kind){
 let [x,y,z]=ext.getCenter(V()).toArray();
 if(ext.max.x< -245-pad||ext.min.x>245+pad||ext.min.z>320+pad||ext.max.z< -122-pad||ext.max.y< -18-pad||ext.min.y>170+pad)return;
 let dim=ext.getSize(V());
 if(dim.x*dim.y*dim.z>700000)return;
 let ref={ext,id,kind,pt:[x,y,z],mass:dim.x+dim.y+dim.z};ref.root=ref;
 const find=p=>p.root===p?p:p.root=find(p.root);
 parts.push(ref);
 ext.expandByScalar(.001);
 let a=ext.min.clone().divideScalar(K).floor(),b=ext.max.clone().divideScalar(K).floor();
 for(let i=a.x;i<=b.x;i++)for(let j=a.y;j<=b.y;j++)for(let k=a.z;k<=b.z;k++){
 let key=i*1000000+j*1000+k;
 if(!grid.has(key))grid.set(key,[]);
 let bucket=grid.get(key);
 for(let p of bucket){
 if(ext.intersectsBox(p.ext)){
 let l=find(ref),r=find(p);
 if(l!==r){if(l.mass<r.mass){r.mass+=l.mass;l.root=r}else{l.mass+=r.mass;r.root=l}}
 }
 }
 bucket.push(ref)
 }
 }
 scene.traverse(b=>{
 if(!b.isMesh||b===water||b.renderOrder<0||(b.parent.name==='双向交通与车灯'||b.parent.name.startsWith('江轮')))return;
 let g=b.geometry,k=b.userData.kind;if([5,7,16,17,26].includes(k))return;
 let id=b.parent.name||b.name;
 if(b.isInstancedMesh){
 if(!g.boundingBox)g.computeBoundingBox();let m=new T.Matrix4();
 for(let j=0;j<b.count;j++){
 b.getMatrixAt(j,m);m.premultiply(b.matrixWorld);
 add(g.boundingBox.clone().applyMatrix4(m),id,k)
 }
 }else if(g.attributes.pigment){
 let v=g.attributes.position;
 for(let j=0;j<v.count;j+=4){
 let box=new T.Box3();
 for(let i=j;i<j+4;i++)box.expandByPoint(V().fromBufferAttribute(v,i).applyMatrix4(b.matrixWorld));
 add(box,id,k)
 }
 }
 });
 let g=new Map();for(let p of parts){
 let r=p;while(r!==r.root)r=r.root;
 if(!g.has(r))g.set(r,[]);g.get(r).push(p);
 }
 return [...g.values()].sort((a,b)=>b.length-a.length).map(a=>[a.length,a[0].id,a[0].kind,a[0].pt.map(x=>+x.toFixed(4))])
}

// Quantify clearance of the six saved flights against an envelope enclosing all stay planes and the tower.
function pathAudit(){
 const data={samples:0,closestTower:Infinity,closestCable:Infinity,longestSingleStep:0,failures:0};
 for(let i of route)for(let j of route)if(i!==j){
 let a=views[i],b=views[j];
 let D=V(...a.slice(0,3)).distanceTo(V(...b.slice(0,3))),last;
 for(let f=0;f<=180;f++){
 let q=smooth(0,1,f/180),v=mid(a,b,q),raise=sin(q*PI);
 const pos=V(v[0],v[1]+min(166,D*.34)*raise,v[2]+min(36,D*.099)*raise);
 protectPath(pos);check(pos);
 if(last)data.longestSingleStep=max(data.longestSingleStep,last.distanceTo(pos));
 last=pos
 }
 }
 for(let i of route){
 let [a,b,c,d,e,f]=bounds[i],target=V(...views[i].slice(3,6));
 for(let r=0;r<=8;r++)for(let v=0;v<=8;v++)for(let h=0;h<73;h++){
 let p=V().setFromSphericalCoords(mix(a,b,r/8),mix(c,d,v/8),mix(isFinite(e)?e:-PI,isFinite(f)?f:PI,h/72)).add(target);
 protectPath(p);check(p)
 }
 }
 function check(p){
 data.samples++;
 const x=abs(p.x-178),z=abs(p.z-164);
 let d1=hypot(max(x-21,0),max(z-6,0),max(p.y-154.1,0));
 let d2=hypot(max(x-13,0),max(z-239,0),max(p.y-(151-.33*max(0,z-6)),0));
 data.closestTower=min(data.closestTower,d1);data.closestCable=min(data.closestCable,d2);
 if(d1<1||d2<1)data.failures++;
 }
 return data
}

// The slope-side stair is audited against generated geometry, not a second idealised copy.
function stairAudit(){
 scene.updateMatrixWorld(true);
 let flight=[],landings=[],shops=[],decks=[];
 let group=scene.getObjectByName('错层檐廊、石阶与临水摊档'),m=new T.Matrix4();
 for(let o of group.children)if(o.isInstancedMesh&&o.geometry.type==='BoxGeometry'){
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
 for(let i=0;i<o.count;i++){
 o.getMatrixAt(i,m);m.premultiply(o.matrixWorld);
 let b=o.geometry.boundingBox.clone().applyMatrix4(m),p=b.getCenter(V()),s=b.getSize(V());
 if(p.y<16)continue;
 if(abs(s.x-2.08)<.001&&abs(s.z-.261)<.002)flight.push(b);
 if(abs(b.min.y-15)<.01&&s.z>1.5&&s.x<4.9)landings.push(b);
 if(abs(s.y-3.72)<.01&&abs(s.z-shopDepth)<.01)shops.push(b);
 if(abs(s.z-6.71)<.01&&abs(s.y-.35)<.01)decks.push(b);
 }
 }
 const sort=(a,b)=>a.max.y-b.max.y;
 flight.sort(sort);landings.sort(sort);decks.sort(sort);
 const all=[landings[0],...flight,landings[1]];
 let overlaps=0,minShopClearance=Infinity;
 function gap(a,b){
 return hypot(max(a.min.x-b.max.x,b.min.x-a.max.x,0),max(a.min.z-b.max.z,b.min.z-a.max.z,0))
 }
 for(let a of flight)for(let b of shops){
 if(a.intersectsBox(b))overlaps++;minShopClearance=min(minShopClearance,gap(a,b))
 }
 let maxRise=0,maxGap=0,maxDeckGap=0;
 for(let i=1;i<all.length;i++){maxRise=max(maxRise,all[i].max.y-all[i-1].max.y);maxGap=max(maxGap,gap(all[i],all[i-1]))}
 for(let i=0;i<2;i++)maxDeckGap=max(maxDeckGap,gap(decks[i],landings[i]));
 return {treads:flight.length,shops:shops.length,landings:landings.length,overlaps,minShopClearance,maxRise,maxGap,maxDeckGap,
 pass:flight.length===24&&shops.length===9&&overlaps===0&&maxRise<.2&&maxGap<.001&&maxDeckGap<.001}
}

// Walk the actual return path with a vertical envelope. Include posts, shop furniture and pedestrians.
// Test local stair-gallery instances with a conservative world AABB. The stair riser itself is below the shin.
function passageAudit(){
 let section=scene.getObjectByName('错层檐廊、石阶与临水摊档'),solids=[];
 let m=new T.Matrix4();section.updateWorldMatrix(true,true);
 section.traverse(o=>{
 if(!o.isInstancedMesh)return;
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
 for(let j=0;j<o.count;j++){
 o.getMatrixAt(j,m);m.premultiply(o.matrixWorld);
 let b=o.geometry.boundingBox.clone().applyMatrix4(m);
 if(b.max.y>=29&&b.min.y<36&&b.min.z<-31.5&&b.max.z>-41.9&&b.max.x>-24&&b.min.x< -15)solids.push(b)
 }
 });
 let count=0,gap=100,at=null,obstacle=null,floorMiss=0;
 let points=[[-21.94,29.025,-34.14],[-21.94,29.02,-32.68],[-19.43,29.02,-32.68],[-19.43,29.02,-33.5],[-19.43,33.76,-39.78],[-19.43,33.76,-40.48],[-16.28,33.765,-40.48]];
 for(let j=1;j<points.length;j++){
 const a=points[j-1],b=points[j],steps=ceil(V(...a).distanceTo(V(...b))*35);
 for(let i=0;i<=steps;i++){
 let [x,y,z]=mid(a,b,i/steps),support=false;count++;
 for(let box of solids){
 let v=box.min,u=box.max;
 let h=hypot(max(0,v.x-x,x-u.x),max(0,v.z-z,z-u.z));
 if(h<.001&&abs(u.y-y)<.26)support=true;
 // Full torso width applies from hip to head. Below the hip, the feet occupy the stair treads, not a vertical cylinder.
 let isRiser=(abs((u.x-v.x)-2.08)<.002&&abs((u.z-v.z)-.261)<.002)||(abs((u.x-v.x)-2.02)<.002&&abs(u.z-v.z-.053)<.002);
 let isLanding=abs(v.y-15)<.001&&abs(u.y-33.76)<.001;
 if(u.y<y+((isRiser||isLanding)?.78:.28)||v.y>y+2)continue;
 if(h<gap){gap=h;at=[x,y,z];obstacle=box.getCenter(V()).toArray()}
 }
 if(!support)floorMiss++;
 }
 }
 return {checks:count,torsoHeight:[.78,2],minimumClearDiameter:2*gap,at,obstacle,floorMiss,pass:gap>.4&&floorMiss===0}
}

// Independent check for the long entrance flight, including the six contiguous landing sections.
function entryAudit(){
 scene.updateMatrixWorld(true);
 const group=scene.getObjectByName('入口上方街巷与平台'),treads=[],stalls=[],posts=[],beams=[];
 let m=new T.Matrix4();
 for(let mesh of group.children){
 if(!mesh.isInstancedMesh)continue;
 let g=mesh.geometry;
 if(!g.boundingBox)g.computeBoundingBox();
 for(let j=0;j<mesh.count;j++){
 mesh.getMatrixAt(j,m);m.premultiply(mesh.matrixWorld);
 const b=g.boundingBox.clone().applyMatrix4(m),s=b.getSize(V()),p=b.getCenter(V());
 if(abs(s.x-5.21)<.01&&abs(s.z-.365)<.01)treads.push(b);
 if(abs(s.x-1.45)<.01&&abs(s.z-2.36)<.01)stalls.push(b);
 if(abs(s.x-.237)<.017&&abs(s.y-1.006)<.01&&abs(p.y-24.017)<.001)posts.push(b);
 if(abs(s.x-7.19)<.01&&abs(s.y-.219)<.01)beams.push(b)
 }
 }
 treads.sort((a,b)=>b.max.z-a.max.z);
 if(treads.length!==46||stalls.length!==2||posts.length!==4||beams.length!==2)throw Error('Entrance schedule mismatch '+[treads.length,stalls.length,posts.length,beams.length]);
 const pad=treads.slice(20,26);let maxGap=0,maxRise=0,overlaps=0;
 for(let i=0;i<treads.length;i++){
 if(i){maxGap=max(maxGap,treads[i-1].min.z-treads[i].max.z);maxRise=max(maxRise,abs(treads[i].max.y-treads[i-1].max.y))}
 for(let side of stalls)if(treads[i].intersectsBox(side))overlaps++
 }
 let headroom=min(...beams.map(b=>b.min.y))-max(...pad.map(b=>b.max.y));
 let clearWidth=min(...stalls.map(b=>abs(b.getCenter(V()).x+22.7)-b.getSize(V()).x/2))*2;
 let length=pad[0].max.z-pad.at(-1).min.z;
 let pass=headroom>2.5&&clearWidth>5.2&&length>2.1&&maxGap<.001&&maxRise<.2&&overlaps===0;
 return {treads:treads.length,overlaps,maxGap,maxRise,headroom,clearWidth,landingLength:length,pass}
}

// Walking envelope through the two shop passages and the transverse gallery.
// A swept centreline uses the transformed geometry of the walkways and adjacent obstructions.
// The AABB test is conservative for rotated solids. Reserve walking space, not egress certification.
function laneAudit(){
 let solids=[],floorBoxes=[],mt=new T.Matrix4();
 scene.updateMatrixWorld(true);
 scene.traverse(o=>{
 if(!o.isInstancedMesh||[5,16,17,26].includes(o.userData.kind))return;
 const geo=o.geometry;
 if(!geo.boundingBox)geo.computeBoundingBox();
 for(let j=0;j<o.count;j++){
 o.getMatrixAt(j,mt);mt.premultiply(o.matrixWorld);
 let e=mt.elements;
 if(e[12]<-10||e[12]>52||e[13]<-8||e[13]>28||e[14]<-37||e[14]>10)continue;
 let b=geo.boundingBox.clone().applyMatrix4(mt);
 if(b.max.y<8.14||b.min.y>15.8)continue;
 if(b.max.y<8.31){floorBoxes.push(b);continue}
 solids.push({b,name:o.parent.name,kind:o.userData.kind})
 }
 });
 let legs=[['A',[14.5,0],[14.5,-17.77]],['cross',[14.5,-17.77],[31.65,-17.77]],['B',[31.65,-17.77],[31.65,0]]],out={};
 legs.push(["walk",[0,0],[fullLength,0]]);
 for(let [tag,a,b] of legs){
 let count=ceil(hypot(b[0]-a[0],b[1]-a[1])/.04),footMiss=0,maxStep=0,radius=10,head=20,prior=8.2,near;
 for(let i=0;i<=count;i++){
 let [x,z]=tag==="walk"?streetLine(fullLength*i/count):mid(a,b,i/count),floorY=-1;
 for(let s of floorBoxes)if(x>=s.min.x-.001&&x<=s.max.x+.001&&z>=s.min.z-.001&&z<=s.max.z+.001)floorY=max(floorY,s.max.y);
 if(floorY<8){footMiss++;continue}
 maxStep=max(maxStep,abs(floorY-prior));prior=floorY;
 for(let item of solids){
 let {min:u,max:v}=item.b;
 let d=hypot(max(0,u.x-x,x-v.x),max(0,u.z-z,z-v.z));
 if(d<.57&&u.y>floorY)head=min(head,u.y-floorY);
 if(u.y<floorY+2.1&&d<radius){radius=d;near=[x,z,item.name,item.kind]}
 }
 }
 out[tag]={samples:count+1,footMiss,maxStep,minEnvelopeWidth:radius*2,minHeadroom:head,near,pass:footMiss===0&&maxStep<.12&&radius>.57&&head>=2.1}
 }
 return out
}

// Audit the feet in the lower archway, distinct from the elevated stair and the lane.
function lowerStairAudit(){
 const steps=[],shoes=[],m=new T.Matrix4();
 scene.updateMatrixWorld(true);
 for(let [group,kind] of [['城垣与山门',12],['行人与店门细节',28]]){
 scene.getObjectByName(group).traverse(o=>{
 if(!o.isInstancedMesh||o.userData.kind!==kind)return;
 const geo=o.geometry,pivot=geo.getAttribute('skeletonPose');
 if(!geo.boundingBox)geo.computeBoundingBox();
 for(let i=0;i<o.count;i++){
 o.getMatrixAt(i,m);m.premultiply(o.matrixWorld);
 const [x,y,z]=m.elements.slice(12,15);
 if(z> -3||z< -11.66||abs(x+22.7)>2.8||y>11.66)continue;
 let box=geo.boundingBox.clone().applyMatrix4(m),size=box.getSize(V());
 if(kind===12){
 if(abs(size.x-5.52)<.001&&abs(size.y-.25)<.001)steps.push(box)
 }else if(pivot&&((geo.userData.isFootwear&&abs(y-pivot.getY(i))<.001)||(geo.type==="SphereGeometry"&&abs(y-pivot.getY(i)-pivot.getW(i)*.0535)<.001))){
 shoes.push(box)
 }
 }
 })
 }
 let unsupported=0,worstFootGap=0,sideMargin=10,free=10,depth=10;
 for(let shoe of shoes){
 const t=steps.find(q=>q.max.z>=shoe.max.z&&q.min.z<=shoe.min.z&&q.min.x<=shoe.min.x&&q.max.x>=shoe.max.x);
 if(!t){unsupported++;continue}
 worstFootGap=max(worstFootGap,abs(shoe.min.y-t.max.y));depth=min(depth,t.max.z-shoe.max.z,shoe.min.z-t.min.z);
 sideMargin=min(sideMargin,t.max.x-shoe.max.x,shoe.min.x-t.min.x);
 free=min(free,abs(shoe.getCenter(V()).x+22.7)-.42)
 }
 return {stairs:steps.length,feet:shoes.length,unsupported,worstFootGap,sideMargin,treadEndMargin:depth,estimatedCentre:free*2,pass:steps.length===17&&shoes.length>=20&&!unsupported&&worstFootGap<.0001&&depth>.009&&sideMargin>.38&&free>.48}
}

// Test all distant forest boughs against their actual parent segments. Raycast the trunk through
// the emitted triangulation instead of testing against the analytic terrain height.
function forestAudit(){
 scene.updateMatrixWorld(true);
 const bark=scene.getObjectByName('山间林带与滨河植被').children.find(m=>m.userData.kind===2&&m.geometry.parameters?.radialSegments===6);
 const mx=new T.Matrix4(),ray=new T.Ray(),scratch=V(),candidate=V(286.8298,69.4743,-75.7816);
 const meshes=['江北山脊','渝中半岛山体'].map(name=>{
 const bins=new Map();
 scene.getObjectByName(name).traverse(o=>{
 if(!o.isMesh)return;
 const pos=o.geometry.attributes.position,idx=o.geometry.index;
 for(let j=0;j<idx.count;j+=3){
 let vs=[0,1,2].map(k=>V().fromBufferAttribute(pos,idx.getX(j+k)).applyMatrix4(o.matrixWorld));
 if(vs.every(p=>p.x< -1410||p.x>1410)||vs.every(p=>p.z< -280||p.z>960))continue;
 let low=floor(min(...vs.map(p=>p.x))/12),high=floor(max(...vs.map(p=>p.x))/12);
 for(let t=low;t<=high;t++){if(!bins.has(t))bins.set(t,[]);bins.get(t).push(vs)}
 }
 });
 return bins
 });
 const parts=m=>{
 bark.getMatrixAt(m,mx);mx.premultiply(bark.matrixWorld);
 return new T.Line3(V(0,-.5,0).applyMatrix4(mx),V(0,.5,0).applyMatrix4(mx))
 };
 let maxJointError=0,limbs=0,unsupported=0,minRootDepth=99,near=Infinity,probe,missing=[];
 for(const {first,last,south,x,z} of forestSchedule){
 let stem=parts(first),length=stem.distance();
 ray.set(stem.start,stem.delta(V()).normalize());
 let depth=null;
 let index=meshes[+south];
 for(let k=floor(x/12)-1;k<=floor(x/12)+1;k++)for(let triangle of index.get(k)||[]){
 const hit=ray.intersectTriangle(...triangle,false,scratch);
 if(hit&&hit.distanceTo(stem.start)<length){depth=hit.distanceTo(stem.start);break}
 }
 if(depth===null){unsupported++;if(missing.length<8)missing.push([x,z,south])}else minRootDepth=min(minRootDepth,depth);
 let chain=[stem];
 for(let j=first+1;j<last;j++){
 const limb=parts(j);
 let gap=Infinity;
 for(let parent of chain)gap=min(gap,parent.closestPointToPoint(limb.start,true,scratch).distanceTo(limb.start));
 maxJointError=max(maxJointError,gap);chain.push(limb);limbs++;
 const d=limb.getCenter(scratch).distanceTo(candidate);
 if(d<near){near=d;probe={root:stem.start.toArray(),centre:limb.getCenter(V()).toArray(),jointGap:gap,depth}}
 }
 }
 return {trees:forestSchedule.length,limbs,maxJointError,unsupported,missing,minRootDepth,probe,pass:unsupported===0&&maxJointError<.0004}
}

// Three stair runs, plus the walk from the lower shop threshold to the foot of both upper stairs.
// Read the placed solids, including moving-person rest poses, not just the nominal stair profile.
function ridgeAudit(){
 scene.updateMatrixWorld(true);
 const solids=[],mt=new T.Matrix4(),check=[];
 scene.traverse(o=>{
 if(!o.isInstancedMesh||[5,16,17,26].includes(o.userData.kind))return;
 const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
 for(let i=0;i<o.count;i++){
 o.getMatrixAt(i,mt);mt.premultiply(o.matrixWorld);
 const e=mt.elements;
 if(e[12]<-177||e[12]>154||e[13]<-15||e[13]>101||e[14]<-157||e[14]>28)continue;
 const box=g.boundingBox.clone().applyMatrix4(mt);
 if(box.max.y<27.5||box.min.y>46.2||box.min.x>33||box.max.x< -46||box.min.z> -36||box.max.z< -69)continue;
 const s=box.getSize(V()),p=box.getCenter(V());
 solids.push({id:o.parent.name,kind:o.userData.kind,box,p,s,step:g.type==='BoxGeometry'&&o.userData.kind===12})
 }
 });
 for(let entry of [...flightsOnRidge,cliffFlight]){
 const {x,z,y0,y1,run,steps,width,label}=entry;
 let columns=solids.filter(q=>q.id===label&&q.step&&abs(q.s.z-width)<.001).sort((a,b)=>a.box.max.y-b.box.max.y);
 let maxRise=0,maxGap=0,maxDrift=0,prev=y0;
 const line=[[x-Math.sign(run)*.47,y0,z]];
 for(let i=0;i<columns.length;i++){
 let t=columns[i],h=t.box.max.y;
 maxDrift=max(maxDrift,abs(t.p.x-(x+run*(i+.5))),abs(t.p.z-z));
 maxRise=max(maxRise,abs(h-prev));prev=h;
 if(i){
 let last=columns[i-1];
 maxGap=max(maxGap,abs(t.p.x-last.p.x)-.5*(t.s.x+last.s.x))
 }
 line.push([t.p.x,h,t.p.z])
 }
 line.push([x+steps*run+Math.sign(run)*.421,y1,z]);
 const marks=solids.filter(s=>s.id===label&&s.kind===1&&abs(s.s.x-.067)<.001&&abs(s.s.y-.013)<.001&&abs(s.s.z-(width-.162))<.001);
 const seated=marks.filter(s=>columns.some(c=>abs(c.box.max.y-s.box.min.y)<.007&&abs(c.p.z-s.p.z)<.001&&abs(c.p.x-s.p.x)<abs(run)*.5)).length;
 check.push({label,line,run,markWidth:width-.162,seated,treads:columns.length,maxRise,maxDrift,maxGap,endError:abs(prev-y1),good:columns.length===steps&&seated===steps&&maxRise<.19&&maxGap<.001&&maxDrift<.002&&abs(prev-y1)<.0001})
 }
 check.push({label:'临崖新廊街',good:true,line:[[17.034,29.24,-37.934],[29.359,29.24,-37.934]]});
 check.push({label:'新廊街转折平台',good:true,line:[[8.687,33.765,-37.934],[8.137,33.765,-37.934],[8.137,33.765,-40.267]]});
 check.push({label:'过门至下梯',good:true,line:[[-5.11,33.765,-40.337],[-5.11,33.765,-45.227],[-4.176,33.765,-45.227]]});
 check.push({label:'上街巷口',good:true,line:[[6.51,38.84,-45.227],[7.835,38.84,-45.227],[7.835,38.84,-57.223]]});
 check.push({label:'上街西向',good:true,line:[[7.835,38.84,-57.223],[-40.86,38.84,-57.223],[-40.86,38.84,-61.72],[-39.94,38.84,-61.72]]});
 check.push({label:'上街东向',good:true,line:[[7.835,38.84,-57.223],[26.89,38.84,-57.223],[26.89,38.84,-61.72],[26.03,38.84,-61.72]]});
 check.push({label:'后坡平台',good:true,line:[[-31.58,42.45,-61.72],[17.68,42.45,-61.72]]});
 // 1 m clear width and 2.15 m headroom at each station, with explicit tread checks.
 for(let q of check){
 let shortest=99,near,footMiss=0,samples=0,firstMiss;
 function probe(x,y,z){
 let grounded=false;samples++;
 for(let {box:{min:u,max:v},id,kind,step,s} of solids){
 let h=hypot(max(0,u.x-x,x-v.x),max(0,u.z-z,z-v.z));
 if(step&&h<.001&&abs(v.y-y)<.018)grounded=true;
 if((q.run&&id===q.label&&(step||(kind===1&&abs(s.x-.067)<.001&&abs(s.y-.013)<.001&&abs(s.z-q.markWidth)<.001)))||v.y<y+.229||u.y>y+2.15)continue;
 if(h<shortest){shortest=h;near=[id,kind,x,y,z,u.toArray(),v.toArray()]}
 }
 if(!grounded){footMiss++;firstMiss??=[x,y,z]}
 }
 for(let i=0;i<q.line.length;i++){
 const c=q.line[i];probe(...c);
 if(!i||q.run)continue;
 const last=q.line[i-1],n=ceil(V(...last).distanceTo(V(...c))/.07);
 for(let j=1;j<n;j++)probe(...mid(last,c,j/n))
 }
 Object.assign(q,{samples,footMiss,firstMiss,width:2*shortest,near,pass:q.good&&footMiss===0&&shortest>=.5});
 delete q.line;delete q.good
 }
 // The smoothed eye trajectory takes radiused corners, independently sample those arcs too.
 const cameraPath={samples:0,miss:0,minClearance:99,maxFootDelta:0};
 for(let i=0;i<=1600;i++){
 const [x,eye,z]=stairWalk.pose(stairWalk.duration*i/1600);
 let foot=eye-1.631,base=-100;
 cameraPath.samples++;
 for(let {box:{min:u,max:v},kind,step,id} of solids){
 const d=hypot(max(0,u.x-x,x-v.x),max(0,u.z-z,z-v.z));
 if(step&&d<.001&&abs(v.y-foot)<.21)base=max(base,v.y);
 if(v.y>foot+.48&&u.y<eye+.5&&d<cameraPath.minClearance){
 cameraPath.minClearance=d;cameraPath.closest=[i,id,kind,x,eye,z]
 }
 }
 if(base<-20)cameraPath.miss++;else cameraPath.maxFootDelta=max(cameraPath.maxFootDelta,abs(foot-base))
 }
 cameraPath.pass=cameraPath.miss===0&&cameraPath.minClearance>.46&&cameraPath.maxFootDelta<.163;
 return {segments:check,total:check.reduce((n,q)=>n+q.samples,0),cameraPath,pass:cameraPath.pass&&check.every(q=>q.pass)}
}

// Exact edge/face tests after a two-level box cull. One batch per independent stilt house.
// Count transverse intersections between the tiled upper skins, not nails or joining members.
function roofSurvey(){
 scene.updateMatrixWorld(true);
 const groups=[],line=new T.Ray(),pt=V(),dir=V();
 scene.traverse(o=>{
 if(!o.isMesh||o.isInstancedMesh||o.userData.kind!==3)return;
 if(!o.parent.name.startsWith('穿斗房 '))return;
 let g=o.geometry,pos=g.attributes.position,ix=g.index;
 const points=Array.from({length:pos.count},(_,i)=>V().fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld));
 const faces=[];
 for(let j=0;j<ix.count;j+=3){
 const v=[0,1,2].map(k=>points[ix.getX(j+k)]);
 faces.push({v,box:new T.Box3().setFromPoints(v)})
 }
 groups.push({id:o.parent.name,box:new T.Box3().setFromPoints(points),faces})
 });
 function crosses(a,b){
 for(let j=0;j<3;j++){
 let x=a[j],d=dir.subVectors(a[(j+1)%3],x),dist=d.length();
 if(dist<.00001)continue;
 line.set(x,d.normalize());
 if(line.intersectTriangle(...b,false,pt)){
 let s=pt.distanceTo(x);
 if(s>.001&&s<dist-.001)return pt.toArray().map(x=>+x.toFixed(4))
 }
 }
 }
 let hits=[],comparisons=0,housePairs=0,boxPairs=0;
 for(let i=0;i<groups.length;i++)for(let j=0;j<i;j++){
 const a=groups[i],b=groups[j];housePairs++;if(a.id===b.id||!a.box.intersectsBox(b.box))continue;
 let all=0,spot;
 let B=b.faces.filter(q=>q.box.intersectsBox(a.box));
 for(let f of a.faces){
 if(!f.box.intersectsBox(b.box))continue;
 for(let k of B){
 boxPairs++;if(!f.box.intersectsBox(k.box))continue;
 comparisons++;
 let p=crosses(f.v,k.v)||crosses(k.v,f.v);
 if(p){all++;spot??=p}
 }
 }
 if(all)hits.push([a.id,b.id,all,spot])
 }
 return {houses:groups.length,housePairs,boxPairs,faces:groups.reduce((s,q)=>s+q.faces.length,0),comparisons,hits,pass:groups.length>20&&hits.length===0}
}

// Do not derive this measurement from the nominal depth. Read the two actual world-space planes.
function shopRecessAudit(){
 scene.updateMatrixWorld(true);
 const m=new T.Matrix4(),a=V(),b=V(),normal=V();
 let low=Infinity,high=0,miss=0;
 for(let {group,glass,back} of shopReveals){
 const panels=group.children.find(o=>o.isInstancedMesh&&o.userData.kind===23&&o.geometry.type==='PlaneGeometry');
 const blocks=group.children.find(o=>o.isInstancedMesh&&o.userData.kind===0&&o.geometry.type==='BoxGeometry');
 blocks.getMatrixAt(back,m);m.premultiply(blocks.matrixWorld);b.set(0,0,.5).applyMatrix4(m);
 panels.getMatrixAt(glass,m);m.premultiply(panels.matrixWorld);a.setFromMatrixPosition(m);
 normal.set(0,0,1).transformDirection(m);
 let gap=a.sub(b).dot(normal);
 low=min(low,gap);high=max(high,gap);if(gap<.147)miss++
 }
 return {panes:shopReveals.length,low,high,miss,pass:low>=.147&&miss===0&&shopReveals.length>100}
}

// Measure the river-facing shopfronts in the transformed scene. The actual pane widths
// differ from the load-bearing pier interval. Test a continuous, unobstructed floor under the rail.
function quayAudit(){
 const g=scene.getObjectByName('沿江双层廊街与廊柱'),m=new T.Matrix4();
 const out=[],objects=[];
 g.updateWorldMatrix(true,true);
 for(let o of g.children){
 if(!o.isInstancedMesh)continue;
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
 for(let j=0;j<o.count;j++){
 o.getMatrixAt(j,m);m.premultiply(o.matrixWorld);
 const box=o.geometry.boundingBox.clone().applyMatrix4(m);
 objects.push({kind:o.userData.kind,id:j,box,extent:box.getSize(V()),centre:box.getCenter(V())})
 }
 }
 for(let row=0;row<2;row++){
 const Y=2.74-4.53*row,face=row?28.75:25.77;
 const slabs=objects.filter(a=>a.kind===12&&a.extent.x>200&&abs(a.box.max.y-Y)<.001);
 const sheets=objects.filter(a=>a.kind===23&&a.centre.y>Y&&a.centre.y<Y+3.6);
 const schedule=quayInventory.filter(u=>u.row===row);
 let covered=0,floorMiss=0,exactPairs=0,samples=0;
 for(let [i,s] of schedule.entries()){
 const pair=sheets.filter(p=>p.centre.x>s.lo&&p.centre.x<s.hi);
 if(pair.length===2&&abs(pair[0].extent.x+pair[1].extent.x+.098-s.span)<.002)exactPairs++;
 covered+=s.span;
 }
 for(let j=0;j<=1040;j++){
 const x=-104+.2*j;
 samples++;
 if(!slabs.some(o=>o.box.containsPoint(V(x,Y-.0005,face+1.15))))floorMiss++
 }
 const spans=schedule.map(m=>m.span);
 out.push({row,stalls:schedule.length,verifiedDoorWindowPairs:exactPairs,sheets:sheets.length,covered,minWidth:min(...spans),maxWidth:max(...spans),samples,floorMiss,
 pass:slabs.length===1&&floorMiss===0&&exactPairs===schedule.length&&schedule.length>18&&max(...spans)>2*min(...spans)})
 }
 return {rows:out,pass:out.every(a=>a.pass)}
}

// Recompute incidences on the decoded Float32 buffers, and project the sign into both photo cameras.
function reliefAudit(){
 const label=scene.getObjectByName('洪崖洞浮雕'),board=scene.getObjectByName('朱漆匾底');
 label.updateWorldMatrix(true,false);board.updateWorldMatrix(true,false);
 const g=label.geometry,p=g.attributes.position,ix=g.index.array;
 let invalid=0,shortest=Infinity,volume=0,edges=new Map();
 const add=(a,b)=>{
 let k=min(a,b)*p.count+max(a,b);
 let x=edges.get(k)||[0,0];x[0]++;x[1]+=a<b?1:-1;edges.set(k,x)
 };
 const A=V(),B=V(),C=V(),e=V(),f=V(),c=V();
 for(let i=0;i<ix.length;i+=3){
 const a=ix[i],b=ix[i+1],d=ix[i+2];
 add(a,b);add(b,d);add(d,a);
 A.fromBufferAttribute(p,a);B.fromBufferAttribute(p,b);C.fromBufferAttribute(p,d);
 e.subVectors(B,A);f.subVectors(C,A);c.crossVectors(e,f);
 if(!Number.isFinite(c.lengthSq())||c.lengthSq()<=1.e-24)invalid++;
 shortest=min(shortest,A.distanceTo(B),B.distanceTo(C),C.distanceTo(A));
 volume+=A.dot(c)/6
 }
 let broken=0;for(let [count,balance] of edges.values())if(count!==2||balance!==0)broken++;
 g.computeBoundingBox();board.geometry.computeBoundingBox();
 const rect=board.geometry.boundingBox;
 let upper=g.boundingBox.max.z,lower=g.boundingBox.min.z;
 let clearance=min(g.boundingBox.min.x-rect.min.x,rect.max.x-g.boundingBox.max.x,g.boundingBox.min.y-rect.min.y,rect.max.y-g.boundingBox.max.y);
 const cameras=[];
 for(let slot of [8,10]){
 const v=views[slot],ref=slot===8?[.743,.308]:[1147/1620,274/1080];
 const cam=new T.PerspectiveCamera(v[6],1.5,.65,6600);
 cam.position.fromArray(v);cam.lookAt(V(...v.slice(3,6)));cam.updateMatrixWorld();
 const toUV=(x,y)=>V(x,y,0).applyMatrix4(board.matrixWorld).project(cam);
 const mid=toUV(0,0),measured=[(1+mid.x)*.5,(1-mid.y)*.5];
 const delta=ref.map((t,i)=>(measured[i]-t)*100);
 cameras.push({slot,ref,measured,deltaPercentagePoints:delta})
 }
 const depth=upper-lower,cabinetTop=rect.max.z+board.position.z-label.position.z;
 return {verts:p.count,triangles:ix.length/3,edges:edges.size,broken,invalid,shortest,volume,clearance,cabinetTop,lower,upper,depth,cameras,characters:g.userData.topology.characters,
 pass:label.parent===board.parent&&lower<cabinetTop&&upper>cabinetTop&&clearance>.25&&broken===0&&invalid===0&&volume>.01}
}

// Verify the independent, warped lane motion over 90 s including circular wrap. The analytic
// acceleration and clearance bounds in traffic.lanes cover the intervals between samples.
function flowAudit(){
 const all=[],frames=361,dt=.25;
 let samples=0,vehicles=0,coaches=0,taxis=0,shortest=Infinity,slowest=Infinity,stops=0,wrapped=0,leastSide=Infinity,entry=[];
 for(let p of trafficProbe.paths){
 const {profiles,n,span,lane,bridge,side}=p;
 const u=new Float64Array(n);
 const base=bridge?118:span*.5;
 let minSpace=1e4,minV=1e4,maxV=0,minVisible=1e4,maxVisible=0,seenV=0,swaps=0;
 for(let j=0;j<frames;j++){
 const time=j*dt,s=p.shift(time);
 for(let i=0;i<n;i++){
 let old=u[i],newU=p.at(i,time,s);
 u[i]=newU;
 if(j){
 const v=side*(newU-old)/dt;minV=min(minV,v);maxV=max(maxV,v);
 if(floor(newU/span)!==floor(old/span))swaps++
 }
 }
 for(let i=0;i<n;i++){
 const k=(i+1)%n;
 const pos=u[i]-base,other=u[k]-base+(k===0?span:0);
 let gap=other-pos-profiles[i].half-profiles[k].half;
 minSpace=min(minSpace,gap);
 samples++;
 const local=((u[i]%span+span)%span)-base;
 if(abs(local)<145&&!bridge){
 minVisible=min(minVisible,gap);maxVisible=max(maxVisible,gap);seenV++;
 if(j===40&&abs(local)<76)entry.push([+local.toFixed(2),side,lane,profiles[i].bus?'bus':profiles[i].taxi?'taxi':profiles[i].wagon?'estate':'car']);
 }
 if(!bridge){
 const q=curveAt(local),q2=curveAt(((u[k]%span+span)%span)-base);
 // Ground-plane projection of both oriented boxes, including their side mirrors.
 if(abs(q.z-q2.z)<22){
 const rel=abs(q.c*q2.s-q.s*q2.c);
 const length=q.c*(other-pos)-q.s*(q2.z-q.z);
 const bound=profiles[i].half+profiles[k].half+rel*(profiles[k].bus?1.273:1.007);
 leastSide=min(leastSide,length-bound)
 }
 }
 }
 }
 const c=profiles.filter(o=>o.bus).length,a=profiles.filter(o=>o.taxi).length;
 vehicles+=n;coaches+=c;taxis+=a;wrapped+=swaps;
 shortest=min(shortest,minSpace);slowest=min(slowest,minV);
 all.push({lane,bridge,side,n,coaches:c,taxis:a,minV,maxV,minSpace,swaps,
 ...(bridge?{}:{entryRange:[minVisible,maxVisible],seenV})})
 }
 return {frames,dt,samples,vehicles,coaches,taxis,shortest,slowest,wrapped,projectionMargin:leastSide,all,entry,
 pass:frames>300&&shortest>.95&&slowest>1.2&&leastSide>.43&&wrapped>0}
}

// The two streams follow the same arc at equal speed, so any pair's arc-length separation
// is constant. The semicircle gives a conservative lower bound on distance at the turns.
function walkwayAudit(){
 const track=streetCensus.walkers;
 let arcGap=Infinity,postMargin=Infinity,edgeMargin=Infinity,floorMiss=0,nearestPublic=99,stationary=0,turnGap=99;
 for(let i=0;i<track.length;i++){
 const spacing=(track[(i+1)%track.length]-track[i]+promenadeLoop)%promenadeLoop;
 arcGap=min(arcGap,spacing)
 }
 const arcFloor=2*promenadeR*sin(min(PI*promenadeR,arcGap)/(2*promenadeR));
 for(let i=0;i<8192;i++){
 let [x,z]=walkwayPoint(promenadeLoop*i/8192);
 if(z<17.5||z>22.6||abs(x)>154)floorMiss++;
 const along=z-18.5;
 const post=hypot(x-24*round(x/24),along)-.075;
 edgeMargin=min(edgeMargin,z-17.465,22.303-z);
 postMargin=min(postMargin,post);
 for(let X of [-59.46,-12.037,57.35]){
 let rail=hypot(max(abs(X-x)-3.606,0),max(abs(z-18.722)-.143,0));
 postMargin=min(postMargin,rail)
 }
 }
 for(let set of [streetCensus.watching,streetCensus.waiting])for(let [x,z] of set){
 const a=min(abs(z-(20.155-promenadeR)),abs(z-(20.155+promenadeR)));
 nearestPublic=min(nearestPublic,a,122-abs(x));stationary++
 }
 const counts=Object.fromEntries(Object.entries(streetCensus).map(([a,v])=>[a,v.length]));
 return {counts,pathProbes:8192,floorMiss,arcGap,arcFloor,nearestPublic,postMargin,edgeMargin,
 pass:track.length===239&&arcGap>1.31&&arcFloor>1.17&&floorMiss===0&&nearestPublic>.796&&postMargin>.63&&edgeMargin>1.29}
}

// Survey the expanded neighbourhood independently from its design heights. Ground is
// sampled against the rendered terrain triangles by vertical rays. Oriented footprints
// include roof drips and the public canopy, not just the masonry footprint.
function districtAudit(){
 scene.updateMatrixWorld(true);
 const mt=new T.Matrix4(),v=V(),p=V(),ray=new T.Ray(),down=V(0,-1,0);
 const strips=['江北山脊','渝中半岛山体'].map(id=>{
 const sections=new Map();
 scene.getObjectByName(id).traverse(o=>{
 if(!o.isMesh)return;
 const a=o.geometry.attributes.position,ix=o.geometry.index;
 for(let i=0;i<ix.count;i+=3){
 const pts=[0,1,2].map(j=>V().fromBufferAttribute(a,ix.getX(i+j)).applyMatrix4(o.matrixWorld));
 let lo=min(...pts.map(q=>q.x)),hi=max(...pts.map(q=>q.x));
 if(hi< -558||lo>558||pts.every(q=>q.z< -241)||pts.every(q=>q.z>986))continue;
 for(let k=floor(lo/8);k<=floor(hi/8);k++){
 if(!sections.has(k))sections.set(k,[]);sections.get(k).push(pts)
 }
 }
 });
 return sections
 });
 const land=(x,z,south)=>{
 ray.set(v.set(x,266,z),down);
 let tri=strips[+south].get(floor(x/8))||[],top=-1e4;
 for(let a of tri){if(ray.intersectTriangle(...a,false,p))top=max(top,p.y)}
 return top
 };
 const records=belt.lots.concat(belt.retained);
 let footSamples=0,misses=[],contacts=0,minSeat=Infinity,maxBase=0,horizontal=[],separation=Infinity,bodyPairs=0;
 const types={},bands={};
 for(let i=0;i<records.length;i++){
 const a=records[i],{object,index}=a.seat;
 let mesh=object.children.find(o=>o.userData.kind===38&&o.geometry.type==='BoxGeometry');
 mesh.getMatrixAt(index,mt);mt.premultiply(mesh.matrixWorld);
 let maxError=-1e6,near=Infinity;
 for(let s of [-.454,-.226,0,.231,.454])for(let d of [-.453,-.21,0,.191,.453]){
 const bottom=V(s,-.5,d).applyMatrix4(mt),top=V(s,.5,d).applyMatrix4(mt);
 const y=land(bottom.x,bottom.z,!a.isNorth);
 footSamples++;
 near=min(near,y-bottom.y);
 minSeat=min(minSeat,y-bottom.y);
 maxError=max(maxError,bottom.y-y,y-top.y);
 maxBase=max(maxBase,top.y-y)
 }
 if(maxError>.008)misses.push({x:a.x,z:a.z,maxError,near});else contacts++;
 types[a.style]=(types[a.style]||0)+1;
 let name=a.isNorth?'江北':a.x<0?'西侧':'东侧';
 (bands[name]??=[]).push(a.x);
 const A={...a,offset:-(a.d-.552)*.5,halfX:a.w*.5+.164,halfZ:(a.d+1.27)*.5};
 for(let j=0;j<i;j++){
 let b=records[j];bodyPairs++;
 let B={...b,offset:-(b.d-.552)*.5,halfX:b.w*.5+.164,halfZ:(b.d+1.27)*.5};
 if(!envelopesSeparate(A,B))horizontal.push([i,j]);
 }
 }
 let flights=[],steps=0,missTread=0;
 for(let t of laneNetwork.steps){
 let mesh=t.g.children.find(o=>o.userData.kind===12&&o.geometry.type==='BoxGeometry');
 let maxGap=0,maxChange=0,near=Infinity,prior=null,priorHeight=t.low[1];
 for(let idx of t.indices){
 mesh.getMatrixAt(idx,mt);mt.premultiply(mesh.matrixWorld);
 let P=V(0,.5,0).applyMatrix4(mt),foot=V(0,-.5,0).applyMatrix4(mt);
 const y=land(P.x,P.z,true);
 steps++;
 if(foot.y>y+.005||P.y<y-.01)missTread++;
 near=min(near,P.y-y);
 maxChange=max(maxChange,abs(P.y-priorHeight));
 if(prior)maxGap=max(maxGap,hypot(P.x-prior.x,P.z-prior.z)-.29);
 prior=P;priorHeight=P.y
 }
 maxChange=max(maxChange,abs(priorHeight-t.high[1]));
 flights.push({x:t.x,count:t.indices.length,step:maxChange,gap:maxGap,minHeight:near})
 }
 const landmarks=[];
 let keys=Object.keys(bands);
 for(const name of keys)landmarks.push({name,count:bands[name].length,minX:min(...bands[name]),maxX:max(...bands[name])});
 const rise=max(...flights.map(q=>q.step)),gap=max(...flights.map(q=>q.gap));
 const room=renderer.capabilities.maxTextureSize;
 const pass=misses.length===0&&!horizontal.length&&!missTread&&rise<.191&&gap<.002&&records.length>=100&&room>=illuminationSurvey.maxTexture;
 return {plots:records.length,types,landmarks,footSamples,contacts,minSeat,misses,bodyPairs,horizontal,steps,missTread,rise,gap,flights,
 roads:laneNetwork.paths,lighting:illuminationSurvey,textureLimit:room,bankWorks,skyBlocks,quarterDetail,pass}
}

// Check heights and supports on the built cliff route, including both interfaces with each landing.
function cliffAudit(){
 scene.updateMatrixWorld(true);
 const g=cliffData.structure;
 const pools=Object.fromEntries(g.children.filter(o=>o.isInstancedMesh&&o.geometry.type==='BoxGeometry').map(o=>[o.userData.kind,o]));
 const mt=new T.Matrix4(),runs=[];
 let distance=0,rise=0,maxGap=0,missing=0,crossSlope=1e6,hit=[],minSeat=1e6;
 const {group,slabs,roots,ledges}=cliffData.relief;
 let rockHits=0,samples=0;
 const pylonRay=new T.Raycaster(),pylon=V(0,1,0);
 const ground=scene.getObjectByName('渝中半岛山体'),ray=new T.Raycaster(),down=V(0,-1,0);
 const sample=(x,z)=>{
 ray.set(V(x,128,z),down);
 const p=ray.intersectObject(ground,true)[0];
 return p?p.point.y:null
 };
 const beds=Object.fromEntries(g.children.filter(o=>o.isInstancedMesh&&o.geometry.type===pipe.type&&o.geometry.attributes.position.count===pipe.attributes.position.count).map(o=>[o.userData.kind,o]));
 let maxHeadError=0;
 for(const {kind,id,head} of cliffData.support){
 const mesh=beds[kind];mesh.getMatrixAt(id,mt);mt.premultiply(mesh.matrixWorld);
 const foot=V(0,-.5,0).applyMatrix4(mt),top=V(0,.5,0).applyMatrix4(mt);
 const terrainY=sample(foot.x,foot.z);
 if(terrainY===null){missing++;continue}
 minSeat=min(minSeat,terrainY-foot.y);
 maxHeadError=max(maxHeadError,abs(head-top.y))
 }
 for(let run of cliffData.runs){
 let prior=run.from[1],span=0,delta=0,priorPosition=null;
 for(let [i,unit] of run.units.entries()){
 const mesh=pools[unit.kind];mesh.getMatrixAt(unit.idx,mt);mt.premultiply(mesh.matrixWorld);
 let center=V(0,.5,0).applyMatrix4(mt);
 let depth=Math.hypot(mt.elements[0],mt.elements[1],mt.elements[2]);
 distance+=depth-.003;
 if(priorPosition)maxGap=max(maxGap,hypot(center.x-priorPosition.x,center.z-priorPosition.z)-depth);
 delta=max(delta,abs(center.y-prior));prior=center.y;priorPosition=center;
 {
 for(let s of [-.429,0,.429]){
 const p=V(0,.5,s).applyMatrix4(mt),y=sample(p.x,p.z);
 if(y===null){missing++;continue}
 samples++;
 pylonRay.set(p.clone().addScaledVector(pylon,-.033),pylon);
 pylonRay.far=2.351;
 if(pylonRay.intersectObject(group,true).length)rockHits++;
 if(y>p.y+.005&&hit.length<8)hit.push([p.x,p.y,p.z,y]);
 crossSlope=min(crossSlope,p.y-y);
 }
 }
 }
 delta=max(delta,abs(prior-run.to[1]));
 rise=max(rise,delta);
 runs.push({level:run.index,index:run.j,count:run.count,delta})
 }
 let ends=cliffData.runs.flatMap(t=>[t.from[1],t.to[1]]);
 return {removed:cliffData.removed.length,runs,panels:cliffData.runs.reduce((s,t)=>s+t.count,0),landings:cliffData.terraces.length,
 length:distance,netGrade:max(...ends)-min(...ends),rise,maxGap,missing,minGroundClearance:crossSlope,hit,
 posts:{count:cliffData.support.length,minSeat,maxHeadError},relief:{slabs,roots,ledges,samples,rockHits},pass:minSeat>.42&&maxHeadError<.0001&&ledges>=17&&rockHits===0&&rise<.19&&maxGap<.002&&missing===0&&crossSlope>=-.005}
}

function riverwalkAudit(){
 const {entries,platforms,gates,spans,treads,boulders,lamps,posts,seats,built}=tideStats;
 const rock=built.children.find(m=>m.userData.kind===12&&!m.isInstancedMesh);
 scene.updateMatrixWorld(true);
 const ray=new T.Raycaster(),axis=V(0,-1,0),fail=[];
 let samples=0,worst=0,missed=0,minimum=1e6,stairMax=0;
 function probe(p){
 const [x,h,z]=p;ray.set(V(x,h+.132,z),axis);ray.far=.265;
 const hit=ray.intersectObject(rock,false)[0];
 samples++;if(!hit){missed++;if(fail.length<5)fail.push(p);return}
 const error=abs(hit.point.y-h);worst=max(error,worst);if(error>.009&&fail.length<5)fail.push([...p,hit.point.y])
 }
 for(let [x,u,z,w] of spans)for(let a of [.033,.51,.967]){
 let t=mix(x,u,a),q=mix(z,w,a);probe(quayLine(t,onDeck,mix(29.5,q,.8)))
 }
 for(let p of treads)probe(p);
 let visitorGap=Infinity;
 for(let p of tideStats.visitors){
 probe(p);
 for(let q of tideStats.visitors)if(q!==p)visitorGap=min(visitorGap,hypot(p[0]-q[0],p[2]-q[2]));
 }
 for(let p of tideStats.landings)probe(p);
 for(let t of entries){probe(t.head);probe(t.exit);stairMax=max(stairMax,t.step)}
 for(let t of platforms){probe(t.centre);stairMax=max(stairMax,t.step);minimum=min(minimum,t.freeboard)}
 // Test headroom down the riverward side of the promenade in the part
 // previously occupied by the mooring shop slab, its piles and the new stairs.
 const mooring=scene.getObjectByName('东侧街口与码头');
 const blocking=[];
 if(mooring){
 const m=new T.Matrix4();
 for(const o of mooring.children.filter(t=>t.isInstancedMesh)){
 if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
 for(let i=0;i<o.count;i++){
 o.getMatrixAt(i,m);m.premultiply(o.matrixWorld);
 const bb=o.geometry.boundingBox.clone().applyMatrix4(m);
 if(bb.min.z<38.9&&bb.max.z>30&&bb.min.y<onDeck+2.385&&bb.max.y>onDeck+.039)blocking.push(bb)
 }
 }
 }
 let blocked=0,walkChecks=0;
 for(let x=26;x<=98;x+=.125){
 const p=quayLine(x,onDeck,waterEdge(x)-.943),v=new T.Box3(V(x-.061,onDeck+.039,p[2]-.631),V(x+.061,onDeck+2.375,p[2]+.631));
 if(blocking.some(bb=>bb.intersectsBox(v)))blocked++;
 walkChecks++
 }
 const gateMiss=entries.filter(e=>!gates.some(q=>abs(e.x-q)<.018)).length;
 const count=treads.length;
 return {visitors:tideStats.visitors.length,visitorGap,lightedExits:tideStats.landings.length,samples,worst,missed,gateMiss,walkChecks,blocked,obstacles:blocking.length,stairs:entries.length,platforms:platforms.length,count,stairMax,
 minFreeboard:minimum,posts,lamps,boulders,seats,fail,pass:tideStats.visitors.length>=12&&visitorGap>.58&&tideStats.landings.length===7&&fail.length===0&&gateMiss===0&&blocked===0&&blocking.length>0&&entries.length===7&&count===371&&minimum>1&&stairMax<.183}
}

function upperCityAudit(){
 const a=upperCityData;
 let minGap=1e6,collisions=[],low=1e6;
 const top=a.plots.map((m,i)=>{
 for(let q of a.plots.slice(i+1)){
 const dx=abs(m.x-q.x)-(m.w+q.w)*.5,dz=max((q.z-q.d)-m.z,(m.z-m.d)-q.z);
 const gap=max(dx,dz);minGap=min(minGap,gap);
 if(gap<.41)collisions.push([m.kind,q.kind,gap])
 }
 low=min(low,m.minGround-m.low);
 return [m.x,m.w,m.z,m.d,m.h,m.kind]
 });
 return {top,minGap,collisions,foundationMin:low,panes:a.panes,lit:a.lit,rooftopUnits:a.plant,shops:a.courts,
 pass:collisions.length===0&&a.panes>280&&a.lit/a.panes<.49&&low>1}
}

// Survey the two-way escalators, the separate upper stair and the deck joint.
// Coordinates below are decoded from the rendered instance matrices. For the
// moving treads sample sub-cycle positions using the same signed pitch as GLSL.
function lookoutAudit(){
 const a=lookout;
 scene.updateMatrixWorld(true);
 const box=(g,k)=>g.children.find(o=>o.isInstancedMesh&&o.geometry.type==='BoxGeometry'&&o.userData.kind===k);
 const frame=box(a.frame,12),pillar=a.frame.children.find(o=>o.geometry.type==='CylinderGeometry'&&o.userData.kind===9),moving=box(a.drive,44),mt=new T.Matrix4();
 const shape=(pool,id)=>{
 pool.getMatrixAt(id,mt);mt.premultiply(pool.matrixWorld);
 const p=V().applyMatrix4(mt),top=V(0,.5,0).applyMatrix4(mt),base=V(0,-.5,0).applyMatrix4(mt);
 return {x:p.x,y:top.y,z:p.z,low:base.y,w:abs(mt.elements[0]),d:abs(mt.elements[10])}
 };
 let memberCount=0,postMin=Infinity,postMax=0,seatGap=0,turnHead=99;
 const problems=[];
 for(let m of a.posts){
 const q=shape(pillar,m.idx),ground=shoreHeight(q.x,q.z,true);
 postMin=min(postMin,ground-q.low);postMax=max(postMax,abs(q.y-m.head));memberCount++
 }
 let rise=0,missing=0,headChecks=0,obstructions=0,sampleCount=0,stepGap=0,offAxis=0,cycles=0,trajectory=0;
 // Sort by near x. Keep an oriented box transform for checking the real
 // thickness of sloping plates; using one AABB per staircase is too coarse.
 const items=[];
 const solids=[a.frame,a.detail,a.garden,a.path,scene.getObjectByName('千厮门 · 主塔与钢桁梁'),
 scene.getObjectByName('东侧街口与码头'),scene.getObjectByName('东侧埠街 · 临江吊廊'),scene.getObjectByName('入口窄楼与转角挑廊')].filter(Boolean);
 for(const group of solids){
 for(const obj of group.children){
 if(!obj.isInstancedMesh||[5,16,28,1].includes(obj.userData.kind))continue;
 if(!obj.geometry.boundingBox)obj.geometry.computeBoundingBox();
 for(let j=0;j<obj.count;j++){
 obj.getMatrixAt(j,mt);mt.premultiply(obj.matrixWorld);
 const bounds=obj.geometry.boundingBox.clone().applyMatrix4(mt);
 if(bounds.max.x<187.9||bounds.min.x>210.68||bounds.min.z>.1||bounds.max.z< -15.2||bounds.max.y<7.9||bounds.min.y>66.8)continue;
 const inverse=mt.clone().invert();
 items.push({obj,id:j,bounds,inverse,name:group.name});
 }
 }
 }
 const headroom=(x,y,z,label)=>{
 // The segment starts above the next riser; a handrail does not count as
 // head clearance if its oriented box enters the central pedestrian band.
 headChecks++;
 const origin=V(x,y+.252,z),dir=V(0,1,0);
 for(let q of items){
 const {min:l,max:u}=q.bounds;
 if(x<l.x||x>u.x||z<l.z||z>u.z||u.y<origin.y||l.y>y+2.24)continue;
 const ray=new T.Ray(origin.clone(),dir.clone()).applyMatrix4(q.inverse);
 const hit=ray.intersectBox(q.obj.geometry.boundingBox,V());
 if(!hit)continue;
 hit.applyMatrix4(q.inverse.clone().invert());
 const H=hit.y-y;
 if(H<.242||H>2.241)continue;
 turnHead=min(turnHead,H);
 if(H<2.084){
 obstructions++;
 if(problems.length<30)problems.push([label,+x.toFixed(3),+y.toFixed(3),+z.toFixed(3),q.name,q.obj.userData.kind,q.id,+H.toFixed(3)])
 }
 }
 };
 let deckPts=[];
 for(let block of a.platforms){
 const p=shape(frame,block.idx);
 deckPts.push(p);seatGap=max(seatGap,abs(block.y-p.y),abs(p.w-(block.xb-block.xa)),abs(p.d-(block.zb-block.za)))
 }
 const checkDeck=(x,y,z,name)=>{
 sampleCount++;
 if(!deckPts.some(p=>abs(y-p.y)<.003&&abs(x-p.x)<=.5*p.w+.001&&abs(z-p.z)<=.5*p.d+.001)){
 missing++;if(problems.length<14)problems.push([name,'miss',x,y,z])
 }
 headroom(x,y,z,name)
 };
 for(let k=0;k<9;k++){
 const X=k%2===0?a.west-.951:a.east+.942;
 for(let j=0;j<=31;j++){
 const z=mix(-12.41,-5.821,j/31);
 for(let q of [-.251,0,.251])checkDeck(X+q,a.landingY[k],z,'turn'+k)
 }
 }
 let clearance=Infinity;
 for(let k=0;k<a.entry.length;k++){
 const t=a.entry[k],p=shape(frame,t.idx);
 const terrain=shoreHeight(p.x,p.z,true);
 clearance=min(clearance,p.y-terrain);
 rise=max(rise,(a.base-8.2)/(a.entry.length+1));seatGap=max(seatGap,abs(p.y-t.y));
 headroom(p.x,p.y,p.z,'entry')
 }
 for(let row of a.roofStairs){
 const p=shape(frame,row.id);
 rise=max(rise,(a.landingY[row.i+1]-a.landingY[row.i])/35);seatGap=max(seatGap,abs(row.y-p.y));
 for(let s of [-.41,0,.41])headroom(p.x,p.y,p.z+s,'roof'+row.i)
 }
 const attr=moving.geometry.attributes.params;
 for(let route of a.routes){
 let prior;
 for(let id of route.ids){
 const p=shape(moving,id),dx=attr.getX(id),dy=attr.getY(id);
 if(prior)stepGap=max(stepGap,hypot(p.x-prior.x,p.z-prior.z)-p.w);
 offAxis=max(offAxis,abs(abs(dx)-route.run),abs(abs(dy)-route.dy),abs(p.z-route.z));
 for(let t of [-.499,-.25,0,.25,.499]){
 const x=p.x+dx*t,y=p.y+dy*t;
 const height=route.near[1]+(x-route.near[0])*route.dir*a.lift/(a.east-a.west);
 trajectory=max(trajectory,abs(y-height));
 if(t===0)for(let side of [-.265,0,.265])headroom(x,y,route.z+side,'flight'+route.floor);
 cycles++
 }
 prior=p
 }
 }
 for(let j=0;j<=124;j++){
 const x=mix(a.west-.951,BX+11.88,j/124);
 // Follow the path around the top stair return to the bridge opening,
 // which is offset to miss the first stay socket at z = -7.2.
 const center=-10.097;
 for(let dz of [-.381,0,.381])checkDeck(x,a.bridge,center+dz,'bridge')
 }
 // Independently follow the very last join, including the existing bridge
 // deck and the first graded panel of the hillside return.
 const bridge=scene.getObjectByName('千厮门 · 主塔与钢桁梁');
 const first=box(a.path,12),entrySlab=shape(first,a.branch.idx);
 const bridgeMesh=box(bridge,8),rim=shape(bridgeMesh,0);
 const edgeDeck=deckPts.find(t=>t.x<a.minX&&abs(t.y-a.bridge)<.002);
 const deckGap=max(0,edgeDeck.x-edgeDeck.w*.5-(rim.x+rim.w*.5));
 const branchGap=abs(a.base-entrySlab.y);
 const bridgeGap=abs(a.bridge-rim.y);
 let bridgeChecks=0;
 for(let x=BX+10.573;x<=BX+11.91;x+=.097)for(let z=-11.407;z< -8.793;z+=.091){
 bridgeChecks++;headroom(x,a.bridge,z,'bridgeEnd');
 }
 let anchorClearance=Infinity,anchorParts=0;
 const openingZ=edgeDeck.z+edgeDeck.d*.5;
 for(let o of items){
 const l=o.bounds.min,u=o.bounds.max;
 if(o.name!==bridge.name||o.obj.userData.kind!==9||l.x<BX+10.134||u.x>BX+11.54||u.x-l.x<.805||l.z< -8.45||u.z> -6.026||u.y<62.986||l.y>63.598)continue;
 anchorClearance=min(anchorClearance,l.z-openingZ);anchorParts++
 }
 const cab=a.car,q=new T.Box3().setFromObject(cab.group);
 const lift={passes:0,plateMiss:0,levelStops:[],peakSpeed:0,clearance:Infinity,lower:0,upper:0};
 let prev=null;
 for(let i=0;i<=620;i++){
 let y=cab.yAt(i/10);
 if(i===0)lift.lower=y;
 if(i===310)lift.upper=y;
 if(prev!==null)lift.peakSpeed=max(lift.peakSpeed,10*abs(y-prev));prev=y;lift.passes++;
 }
 for(let [k,y] of a.landingY.entries()){
 if(k===0)continue;
 let gap=Infinity;
 for(let t of deckPts){
 if(abs(t.y-y)>.001)continue;
 const dx=abs(t.x-cab.x)-.5*t.w-.5*(q.max.x-q.min.x);
 const dz=abs(t.z-cab.z)-.5*t.d-.5*(q.max.z-q.min.z);
 gap=min(gap,max(dx,dz));
 }
 lift.clearance=min(lift.clearance,gap);lift.levelStops.push(gap);if(gap<.025)lift.plateMiss++
 }
 lift.pass=!lift.plateMiss&&abs(lift.upper-a.bridge)<.0002&&abs(lift.lower-a.base)<.0002&&lift.peakSpeed<2.11;
 const peopleSup={n:0,miss:0},horizontal=a.frame.children.filter(t=>!t.isInstancedMesh&&t.userData.kind===12);
 const ray=new T.Raycaster();
 for(const [x,y,z] of a.people){
 peopleSup.n++;
 if(deckPts.some(q=>abs(q.y-y)<.002&&abs(x-q.x)<=q.w*.5&&abs(z-q.z)<=q.d*.5))continue;
 ray.set(V(x,y+.107,z),V(0,-1,0));ray.far=.113;
 if(!ray.intersectObjects(horizontal,false).length)peopleSup.miss++
 }
 // Trace the new moving camera at ten samples per second. For the
 // escalator reconstruct the nearest moving cleat from its instance pitch
 // and timestamp. Verify the full stem and shoulders around each corner.
 const walk={samples:0,time:galleryWalk.duration,maxGradeError:0,miss:0,frameGap:0,sideGap:Infinity,plantGap:Infinity,maxTurn:0,blocked:0,firstMiss:[],kinds:{}};
 const rimBoxes=a.entry.map(k=>shape(frame,k.idx)).concat(a.roofStairs.map(t=>shape(frame,t.id)));
 let from=null,normal0=null;
 const wallBegin=obstructions;
 const checkN=ceil(galleryWalk.duration*10);
 for(let j=0;j<=checkN;j++){
 const t=galleryWalk.duration*j/checkN;
 const {point:[x,y,z],part:section}=galleryWalk.sample(t),pose=galleryWalk.pose(t);
 walk.kinds[section.kind]=(walk.kinds[section.kind]||0)+1;
 const eye=V(...pose.slice(0,3)),normal=V(...pose.slice(3,6)).sub(eye).normalize();
 if(from){
 walk.frameGap=max(walk.frameGap,eye.distanceTo(from));
 walk.maxTurn=max(walk.maxTurn,normal.angleTo(normal0)*180/PI)
 }
 from=eye;normal0=normal;
 let diff=Infinity;
 for(let q of [...deckPts,...rimBoxes]){
 if(abs(x-q.x)<q.w*.5+.001&&abs(z-q.z)<q.d*.5+.001)diff=min(diff,abs(y-q.y))
 }
 if(z>=-.017&&abs(x-a.entry[0].x)<4.8)diff=min(diff,abs(y-shoreHeight(x,z,true)));
 if(section.kind==='ride'){
 const lane=a.routes.find(u=>u.uphill&&abs(u.z-z)<.01&&u.near[1]<=y+.004&&u.far[1]>=y-.004);
 if(lane){
 const phase=(t*.427/lane.run)%1-.5;
 let k=min(lane.ids.length-1,max(0,round((x-lane.near[0])*lane.dir/lane.run-.5-phase)));
 const q=shape(moving,lane.ids[k]);
 const dx=x-q.x-phase*lane.dir*lane.run;
 if(abs(dx)<=q.w*.5+.002)diff=min(diff,abs(y-q.y-phase*lane.dy));
 // At both ends a short fixed comb bridges the last moving tread.
 for(const v of [lane.near,lane.far])if(abs(v[0]-x)<.16)diff=min(diff,abs(y-v[1]))
 }
 }
 walk.samples++;
 if(diff>.194){walk.miss++;if(walk.firstMiss.length<4)walk.firstMiss.push([t,x,y,z,diff])}
 else walk.maxGradeError=max(walk.maxGradeError,diff);
 const d=V(normal.z,0,-normal.x).normalize();
 for(let s of [-.207,0,.207])headroom(x+d.x*s,y,z+d.z*s,'walk');
 for(let p of a.people)if(abs(y-p[1])<1.82)walk.sideGap=min(walk.sideGap,hypot(x-p[0],z-p[2]));
 for(let [u,height,v,w,D] of a.plants)if(abs(y-height)<1.5)walk.plantGap=min(walk.plantGap,hypot(max(0,abs(x-u)-w*.5),max(0,abs(z-v)-D*.5)))
 }
 walk.blocked=obstructions-wallBegin;
 walk.pass=walk.miss===0&&walk.blocked===0&&walk.frameGap<.174&&walk.maxTurn<15.5&&walk.sideGap>.531&&walk.plantGap>.32;
 return {walk,bridgeChecks,anchorClearance,anchorParts,peopleSup,lift,levels:a.landingY,escalators:a.routes.length,posts:memberCount,postMin,postMax,seated:seatGap,
  profiles:items.length,headChecks,obstructions,turnHead:turnHead===99?'>2.24':turnHead,problems,sampleCount,missing,
  horizontalGap:stepGap,roofSteps:a.roofStairs.length,entrySteps:a.entry.length,maxStaticRise:rise,
  movingTreads:moving.count,cycles,offAxis,trajectory,entryGround:clearance,deckGap,branchGap,bridgeGap,plants:a.plants.length,people:a.people.length,
  pass:walk.pass&&lift.pass&&peopleSup.miss===0&&anchorParts>0&&anchorClearance>.114&&a.routes.length===12&&memberCount===12&&postMin>.68&&postMax<.00005&&seatGap<.0002&&obstructions===0&&!missing&&stepGap<.0002&&cycles===2280&&offAxis<.0002&&trajectory<.0002&&clearance>0&&max(deckGap,branchGap,bridgeGap)<.01}
}


// Check every new visitor and table against the wet stone surface itself,
// including the seven lobes and both end returns, with the rendered matrices.
function terraceAudit(){
 const data=terraceData,group=data.plates;
 group.updateWorldMatrix(true,true);
 const walk=group.children.find(o=>o.userData.kind===48&&!o.isInstancedMesh);
 const ray=new T.Raycaster(),down=V(0,-1,0),misses=[];
 let seats=0,gap=0,railDistance=Infinity,clear=Infinity;
 const check=(x,y,z,id)=>{
 const origin=V(x,y+.127,z);
 ray.set(origin,down);ray.far=.161;
 const p=ray.intersectObject(walk,false);
 seats++;
 if(p.length===0){if(misses.length<5)misses.push([id,x,y,z]);return}
 gap=max(gap,abs(p[0].point.y-y))
 };
 for(let [x,y,z,angle] of data.visitors){
 check(x,y,z,'observer');
 for(let s of [-1,1])check(x+s*.112*cos(angle),y,z-s*.112*sin(angle),'foot');
 for(let [a,c,r,t] of data.slices){
 const d=(x-a)/(c-a);
 if(d<0||d>1)continue;
 railDistance=min(railDistance,mix(r,t,d)-z-.102)
 }
 for(let [u,Y,v] of data.tables)clear=min(clear,hypot(u-x,v-z)-.545)
 }
 for(let [x,y,z] of data.tables)check(x,y,z,'counter-post');
 for(let [x,y,z,w,d] of data.counter)for(let s of [-.477,.477])for(let v of [-.467,.467])check(x+s*w,y,z+v*d,'counter-foot');
 for(let [a,c,r,t] of data.slices){
 for(let q of [.021,.501,.979]){
 let x=mix(a,c,q);
 check(x,2.74,mix(r,t,q)-.094,'outer-edge');
 check(x,2.74,28.702,'passage');
 }
 }
 const full=walk.geometry.getAttribute('position');
 let at=-Infinity;
 for(let i=0;i<full.count;i++)at=max(at,full.getZ(i));
 return {apronSpans:data.slices.length,beamCount:data.piers.length,tables:data.tables.length,hostDesks:data.counter.length,lamps:data.glow.length,
 lanterns:data.lanterns,visitors:data.visitors.length,seats,misses,gap,railDistance,clear,front:at,
 pass:misses.length===0&&gap<.0001&&data.visitors.length>16&&railDistance>.314&&clear>.258&&data.glow.length===17}
}


// Validate the new gathering spaces independently of the entrance stair
// and the two existing promenade surveys. No invisible planes under the visitors.
function gatePlazaAudit(){
 const mesh=scene.getObjectByName('江滩与护堤');
 mesh.updateWorldMatrix(true,true);
 const surfaces=mesh.children.filter(s=>s.isMesh&&!s.isInstancedMesh&&s.userData.kind===12);
 const ray=new T.Raycaster(),down=V(0,-1,0),watched=forecourtData.people;
 let missing=0,samples=0,nearest=99,rise=0,edge=99,throat=99;
 for(let p of watched){
 const [x,y,z]=p;
 for(let j of [-1,0,1]){
 let q=V(x+.111*j,y+.125,z-.106*j);ray.set(q,down);ray.far=.178;
 const a=ray.intersectObjects(surfaces,false)[0];
 samples++;
 if(!a){missing++;continue}
 rise=max(rise,abs(y-a.point.y));
 }
 for(let other of pedestrians){
 const [u,v,r]=other;
 if(x===u&&z===r&&v===y||abs(v-y)>1.5)continue;
 nearest=min(nearest,hypot(x-u,z-r))
 }
 edge=min(edge,4.2-z);
 throat=min(throat,abs(x+22.7))
 }
 const east=trafficProbe.paths.find(p=>!p.bridge&&p.lane===1&&p.side>0);
 const coaches=east.profiles.map((p,i)=>{const d=east.position(i,10);const x=((d%east.span+east.span)%east.span)-east.span*.5;return p.bus?{x,i,colour:p.coat.toString(16)}:null}).filter(p=>p&&abs(p.x)<110);
 return {people:watched.length,samples,missing,nearest,rise,edge,throat,coaches,cabin:{windows:trafficProbe.coachWindows,seats:trafficProbe.seatCount,riders:trafficProbe.riders,reference:trafficProbe.cabinRows},
 pass:watched.length>=13&&missing===0&&rise<.001&&nearest>.694&&edge>.486&&throat>1.4&&coaches.length>0}
}

// Local verification of the gate viewing deck and of the three upper tree
// pits. Crop-independent rays test actual slab geometry below the new parts.
function balconyAudit(){
 const posts=balconyRecord.people,pits=balconyRecord.planters;
 const ray=new T.Raycaster(),dir=V(0,-1,0);
 scene.updateMatrixWorld(true);
 const meshes=name=>scene.getObjectByName(name).children.filter(o=>o.isInstancedMesh&&o.userData.kind===12);
 const a=meshes('城垣与山门'),b=[...meshes('崖顶支路及上街平台'),...meshes('上街白楼 · 黄葛与青石树池')];
 let count=0,miss=0,worst=0,walkGap=Infinity;
 function check(x,y,z,m){
 ray.set(V(x,y+.067,z),dir);ray.far=.169;
 const q=ray.intersectObjects(m,false)[0];count++;
 if(!q)miss++;else worst=max(worst,abs(y-q.point.y))
 }
 for(let [x,y,z] of posts)for(let d of [-.11,0,.11])check(x+d,y,z,a);
 for(let [x,y,z,w] of pits){
 for(let u of [-.471,0,.471])for(let v of [-.48,.48])check(x+w*u,y,z+v,b);
 for(let i=0;i<=360;i++){
 const p=stairWalk.pose(stairWalk.duration*i/360);
 if(p[1]<y-.51)continue;
 walkGap=min(walkGap,hypot(max(0,abs(p[0]-x)-w*.5-.052),max(0,abs(p[2]-z)-.572)))
 }
 }
 return {posts:posts.length,pits:pits.length,count,miss,worst,walkGap,pass:posts.length>=4&&pits.length===3&&miss===0&&worst<.006&&walkGap>.471}
}
