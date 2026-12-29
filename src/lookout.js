// 4b. The public balcony between the upper street, the waterfront stair and
// the bridge path. A finished interpretation of the site; all heights use
// this project's river datum. The escalator hall and roof steps are separate.
const lookout={
 base:10.855,bridge:62.985,lift:6.772,
 minX:190.518,maxX:209.929,west:194.262,east:206.265,front:-4.594,rear:-13.881,
 landingY:[],posts:[],routes:[],platforms:[],roofStairs:[],entry:[],people:[],markers:[],gates:[],plants:[]
};
function bridgeLookout(){
 const restore=rng;rng=411392;
 const b=new Batch('桥东扶梯 · 钢柱与层台'),f=new Batch('城市阳台 · 护栏与遮阳格栅'),
    glass=new Batch('观景台 · 通透护屏'),es=new Batch('沧白路与嘉滨路 · 双向扶梯'),
    h=new Batch('桥东扶梯 · 退台花池');
 const F=lookout,{base,bridge,lift,minX:x0,maxX:x1,west:A,east:B,rear:R,front:Z}=F;
 const heart=(A+B)*.5,frontSide=-6.367,backSide=-13.15;
 const sandstone=rgb(0x847567),granite=rgb(0x72675f),charcoal=rgb(0x262329),
    bronze=rgb(0x63594d),iron=rgb(0x384148),rosewood=rgb(0x393a40),
    timber=rgb(0x575252),copper=rgb(0x8b6038),plantSoil=rgb(0x2c3327);
 const linen=[1,.674,.329],lightGold=[.614,.48,.321],cool=[.387,.681,.849];
 const topY=base+6*lift,midH=(topY+bridge)*.5;
 const levels=Array.from({length:7},(_,i)=>base+i*lift).concat(midH,bridge);
 F.landingY=levels;
 // Corners are set back from the road. The service platform behind the
 // entrance follows the existing sloping path below the bridge on the west side.
 function plate(xa,xb,za,zb,y,d,color=sandstone,name=''){
 const idx=b.box((xa+xb)*.5,y-d*.5,(za+zb)*.5,xb-xa,d,zb-za,color,12);
 if(name)F.platforms.push({name,idx,xa,xb,za,zb,y});
 return idx
 }
 function lightPost(p,tone=linen,k=1){
 const [x,y,z]=p;
 b.box(x,y+.41,z,.145,.842,.156,iron,9);
 b.box(x,y+.807,z,.202,.213,.198,scale(tone,.617*k),1);
 b.box(x,y+.947,z,.231,.098,.231,bronze,9);
 emit(x,y+.756,z+.087,tone,6.830*k,3.611,-1)
 }
 function pane(a,c,y1=0,y2=1,tint=.0){
 glass.ribbon(offset(a,0,y1,0),offset(c,0,y1,0),offset(c,0,y2,0),offset(a,0,y2,0),rgb(0x485552),47,tint)
 }
 function bal(a,c,height=1.105,type=1,light=0){
 const n=max(1,ceil(hypot(a[0]-c[0],a[2]-c[2])/1.343));
 f.rod(offset(a,0,height,0),offset(c,0,height,0),.092,bronze,9,.103);
 f.rod(offset(a,0,.112,0),offset(c,0,.112,0),.081,iron,9);
 for(let j=0;j<=n;j++){
 let p=mid(a,c,j/n);
 f.rod(offset(p,0,-.048,0),offset(p,0,height+.023,0),.065,iron,9);
 if(j===n)break;
 let q=mid(a,c,(j+1)/n);
 if(type===1)pane(p,q,.152,height-.055);
 else{
 const m=mid(p,q);
 f.rod(offset(p,0,height*.56,0),offset(q,0,height*.56,0),.036,bronze,9);
 f.rod(offset(p,0,.383,0),offset(m,0,height-.096,0),.044,timber,2);
 f.rod(offset(m,0,height-.096,0),offset(q,0,.383,0),.044,timber,2);
 f.rod(offset(m,0,.128,0),offset(m,0,height-.142,0),.042,bronze,9)
 }
 }
 if(light)f.rod(offset(a,0,height-.063,.017),offset(c,0,height-.063,.017),.043,scale(linen,light),1)
 }
 function steelColumn(x,z,w,d,head,label){
 const ground=shoreHeight(x,z,true),toe=ground-.824;
 const idx=b.put(pipe,x,(toe+head)*.5,z,w,head-toe,w,rgb(0x807d7a),9);
 b.put(pipe,x,base+.33,z,w+.212,.746,w+.212,granite,12);
 b.put(pipe,x,base+.704,z,w+.231,.092,w+.231,bronze,9);
 F.posts.push({label,idx,ground,head,x,z});
 for(let [k,y] of levels.entries()){
 if(y>head)break;
 b.put(pipe,x,y-.384,z,w+.124,.536,w+.124,iron,9);
 f.put(pipe,x,y-.614,z,w+.161,.087,w+.161,bronze,9);
 }
 }
 function addFigure(x,y,z,angle){
 const n=pedestrians.length;crowd(h,x,y,z,random(.861,1.005),angle);
 if(n<pedestrians.length)F.people.push([x,y,z])
 }
 plate(x0,x1,R,Z,base,3.777,granite,'街口');
 // A thin, recessed bridging stone covers the oblique end of the existing
 // hillside paving without sharing the same surface as the first tread.
 plate(x0-.556,x0+.117,-8.794,-5.911,base-.023,.273,granite,'坡道接口');
 // Fixed arrival stair. Its lower riser bears on the riverside paving. Keep
 // the full width available between the two return garden walls.
 const street=8.2,firstZ=-.016,entryN=15,depth=(firstZ-Z)/entryN,entryRise=(base-street)/(entryN+1);
 for(let i=0;i<entryN;i++){
 const y=street+entryRise*(i+1),z=firstZ-(i+.5)*depth;
 const idx=b.box(200.278,(y+7.813)*.5,z,9.774,y-7.813,depth+.0014,sandstone,12);
 F.entry.push({idx,y,z,x:200.278});
 if(i%4===1)f.box(200.278,y-.063,z+depth*.5,9.651,.036,.039,scale(linen,.294),1);
 if(i>0&&i%3===2)f.box(200.278,y+.003,z+.086,9.61,.019,.031,bronze,9)
 }
 for(let [u,s] of [[195.367,-1],[205.171,1]]){
 const l=u+s*.487;
 bal([u,street+.144,firstZ-.088],[u,base,Z-.036],.936,1);
 for(let i=0;i<5;i++){
 const z=firstZ-(i+.5)*depth*3,y=street+(2.591+i*3)*entryRise;
 b.box(l,(y+8.013)*.5,z,.957,y-8.013+.591,depth*3+.012,granite,12);
 b.box(l,y+.295,z,.996,.117,depth*3+.018,bronze,9);
 if(i%2===0)lightPost([l,y+.352,z],linen,.748)
 }
 }
 // Twelve load-bearing posts and broad spandrels. No exposed temporary bracing.
 for(let x of [190.817,193.944,206.58,209.596])for(let z of [-4.939,x>209?-8.944:-9.827,-13.588]){
 const wide=(x<191.447||x>209.447)?.587:.514;
 steelColumn(x,z,wide,.368,bridge-.066,'主柱');
 }
 // A separate pair of shadow lines and strip lights are integrated in each
 // projecting cornice. Plan depth varies around the stair entrances.
 function edgeCourse(a,c,j,daylight){
 const [x,y,z]=a;
 b.rod(offset(a,0,-.323,0),offset(c,0,-.323,0),.49,granite,12,.443);
 f.rod(offset(a,0,-.491,.114),offset(c,0,-.491,.114),.119,iron,9);
 f.rod(offset(a,0,-.207,.153),offset(c,0,-.207,.153),.133,charcoal,9);
 if(daylight){
 f.rod(offset(a,0,-.397,.276),offset(c,0,-.397,.276),.048,scale(lightGold,.229+.041*cos(j*4.081)),1)
 }
 }
 // The three stone strips are the jambs and the sill around the lift.
 // No suspended floor crosses the car's swept volume.
 function eastLanding(y,label){
 plate(B,x1,R,-13.113,y,.359,granite,label+'后梁');
 plate(B,x1,-10.428,Z,y,.359,sandstone,label+'前台');
 plate(B,x1-2.051,-13.113,-10.428,y,.359,sandstone,label+'侧台')
 }
 function porch(level,y){
 const offsetFront=[0,.41,.18,.18,.29,.24,.32,.235,.404][level];
 const left=level===8?190.544:x0,right=level===8?209.777:x1;
 const start=left+.684,end=right-.684;
 const q=Z+offsetFront;
 if(level===0)return;
 if(level!==8){
 eastLanding(y,'东平台'+level);
 plate(x0,A,R,Z,y,.347,sandstone,'西平台'+level);
 plate(A,B,frontSide,Z,y,.347,sandstone,'临江步廊'+level);
 plate(A,B,R,backSide,y,.347,granite,'后过梁'+level);
 b.box(heart,y-.37,-13.584,B-A,.61,.548,rosewood,2);
 b.box(heart,y-.386,-6.012,B-A,.549,.631,rosewood,2);
 bal([A,y,frontSide+.015],[B,y,frontSide+.015],1.076,1);
 bal([A,y,backSide-.025],[B,y,backSide-.025],1.073,0)
 }else{
 // Keep a genuine opening above the last stone flight.
 eastLanding(y,'东端天台');
 plate(x0,A,R,Z,y,.364,sandstone,'西端天台');
 plate(A,B,-10.072,Z,y,.364,sandstone,'桥头大平台');
 plate(A,B,R,backSide,y,.364,granite,'屋面后过梁');
 bal([A,y,-10.052],[B,y,-10.052],1.073,1);
 bal([A,y,backSide-.019],[B,y,backSide-.019],1.073,1);
 b.box(heart,y-.364,-10.002,B-A,.574,.288,bronze,9)
 }
 const reach=offsetFront+.383;
 const d=Z+reach;
 const contour=[[left,y,Z],[start,y,q],[start+1.618,y,d],[end-1.621,y,d],[end,y,q],[right,y,Z]];
 for(let i=1;i<contour.length;i++){
 const a=contour[i-1],c=contour[i];
 const pa=[a[0],y,Z],pc=[c[0],y,Z];
 b.ribbon(pa,a,c,pc,granite,12);
 b.ribbon(offset(pa,0,-.343,0),offset(pc,0,-.343,0),offset(c,0,-.343,0),offset(a,0,-.343,0),granite,12);
 edgeCourse(a,c,level,(level+i)%5!==1);
 bal(a,c,1.081,1,level===8?.069:0)
 }
 const midX=(start+end)*.5;
 // Downlights recess into the canopy underside. The near face is intentionally
 // dark so it does not compete with the old houses to the west.
 for(let j=-2;j<=2;j++){
 const u=midX+j*2.283;
 b.put(pipe,u,y-.398,d-.476,.243,.144,.247,bronze,9);
 b.put(pipe,u,y-.479,d-.476,.167,.056,.166,scale(linen,.427),1);
 if(j%2===0)emit(u,y-.578,d-.476,level===4?cool:linen,12.79,5.981,-1)
 }
 F.markers.push({level,y,z:d,midX,start,end});
 if(level%3===0||level===8){
 for(let j=0;j<3;j++)addFigure(midX+.911*(j-1),y,d-.476+.12*cos(j*3.165),.485*(j-1))
 }else addFigure(midX+1.143*cos(level*7),y,d-.416,.304)
 }
 for(let i=1;i<=8;i++)porch(i,levels[i]);


 // Steel pans under the paired moving stairs. A moving cleat travels just
 // one period before its neighbour takes its place. The end combs cap both
 // ends and prevent the cyclic return from showing through the landings.
 function escalator(floor,dir,z,uphill){
 const sign=uphill?1:-1;
 const Y=levels[floor],L=B-A,n=38,run=L/n,dy=lift/n;
 const reach=(t,dz=0,dh=0)=>[dir>0?A+t*L:B-t*L,Y+t*lift+dh,z+dz];
 const near=reach(0),far=reach(1),ids=[];
 // Bronze and enamel flanks are one piece each. The steel soffit is
 // carried by the transverse landing girders at the two platform ends.
 b.rod(offset(near,-dir*.113,-.617,0),offset(far,dir*.173,-.617,0),.424,iron,9,1.296);
 for(let side of [-1,1]){
 const dz=.613*side;
 b.rod(reach(0,dz,-.337),reach(1,dz,-.337),.714,bronze,9,.147);
 b.rod(reach(0,dz-.016*side,-.156),reach(1,dz-.016*side,-.156),.416,charcoal,9,.168);
 b.rod(reach(0,dz,.017),reach(1,dz,.017),.122,steelChrome(),9,.172);
 pane(reach(0,dz),reach(1,dz),.027,.925,.062);
 for(let k=1;k<6;k++){
 const p=reach(k/6,dz,.021);
 f.rod(p,offset(p,0,.882,0),.022,steelChrome(),9,.028)
 }
 // Black rubber handgrips turn around the landing return rollers.
 b.rod(reach(0,dz,.964),reach(1,dz,.964),.09,charcoal,9,.12,pipe);
 for(let j=1;j<11;j++){
 const u=(j-.5)/10;
 const p=reach(u,dz-.085*side,.068);
 f.rod(reach(u-.016,dz-.083*side,.063),reach(u+.016,dz-.083*side,.063),.037,scale(uphill?linen:cool,.247),1);
 if(side===1&&j%4===2)emit(p[0],p[1]+.181,p[2]-.164,uphill?linen:cool,1.792,1.992,-1)
 }
 f.rod(reach(0,dz+side*.048,.836),reach(1,dz+side*.048,.836),.025,scale(uphill?linen:cool,.163),1);
 for(let k=0;k<2;k++){
 const stop=k===0?-dir:dir;
 const p=reach(k,dz,.964),q=offset(p,stop*.344,0,0);
 b.rod(p,q,.096,charcoal,9,.119,pipe);
 b.box(p[0]+stop*.181,p[1]-.489,p[2],.392,.901,.097,steelChrome(),9);
 b.put(pipe,q[0],q[1]-.23,q[2],.46,.121,.46,iron,9,euler(PI*.5,0,0));
 b.rod(offset(p,stop*.406,-.272,0),offset(p,stop*.406,-1.062,0),.147,bronze,9);
 b.box(p[0]+stop*.481,p[1]-.419,p[2],.081,.099,.087,scale(k===(uphill?0:1)?[.021,.834,.411]:[.732,.028,.006],.537),1)
 }
 }
 for(let i=0;i<n;i++){
 const u=(i+.5)/n,t=reach(u,0,-.136);
 const box=es.box(t[0],t[1],z,run+.001,.272,1.093,rgb(0x8e8573),44,dir*sign*run,sign*dy);
 ids.push(box)
 }
 for(let k=0;k<=1;k++){
 const toe=reach(k),d=k===0?-dir:dir;
 b.box(toe[0]+.242*d,toe[1]-.049,z,.823,.114,1.154,iron,9);
 for(let j=-8;j<=8;j++){
 f.box(toe[0]-.033*d,toe[1]+.009,z+j*.063,.231,.021,.031,copper,9)
 }
 }
 F.routes.push({floor,dir,uphill,z,near,far,run,dy,ids})
 }
 function steelChrome(){return rgb(0x7f8580)}
 for(let j=0;j<6;j++){
 const s=j%2?-1:1;
 const z=s===1?-8.061:-11.524;
 for(let k of [-1,1])escalator(j,s,z+k*.824,k===1);
 }
 // Final ascent: two stone flights open out to a planted roof terrace.
 function roofStair(i,z){
 const s=i===6?1:-1;
 const count=34,d=(B-A)/count,r=(levels[i+1]-levels[i])/(count+1);
 const start=s>0?A:B,end=s>0?B:A;
 const at=(x,y,edge)=>[x,y,z+edge];
 for(let k=0;k<count;k++){
 const x=start+s*(k+.5)*d,y=levels[i]+(k+1)*r;
 const id=b.box(x,y-.148,z,d+.002,.296,2.586,granite,12);
 if(k%4===2)f.box(x-s*(d*.5-.038),y+.004,z,.038,.014,2.172,scale(linen,.23),1);
 F.roofStairs.push({id,x,y,z,i})
 }
 for(let edge of [-1.237,1.237]){
 const a=at(start,levels[i],edge),c=at(end,levels[i+1],edge);
 b.rod(offset(a,0,-.253,0),offset(c,0,-.253,0),.336,bronze,9,.218);
 b.rod(offset(a,0,1.019,0),offset(c,0,1.019,0),.089,timber,9,.088,pipe);
 for(let k=0;k<=count;k++){
 const p=mid(a,c,k/count);
 f.rod(offset(p,0,-.121,0),offset(p,0,1.043,0),k%4===0?.073:.032,iron,9)
 }
 }
 b.rod(at(start,levels[i]-.417,0),at(end,levels[i+1]-.417,0),.326,iron,9,2.211)
 }
 roofStair(6,-8.163);roofStair(7,-11.551);
 // Protect the closed side of the atrium; openings remain on the arrival end.
 for(let j=1;j<=8;j++){
 const y=levels[j],X=j%2===0?B:A;
 bal([X,y,backSide],[X,y,j===8?-10.064:frontSide],1.07,1);

 }
 for(let j=0;j<9;j++){
 const y=levels[j];
 bal([x0+.049,y,R+.086],[x1-.053,y,R+.086],1.127,j%2);
 bal([x1-.06,y,-10.433],[x1-.06,y,Z],1.137,1);
 if(j===0){
 bal([x0+.07,y,R+.041],[x0+.07,y,-8.748],1.132);
 bal([x0+.07,y,-5.959],[x0+.07,y,Z],1.132);
 for(let [lo,hi] of [[x0,195.414],[205.137,x1]])bal([lo,y,Z-.083],[hi,y,Z-.083],1.113,1);
 }else if(j===8){
 bal([x0+.07,y,R+.041],[x0+.07,y,-11.583],1.157);
 bal([x0+.07,y,-8.631],[x0+.07,y,Z],1.157);
 plate(BX+11.843,x0,-11.595,-8.619,bridge,.294,granite,'桥面接缝');
 for(let z of [-11.583,-8.631])bal([x0+.089,y,z],[BX+11.849,y,z],1.066,1)
 }else bal([x0+.07,y,R+.052],[x0+.07,y,Z],1.112,1);
 }

 // The public lift shares the terrace landings but is outside the two
 // stair lanes. Smoked side panes face the river and the planted facades.
 const elevator={x:x1-1.011,z:-11.774,width:1.982,depth:2.608};
 F.shaft=elevator;
 const {x:ux,z:uz,width:uw,depth:ud}=elevator;
 for(let sign of [-1,1]){
 const xx=ux+sign*uw*.5;
 f.box(ux+sign*.643,(base+bridge)*.5+1.466,uz-1.112,.13,bridge-base+3.276,.147,iron,9);
 for(let t of [-1,1]){
 b.box(xx,.5*(base+bridge)+1.524,uz+t*ud*.5,.113,bridge-base+3.228,.119,bronze,9)
 }
 for(let i=0;i<9;i++){
 let height=i<8?levels[i+1]-levels[i]:2.877;
 pane([xx,levels[i],uz-ud/2],[xx,levels[i],uz+ud/2],.068,height-.076,.026);
 b.box(xx,levels[i]-.009,uz,.164,.183,ud+.076,iron,9);
 f.box(xx+sign*.112,levels[i]+.064,uz,.084,.071,ud-.05,scale(linen,.12),1)
 }
 }
 b.box(ux,.5*(base+bridge)+1.551,uz-ud*.5,uw,bridge-base+3.221,.226,rgb(0x46322b),12);
 b.box(ux,bridge+3.061,uz,uw+.43,.589,ud+.199,rosewood,2);
 b.box(ux,bridge+3.444,uz,uw+.691,.321,ud+.473,copper,9);
 for(let i=0;i<9;i++){
 const y=levels[i],z=uz+ud*.5;
 if(i<8)pane([ux-uw*.5,y,z],[ux+uw*.5,y,z],2.62,levels[i+1]-y-.233,.162);
 b.box(ux,y+1.273,z+.039,uw+.021,2.573,.236,iron,9);
 for(let s of [-1,1]){
 b.box(ux+s*.372,y+1.144,z+.171,.731,2.285,.079,steelChrome(),9);
 b.box(ux+s*.371,y+1.566,z+.217,.436,.94,.039,rgb(0x262f32),10)
 }
 b.box(ux,y+2.486,z+.197,1.831,.153,.249,bronze,9);
 b.box(ux,y+2.434,z+.263,1.497,.059,.181,scale(linen,.532),1);
 b.box(ux-.836,y+1.347,z+.176,.113,.247,.107,bronze,9);
 b.box(ux-.836,y+1.347,z+.229,.069,.121,.033,scale(linen,.811),1);
 emit(ux,y+2.258,z+.814,[.932,.669,.371],13.431,3.32,-1)
 }
 panoramicLift(F,ux,uz,base,bridge);
 // Timber return screens, a ventilated back wall and low ledge seats give
 // the open balconies an inhabited edge without closing off the escalators.
 for(let i=0;i<8;i++){
 const y=levels[i],H=levels[i+1]-y;
 for(let [l,r] of [[x0+.142,194.14],[194.536,206.065],[206.248,x1-.194]]){
 b.box((l+r)*.5,y+H*.5,R+.081,r-l,H-.013,.225,i%3===1?rgb(0x584545):rgb(0x493836),12);
 const n=ceil((r-l)/1.386);
 for(let j=0;j<n;j++){
 const x=l+(r-l)*(j+.5)/n;
 if((j+2*i)%5!==0){
 b.box(x,y+H*.56,R+.191,(r-l)/n-.145,H*.524,.116,scale(i%3===0?cool:linen,(.086+.139*pow(cos(i+j*7),2))*.93),15,i+j*.611);
 f.box(x,y+H*.52,R+.244,.092,H*.633,.094,rosewood,2);
 f.box(x,y+H*.642,R+.253,(r-l)/n,.079,.107,rosewood,2)
 }
 }
 }
 for(let s of [-1,1]){
 const X=s===1?x1-.146:x0+.137;
 const atEast=s===1;
 for(let j=0;j<8;j++){
 let z=-5.982-j*.892;
 if((!i&&!atEast&&z> -9)||(atEast&&z< -9.7)||j%4===i%3)continue;
 b.box(X,y+H*.46,z,.173,H*.979,.157,timber,2);
 f.box(X+.041*s,y+H*.664,z-.137,.115,H*.542,.139,bronze,9);
 if(j%3===1)f.box(X+.099*s,y+H*.587,z,.043,1.618,.088,scale(linen,.163),1)
 }
 }
 for(let x of [192.281,208.169]){
 const zz=x<194.447?-6.323:-8.517;
 b.box(x,y+H-.451,zz,2.816,.236,2.76,rosewood,2);
 f.box(x,y+H-.593,zz,1.494,.067,.205,scale(linen,.63),1);
 emit(x,y+H-.821,zz,linen,38.618,7.471,-1)
 }
 for(let j=0;j<5;j++){
 const X=195.967+j*2.254;
 const end=F.markers[i].z-.172;
 b.box(X,levels[i+1]-.617,(-6.29+end)*.5,.197,.236,6.29+end,rosewood,2);
 b.rod([X,levels[i+1]-.284,-4.678],[X,levels[i+1]-1.086,-6.214],.141,timber,2);
 f.box(X,levels[i+1]-.713,end-.126,.147,.168,.268,brass,9)
 }
 }
 function planter(x,y,z,w,d,height,n){
 b.box(x,y+.257,z,w,.531,d,granite,12);
 b.box(x,y+.549,z,w+.073,.127,d+.087,sandstone,12);
 b.box(x,y+.626,z,w-.12,.095,d-.146,plantSoil,12);
 for(let j=0;j<n;j++){
 const u=x+(j+.5-n*.5)*(w-.236)/n,Y=y+height*.34+.642;
 b.put(pipe,u,Y,z,.041,height*.78,.041,rosewood,2);
 for(let k=0;k<6;k++){
 const a=k*2.179;
 h.put(sprayGeometry,u+.175*cos(a),y+.673+height*(.57+.21*cos(1.37*k)),z+.163*sin(a),height*1.54,height*1.347,height*1.394,rgb(pick(0x54642d,0x496133,0x425132)),5,euler(-.486,a,cos(a)*.43),k%4)
 }
 }
 F.plants.push([x,y,z,w,d])
 }
 for(const {level,y,z,midX,start,end} of F.markers){
 if(level!==1&&level!==4&&level!==6)continue;
 const s=level%3===0?-1:1;
 const u=s===1?end-3.422:start+3.422;
 planter(u,y,z-.482,2.747,.581,.893,5);
 emit(u,y+.683,z-.304,[.653,.783,.48],5.403,2.945,1)
 }
 // Stone planters are on the street side of the entry risers.
 for(const u of [193.309,207.567]){
 const at=-2.361;
 b.box(u,8.097,at,2.211,.652,1.726,granite,12);
 planter(u,8.412,at,2.148,1.638,.893,4);
 tree(h,u,8.861,at,u<194.447?5.28:6.64,true);
 emit(u+.071,9.122,at+.831,[.856,.631,.269],14.643,5.741,1)
 }
 // The top of the hall is a short, flat canopy behind the parapet.
 const cap=bridge+3.28;
 const metal=rgb(0x4a5158),anodised=rgb(0x878580);
 for(let u of [191.997,197.847,204.817])for(let z of [-5.57,u<193?-7.314:-9.535]){
 b.put(pipe,u,bridge+1.593,z,.187,3.252,.187,metal,9);
 b.put(pipe,u,bridge+.223,z,.284,.452,.284,granite,12);
 f.put(pipe,u,cap-.245,z,.259,.146,.259,anodised,9);
 }
 b.box(198.634,cap,-7.517,15.386,.313,5.619,metal,9);
 b.box(198.634,cap+.153,-7.517,15.498,.106,5.725,anodised,9);
 for(let j=0;j<13;j++){
 let x=191.513+j*1.184;
 f.box(x,cap+.236,-7.517,.044,.089,5.59,metal,9);
 if(j%3===1){
 f.box(x,cap-.166,-7.14,.87,.038,.176,scale(linen,.54),1);
 emit(x,cap-.364,-7.14,linen,18.2,5.03,-1)
 }
 }
 // Two small river-facing lanterns fixed to the canopy outriggers.
 // The pendant swing stays outside the handrail.
 for(const X of [197.847,204.817]){
 b.box(X,cap-.246,-4.36,.092,.132,3.11,metal,9);
 b.rod([X,cap-.855,-5.57],[X,cap-.238,-4.414],.079,bronze,9);
 f.box(X,cap-.249,-2.813,.133,.156,.18,bronze,9);
 lantern(f,X,cap-.304,-2.978,.602,X*.36);
 }
 for(let i=0;i<5;i++)addFigure(197.878+i*1.641,bridge,-6.527+.287*sin(i),i*.725);
 // Slim suspended rain guard protecting the two street entrances.
 for(const x of [193.967,206.557]){
 b.put(pipe,x,base+1.939,-4.283,.162,3.965,.162,metal,9);
 b.rod([x,base+3.823,-4.825],[x,base+3.823,-1.826],.133,metal,9);
 b.rod([x,base+5.534,-4.847],[x,base+3.914,-1.907],.052,anodised,9);
 }
 b.box(200.267,base+3.95,-3.36,13.874,.18,3.293,metal,9);
 for(let j=0;j<10;j++){
 const x=194.347+j*1.328;
 b.box(x,base+4.061,-3.36,.07,.062,3.267,anodised,9);
 if(j%2===1){
 b.box(x,base+3.828,-2.67,.691,.073,.107,scale(linen,.534),1);
 emit(x,base+3.556,-2.669,linen,28.688,5.924,-1)
 }
 }
 // The landing glazing is recessed behind the open walkway. The inside
 // remains legible, while headlight glints stay low on the outer fascias.
 for(let level=1;level<8;level++){
 const y=levels[level],H=levels[level+1]-y;
 const d=frontSide+.108,from=A+.04,to=B-.04;
 const split=7;
 for(let j=0;j<split;j++){
 const u=mix(from,to,j/split),v=mix(from,to,(j+1)/split);
 pane([u,y,d],[v,y,d],1.093,H-.565,.093+.039*cos(.87*j+level));
 f.box(u,y+H*.5,d,.072,H-.378,.146,metal,9);
 }
 b.box(heart,y+.434,d+.097,to-from,.817,.135,iron,9);
 b.box(heart,y+H-.814,d+.186,to-from,1.032,.24,metal,9);
 for(let j=0;j<4;j++)f.box(heart,y+H-.716-.137*j,d+.329,to-from,.081,.086,iron,9);
 for(const side of [-1,1]){
 const u=heart+side*4.244;
 b.box(u,y+H*.48,d+.184,1.476,H-.496,.284,iron,9);
 for(let j=0;j<6;j++)f.box(u+(j-2.5)*.247,y+H*.48,d+.39,.078,H-.462,.202,level%3===0?bronze:metal,9);
 }
 }
 // Deep reveals and paired vertical fins on both end bays leave the flights visible.
 for(let i=0;i<8;i++){
 const y=levels[i],H=levels[i+1]-y;
 for(const side of [-1,1]){
 const cx=side<0?192.382:208.104;
 if(i>0){
 const from=cx-1.342,to=cx+1.342;
 pane([from,y,-4.894],[to,y,-4.894],.13,H-.426,.036);
 for(let j=0;j<=6;j++){
 const x=from+(to-from)*j/6;
 f.box(x,y+H*.479,-4.883,.078,H-.275,.241,j===0||j===6?metal:bronze,9);
 }
 }
 }
 }
 F.frame=b.finish();F.detail=f.finish();F.glass=glass.finish();F.drive=es.finish();F.garden=h.finish();
 rng=restore
}

// A glazed cabin moves on two fixed guides. Travel is linear between
// acceleration zones and stops at both terminal sills for three seconds.
function panoramicLift(F,x,z,lo,hi){
 const cabin=new Batch('临江观景厢');
 const frame=rgb(0x545052),wood=rgb(0x744529),lamp=[.971,.657,.309];
 const width=1.634,depth=1.877;
 cabin.box(0,.031,0,width,.188,depth,frame,9);
 cabin.box(0,2.397,0,width,.219,depth,wood,9);
 cabin.box(0,2.264,0,1.496,.069,1.685,scale(lamp,.507),1);
 for(let s of [-1,1]){
 for(let q of [-1,1]){
 cabin.box(s*width*.481,1.224,q*depth*.476,.091,2.267,.097,frame,9);
 cabin.box(s*width*.481,1.91,q*depth*.476,.117,.097,.125,wood,9)
 }
 cabin.box(s*width*.493,.398,0,.105,.613,depth,wood,2);
 cabin.box(s*width*.51,.726,0,.094,.103,depth,scale(lamp,.647),1);
 cabin.box(s*width*.511,2.319,0,.067,.064,depth,scale(lamp,.437),1);
 cabin.box(s*.641,1.274,-depth*.512,.198,2.516,.239,frame,9);
 cabin.box(s*.377,1.235,.873,.738,2.105,.102,steelTrim(),9);
 }
 function steelTrim(){return rgb(0x68685e)}
 cabin.box(0,1.188,-depth*.456,1.581,2.278,.141,bronzeLift(),9);
 function bronzeLift(){return rgb(0x765231)}
 for(let i=-2;i<=2;i++)cabin.box(.244*i,1.39,-.766,.052,1.551,.107,scale(lamp,.326),1);
 const car=cabin.finish(),D=hi-lo,wait=3,run=28,ramp=2.4,span=run+wait;
 function yAt(t){
 const a=((t%(span*2))+span*2)%(span*2);
 let s=min(run,max(0,(a>span?2*span-a:a)-wait*.5));
 const track=run-ramp;
 let m=s<ramp?.5*s*s/ramp:s>run-ramp?track-.5*sqJS(run-s)/ramp:s-ramp*.5;
 return lo+D*m/track
 }
 const move=t=>car.position.set(x,yAt(t)+.066,z);
 move(0);motion.push(move);F.car={x,z,width,depth,lo,hi,yAt,span,run,ramp,move,group:car}
}

