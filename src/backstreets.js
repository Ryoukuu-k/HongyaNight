// 5f. The contour streets and occupied towers behind the promenade are seen from both
// sides. Details are clipped to their actual roof footprint, including the access huts.
const skyBlocks={enriched:0,litWindows:0,terraces:0,hillsideCars:0,roadLights:0};
function roofDistrict(batch,x,y,z,w,d,h,profile,angle,south,r){
 const state=rng;rng=floor((x+2626)*9881+(z+1358)*6511);
 const t=beltFrame(x,r,!south,angle);
 t.point=(u,H,v)=>[x+t.c*u+t.s*v,H,z-t.s*u+t.c*v];
 const b=new StreetBuilder(batch,t);
 const vitality=exp(-.0000018*x*x)*(1-smooth(43.,336.,r))*(south?1:.722);
 const top=y+h;
 const skin=rgb(pick(0x55484a,0x615c5d,0x5d5662,0x64534a));
 const bright=pick([.461,.604,.732],[.929,.529,.263],[.589,.588,.503]);
 const copper=rgb(0x635041),rail=rgb(0x343340);
 skyBlocks.enriched++;
 for(let side of [-1,1]){
 b.box(0,top+.219,side*(d*.5-.083),w+.213,.533,.22,skin,38,.23*vitality,profile);
 b.box(side*(w*.5-.068),top+.217,0,.188,.513,d+.19,skin,38,.16*vitality,profile);
 }
 if(profile>=.28){
 let shift=-w*.309,rx=1.203,z0=-d*.219;
 let count=profile<.61?2:3;
 for(let k=0;k<count;k++){
 let Z=z0+k*2.134;
 b.box(shift,top+.606,Z,2.097,1.31,1.764,rgb(0x766e68),38,.68*vitality,profile);
 b.put(pipe,shift,top+1.268,Z,1.19,.08,1.19,rail,9);
 b.put(pipe,shift,top+1.31,Z,.331,.11,.331,stone,9);
 b.box(shift-.997,top+.741,Z,.202,.587,1.493,districtIron,9)
 }
 b.box(-w*.16,top+.174,0,.286,.407,d*.62,stone,9);
 b.box(w*.141,top+1.41,.27*d+.022,1.389,2.863,.157,rail,9);
 b.box(w*.14,top+2.611,.27*d+.172,2.056,.251,.461,stone,12);
 b.box(w*.14,top+2.49,.27*d+.367,1.286,.076,.102,scale(bright,.43*vitality),1);
 b.lamp(w*.14,top+2.318,.27*d+.776,bright,21.4*vitality,5.66,-1);
 if(w>18.5&&d>16.1){
 for(let k=0;k<3;k++)b.box(w*.163,top+.484,-d*.343-.69*k,4.751,.171,.826,rgb(0x2c4259),10,.0,.0,euler(-.226,0,0));
 for(let s of [-1,1])b.box(w*.163+1.89*s,top+.229,-d*.343-.69,.119,.567,2.241,rail,9)
 }
 if(profile>.85){
 b.put(pipe,-w*.3,top+.732,d*.316,2.761,1.556,2.761,stone,12);
 b.put(pipe,-w*.3,top+1.528,d*.316,2.553,.189,2.553,rail,9);
 }
 }
 // Projecting stair cores have a distinct rhythm and light level from apartment windows.
 const floors=max(3,floor(h/3.453)),rise=h/floors;
 const axis=profile>.632?1:-1;
 for(let side of [-1,1]){
 let spine=side*axis*w*.326;
 b.box(spine,y+h*.5,side*(d*.5+.279),w*.142,h+.072,.661,skin,38,vitality*.328,profile);
 for(let j=0;j<floors;j++){
 let Y=y+rise*(j+.48),Z=side*(d*.5+.626);
 let occupancy=(j%4!==2&&random()<.71);
 b.box(spine,Y,Z,w*.108,rise*.584,.137,scale(bright,(occupancy?.157:.013)*vitality),15,profile+j);
 b.box(spine,Y,Z+.067*side,.076,rise*.602,.117,rail,9);
 if(j%2===0&&r<183){
 let cx=-axis*side*w*.112;
 let front=side*(.5*d+.338);
 b.box(cx,Y-.984,front,.483*w,.217,.871,skin,38,vitality*.351,profile);
 b.box(cx,Y-.417,front+side*.361,.483*w,.082,.131,rail,9);
 for(let i=-2;i<=2;i++)b.box(cx+.113*w*i,Y-.664,front+side*.361,.079,.594,.095,rail,9);
 if(random()<.3)b.box(cx,Y-.946,front+side*.454,.456*w,.077,.042,scale(bright,.101*vitality),1);
 skyBlocks.terraces++
 }
 if(occupancy)skyBlocks.litWindows++
 }
 if(vitality>.27){
 const cols=max(2,floor(w/4.37));
 for(let i=0;i<cols;i++){
 const xx=((i+.5)/cols-.5)*w;
 if(abs(xx-spine)<w*.152)continue;
 let Z=side*(d*.5+.121);
 b.box(xx,y+1.688,Z,w/cols-.327,2.976,.378,rail,38,.121,profile);
 b.box(xx,y+1.751,Z+side*.218,w/cols-.631,2.271,.102,scale(bright,random(.089,.281)*vitality),23,pick(8,9,11,13),vitality*.247);
 b.box(xx,y+3.023,Z+side*.319,w/cols-.278,.176,.824,copper,14);
 b.box(xx,y+2.926,Z+side*.618,w/cols-.752,.059,.115,scale(bright,random(.127,.589)*vitality),1)
 }
 }
 }
 // One warm service light, with a trough of shadow on the other side of each roof.
 if(profile<.28)b.lamp(w*.341,top+1.791,d*.411,bright,14.55*vitality,5.15,-1);
 rng=state
}
function busyHillside(b,a,c,row,south){
 const x=a[0],weight=(1-smooth(113,613,abs(x)))*(south?1:.64)*(.98-.141*row);
 let center=offset(mid(a,c),0,.031,0);
 if(south&&row<3&&abs(x)<287){
 for(let t of [-151,147,-214,208]){
 const d=abs(x-t);
 if(d>9.1)continue;
 const s=x<t?-1:1,V0=offset(a,0,.117,s*3.546);
 b.box(...V0,.287,.32,.267,rgb(0x6f5f4f),12);
 b.box(...offset(V0,0,.178,0),.297,.078,.248,scale(row%2?frost:pearl,.382),1);
 emit(...offset(V0,0,.462,-s*.242),[.86,.607,.374],16.133*weight,4.727,-1)
 }
 }
 for(let s of [-1,1]){
 const edge=s*3.43;
 b.rod(offset(a,0,.064,edge),offset(c,0,.064,edge),.071,rgb(0x8d8a7d),12);
 if((floor((x+1600)/8)+row)%5===0){
 let X=offset(mid(a,c,.426),0,.1,3.631*s);
 b.box(X[0],X[1]+.352,X[2],1.519,.691,.542,stone,12);
 for(let j=-1;j<=1;j++)b.put(sprayGeometry,X[0]+j*.412,X[1]+.971,X[2],1.486,1.462,1.18,jade,5,euler(-.42,j,.278),abs(j+row)%4)
 }
 }
 b.rod(offset(mid(a,c,.31),0,.031,0),offset(mid(a,c,.71),0,.031,0),.069,rgb(0xb7986d),12);
 if(abs(x%32)<.25){
 emit(a[0],a[1]+5.151,a[2],row%2?[.514,.669,.918]:[1,.465,.148],79*weight,9.521,-1);skyBlocks.roadLights++
 }
 if(abs(x%32)===16){
 const u=(row%2?1:-1)*3.656,P=offset(a,0,.086,u);
 b.put(pipe,P[0],P[1]+1.94,P[2],.095,4.571,.096,stone,9);
 b.box(P[0],P[1]+4.097,P[2],.573,.328,.496,scale(row%2?pearl:frost,.364*weight),1);
 emit(P[0],P[1]+3.863,P[2],row%2?[1,.557,.328]:[.532,.61,.817],38*weight,8.37,-1);
 skyBlocks.roadLights++
 }
}
function ridgeVehicle(b,a,c,t,lamp){
 const v=V(...c).sub(V(...a)),u=v.normalize(),normal=V(-u.y,u.x,0).normalize();
 const across=V().crossVectors(u,normal).normalize(),dir=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(u,normal,across));
 const center=mid(a,c);
 const shell=rgb(sin(a[0]*2.33)>.27?0x8b8a8b:0x454249);
 function block(x,y,z,w,h,d,col,k){
 let r=V(x,y,z).applyQuaternion(dir);
 b.box(center[0]+r.x,center[1]+r.y,center[2]+r.z+t,w,h,d,col,k,0,0,dir)
 }
 block(0,.535,0,4.123,.628,1.67,shell,9);
 const axle=dir.clone().multiply(euler(PI/2,0,0));
 for(let end of [-1,1])for(let side of [-1,1]){
 const r=V(end*1.33,.299,side*.789).applyQuaternion(dir);
 b.put(pipe,center[0]+r.x,center[1]+r.y,center[2]+r.z+t,.609,.18,.609,rgb(0x171820),0,axle)
 }
 block(-.114,.987,0,2.674,.701,1.578,rgb(0x314950),10);
 block(-.136,1.351,0,2.271,.077,1.431,shell,9);
 for(let s of [-1,1]){
 block(2.019,.63,.518*s,.136,.148,.339,scale(lamp,.68),1);
 block(-2.041,.659,.518*s,.128,.141,.352,scale(lamp===pearl?vermilion:pearl,.47),1)
 }
 skyBlocks.hillsideCars++
}
