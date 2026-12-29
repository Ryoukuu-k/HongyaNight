// 5d. Detail on the first few streets. The same geometry is visible on the main pass,
// on the river and from the air. No flat skyline cards or camera-facing buildings.
const quarterDetail={porches:0,balconies:0,pots:0,lightFixtures:0,figures:0,gardens:0,pergolas:0};
function highStreetDetails(b,t){
 const {w,d,foot,under,stories,retail:datum,quality:q,affinity:a,rate,style}=t;
 if(q<.235)return;
 const isWood=style==='timber',isStone=style==='brick',near=t.slope===0&&!t.isNorth;
 const head=rate*(near?1.23:.89);
 const rich=near&&q>.566;
 const height=t.floorHeight;
 const center=w*.5;
 const grey=rgb(0x746456),mahogany=rgb(0x6d3423),bronze=rgb(0x98744b);
 const randomBefore=rng;rng=t.seed+47;
 const bayCount=max(2,round(w/4.159));
 const bay=w/bayCount;
 for(let n=0;n<stories;n++){
 const Y=datum+n*height;
 const terrace=isWood||((n+floor(t.profile*12))%3===0)||(style!=='studio'&&n===0);
 if(terrace)quarterDetail.balconies++;
 // A tiled brow, varying projection by facade, with copper rainwater pipe and timber knees.
 if((n===0||n===stories-2&&q>.59)&&(isWood||isStone&&q>.434||rich&&n===0)){
 const lead=isWood?1.822:1.554,y=Y+height-.847;
 const from=-center+.167,to=center-.173;
 const quads=ceil(w/.461);
 quarterDetail.porches++;
 for(let j=0;j<quads;j++){
 const p=(i,v,dy=0)=>[mix(from,to,i/quads),y+.22*pow(abs(2*i/quads-1),6)+dy+v*.673-.094*sin(v*PI),lead-2.268*v];
 b.ribbon(p(j,0),p(j+1,0),p(j+1,1),p(j,1),clay,37,(.241+.797*a)*head*(.766+.34*cos(n+j*2.37)),t.profile,[j,0,j+1,0,j+1,6,j,6]);
 b.rod(p(j,0,-.073),p(j+1,0,-.073),.154,mahogany,38);
 b.rod(p(j,0,-.012),p(j+1,0,-.012),.063,scale(amber,head*(.17+.33*a)),1);
 if(q>.514)b.rod(p(j,0,.046),p(j,1,.046),.089,clay,37,.092,pipe,head*(.26+.28*a),t.profile)
 }
 for(let j=0;j<=bayCount;j++){
 const X=from+(to-from)*j/bayCount;
 b.box(X,y+.248,.408,.136,.177,2.367,mahogany,38,.12*rate);
 b.rod([X,y-1.071,-1.056],[X,y-.087,lead-.052],.165,mahogany,38);
 if(near&&j%2===0){
 b.box(X,y-.161,lead-.294,.121,.122,.796,brass,14);
 b.put(silkBody,X,y-.594,lead-.042,.473,.623,.477,scale([2.54,.04,.008],head*.776),11);
 b.put(pipe,X,y-.268,lead-.042,.145,.283,.142,brass,14);
 b.put(pipe,X,y-.991,lead-.042,.049,.272,.054,scale(vermilion,.481*head),1);
 b.lamp(X,y-.717,lead-.133,[1,.082,.003],head*4.319,3.277,-1)
 }
 }
 }
 if(terrace&&q>.413){
 for(let k=0;k<bayCount;k++){
 const X=bay*(k+.5-bayCount*.5);
 let front=.371;
 if(isWood||k%3===0){
 for(let side of [-1,1]){
 let u=X+side*.408*bay;
 b.box(u,Y+.315,front,.108,.382,.127,scale(honey,.35*head),1);
 b.lamp(u,Y+.451,front-.084,[1,.413,.096],head*7.63,3.487,1)
 }
 }
 if(!isWood&&random()>.53){
 for(let j=0;j<3;j++){
 const xx=X+(j-1)*.473;
 b.put(pipe,xx,Y+.382,.092,.372,.326,.352,rgb(0x88412e),38);
 for(let s of [-1,1])b.put(sprayGeometry,xx,Y+.678,.119,.622,.774,.624,rgb(0x497645),5,euler(-.54,s*1.12,.22),j);
 quarterDetail.pots++
 }
 }else if(near&&isWood){
 for(let m=-1;m<=1;m++){
 let x=X+m*.679;
 for(let s of [-1,1]){
 b.rod([x-.307,Y+.823,.409],[x,Y+.823+.266*s,.409],.049,mahogany,2);
 b.rod([x,Y+.823+.266*s,.409],[x+.307,Y+.823,.409],.049,mahogany,2)
 }
 b.put(globe,x,Y+.821,.409,.114,.113,.144,brass,14)
 }
 }
 }
 }
 }
 // Make the edge of a warm block readable from both diagonals.
 for(let s of [-1,1]){
 const X=s*(center-.071),warm=isWood||t.profile>.58;
 b.box(X,foot+1.527,.758,.161,2.048,.296,districtIron,38);
 b.box(X,foot+1.583,.94,.118,1.614,.086,scale(warm?amber:coldShop,head*.673),1);
 b.box(X,foot+.457,.738,.261,.316,.468,districtStone,38);
 b.lamp(X,foot+.624,1.157,warm?warmShop:coldShop,head*10.72,4.431,1);
 quarterDetail.lightFixtures++;
 if(isWood||isStone&&q>.63){
 let side=s*(center-.038),Y=datum+height*(stories-1);
 for(let j=0;j<4;j++){
 const zz=-1.546-j*min(1.594,(d-2.203)/3);
 b.box(side,Y+.752,zz,.339,.156,1.532,mahogany,38);
 b.box(side+s*.131,Y+.699,zz,.112,.061,1.45,scale(honey,.18*head),1)
 }
 }
 }
 // Shallow shop displays and half shutters give ground level a second depth plane.
 if(rich){
 let cnt=ceil(w/4),width=w/cnt;
 for(let i=0;i<cnt;i++){
 let X=width*(i+.5-cnt*.5);
 if((i+t.group)%4===1)continue;
 b.box(X,foot+.696,.256,width-.627,.252,.437,districtWood,38);
 b.box(X,foot+.337,.183,width-.741,.653,.351,districtIron,38);
 b.box(X,foot+.836,.294,width-.527,.057,.528,bronze,14);
 for(let k=-2;k<=2;k++){
 let u=X+.324*k;
 b.put(pipe,u,foot+.989,.309,.226,.25,.227,k%2?jade:brass,14);
 b.put(pipe,u,foot+1.121,.309,.169,.067,.17,bronze,14)
 }
 }
 }
 rng=randomBefore
}
function flankGardens(){
 const saved=rng;rng=3264;
 const b=new Batch('坡道街园与门前树池'),plant=new Batch('邻里行道树与庭院绿植');
 for(const stair of laneNetwork.steps){
 const gain=taperDistrict(stair.x);
 const N=stair.points.length;
 for(let s of [-1,1]){
 for(let i=4;i<N-4;i+=7+floor(3*random())){
 let [xx,zz]=stair.points[i],x=xx+s*(2.21+.21*cos(i*1.68));
 if(stair.wing>1.14)continue;
 if(reservedStreet(x,zz,1.384))continue;
 let w=random(1.648,2.209),d=random(1.498,2.056);
 const ys=[-1,1].flatMap(a=>[-1,1].map(q=>shoreHeight(x+a*w/2,zz+q*d/2,true)));
 let low=min(...ys)-.42,high=max(...ys)+.194;
 b.box(x,(low+high)*.5,zz,w,high-low,d,rgb(0x625449),12);
 b.box(x,high+.076,zz,w+.104,.205,d+.095,rgb(0x95816d),12);
 b.box(x,high+.113,zz,w-.242,.181,d-.273,rgb(0x3a392f),38);
 if(i%4===0)tree(plant,x,high+.141,zz,random(2.419,4.276),false);
 else for(let k=-2;k<=2;k++){
 const X=x+random(-.327,.327)*w,Z=zz+.179*k;
 let r=random(.786,1.439);
 b.put(sprayGeometry,X,high+.457,Z,r,r*1.21,r,jade,5,euler(-.313,k*2.431,.167),abs(k))
 }
 if(i%3===1){b.box(x,high+.036,zz+d*.5+.069,w*.766,.079,.066,scale(amber,.158*gain),1);
 emit(x,high+.41,zz+d*.5+.327,[.837,.396,.156],12.97*gain,5.116,1)}
 quarterDetail.gardens++
 }
 }
 }
 for(let s of [-1,1]){
 let prevX=0;
 for(let mag=s<0?154:218;mag<548;mag+=1.5){
 const x=s*mag,z=bend(x),k=taperDistrict(x);
 const p=(u,r)=>[u,shoreHeight(u,bend(u)-r,true)+.087,bend(u)-r];
 let A=p(x,0),B=p(x+s*1.5,0),C=p(x+s*1.5,2.33),D=p(x,2.33);
 b.ribbon(A,B,C,D,rgb(0x74675a),12);
 b.ribbon(offset(A,0,-.159,0),offset(B,0,-.159,0),B,A,districtStone,38);
 b.rod(offset(A,0,.034,0),offset(B,0,.034,0),.088,stone,12);
 if(mag<abs(prevX)+random(6.1,11.2))continue;
 if(laneNetwork.steps.some(t=>abs(x-t.x)<3.46&&t.row===0))continue;
 let H=8.2,loc=z+1.067;
 const shade=mag<306;
 if(shade||random()<.771){
 b.put(pipe,x,H+.216,loc,1.073,.541,1.102,districtStone,12);
 b.put(pipe,x,H+.504,loc,1.123,.122,1.123,rgb(0x716054),12);
 b.put(pipe,x,H+.588,loc,.961,.087,.937,rgb(0x322f27),38);
 tree(plant,x,H+.453,loc,random(2.77,5.181),shade);
 if(mag<330)emit(x,H+.957,loc+.562,[.672,.51,.231],9.452*k,4.966,1)
 }
 if(shade&&random()>.262){
 for(let j=0;j<2+floor(random()*2);j++){
 let x0=x+s*(1.391+.764*j),z0=bend(x0)+2.361+.271*sin(j+x0);
 // Road paving is piecewise linear, not the exact analytic curve.
 let j0=floor(x0/6)*6;
 const target=mix(bend(j0),bend(j0+6),(x0-j0)/6);
 const before=pedestrians.length;
 crowd(b,x0,H,target+2.264+random(-.343,.422),random(.864,1.061),PI+random(-.941,.911),true);
 quarterDetail.figures+=pedestrians.length-before
 }
 }
 prevX=x
 }
 }
 b.finish();plant.finish();rng=saved
}

// The retaining decks east of the old market are surveyed separately. Reuse the actual top slabs
// at y=16.355 rather than sinking a second set of foundations through the roof of the shops.
function bridgeQuarter(){
 const saved=rng;rng=317466;
 const b=new Batch('东侧埠街 · 临江吊廊'),f=new Batch('东侧埠街 · 屋面细部');
 for(let i=0;i<3;i++){
 const x=111.43+i*13.61,z=-6.23-3.61*i,h=16.355;
 const item=beltFrame(x,-z-.314,false,0);
 const w=[11.971,10.887,11.631][i],d=[8.924,8.164,6.013][i];
 const stories=[2,3,2][i],height=[3.812,3.418,3.691][i];
 Object.assign(item,{w,d,retail:h,foot:h,stories,roof:h+stories*height,floorHeight:height,style:['timber','brick','timber'][i],
 rate:[.919,.821,.628][i],profile:[.461,.331,.683][i],slope:0,quality:.917,affinity:.876-i*.174,seed:47+5187*i});
 const local=new StreetBuilder(b,item);
 steppedHouse(local,item);highStreetDetails(local,item);
 const front=z+2.772;
 railing(b,f,x,h,front-.327,13.448,i+1);
 b.box(x,12.486,front+.333,13.536,.112,.171,scale(honey,.281),1);
 b.box(x,15.876,front-.104,13.659,.202,.251,districtWood,2);
 for(let s of [-1,1]){
 let X=x+6.195*s;
 b.put(pipe,X,10.539,front,.36,4.712,.36,chestnut,2);
 b.put(pipe,X,8.524,front,.476,.673,.476,stone,12);
 b.rod([X,11.169,front+.073],[X-s*1.027,12.487,front+.071],.136,brass,14);
 b.box(X,11.81,front+.036,.234,.18,2.496,chestnut,2);
 lantern(b,X,11.773,front+.961,.598,X);
 emit(X,9.11,front+.652,[1,.395,.098],17.61,5.741,1)
 }
 for(let j=-1;j<=1;j++){
 let X=x+j*4.394;
 b.box(X,12.196,front+.161,4.234,.176,.328,districtIron,9);
 b.box(X,12.107,front+.317,3.698,.077,.176,scale(j===1?frost:pearl,.329),1);
 emit(X,11.87,front+.544,j===1?coldShop:warmShop,23.62,5.276,-1);
 }
 // Shallow tea decks fill the gaps left by staggered storefronts at road level.
 const seats=i===0?3:4;
 for(let j=0;j<seats;j++){
 let X=x+(j-.5*(seats-1))*2.876;
 let Z=front+1.227+.67*i;
 b.put(pipe,X,8.548,Z,.173,.766,.175,brass,14);
 b.put(pipe,X,8.949,Z,.949,.093,.949,chestnut,2);
 for(let s of [-1,1]){
 b.put(pipe,X+s*.797,8.43,Z,.391,.478,.391,districtWood,2);
 b.put(pipe,X+s*.797,8.694,Z,.528,.083,.528,brass,14);
 caddy(f,X+s*.171,8.995,Z,.125,.173,i+j+2)
 }
 crowd(b,X,8.2,Z+.868,.933,.17*X,true)
 }
 for(let row=0;row<2;row++){
 const xx=x+3.49*(row?1:-1);
 let dz=front+(i===0?1.89:2.16);
 b.put(pipe,xx,9.919,dz,.149,3.458,.151,districtIron,14);
 b.box(xx,11.648,dz-.361,4.991,.126,3.478,rgb(i===0?0x654338:0x574841),38,.17,i*.147,euler(.093,0,0));
 b.box(xx,11.453,dz+1.324,4.99,.277,.123,chestnut,2);
 b.box(xx,11.484,dz+1.391,4.927,.036,.097,scale(amber,.247),1);
 for(let s of [-1,1])b.rod([xx,10.786,dz],[xx+1.819*s,11.569,dz],.099,brass,14);
 }
 quarterDetail.pergolas+=2
 }
 // Buildings set into the long slope next to the bridge, outside the stair and stay corridors.
 for(let [x,r,w,d,n,kind] of [[154.29,31.93,11.309,9.459,2,'timber'],[155.56,51.19,11.321,9.65,2,'brick'],[151.85,3.16,8.414,6.017,3,'timber']]){
 let t=beltFrame(x,r,false);
 let f0=max(...[-w/2,0,w/2].map(u=>elevationOn(t,u,0)))+.256;
 let low=min(...[-w/2,0,w/2].map(u=>elevationOn(t,u,1.17)))-.53;
 let h=max(...[-w/2,0,w/2].map(u=>elevationOn(t,u,-d)));
 const under=max(1,ceil((h+.291-f0)/3.78));
 Object.assign(t,{w,d,retail:f0+under*3.78,foot:f0,stories:n,under,low,bottom:low-1.19,roof:f0+under*3.78+n*3.391,
 floorHeight:3.391,style:kind,rate:.654,profile:.691,slope:r<10?0:1,quality:.873,affinity:.792,seed:773*floor(x),row:10,group:1});
 const frame=new StreetBuilder(b,t);districtWalkup(frame,t);steppedHouse(frame,t);highStreetDetails(frame,t);
 belt.retained.push(t)
 }
 // Wash the lower gallery piers. Intervals follow the zig-zag public walk and leave its treads clear.
 for(let [x,r] of [[169.327,9.481],[178,10.046],[193.5,18.97],[172.28,22.65],[184.077,23.09]]){
 let Z=bend(x)-r,Y=shoreHeight(x,Z,true);
 emit(x,Y+1.871,Z+.427,[.657,.552,.266],41,7.971,1);
 for(let j=0;j<4;j++){
 let X=x+random(-1.819,1.819),z=Z+random(-.82,.682);
 const base=shoreHeight(X,z,true);
 crag(b,X,base-.173,z,.562,.897,.667,rgb(0x484335));
 for(let v=0;v<5;v++)b.put(sprayGeometry,X+random(-.18,.18),base+.43,z,.939,.923,.973,scale(jade,1.439),5,euler(-.46,v*.982,.763),v%4)
 }
 }
 b.finish();f.finish();rng=saved
}

// A corner apartment house on the far side of the red girder. The corner
// balconies follow an arc between two straight glass railings. Every slab
// projects from a floor supported on the same surveyed shop plinth.
function bridgeFlats(b,t){
 const {w,d,retail,floorHeight:dy,stories}=t;
 const w2=w/2,iron=rgb(0x343942),concrete=rgb(0x817368),tuff=rgb(0x5d554e),
 stonework=rgb(0x665f59),dark=rgb(0x1d2028),z=-d/2;
 const warm=[.82,.55,.344],sky=[.31,.487,.62];
 const flat=(x,y,z,w,d,h,c)=>b.box(x,y,z,w,h,d,c,12);
 // A continuous riser behind the recessed corner window.
 b.box(.62,retail+stories*dy/2,z,w-1.24,stories*dy,d,scale(stonework,.64),4,.261,.853);
 b.box(-w2+.687,retail+stories*dy/2,z-1.49,1.429,stories*dy,d-2.98,scale(tuff,.84),4,.162,.129);
 const roof=retail+stories*dy;
 const corner=(i,reach)=>{
 const angle=i*PI/14,r=2.82+reach;
 return [-w2+2.82-r*sin(angle),-2.82+r*cos(angle)]
 };
 const screen=(a,c,y,brass)=>{
 const p=(q,h)=>[q[0],y+h,q[1]];
 b.rod(p(a,1.143),p(c,1.143),.067,brass,9,.079);
 b.rod(p(a,.193),p(c,.193),.082,iron,9,.092);
 b.ribbon(p(a,.199),p(c,.199),p(c,1.118),p(a,1.118),rgb(0x546167),47,.12);
 b.rod(p(a,.081),p(a,1.149),.053,iron,9);
 };
 for(let level=0;level<stories;level++){
 let y=retail+dy*level;
 const skirting=level<=2||level===stories-1;
 const project=skirting?1.862:level<8?1.44:1.157;
 const facade=level<3?concrete:stonework,trim=skirting?rgb(0x9d856d):rgb(0x625956);
 const C=[-w2+2.82,-2.82];
 const profile=[[w2+.254,project],[w2-1.57,project],[w2-3.512,project],[1.834,project],[-.214,project],[-2.27,project]];
 for(let j=0;j<=7;j++)profile.push(corner(j,project));
 profile.push([-w2-project,-4.38],[-w2-project,-6.31],[-w2-project,-8.04]);
 const p=(a,h)=>[a[0],y+h,a[1]];
 // Clip the front plane at the rounded outer corner. A secondary rim
 // closes the soffit, including the exposed end beside the glass lift.
 for(let j=1;j<profile.length;j++){
 const a=profile[j-1],c=profile[j],low=skirting?-.382:-.218;
 const v=j<=6?[a[0],-.413]:j>13?[-w2+.441,a[1]]:C;
 const u=j<=6?[c[0],-.413]:j>13?[-w2+.441,c[1]]:C;
 b.ribbon(p(a,low),p(c,low),p(c,.138),p(a,.138),facade,12);
 b.ribbon(p(a,.138),p(c,.138),p(u,.138),p(v,.138),tuff,12);
 b.ribbon(p(a,low),p(v,low),p(u,low),p(c,low),dark,12);
 if(j===6||j===14){
 const end=j===6?c:a,inner=j===6?u:v;
 b.ribbon(p(end,.138),p(inner,.138),p(C,.138),p(C,.138),tuff,12);
 b.ribbon(p(end,low),p(C,low),p(C,low),p(inner,low),dark,12)
 }
 if(j===1||j===profile.length-1){
 const A=j===1?a:c,B=j===1?v:u;
 b.ribbon(p(A,low),p(B,low),p(B,.138),p(A,.138),facade,12);
 screen(A,B,y,trim)
 }
 screen(a,c,y,trim);
 if(j===6||j===13||j===2||j===15)b.put(pipe,a[0],y+dy*.5,a[1],.194,dy,.194,facade,12);
 }
 const bay=(w-1.46)/4;
 for(let j=0;j<4;j++){
 const cx=w2-.139-bay*(j+.5);
 const beam=j===0||j===2;
 const tone=pick(sky,warm,warm,[.54,.605,.682],[.541,.337,.22]);
 const lit=random()<.248,lux=lit?random(.137,.58):random(.013,.043);
 b.box(cx,y+dy*.496,.063,bay-.186,dy-.619,.149,dark,9);
 b.box(cx,y+dy*.494,.147,bay-.357,dy-.783,.047,scale(tone,lux),15,j+.791*level,lux*.567);
 b.box(cx+bay*.5-.033,y+dy*.5,.183,beam?.327:.183,dy,.342,facade,12);
 for(let k of [-1,1])b.box(cx+k*bay*.179,y+dy*.508,.204,.078,dy-.542,.148,iron,9);
 b.box(cx,y+dy*.728,.195,bay-.118,.097,.106,iron,9);
 if(lit&&j%2)b.lamp(cx,y+dy-.636,.786,tone,6.833,3.31,-1);
 if(random()<.35&&j<3){
 let X=cx+.627;
 b.box(X,y+.331,.55,1.043,.432,.519,trim,12);
 for(let k=-1;k<=1;k++)b.put(sprayGeometry,X+.33*k,y+.671,.574,.786,.769,.745,rgb(pick(0x414937,0x3e5144,0x5b5c36)),5,qy(k*1.42+level),k+1)
 }
 }
 for(let k=0;k<3;k++){
 let v=-3.616-k*1.783;
 b.box(-w2-.044,y+dy*.487,v,.137,dy-.492,1.676,iron,9);
 b.put(sheet,-w2-.119,y+dy*.495,v,1.579,dy-.719,1,scale(pick(warm,sky),random()<.219?.317:.029),15,qy(-PI*.5),level*4+k);
 b.box(-w2-.166,y+dy*.482,v,.116,dy-.419,.078,iron,9)
 }
 b.box(-w2-.084,y+dy*.494,-9.145,.168,dy-.179,1.476,tuff,12);
 for(let j=0;j<8;j++)b.box(-w2-.185,y+.83+.221*j,-9.145,.123,.105,1.337,iron,9);
 // Recessed wall to close the corner and pick up reflected bridge red.
 const a=[-w2,-2.98],c=[-w2+1.24,0];
 b.ribbon(p(a,.027),p(c,.027),p(c,dy-.009),p(a,dy-.009),tuff,12);
 b.rod(p(a,dy-.166),p(c,dy-.166),.254,concrete,12,.244);
 if(level<3||level===13){
 b.lamp(-w2-.44,y+2.411,-3.61,warm,16.3,4.912,-1);
 b.lamp(-w2+4.15,y+2.535,1.361,sky,13.8,5.107,-1)
 }
 quarterDetail.balconies++
 }
 districtFlatRoof(b,t,roof,w,d,concrete);
 flat(w2-.773,roof+.91,-7.44,.664,1.36,1.747,iron);
}

