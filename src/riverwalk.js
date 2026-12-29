// 2b · Local riverfront, routed in the same coordinates as the masonry and quay.
// z is always an offset from the surveyed 6 m chord. y is a world-space elevation.
const waterEntries=[[-201,1],[-135,-1],[-49.495,1],[13.025,-1],[117,1],[177,-1],[237,-1]];
const waterLandings=[[-159,17],[-84,14],[5,23],[95,19],[146,27],[192,18],[249,15]];
const quayLine=(x,y,z)=>[x,y,curveAt(x).z+z],onDeck=-8.452;
const tideStats={entries:[],platforms:[],visitors:[],landings:[],gates:[],seats:0,boulders:0,lamps:0,posts:0,spans:[],treads:[]};
function balconyGap(b,f,x0,x1,h,z,height){
 const x=(x0+x1)*.5,w=1.225;
 tideStats.gates.push(x);
 for(let s of [-1,1]){
 const u=x+w*s,l=s===1?max(x0,x1):min(x0,x1),a=quayLine(u,h+height,z),c=quayLine(l,h+height,z);
 for(let d of [0,.68])b.rod(offset(a,0,-d,0),offset(c,0,-d,0),.076,districtIron,9);
 for(let k=0;k<=4;k++){
 const p=mid(a,c,k*.25);f.rod(p,offset(p,0,-height-.035,0),.054,districtIron,9)
 }
 b.put(pipe,a[0],a[1]+.092,a[2],.116,.236,.116,scale(pearl,.41),1)
 }
}
function waterEdge(x){
 const fade=smooth(-276,-228,x)*(1-smooth(261,309,x));
 let z=33.912+.49*sin(.064*x)+.638*sin(.029*x+.42);
 for(let [v,len] of waterLandings)z+=(.774+.42*sin(v*.091))*(1-smooth(len*.31,len*.81,abs(x-v)));
 for(let [v,s] of waterEntries)z=max(z,36.231-2.82*smooth(9.16,15.16,abs(x-v-s*6.18)));
 // Leave the low promenade outside the independently modelled mooring arcade.
 z=max(z,37.712-4.75*(1-smooth(20.5,29.11,x)*(1-smooth(95.65,108,x))));
 return mix(30.44,z,fade)
}
// Hold visitors on the slab recorded in the promenade survey. No loose
// figures on the cobbles. Each group is small and faces the bend in the river.
function quayParty(f,x,y,z,angle,size){
 const before=rng;rng=685997+round(x*164.712);
 for(let i=0;i<size;i++){
 const X=x+(.737+.19*abs(cos(.77*x)))*(i-(size-1)*.5),Z=curveAt(X).z+z+.11*sin(i*4.13);
 const count=pedestrians.length;
 crowd(f,X,y,Z,random(.861,1.04),angle+random(-.607,.607));
 if(pedestrians.length>count){
 tideStats.visitors.push([X,y,Z]);
 // The crowd routine already lays down a contact shadow at the sole.
 }
 }
 rng=before
}
function riverwalk(){
 const mark=rng;rng=253187;
 let b=new Batch('嘉陵江 · 低水步道与看江台地'),f=new Batch('观江台 · 仿石护缘与栏杆'),rubble=new Batch('消落带 · 湿砾与护脚');
 const ash=rgb(0x786e60),wall=rgb(0x655e52),trim=rgb(0x524e49),iron=rgb(0x36424a),timber=rgb(0x683d25);
 const steam=[.188,.547,.869],sun=[1,.48,.137],rose=[1,.068,.166];
 // End each reach on a common section. Keep the back of the platform sunk
 // into the old inspection ledge. Facades, steps and lamps use these same points.
 function slab(a,c,d,e,h,tone,back=true){
 const D=p=>offset(p,0,-h,0);
 b.ribbon(a,e,d,c,tone,12);
 b.ribbon(D(a),D(c),D(d),D(e),trim,12);
 b.ribbon(e,D(e),D(d),d,wall,12);
 if(back)b.ribbon(a,c,D(c),D(a),wall,12)
 }
 function fence(a,c,h=1.047,kind=0){
 const left=offset(a,0,h,0),right=offset(c,0,h,0);
 const length=hypot(c[0]-a[0],c[2]-a[2]),n=max(1,ceil(length/(kind===1?.363:.239)));
 f.rod(left,right,.073,kind===1?timber:iron,9,.086,pipe);
 f.rod(offset(a,0,.202,0),offset(c,0,.202,0),.048,iron,9);
 for(let j=0;j<n;j++){
 const p=mid(a,c,j/n),w=j%5===0?.074:.028;
 f.rod(offset(p,0,-.023,0),offset(p,0,h+.011,0),w,iron,9)
 }
 f.rod(c,right,.064,iron,9);
 if(kind===2)f.rod(offset(left,0,-.061,.024),offset(right,0,-.061,.024),.024,scale(steam,.263),1)
 }
 function pier(x,y,z,w){
 const p=quayLine(x,y,z);
 const bottom=LEVEL-2.7;
 b.box(x,(y+bottom)*.5,p[2],w,y-bottom,w*1.54,wall,12);
 b.box(x,y-.363,p[2],1.47*w,.52,w*2.071,ash,12);
 b.box(x,LEVEL+.19,p[2],1.313*w,.713,1.81*w,trim,12);
 tideStats.posts++
 }
 function lamp(x,y,z,tone,gain,cool=false){
 const p=quayLine(x,y,z);
 b.box(x,y,p[2],.306,.427,.234,iron,9);
 b.box(x,y+.011,p[2]+.126,.21,.228,.071,scale(tone,.758*gain),1);
 b.box(x,y+.198,p[2]+.063,.426,.111,.36,trim,9);
 emit(x,y-.116,p[2]+.412,tone,gain*(cool?22.3:16.645),5.352,-1);
 tideStats.lamps++
 }
 let mirrorCount=0;
 const notches=waterLandings.map(([c,w])=>[c-w/2,c+w/2]);
 const cuts=new Set([-276,309,...notches.flat()]);
 for(let x=-276;x<=309;x+=3)cuts.add(x);
 const xs=[...cuts].sort((a,c)=>a-c);
 const P=(x,h=0,d=0)=>quayLine(x,onDeck+h,waterEdge(x)+d);
 for(let i=1;i<xs.length;i++){
 const x=xs[i-1],u=xs[i],q=(x+u)/2,z=waterEdge(x),w=waterEdge(u),near=1-smooth(197,296,abs(q));
 const a=quayLine(x,onDeck,29.397),c=quayLine(u,onDeck,29.397);
 slab(a,c,P(u),P(x),.621,ash);
 tideStats.spans.push([x,u,z,w]);
 const recess=notches.some(([a,c])=>q>a&&q<c);
 const gain=near*(.742+.218*cos(q*.409)+.179*sin(q*.141));
 let cool=q>14&&q<89,colour=cool?pick(steam,[.541,.798,1.286],[.139,.343,1.2],[.439,.221,.967],rose):q>100&&i%4===0?steam:sun;
 if(!recess){
 if(near>.021)fence(P(x,.018,-.132),P(u,.018,-.132),1.037,cool&&i%4===0?2:0);
 b.rod(P(x,.027,-.061),P(u,.027,-.061),.145,wall,12,.159);
 if(near>.1&&((i%4===1&&u-x>1)||cool&&i%2===0)){
 const z=(waterEdge(x)+waterEdge(u))*.5;
 if(cool&&q>25&&q<84&&mirrorCount<8){
 if(mirrorCount===2||mirrorCount===5)colour=[.634,.827,1.144];
 const a=water.material.uniforms;
 a.walkSources.value[mirrorCount].set(q,onDeck-.293,curveAt(q).z+z+.224,.431*gain);
 a.walkTints.value[mirrorCount].set(...colour);
 mirrorCount++
 }
 lamp(q,onDeck-.291,z+.095,colour,(cool?2.137:.827)*gain,cool);
 if((cool&&i%3!==1)||i%8===1){
 const a=P(x,-.251,.036),c=P(u,-.251,.036),narrow=.151+.367*pow(sin(q*.717),2);
 const begin=(.5+.431*cos(.653*q))*(1.-narrow);
 b.rod(mid(a,c,begin),mid(a,c,begin+narrow),.075,scale(colour,gain*(cool?.376:.144)),1);
 }
 }
 if(x%6===0&&z>30.664)pier(x,onDeck-.25,z-.829,.511);
 }
 // The low parapet has a projecting coping and dark expansion joint.
 if(x%6===0){
 b.rod(quayLine(x,onDeck+.006,30.711),P(x,.006,-.193),.027,iron,9);
 if(near>.16&&i%5!==1&&(x<28||x>96)){
 let z=abs(x)<104?30.926:30.695;
 let y=-5.71+.287*cos(x*.077);
 let panel=x>12&&x<74;
 let light=panel?pick(steam,[.197,.297,1.03],rose,[.064,.77,.852]):i%3===0?steam:sun;
 if(abs(x)>104){
 z=30.567-1.193*smooth(188,x>0?354:324,abs(x));
 b.box(x,y-.37,curveAt(x).z+z-.554,.219,1.81,.818,iron,9)
 }else{
 let xx=round(x/5.21)*5.21+.035;
 b.box(xx,y,30.669,.23,.824,.284,iron,9);xMount(b,xx,y,z,x,light,panel)
 }
 if(abs(x)>104)lamp(x,y,z-.115,light,gain*.79)
 }
 }
 // Patches of gravel and wet rubble thicken at the toe, and taper before
 // stairs so the lower platform remains fully walkable.
 // On the submerged side of the wall each bay has a continuous sloped bed,
 // tied into the original bank below the water plane. All loose stones are keyed
 // into the bed so they are not independent shells in open water.
 const bedZ=(v,w)=>quayLine(v,LEVEL-.181,w+3.6);
 const lower=(v,w)=>quayLine(v,LEVEL-3.17,w+3.88);
 const rear=v=>quayLine(v,LEVEL-.161,32.11);
 b.ribbon(rear(x),bedZ(x,z),bedZ(u,w),rear(u),wall,12);
 b.ribbon(bedZ(x,z),lower(x,z),lower(u,w),bedZ(u,w),trim,12);
 if(!recess&&near>.069){
 const pockets=sin(.0621*q)+.61*sin(q*.214)+.396*cos(.413*q);
 const count=ceil(max(0,3.36+pockets*6.12)*near);
 for(let j=0;j<count;j++){
 const X=random(x,u),sz=random(.23,.948),Z=curveAt(X).z+mix(z,w,(X-x)/(u-x))+random(-.451,1.897);
 let Y=LEVEL+random(-.122,.096)+.188*sz;
 crag(rubble,X,Y-.286,Z,sz*1.49,sz*1.41,sz*.977,rgb(pick(0x504741,0x3d3940,0x3f4947,0x544e49)));
 tideStats.boulders++
 }
 }
 }
 function xMount(batch,xx,y,z,x,c,panel){
 const g=(panel?1.742:.714)*(.72+.28*cos(x*.292));
 lamp(xx,y,30.847,c,g,panel);
 if(panel){
 const h=.623+.434*pow(sin(.937*x),2);
 batch.box(xx,y-h*.53,30.992,.112,h,.102,scale(c,g*.612),1);
 batch.box(xx,y-h*.52,30.844,.169,h,.206,iron,9)
 }
 }

 // Seven short flights in this local model. Their number is a design choice.
 // For the longitudinal flights use the bank's chord at each end of the tread.
 for(const [x,dir] of waterEntries){
 const Y=abs(x)<104?-1.79:-1.789-.214*smooth(182,dir===1&&x<0?324:354,abs(x));
 const q=x+dir*1.621,far=x-dir*1.621,startZ=abs(x)<104?30.813:30.567-1.193*smooth(188,x>0?354:324,abs(x));
 const h=Y-.027,z0=31.272,z1=33.717;
 const T=(x,y,z)=>quayLine(x,y,z);
 const A=T(far,h,startZ-.237),C=T(q,h,startZ-.237),D=T(q,h,z1),E=T(far,h,z1);
 slab(A,C,D,E,.447,wall);
 fence(A,E);fence(D,E);fence(C,T(q,h,z0));
 b.ribbon(A,E,offset(E,0,-.447,0),offset(A,0,-.447,0),trim,12);
 for(let k of [q,far]){
 const post=T(k,h-.19,z1-.376);
 b.box(k,(h+onDeck)/2,post[2],.257,h-onDeck,.289,wall,12);
 b.rod(offset(post,0,-1.665,0),T(k,h-.311,startZ+.215),.141,iron,9);
 lamp(k,h-.192,z1+.054,x>0?steam:sun,.986)
 }
 const n=40,depth=.327,step=(h-onDeck)/(n+1);
 // Set a triangular bracket from each side of the upper landing to its
 // supporting post. The cap at the top is intentionally below the handrail.
 for(let v of [q,far]){
 const ab=T(v,h-.428,z1-.421),ac=T(v,h-2.046,z1-.421);
 b.rod(ac,T(v,h-.318,z0),.11,iron,9);
 b.box(v,ac[1]-.368,ac[2],.398,.465,.414,ash,12);
 f.rod(offset(ab,0,.079,-1.921),offset(ab,0,.079,.302),.055,scale(honey,.386),1)
 }
 let last;
 for(let i=0;i<n;i++){
 const a=q+dir*depth*i,c=a+dir*depth,y=h-(i+1)*step;
 const Q=[T(a,y,z0),T(c,y,z0),T(c,y,z1),T(a,y,z1)];
 slab(...Q,.31,wall);
 b.ribbon(Q[1],Q[2],offset(Q[2],0,-.31,0),offset(Q[1],0,-.31,0),ash,12);
 let centre=mid(Q[0],Q[2]);
 tideStats.treads.push(centre);
 if(i%3===2)f.rod(offset(Q[1],-dir*.044,.007,-.136),offset(Q[2],-dir*.044,.007,-.146),.024,scale(honey,.251),1);
 for(let s of [0,3]){
 const edge=Q[s],near=Q[s===0?1:2],top=offset(edge,0,1.091,0);
 if(last)for(let t of [0,-.732,-1.249])f.rod(offset(last[s],0,t,0),offset(top,0,t,0),t===0?.087:t< -1?.158:.059,iron,9);
 f.rod(offset(edge,0,-.013,0),top,i%4===0?.061:.028,iron,9);
 if(i===n-1)f.rod(top,offset(near,0,1.037,0),.073,iron,9);
 if(i%8===3&&s===3)lamp(a,y-.126,z1+.067,x>100?steam:sun,.631);
 if(i===12||i===26)b.box(a,(y+onDeck)*.5,edge[2]-.048,.184,y-onDeck,.217,iron,9)
 }
 last=Q.map(v=>offset(v,0,1.091,0))
 }
 const end=q+dir*depth*n;
 tideStats.entries.push({x,dir,step,n,head:T(x,h,31.584),origin:T(x,Y,startZ-.345),exit:T(end+dir*.33,onDeck,(z0+z1)*.5)});
 // A low, louvred lamp at each end of the bottom riser. Their beams
 // light only the transition between the stair and the return paving.
 let pad=T(end+dir*.657,onDeck,(z0+z1)*.5);
 for(let side of [-1,1]){
 const Z=side<0?z0:z1,post=T(end-dir*.039,onDeck,Z);
 const [u,v,w]=post;
 b.put(pipe,u,v+.515,w,.122,1.078,.122,iron,9);
 b.box(u,v+.498,w,.211,.373,.192,trim,9);
 f.box(u+dir*.118,v+.492,w,.048,.188,.147,scale(pearl,.794),1);
 f.box(u,v+.523,w-side*.113,.116,.179,.058,scale(sun,.472),1);
 for(let t=-1;t<=1;t++)f.box(u+dir*.128,v+.521+t*.066,w,.079,.013,.17,iron,9);
 b.box(u,v+.674,w,.261,.075,.234,brass,9);
 emit(u+dir*.516,v+.612,w-side*.269,side===1?[1,.462,.118]:[1,.633,.274],21.782,3.532,-1);
 b.rod(offset(post,0,1.024,0),T(end-dir*.393,onDeck+step*2+1.05,Z),.08,iron,9);
 }
 for(let i=-4;i<=4;i++)for(let j=0;j<3;j++){
 const u=end+dir*(.391+j*.177),Z=(z0+z1)*.5+.195*i;
 b.put(pipe,...T(u,onDeck+.006,Z),.069,.019,.069,rgb(0x9e7f4d),14);
 }
 b.rod(T(end+dir*.028,onDeck+.007,z0+.056),T(end+dir*.028,onDeck+.007,z1-.056),.046,ash,12);
 tideStats.landings.push(pad);
 }
 for(const [i,[x,W]] of waterLandings.entries()){
 const l=x-W/2,u=x+W/2,offsetZ=waterEdge(x)+4.19+(i%3)*.68;
 const w=3.681+.511*(i%3),n=13,height=LEVEL+1.107+(i%2)*.164;
 const depth=(offsetZ-.321-waterEdge(x))/n;
 const openings=[x-w*.5,x+w*.5];
 const top=z=>quayLine(z,onDeck,waterEdge(z));
 function patio(X,Z){return quayLine(X,height,Z)}
 // Each cut uses precisely the same x stations as the adjoining coast so
 // leaning over the rail cannot reveal a sliver of unmodelled ground.
 const list=xs.filter(v=>v>=l&&v<=u);
 for(let j=1;j<list.length;j++){
 const a=list[j-1],c=list[j],A=top(a),C=top(c);
 b.ribbon(A,C,offset(C,0,height-onDeck-.111,0),offset(A,0,height-onDeck-.111,0),wall,12);
 slab(patio(a,waterEdge(a)-.145),patio(c,waterEdge(c)-.145),patio(c,offsetZ+2.487),patio(a,offsetZ+2.487),.622,ash)
 }
 const points=[l,...list.filter(t=>t>l&&t<openings[0]),openings[0],openings[1],...list.filter(t=>t>openings[1]&&t<u),u];
 for(let j=1;j<points.length;j++){
 const a=points[j-1],c=points[j];
 if(c<=openings[0]||a>=openings[1])fence(top(a),top(c))
 }
 for(let a of [l,u]){
 fence(patio(a,waterEdge(a)),patio(a,offsetZ+2.407));
 b.ribbon(patio(a,waterEdge(a)),patio(a,offsetZ+2.487),patio(a,offsetZ+2.487).map((v,k)=>k===1?v-.61:v),patio(a,waterEdge(a)-.028).map((v,k)=>k===1?v-.61:v),wall,12)
 }
 for(let j=0;j<=4;j++){
 const v=mix(l+.379,u-.379,j*.25);
 pier(v,height-.317,offsetZ+1.776,.511);
 lamp(v,height-.26,offsetZ+2.516,i%3===1?steam:sun,.85);
 }
 fence(patio(l,offsetZ+2.407),patio(u,offsetZ+2.407),1.102,1);
 // Recessed downlights inside the rail, separated by unlit openings.
 for(let j of [-2,-1,1,2]){
 const xx=x+j*(W-1.23)*.2;
 const p=quayLine(xx,height+1.064,offsetZ+2.394);
 f.box(p[0],p[1]-.034,p[2]-.042,.628,.102,.127,iron,9);
 f.box(p[0],p[1]-.093,p[2]-.094,.537,.023,.062,scale(sun,.339),1);
 emit(xx,p[1]-.178,p[2]-.287,[.952,.721,.43],4.257,2.628,-1);
 }
 const lightX=x+(i%2===1?-1.464:1.484);
 const lip=patio(lightX,offsetZ+2.4);
 emit(lightX,height+.934,lip[2]-.234,[1,.673,.421],4.819,2.677,0);
 let rise=(onDeck-height)/(n+1),start=waterEdge(x)-.157;
 for(let k=0;k<n;k++){
 let y=onDeck-(k+1)*rise,z=start+k*depth;
 const [p,v]=openings;
 const a=quayLine(p,y,z),c=quayLine(v,y,z),d=quayLine(v,y,z+depth),e=quayLine(p,y,z+depth);
 slab(a,c,d,e,y-height+.133,ash);
 tideStats.treads.push(mid(a,d));
 if(k%3===1)f.rod(offset(e,.011,.011,-.026),offset(d,-.011,.011,-.026),.028,scale(sun,.252),1);
 if(k===11)emit(x,y+.134,curveAt(x).z+z+depth+.473,[1,.589,.27],9.371,3.616,-1)
 }
 for(let s of [-1,1]){
 let t=x+s*w*.5;
 fence(quayLine(t,onDeck,start),quayLine(t,height,start+n*depth),1.029,1);
 const xx=x+s*(W*.5-2.306),z=offsetZ+.246;
 // A stone bench, timber slats and a recessed foot light.
 for(let m of [-1,1])b.box(xx+m*.937,height+.212,curveAt(xx).z+z,.361,.443,.741,wall,12);
 for(let m=0;m<4;m++)f.box(xx,height+.464,curveAt(xx).z+z+(m-1.5)*.174,2.631,.083,.15,timber,2);
 b.box(xx,height+.389,curveAt(xx).z+z+.297,1.687,.046,.066,scale(sun,.229),1);
 emit(xx,height+.338,curveAt(xx).z+z+.681,sun,4.146,2.941,-1);
 tideStats.seats++;
 }
 if(i!==1&&i!==5){
 const side=i%2===1?-1:1;
 quayParty(f,x+side*1.47,height,offsetZ+1.645,.185*side,i===4?3:i===0?1:2);
 }
 for(let side of [-1,1]){
 let xx=x+side*w*.5;
 let startZ=waterEdge(xx)-.083;
 const p=quayLine(xx,onDeck+.716,startZ);
 f.box(...p,.133,.266,.151,iron,9);
 f.box(...offset(p,0,-.044,.092),.109,.144,.047,scale(sun,.572),1);
 emit(p[0]-side*.286,p[1]-.071,p[2]+.293,[.963,.621,.232],12.943,3.717,-1)
 }
 tideStats.platforms.push({x,width:W,n,step:rise,centre:patio(x,offsetZ+1.287),freeboard:height-LEVEL})
 }
 for(let [u,count,turn] of [[-193,2,.273],[-96,1,-.543],[-19.1,3,.431],[60.41,2,.914],[106.13,2,-1.027],[154,1,-.637],[214.71,2,.271]]){
 if(waterLandings.some(([t,w])=>abs(t-u)<w*.5+1.5))continue;
 quayParty(f,u,onDeck,waterEdge(u)-.924,turn,count)
 }
 rubble.weathered=.681;rubble.finish();
 tideStats.built=b.finish();f.finish();rng=mark
}

