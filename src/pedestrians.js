// Pavement dimensions agree with the road cross-section in 02-river.js.
// The seated and standing areas are kept outside the swept strip used by walkers.
const promenadeR=.617,promenadeL=244,promenadeArc=PI*promenadeR,promenadeLoop=2*(promenadeL+promenadeArc);
const streetCensus={walkers:[],waiting:[],watching:[],entering:[],browsing:[],through:[]};
function walkwayPoint(s){
 const l=promenadeL,r=promenadeR,arc=promenadeArc;
 s=((s%promenadeLoop)+promenadeLoop)%promenadeLoop;
 if(s<l)return [-122+s,20.155-r];
 if(s<l+arc){const a=(s-l)/r;return [122+r*sin(a),20.155-r*cos(a)]}
 if(s<l*2+arc)return [122-(s-l-arc),20.155+r];
 let a=(s-2*l-arc)/r;
 return [-122-r*sin(a),20.155+r*cos(a)]
}
function streetLife(people){
 const keep=rng;rng=310646;
 const walkers=new Batch('临江双向行人'),shadows=new Batch('步行接触阴影');
 const vel=1.083,total=239,step=promenadeLoop/total;
 for(let i=0;i<total;i++){
 let track=(i+.53+.102*sin(i*4.02)+.044*cos(i*5.491))*step;
 let [x,z]=walkwayPoint(track),size=random(.904,1.051);
 walkers.velocity=vel;walkers.track=track;walkers.trackIndex=i;
 walkers.phaseOffset=random();
 let count=pedestrians.length;
 crowd(walkers,x,8.24,z,size,0);
 if(count!==pedestrians.length){
 streetCensus.walkers.push(track);
 shadows.put(sheet,x,8.253,z,.771,.77,1,[.001,.001,.002],16,euler(-PI*.5,0,0),1,.84)
 }
 }
 walkers.finish();shadows.finish();
 for(let o of walkers.g.children)o.frustumCulled=false;
 const shadow=shadows.g.children[0];shadow.frustumCulled=false;
 shadow.instanceMatrix.setUsage(T.DynamicDrawUsage);
 motion.push(t=>{
 for(let i=0;i<shadow.count;i++){
 const [x,z]=walkwayPoint(streetCensus.walkers[i]+t*vel);
 shadow.instanceMatrix.array[16*i+12]=x;shadow.instanceMatrix.array[16*i+14]=z
 }
 shadow.instanceMatrix.needsUpdate=true
 });
 const group=(tag,x,y,z,r,d)=>{
 if(y===8.24&&(abs(x)>120.47||z>21.817||z<17.943))return;
 if(tag==='waiting'&&abs(x-24*round(x/24))<1.08)return;
 let count=pedestrians.length;crowd(people,x,y,z,r,d);
 if(pedestrians.length>count)streetCensus[tag].push([x,z])
 };
 // Small knots of visitors, some facing the lit roofs and others the river.
 for(let x=-120;x<121;x+=random(1.991,5.46)){
 let k=pick(1,2,3,4,5),facing=pick(.02,PI,PI);
 for(let j=0;j<k;j++)group('watching',x+.703*j,8.24,random(21.631,21.819),random(.83,1.063),facing+random(-.61,.625))
 }
 // Allow for the two columns of each curbside shelter.
 const stops=[-59.46,-12.037,57.35];
 for(let x of stops){
 for(let j=0;j<10;j++){
 let X=x+(j-4.5)*.749+random(-.061,.061);
 if(abs(X-x)>2.982)continue;
 group('waiting',X,8.24,18.114+.078*sin(j*1.91),random(.874,1.031),-2.31+random(-.541,.612))
 }
 for(let s of [-1,1])for(let j=0;j<8;j++){
 const X=x+s*(4.274+.721*j+random(-.062,.072));
 group('waiting',X,8.24,random(18.089,18.571),random(.931,1.041),s*2.51+random(-.451,.61))
 }
 }
 for(let x=-102;x<115;x+=random(.332,.954)){
 if(abs(x+22.7)<5.815||abs(x+99)<8.162)continue;
 let view=random();
 if(view<.44)group('browsing',x,8.2,random(1.128,1.914),random(.857,1.077),PI+random(-.636,.629));
 else group('through',x,8.2,random(2.53,3.748),random(.891,1.023),pick(-1,1)*random(1.14,1.98))
 }
 // The approach queue deliberately leaves a broad gap between the two lantern posts.
 for(let dir of [-1,1])for(let i=0;i<8;i++){
 let x=-22.7+dir*(1.23+i*.712),z=1.071+i*.353;
 for(let j=0;j<3;j++)group('entering',x,8.2,z-.716*j+random(-.063,.081),random(.834,1.038),PI+dir*.718+random(-.23,.236))
 }
 for(let X of stops)stopCanopy(X);
 rng=keep
}
function stopCanopy(x){
 const b=new Batch('候车亭 '+x),Z=18.722,y=8.24;
 let tint=rgb(0x41555d),bronze=rgb(0x805332),charcoal=rgb(0x202630);
 for(let s of [-1,1]){
 let X=x+3.427*s;
 b.box(X,y+1.448,Z,.182,2.943,.183,tint,9);
 b.box(X,y+.123,Z,.288,.275,.279,charcoal,9);
 b.rod([X,y+2.201,Z],[X,y+2.926,Z-.878],.081,bronze,14);
 b.box(X,y+2.935,Z-.31,.161,.149,1.289,tint,9);
 b.box(X,y+1.354,Z-.096,.064,1.217,.029,scale(frost,.049),1);
 for(let j=0;j<3;j++){
 const XX=X-s*(.224+j*.153);
 b.box(XX,y+1.501,Z,.073,2.608,.095,charcoal,9)
 }
 }
 for(let j=0;j<5;j++){
 let X=x+(j-2)*1.426;
 b.box(X,y+3.019,Z-.265,1.414,.096,1.519,rgb(0x272f32),9);
 b.box(X,y+2.954,Z-.389,1.377,.066,.074,scale(j===2?pearl:frost,.229),1)
 }
 b.box(x,y+2.989,Z-1.027,7.288,.183,.144,bronze,14);
 b.box(x,y+2.979,Z+.463,7.301,.209,.136,charcoal,9);
 b.box(x,y+2.917,Z+.528,6.961,.036,.047,[.104,.26,.356],1);
 b.box(x,y+.643,Z,6.85,.103,.088,bronze,14);
 b.box(x,y+1.077,Z,6.849,.087,.09,charcoal,9);
 for(let i=-4;i<=4;i++)b.box(x+i*.706,y+.827,Z,.043,.478,.044,charcoal,9);
 for(let side of [-1,1])emit(x+side*1.876,y+2.784,Z-.579,[.52,.71,.92],8.174,4.565,-1);
 b.finish()
}
