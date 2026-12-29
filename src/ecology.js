// Branch geometry is solid. Every leaf card contains a painted branching spray with transparent gaps.
function atlas(){
 U.leafAtlas={value:textureCanvas(2048,512,(ctx,w,h)=>{
 for(let it=0;it<4;it++){
 ctx.save();ctx.translate(512*it,0);ctx.beginPath();ctx.rect(2,2,508,508);ctx.clip();
 ctx.translate(256,448);ctx.scale(.796,.937);ctx.translate(-256,-431);
 function twig(x,y,a,l,j){
 let u=x+l*cos(a),v=y+l*sin(a);
 ctx.strokeStyle='rgb(63 52 37)';ctx.lineWidth=1.1+j*1.07;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo((x+u)*.5+random(-6,6),(v+y)*.5,u,v);ctx.stroke();
 if(j>0)for(let s of [-1,0,1])twig(u,v,a+s*random(.48,1.06),l*random(.52,.77),j-1);
 if(j<3)for(let i=0;i<(j?8:16);i++){
 let b=random(-PI,PI),r=random(3,43),t=random(.34,1);
 ctx.save();ctx.translate(u+cos(b)*r,v+sin(b)*r*.71);ctx.rotate(b*.7+.24);
 ctx.fillStyle='rgb('+floor(218*t)+' '+floor(248*t)+' '+floor(183*t)+')';
 ctx.beginPath();ctx.ellipse(0,0,random(7,17),random(2,6),0,0,tau);ctx.fill();ctx.restore()
 }
 }
 for(let j=0;j<5;j++)twig(256,431,-PI*.5+(j-2)*.44,random(89,137),4);
 ctx.restore()
 }
 })};
}
const sprayGeometry=(()=>{
 let g=new T.BufferGeometry(),ps=[],tx=[],index=[];
 for(let side of [-1,1])for(let t=0;t<=1.001;t+=.125){
 ps.push(side*.5*(1.-.19*t+.139*sin(12*t+2*side)),t-.5,.151*sin(t*3.14159)+side*.089*cos(t*8.2));tx.push(side>0?1:0,t);
 }
 for(let i=0;i<8;i++)index.push(i,i+9,i+10,i,i+10,i+1);
 g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('uv',new T.Float32BufferAttribute(tx,2));
 g.setIndex(index);g.computeVertexNormals();return g
})();
function tree(batch,x,y,z,h,rich=false){
 let trunk=[x,y-.85,z],crown=[x+random(-.08,.08)*h,y+h*.49,z+random(-.07,.07)*h];
 const bark=rgb(0x412e23);batch.rod(trunk,crown,h*.044,bark,2,h*.044,pole);
 let leaf=pick(0x567043,0x477850,0x4e7043,0x657240,0x43674d);
 for(let j=0;j<(rich?11:5);j++){
 let a=j*2.39996+random(-.21,.21),r=h*random(.12,.38),v=h*random(.58,.92);
 let joint=mid(trunk,crown,random(.56,1)),elbow=[x+cos(a)*r*.71,y+v*.76,z+sin(a)*r*.71],tip=[x+cos(a)*r,y+v,z+sin(a)*r];
 batch.rod(joint,elbow,h*.022,bark,2,h*.022,pole);
 batch.rod(elbow,tip,h*.014,bark,2,h*.014,pole);
 for(let l=0;l<(rich?6:4);l++){
 let b=a+l*2.4,t=offset(tip,h*.08*cos(b),h*random(-.061,.06),h*.096*sin(b));
 let w=h*random(rich?.225:.33,rich?.47:.6);
 batch.put(rich?sprayGeometry:sheet,...t,w,w*random(.68,1.2),w,rgb(leaf,random(.53,1.92)),5,euler(-random(.08,1.14),b,random(-.8,.8)),floor(random(0,4)));
 if(rich){
 let q=offset(t,h*.086*cos(b),h*.056,h*.076*sin(b));
 batch.rod(tip,q,h*.008,bark,2,h*.008,pole);
 batch.put(sprayGeometry,...q,w*.79,w*.65,w*.84,rgb(leaf,1.23+.68*sin(q[0]+q[2])),5,euler(-.39,b-1.31,.46*sin(q[0])),l%4)
 }
 }
 }
 return {trunk,crown}
}
// Weld shading normals in each contiguous stone without welding the actual
// vertices at a material or UV seam. Keep steep breaks in the strata visible.
function softenJoints(geo,factor){
 const p=geo.attributes.position,n=geo.attributes.normal,sums=new Map(),ids=[];
 for(let i=0;i<p.count;i++){
 const tag=p.getX(i)+'/'+p.getY(i)+'/'+p.getZ(i);
 if(!sums.has(tag))sums.set(tag,V());
 ids.push(sums.get(tag).add(V().fromBufferAttribute(n,i)))
 }
 for(let s of sums.values())s.normalize();
 for(let i=0;i<p.count;i++){
 const a=V().fromBufferAttribute(n,i),sum=ids[i];
 a.lerp(sum,factor*(.39+.61*smooth(.018,.576,a.dot(sum)))).normalize();
 n.setXYZ(i,a.x,a.y,a.z)
 }
}
function crag(b,x,y,z,w,h,d,tone){
 let N=13,slant=random(-.35,.27),pts=[];
 for(let i=0;i<N;i++){
 let a=i*tau/N,r=random(.68,1.19),u=w*r*cos(a),v=d*r*sin(a);
 pts.push([[x+.84*u,y-h*.53,z+.78*v],[x+u,y+h*random(-.38,-.17),z+v],[x+u+.14*h,y+h*random(.14,.37),z+v*.96],[x+u*.8+.2*h,y+h*.49+slant*u,z+v*.8]])
 }
 for(let i=0;i<N;i++){
 let a=pts[i],v=pts[(i+1)%N];for(let j=0;j<3;j++)b.ribbon(a[j],v[j],v[j+1],a[j+1],tone,6);
 b.ribbon(a[3],v[3],[x,y+h*.51,z],[x,y+h*.51,z],tone,6)
 }
}
const impactAudit={contacts:0,airborne:0,farthest:0,streams:[]};
function waterfall(){
 let b=new Batch('滴翠崖 · 层理、跌水、飞沫');
 b.g.position.x=-79;
 for(let i=0;i<13;i++){
 let y=8.45+i*2.34,z=-2-i*1.83;
 for(let j=-2;j<=2;j++){
 let c=pick(0x676252,0x544d44,0x6c6559,0x3f4938);
 crag(b,-20+j*4.76+random(-.86,.86),y+random(-1.62,1.28),z-6.7+abs(j)*1.25,random(3.19,5.01),random(3.33,6.21),random(4.41,7.43),rgb(c));
 }
 }
 for(let s of [-1,1])for(let i=0;i<7;i++){
 let h=i*4.16;
 tree(b,-20+s*random(7.4,10.5),8+h,-3-h*.78,random(2.4,5.2),true)
 }
 // Three parabolic sheets break onto successive ledges.
 const drops=[[37.2,-23.7,31.6,-16.75],[32.05,-16.9,15.3,-6.85],[15.5,-7.06,8.8,.04]];
 function ledge(localX,level){
 let x=localX+20;
 return (.62*sin(1.4*x)+.38*sin(x*3.11)+.53*cos(.533*x+level))*(level===2?1.021:1.12)
 }
 for(let i=0;i<16;i++){
 let x=random(-24.6,-15.6);
 crag(b,x,36.01,-25.1+random(-.38,.9),random(.8,2.03),random(1.81,3.34),random(.99,1.87),rgb(0x514d47))
 }
 // Vary launch point, arc, width and height per stream. Air entrainment increases toward the lip.
 const paths=[],jets=[],strikes=[],upperHits=[];
 for(let [tier,[top,z,base,Z]] of [...drops,[31.93,-16.72,23.08,-9.32],[23.59,-9.74,15.42,-6.43]].entries()){
 let feeds=tier===1?[[-4.27,1.46,-.21],[-3.61,1.13,-.16],[-2.12,.73,.65],[-1.56,1.09,1.19]]:
 tier===3?[[.92,1.34,.71],[2.12,1.63,1.48],[3.61,1.36,.91]]:
 tier===4?[[1.14,.78,-1.64],[2.21,1.11,-.95],[3.62,1.62,.84],[4.36,.51,.56]]:
 tier===0?[[-3.59,1.53,-.16],[-2.64,1.73,-1.18],[-1.06,2.56,-.36],[.94,1.85,.11],[2.24,1.68,.55],[3.12,1.17,.78]]:
 [[-4.39,1.31,-.81],[-2.62,1.93,-.62],[-.79,1.32,-.92],[.2,1.26,.41],[1.49,2.16,-.11],[3.31,1.73,.83]];
 for(let [dx,w,lateral] of feeds){
 let X=-20+dx,phase=random(0,12),back=random(-.67,.62);
 function P(u,v){
 let departure=X+(u-.5)*w;
 let end=departure+lateral+(u-.5)*w*.28;
 let split=tier===1?sin(PI*v)*Math.sign(dx)*(.52+.23*sin(6*u))+(dx< -3?.92:-.08)*sin(v*PI*1.53)*v:0;
 let jitter=.22*sin(13*u+phase)+.26*cos(18*u+dx)+.38*cos(u*3+phase);
 let a=top+(tier===0?-.26:ledge(departure,tier===3?0:tier===4?3:tier-1))-.26;
 let lift=tier===2?7.84+.12*cos(phase+u*4.57):base+ledge(end,tier===4?1:tier)-.68;
 let r=mix(departure,end,v)+split+.14*sin(v*7+u*4+phase);
 let fall=mix(a,lift,v*(.16+.84*v))+.19*jitter;
 let forward=mix(z-.8,Z+.08,v)+jitter+.62*sin(v*PI)*back+.25*sin(7*v+4*u+phase)+(tier===1?1.33:tier===3?1.4:tier===4?1.85:0)*pow(sin(PI*v),1.54);
 if(tier===2){
 let stop=-20+dx+.65*lateral+(u-.5)*w*1.036;
 const impactZ=.61+.93*sin(phase*.77+dx*.84)+.53*cos(2.18*dx)+.26*sin(8.1*u+phase);
 r=mix(r,stop,smooth(.57,1.0,v)*.8);
 forward=mix(forward,impactZ+.28,smooth(.24,1.093,v));
 }
 return [r,fall,forward]
 }
 paths.push(P);
 if(tier!==2){
 // Catch the upstream ends in a broken shelf, with stones extending behind the next curtain.
 const saveSeed=rng;
 for(let k=0;k<4;k++){
 let u=(k+.5)/4,[cx,cy,cz]=P(u,.98);
 let ht=1.54+.72*abs(sin(k*7.11+dx));
 crag(b,cx,cy-.25,cz-.48,max(.47,w*.392),ht,1.21+.24*sin(dx*1.41+k),rgb(0x424b4a));
 crag(b,cx+.063,cy-1.46,cz-1.79,max(.86,w*.49),3.29,2.41,rgb(0x37403c));
 upperHits.push(P(u,.934))
 }
 rng=saveSeed
 }
 if(tier===2){
 // Find contact on the tessellated sheet. Use that same locus for foam and rebound particles.
 const hits=[];
 for(let col=0;col<=18;col++){
 let u=col/18,hit=null,prev=P(u,0);
 for(let j=1;j<=24;j++){
 let pt=P(u,j/24);
 if(prev[1]>=8.54&&pt[1]<8.54){hit=mid(prev,pt,(prev[1]-8.54)/(prev[1]-pt[1]));break}
 prev=pt
 }
 if(hit===null){impactAudit.airborne++;continue}
 let rad=hypot((hit[0]+20)/7.04,(hit[2]-.51)/2.83);
 impactAudit.contacts++;impactAudit.farthest=max(impactAudit.farthest,rad);
 if(rad>1)impactAudit.airborne++;
 hits.push(hit);jets.push(hit);
 }
 const centre=hits[floor(hits.length/2)];
 if(centre){impactAudit.streams.push([centre[0]-79,8.54,centre[2]]);strikes.push(V(centre[0]+20,centre[2]-.32,w))}
 }
 for(let i=0;i<18;i++)for(let l=0;l<24;l++){
 let u=i/18,v=l/24,U=(i+1)/18,V=(l+1)/24;
 b.ribbon(P(u,v),P(U,v),P(U,V),P(u,V),[.146,.32,.47],7,tier,phase,[u,1-v,U,1-v,U,1-V,u,1-V])
 }
 }
 }
 let prevSeed=rng;
 for(let i=0;i<6;i++){
 let x=-19.9+i*.97,level=23.08+ledge(x,3);
 crag(b,x,level-1.26,-11.36,1.68,2.61,2.43,rgb(0x42504a));
 crag(b,x,level-3.12,-13.88,1.97,3.35,3.22,rgb(0x48453a));
 }
 rng=prevSeed;
 for(let j=0;j<4;j++){
 let h=8.46+j*3.49;
 crag(b,-20.18+sin(j*.87),h+9.51,-9.3-j*1.89,1.16+j*.068,4.94,2.54,rgb(0x494e43));
 }
 for(let j=0;j<3;j++){
 let y=drops[j][2],z=drops[j][3];
 for(let k=-5;k<=5;k++){
 let yy=y+ledge(k-20,j)+(j===2?.34*sin(k*1.81):0);
 crag(b,k-20,yy-1.1,z-1.78,1.31,2.3,2.01+.41*sin(k*4.1),rgb(0x4b5152))
 }
 for(let s of [-1,1]){
 for(let i=0;i<11;i++)crag(b,-20+s*random(3.8,6.2),y+random(-.79,.33),z+random(-2,.6),random(.42,1.3),random(.59,2.47),random(.63,1.3),rgb(0x45443a))
 }
 }
 let storedRng=rng;
 for(let i=0;i<12;i++){
 let side=i%2===0?-1:1,h=side<0?9.16:10.52;
 let x=side<0?-23.77:-17.18,z=side<0?-.91:-2.26;
 crag(b,x+random(-.75,.71),h-random(.3,1.61),z+random(-.61,.45),random(.62,1.33),random(1.52,2.53),random(.75,1.32),rgb(0x435352))
 }
 rng=storedRng;
 for(let i=0;i<8;i++)crag(b,-20.6+random(-.66,.48),21+i*1.24,-11.7-i*.55,random(.75,1.59),random(2.65,4.41),random(1.74,2.47),rgb(0x4b4a3f));
 for(let i=0;i<11;i++){
 let x=-20+pick(-1,1)*random(5.13,7.72),h=random(10,33);
 let z=-2.52-(h-9)*.64;
 b.rod([x,h-.62,z],[x,h-2.15,z-6],.24,rgb(0x302219),2,.24,pole);
 tree(b,x,h,z,random(1.42,3.4),true);
 }
 for(let i=0;i<27;i++){
 let X=-20+pick(-1,1)*random(5.8,8.65),Y=random(12,32),Z=-3.96-(Y-9)*.66;
 b.rod([X,Y,Z-8.3],[X,Y,Z-.8],.127,rgb(0x3a3223),2);
 b.rod([X,Y,Z-.8],[X,Y-2.57,Z+1.92],.08,jade,2);
 for(let j=0;j<6;j++)b.put(sprayGeometry,X+.17*cos(j),Y-j*.47,Z+.51+j*.28,.81,1.54,.83,rgb(0x4a693d),5,euler(.21,sin(X+j),.27*cos(j)),j%4)
 }
 b.finish();
 let droplets=[],speeds=[];
 for(let i=0;i<8300;i++){
 let arc=pick(...paths),u=random(.03,.97),step=random();
 let x=arc(u,0),y=arc(u,.5),z=arc(u,1);
 droplets.push(...x);speeds.push(...y,...z,step,random(-.76,.76),random(.42,1.26))
 }
 let dgeo=new T.BufferGeometry(),spd=new T.InterleavedBuffer(new Float32Array(speeds),9);
 dgeo.setAttribute('position',new T.Float32BufferAttribute(droplets,3));
 for(let [name,o] of [['middle',0],['endPoint',3],['variation',6]])dgeo.setAttribute(name,new T.InterleavedBufferAttribute(spd,3,o));
 let stream=new T.Points(dgeo,new T.ShaderMaterial({uniforms:U,blending:T.AdditiveBlending,transparent:true,depthWrite:false,
 vertexShader:chunks+`
 attribute vec3 middle,endPoint,variation;
 varying float strength;
 void main(){
 float h=max(1.,position.y-endPoint.y);
 float t=fract(variation.x+clockTime*sqrt(4.905/h)*(.88+.12*variation.z));
 vec3 p=mix(position,endPoint,t)+4.*t*(1.-t)*(middle-.5*(position+endPoint));
 p.x+=sin(t*5.4+variation.x*7.)*variation.y*t;
 p.z+=t*(.63+variation.z*1.34);
 vec4 v=modelViewMatrix*vec4(p,1.);
 strength=(.04+.211*t)*variation.z*sin(3.14159*t)*exp(-sq(v.z*mist));
 gl_Position=projectionMatrix*v;
 gl_PointSize=clamp(.039*projectionMatrix[1][1]/(-v.z*pixelSize),.8,9.);
 }`,fragmentShader:`varying float strength;void main(){
 float a=1.-smoothstep(.02,.5,length(gl_PointCoord-.5));
 gl_FragColor=vec4(.32,.65,.84,a*strength);}`
 }));stream.position.x=-79;stream.renderOrder=4;scene.add(stream);
 impactAudit.pass=impactAudit.airborne===0&&impactAudit.contacts===114;
 const pool=new T.Mesh(new T.CircleGeometry(1,88),new T.ShaderMaterial({uniforms:{...U,strikes:{value:strikes}},
 vertexShader:'varying vec3 P;void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}',
 fragmentShader:chunks+`varying vec3 P;uniform vec3 strikes[6];void main(){
 vec2 q=P.xz-vec2(-99.,.32);
 float w=fb(q*vec2(3.12,8.74)+vec2(clockTime*1.3,-clockTime*2.43));
 float a=sin(10.*length(q*vec2(.38,1.))+w*5.-clockTime*7.);
 float wash=exp(-.8*abs(q.y+.27*sin(2.8*q.x+clockTime*.46)));
 float whirl=fb(vec2(atan(q.y+.5,q.x+2.)*1.71+clockTime*.23,length(q+vec2(2.,.5))*1.78));
 float foam=smoothstep(.38,.76,w)*wash*smoothstep(.28,.74,.53*whirl+.47*fb(q*.88+.11*clockTime));
 float jets=0.,ripples=0.;
 for(int i=0;i<6;i++){
 vec2 d=q-strikes[i].xy;
 float r=length(d*vec2(1.32/strikes[i].z,1.19));
 jets+=exp(-3.21*r*r);
 ripples+=exp(-r*1.03)*sin(14.*r-7.11*clockTime+1.67*w+float(i)*.37);
 }
 foam=sat(foam*.6+smoothstep(.1,.89,jets*(.36+w))*(.29+.66*w));
 float edge=length((q-vec2(0.,.19))/vec2(7.04,2.83));
 float rim=smoothstep(.74,.93,edge+.086*w)*(1.-smoothstep(.952,1.,edge));
 float fine=fb(vec2(q.x*9.41+clockTime*.376,q.y*14.83+clockTime*.89)+3.72*w);
 foam=sat(foam+.54*rim*smoothstep(.381,.67,fine)+.182*smoothstep(.451,.79,fine+.237*jets));
 vec3 c=vec3(.023,.072,.092)*(.71+.21*a+.32*ripples)+vec3(.421,.726,.93)*foam;
 gl_FragColor=vec4(air(c,P),1.);
 }`}));
 pool.rotation.x=-PI*.5;pool.position.set(-99,8.54,.51);pool.scale.set(7.04,2.83,1);scene.add(pool);
 let coping=new Batch('瀑脚 · 浅池和湿石');
 coping.weathered=.795;
 coping.put(pipe,-99,8.27,.51,14.43,.48,5.69,rgb(0x35454b),12);
 let mark=rng;
 // Overlapping ledges backed by the retaining kerb. The lower course spans
 // its complete front. Break up the waterline in drifts rather than a regular ring.
 rng=347435;
 const edging={blocks:0,gravel:0,minDeck:Infinity,maxDeck:-Infinity,wetEdge:0,furthestZ:-Infinity};
 function shelf(x,z,rx,rz,high,base,pebble=false){
 const sides=pebble?6:11,theta=random(0,tau),slope=random(-.261,.162);
 const tint=rgb(pick(0x676857,0x676558,0x595954,0x50524a,0x4f5751),random(.83,1.12));
 let contours=[];
 for(let j=0;j<sides;j++){
 const a=j*tau/sides+theta,L=random(.853,1.13);
 const u=rx*L*cos(a),v=rz*L*sin(a),h=high+u*slope+random(-.047,.056);
 const ridge=pebble?.447:.241+.128*cos(a*2.23);
 const row=[[x+.854*u,base,z+.92*v],[x+u,mix(base,h,.377),z+v],
 [x+.924*u,h-(h-base)*ridge,z+v*.947],[x+u*.692,h,z+v*.687]];
 contours.push(row);
 edging.furthestZ=max(edging.furthestZ,z+v);
 }
 for(let j=0;j<sides;j++){
 const a=contours[j],b=contours[(j+1)%sides];
 for(let k=0;k<3;k++)coping.ribbon(a[k],a[k+1],b[k+1],b[k],tint,6);
 const m=[x,high+.024,z];coping.ribbon(a[3],m,m,b[3],tint,6)
 }
 if(pebble)edging.gravel++;
 else{
 edging.blocks++;
 edging.minDeck=min(edging.minDeck,high);edging.maxDeck=max(edging.maxDeck,high);
 if(high<8.64)edging.wetEdge++
 }
 }
 for(let u=-.173;u<PI+.23;){
 const x=-99+6.99*cos(u),z=.51+2.73*sin(u);
 const bank=sin(7.19*u+1.754)+.68*sin(17.49*u)+.363*sin(34.154*u);
 const d=random(.377,.921);
 const h=8.731+bank*.173+random(-.07,.163);
 shelf(x,z,d+.174,random(.499,.74),h,8.074);
 if(bank>.19){
 shelf(x+.162,z-.246,random(.312,.641),random(.324,.545),h+random(.146,.413),8.396);
 }
 if(bank<.71){
 for(let j=0;j<5;j++){
 let sz=random(.081,.31);
 shelf(x+random(-.362,.424),z+random(.29,.669),1.531*sz,.863*sz,8.183+.931*sz,8.097,true)
 }
 }
 if(sin(u)>.57&&bank<.128)shelf(x-.11,z-.486,.456,.288,8.603,8.228);
 u+=d*.859/max(2.93,hypot(6.79*sin(u),2.773*cos(u)))
 }
 impactAudit.stone=edgeProof(edging);
 function edgeProof(m){m.pass=m.blocks>26&&m.gravel>36&&m.maxDeck-m.minDeck>.53&&m.furthestZ<4.441;impactAudit.pass=impactAudit.pass&&m.pass;return m}
 coping.finish();rng=mark;
 let coords=[],attributes=[];
 for(let i=0;i<392;i++){
 let x=random(-18.53,-15.21);coords.push(x,random(22.68,23.97),random(-9.31,-8.1));
 attributes.push(random(),random(.22,1.41),random(.29,1.39),i<336?0:1)
 }
 for(let i=0;i<3230;i++){
 let tier=pick(0,1,1,2,2),[top,z,base,Z]=drops[tier];
 let x=-20+pick(-3.62,-2.31,-1.24,.34,2.36,4.3)+random(-.83,1.24);
 let rise=tier===2?(1.24*exp(-sqJS((x+17.18)/1.16))+.37*exp(-sqJS((x+23.77)/.92))):0;let A=random(.02,.61),B=random(-.71,1.19);
 if(tier===2){let u=jets[i%jets.length];coords.push(u[0],8.54+.31*A,u[2]+.24*B)}
 else coords.push(x,base+ledge(x,tier)+A+rise,Z-1.23*rise+B);
 attributes.push(random(),random(-1,1),random(.21,2.34),i<2970?0:1)
 }
 const seed=rng;
 for(let i=0;i<5300;i++){
 let hit=pick(...upperHits);
 coords.push(hit[0]+random(-.265,.288),hit[1]+random(-.193,.12),hit[2]+random(.21,.723));
 attributes.push(random(),random(-.77,.77),random(.142,1.44),i<5120?0:1)
 }
 for(let i=0;i<1680;i++){
 let hit=pick(...jets);coords.push(hit[0]+random(-.131,.131),hit[1]+random(.005,.129),hit[2]+random(-.146,.118));
 attributes.push(random(),random(-.69,.69),random(.046,1.341),i<1550?0:1)
 }
 rng=seed;
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(coords,3));g.setAttribute('a',new T.Float32BufferAttribute(attributes,4));
 let foam=new T.Points(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:chunks+`
 attribute vec4 a;varying float s,d,f;
 void main(){s=a.w;float t=fract(a.x+clockTime*mix(1.28,.25,s));
 vec3 p=position+vec3(a.y*t*1.7+sin(clockTime*.86+position.z)*.44*s*t,t*(1.-t)*a.z*1.38,t*a.z*.68);
 p.y+=s*t*2.3;vec4 v=modelViewMatrix*vec4(p,1.);
 d=-v.z;f=sin(3.14159*t);
 gl_Position=projectionMatrix*v;gl_PointSize=clamp((.036+2.435*s)*a.z*projectionMatrix[1][1]/(pixelSize*d),1.,140.);}`,
 fragmentShader:chunks+`
 varying float s,d,f;
 void main(){float a=1.-smoothstep(.047,.5,length(gl_PointCoord-.5));
 float drift=1.;
 if(s>.5)drift=.416+.851*fb(gl_PointCoord*6.21+vec2(clockTime*.09,d*.21));
 gl_FragColor=vec4(vec3(.39,.68,.92),a*a*f*drift*mix(.187,.012,s)*exp(-sq(mist*d)));}`}));
 foam.position.x=-79;foam.renderOrder=5;scene.add(foam);
}
const forestSchedule=[];
function ecology(){
 atlas();waterfall();rng=321;
 let b=new Batch('山间林带与滨河植被');
 for(let x=-156;x<155;x+=random(7,16)){
 if(abs(x+99)<14||abs(x+22)<8||x>103&&x<155)continue;
 let streetX=abs(x-14.5)<1.93?11.1:abs(x-31.65)<1.93?34.93:x;
 const frontage=streetX> -66&&streetX<86;
 const offsetZ=random(2.22,3.06),oldH=random(2.14,7.75);
 const crown=frontage?2.03+(oldH-2.14)*(.411+.221*sin(x*1.07)):oldH;
 kerbTrees.push([streetX,offsetZ]);tree(b,streetX,8.19,offsetZ,crown,true)
 }
 function grow(x,z,h,south){
 if(reservedStreet(x,z,.71+.286*h)||south&&publicWay(x,z,h*.43)){belt.excludedTrees++;return}
 const y=shoreHeight(x,z,south)-(south?1.1:1);
 const key=pole.id*100+2;
 const count=()=>b.bins.get(key).m.length/16;
 let first=count();
 tree(b,x,y,z,h);
 forestSchedule.push({south,first,last:count(),x,z})
 }
 for(let x=-1360;x<1360;x+=random(3,8)){
 if(abs(x-178)>27&&abs(x)>149)for(let i=0;i<5;i++){
 let r=random(4,88);if(x>147&&x<213&&r<34||x>195&&x<216&&r<104||x>210&&x<244&&r>39&&r<72)continue;grow(x,bend(x)-r,random(7,16),true);
 }
 if(abs(x-178)>21){
 let r=random(5,36);grow(x,north(x)+r,random(6,12),false);
 }
 }
 b.finish()
}

// Folded, tapered leaves on the branches within reach of the stair camera.
function streetTreeDetail(saplings){
 const s0=rng;rng=642707;
 const b=new Batch('上街树池、末梢与立体叶片');
 const leaf=new T.BufferGeometry(),vertices=[],uv=[],faces=[];
 for(let j=0;j<=5;j++){
 let u=j/5,r=pow(max(0,sin(PI*u)),.69);
 for(let s of [-1,0,1]){
 vertices.push(.26*s*r,u,.163*sin(u*2.81)-.21*u*u-.068*abs(s)*r+.029*u*s);
 uv.push(.5+s*.5,u)
 }
 if(j>0)for(let a=0;a<2;a++){
 const p=(j-1)*3+a;faces.push(p,p+1,p+3,p+3,p+1,p+4)
 }
 }
 leaf.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 leaf.setAttribute('uv',new T.Float32BufferAttribute(uv,2));leaf.setIndex(faces);leaf.computeVertexNormals();
 for(let {x,z,h,trunk,crown} of saplings){
 const bark=rgb(0x39291e);
 b.put(pipe,x,38.89,z,1.483,.12,1.483,rgb(0x31241f),12);
 for(let j=0;j<12;j++){
 let theta=j*PI/6,pt=a=>[x+.756*cos(a),38.998,z+.756*sin(a)];
 b.rod(pt(theta),pt(theta+PI/6),.197,stone,12,.206)
 }
 for(let branch=0;branch<14;branch++){
 let a=branch*2.39996+.37*cos(branch*x),u=h*(.22+.057*cos(branch*6.19+x));
 let base=mid(trunk,crown,.716+.272*random());
 let elbow=[x+u*.611*cos(a),38.741+h*(.477+.136*sin(branch*3.26)),z+u*.533*sin(a)];
 elbow[1]=max(elbow[1],41.68);
 b.rod(base,elbow,.091,bark,2,.092,pole);
 for(let j=-1;j<=1;j++){
 let az=a+j*.498;
 let tip=offset(elbow,cos(az)*u*.8,.168*h*random(-.141,1.213),sin(az)*u*.694);
 b.rod(elbow,tip,.047,bark,2,.046,pole);
 for(let k=0;k<5;k++){
 let p=mid(elbow,tip,.211+.185*k),q=offset(p,.38*cos(az+k*1.462),random(-.36,.342),.271*sin(az+k*1.69));
 b.rod(p,q,.021,bark,2,.02,pole);
 for(let l=0;l<7;l++){
 const r=random(.088,.192);
 b.put(leaf,...mid(p,q,.246+l*.125),r,r,r,rgb(pick(0x3a6641,0x274729,0x475c31,0x56734a),random(.697,1.824)),34,euler(random(-1.79,-.214),az+l*2.444,random(-1.62,1.35)),a+j+.1*k)
 }
 }
 }
 }
 }
 b.finish();rng=s0
}
