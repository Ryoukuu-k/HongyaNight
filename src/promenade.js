
// 3e. The curved dining aprons are measured from the existing granite bay
// grid. They never cross the new low water walk or extend the far shoreline.
// Separate batches let the route audit measure real foot contacts and posts.
const terraceData={slices:[],piers:[],visitors:[],tables:[],counter:[],glow:[],lanterns:0};
function waterfrontPromenade(){
 const save=rng;rng=432863;
 const slab=new Batch('滨江上廊 · 圆角露台与承托');
 const b=new Batch('滨江上廊 · 挑檐和店面'),f=new Batch('滨江上廊 · 铜栏和层架');
 const people=new Batch('临江露台 · 看江人群');
 const slate=rgb(0x4b4647),warmStone=rgb(0x857469),gilt=rgb(0x816746),ink=rgb(0x292b33),steel=rgb(0x46515e);
 const teak=rgb(0x6d4431),jade=rgb(0x444b36),blue=[.05,.452,1.267],aqua=[.157,.779,1.121],violet=[.436,.089,1.46],scarlet=[1.773,.039,.016],linen=[1,.69,.391];
 const y=2.74,z0=27.87,bay=5.21,L=-2*bay,H=15*bay;
 // The offsets are intentionally irregular. Each component is an offset
 // from the cross beam at the front of the existing lower storey.
 const rounds=[[-5.7,5.74,1.16],[6.23,5.714,2.285],[17.469,7.47,2.938],[30.593,7.371,3.774],
 [45.692,7.842,3.269],[60.72,7.617,2.876],[72.154,5.676,1.294]];
 const outer=x=>{
 let dz=0;
 for(let [center,R,amplitude] of rounds){
 const t=abs(x-center)/R;
 if(t>=1)continue;
 const circle=sqrt(max(0,1-t*t*.972));
 dz=max(dz,amplitude*circle*smooth(0,.153,1-t))
 }
 return 30.635+dz*smooth(L,L+2.2,x)*(1.-smooth(H-3.,H,x))
 };
 
 const rail=(a,c,glass=false,fluted=false)=>{
 const N=max(1,ceil(hypot(c[2]-a[2],c[0]-a[0])/.274));
 const point=(p,v)=>offset(p,0,v,0);
 for(let j=0;j<N;j++){
 const p=mid(a,c,j/N);
 if(!glass||!j)f.rod(point(p,-.041),point(p,1.058),!j||fluted?.043:.028,ink,9)
 }
 if(glass)f.ribbon(point(a,.12),point(c,.12),point(c,.989),point(a,.989),rgb(0x3b555c),47,.091);
 f.rod(point(a,1.041),point(c,1.041),.078,gilt,9,.073,pipe);
 f.rod(point(a,.111),point(c,.111),.046,steel,9);
 if(!glass)f.rod(point(a,.695),point(c,.695),.033,steel,9);
 };
 const grass=(x,y,z,w,d)=>{
 b.box(x,y+.284,z,w,.573,d,slate,12);
 b.box(x,y+.571,z,w+.086,.097,d+.067,gilt,9);
 b.box(x,y+.632,z,w-.081,.048,d-.072,jade,12);
 for(let k=-1;k<=1;k++){
 const u=x+k*.271*w;
 b.put(pipe,u,y+.799,z,.043,.421,.044,teak,9);
 for(let j=0;j<5;j++)f.put(sprayGeometry,u,y+.91,z,.727+.227*cos(k*1.39),.773+.296*sin(j*.48+u),.759,rgb(pick(0x364b3a,0x475b2b,0x446339)),5,euler(-.534,1.286*j,k*.393),(j+1)%4);
 }
 };
 // Combined mesh, no coincident top layers. All boundary vertices on a bay
 // use the identical samples, including the returns beside the older guard.
 const N=ceil((H-L)/.454);
 for(let j=0;j<N;j++){
 const a=mix(L,H,j/N),c=mix(L,H,(j+1)/N),m=(a+c)*.5;
 const z=outer(a),w=outer(c),A=[a,y,z],B=[c,y,w],X=[a,y,z0],Y=[c,y,z0];
 slab.ribbon(X,A,B,Y,rgb(0x716661),48,0,0,[0,0,0,1,1,1,1,0]);
 slab.ribbon(A,offset(A,0,-.394,0),offset(B,0,-.394,0),B,slate,12);
 slab.ribbon(offset(Y,0,-.394,0),offset(B,0,-.394,0),offset(A,0,-.394,0),offset(X,0,-.394,0),slate,12);
 if(j===0||j===N-1){
 const end=j===0?[X,A]:[Y,B];
 slab.ribbon(end[0],end[1],offset(end[1],0,-.394,0),offset(end[0],0,-.394,0),slate,12);
 rail(offset(end[0],0,0,-.281),end[1])
 }
 terraceData.slices.push([a,c,z,w]);
 rail(offset(A,0,0,-.102),offset(B,0,0,-.102),m>12&&m<49,j%19===0);
 const tint=m>34&&m<70?violet:m>1?aqua:linen;
 const fade=smooth(-13,11,m)*(1.-smooth(63,80,m));
 b.rod(offset(A,0,-.064,.001),offset(B,0,-.064,.001),.12,warmStone,12);
 if(sin(m*.73)+.61*cos(m*.171)>.263){
 b.rod(offset(A,0,-.238,.028),offset(B,0,-.238,.028),.048,scale(tint,.093*fade+.011),1)
 }
 if(j%8===2&&m>0&&m<70){
 const k=mid(A,B);
 b.box(k[0],y-.236,k[2]+.069,.153,.18,.181,ink,9);
 b.box(k[0],y-.295,k[2]+.178,.123,.065,.081,scale(tint,.717),1);
 emit(k[0],y-.423,k[2]+.277,tint,14.381*fade,5.552,-1)
 }
 }
 // A web beam returns each projecting pocket to the existing lower
 // colonnade. Even the longest brace stays above the walking envelope.
 for(let i=-2;i<=15;i++){
 let x=bay*i+.035,extent=outer(min(H,x));
 const lower=y-.438;
 if(extent>31.12){
 const a=[x,-.116,30.524],c=[x,lower,extent-.594];
 slab.rod(a,c,.267,steel,9,.27);
 slab.box(x,lower,30.377+(extent-30.38)*.5,.392,.299,extent-30.38,slate,12);
 slab.box(x,.083,30.474,.549,.551,.739,slate,12);
 terraceData.piers.push({x,extent,a,c})
 }
 }
 // The soffit has a narrow reveal along the blue and purple light wash.
 // Carry the beam to the front column line and use a mix of fitted shades.
 const lighting=[];
 for(let i=-2;i<15;i++){
 const x=(i+.5)*bay,z=27.361;
 const tint=[linen,aqua,blue,violet,blue,scarlet,aqua,blue,linen,blue,violet,aqua,scarlet,blue,aqua,blue,violet][i+2];
 const intensity=(.531+.494*pow(sin(.43*x+1.182),2))*smooth(-12,9,x)*(1.-smooth(59,84,x));
 const hidden=i===3||i===7||i===12;
 const width=hidden?2.08:3.714+.849*cos(i*1.714);
 const U=x+(hidden?.671:.232*cos(x));
 b.box(x,7.091,27.213,bay-.033,.371,1.073,steel,9);
 b.box(x,7.556,27.09,bay-.029,.747,.451,rgb(0x4e484d),12);
 b.box(U,6.862,z+.478,width+.134,.311,.553,ink,9);
 b.box(U,6.798,z+.773,width,.163,.089,scale(tint,.063+.123*intensity),1);
 b.box(x,7.269,z+.024,bay-.023,.057,.289,gilt,9);
 b.box(x,7.91,z+.016,bay-.061,.063,.231,scale(blue,.069+.183*intensity),1);
 b.box(x-bay*.5,7.386,z+.021,.089,1.097,.244,ink,9);
 const hue=scale(tint,.027+intensity*(hidden?.201:.987));
 const lightPos=[x,6.51,28.125];
 emit(...lightPos,hue,53.837,5.471,-1);
 emit(x,6.842,27.826,i>5?violet:blue,24.566*intensity,4.446,1);
 const interior=tint===scarlet||tint===violet?blue:tint;
 emit(x,5.768,27.343,interior,61.172*intensity,4.561,-1);
 if(x> -4&&x<50&&!hidden){
 const tone=i%3===2?[.292,.731,1.487]:[.518,.861,1.36];
 const S=(i%2?-1:1),post=x+S*2.139;
 b.box(post,6.376,27.942,.153,1.316,.759,steel,9);
 b.box(post,6.032,28.177,.199,.554,.313,bronzeBeam(),9);
 b.box(post,6.006,28.376,.122,.443,.116,scale(tone,1.177),1);
 emit(post,5.892,28.617,tone,19.939,3.51,-1);
 }
 lighting.push(new T.Vector4(x,...hue));terraceData.glow.push([x,...hue]);
 for(let s of [-1,1]){
 const k=x+s*1.541;
 b.put(pipe,k,6.642,z+.374,.214,.264,.213,steel,9);
 b.put(pipe,k,6.499,z+.374,.162,.051,.167,scale(interior,.677*intensity),1);
 }
 }
 U.shopPools={value:lighting};


 // Small groups of lacquered lanterns hang directly from the outer beam.
 // Keep the lower portion of the corridor open and leave dark groups of bays.
 for(let i of [0,4,5,8,9,11,13]){
 const n=i===0||i===5||i===13?2:3;
 const x=bay*(i+.5),hang=6.317;
 for(let j=0;j<n;j++){
 const X=x+(j-(n-1)*.5)*1.068;
 const C=28.779+.132*cos(i*1.341);
 const Z=28.263;
 b.box(X,6.476,Z,.102,.134,1.603,bronzeBeam(),9);
 b.box(X,6.771,27.534,.121,.627,.173,steel,9);
 b.put(pipe,X,6.355,C,.042,.393,.042,steel,9);
 lantern(b,X,hang,C,i%3===0?.376:.453,X+.381*j,j===1?.136:0);
 terraceData.lanterns++;
 }
 }
 function bronzeBeam(){return rgb(0x695441)}
 const reserved=[];
 // The rails occupy the outer edge. The host stations are grouped in the
 // deepest bays and leave the inner, uninterrupted walk open along the shops.
 for(let [i,[x,R]] of rounds.entries()){
 
 const front=outer(x)-1.089;
 const tone=i===5||i===2?scarlet:i===4||i===1?blue:linen;
 if(i===1||i===3||i===6){
 const U=x-1.281,Z=front-.358;
 b.box(U,y+.476,Z,2.282,.953,.823,teak,2);
 b.box(U,y+.955,Z,2.413,.117,.942,warmStone,12);
 b.box(U,y+.781,Z+.429,2.12,.223,.093,scale(tone,.226),1);
 for(let j=0;j<9;j++){
 const X=U+(j-4)*.222;
 if(j%4!==2)caddy(f,X,y+1.013,Z,.182,.176+.086*sin(j*1.53),j*4+i);
 f.box(X,y+.372,Z+.413,.106,.574,.057,steel,9)
 }
 for(let s of [-1,1]){
 const xx=U+s*.955;
 b.put(pipe,xx,y+1.361,Z-.311,.062,1.863,.062,ink,9);
 b.box(xx,y+2.156,Z-.037,.096,.121,.771,steel,9);
 }
 b.box(U,y+2.344,Z-.013,2.533,.175,1.17,steel,9);
 b.box(U,y+2.246,Z+.521,2.477,.116,.184,scale(tone,.773),1);
 emit(U,y+2.044,Z+.294,tone,7.487,3.576,-1);
 emit(U+.927,y+1.931,Z+.196,[.141,.647,1.329],21.365,3.663,-1);
 for(let side of [-1,1]){
 const u=U+side*1.008;
 f.box(u,y+1.562,Z-.287,.074,.902,.057,scale(i===3?aqua:blue,.51),1);
 emit(u,y+1.667,Z+.026,i===3?linen:aqua,4.116,2.689,-1)
 }
 terraceData.counter.push([U,y,Z,2.413,.941]);
 reserved.push([U,Z,1.312,.603])
 }else{
 const U=x+1.346,Z=front-.247;
 grass(U,y,Z,1.989,.698);
 reserved.push([U,Z,1.162,.517])
 }
 if(i===0)continue;
 const side=(i===1||i===3||i===6)?1:-1;
 const U=x+side*1.5,Z=front-.687;
 b.put(pipe,U,y+.031,Z,.633,.082,.633,steel,9);
 b.put(pipe,U,y+.524,Z,.091,.958,.091,steel,9);
 b.put(pipe,U,y+1.012,Z,1.09,.119,1.09,teak,2);
 b.put(pipe,U,y+1.061,Z,1.084,.041,1.084,bronzeBeam(),9);
 for(let m=0;m<3;m++){
 const q=m*2.094;
 caddy(f,U+cos(q)*.29,y+1.081,Z+sin(q)*.297,.163,.192,5*i+m)
 }
 terraceData.tables.push([U,y,Z]);reserved.push([U,Z,.627,.627]);
 f.put(pipe,U,y+1.186,Z,.057,.233,.057,steel,9);
 f.put(pipe,U,y+1.311,Z,.141,.138,.141,scale(i%2?linen:aqua,.843),1);
 f.put(pipe,U,y+1.386,Z,.163,.034,.162,bronzeBeam(),9);
 emit(U,y+1.441,Z+.047,i%2?linen:aqua,4.28,2.347,-1);
 }
 function postPerson(x,z,angle){
 if(z<=29.631||z>outer(x)-.591)return;
 if(reserved.some(([u,v,w,d])=>abs(u-x)<w+.306&&abs(v-z)<d+.326))return;
 if(terraceData.visitors.some(([u,v,r])=>hypot(x-u,z-r)<.753))return;
 const n=pedestrians.length;
 crowd(people,x,y,z,random(.843,1.056),angle);
 if(pedestrians.length>n)terraceData.visitors.push([x,y,z,angle])
 }
 for(let [i,[x,R]] of rounds.entries()){
 const z=outer(x);
 const groupN=[3,7,5,9,6,8,3][i];
 for(let j=0;j<groupN*3;j++){
 const u=x+random(-.691,.691)*R;
 const at=outer(u)-random(.721,2.48);
 postPerson(u,at,random(-1.268,1.621)+(j%5===0?PI:0))
 }
 }
 // A few chairs and planters define quieter gaps. Keep projected visitors
 // away from the service strip, cabinet corners and the outer rail.
 for(let i=0;i<28;i++){
 const x=random(1.58,68.203);
 postPerson(x,29.91+.748*random(),1.312+random(-1.237,1.692))
 }
 terraceData.plates=slab.finish();b.finish();f.finish();people.finish();rng=save
}

