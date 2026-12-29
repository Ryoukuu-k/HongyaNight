// 4. Steel double-deck crossing, paired stay planes, spindle tower and approach portals
const BX=178,BY=63,BZ=164;
function bridge(){
 const b=new Batch('千厮门 · 主塔与钢桁梁'),steel=rgb(0xb84228),verm=rgb(0xc23217),rim=[2.35,.222,.043],wire=[.72,.505,.359];
 const X=BX,Y=BY,Z=BZ;
 const nodes=[[4,3.2,6.7,11.8],[12,4.49,6.5,10.9],[32,10.8,5.86,9.61],[55,16.94,5.4,8.58],[66,17.65,5.2,8.12],[81,15.31,5.1,7.91],[112,7.65,4.71,6.84],[136,2.19,4.62,6.0],[153,1.97,4.08,5.32]];
 function section(y){
 let i=1;while(i<nodes.length-1&&nodes[i][0]<y)i++;
 return mid(nodes[i-1],nodes[i],(y-nodes[i-1][0])/(nodes[i][0]-nodes[i-1][0]));
 }
 for(let s of [-1,1]){
 function P(j,a,k){let [h,o,w,d]=nodes[j];return [X+s*(o+a*w*.5),h,Z+k*d*.5]}
 let profile=[[-.72,-1],[.72,-1],[1,-.74],[1,.74],[.72,1],[-.72,1],[-1,.74],[-1,-.74]];
 for(let i=0;i<nodes.length-1;i++){
 for(let j=0;j<8;j++){
 let A=profile[j],B=profile[(j+1)%8];
 b.ribbon(P(i,...A),P(i,...B),P(i+1,...B),P(i+1,...A),j%2?steel:verm,9,.6+.47*abs(A[1]));
 if(j%2===0)b.rod(P(i,...A),P(i+1,...A),.15,rim,1,.15,pipe);
 }
 }
 for(let f of [-1,1]){
 for(let j=0;j<17;j++){
 let h=96.5+j*3.25,[,o,w,d]=section(h);
 let z=Z+f*(32+j*(f<0?9.28:12.75));
 let a=[X+s*o,h,Z+f*(d*.5-.13)],c=[X+s*10.93,Y+.24,z];
 b.rod(a,c,.198,wire,20,.198,pipe,.64+.126*cos(j*2.43+f));
 b.rod(a,mid(a,c,.011),.45,stone,9,.45,pipe);
 b.box(a[0],a[1],a[2],1.56,1.21,.81,rgb(0x74261e),9,.58);
 b.rod(a,offset(a,0,0,.56*f),.87,rgb(0x884739),9,.87,pipe,.77);
 for(let u of [-1,1])for(let v of [-1,1])b.put(globe,a[0]+u*.54,a[1]+v*.42,a[2]+.417*f,.139,.139,.138,brass,14);
 let wireLength=V(...a).distanceTo(V(...c)),at=d=>mid(c,a,d/wireLength);
 b.rod(c,at(1.08),.571,rgb(0x803125),9,.571,pipe,1.06);
 b.rod(at(.78),at(2.36),.342,[.384,.285,.225],20,.342,pipe,.94);
 for(let [d,w] of [[.55,.639],[.947,.628],[1.37,.386],[2.19,.401]]){
 b.rod(at(d),at(d+.098),w,[.591,.465,.293],20,w,pipe,1.327)
 }
 b.box(c[0],Y+.23,z,.827,.74,1.368,steel,9,1.45);
 b.box(c[0],Y+.032,z,1.028,.163,1.868,stone,9,1.22);
 // Rail-side amber reflector, and four hold-downs on each base casting.
 b.box(c[0]+s*.414,Y+.356,z,.065,.089,.906,scale(honey,.46),1);
 for(let u of [-1,1])for(let v of [-1,1])b.put(pipe,c[0]+.406*u,Y+.161,z+.743*v,.128,.163,.128,brass,14);
 }
 }
 }
 b.box(X,153.13,Z,7.7,.42,5.28,steel,9,1);
 for(let s of [-1,1]){
 b.put(pipe,X+3*s,153.46,Z,.24,.43,.24,stone,9);
 b.put(globe,X+3*s,153.78,Z,.47,.59,.47,[5,.02,.001],1)
 }
 // A box crosshead transfers the deck load into the two tower legs.
 b.box(X,Y-10.97,Z,34.5,3.81,8.17,verm,9,.81);
 b.box(X,Y-12.97,Z,30.9,.38,7.66,steel,9,1.24);
 for(let s of [-1,1]){
 b.box(X+s*11,Y-9.64,Z,4.98,.73,8.26,steel,9,.83);
 for(let f of [-1,1])b.rod([X+s*15,Y-12.26,Z+f*3.54],[X+s*10,Y-2.04,Z+f*3.54],.96,steel,9,1.12,cube,1.1)
 }
 b.box(X,-4,Z,20.7,17.2,15.4,rgb(0x736254),21);
 for(let s of [-1,1]){
 for(let i=-2;i<=2;i++)b.box(X+i*4.55,-3.13,Z+s*7.62,.61,14.51,.63,rgb(0x645549),21);
 for(let i=-1;i<=1;i++)b.box(X+s*10.23,-3.13,Z+i*4.92,.63,14.51,.68,rgb(0x645549),21);
 for(let t of [-1,1])emit(X+9.37*s,-7.65,Z+8.81*t,[1,.309,.052],137,12,1);
 }
 for(let h of [-8.53,-4.22,.9,3.86])b.box(X,h,Z,21.36,.43,16.08,rgb(0x77614a),21);
 for(let [y,w,d,h] of [[LEVEL+.43,26,21,4.5],[LEVEL+2.96,24,19,.7],[4.59,22.3,16.8,.66]]){
 b.box(X,y,Z,w,h,d,rgb(0xa49b8c),12);
 for(let s of [-1,1]){b.box(X+s*w*.5,y+.23,Z,.094,.091,d,[.31,.088,.026],1);b.box(X,y+.23,Z+s*d*.5,w,.091,.096,[.31,.088,.016],1)}
 }
 // Deck and rail viaduct share the same local centreline all the way into both hills.
 b.box(X,Y-.78,376,23.7,1.53,990,rgb(0x48484d),8);
 b.box(X,Y-9.25,376,18.3,1.06,990,steel,9,.74);
 b.box(X,Y+.219,376,.68,.49,990,stone,12);
 for(let s of [-1,1]){
 for(let [x,y,w,h] of [[11.81,-1.04,.41,.87],[9.,-8.91,.68,.83],[9.,-1.87,.7,.74]])b.box(X+x*s,Y+y,376,w,h,990,steel,9,1.12);
 for(let k=-9;k<72;k++){
 let a=.67+.23*cos(k*.72)+.07*sin(k*2.36);
 b.box(X+s*11.93,Y-.7,k*12+6,.22,.146,11.99,scale(rim,a),1);
 }
 for(let k=-9;k<72;k++)b.box(X+s*9.365,Y-8.61,k*12+6,.131,.133,11.99,scale(rim,.65+.27*cos(k*.51)),1);
 if(s===-1)b.box(X+s*11.48,Y+.81,376,.12,.12,990,stone,9);
 else{
 // The link is on the residential side. The Hongya-side railing remains continuous.
 for(const [a,c] of [[-119,-11.583],[-8.631,871]]){
 b.box(X+11.48,Y+.81,(a+c)*.5,.12,.12,c-a,stone,9);
 const u=a< -30?c:a;
 b.box(X+11.48,Y+.397,u,.143,.89,.14,stone,9);
 b.rod([X+11.48,Y+.81,u],[X+12.62,Y+1.048,u],.114,stone,9)
 }
 }
 b.box(X+s*10.25,Y+.001,376,.15,.043,990,rgb(0xd3cbb7));
 b.box(X+s*3.65,Y-8.65,376,.22,.21,990,stone,9);
 for(let i=-9;i<72;i++){
 let z=i*12;
 b.box(X+s*11.44,Y+.407,z,.13,.872,.13,stone,9);
 b.box(X+s*11.44,Y+.407,z+6,.13,.872,.13,stone,9);
 for(let q of [3.57,6.88])b.box(X+s*q,Y-.001,z,.14,.041,5.1,rgb(0xd3cbb7));
 let A=[X+s*9,Y-1.7,z],B=[X+s*9,Y-8.83,z+6],C=[X+s*9,Y-1.7,z+12];
 b.rod(A,B,.52,steel,9,.67,cube,1.28);
 b.rod(B,C,.52,steel,9,.67,cube,1.28);
 b.box(X+s*9,Y-5.32,z,.34,7.18,.52,verm,9,1.06);
 for(let P of [A,B]){
 b.box(P[0],P[1],P[2],.81,1.19,1.68,rgb(0x96281c),9,.68);
 for(let t of [-1,1])for(let v of [-1,1])b.put(globe,P[0]+s*.411,P[1]+t*.34,P[2]+v*.58,.124,.136,.136,stone,9);
 }
 b.box(X+s*9.27,Y-3.08,z+.16,.26,.26,.35,scale([2.7,.23,.032],.76+.23*sin(i*.57)),1);
 if(i%3===0)emit(X+s*10.1,Y-3.08,z,[.97,.174,.053],48,8.72);
 if(i%2===0){
 const postZ=z===-96?-89.8:z;
 emit(X+7.8*s,Y+7,postZ,[.63,.76,1.],113,14,-1);
 b.put(pipe,X+9.86*s,Y+.103,postZ,.482,.267,.482,stone,9);let a=[X+9.86*s,Y+.07,postZ],top=offset(a,0,6.36,0),tip=offset(top,-1.93*s,.96,0);
 b.rod(a,top,.164,stone,9,.164,pipe);b.rod(top,tip,.132,stone,9,.132,pipe);
 b.box(tip[0],tip[1],postZ,1.37,.19,.51,stone,9);
 b.box(tip[0],tip[1]-.14,postZ,1.25,.18,.45,scale(frost,1.67),1);
 }
 }
 }
 for(let z of [-44,407,489,571,653,735,817]){
 for(let side of [-1,1]){
 b.box(X+4.7*side,18.3,z,4.38,67.4,5.73,rgb(0x86817e),27,.42+.33*cos(.077*z));
 b.rod([X+side*4.7,40,z],[X+side*8.5,52,z],3.68,stone,12,5.73);
 b.box(X+side*6.88,22,z,.16,49,.23,scale(rim,.14+.06*cos(z*.083)),1);
 b.box(X+side*4.7,51.31,z-4.26,.77,.35,.19,scale(amber,.55+.45*cos(.071*z)),1);
 if(z<0){emit(X+side*4.76,50.88,z-5.16,[1,.42,.111],121.7,17,-1);emit(X+side*6.43,ground(X,44)+1.63,z+4.21,[.92,.382,.108],64,21,1)}
 }
 b.box(X,51.41,z,21,1.96,8.6,stone,12);
 for(let side of [-1,1]){
 let x=X+side*6.33;
 b.box(x,52.59,z,3.67,.44,4.46,rgb(0x746b61),12);
 b.box(x,52.85,z,3.32,.133,3.93,rgb(0x644336),9,.32);
 b.box(x,52.996,z,2.96,.193,3.52,rgb(0x15161c),0);
 b.box(x,53.156,z,3.48,.167,4.12,rgb(0x744338),9,.24);
 }
 b.box(X,LEVEL+2.81,z,16,1.47,9.63,stone,12);
 b.box(X,LEVEL+.65,z,19.2,4.74,10.45,stone,21);
 }
 for(let z of [-105,860]){
 let f=z<0?1:-1;
 portalLining(b,X,Y,z,f);
 for(let s of [-1,1]){
 b.box(X+14.2*s,Y-.7,z,5,23,19,rgb(0x726b60),12);
 b.box(X+16*s,Y-12,z,8,20,19,rgb(0x504a44),12);
 b.box(X+11.94*s,Y+3.92,z+9.59*f,.52,8.24,.46,stone,9);
 }
 b.box(X,Y-14.52,z,31,25.98,19.22,rgb(0x4b4039),12);
 b.box(X,Y-7.64,z-19*f,37,53,19,rgb(0x544f42),6);
 b.box(X,Y+9.52,z,33.4,3.08,19.1,stone,12);
 b.box(X,Y+3.96,z-4.5*f,23.76,8.28,.44,rgb(0x07080c));
 b.box(X,Y+8.28,z+9.52*f,23,.158,.24,scale(amber,.24),1);
 for(let s of [-1,1]){
 b.box(X+s*12.38,Y+4.04,z+9.47*f,.159,7.51,.226,scale(honey,.33),1);
 emit(X+s*12.38,Y+1.2,z+11.22*f,[1,.53,.26],54,8.41,1);
 }
 }
 b.finish();traffic()
}

// Recessed faces and ceiling battens continue behind each opening. The traffic reset
// is more than one coach length behind the dark rear wall on each bank.
function portalLining(b,x,y,z,f){
 const rock=rgb(0x675852),bronze=rgb(0x79613c);
 const front=z+9.83*f;
 const Vp=u=>[x+u,y+7.77-1.38*pow(abs(u/11.6),4),front];
 for(let j=0;j<28;j++){
 const l=(j/14-1)*11.6,r=((j+1)/14-1)*11.6;
 let A=Vp(l),B=Vp(r);
 b.ribbon(A,B,[x+r,y+9.221,front],[x+l,y+9.221,front],rock,12);
 b.ribbon(A,B,offset(B,0,0,-f*6.31),offset(A,0,0,-f*6.31),rgb(0x48413e),9,.51);
 b.rod(A,B,.186,bronze,14);
 b.rod(offset(A,0,.112,f*.09),offset(B,0,.112,f*.09),.068,scale(amber,.43),1);
 if(j%2===1)b.rod(A,[A[0],y+9.28,front],.074,stone,9)
 }
 b.box(x,y+9.41,front-f*.223,34.29,.476,1.09,stone,12);
 b.box(x,y+9.69,front+.207*f,34.53,.147,.462,bronze,14);
 for(let s of [-1,1]){
 let col=x+s*11.748;
 // Splayed wing wall, inset tile, kicker and low reflectors.
 b.box(col,y+3.533,front-.13*f,.713,7.146,.949,rock,12);
 for(let j=0;j<5;j++){
 let zz=front-(1.61+3.116*j)*f;
 b.box(col+s*.01,y+2.66,zz,.455,5.363,3.064,rgb(j%2===0?0x9a8876:0x7e6a58),12);
 b.box(col-s*.212,y+.571,zz,.39,1.155,3.144,stone,12);
 b.box(col-s*.206,y+2.87,zz,.147,.154,3.121,bronze,9);
 b.box(col-s*.432,y+.896,zz,.072,.139,.474,scale(honey,.53),1);
 b.box(x+s*5.13,y+7.839,zz,6.54,.472,.531,stone,9);
 b.box(x+s*5.13,y+7.591,zz,4.76,.112,.183,scale(j<2?frost:pearl,.51/(1+.916*j)),1);
 if(j<4)emit(x+s*5.03,y+7.21,zz,[1,.694,.323],48/(1+j),9.77,-1)
 }
 for(let j=0;j<4;j++){
 const cx=x+s*(12.72+j*1.174);
 b.box(cx,y+4.764,front-.23*f,.973,9.5,.756,rock,12);
 b.box(cx,y+4.43,front+.151*f,.134,7.922,.127,bronze,14);
 b.box(cx,y+.836,front+.188*f,.45,.081,.229,scale(pearl,.23),1);
 emit(cx,y+.997,front+.45*f,[1,.432,.12],14.4,6.7,1)
 }
 }
}
// Horizontal body sections with independent front and tail tapers. Round the shoulders
// before wrapping the cabin so the thin reflected street lights follow a curved surface.
function carShape(style){
 const g=new T.BufferGeometry(),p=[],idx=[],roof=style===3,wagon=style===2;
 const rows=style===0?
 [[.384,.0,.432,.421],[.464,.076,.479,.48],[.486,.192,.483,.483],[.50,.407,.476,.482],[.488,.524,.469,.481],[.471,.604,.449,.474],[.455,.636,.362,.421],[.436,.684,.285,.337],[.413,.72,.237,.28]]:
 roof?[[.499,0,.494,.495],[.494,.31,.495,.491],[.483,.58,.464,.463],[.437,.831,.411,.427],[.302,.98,.282,.282]]:
 [[.499,.0,.447,.457],[.476,.169,.397,wagon?.434:.406],[.426,.391,.307,wagon?.396:.321],[wagon?.407:.394,.476,.279,wagon?.373:.293],[wagon?.394:.377,.51,.264,wagon?.359:.28]];
 const n=24;
 for(let i=0;i<rows.length;i++){
 let [w,y,F,B]=rows[i],mid=.5*(F-B),rad=.5*(F+B);
 for(let j=0;j<n;j++){
 const a=j*tau/n,ca=cos(a),sa=sin(a),q=style===0?.378:roof?.466:.418;
 let x=w*Math.sign(ca)*pow(abs(ca),q),z=mid+rad*Math.sign(sa)*pow(abs(sa),q);
 p.push(x,y,z);
 if(i>0){
 let k=(i-1)*n+j,l=(i-1)*n+(j+1)%n;idx.push(k,k+n,l,l,k+n,l+n)
 }
 }
 }
 let t=(rows.length-1)*n;
 for(let j=1;j<n-1;j++)idx.push(t,t+j+1,t+j,0,j,j+1);
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();return g
}
const chassis=carShape(0),cabin=carShape(1),estate=carShape(2),carRoof=carShape(3),
 tire=new T.CylinderGeometry(.5,.5,1,20),turnWheel=euler(0,0,PI*.5);
function curveAt(u){
 const x0=6*floor(u/6),u0=(u-x0)/6;
 const z=mix(bend(x0),bend(x0+6),u0),m=(bend(u+2.5)-bend(u-2.5))/5;
 const c=1/hypot(m,1);
 return {z,c,s:-m*c}
}
// Motion is periodic in road distance, not in the index of a vehicle. A smooth monotone
// displacement field produces stop-and-go waves without reordering neighbours or teleporting.
// The local wobble is bounded by half the surplus in both adjacent gaps.
function trafficPlan(span,n,bridge,lane,side,speed){
 const phase=[],profiles=[],extra=[],travel=[],clearance=[],weight=[];
 const saved=rng;rng=11191+2497*lane+919*(side+1)+Number(bridge)*453127;
 const phi=1.283*side+lane*2.22+(bridge?.193:1.411),shiftOrigin=bridge?118:span*.5;
 let coaches=new Set();
 if(lane===1){
 if(bridge){coaches.add(side>0?8:3);coaches.add(side>0?24:17)}
 else{
 coaches.add(72);
 for(let a of [-1,1]){
 let j=72;
 while(true){j+=a*floor(random(14,29));if(j<=2||j>=n-3)break;coaches.add(j)}
 }
 }
 }
 const e1=bridge?.047:.106,e2=bridge?.024:.039;
 const minimumStretch=1-e1-e2,k1=tau*(bridge?9:41)/span,k2=tau*(bridge?17:77)/span;
 let taxiLast=false;
 for(let i=0;i<n;i++){
 const bus=coaches.has(i);
 const pickType=random(),taxi=!bus&&pickType<(taxiLast?.092:.169)*(bridge?.59:1);
 taxiLast=taxi;
 const wagon=!taxi&&!bus&&random()<.287,small=!bus&&!wagon&&!taxi&&random()<.213;
 const length=bus?9.37:taxi?random(4.36,4.64):wagon?random(4.69,5.112):small?random(3.87,4.21):random(4.363,4.945);
 const height=small?random(.851,1.039):wagon?random(1.232,1.563):taxi?random(.88,1.01):random(.841,1.213);
 const half=bus?4.835:max(.49*length+.029,.466*length+.118);
 const width=bus?2.21:small?random(1.75,1.82):random(1.796,1.89);
 const color=taxi?pick(0xe6ac13,0xf5c331,0xe9b51f):pick(0x121825,0xb5bbc5,0x5c2b28,0xbbb7aa,0x363941,0x212332,0xdbdada,0x515e74,0x8b8991,0x2a2c33,0xdcd2c5,0x343c47,0x2c3545);
 const paintChoice=bus?pick(0x992b17,0xb99c82,0x304f6c,0x787277,0xb8b0a9):color;
 const coat=bus&&!bridge&&side>0&&paintChoice===0x304f6c?0xe3dccb:paintChoice;
 profiles.push({bus,taxi,wagon,small,length,width,height,coat,half,seed:random(),pulse:random(-PI,PI)})
 }
 let spare=span,total=0;
 for(let i=0;i<n;i++){
 let j=(i+1)%n,goal=profiles[i].half+profiles[j].half+(bridge?2.84:1.029);
 clearance.push(goal/minimumStretch);spare-=clearance[i];
 const wave=.84+.61*cos(i*.486+phi)+.18*sin(i*1.21+.671*phi);
 const q=wave*(.054+1.964*pow(random(),bridge?1.13:3.197))*(profiles[i].bus?.872:1);
 total+=q;weight.push(q)
 }
 if(spare<0)throw Error('Insufficient traffic capacity');
 // Phase the whole outer queue together. Headways, the cyclic spacing
 // sum and the order of all cars remain fixed when the traffic wave moves.
 let u=span/n*random(.129,.824)-(!bridge&&side>0&&lane===1?12.91:0);
 let minSpacing=Infinity,maxSpacing=0,bumperAllowance=Infinity;
 for(let i=0;i<n;i++){
 phase.push(u);
 extra.push(spare*weight[i]/total);
 u+=clearance[i]+extra[i]
 }
 let maxWobble=0;
 for(let i=0;i<n;i++){
 const a=min(bridge?1.28:.76,.357*min(extra[(i+n-1)%n],extra[i]));
 travel.push(a);maxWobble=max(maxWobble,a)
 }
 for(let i=0;i<n;i++){
 const j=(i+1)%n;
 const floorSpace=(clearance[i]+extra[i]-travel[i]-travel[j])*minimumStretch;
 const relaxed=(clearance[i]+extra[i]+travel[i]+travel[j])*(2-minimumStretch);
 minSpacing=min(minSpacing,floorSpace);maxSpacing=max(maxSpacing,relaxed);
 bumperAllowance=min(bumperAllowance,floorSpace-profiles[i].half-profiles[j].half)
 }
 const A=bridge?1.34:1.97,B=bridge?.39:.849;
 function shift(t){return t*speed+side*(A*(sin(.336*t+phi)-sin(phi))+B*(cos(.714*t+1.7*phi)-cos(1.7*phi)))}
 function at(i,t,s){
 let q=phase[i]+s+travel[i]*sin(.516*t+profiles[i].pulse);
 return q+e1/k1*sin(k1*(q-shiftOrigin+side*2.012*t)+phi)+e2/k2*sin(k2*(q-shiftOrigin+side*1.17*t)-phi*.73)
 }
 function position(i,t){return at(i,t,shift(t))}
 const low=(abs(speed)-A*.336-B*.714-.516*maxWobble)*minimumStretch-e1*2.012-e2*1.17;
 const record={bridge,lane,side,n,buses:coaches.size,taxis:profiles.filter(q=>q.taxi).length,minSpacing,maxSpacing,bumperAllowance,minSpeed:low,pass:bumperAllowance>.968&&low>1.2};
 trafficProbe.lanes.push(record);
 const plan={at,phase,shift,position,profiles,n,side,speed,bridge,lane,span};
 trafficProbe.paths.push(plan);
 rng=saved;return plan
}
const coachLower=new RoundedBoxGeometry(2.21,1.495,9.37,3,.167),
 coachBand=new RoundedBoxGeometry(2.117,1.314,9.255,3,.242),
 coachTop=new RoundedBoxGeometry(2.196,.324,9.321,3,.144),
 coachHatch=new RoundedBoxGeometry(1.626,.268,2.83,2,.107);
const trafficProbe={seatCount:0,riders:0,coachWindows:0,cabinRows:[],bridgeLo:-118,bridgeHi:870,paths:[],lanes:[],bounds:{bus:[0,0],car:[0,0],glazing:[0,0]}};
function traffic(){
 const roads=new Batch('双向交通与车灯');
 let fleet=[];
 for(let bridge of [true,false])for(let side of [-1,1])for(let lane=0;lane<(bridge?3:2);lane++){
 let span=bridge?trafficProbe.bridgeHi-trafficProbe.bridgeLo:3636,n=bridge?23+lane*6:(lane===1?405:469);
 let speed=(bridge?19-lane*2.7:4.67+lane*1.11)*side;
 const plan=trafficPlan(span,n,bridge,lane,side,speed);
 for(let i=0;i<n;i++){
 let {bus,taxi,wagon,small,length:l,width:w,height:h,coat,half,seed}=plan.profiles[i];
 let brakeParts=[];
 if(!bridge&&lane===1&&side===1&&bus&&i===72){
 let dist=span*.5-772;
 while(dist<plan.position(i,0))dist+=span;
 let t0=0,t1=span/speed+10;
 for(let k=0;k<40;k++){const a=(t0+t1)*.5;if(plan.position(i,a)<dist)t0=a;else t1=a}
 trafficProbe.time=(t0+t1)*.5
 }
 let X=bridge?178+side*(1.97+3.25*lane):0,Z=bridge?0:10.84+side*(1.64+3.21*lane),Y=bridge?62.985:8.18;
 let q=qy((bridge?0:PI/2)+(side<0?PI:0)),start=[];
 let body=rgb(coat),rad=bus?.451:.343;
 function part(shape,x,y,z,W,H,D,c,m,orient=ident,style=0){
 if(m===9&&c===body)m=31;
 let p=V(x,y,z).applyQuaternion(q),index=roads.put(shape,X+p.x,Y+y,Z+p.z,W,H,D,c,m,q.clone().multiply(typeof orient==="number"?ident:orient),typeof orient==="number"?orient:0,style);
 start.push([shape.id*100+m,index,X+p.x,Z+p.z,Z]);
 if((m===1||m===26)&&z<0&&c[0]>c[1]*7)brakeParts.push([shape.id*100+m,index,c]);
 if(m!==16&&m!==17&&m!==26){
 let bounds=trafficProbe.bounds[bus?'bus':'car'];
 const mtx=new T.Matrix4().compose(V(x,y,z),typeof orient==='number'?ident:orient,V(W,H,D));
 if(!shape.boundingBox)shape.computeBoundingBox();
 let box=shape.boundingBox.clone().applyMatrix4(mtx);
 const wx=max(abs(box.min.x),abs(box.max.x)),wz=max(abs(box.min.z),abs(box.max.z));
 if(wz>half+.0001)throw Error('Body part outside swept space: '+[i,m,wz,half]);
 bounds[0]=max(bounds[0],wx);bounds[1]=max(bounds[1],wz);
 if(m===25||m===51){let g=trafficProbe.bounds.glazing;g[0]=max(g[0],wx);g[1]=max(g[1],wz)}
 }
 }
 if(bus){
 let paint=body;
 part(coachLower,0,1.078,0,1,1,1,paint,9);
 const anodized=rgb(0x63646b),charcoal=rgb(0x21222a);
 // The rear glazing sits above the ventilation grille and below the roof return.
 part(cube,0,1.302,-4.671,1.66,.532,.088,charcoal,9);
 for(let r=0;r<6;r++)part(cube,0,1.099+r*.084,-4.733,1.507,.025,.062,anodized,9);
 part(cube,0,2.268,-4.612,1.891,1.165,.107,rgb(0x202534),10);
 part(cube,0,2.308,-4.686,1.675,.855,.092,rgb(0x233249),10);
 part(cube,0,2.961,-4.667,1.27,.058,.057,[2.217,.019,.006],1);
 part(cube,0,2.684,-4.728,.706,.175,.046,rgb(0x172026),9);
 for(let s of [-1,1]){
 part(cube,.917*s,1.153,-4.647,.17,.907,.125,paint,9);
 part(cube,.934*s,.997,-4.713,.098,.378,.071,[2.576,.023,.011],1);
 part(cube,.934*s,1.278,-4.714,.096,.093,.067,[.516,.134,.013],1);
 part(cube,s*1.079,1.639,0,.081,.113,8.697,anodized,9);
 for(let u of [-3.527,-.91,1.728,3.813]){
 part(cube,s*1.104,.565,u,.046,.067,.209,[.853,.278,.029],1)
 }
 part(cube,s*1.105,.995,-3.709,.04,.579,.908,charcoal,9);
 for(let r=0;r<6;r++)part(cube,s*1.132,.801+r*.071,-3.711,.04,.026,.833,anodized,9);
 }
 part(cube,0,2.274,4.574,1.96,1.189,.147,rgb(0x23364a),10);
 part(cube,0,2.289,4.664,.045,1.018,.051,charcoal,9);
 for(let s of [-1,1])part(cube,s*.399,1.953,4.692,.641,.032,.046,charcoal,9,euler(0,0,s*.293));
 part(cube,0,.547,l*.497,2.14,.19,.11,stone,9);part(cube,0,.548,-l*.497,2.14,.19,.11,stone,9);
 // On a right-hand-traffic carriageway the kerb is on the -X side of this +Z model.
 for(let u of [3.815,-1.635]){
 part(cube,-1.102,1.546,u,.066,2.427,1.041,charcoal,9);
 for(let j of [-1,1]){
 part(cube,-1.142,1.623,u+j*.24,.044,1.928,.431,rgb(0x364960),10);
 part(cube,-1.151,1.553,u+j*.399,.043,2.126,.039,brass,9);
 part(cube,-1.171,2.236,u+j*.24,.029,.574,.373,scale(pearl,.031+.018*seed),25,18.31*j+seed,.72)
 }
 part(cube,-1.146,.42,u,.131,.078,.973,anodized,9);
 part(cube,-1.209,.439,u,.018,.037,.824,scale(pearl,.241),1);
 }
 part(cube,0,1.209,l*.5,1.94,.073,.11,stone,9);
 part(cube,0,.89,-l*.5,.491,.178,.106,rgb(0xb38019),9);
 // Narrow structural spine and cabin, leaving both outside rows open
 // for seats, passengers and a transparent side window on each bay.
 part(coachBand,0,2.28,0,.133,1,.984,rgb(0x202630),9);
 part(cube,0,2.746,0,2.123,.187,8.854,charcoal,9);
 part(cube,0,1.738,0,2.164,.176,8.991,charcoal,9);
 for(let s of [-1,1]){
 const tint=(i%4===0)?[.833,.714,.417]:[.658,.747,.788];
 part(cube,s*.671,2.708,0,.161,.119,8.73,scale(tint,.257),1);
 part(cube,s*1.044,2.822,0,.122,.286,8.954,body,9);
 part(cube,s*.901,1.817,0,.266,.146,8.901,charcoal,9);
 for(let j=0;j<8;j++){
 if(s<0&&(j===2||j===7))continue;
 const zc=-3.815+j*1.09;
 const u=s*.674;
 const seat=rgb(i%2===0?0x354955:0x695447),shell=rgb(0x2c3442);
 const occupied=sin((i+j*3.22)*11.519+s*.961+seed)>.037;
 part(cube,u,1.864,zc-.041,.521,.139,.437,shell,52);
 part(cube,u,2.072,zc-.26,.516,.559,.148,seat,52,euler(-.094,0,0));
 part(globe,u,2.323,zc-.275,.516,.098,.16,seat,52);
 part(pipe,s*.365,2.282,zc-.364,.037,.974,.037,rgb(0xa59163),52);
 if(i===197&&!bridge&&side===1)trafficProbe.cabinRows.push([s,j,+zc.toFixed(3),occupied]);
 trafficProbe.seatCount++;
 if(!occupied)continue;
 trafficProbe.riders++;
 const variant=((i+7*j+2*s)%6+6)%6,lit=rgb([0x8a6547,0x664343,0x967e6f,0x354450,0x595144,0x54423e][variant]);
 const h=2.397+.029*sin(i+j*3.04),lean=.074*sin(i+j*1.392);
 const face=rgb([0xc18b66,0xac7859,0x986853][variant%3]),hair=rgb(0x271b1a);
 part(globe,u,2.088,zc+.017,.347,.489,.31,lit,52);
 part(globe,u,2.235,zc+.046,.418,.152,.286,lit,52);
 part(globe,u,h-.113,zc+.068,.114,.222,.129,face,52);
 part(jaw,u+lean*.288,h,zc+.073,1,1,1,face,52,qy(lean*4.217));
 part(coiffure[variant%3],u+lean*.288,h,zc+.073,1,1,1,hair,52,qy(lean*4.217));
 if(variant===2)part(globe,u,h-.066,zc-.053,.192,.284,.137,hair,52);
 if(variant===5)part(globe,u,h+.089,zc+.07,.207,.096,.222,seat,52);
 if(variant===1||variant===3){
 part(globe,u+s*.123,2.148,zc+.236,.115,.112,.219,lit,52,euler(-.447,0,0));
 part(cube,u+s*.125,2.201,zc+.343,.078,.126,.022,scale(frost,.112),1,euler(-.48,0,0))
 }
 }
 }
 part(coachTop,0,2.987,0,1,1,1,coat===0xe3dccb?rgb(0xd2c6af):rgb(0x9ca0a7),9);
 if(coat===0xe3dccb){
 for(let sign of [-1,1]){
 const spans=sign>0?[[-4.095,4.023]]:[[-3.118,-2.272],[-.963,3.167]];
 for(let [start,end] of spans){
 const u=(start+end)*.5;
 part(cube,sign*1.111,.619,u,.033,.204,end-start,rgb(0x8e4826),9);
 part(cube,sign*1.113,.776,u,.035,.056,end-start,rgb(0xe3a544),9);
 part(cube,sign*1.111,1.399,u,.021,.037,end-start,rgb(0x8e7362),9)
 }
 }
 }
 part(coachHatch,0,3.212,-1.028,1,1,1,anodized,9);
 for(let u of [-1.624,-.469]){
 part(pipe,0,3.351,u,.859,.053,.859,charcoal,9);
 part(pipe,0,3.382,u,.383,.071,.383,anodized,9);
 for(let k=0;k<6;k++)part(cube,0,3.384,u,.821,.023,.024,anodized,9,qy(PI*k/6))
 }
 part(cube,0,3.147,2.181,1.083,.053,.979,anodized,9);
 part(cube,0,3.179,2.181,.917,.058,.809,charcoal,9);
 for(let r=-3;r<=3;r++)part(cube,0,3.217,2.181+r*.094,.892,.033,.026,anodized,9);
 for(let s of [-1,1])for(let j=0;j<8;j++){
 part(cube,s*(w*.5-.016),2.23,-4.36+j*1.09,.13,1.23,.076,stone,9);
 if(s>0||j!==7&&j!==2){
 const z=-3.815+j*1.09;
 part(sheet,s*1.106,2.236,z,1.052,1.057,1,rgb(0x1b2731),51,qy(s*PI*.5),i+j*2.13);
 part(cube,s*1.111,2.576,z,.047,.037,1.057,charcoal,9);
 part(cube,s*.928,2.624,z,.077,.036,1.048,scale(frost,.068+.049*sin(2.21*i+j*.978)),1);
 part(cube,s*1.102,1.751,z,.063,.169,1.043,charcoal,9);
 trafficProbe.coachWindows++
 }
 part(cube,s*1.109,1.57,-3.815+j*1.09,.05,.098,1.079,rgb(0xdfb885),0)
 }
 for(let s of [-1,1]){
 part(cube,s*(w*.5-.016),2.23,4.36,.135,1.23,.078,stone,9);
 part(cube,s*1.011,2.19,4.24,.268,.075,.063,body,9);
 }
 part(cube,0,2.68,l*.5-.014,1.71,.284,.095,rgb(0x151318),9);
 for(let d=-6;d<=6;d++)part(cube,.112*d,2.682,4.727,.069,.076+.038*cos(d*5.731+i),.042,[.912,.261,.035],1);
 }else{
 part(chassis,0,.228,0,w,.985,l,body,9);
 part(wagon?estate:cabin,0,.89,-.115,w*.951,h,l*.796,body,33,wagon?1:0,seed);
 part(carRoof,0,.866+h*.51,wagon?-.283:-.115,w*(wagon?.769:.728),.099,l*(wagon?.506:.437),body,9);
 if(taxi){part(cube,0,.971+h*.51,.094,.761,.135,.23,rgb(0x839795),9);
 part(cube,0,.98+h*.51,.206,.65,.072,.012,[.189,.724,1.057],1);
 part(cube,0,.98+h*.51,-.029,.688,.063,.034,[.126,.544,.65],1);
 for(let s of [-1,1]){
 part(cube,s*.491*w,.708,.014,.044,.072,l*.579,rgb(0x343537),9);
 for(let k=0;k<8;k++)part(cube,s*.509*w,.705,.671-.174*k,.025,.063,.085,rgb(0xdeb65e),9)
 }
 }
 if(wagon)for(let s of [-1,1])part(cube,s*.566,.953+h*.51,-.23,.057,.094,l*.404,rgb(0x595755),9);
 part(cube,0,.51,l*.472,w*.56,.206,.072,rgb(0x171822),9);
 part(cube,0,.394,l*.481,w*.39,.048,.067,stone,9);
 part(cube,0,.52,l*.485,.504,.168,.058,rgb(taxi?0xa69236:0x21498a),9);
 part(cube,0,.44,-l*.462,.46,.156,.113,rgb(0x314b85),9);
 for(let s of [-1,1]){
 
 part(cube,s*w*.496,.761,.1,.044,.048,.183,rgb(0x9b9695),9);
 part(cube,s*w*.496,.761,-1.07,.044,.048,.183,rgb(0x9b9695),9);
 part(cube,s*w*.493,.414,0,.044,.059,l*.485,stone,9);
 
 part(cube,s*w*.444,.895,-.08,.097,.068,l*.615,stone,9);
 part(cube,s*.747,.955,.74,.358,.09,.065,body,9);
 }
 }
 for(let s of [-1,1]){
 for(let axle of [-1,1]){
 part(tire,s*(w*.5-.077),rad,axle*l*.299,rad*2,.225,rad*2,rgb(0x14141b),0,turnWheel);
 part(tire,s*(w*.5+.042),rad,axle*l*.299,rad*1.26,.036,rad*1.26,rgb(0x989a9d),32,turnWheel,abs(speed)/rad)
 }
 part(cube,s*(bus?1.163:.897),bus?2.2:1,bus?4.28:.73,.22,.103,.19,body,9);
 const brake=.72+.314*seed,dipped=.39+.68*seed;
 part(cube,s*.611,.731,l*(bus?.5:.435),.369,.126,.218,scale(seed<.28?pearl:frost,dipped),1);
 if(!bus)part(cube,s*.784,.718,l*.397,.072,.104,.293,scale(pearl,dipped*.16),1,euler(0,-s*.656,0));
 part(cube,s*.63,.74,-l*(bus?.5:.432),.412,.128,.29,scale([4.69,.038,.006],brake),1);
 let run=abs(speed)*.078+.22;
 part(sheet,s*.63,.739,-l*(bus?.5:.444)-run*.5,.21,run,1,[2.41,.019,.003],26,euler(-PI*.5,0,0));
 part(sheet,s*.63,.735,-l*(bus?.5:.444)-run*.5,run,.16,1,[1.43,.017,.004],26,qy(PI/2),1);
 part(sheet,s*.61,.039,-l*.5-.98,.82,2.58,1,scale([.37,.007,.003],brake),26,euler(-PI*.5,0,0));
 }
 part(sheet,0,.044,0,2.47,l*1.19,1,[.001,.001,.003],16,euler(-PI*.5,0,0));
 part(sheet,0,.068,l*.5+3.33,3.45,6.95,1,[.171,.23,.32],17,euler(-PI*.5,0,0));
 fleet.push({start,i,plan,span,bridge,brakeParts})
 }
 }
 const plans=new Set(fleet.map(row=>row.plan));
 if(trafficProbe.bounds.bus[1]>4.835||trafficProbe.bounds.car[1]>2.545)throw Error("Vehicle exceeds the lane reservation");
 const bins=[...roads.bins.keys()],g=roads.finish(),objs={},initial={},signalBuffers={};
 g.children.forEach((o,i)=>{
 if(o.userData.kind===1||o.userData.kind===26){
 signalBuffers[bins[i]]=o.geometry.attributes.pigment;
 signalBuffers[bins[i]].setUsage(T.DynamicDrawUsage)
 }
 objs[bins[i]]=o.instanceMatrix;initial[bins[i]]=o.instanceMatrix.array.slice();o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage)});
 motion.push(t=>{
 for(let plan of plans){
 plan.s=plan.shift(t);plan.previous=plan.shift(t-.185);plan.next=plan.shift(t+.185)
 }
 for(let {start,i:id,plan,span,bridge,brakeParts} of fleet){
 const raw=plan.at(id,t,plan.s),back=plan.at(id,t-.185,plan.previous),forward=plan.at(id,t+.185,plan.next);
 const deceleration=-plan.side*(forward+back-2*raw)/(.185*.185);
 const intensity=.341+1.146*smooth(.103,.934,deceleration);
 for(let [key,index,pigment] of brakeParts){
 const a=signalBuffers[key].array;
 for(let j=0;j<3;j++)a[index*3+j]=pigment[j]*intensity
 }
 let u=((raw%span+span)%span)-(bridge?-trafficProbe.bridgeLo:span*.5);
 const F=bridge?null:curveAt(u);
 for(let [m,i,x,z,center] of start){
 let a=objs[m].array,k=i*16;
 if(bridge){a[k+14]=z+u;continue}
 const {z:base,c,s}=F,init=initial[m];
 a[k+12]=u+c*x+s*(z-center);
 a[k+14]=base+center-s*x+c*(z-center);
 for(let j=k;j<k+12;j+=4){
 a[j]=c*init[j]+s*init[j+2];a[j+2]=c*init[j+2]-s*init[j];
 }
 }
 }
 for(let o of Object.values(objs))o.needsUpdate=true;
 for(let o of Object.values(signalBuffers))o.needsUpdate=true
 })
}
