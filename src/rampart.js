// Solid stone reaches between the two gate roofs. The lower parapet dates
// from a different level of the terrace, so it descends into the old postern.
const wallSection={reaches:[],stepBlocks:0,screenCount:0,trees:[]};
function oldGateBay(b,f,x,y,z,w,index){
 if(index===0||index===5){
 arch(b,x,y,z,index===5?4.36:4.25,index===5?6.84:5.59,7.2,w,rgb(0x352922),index===5?.663:.269);
 return
 }
 if(index>=6){
 // These shorter openings sit on a raised bench. Do not close their reveals.
 const ramp=y+1.191;
 b.box(x,(y+ramp)*.5,z-3.609,w,ramp-y+.017,7.207,rgb(0x463932),12);
 for(let s of [-1,1]){
 const u=x+s*w*.25;
 arch(b,u,ramp,z,2.498,4.397,7.2,w*.5,rgb(0x312c29),.338+.084*cos(x+s));
 b.box(u,ramp+.819,z-.827,2.524,.094,.097,chestnut,2);
 for(let j=-3;j<=3;j++)b.box(u+.343*j,ramp+.419,z-.824,.068,.856,.069,districtIron,9);
 b.box(u,ramp-.063,z+.017,2.663,.161,.331,stone,12);
 b.box(u,ramp+.339,z-.872,.084,.657,.123,scale(honey,.317),1)
 }
 wallSection.screenCount+=2;
 return
 }
 const crown=y+6.19;
 const blueStone=rgb(0x413935),ash=rgb(0x604d39),top=rgb(0x79624b);
 if(index===3){
 arch(b,x,y,z,3.741,4.928,7.2,w,blueStone,.297);
 b.box(x,crown-.336,z-3.591,w,.696,7.181,blueStone,12);
 // A set-back grating in the recess, without a false black face across the opening.
 for(let i=-4;i<=4;i++){
 const X=x+i*.401,H=3.094+sqrt(max(0,3.482-sqJS(.401*i)));
 f.box(X,y+.5*H,z-4.825,.123,H,.134,ebony,2)
 }
 f.box(x,y+2.797,z-4.819,3.913,.146,.197,ebony,2);
 }else{
 b.box(x,y+3.094,z-3.741,w,6.211,6.922,blueStone,12);
 // Course lengths and patina differ. All rows are backed into the solid wall.
 const saved=rng;rng=3821+index*297;
 for(let j=0;j<11;j++){
 const H=y+.27+j*.529;
 let L=x-.5*w,R=x+.5*w;
 while(R-L>.02){
 let length=min(R-L,random(.782,1.932));
 if(R-L-length<.46)length=R-L;
 const D=random(.262,.411);
 const isDrain=j===6&&abs((L+length*.5)-x)<.812;
 b.box(L+length*.5,H,z-.293+D*.36,length-.012,.517,D,rgb(pick(0x494039,0x352d26,0x3b3731,0x4d4439),random(.768,1.182)),12);
 if(isDrain){
 f.box(L+length*.5,H,z+.008,.427,.297,.238,rgb(0x161413),9);
 for(let k=-2;k<=2;k++)f.box(L+length*.5+k*.081,H,z+.128,.022,.294,.036,districtIron,9);
 }
 L+=length
 }
 }
 rng=saved
 }
 b.box(x,crown-.203,z-3.584,w,.405,7.277,ash,12);
 b.box(x,crown+.047,z-.232,w,.178,.892,top,12);
 wallSection.reaches.push({x,y,z,w,index,crown})
}
function steppedWall(b,f){
 const seed=rng;rng=3824;
 const h=41.663,z=-38.903;
 // Roof gardens stay behind the valley-facing cornice. This is the wall deck,
 // not the Cangbai service lane behind the shops.
 for(let [j,[x,height,r]] of [[-65.41,7.11,-42.97],[-60.918,4.523,-42.63],[-49.54,5.889,-43.94]].entries()){
 b.box(x,h+.169,r,2.102,.487,2.09,rgb(0x54423b),12);
 b.box(x,h+.393,r,2.123,.121,2.114,ashTop(),12);
 b.box(x,h+.456,r,1.797,.082,1.862,rgb(0x222015),6);
 const t=tree(f,x,h+.333,r,height,true);
 wallSection.trees.push(t.trunk);
 emit(x-.373,h+.741,r+1.037,[.471,.586,.32],4.632,3.734,1)
 }
 function ashTop(){return rgb(0x85735f)}
 for(let i=0;i<18;i++){
 const u=-69.53+i*.636;
 const top=39.63-i*.146;
 const base=35.02;
 b.box(u,(base+top)*.5,z+.456,.636,top-base,.812,rgb(0x453832),12);
 b.box(u,top+.021,z+.487,.639,.162,.926,ashTop(),12);
 f.box(u,top+.281,z+.51,.354,.437,.683,rgb(0x695744),12);
 b.box(u,top+.503,z+.526,.379,.059,.685,scale(honey,.289+.123*cos(.77*i)),1);
 f.box(u,top+.037,z+.988,.627,.071,.093,scale(amber,.171+.063*sin(.981*i)),1);
 wallSection.stepBlocks++
 }
 // Local clusters on the wall joints, leaving most of the tall face unlit.
 for(let j=0;j<9;j++){
 const u=j<6?-68.534+1.768*j:-50.026+1.699*(j-6);
 const r=-39.231-.234*random();
 const p=[u,41.529,r],q=[u+.263,42.113,-38.713];
 f.rod(p,q,.052,ebony,2,.048,pole);
 for(let k=0;k<7;k++){
 const a=k*tau/7;
 const t=offset(q,.621*cos(a),.38*sin(3*a),.269*sin(a));
 f.rod(q,t,.027,ebony,2,.022,pole);
 f.put(sprayGeometry,...t,1.191,1.083,1.227,rgb(0x35472d),5,euler(-.386,a,.181*cos(a)),k%4)
 }
 if(j%3===1){
 let a=q;
 for(let n=1;n<7;n++){
 const tip=[u+.147*cos(n*.93),41.972-.289*n,-38.131+.094*sin(2.417*n)];
 f.rod(a,tip,.026,districtIron,9,.026,pole);a=tip;
 f.put(sprayGeometry,...a,.631,.882,.725,rgb(0x385939),5,euler(.23,n*.621,.53),n%4)
 }
 }
 }
 rng=seed
}
