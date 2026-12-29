// 5. Both districts continue along the river. Align local blocks to the contour, leave a bridge approach easement.
function city(){
 rng=7415;
 let b=new Batch('两江城区 · 塔楼、裙房及设备层');
 const detail=new Batch('山城背街 · 屋顶与住宅立面');
 for(let south of [true,false]){
 let s=south?-1:1;
 function place(x,r,width,depth,h,kind){
 let z=south?bend(x)-r:north(x)+r;
 if(abs(x-BX)<width/2+22&&r<(south?142:209))return;
 let y=ground(x,r,south),top=y+h;
 let a=exp(-hypot(x,r)*.00165),style=random(),color=rgb(pick(0x303442,0x373038,0x444755,0x2e3943,0x252737,0x2a303b,0x33313a));
 let lamp=scale(pick([1.,.68,.31],[.5,.75,1.],[.95,.39,.19],[.49,.48,.77]),a);
 let angle=kind===0?sin(.03*x)*.064:round(sin(x*.006+r*.003)*3)*.095;
 let q=qy(angle);
 function boxAt(X,Y,Z,W,H,D,C,M=0,p=0,t=0){
 let v=V(X,0,Z).applyQuaternion(q);
 b.box(x+v.x,Y,z+v.z,W,H,D,C,M,p,t,q)
 }
 let low=y,high=y;
 for(let ux of [-.63,0,.63])for(let uz of [-.59,0,.59]){
 let delta=V(ux*width,0,uz*depth).applyQuaternion(q);
 let X=x+delta.x,R=south?bend(X)-z-delta.z:z+delta.z-north(X),v=ground(X,R,south);
 low=min(low,v);high=max(high,v)
 }
 y=high+1.9;top=y+h;
 boxAt(0,(low-8+y)/2,0,width*1.05,y-low+8,depth*1.055,rgb(0x443e42),12);
 boxAt(0,y+h*.5,0,width,h,depth,color,4,a*1.04,style);
 if(kind===0&&abs(x)<589)roofDistrict(detail,x,y,z,width,depth,h,style,angle,south,r);
 if(kind===1&&h>50){
 let set=h*random(.22,.47);boxAt(-width*.41,(low-8+y)/2,0,width*.44,y-low+8,depth*1.11,rgb(0x423938),12);
 boxAt(-width*.41,y+set*.5,0,width*.41,set,depth*1.09,color,4,.8*a,style+.32);
 }
 if(style<.28){
 let w=width;
 for(let i=0;i<2;i++){
 w*=random(.68,.89);let ht=random(3,9);
 boxAt(0,top+ht*.5,0,w,ht,depth*(1-i*.22)*.81,color,4,a,style);top+=ht
 }
 }else boxAt(width*.14,top+1.8,0,width*.41,3.62,depth*.54,color,0);
 if(style>.83&&h>52){
 for(let j=0;j<4;j++)boxAt(0,y+h-1.41-j*1.48,0,width+.3,.35,depth+.3,scale(lamp,.48),1);
 }
 if(h>73&&random()<.52){
 let H=random(4,16);boxAt(0,top+H*.5,0,.34,H,.39,stone,9);
 boxAt(0,top+H,0,.69,.76,.69,[1.59,.023,.004],1)
 }
 if(kind===0&&random()<.58){
 boxAt(0,y+h-.58,0,width+.34,.17,depth+.34,scale(honey,.152*a),1);
 }
 }
 let startRow=south?118:56;
 for(let row=0;row<3;row++){
 let r=startRow+row*37;
 for(let x=-1490;x<1510;){
 let w=random(11,27);if([-405,-214,-151,147,312,513,771].some(v=>abs(v-x)<w*.5+4.5)){x+=w+12;continue}
 if(random()<.99-abs(x)*.00044)place(x,r+random(-4,4),w,random(14,24),random(12,33)*(1+row*.36),0);
 x+=w+random(6.9,17);
 }
 }
 for(let j=0;j<17;j++){
 let r=startRow+145+j*71;
 for(let x=-1790;x<1790;){
 let w=random(19,42),d=random(20,38),dz=r+random(-11,11);
 let away=hypot(x*.87,dz*.81),k=exp(-away*.00082);
 let centre=.7+.3*sin(x*.013+dz*.003)+.17*sin(x*.044);
 let h=32+pow(random(),1.64)*234*k*centre;
 if(random()<1.07*k)place(x,dz,w,d,h,1);
 x+=w+random(11,32)
 }
 }
 // Winding hillside streets and terraces fill the band between the skyline and the core.
 for(let row=0;row<4;row++){
 let r=(south?99:37)+37*row;
 function p(x){
 if(south&&row===0&&(x===208||x===216))return [x,70.44,-98];
 let shift=(row===0?1.7:3.6)*sin(x*.057+row)+.87*cos(x*.031+2*row);
 let y=max(...[-6,0,6].map(u=>ground(x,r+u+shift,south)));
 return [x,y+1.32,(south?bend(x):north(x))+s*(r+shift)]
 }
 for(let x=-1600;x<1600;x+=8){
 if(abs(x+4-178)<31&&row<3)continue;
 let a=p(x),c=p(x+8);
 b.ribbon(offset(a,0,0,-4),offset(c,0,0,-4),offset(c,0,0,4),offset(a,0,0,4),rgb(0x565355),0);
 if(abs(x)<590)busyHillside(detail,a,c,row,south);
 for(let edge of [-4,4]){
 b.ribbon(offset(a,0,0,edge),offset(c,0,0,edge),offset(c,0,-18,edge),offset(a,0,-18,edge),rgb(0x423c41),12);
 if(south&&row===0&&x===208&&edge===4){
 b.rod(offset(a,0,.21,edge),[210.16,70.65,-94],.45,stone,12);
 b.rod([213.84,70.65,-94],offset(c,0,.21,edge),.45,stone,12)
 }else b.rod(offset(a,0,.21,edge),offset(c,0,.21,edge),.45,stone,12);
 }
 if(x%32===0){
 b.rod(a,offset(a,0,5.42,0),.141,stone,9);
 b.box(a[0],a[1]+5.5,a[2],.76,.45,.65,scale(pearl,random(.21,1.26)),1);
 }
 if(random()<.48){
 let t=pick(-2,2),l=offset(mid(a,c),0,.48,t),lens=pick(vermilion,pearl);
 if(abs(x)<479)ridgeVehicle(detail,a,c,t,lens);
 else {b.rod(offset(mid(a,c,.25),0,.44,t),offset(mid(a,c,.75),0,.44,t),1.06,stone,9,1.6);b.box(...mid(offset(a,0,.56,t),offset(c,0,.56,t),.745),.35,.21,1.28,lens,1)}
 }
 }
 }
 }
 for(let side of [-1,1]){
 for(let x=side<0?167:224;x<1300;x+=random(33,48)){
 let X=x*side;
 for(let r of [25,58]){
 if(random()<.48||X>0&&X<252)continue;
 let y=max(...[-14,0,14].flatMap(v=>[-14,0,14].map(u=>ground(X+u,r+v+bend(X+u)-bend(X)))))+1,z=bend(X)-r;
 let h=random(8,18),w=random(13,23),d=random(11,17);
 if(reservedStreet(X,z,hypot(w,d)*.562)||publicWay(X,z,hypot(w,d)*.63)){belt.oldBlocks++;random();continue}
 b.box(X,y*.5,z,w+1,y,d+1,rgb(0x3e3835),12);
 b.box(X,y+h/2,z,w,h,d,rgb(0x3e3840),4,.7,random())
 }
 }
 }
 b.finish();detail.finish()
}

// Upper street plate. Individually proportioned residential and hotel facades sit just behind the roofscape.
function upperDistrict(){
 const b=new Batch('崖上商业街与错落楼座');rng=23456;
 // Old outer towers remain at the curved edge. The near, photographed
 // skyline has its own parcel schedule and two-sided architecture.
 for(let [x,w,top,id] of [[-134,23,63,0],[-108,21,77,0],[-81,28,113,1]]){
 const z=-random(68,72),h=top-48,d=18;
 b.box(x,32,z-d/2,w+.7,32,d+.74,rgb(0x332d30),12);
 b.box(x,48+h/2,z-d/2,w,h,d,rgb(pick(0x342c34,0x292c35,0x30292b,0x322c33)),4,.58,random());
 b.box(x,top+.31,z-d/2,w+.72,.69,d+.49,stone);
 b.put(sheet,x,48+h*.5,z+.03,w-.22,h,1,[.0008,.0002,.0003],24,ident,id===1?3:0,.441);
 for(let y=48;y<top-1;y+=3.28)b.box(x,y,z+.26,w,.4,.65,rgb(0x453b45),12);
 for(let u=-w/2+.41;u<w/2;u+=2.67)b.box(x+u,48+h*.5,z+.146,.262,h,.311,rgb(0x353841),9);
 b.box(x,top+1.89,z-d/2,w*.39,3.67,6,rgb(0x32333a),12);
 }
 hillCity();
 // The pruning and lamp random stream of the existing street remains stable.
 rng=2332533512;
 let pavement=new Batch('上街行道树');
 const saplings=[];
 for(let x=-140;x<147;x+=random(4,11)){
 let height=random(5,12);
 if(x< -41.67||x>44.23)tree(pavement,x,shoreHeight(x,-62.65,true)-.48,-62.65,height);
 if(x< -26||x>30)continue;
 let treeH=random(6,11);
 if(abs(x-7.835)>3.03&&abs(x+9.54)>2.47){
 const h=treeH*(.85+.204*cos(x*.57)),z=-54.18+.19*sin(.533*x);
 // Leave clear space for seats next to the return path and for groups waiting at a tea shop.
 if(![-19.4,-4.743,2.228,13.146,20.07,30.836].some(u=>abs(x-u)<1.19)){
 let stem=tree(pavement,x,38.56,z,h,true);saplings.push({x,z,h,...stem})
 }
 }
 }
 for(let sx of [-1,1]){
 for(let i=0;i<58;i++){
 let X=178+sx*random(22,33),r=random(35,122);
 if((X<195||X>215&&r<36||r>103)&&!reservedStreet(X,bend(X)-r,3.2))tree(pavement,X,shoreHeight(X,bend(X)-r,true)-1.41,bend(X)-r,random(5,12))
 }
 }
 for(let i=0;i<41;i++){
 let x=random(162,194),r=random(120,134);tree(pavement,x,ground(x,r)-1.4,bend(x)-r,random(6,11))
 }
 b.finish();pavement.finish();streetTreeDetail(saplings)
}

// Quays away from the central landmark and lanes climbing the unlit hillside behind it.
function bankside(){
 let b=new Batch('城郊坡巷与坡脚灯火'),grove=new Batch('滨江林下层');
 rng=8214;
 for(let x=-1278;x<1278;x+=6){
 let z=bend(x);
 if(abs(x)>111){
 let k=(.63+.37*sin(.0262*x))/(1+sqJS(x/461));
 if(x%18===0){
 b.box(x,-.16,z+26.58,.81,16.45,1.88,rgb(0x807061),12);
 emit(x,3.78,z+27.9,[1,.52,.23],33*k,7.6,-1);
 if(x>110&&x<248){
 b.box(x,.6,z+27.41,.66,.26,.57,[.17,.114,.052],1);
 emit(x,.6,z+28.1,[.76,.41,.147],23,6.6,1)
 }
 b.box(x,3.94,z+27.37,.74,.26,.51,scale(pearl,k*.62),1);
 }
 if(abs(x)<180||x%48!==0){
 b.rod([x,-3.41,z+27.66],[x+6,-3.41,bend(x+6)+27.66],.117,scale(amber,k*.12),1);
 }
 }
 let n=north(x);
 if(x%24===0&&sin(x*.043)>.08){
 b.rod([x,1.22,n+1],[x,7.54,n+1],.21,stone,9);
 b.box(x,7.62,n+1,1.2,.39,.8,scale(pick(pearl,frost),random(.26,1.32)),1);
 }
 b.rod([x,2.77,n-1.5],[x+6,2.77,north(x+6)-1.5],.19,scale(honey,random(.025,.38)*smooth(.13,.93,.52+.46*sin(x*.043)+.16*cos(x*.011))),1);
 b.ribbon([x,2.77,n-1.5],[x+6,2.77,north(x+6)-1.5],[x+6,-6,north(x+6)-1.5],[x,-6,n-1.5],rgb(0x393738),12);
 if(x%18===0&&abs(x-BX)>38)tree(grove,x,ground(x,102)-1,bend(x)-102,random(4,8))
 }
 for(let i=0;i<18;i++){
 let x=-126+14.9*i,z=bend(x)-94;
 if(i%6===0||i===11){
 for(let a=0;a<4;a++)tree(grove,x+random(-4,4),ground(x,94)-1.31,z+random(-2,2),random(5,8))
 }else{
 let alt=max(ground(x,94),ground(x+6,95))+1.5;
 b.box(x,alt-7,z,13,14,5,rgb(0x514039),12);
 b.box(x,alt+1.77,z,12.6,3.54,4.8,rgb(0x503a35),4,.49,random());
 b.box(x,alt+3.6,z,12.93,.27,5.1,tileShade(),12);
 for(let s of [-1,1])b.box(x+3*s,alt+2.47,z-2.46,4.4,.51,.19,scale(pick(...neon),.56),1)
 }
 }
 for(let x of [-405,-214,-151,147,312,513,771]){
 for(let j=0;j<29;j++){
 let r=98+j*5,depth=bend(x)-r,y=ground(x,r)+2.2;
 let p=[x,y,depth],q=[x,ground(x,r+5)+2.2,depth-5];
 b.ribbon(offset(p,-2.5,0,0),offset(p,2.5,0,0),offset(q,2.5,0,0),offset(q,-2.5,0,0),stone,12);
 for(let edge of [-2.5,2.5]){
 b.ribbon(offset(p,edge,0,0),offset(q,edge,0,0),offset(q,edge,-19,0),offset(p,edge,-19,0),rgb(0x58493e),12);
 b.rod(offset(p,edge,.127,0),offset(q,edge,.127,0),.29,stone,12)
 }
 if(j===0||j===28){
 let a=j===0?p:q;b.ribbon(offset(a,-2.5,-19,0),offset(a,-2.5,0,0),offset(a,2.5,0,0),offset(a,2.5,-19,0),stone,12)
 }
 if(j%3===0){
 b.box(x,y+1.41,depth,.16,2.89,.16,stone,9);
 b.box(x,y+2.937,depth,.59,.34,.42,scale(pearl,.57),1);
 }
 }
 }
 for(let j=0;j<142;j++){
 let x=random(-156,151),r=random(73,93);
 if(abs(x)>141||j%3===1)tree(grove,x,ground(x,r)-1.62,bend(x)-r,random(5,9));
 }
 for(let j=0;j<175;j++){
 let x=random(-1000,1110),R=random(13,27);
 if(abs(x-178)<25)continue;
 let h=ground(x,R,false),z=north(x)+R;
 if(reservedStreet(x,z,9.9))continue;
 if(j%5===0){
 let w=random(8,17);
 b.box(x,h-2,z,w+1.2,9.3,8.7,rgb(0x494441),12);
 b.box(x,h+4,z,w,3.2,8,rgb(0x443539),4,.65,x*.011);
 b.box(x,h+5.81,z,w+1.3,.47,9.2,rgb(0x584642),12);
 b.box(x,h+5.6,z-4.62,w,.16,.24,scale(pearl,random(.33,.74)),1)
 }else tree(grove,x,h-1.21,z,random(4,10));
 }
 for(let k=0;k<49;k++){
 let x=random(-483,466),r=random(10,24);
 if(abs(x-178)<32)continue;
 let z=north(x)+r,h=ground(x,r,false);
 if(reservedStreet(x,z,10.32))continue;
 b.box(x,h-2,z,random(5,18),5.51,8.34,stone,12);
 b.box(x,h+.84,z-4.13,4.92,.16,.27,scale(pick(honey,pearl,frost),.25),1);
 }
 b.finish();grove.finish();
}
function tileShade(){return clay}

// Two variable-height paths and rough stepped blocks follow the far waterline.
// Points use the same analytic survey as the rest of the foreshore.
function oppositeQuays(){
 const b=new Batch('江北 · 分级驳岸与浅滩步道');
 rng=526013;
 function pathPoint(x,layer){
 let r=(layer?14.7:6.37)+(1.88+layer)*sin(x*.019+layer*.6)+.87*sin(.079*x);
 let y=layer?-4.83:-.34;
 return [x,y+.51*sin(x*.034)+.17*cos(x*.066),north(x)-r]
 }
 for(let x=-1452;x<1452;x+=6){
 let k=.76*exp(-abs(x)*.0013);
 for(let j=0;j<2;j++){
 let a=pathPoint(x,j),q=pathPoint(x+6,j);
 const d=1.1+j*.48;
 b.ribbon(offset(a,0,0,d),offset(q,0,0,d),offset(q,0,0,-d),offset(a,0,0,-d),stone,12);
 for(let s of [-1,1])b.ribbon(offset(a,0,0,s*d),offset(q,0,0,s*d),offset(q,0,-7,s*d),offset(a,0,-7,s*d),rgb(0x534c46),12);
 if((x+(j?6:0))%18===0&&random()<.77){
 b.box(a[0],a[1]+.47,a[2]-.57,.19,1.07,.21,ebony,9);
 b.box(a[0],a[1]+1.06,a[2]-.57,.51,.28,.44,scale(pick(honey,pearl,frost),k*.95),1)
 }
 if(j&&cos(x*.023)>.04){
 b.rod(offset(a,-.015,-.32,-d),offset(q,.015,-.32,-d),.113,scale(amber,.19*k),1)
 }
 }
 if(abs(x-178)>32&&random()<.72){
 let P=pathPoint(x,1),j=random(2.72,4.84);
 crag(b,x,P[1]-j,P[2]-3,random(2.31,4.32),j*1.83,random(2.52,4.9),rgb(0x4d4a42));
 }
 if(x%108===0&&abs(x-178)>29){
 let p=pathPoint(x,0),q=pathPoint(x,1);
 for(let i=0;i<24;i++){
 let u=mid(p,q,i/24);b.box(u[0],u[1]-2.74,u[2],3.26,5.54,.57,stone,12)
 }
 }
 }
 b.finish()
}

// Three connected flights of the hillside promenade wind below the road bridge.
// The cross sections follow the same terrain function as the cliff, including the bend in plan.
function hillsideWalk(){
 const b=new Batch('桥头折返步道与沿坡小街');
 const path=[[190.632,7.49],[181.3,6.02],[165,5.38],[161.4,6.8],[159.7,9.78],[162.1,13.26],[171.67,13.4],[182.45,14.13],[185.32,16.56],[181.73,19.89],[161.66,20.39],[158.8,22.73],[161.1,25.48],[177,25.6],[191,26.7],[200,28.5]];
 const point=([x,r])=>[x,ground(x,r)+.86,bend(x)-r];
 let count=0;
 for(let i=1;i<path.length;i++){
 const a=path[i-1],c=path[i],len=hypot(c[0]-a[0],c[1]-a[1]),n=ceil(len/.78);
 
 let qa=new T.Quaternion().setFromAxisAngle(up,atan2(c[1]-a[1],c[0]-a[0]));
 for(let j=0;j<n;j++){
 let u=point(mid(a,c,(j+.5)/n));
 let h=max(...[-1.29,0,1.29].map(d=>ground(u[0],bend(u[0])-u[2]+d)))+1.13;
 if(i===1){
 const dist=j/(n-1);
 h=mix(lookout.base,h,smooth(0,.883,dist));
 if(j===0){lookout.branch={x:u[0],z:u[2],h,idx:0};lookout.path=b.g}
 }
 if(i===path.length-1&&j===n-1)inclineCheck.lowerY=h;
 b.box(u[0],h-3.46,u[2],len/n+.066,6.92,2.68,rgb(0x66584a),12,0,0,qa);
 for(let d of [-1.25,1.25]){
 let t=V(0,0,d).applyQuaternion(qa);
 b.box(u[0]+t.x,h+.22,u[2]+t.z,len/n+.083,.56,.157,stone,12,0,0,qa);
 if(d>0&&j%4!==1)b.box(u[0]+t.x,h+.49,u[2]+t.z,len/n*.98,.069,.16,scale(amber,.12+.1*sin(count*.071)),1,0,0,qa)
 }
 if(count%9===2&&!(i>4&&count%5===3)){
 let t=V(0,0,-1.25).applyQuaternion(qa);
 let x=u[0]+t.x,z=u[2]+t.z;
 b.put(pipe,x,h+1.07,z,.107,2.16,.107,brass,14);
 b.put(globe,x,h+2.19,z,.38,.49,.38,scale(pearl,.72),1);
 emit(x,h+2.12,z,[1,.58,.191],11,5.17,-1)
 }
 count++
 }
 }
 for(let [x,r] of [[166.1,9.347],[174.38,10.07],[176,22.7],[189,21],[200,22],[165.47,16.4],[158.53,2.97],[179,2.6]]){
 let y=ground(x,r),z=bend(x)-r;
 emit(x,y+1.62,z+2.71,[.83,.51,.18],49,8.67);
 tree(b,x,y-1.22,z,random(4.31,6.78),true)
 }
 // Planted ledges at the river-facing ends of the switchbacks.
 const saved=rng;rng=818435;
 for(const [x,r,H] of [[155.44,14.56,7.22],[151.51,15.54,8.24],[161.5,16.53,4.19],[172.76,16.7,5.56],[185.264,10.23,6.48],[187.315,3.5,7.77],[189.28,13.833,8.55],[197.632,18.183,6.65],[205.768,21.447,7.57],[176.53,31.552,6.318],[168.98,32.27,10.176],[192.237,32.27,8.6]]){
 const z=bend(x)-r,y=shoreHeight(x,z,true);
 tree(b,x,y-.347,z,H,true);
 for(let j=0;j<5;j++){
 let X=x+random(-1.278,1.278),Z=z+random(-.674,.674);
 const h=shoreHeight(X,Z,true);
 b.put(sprayGeometry,X,h+.485,Z,1.73,1.42,1.74,rgb(pick(0x334b36,0x404435,0x345343)),5,euler(.17,2.13*j,-.14),j%4)
 }
 }
 rng=saved;b.finish()
}

// Stairway on the eastern abutment. Height is sampled on both sides, then relaxed
// to maintain a maximum step and to close the landings at the hairpins.
const inclineCheck={};
function bluffRoute(){
 const b=new Batch('桥东石梯与背街入口');
 const spine=[[200,28.5],[211,33],[199.5,39.5],[211,46.5],[199.5,53],[210,60],[198.9,67],[211,73.8],[200,80.5],[212,86],[201.5,89.14],[211.07,91.69],[212,92.62]];
 const points=[];
 for(let j=1;j<spine.length;j++){
 let p=spine[j-1],q=spine[j],n=ceil(hypot(p[0]-q[0],p[1]-q[1])/.34);
 for(let i=0;i<n;i++){
 let [x,r]=mid(p,q,(i+.5)/n),z=bend(x)-r;
 let floor=max(...[-1.33,0,1.33].flatMap(dx=>[-1,1].map(dz=>ground(x+dx,bend(x+dx)-z+dz))));
 points.push({x,z,h:floor+.71,j,landing:i===0})
 }
 }
 const upper=points.at(-1);
 const junction=points.find(p=>p.j===6);
 junction.h=max(junction.h,40.7);
 points[0].h=inclineCheck.lowerY;
 upper.h=70.44;
 // Vertical cut, tread and parapets use one shared pair of frontage points.
 b.box(212,61.434,-93.059,3.44,18.012,1.986,rgb(0x69544b),12);
 b.box(213.62,70.72,-93.061,.168,.59,1.974,stone,12);
 b.box(210.388,70.72,-93.74,.168,.59,.471,stone,12);
 for(let i=1;i<points.length;i++)points[i].h=max(points[i].h,points[i-1].h-.182);
 for(let i=points.length-2;i>=0;i--)points[i].h=max(points[i].h,points[i+1].h-.182);
 for(let i=0;i<points.length;i++){
 if(i===0){
 const delta=points.map((u,k)=>k?abs(u.h-points[k-1].h):0);
 const run=points.map((u,k)=>k?hypot(u.x-points[k-1].x,u.z-points[k-1].z):0);
 Object.assign(inclineCheck,{count:points.length,maxRise:max(...delta),maxPlanStep:max(...run),upperY:upper.h,lowerGap:abs(points[0].h-inclineCheck.lowerY),exitOpening:3.68})
 }
 if(i===0)hillArcade(b,junction,points);
 let {x,h,z,j,landing}=points[i],q=points[min(points.length-1,i+1)],p=points[max(0,i-1)];
 let turn=qy(atan2(p.z-q.z,q.x-p.x));
 let a=V(0,0,1.134).applyQuaternion(turn);
 if(landing){
 b.put(pipe,x,h-6.1,z,3.28,12.17,3.28,rgb(0x514340),12);
 }
 b.box(x,h-6.093,z,.48,12.186,2.48,rgb(0x5c554b),12,0,0,turn);
 if(!landing&&p.j===q.j&&i<points.length-4&&hypot(x-junction.x,z-junction.z)>2.15)for(let s of [-1,1]){
 let X=x+a.x*s,Z=z+a.z*s;
 b.box(X,h+.21,Z,.495,.562,.157,stone,12,0,0,turn);
 if(i%4!==0)b.box(X,h+.492,Z,.368,.053,.15,scale(honey,.15*(1.18+.54*cos(i*.073))),1,0,0,turn);
 }
 if(i%27===10&&i<points.length-6&&hypot(x-junction.x,z-junction.z)>2.15){
 let X=x+a.x,Z=z+a.z;
 b.put(pipe,X,h+1.14,Z,.114,2.31,.114,stone,9);
 b.put(globe,X,h+2.363,Z,.338,.424,.336,scale(pearl,.64),1);
 emit(X,h+2.27,Z,[1,.548,.236],14,5.8,-1)
 }
 }
 b.finish()
}

function hillArcade(b,junction,spineSamples){
 const {x:x0,h:y,z:z0}=junction;
 let exit=[[x0,z0],[216,-58.21],[221,-55.8],[226,-51.11],[231,-48.61],[236,-46.8]];
 let extension=0,away=Infinity,closest=Infinity;
 for(let i=1;i<exit.length;i++){
 let a=exit[i-1],v=exit[i],l=hypot(v[0]-a[0],v[1]-a[1]),N=ceil(l/.45);
 let turn=qy(atan2(a[1]-v[1],v[0]-a[0]));
 for(let j=0;j<N;j++,extension++){
 let [X,Z]=mid(a,v,(j+.5)/N),H=y+min(4.62,extension*.082);
 b.box(X,H-6.2,Z,l/N+.094,12.4,3.02,rgb(0x5d5244),12,0,0,turn);
 if(extension<4)continue;
 let distance=hypot(X-x0,Z-z0);
 if(distance>3.5)for(let pt of spineSamples)if(hypot(pt.x-x0,pt.z-z0)>2.1)away=min(away,hypot(X-pt.x,Z-pt.z));
 for(let [xShop,back,width] of [[215.4,-63.08,4.9],[221.3,-61.13,5.26],[226.6,-56.87,4.34],[232,-53.69,5.3]]){
 const dx=max(0,abs(X-xShop)-width*.5-.18),dz=max(0,Z-back-1.61);
 closest=min(closest,hypot(dx,dz))
 }
 if(extension>=7)b.box(X,H-4.83,Z-2.56,l/N+1.55,9.62,3.43,rgb(0x4d453e),12);
 let side=V(0,0,1.36).applyQuaternion(turn);
 b.box(X+side.x,H+.27,Z+side.z,l/N+.072,.66,.19,stone,12,0,0,turn);
 if(extension%10===4){
 b.box(X+side.x,H+1.19,Z+side.z,.123,2.43,.128,brass,9);
 b.put(globe,X+side.x,H+2.45,Z+side.z,.51,.41,.51,scale(honey,.92),1);
 emit(X+side.x,H+2.44,Z+side.z,[1,.49,.17],15,7.,-1)
 }
 }
 }
 for(let [X,dy,Z,W] of [[215.4,.94,-63.08,4.9],[221.3,2.05,-61.13,5.26],[226.6,3.17,-56.87,4.34],[232,4.18,-53.69,5.3]]){
 let Y=y+dy;
 b.box(X,Y-5,Z-1.43,W+.36,10.21,6.08,rgb(0x57483c),12);
 b.box(X,Y+1.92,Z-1.73,W,3.84,4.13,rgb(0x382a25),12);
 for(let u of [-1,0,1])b.box(X+u*W*.31,Y+1.88,Z+.39,W*.26,2.62,.26,scale(u?[.477,.21,.064]:[.083,.134,.177],.6+.32*sin(X+u)),15,X+u);
 b.box(X,Y+3.96,Z-1.58,W+.36,.3,5.46,tileShade());
 b.box(X,Y+3.814,Z+1.14,W+.31,.085,.093,scale(honey,.42),1);
 emit(X,Y+3.77,Z+1.13,[1,.42,.081],14,6,-1)
 }
 let state=rng;rng=33477;
 for(let i=0;i<124;i++){
 let X=random(216,247),r=random(41,79),Z=bend(X)-r;
 if(reservedStreet(X,Z,3.16)||publicWay(X,Z,3.16))continue;
 let gap=Infinity;
 for(let j=1;j<exit.length;j++)for(let k=0;k<=8;k++){
 let t=mid(exit[j-1],exit[j],k/8);gap=min(gap,hypot(t[0]-X,t[1]-Z))
 }
 if(gap<7.8)continue;
 let surface=ground(X,r);
 if(i%4===0)tree(b,X,surface-1.58,Z,random(3.4,7.8),true);
 else crag(b,X,surface-1.51,Z,random(1.31,3.55),random(2.2,5.12),random(1.12,2.56),rgb(pick(0x393c32,0x313c33,0x494038)));
 if(i%17===0)emit(X,surface+1.63,Z+1.9,[.86,.53,.24],33,6.79,1);
 }
 rng=state;
 inclineCheck.kioskWalk={runs:exit.length-1,steps:extension,mainLaneEdgeMargin:away-1.51-1.24,shopEdgeMargin:closest-1.51,branchStart:[x0,y,z0]};
}

// Three-quarter corner of the east hotel. Each jutting floor has its own solid return.
function eastHotel(){
 const b=new Batch('东街转角 · 退层商厦');
 const X=114.3,Z=-25.25,cap=78.32;
 b.box(X,12.1,Z,21.2,24.2,9.02,rgb(0x403b39),12);
 b.box(X,32.86,Z,20.72,17.38,8.8,rgb(0x292836),4,.49,.031);
 for(let i=0;i<5;i++){
 let y=24.28+3.44*i;
 b.box(X,y,Z,21.37,.51,9.28,stone,12);
 for(let k=-4;k<=4;k++){
 let x=X+2.18*k;
 b.box(x,y+1.69,Z+4.41,.21,3.44,.43,stone,12);
 if((i+k+7)%4===0)b.box(x+1,y+1.79,Z+4.43,1.5,1.92,.21,[.068,.05,.021],15,.23*k+.07*i)
 }
 }
 b.box(X,41.2,Z,21.26,.58,9.74,rgb(0x594a42),12);
 b.box(X-1,59.85,Z,17.92,37.21,8.51,rgb(0x171824),4,.53,.421);
 for(let i=0;i<10;i++){
 let y=41.82+3.66*i;
 b.box(X-1,y,Z,18.32,.32,8.77,rgb(0x312832),12);
 if(i<3)b.box(X-1,y-.07,Z+4.41,17.75,.08,.12,[.11,.062,.029],1)
 }
 b.box(X-1,cap,Z,18.31,.64,8.89,stone,12);
 b.box(X-1,cap+1.6,Z-.4,8.32,3.05,5.16,rgb(0x37373b),12);
 b.finish()
}

// Low riverside arcades follow the triangulated seawall. Each bay has a local tangent and
// a closed return at its outer edge. The light falls away in small separated groups.
function quayGalleries(){
 const old=rng;rng=78119;
 for(let side of [-1,1]){
 let n=side===1?21:15;
 for(let j=0;j<n;j++){
 let u=(108+6*j)*side,v=u+side*6,x=(u+v)*.5;
 const a=bend(u),d=bend(v)-a,L=hypot(6,d),phi=-atan2(d*side,6),centre=a+d*.5+25.36;
 const b=new Batch('沿江檐廊 '+x);
 b.g.position.set(x,0,centre);b.g.rotation.y=phi;
 const point=(p,y,z)=>b.g.localToWorld(V(p,y,z)).toArray();
 const fall=1-smooth(.0,n+.56,j);
 const district=side===1?j<5||j>=7&&j<11||j>=14&&j<17:j<4||j===7||j===8;
 const k=(.21+.79*fall)*(.71+.3*sin(j*.791))*(side>0?1:.78);
 let c=side>0&&j%4!==2?[.25,.51,.799]:[.837,.381,.123];
 let stonework=rgb(0x5a5149),copper=rgb(0x55392e);
 const h=3.48;
 b.box(0,h-.201,0,L+.01,.402,4.021,stonework,12);
 b.box(0,h+3.985,-.081,L+.019,.303,4.208,stonework,12);
 b.box(0,h+4.195,-.063,L+.044,.181,4.294,copper,9);
 for(let t of [-1,1]){
 b.box(t*(L*.5-.222),h+1.89,1.265,.321,3.937,.484,stonework,12);
 b.box(t*(L*.5-.222),h-.61,1.265,.468,1.31,.57,stonework,12);
 }
 b.box(0,h+1.734,-1.287,L-.37,3.548,1.02,rgb(0x282932),12);
 if(district){
 const bays=(j%4===2?3:2),w=(L-.602)/bays;
 for(let i=0;i<bays;i++){
 const X=(i+.5-bays*.5)*w;
 b.box(X,h+1.683,-.758,w-.129,2.764,.096,scale(c,.71*k),23,8+(i+j)%4,k*random(.21,1.05));
 b.box(X-w*.5+.05,h+1.61,-.656,.13,3.209,.244,copper,2);
 b.box(X,h+.568,-.663,w,.098,.244,copper,2);
 b.box(X,h+2.716,-.663,w,.086,.244,copper,2);
 b.box(X,h+3.159,-.342,w-.216,.239,1.341,stone,9);
 b.box(X,h+3.037,.14,w*.78,.068,.111,scale(c,k*.47),1);
 }
 b.box(0,h+3.513,.38,L-.666,.63,1.89,copper,9);
 b.box(0,h+3.25,1.31,L-.772,.061,.07,scale(c,.396*k),1);
 emit(...point(.31,h+3.107,.923),c,13.25*k,5.76,-1);
 }else{
 for(let m=-4;m<=4;m++)b.box(m*.515,h+1.61,-.718,.21,3.219,.211,copper,2);
 b.box(0,h+3.254,-.6,L-.26,.19,.354,stonework,12)
 }
 b.box(0,h+.981,1.827,L,.088,.083,brass,9);
 for(let q=0;q<9;q++)b.box((q-4)*(L-.25)/8,h+.511,1.827,.051,1.028,.059,brass,9);
 b.box(0,h-.02,2.02,L,.069,.064,scale(c,.109*k),1);
 b.finish()
 }
 }
 rng=old
}
