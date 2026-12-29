// A local interpretation of the cliff between the lower road and the upper old town.
// Retain the footprint of the previous neighbourhood: exchange seven infill parcels for
// a winding path, weathered ledges, lookouts, and the short surviving wall above the trees.
const cliffData={removed:[],runs:[],terraces:[],wall:[],support:[]};
function cliffReserve(x,z,extra=0){
 const r=bend(x)-z;
 return x> -220-extra&&x< -149+extra&&r>18-extra&&r<66+extra||
 x> -199-extra&&x< -166+extra&&r>1-extra&&r<19+extra
}
function openCliff(){
 belt.lots=belt.lots.filter(p=>{
 const swap=(p.row===1||p.row===2)&&p.x> -219&&p.x< -148||p.row===0&&abs(p.x+188)<4;
 if(swap)cliffData.removed.push({x:p.x,z:p.z,w:p.w,d:p.d});
 return !swap
 });
}
function cliffFoot(b,x,z,y,top){
 const h=min(.417,top-y-.293);
 if(h<.055)return;
 const footprint=rgb(0x766756);
 b.put(pipe,x,y-.283+h*.5,z,.538,h+.571,.538,footprint,12);
 b.put(pipe,x,y+h+.022,z,.379,.081,.379,ebony,9);
 for(let s of [-1,1])b.put(pipe,x+s*.144,y+h+.077,z,.039,.059,.039,brass,9)
}
function cliffPark(){
 const state=rng;rng=339042;
 const b=new Batch('临崖步道 · 竹木栈桥与石阶'),f=new Batch('临崖步道 · 立柱与斜撑');
 const start=cityLaneAt(-173,0),middle=cityLaneAt(-158,1),last=cityLaneAt(-184,2);
 const from=(p,side)=>[p[0],bend(p[0])-p[2]+side*p[3],p[1]];
 function station(x,r,lift=.85){
 let z=bend(x)-r,y=max(...[-1.64,0,1.64].flatMap(dx=>[-1.64,0,1.64].map(dz=>shoreHeight(x+dx,z+dz,true))));
 return [x,r,y+lift]
 }
 const lower=[from(start,1),station(-173,24,1.18),station(-195.7,26.67,1.768),station(-215.4,24.1,2.955),station(-215.4,31.3,1.29),station(-193.3,34.48,1.55),station(-158,32.183,1.885),from(middle,-1)];
 const upper=[from(middle,1),station(-158,46.62,.55),station(-187.37,45.91,2.22),station(-209.67,48.92,1.876),station(-209.67,56.33,1.123),station(-196.43,54.88,1.45),station(-184,57.06,1.05),from(last,-1)];
 const stoneWall=rgb(0x554537),rail=rgb(0x603020),pine=rgb(0x936241),pillar=rgb(0x373337);
 const G=([x,r,y])=>[x,y,bend(x)-r];
 for(let [index,route] of [lower,upper].entries()){
 let pts=route.map(G);
 const dimensions=id=>[[2,3,5].includes(id)?(id===2&&index?4.512:id===3?3.557:3.906):(id===4?3.35:2.72),id===4?3.217:id===3?2.906:2.68];
 for(let j=1;j<pts.length-1;j++){
 const [x,y,z]=pts[j],[bayW,bayD]=dimensions(j);
 b.box(x,y-.231,z,bayW,.462,bayD,stoneWall,12);
 for(let side of [-1,1]){
 let u=x+side*(bayW*.5-.331),v=z+.826,base=shoreHeight(u,v,true)-.61;
 cliffData.support.push({site:'landing',id:b.put(pipe,u,(base+y)*.5,v,.253,y-base,.249,pillar,9),kind:9,head:y});
 cliffFoot(b,u,v,base+.61,y);
 b.rod([u,y-.329,v],[u,y-.961,z-1.402],.163,rail,38);
 }
 cliffData.terraces.push({index,j,x,y,z,bayW,bayD})
 }
 for(let j=1;j<pts.length;j++){
 const a=pts[j-1],v=pts[j],d=hypot(v[0]-a[0],v[2]-a[2]);
 const seat=id=>min(dimensions(id)[0]*.5*d/max(.0001,abs(a[0]-v[0])),dimensions(id)[1]*.5*d/max(.0001,abs(a[2]-v[2])))-.016;
 const start=j===1?0:seat(j-1),end=j===pts.length-1?0:seat(j),usable=d-start-end;
 const count=max(2,ceil(usable/.359),ceil(abs(v[1]-a[1])/.164));
 const q=qy(atan2(a[2]-v[2],v[0]-a[0])),run=usable/count;
 const across=V(0,0,1).applyQuaternion(q);
 const units=[];
 for(let k=0;k<count;k++){
 let [x,,z]=mid(a,v,(start+(k+.5)*run)/d);
 const bed=max(...[-1.16,0,1.16].map(s=>shoreHeight(x+across.x*s,z+across.z*s,true)));
 let y=mix(a[1],v[1],(k+1)/(count+1));
 units.push({x,z,y:max(y,bed+.116),bed})
 }
 for(let i=count-2;i>=0;i--)units[i].y=max(units[i].y,units[i+1].y-.179);
 for(let i=1;i<count;i++)units[i].y=max(units[i].y,units[i-1].y-.179);
 let delta=max(abs(units[0].y-a[1]),abs(units.at(-1).y-v[1]));
 let lastRail=[];
 const cycle=[15,19,13,21,17][(j+index*3)%5],lampBias=(.742+.24*cos(j*1.73+index));
 for(let k=0;k<count;k++){
 const {x,y,z,bed}=units[k];
 const idx=b.box(x,y-.128,z,run+.003,.256,2.34,abs(v[1]-a[1])>.821?stoneWall:pine,abs(v[1]-a[1])>.821?12:38,.245,k*.071,q);
 units[k].idx=idx;units[k].kind=abs(v[1]-a[1])>.821?12:38;
 for(let s of [-1,1]){
 let X=x+s*across.x*1.084,Z=z+s*across.z*1.084;
 if(k%9===3||k===0||k===count-1){
 const floor=shoreHeight(X,Z,true)-.641;
 cliffData.support.push({site:'path',id:b.put(pipe,X,(y+floor)*.5,Z,.178,y-floor,.181,pillar,9),kind:9,head:y});
 cliffFoot(b,X,Z,floor+.641,y);
 const edge=offset([x,y-.148,z],-s*.621*across.x,0,-s*.621*across.z);
 f.rod([X,y-1.389,Z],edge,.119,rail,38)
 }
 if(k%3===0||k===count-1)f.box(X,y+.497,Z,.107,1.134,.11,rail,38,.279,0,q);
 else f.box(X,y+.503,Z,.041,1.017,.042,rail,38,.274,0,q);
 let point=[X,y+1.038,Z];
 let t=s===1?1:0;
 if(k){
 f.rod(lastRail[t],point,.113,rail,38);
 f.rod(offset(lastRail[t],0,-.819,0),offset(point,0,-.819,0),.076,rail,38);
 f.rod(offset(lastRail[t],0,-.128,0),offset(point,0,-.128,0),.041,scale(amber,(.07+.169*smooth(-.54,.875,sin(k*.218+j*.983)+.41*sin(.413*k)))*lampBias),1);
 f.rod(offset(lastRail[t],0,-1.218,0),offset(point,0,-1.218,0),.184,pillar,9)
 }
 lastRail[t]=point;
 if((k===1||k%cycle===floor(cycle*.674)&&k<count-3)&&s===(across.z>0?1:-1)){
 const strength=lampBias*(k===1?.981:.611+.232*cos(k*1.67));
 b.put(pipe,X,y+.916,Z,.125,1.931,.125,rail,38);
 b.put(pipe,X,y+1.941,Z,.236,.348,.236,scale(k===1?pearl:honey,.374*strength),1);
 b.box(X,y+2.146,Z,.39,.085,.39,districtIron,9);
 emit(X,y+1.825,Z+.07,[1,.443,.128],10.219*strength,4.125,-1)
 }
 }
 if(k%5===0)b.box(x,y+.009,z,.046,.029,1.97,scale(honey,.149),1,0,0,q)
 }
 cliffData.runs.push({index,j,from:a,to:v,count,run,delta,units,extent:d,start,end,across:across.toArray()})
 }
 }
 cliffData.structure=b.g;cliffStones(b,f);rockGardens(f);cliffLandings(b,f);gardenWindows(b,f);b.finish();f.finish();rng=state
}

// Irregular concave rock bands, backed into the original terrain behind each path.
// Branch bases and stone courses follow the same triangulation as the neighbourhood.
function cliffStones(b,f){
 const shade=[0x545049,0x61554a,0x494940,0x433f35,0x475045],green=[0x476244,0x506949,0x6e743a,0x5d7439];
 const points=[[-199,-178,5.8,15.71],[-216.1,-161.48,34.568,39.87],[-206.6,-159.9,49.964,54.815]];
 for(let [j,[left,right,foot,rim]] of points.entries()){
 let cols=ceil((right-left)/2.41),rows=9,last;
 for(let i=0;i<=cols;i++){
 const x=left+(right-left)*i/cols;
 const lo=shoreHeight(x,bend(x)-foot,true)-1.043;
 const hi=shoreHeight(x,bend(x)-rim,true)+.341;
 const stress=.831*sin(i*1.032+j)+.58*sin(i*4.067+.216);
 const line=[];
 for(let k=0;k<=rows;k++){
 let v=k/rows,taper=sin(PI*v)*min(1,min(i,cols-i)*.84);
 const X=x+random(-.397,.397)*taper;
 const y=mix(lo,hi,v)+random(-.273,.28)*taper;
 const R=mix(foot+.51,rim,v)-(j===0?1.4:2.419)*taper+(.51*stress+.451*cos(k*2.96+j)+random(-.306,.271))*taper;
 line.push([X,y,bend(X)-R])
 }
 if(last)for(let k=0;k<rows;k++){
 const tone=rgb(pick(...shade),.75+.29*cos(k*1.55));
 b.ribbon(last[k],line[k],line[k+1],last[k+1],tone,6);
 const p=mid(last[k],line[k]);
 if(k%2===0&&i>1&&i<cols&&k>1){
 crag(b,p[0],p[1]-.066,p[2]-.376,random(.841,1.527),random(.587,1.33),random(.613,.877),rgb(pick(...shade)));
 if(random()>.49){
 let origin=offset(p,0,.13,-.167);
 let s=offset(p,.08,-.299,.485);b.rod(origin,s,.041,chestnut,38);
 for(let t=0;t<6;t++){
 let q=offset(s,.291*sin(t*2.189),-.276*t,.03*t);
 if(t)f.rod(offset(s,.291*sin((t-1)*2.189),-.276*(t-1),.03*(t-1)),q,.023,jade,2);
 f.put(sprayGeometry,...q,.942,1.002,.853,rgb(pick(...green)),5,euler(-.34,t*.826,.461*cos(t)),(i+t)%4)
 }
 }
 }
 }
 if(i%3===1){
 let p=line[3];emit(p[0],p[1]-.19,p[2]+1.119,j===0?[.44,.55,.463]:[.89,.54,.21],36.52,7.8,1)
 }
 last=line;
 }
 for(let k=0;k<cols-1;k++){
 const X=left+1.311+(right-left-2.622)*k/(cols-1);
 const R=rim-.779-.346*cos(5.34*k),Z=bend(X)-R;
 let y=shoreHeight(X,Z,true);
 if(k%4===1||k%7===0)tree(b,X,y-.416,Z,random(3.11,6.491),true);
 else for(let s of [-1,1])b.put(sprayGeometry,X+.321*s,y+.619,Z,2.5,2.31,2.33,rgb(pick(...green)),5,euler(-.38,k+s*.89,s*.24),k%4);
 }
 }
 // A fragment of the old masonry wall below the upper ridge.
 let previous;
 for(let j=0;j<43;j++){
 let x=-214.685+j*1.172,r=60.111+.69*sin(x*.273),z=bend(x)-r;
 if(abs(x+184)<1.878){previous=null;continue}
 let floor=shoreHeight(x,z,true),h=floor+2.406+.582*sin(x*.21);
 if(previous){
 h=max(previous-.31,min(previous+.31,h))
 }
 previous=h;
 b.box(x,(h+floor-1.287)*.5,z,1.178,h-floor+1.287,1.26,rgb(0x675d4d),12);
 b.box(x,h+.092,z,1.181,.256,1.386,rgb(0x958162),12);
 if(j%2===0)b.box(x,h+.494,z+.273,.956,.648,.718,rgb(0x786249),12);
 if(j%5===1){
 b.box(x,h-.709,z+.686,.228,.136,.22,scale(pearl,.171),1);
 emit(x,h-.738,z+.937,[1,.578,.189],12.267,4.474,-1)
 }
 cliffData.wall.push({x,z,h})
 }
}
function cliffLandings(b,f){
 const old=rng;rng=613337;
 for(const {index,j,x,y,z,bayW,bayD} of cliffData.terraces){
 const s=(j===3||j===4)?-1:1;
 const edge=x+s*(bayW*.5-.167);
 // Outer corner on the landings with a continuous side rail, away from the path.
 if(j===3||j===4){
 b.box(edge,y+1.066,z,.147,.142,bayD-.049,chestnut,2);
 b.box(edge,y+.383,z,.129,.085,bayD-.091,chestnut,2);
 for(let k=-3;k<=3;k++)b.box(edge,y+.538,z+k*.394,.086,1.119,.09,chestnut,2);
 }
 if(![2,5].includes(j))continue;
 let W=bayW-.071,front=z+2.904;
 b.box(x,y-.186,z+1.983,W,.371,1.903,chestnut,2);
 b.box(x,y-.212,front,W+.285,.299,.244,ebony,2);
 for(let i=0;i<14;i++){
 b.box(x-W/2+(i+.5)*W/14,y-.028,z+2.044,W/14-.019,.083,1.709,rgb(0x834224),38,.219,.047*i)
 }
 for(let side of [-1,1]){
 let X=x+side*(W*.5-.263);
 const bed=shoreHeight(X,front-.231,true)-.631;
 cliffData.support.push({site:'lookout',id:b.put(pipe,X,(y+bed)/2,front-.231,.219,y-bed,.219,ebony,2),kind:2,head:y});
 cliffFoot(b,X,front-.231,bed+.631,y);
 b.rod([X,y-1.349,z+.917],[X,y-.114,front-.274],.114,chestnut,2);
 b.box(X,y+.589,z+2.129,.104,1.185,.11,brass,14);
 b.box(X,y+1.108,z+2.014,.091,.134,1.705,chestnut,2);
 for(let a=0;a<4;a++)b.box(X,y+.581,z+1.438+a*.371,.073,1.191,.077,brass,14);
 b.put(pipe,X,y+1.178,front-.213,.116,2.557,.118,chestnut,2);
 b.box(X,y+2.422,front-.145,.17,.131,.901,brass,14);
 lantern(b,X,y+2.4,front+.221,.515,X);
 }
 railing(b,f,x,y,front-.193,W-.421,j%2);
 if(index===0&&j===2){
 b.box(x,y+2.618,front-.221,W-.078,.235,.351,ebony,2);
 b.box(x,y+2.639,z+1.833,W+.317,.14,2.087,brass,14,0,0,euler(.152,0,0));
 for(let k=-2;k<=2;k++)b.box(x+k*.731,y+2.543,z+1.894,.106,.091,2.31,chestnut,2,0,0,euler(.152,0,0))
 }
 if(index===0&&j===5){
 for(let n=-3;n<=3;n++)b.box(x+n*.487,y+2.603,z+1.828,.101,.129,2.44,chestnut,2,0,0,euler(.07,0,0));
 for(let k=0;k<2;k++){
 let Z=z+1.014+k*1.606;
 b.box(x,y+2.526-.107*k,Z,W,.186,.156,ebony,2);
 if(!k)for(let s of [-1,1])b.box(x+s*(W*.5-.263),y+1.267,Z,.169,2.558,.158,chestnut,2);
 }
 }
 emit(x,y+1.598,z+2.224,[1,.46,.081],7.13,3.565,-1)
 }
 rng=old
}

// A low entrance court leaves the rock visible above it. Stair mouths remain unobstructed.
function gardenWindows(b,f){
 const old=rng;rng=173378;
 const x=-187.29,z=bend(x)-5.85,w=13.061;
 const groundY=(u,v)=>shoreHeight(u,v,true);
 let y=max(...[-6,-3,0,3,6].map(d=>groundY(x+d,z)))+.351;
 const col=rgb(0x815d48);
 b.box(x,y-1.412,z-1.76,w,2.824,7.806,stone,12);
 for(let j=0;j<3;j++){
 let xx=x+(j-1)*4.069;
 b.box(xx,y+1.741,z-1.221,4.118,3.54,2.782,ebony,2);
 b.box(xx,y+1.686,z+.194,3.741,2.696,.217,scale(j===1?warmShop:coldShop,.421),23,j===1?13:10,.478);
 for(let k=-2;k<=2;k++)b.box(xx+.749*k,y+1.719,z+.342,.096,2.956,.146,chestnut,2);
 b.box(xx,y+2.614,z+.399,3.881,.112,.13,chestnut,2);
 b.box(xx,y+.497,z+.357,3.997,.984,.492,col,12);
 b.box(xx,y+.949,z+.637,4.013,.139,.276,brass,14);
 for(let k=0;k<8;k++)caddy(f,xx-1.432+.41*k,y+1.018,z+.628,.229,.344+.117*cos(k*2.56),k+3*j);
 for(let d of [-1,1]){
 let X=xx+d*1.831;
 b.put(pipe,X,y+1.639,z+1.754,.22,3.421,.22,chestnut,2);
 b.rod([X,y+2.15,z+1.743],[X-d*.729,y+3.266,z+1.658],.115,chestnut,2)
 }
 b.box(xx,y+3.265,z+1.556,4.14,.31,.468,ebony,2);
 b.box(xx,y+3.084,z+1.754,3.159,.058,.164,scale(pearl,.364),1);
 emit(xx,y+2.861,z+1.791,[1,.494,.166],19.633,4.853,-1)
 }
 b.box(x,y+3.433,z-1.462,w+.283,.33,6.794,ebony,2);
 lean(b,f,x,y+3.57,z-1.658,w+.663,4.238,.946);
 courses(b,f,[x-w*.5-.332,y+3.57,z-5.417],[w+.663,0,0],[0,.946,3.759],w+.663,3.759);
 b.box(x,y+4.575,z-1.658,w+.865,.189,.19,brass,14);
 for(let i=0;i<4;i++){
 let H=y+.017-.141*i,Z=z+2.116+.307*i;
 b.box(x,H-.424,Z,8.051,.846,.314,stone,12)
 }
 for(let i=0;i<8;i++){
 let X=x+i*1.603-5.621;
 b.box(X,y+3.359,z+2.039,.149,.142,1.372,brass,14);
 lantern(b,X,y+3.382,z+2.514,.433,X)
 }
 for(let [X,R,H] of [[-197.562,7.85,8.06],[-177.47,9.414,7.963],[-195.233,13.237,10.953],[-191.123,16.27,6.317],[-184.61,15.54,7.83],[-180.226,14.512,8.66],[-209.39,36.26,9.611],[-194.482,36.351,11.65],[-178.537,36.284,8.24],[-167.2,36.597,7.629],[-166.74,52.38,8.991],[-201.08,52.825,10.178]]){
 const Z=bend(X)-R,base=groundY(X,Z);
 tree(b,X,base-.211,Z,H,true);
 emit(X,base+1.4,Z+1.583,[.633,.53,.219],33.97,7.425,1)
 }
 // Add shade, crevices and vines at the foot of the cliff, away from the boardwalk.
 for(let j=0;j<46;j++){
 const u=random(-212,-164),r=pick(36.442,52.54)+random(-.982,.936);
 const Z=bend(u)-r,h=groundY(u,Z),tip=[u,h+.771,Z+1.266];
 b.rod([u,h-.625,Z-.842],tip,.069,jade,2);
 for(let k=0;k<5;k++){
 let v=offset(tip,.293*sin(k*.81+u),-.378*k,.26*k);
 f.put(sprayGeometry,...v,1.187,1.68,1.439,rgb(0x416736),5,euler(-.63,random(-1.14,1.4),cos(k)*.34),k%4)
 }
 }
 rng=old
}

// The river-facing edge of each outcrop is defined in the free strip between two
// flights. Sample the two local axes, not the bounding box of the whole hill.
function rockGardens(f){
 const seed=rng;rng=347810;
 const b=new Batch('临崖步道 · 节理岩层'),out=cliffData.relief={slabs:0,roots:0,ledges:0,group:b.g};
 const tint=[0x675d4d,0x4e4a42,0x544d49,0x504b3e,0x3e4842];
 function between(index,x,upper){
 const sections=cliffData.runs.filter(t=>t.index===index&&t.j>=(upper?5:2)&&t.j<=(upper?6:3));
 for(let t of sections){
 const u=(x-t.from[0])/(t.to[0]-t.from[0]);
 if(u>=0&&u<=1)return mid(t.from,t.to,u)
 }
 }
 function border(level,X){
 if(level===4){
 const c=between(0,X,false),a=cityLaneAt(X,0);
 if(!c)return;
 const h=cliffData.terraces.some(v=>v.index===0&&v.j===2&&abs(X-v.x)<2.79);
 return {a,c,z0:a[2]-1.601,z1:c[2]+(h?3.41:1.61)}
 }
 if(level===5){
 const c=between(1,X,false),a=cityLaneAt(X,1);
 if(!c)return;
 const h=cliffData.terraces.some(v=>v.index===1&&v.j===2&&abs(X-v.x)<2.973);
 return {a,c,z0:a[2]-1.58,z1:c[2]+(h?3.341:1.58)}
 }
 if(level===2){
 const a=between(0,X,true),c=cityLaneAt(X,1);
 if(!a)return;
 return {a,c,z0:a[2]-1.58,z1:c[2]+1.58}
 }
 if(level===3){
 const c=cityLaneAt(X,0),z=bend(X)-10.648;
 return {a:[X,shoreHeight(X,z,true),z],c,z0:z,z1:c[2]+1.56}
 }
 const a=between(level,X,false),c=between(level,X,true);
 if(!a||!c)return null;
 let z0=a[2]-1.64,z1=c[2]+1.71;
 for(let p of cliffData.terraces){
 if(p.index!==level||abs(p.x-X)>p.bayW*.5+.92)continue;
 if(p.j>=5)z1=max(z1,p.z+([2,5].includes(p.j)?3.44:1.94));
 else z0=min(z0,p.z-1.84)
 }
 return {z0,z1,a,c}
 }
 for(const [level,centre,width,rise] of [
 [0,-209.2,8.75,2.79],[0,-200.22,6.78,3.21],[0,-186.672,8.87,3.88],[0,-177.634,6.77,2.35],
 [1,-204.81,5.98,2.95],[1,-190.381,6.204,3.89],[1,-185.52,2.284,2.59],
 [2,-207.611,10.47,4.18],[2,-201.688,6.728,3.7],[2,-186.338,8.91,2.36],[2,-173.412,11.6,4.75],
 [3,-194.52,7.19,5.2],[3,-187.35,9.95,4.47],[3,-180.66,5.47,4.65],
 [4,-189.1,6.87,2.327],[4,-180.32,6.97,2.31],[5,-196.77,10.728,3.566],[5,-178.133,10.518,3.744],[5,-166.114,7.37,4.138]
 ]){
 const cols=ceil(width/.64),profiles=[],twist=random(-.27,.144),bands=12;
 for(let i=0;i<=cols;i++){
 const u=i/cols,x=centre+width*(u-.5);
 const c=border(level,x);
 if(!c||c.z0-c.z1<.19)continue;
 const dz=c.z0-c.z1,bottom=shoreHeight(x,c.z0,true)-.73;
 const top=max(shoreHeight(x,c.z1,true)+.35,c.a[1]+rise+twist*(x-centre)+.42*cos(.991*x));
 const Y=top-bottom,ledge=pow(max(0,sin(PI*u)),.62);
 const row=[];
 // Undercut the darker seams. Close the landward and end faces below the
 // terrain to give each rock mass a real place to meet the existing mesh.
 for(let k=0;k<=bands;k++){
 let t=k/bands,lip=[.18,.24,.71,.74,.347,.42,.803,.904,.52,.446,.66,.71,.194][k];
 const z=mix(c.z1,c.z0,sat(.042+ledge*(lip*.843+.123*sin(x*1.16+1.32*t)+random(-.061,.069))));
 let y=mix(bottom,top,t)+.253*sin(.93*x+2.93*t)+random(-.066,.066);
 if(k===0)y=min(y,shoreHeight(x,z,true)-.843);
 row.push([x,y,z])
 }
 row.push([x,shoreHeight(x,c.z1,true)-.92,c.z1]);
 profiles.push(row);
 }
 let shades=Array.from({length:bands+1},(_,i)=>rgb(pick(...tint),[4,9].includes(i)?.577:random(.921,1.33)));
 for(let i=1;i<profiles.length;i++){
 const a=profiles[i-1],p=profiles[i];
 for(let k=0;k<=bands;k++){
 b.ribbon(a[k],p[k],p[k+1],a[k+1],shades[k],6);
 out.slabs++
 }
 }
 for(let side of [profiles[0],profiles.at(-1)])if(side){
 for(let k=0;k<bands;k++)b.ribbon(side[k],side[k+1],side.at(-1),side.at(-1),shades[k],6)
 }
 if(profiles.length<3)continue;
 out.ledges++;
 const p=profiles[floor(profiles.length*.53)][10];
 emit(p[0]-1.31,p[1]-1.29,p[2]+1.683,level>1?[.736,.707,.472]:[.91,.591,.353],level===2?41.96:level>=4?19.74:25.73,6.37,1);
 // Anchors touch the visible folded profile. Rootlets follow its fissures;
 // leave bare material between fans of leaves for a legible rocky silhouette.
 for(let m=0;m<3;m++){
 let j=floor((.23+.252*m)*profiles.length);
 let row=profiles[j],base=offset(row[10],0,-.011,-.117),branch=offset(row[11],.117,.018,.087);
 b.rod(base,branch,.121,rgb(0x46382a),0,.128,pipe);
 for(let s=0;s<3;s++){
 let a=branch,count=4+floor(random(1,6)),dir=pick(-1,1);
 for(let k=0;k<count;k++){
 let q=profiles[max(0,min(profiles.length-1,j+dir*floor(k*.41)))][10-k];
 const tip=offset(q,.147*sin(.8*k+.94*s),-.067,.058+.019*s);
 f.rod(a,tip,.074-.0057*k,rgb(0x403123),0,.079-.0059*k,pipe);
 if(k===1||k===4&&s===1||k===6&&s===0){
 for(let h=0;h<4;h++){
 const green=rgb(pick(0x364e27,0x54662c,0x516339,0x264737));
 f.put(sprayGeometry,...tip,random(1.091,1.99),random(1.22,2.079),1.32,scale(green,1.98),5,euler(-.397+random(-.416,.581),h*1.11,random(-.73,.844)),(h+k)%4)
 }
 }
 a=tip
 }
 out.roots++
 }
 }
 }
 b.weathered=.586;b.finish();rng=seed
}
