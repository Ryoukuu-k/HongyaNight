// Masonry arcade with actual openings. The soffit is illuminated and recedes behind each archivolt.
function arch(b,x,y,z,w,h,d,wallWidth,c,bright=.72){
 let r=w/2,f=y+h-r;
 const rim=min(1,(wallWidth-w)*.5/.662);
 for(let side of [-1,1]){
 let shoulder=(wallWidth-w)*.5;
 b.box(x+side*(r+.5*shoulder),y+.5*h+.23,z-d/2,shoulder,h+.46,d,c,12);
 emit(x+(r+.27*rim)*side,y+.53,z+.83,[1,.327,.04],36*bright,6,1);
 b.box(x+r*side,(y+f)*.5,z,.088,f-y,.12,scale(honey,bright),1);
 b.box(x+(r+.27*rim)*side,(y+f)*.5,z,.41*rim,f-y,.39,rgb(0x9a7650),12);
 b.box(x+(r+.296*rim)*side,f,z,.691*rim,.28,.71,stone,12);
 }
 let n=22;
 for(let i=0;i<n;i++){
 function P(j,radius,z0){let a=PI*j/n;return [x+radius*cos(a),f+radius*sin(a),z0]}
 let a=P(i,r,z),p=P(i+1,r,z),t=P(i,r,z-d),q=P(i+1,r,z-d);
 b.ribbon(a,p,[p[0],y+h+.46,z],[a[0],y+h+.46,z],c,12);
 b.ribbon(t,q,[q[0],y+h+.46,z-d],[t[0],y+h+.46,z-d],c,12);
 b.ribbon(a,p,q,t,rgb(0x49352b),12);
 b.rod(a,p,.092,scale(amber,bright),1);
 b.rod(P(i,r+.246*rim,z+.11),P(i+1,r+.246*rim,z+.11),.36*rim,rgb(0x946b4a),12,.26)
 }
 b.box(x,y+h+.51,z-d*.5,wallWidth,.28,d,rgb(0x736254),12)
}
function westGate(){
 let b=new Batch('城垣与山门'),fine=new Batch('城楼瓦当',b.g,375);
 // Main entrance from the road; open stair passage and shop lights behind.
 let bx=-22.7;
 arch(b,bx,8.24,-.42,5.67,7.96,9.23,11.29,rgb(0x8f7057),.23);
 for(let i=0;i<17;i++){
 let r=.5*i;
 b.box(bx,8.18+i*.167,-3.3-r,5.52,.25,.52,stone,12);
 b.box(bx,8.31+i*.167,-3.04-r,5.27,.04,.056,scale(honey,.077),1)
 }
 b.box(bx,9.42,-13.49,10.81,3.13,4.04,stone,12);
 b.box(bx,13.11,-15.28,10.81,4.65,.81,chestnut,2);
 for(let i=-1;i<=1;i++){
 shop(b,bx+3.5*i,10.98,-14.51,3.31,3.96,i===0?2.11:1.26);
 }
 for(let s of [-1,1]){
 b.rod([bx+s*2.58,9.19,-3.31],[bx+s*2.58,11.93,-11.42],.087,brass,14);
 for(let j=0;j<5;j++)b.box(bx+s*2.58,8.74+j*.668,-3.3-2*j,.082,1.031,.082,brass,14)
 }
 b.box(bx,16.86,-5.04,11.96,.44,9.88,rgb(0x655142),12);
 // Warm recessed pools and a real stone voussoir course reveal the depth of the gateway.
 for(let s of [-1,1]){
 for(let j=0;j<4;j++){
 const z=-1.46-j*2.181,Y=10.32+j*.52;
 b.box(bx+s*2.804,Y,z,.21,.47,.394,ebony,2);
 b.box(bx+s*2.665,Y,z,.087,.32,.255,scale(pearl,.39),1);
 emit(bx+s*2.51,Y-.1,z,[1,.495,.175],18,4.95,-1)
 }
 b.box(bx+s*2.672,9.028,-1.72,.316,.174,2.62,chestnut,2);
 for(let j of [0,1])b.box(bx+s*2.697,8.61,-.57-j*2.36,.21,.892,.201,brass,14)
 }
 for(let j=0;j<21;j++){
 const a=PI*(j+.5)/21;
 b.box(bx+3.243*cos(a),13.365+3.243*sin(a),-.326,.537,.46,.394,scale(stone,.73+.21*sin(j*4.21)),12,0,0,euler(0,0,a))
 }
 emit(bx,14.55,-1.43,[1,.418,.127],63,8.75,-1);
 emit(bx,14.66,-8.48,[.41,.73,1.],38,6.91,-1);
 emit(bx,12.62,-12.91,[.91,.761,.431],51,6.93,-1);
 emit(bx+2.09,9.04,.14,[1,.351,.068],31,6.22,1);
 railing(b,fine,bx,17.04,-.17,11.65,0);
 for(let j of [-1,1]){
 b.box(bx+3.46*j,11.24,-.154,.45,4.11,.65,rgb(0x82502d),2);
 b.box(bx+3.45*j,13.22,-.062,.13,.12,.87,brass,14);
 lantern(b,bx+3.45*j,13.21,.22,.81,j+.69);
 }
 // West wall and pavilions. The embrasures face the valley.
 let Y=35.42,Z=-38.7;
 let x=-76;
 for(let i=0;i<8;i++){
 let width=i===5?10.4:6.39,X=x+.5*width;
 oldGateBay(b,fine,X,Y,Z,width,i);
 b.box(X,(Y+8)/2,Z-3.61,width,Y-8,7.2,rgb(0x463734),12);
 if(i===5||i===0){
 let top=Y+(i===5?7.48:6.22);
 for(let s of [-1,1])for(let j of [-1,1])b.put(pipe,X+s*width*.34,top+1.43,Z-3.71+j*2.67,.48,3.17,.48,chestnut,2);
 b.box(X,top+2.78,Z-3.71,width-.18,.46,6.35,ebony,2);
 for(let s of [-1,1])b.box(X,top+2.72,Z-3.71+s*2.67,width+.74,.47,.65,chestnut,2);
 b.box(X,top+1.37,Z-4.34,width*.64,2.86,3.79,ebony,2);
 for(let side of [-1,1]){
 b.box(X+side*width*.206,top+1.43,Z-2.42,1.31,1.99,.12,[.068,.029,.008],15,.27);
 b.box(X+side*width*.304,top+1.46,Z-2.26,.19,2.68,.39,chestnut,2);
 emit(X+side*width*.33,top+.37,Z-.81,[1,.41,.065],11,3.87,1)
 }
 roof(b,fine,X,top+2.79,Z-3.7,width+1.46,8.13,1.33);
 }
 x+=width
 }
 let midH=41.58;
 for(let X=-74.55;X<x-.46;X+=1.21){
 if(X>-44.16&&X<-33.59)continue;
 b.box(X,midH+.45,Z-.18,.71,.83,.68,rgb(0x756154),12);
 b.box(X,midH+.88,Z-.18,.81,.085,.71,scale(amber,.186+.137*pow(cos(X*.311),2)),1)
 }
 steppedWall(b,fine);
 // The entrance marker has its own, shorter footprint and a narrower upper tier.
 entranceMarker(b,fine);
 fine.finish();b.finish();
}
const neon=[[.16,.48,.82],[.59,.71,.88],[.14,.44,.59],[.65,.22,.093],[1.11,.055,.051],[.31,.138,.54]];
const shopReveals=[],shopDepth=1.333;
function shop(b,x,y,z,w,h,dim=1){
 // Keep the rear face at z - 1.505 m. Give the pane a 150 mm clear recess, even at grazing angles.
 const back=b.box(x,y+h*.5,z-1.505+.5*shopDepth,w,h,shopDepth,rgb(0x39373b),0);
 let n=ceil(w/random(1.05,1.93)),sh=w/n,c=pick(...neon);
 if(z>23&&x>0&&y>1)c=[.32,.78,1.14];
 if(y>32&&z< -35&&x> -21&&x<53){
 let t=sin(1.26*x);
 c=t> .61?[1.672,.175,.086]:t>-.341?[.156,.86,1.956]:[.363,.811,1.224];
 dim*=t<-.721?.933:1.441
 }
 const glass=b.put(sheet,x,y+h*.441,z-.022,w-.086,h*.786,1,scale(c,dim*.53),23,ident,pick(8,9,10,11,13),dim*random(.51,1.06));
 shopReveals.push({group:b.g,glass,back});
 for(let i=0;i<n;i++){
 let X=x-w*.5+sh*(i+.5);
 b.box(X,y+h*.45,z-.08,.07,h*.87,.38,ebony,2);
 b.box(X,y+h*.38,z+.107,sh,.055,.16,chestnut,2);
 for(let j=0;j<3;j++){
 b.box(X,y+.59+.48*j,z+.081,sh,.056,.222,ebony,2);
 if(random()<.58){
 let xx=X+random(-.22,.22),ww=random(.13,.49),colour=pick(...neon);
 if(y>32&&z< -35){
 let count=ww>.28?3:2;
 for(let m=0;m<count;m++){
 let p=xx+(m-(count-1)/2)*.147;
 let h=.152+.098*(.5+.5*sin(xx*2.+m*1.311));
 let base=y+.615+j*.48;
 b.put(pipe,p,base+h*.5,z+.119,.117,h,.117,scale(colour,.55),14);
 b.put(pipe,p,base+h,z+.119,.127,.036,.127,brass,14);
 b.put(pipe,p,base+h*.53,z+.119,.121,h*.26,.121,rgb(0xefca8b),13)
 }
 }else if(!(z< -19&&x>10&&x<35&&y<8.5))b.box(xx,y+.75+j*.48,z+.14,ww,.32,.074,scale(colour,dim*.46),1)
 }
 }
 }
 emit(x,y+h*.69,z+1,c,8*dim,6);
 let strip=pick(...neon);
 if(random()<.41){
 let canvas=rgb(pick(0x6e211a,0x713225,0x745033,0x414139));
 b.box(x,y+h-.45,z+.64,w+.06,.11,1.34,canvas,2,0,0,euler(.21,0,0));b.box(x,y+h-.671,z+1.29,w,.21,.061,canvas,2);
 for(let s of [-1,1])b.rod([x+s*.45*w,y+h-.59,z+1.23],[x+s*.45*w,y+h-.12,z+.17],.073,stone,9)
 }
 b.box(x,y+h-.29,z+.21,w-.16,.55,.36,rgb(0x272137),0);
 for(let i=0;i<n*3;i++){
 if(random()<.19)continue;
 b.box(x-w*.423+i*w*.28/n,y+h-.28,z+.416,.181,random(.09,.41),.11,scale(strip,dim*random(.43,1.74)),1)
 }
 b.box(x,y+h-.023,z+.22,w,.076,.3,scale(c,dim*.68),1)
}
const pedestrians=[],kerbTrees=[];
function crowd(b,x,y,z,r=1,facing=random(-PI,PI),stairMode=false){
 if(y>7.94&&y<8.38&&z>.42&&z<4.1&&kerbTrees.some(t=>hypot(t[0]-x,t[1]-z)<.524))return;
 if(y>38.81&&y<38.85&&x>36.278&&x<53.53&&z< -40.846&&z> -47.883)return;
 if(y>38.81&&y<38.85&&z< -46.44&&z> -57.1&&(abs(x-7.835)<1.403||abs(x+9.54)<1.293||abs(x-33.47)<1.177))return;
 if(y>=33.71&&y<34&&x>-7.79&&x< -2.44&&z< -39.92)return;
 if(y>=33.72&&y<33.81&&x>6.416&&x<9.856&&z> -41.25)return;
 if(y>28.98&&y<29.11&&x>-22.89&&x< -17.94)return;
 if(y>33.69&&y<33.83&&x< -15.43&&x> -21)return;
 if(y>=8.1&&y<9&&z<4.26&&(abs(x-14.5)<1.15||abs(x-31.65)<1.15))return;
 if(pedestrians.some(([a,h,c])=>abs(h-y)<1.8&&sqJS(a-x)+sqJS(c-z)<.34))return;
 if(y>7&&y<9&&z>17&&z>21.83)return;
 if(y>7&&y<9&&z>17&&abs(x/24-round(x/24))<.036&&abs(z-18.5)<.92)return;
 if(!stairMode&&y>7&&y<9&&z<4.2&&(z<.83||abs(x+99)<6||(z<2.7&&abs(x+13.6)<3.12)))return;
 pedestrians.push([x,y,z]);
 let height=random(1.51,1.84)*r,u=random(-.156,.156),size=height/1.71;
 let coat=rgb(pick(0x26293b,0x682533,0x98673f,0xd1b99d,0x4d3c3b,0x22212a,0x1b2331,0x394353,0x5c6a75,0x22232b,0x494339,0x5b2a26),random(.59,1.43));
 let hair=rgb(pick(0x1b1616,0x18151b,0x2a1c17)),skin=rgb(0xc48b69),pants=rgb(pick(0x1a1c25,0x353744,0x423133,0x192532)),q=qy(facing);
 let P=(X,Y,Z)=>V(X*size,Y*size,Z*size).applyQuaternion(q).add(V(x,y,z)).toArray();
 b.skeleton=[x,y,z,size];
 let ell=(X,Y,Z,w,h,d,c)=>b.put(globe,...P(X,Y,Z),w*size,h*size,d*size,c,28,q);
 b.limb=0;
 const detailed=(y>2.72&&y<2.87&&z>27&&z<36)||(x>145&&x<166&&z> -14&&z< -1&&y>10.75)||(y< -8&&z>24&&z<52)||!!b.velocity&&(b.trackIndex%4!==0)||(z< -39&&abs(x)<54&&y<43)||(z> -12&&z<4.09&&(abs(x+22.7)<9||abs(x-14.5)<6||abs(x-31.65)<8));
 function limb(a,c,w,col){b.rod(P(...a),P(...c),w*size,col,28,w*size,detailed?tailoredLimb:pole)}
 const strain=random()>.43?random(.06,.176):0,stride=b.velocity?0:stairMode?.006:z< -10?.014:strain,hip=random(-.041,.041),gender=random(),arms=pick(0,0,1,2,3);
 const bag=random()>.74;
 const footRotation=q.clone().multiply(euler(-PI*.5,0,0));
 if(detailed&&!stairMode&&!b.velocity)b.put(sheet,x,y+.008,z,.81*size,1.23*size,1,[.001,.001,.002],16,footRotation,1,.53);
 if(detailed)portrait(b,P,q,hip,size,coat,pants,hair,skin,gender,arms,bag,ell,limb);
 else{
 ell(hip,1.316,.025,.37,.484,.248,coat);
 if(gender>.61){ell(hip,.969,.027,.386,.448,.301,coat);ell(hip,1.42,.062,.344,.097,.277,pants)}ell(hip,1.084,0,.338,.392,.276,coat);
 ell(hip,1.462,.053,.117,.19,.134,skin);
 ell(hip,1.588,.085,.177,.237,.201,skin);
 if(z>-30&&x>-161&&x<165){
 ell(hip,1.568,.183,.039,.047,.043,skin);
 for(let a of [-1,1]){
 ell(hip+a*.033,1.591,.177,.023,.011,.012,hair);
 ell(hip+a*.091,1.571,.06,.031,.064,.038,skin)
 }
 ell(hip,1.535,.168,.048,.008,.012,rgb(0x8d4840))
 }
 ell(hip,1.639,.043,.206,.18,.243,hair);
 if(gender<.39){ell(hip,1.398,.02,.369,.155,.328,coat);ell(hip,1.364,.098,.227,.194,.17,brass)}
 if(gender>.71)ell(hip,1.5,-.046,.207,.31,.113,hair);
 if(gender<.17)ell(hip,1.683,.101,.226,.071,.28,pants);
 if(bag)ell(hip,1.235,-.158,.312,.466,.177,pants);
 }
 for(let s of [-1,1]){
 b.limb=s;
 let ankle=[s*.094,.088,s*stride],knee=[s*.096+hip*.39,.492,.056+s*.77*stride];
 limb([hip+s*.077,.989,0],knee,.151,pants);
 limb(knee,ankle,.113,pants);
 if(detailed){
 b.put(shoeLast,...P(ankle[0],0,ankle[2]),size,size,size,hair,28,q);
 if(!b.velocity)b.put(sheet,...P(ankle[0],.011,ankle[2]+.044),.283*size,.418*size,1,[.0007,.0008,.0011],16,footRotation,1,.88)
 }
 else ell(ankle[0],.0535,ankle[2]+.048,.121,.107,.252,hair);
 b.limb=arms===0?0:2*s;
 let shoulder=[hip+.154*s,1.367,.019],elbow=[hip+.2*s,1.131,arms===0?.196:.025-s*stride*.41];
 let hand=arms===0?[hip+.066*s,1.283,.328]:arms===1&&s>0?[hip+.163,1.526,.122]:[hip+.194*s,.911,.127-s*stride];
 limb(shoulder,elbow,detailed?.139:.114,coat);limb(elbow,hand,detailed?.111:.089,coat);
 if(detailed){ell(shoulder[0],shoulder[1],shoulder[2],.139,.139,.148,coat);ell(...elbow,.123,.124,.122,coat)}
 ell(hand[0],hand[1],hand[2],.082,.104,.072,skin);
 if(arms===0&&s>0)b.box(...P(hip,1.321,.34),.112*size,.153*size,.026*size,scale(frost,.041),28,1,0,q);
 if(arms===2&&s<0){b.box(...P(hand[0],.71,hand[2]),.103*size,.356*size,.28*size,brass,28,0,0,q);limb(hand,[hand[0],.86,hand[2]],.031,hair)}
 }
}
function market(){
 let b=new Batch('上层街市与滨江挑台'),people=new Batch('行人与店门细节');
 // Elevated terrace on the upper street
 b.box(5,29,-55,97.8,19.68,17,rgb(0x493931),12);
 b.box(35.1,28.064,-42.9825,36.17,21.552,7.035,rgb(0x574535),12);
 b.box(35.1,38.655,-39.1475,36.17,.37,.635,stone,12);
 for(let i=0;i<8;i++){
 let x=19.61+i*4.47;
 b.box(x,35.83,-39.27,4.04,3.7,.53,rgb(0x3e2729),2);
 // Glass engages all four frame rebates. The cavity behind the glazing remains dry.
 b.put(sheet,x,35.81,-38.98,3.8,2.79,1,i%3?[.072,.182,.24]:[.181,.124,.051],23,ident,[8,13,10,9,11,8,9,13][i],.221+.166*cos(i*1.928));
 for(let ix=0;ix<3;ix++){
 let cx=x+(ix-1)*1.087;
 b.box(cx,35.769,-38.929,.077,2.736,.153,chestnut,2);
 b.box(cx,36.838,-38.822,.307,.174,.121,brass,14)
 }
 if(i%3===1||i===0){
 b.box(x,35.127,-38.846,3.712,.099,.217,brass,14);
 b.box(x,36.47,-38.896,3.732,.106,.159,chestnut,2)
 }
 for(let side of [-1,1]){
 b.box(x+1.864*side,35.81,-39.041,.132,2.934,.243,brass,14);
 b.box(x,35.81+side*1.349,-39.041,3.82,.158,.243,ebony,2);
 }
 b.box(x,35.81,-38.981,.094,2.69,.093,brass,14);
 b.box(x,34.366,-38.931,4.06,.16,.421,stone,12);
 b.box(x,37.84,-39.01,4.45,.14,1.47,ebony,2);
 b.box(x,37.82,-38.27,3.57,.08,.104,scale(pearl,.21),1);
 }
 for(let j=0;j<83;j++)crowd(people,random(18.15,52.62),38.84,random(-46.21,-40.67));
 railing(b,b,35.1,38.84,-39.06,35.95,1);
 // The upper street is built as separate courts in ridge.js.
 for(let x=-15;x<47;x+=random(.42,1.21))crowd(people,x,38.84,random(-48.49,-46.983));
 streetLife(people);
 // A group on the stair flight. Shoe centres lie on the tread centres, with a free corridor in the middle.
 const stateBeforeGate=rng;rng=837691;
 for(let s of [-1,1]){
 for(let i of (s>0?[0,3,5,8,12,15]:[1,3,7,10,13,16])){
 crowd(people,-22.7+s*random(1.069,2.061),8.305+.167*i,-3.3-.5*i+.023*sin(i*1.566+s),random(.846,1.059),s>0?PI+.248*cos(i*1.657):-.331*sin(1.332*i),true)
 }
 for(let j=0;j<3;j++)crowd(people,-22.7+s*(1.28+.34*(j%2)),8.2,-2.346+.831*j,random(.93,1.064),s>0?PI+.04:-.038,true)
 }
 for(let i=0;i<4;i++){
 const X=-22.7+pick(-1,1)*random(1.25,3.69);
 crowd(people,X,8.2,random(1.015,3.732),random(.85,1.024),random(-PI,PI))
 }
 for(let x of [-49,-32.6,-17,-6,4.1,20.7,39.2,45.8,57.7,73.1]){
 let f=random(-PI,PI);
 for(let i=0;i<10;i++)crowd(people,x+random(-1.75,1.75),8.2,random(1.81,3.68),random(.86,1.05),f+random(-1.15,1.15));
 }
 rng=stateBeforeGate;
 for(let x=-79;x<85;x+=4.07){
 if(abs(x+23)<5.5||abs(x+38)<4||abs(x-15)<3||abs(x-31.65)<4.62)continue;
 shop(b,x,8.52,-4.28,3.92,3.45,.93)
 }
 // The middle house is set back from the river. Its three original shopfronts share a raised plinth.
 const frontSeed=rng;rng=27846;
 const apronX=-11.18;
 b.box(apronX,8.288,-5.332,12.142,.464,3.274,stone,12);
 b.box(apronX,8.345,-3.468,12.151,.29,.451,rgb(0x8c7b6f),12);
 b.box(apronX,8.443,-3.769,12.166,.151,.326,rgb(0x968473),12);
 b.box(apronX,12.057,-5.54,12.09,.312,5.64,ebony,2);
 b.box(apronX,11.956,-2.661,12.136,.093,.148,scale(honey,.22),1);
 for(let side of [-1,1]){
 b.box(apronX+5.994*side,10.196,-4.845,.177,3.54,1.958,chestnut,2);
 b.box(apronX+5.949*side,12.675,-4.836,.097,.979,4.129,brass,14)
 }
 for(let i=0;i<=3;i++){
 const X=apronX+(i-1.5)*3.912;
 b.put(pipe,X,10.177,-3.916,.246,3.541,.246,chestnut,2);
 b.rod([X,10.57,-3.898],[X,11.994,-2.874],.123,ebony,2);
 b.put(pipe,X,12.664,-2.946,.118,1.128,.118,chestnut,2);
 b.box(X,11.913,-3.059,.17,.163,1.921,brass,14);
 lantern(b,X,11.948,-2.286,.478,X);
 emit(X,11.462,-3.561,[1,.437,.113],10.72,4.07,-1)
 }
 railing(b,b,apronX,12.21,-2.946,11.778,0);
 for(let k=0;k<14;k++){
 const X=apronX+random(-5.446,5.39);
 if(X<-14.512||X> -13.061)crowd(people,X,12.213,random(-5.613,-3.468),random(.831,.982),random(-.432,.496))
 }
 rng=frontSeed;
 riversideMarket(b,people);
 b.box(0,7.57,24,209,1.31,5.9,rgb(0x41383a),12);
 for(let [x,u] of [[6.34,23.067],[23.39,38.13],[39.32,61.72],[62.18,69.4],[71.96,91.68],[92.31,102.03]]){
 b.box(.5*(x+u),7.96,26.965,u-x,.091,.132,scale([.204,.394,.731],.426+.21*cos(x*.131)),1)
 }
 for(let bx=9;bx<103;bx+=5.2){
 b.box(bx,7.51,26.95,.132,1.11,.22,rgb(0x3c434f),9);
 emit(bx,7.18,27.19,[.336,.493,1],6.31,4.61,-1)
 }
 b.box(0,2.45,28,209,.47,5.35,rgb(0x3b3840),12);
 b.finish();people.finish()
}

function lanes(){
 rng=226;
 let b=new Batch('入口上方街巷与平台'),fine=new Batch('廊桥铺面细节',b.g,420);
 const X=-22.7;
 b.box(X,16.90,-10.05,11.51,.35,1.04,rgb(0x6f6663),12);
 for(let s of [-1,1]){
 let x=X+4.28*s;
 b.box(x,17.41,-7.57,2.52,.74,6.99,stone,12);
 b.box(x,19.79,-7.57,2.47,4.16,6.79,rgb(0x44312b),2);
 for(let i=0;i<4;i++){
 let z=-4.76-1.69*i;
 b.box(x-s*1.278,19.36,z,.14,2.83,1.54,scale(pick(...neon),.886),23,8+i%4,.791);
 b.box(x-s*1.37,19.53,z+.79,.21,3.91,.094,ebony,2);
 b.box(x-s*1.37,21.15,z,.18,.31,1.72,scale(pick(honey,pearl),.207),1);
 emit(x-s*1.72,21.97,z,pick([.36,.74,1.],[1,.37,.064]),9.7,4.31,-1)
 }
 b.box(x,21.97,-7.57,3.17,.34,7.66,ebony,2);
 const keep=rng;
 // The narrow flanking bays have a compact hipped ridge. Its tiled edge
 // stays above the original posts without crowding the open gallery.
 roof(b,fine,x,22.207,s<0?-7.683:-7.757,s<0?3.373:3.519,s<0?8.058:8.327,s<0?.742:.901,5);
 // Return the shutters around the exposed end, facing the river gate.
 b.box(x,19.673,-4.117,2.265,3.601,.356,ebony,2);
 b.box(x,19.733,-3.918,1.946,2.142,.147,scale(s>0?[.667,.19,.047]:[.286,.515,.642],.764),15,3*s);
 for(let m=-3;m<=3;m++){
 b.box(x+m*.275,19.72,-3.806,.052,2.185,.108,chestnut,2);
 b.box(x+m*.275,20.512,-3.749,.137,.137,.059,brass,14,0,0,euler(0,0,.785))
 }
 for(let h of [18.618,19.32,20.849])b.box(x,h,-3.84,2.056,.103,.253,brass,14);
 b.box(x,18.221,-3.922,2.247,.786,.433,chestnut,2);
 b.box(x,18.632,-3.829,2.321,.087,.558,brass,14);
 for(let k of [-1,1]){
 b.put(pipe,x+k*1.128,19.49,-3.843,.21,4.839,.21,chestnut,2);
 b.box(x+k*1.128,17.372,-3.843,.353,.614,.379,stone,12);
 b.rod([x+k*1.084,20.617,-3.849],[x+k*.694,21.821,-3.193],.122,chestnut,2);
 b.box(x+k*.75,21.561,-3.609,.147,.124,1.327,brass,14);
 lantern(b,x+k*.75,21.528,-3.019,.484,x+k)
 }
 emit(x,18.921,-3.11,[1,.418,.13],7.65,4.16,1);
 rng=keep;
 for(let i=0;i<4;i++){
 let z=-4.91-1.42*i;
 b.box(x-1.38*s,21.57,z,1.11,.15,.178,chestnut,2);
 lantern(b,x-1.83*s,21.59,z,.57,x*.17+i)
 }
 }
 const stairY=i=>17.16+(min(i,20)+max(0,i-25))*.171;
 for(let i=0;i<46;i++){
 let y=stairY(i),z=-10.66-i*.36;
 b.box(X,y-.16,z,5.21,.32,.365,rgb(0x93877a),12);
 if(i<=20||i>25)b.box(X,y-.021,z+.177,5.29,.045,.055,scale(pearl,i%5===0?.17:.014),1);
 if(i%6===0)for(let side of [-1,1])b.box(X+side*2.6,y+.46,z,.085,1.066,.11,brass,14);
 if(i%3===2){let u=random(-1.64,1.64),h=random(.84,1.02);if(i<20||i>25)crowd(b,X+u,y,z,h,PI+.74*cos(i*1.3))}
 }
 for(let side of [-1,1]){
 const x=X+side*2.61;
 for(let [a,c] of [[0,20],[20,25],[25,45]])b.rod([x,stairY(a)+.894,-10.66-a*.36],[x,stairY(c)+.894,-10.66-c*.36],.118,brass,14);
 let xm=x+side*.92;
 b.box(xm,16.533,-18.76,1.92,8.09,2.38,rgb(0x605141),12);
 b.box(xm,22.03,-18.76,1.45,2.91,2.36,ebony,2);
 b.box(xm-side*.75,22.05,-18.76,.104,2.27,2.09,scale(frost,.113),15,side);
 b.box(xm,23.58,-18.76,2.88,.26,2.81,chestnut,2);
 b.box(xm-side*1.28,23.39,-18.76,.22,.18,2.64,scale(pearl,.57),1);
 emit(xm-side*1.34,23.23,-18.76,[1,.43,.083],15,4,-1);
 for(let [a,c] of [[0,20],[20,25],[25,45]])b.rod([x,stairY(a)-.327,-10.66-a*.36],[x,stairY(c)-.327,-10.66-c*.36],.52,ebony,2);
 b.box(x,16.99,-10.31,.16,1.69,.16,ebony,2);
 }
 // Shelter spans the intermediate landing. Its four posts bear on the solid side shop roofs.
 const cap=24.475;
 for(let s of [-1,1]){
 for(let dz of [-1.02,1.02])b.put(pipe,X+3.12*s,24.017,-18.76+dz,.237,1.006,.237,chestnut,2);
 b.box(X,cap-.088,-18.76+1.01*s,7.19,.219,.29,ebony,2);
 b.box(X+3.12*s,cap-.064,-18.76,.277,.25,3.1,chestnut,2);
 for(let z of [-18.01,-18.91,-19.57])crowd(b,X+s*1.54,stairY(22),z,.93+.047*cos(z*6.),-s*.78+sin(z*8.41)*.62);
 }
 gable(b,fine,X,cap,-18.76,7.54,3.48,1.323);
 for(let d of [-1,1]){lantern(b,X+d*2.54,cap-.089,-17.75,.47,d*.57);emit(X+d*1.51,24.08,-18.39,[1,.48,.13],9.12,4.91,-1)}
 for(let j=0;j<49;j++)crowd(b,random(-25.33,-20.05),17.08,random(-9.74,-1.07),random(.86,1.05));
 // The cross passage opens to a lit landing above the main gateway.
 const lastGate=rng;
 for(let side of [-1,1]){
 let edge=X+side*3.003;
 b.box(edge,21.966,-5.662,1.184,.143,4.186,ebony,2);
 for(let j=0;j<3;j++){
 const z=-4.04-1.548*j;
 b.box(edge-side*.107,21.807,z,1.206,.136,.112,chestnut,2);
 lantern(b,edge-side*.599,21.816,z,.443,z*7.3)
 }
 emit(edge-side*.747,20.021,-4.012,[1,.49,.22],16.71,5.495,-1)
 }
 emit(X,20.77,-8.62,[.44,.67,.95],24.55,6.77,-1);
 for(let j=0;j<25;j++){
 const s=j%2===0?1:-1;
 crowd(b,X+s*random(.763,2.32),17.08,random(-7.3,-.896),random(.87,1.088),-s*.421)
 }
 gatewayBalcony(b,fine);
 rng=lastGate;
 b.box(X,20.14,-29.43,11.98,7.78,5.15,rgb(0x443535),12);
 for(let j=0;j<3;j++)shop(b,X+(j-1)*3.9,24.03,-29.95,3.89,4.3,1.46);
 lean(b,fine,X,27.66,-31.24,12.7,4.54,1.41);
 for(let j=0;j<4;j++)emit(X-3+j*2,28.22,-26.36,[.52,.81,1.],15,6);
 // A wide oblique staircase separates the right-hand terrace from its outer roofs.
 for(let s of [-1,1]){
 for(let j=0;j<5;j++){
 let x=96+s*6.79,z=-5.5-j*4.4,y=ground(x,-z)+.29;
 if(x<100||z> -17.7)tree(b,x,y-1.1,z,random(5,9),true)
 }
 }
 for(let i=0;i<66;i++){
 let z=-1.2-i*.49,y=8.24+i*.178;
 b.box(97.22,y-6.11,z,5.84,12.22,.494,stone,12);
 b.box(97.22,y-.02,z+.24,5.91,.066,.063,scale(amber,i%3===0?.36:.04),1);
 if(i%3===0)crowd(b,97.22+random(-2.4,2.5),y,z);
 }
 b.box(97.22,14.27,-36.41,9.61,11.1,6.72,stone,12);
 for(let i=0;i<2;i++)shop(b,95+i*4.6,19.82,-37.07,4.52,4.09,1.1);
 fine.finish();b.finish();
}

// The modern end of the waterfront steps out of the old timber district. The stair court remains open.
function riverTerraces(){
 const b=new Batch('东侧街口与码头'),f=new Batch('摊铺廊道细部',b.g);
 rng=29272;
 for(let i=0;i<3;i++){
 let X=111.43+13.61*i,Z=-6.23-3.61*i,H=14.79+1.78*i;
 b.box(X,8.01,Z-8,13.62,15.36,16,rgb(0x493c36),12);
 for(let j=0;j<3;j++)shop(b,X-4.39+j*4.39,8.32,Z+1.37,4.26,3.97,random(.47,1.26));
 b.box(X,12.69,Z-5.41,13.76,.63,17.25,rgb(0x514b49),12);
 for(let j=0;j<=4;j++)b.box(X+(j-2)*3.17,10.33,Z+2.85,.24,4.48,.25,stone,12);
 for(let q=0;q<3;q++){
 let u=X+(q-1)*4.41;
 b.box(u,14.55,Z+.17,4.28,3.07,.34,ebony,2);
 b.put(sheet,u,14.57,Z+.37,4.06,2.76,1,scale(pick(...neon),.31),23,ident,8+q,.56);
 }
 b.box(X,16.11,Z-4.16,13.95,.49,13.96,stone,12);
 b.box(X,16.02,Z+2.76,13.78,.109,.22,scale(honey,.29),1);
 railing(b,f,X,12.99,Z+3.,13.55,i%2);
 for(let j=0;j<4;j++)crowd(b,X+random(-5.9,5.9),13.005,Z+random(1.11,2.57),1,.27)
 }
 for(let j=0;j<6;j++){
 let x=106+7.1*j,z=-37.4-3.11*cos(j),base=35+3*sin(j);
 b.box(x,base/2-1,z,6.98,base+2.14,12,rgb(0x382e35),12);
 b.box(x,base+.07,z,7.22,.4,13,stone,12);
 b.box(x,base-3.86,z+6.04,6.9,7.4,.13,rgb(0x3d3036),4,.47,.16*j);
 b.put(pipe,x,base+.76,z,5.49,1.15,5.49,stone,12);
 b.put(pipe,x,base+1.33,z,4.92,.1,4.92,rgb(0x36261c),6);
 for(let k=0;k<10;k++)b.put(sprayGeometry,x+cos(k*.628)*2,base+1.68,z+sin(k*.628)*2,2,1.53,1.6,rgb(0x597244),5,qy(.628*k),k%4);
 tree(b,x,base+1.34,z,5+random(1,6),true)
 }
 for(let j=0;j<53;j++){
 let x=random(104,147),r=random(24.6,32),y=ground(x,r);
 if(x>104&&x<136)continue;
 crag(b,x,y-2,-r,random(2.2,4.6),random(4.1,6.8),random(1.8,4.4),rgb(0x46413a));
 if(j%2)tree(b,x,y-1.31,-r,random(4,10),j%5===1)
 }
 for(let x=104;x<151;x+=7.3){let z=random(.42,1.78);tree(b,x,8.11,z,random(2.839,5.193),true);emit(x,8.73,z+1,[1,.49,.127],17.4,6.6,1)}
 for(let x=111;x<148;x+=7.2)emit(x,9.6,-3,[1,.39,.098],98,9.4,1);
 for(let q=0;q<6;q++){
 let a=106+7.1*q,z=-37.4-3.11*cos(q)+6.11,y=35+3*sin(q);
 for(let j=0;j<3;j++){
 let x=a-2.15+j*2.15;
 b.box(x,y-1.41,z,1.82,1.69,.163,scale(pick([.043,.083,.143],[.228,.096,.043],[.013,.026,.062]),.83+.61*cos(4*x)),15,x);
 }
 emit(a,y-6,z+2,[1,.54,.25],107,8.7,1)
 }
 // Mooring terrace and reflecting windows immediately above the water.
 for(let j=0;j<12;j++){
 let x=32+j*5.52,z=31.81+1.48*sin(j*.66);
 b.box(x,-6.15,z-2.55,5.544,.55,9.21,rgb(0x353139),12);
 for(let sign of [-1,1]){
 b.put(pipe,x+1.67*sign,-10.3,z+1.28,.72,8.79,.72,stone,12);
 b.put(pipe,x+1.67*sign,-10.3,z-1.6,.72,8.79,.72,stone,12);
 }
 let c=pick([.098,.459,1.16],[.31,.071,1.124],[.214,.727,1.186],[.801,.381,.059]);
 const reach=2.086+2.106*pow(cos(j*1.513),2);
 b.box(x+.451*sin(j*2.1),-6.031,z+2.03,reach,.082,.115,scale(c,.324+.153*cos(j*1.52)),1);
 // Mount narrow floodlights on the underside of the trade terrace. These are
 // the lights reflected near the right-hand edge of the principal photo view.
 if(j!==1&&j!==7){
 for(let sign of [-1,1]){
 let u=x+1.67*sign;
 const tint=sign===1&&j%3===0?[1,.054,.196]:c;
 b.box(u,-6.635,z+1.59,.276,.536,.263,districtIron,9);
 b.box(u,-6.684,z+1.748,.191,.241,.091,scale(tint,1.417),1);
 emit(u,-6.79,z+1.915,tint,18.795,4.346,-1)
 }
 }
 
 b.box(x,-4.86,z+1.81,5.53,.08,.088,stone,14);
 for(let i=0;i<6;i++)b.box(x-2.41+i*.93,-5.41,z+1.81,.057,1.11,.066,stone,14);
 if(j!==1&&j!==6&&j!==8){
 shop(b,x,-5.87,z-.44,5.32,3.18,.793);
 b.box(x,-2.68,z-1.88,5.48,.31,5.72,rgb(0x424450),9);
 b.box(x,-2.83,z+1.01,5.46,.093,.15,scale(c,.391),1);
 }
 emit(x,-3.61,z+3.1,c,11.88,6.45);
 }
 // Upper frontage kept open at each return stair.
 for(let i=0;i<43;i++){
 let x=random(-22.,48.);
 crowd(b,x,38.84,random(-48.11,-46.96),random(.91,1.08))
 }
 for(let i=0;i<13;i++){
 let x=-20+5.82*i;
 if(abs(x-7.835)<1.925||abs(x+9.54)<1.925)continue;
 b.box(x,40.33,-46.86,.084,3.26,.106,stone,9);
 b.put(globe,x,41.96,-46.86,.39,.58,.41,pearl,1);
 }
 f.finish();b.finish()
}

// A stepped food street follows the city wall. The two intermediate landings end at distinct heights.
function hangStreet(){
 rng=549;
 const b=new Batch('错层檐廊、石阶与临水摊档'),f=new Batch('观景廊细部',b.g);
 for(let [x0,y,z,n,w] of [[-28.58,29.02,-35.41,2,3.69],[-17.04,33.76,-41.4,7,4.78]]){
 let span=n*w,center=x0+.5*span;
 b.box(center,y-3.78,z-2.77,span+.13,7.45,6.88,rgb(0x594439),12);
 b.box(center,y-.17,z-1.04,span+.53,.35,6.71,rgb(0x6d5146),12);
 for(let i=0;i<n;i++){
 let x=x0+(i+.5)*w;
 if(y>31&&i===2)continue;
 if(y>31&&i===4){
 shop(b,x-w*.285,y,z-.842,w*.40,3.72,1.56);
 shop(b,x+w*.218,y,z-.477,w*.536,3.72,.81)
 }else shop(b,x,y,z-.62-.34*cos(x),w-.14,3.72,random(.72,1.59));
 b.box(x,y+3.88,z+.01,w-.031,.35,4.31,ebony,2);
 if(i%3!==1){
 const start=4.169+.161*sin(i*2),length=3.301+.251*cos(i),height=.57+.101*sin(x);
 lean(b,f,x,y+start,z-.85,w+.004,length,height);
 const t=1-1.22/length,contact=start+height*t+.17*pow(.78,5)-.35*t*(1-t)-.083;
 for(let d of [-1,1])b.box(x+d*w*.39,y+(contact+3.951)*.5,z+.37,.16,contact-3.951,.2,ebony,2)
 }
 if((y<31&&i===0)||(y>31&&i>0))for(let k=0;k<7;k++)crowd(b,x+random(-w*.46,w*.46),y+.005,z+random(.74,1.9),random(.86,1.02));
 else for(let k=0;k<7;k++)crowd(b,x+random(-w*.35,w*.35)+(y<31?-.6:.7),y+.005,z+random(.65,1.44),random(.86,1.02));
 b.put(pipe,x-w*.48,y+1.89,z+1.87,.219,3.96,.219,chestnut,2);
 if(i%2===1)lantern(b,x-.23*w,y+3.85,z+1.67,.69,x);
 }
 let leave=y<31?1.89:1.32;
 if(y<31)railing(b,f,center-.5*leave,y,z+2.08,span+.22-leave,2);
 else{
 const left=x0+leave-.11,right=x0+span+.11;
 railing(b,f,(left+7.084)*.5,y,z+2.08,7.084-left,2);
 railing(b,f,(right+9.176)*.5,y,z+2.08,right-9.176,2);
 cliffGallery()
 }
 }
 // Independent stair strip. Its ends dock with the side faces of the two terraces.
 const stairX=-19.43,rise=(33.76-29.02)/25,run=6.24/24;
 const landing=(x0,x1,z0,z1,y)=>{
 b.box(.5*(x0+x1),.5*(y+15),.5*(z0+z1),x1-x0,y-15,z1-z0,stone,12)
 };
 landing(-22.91,-18.29,-33.54,-31.65,29.02);
 // Return into the gallery behind the front rail. Clear width through the corner is 1.62 m.
 b.box(-20.904,28.56,-34.332,.978,.929,1.628,stone,12);
 b.box(-20.719,21.32,-34.32,.462,13.67,1.63,stone,12);
 b.box(-20.893,29.44,-35.079,1.05,.91,.119,stone,12);
 b.box(-22.834,29.47,-32.39,.151,.92,1.46,stone,12);
 b.box(-20.6,29.48,-31.73,4.62,.94,.196,rgb(0x795f46),12);
 landing(-20.55,-17.19,-41.49,-39.75,33.76);
 b.box(-18.87,34.19,-41.39,3.36,.98,.216,stone,12);
 for(let i=0;i<24;i++){
 let z=-33.525-(i+.5)*run,y=29.02+rise*(i+1);
 b.box(stairX,(y+15)*.5,z,2.08,y-15,run+.001,stone,12);
 b.box(stairX,y-.024,z+run*.5,2.02,.056,.053,scale(amber,i%4?.08:.28),1);
 if(i%4===0)for(let q of [-1,1])b.box(stairX+q*.98,y+.413,z,.082,.978,.084,brass,14);
 }
 for(let q of [-1,1]){
 b.rod([stairX+q*.98,29.92,-33.53],[stairX+q*.98,34.59,-39.77],.086,brass,14);
 b.box(stairX+q*.98,34.15,-39.79,.09,.92,.092,brass,14);
 }
 emit(-20.25,34.59,-40.82,[1,.41,.09],10,4);
 emit(-18.55,30.12,-32.4,[1,.32,.068],7,3.7);
 // Weighted pools of light on the revetment, mounted over the masonry piers.
 for(let i=-17;i<17;i++){
 let x=6*i,z=bend(x)+22.68;
 if(x<24&&i%3!==0){
 b.box(x,-.59,27.19,.56,14.34,.93,rgb(0x474345),12);
 let c=scale(pick([.36,.17,.035],[.096,.15,.26],[.123,.072,.052]),random(.5,1.8));
 b.box(x,-4.1,27.69,.47,.19,.247,c,1);emit(x,-3.83,28.13,c,8.79,5.33,1)
 }
 }
 for(let i=-6;i<8;i++){
 let x=5.48*i;
 b.box(x,-4.73,28.47,5.47,.286,4.82,stone,12);
 if(i%4===1)continue;
 for(let s of [-1,1])b.box(x+2.36*s,-3.65,29.7,.16,2.11,.17,stone,12);
 b.box(x,-2.57,28.46,5.47,.35,3.61,rgb(0x443730),12);
 if(i%3!==2)b.box(x,-2.68,30.13,4.74,.106,.166,scale(pick(amber,frost),random(.04,.17)),1)
 }
 f.finish();b.finish()
}

// A narrow projecting trade house beside the entrance and a west masonry curtain. 
function forecourt(){
 const b=new Batch('西侧山墙与街面挑廊'),f=new Batch('西侧山墙窗格',b.g);
 rng=54956;
 b.box(-76.1,20.71,-16.57,17.82,24.97,2.92,rgb(0x655342),12);
 dampTerraces(b,f);
 for(let y of [15.12,21,28.38,33.19]){
 b.box(-76.1,y,-14.83,18,.33,.71,rgb(0x7a623e),12);
 for(let x=-82.8;x<=-68;x+=3.44){
 let z=-15.04;
 let row=[15.12,21,28.38,33.19].indexOf(y),col=round((x+82.8)/3.44);
 const motif=['--w-w','a--w-','-w-a-','wa-w-'][row][col];
 if(motif==='-')continue;
 if(motif==='w'){
 b.box(x,y-2.12,z,2.38,2.94,.37,ebony,2);
 b.box(x,y-2.08,z+.176,1.93,2.55,.13,col%3?[.045,.032,.02]:[.47,.26,.082],15,col*.849);
 for(let u of [-1,0,1])f.box(x+u*.467,y-2.14,z+.247,.063,2.68,.103,chestnut,2);
 b.box(x,y-3.49,z+.18,2.59,.21,.72,stone,12);
 b.box(x,y-.72,z+.154,2.52,.18,.49,chestnut,2);continue
 }
 b.put(pipe,x,y-2.33,z,2.04,.38,2.04,brass,14,euler(PI*.5,0,0));
 b.put(pipe,x,y-2.33,z+.16,1.68,.21,1.68,ebony,2,euler(PI*.5,0,0));
 b.box(x,y-3.87,z,.71,.143,.57,brass,14);
 emit(x,y-3.7,z+.33,[1,.335,.043],7.41,3.77,1);
 }
 }
 for(let i=0;i<4;i++){
 let y=8.38+i*4.35,x=-44.96;
 b.box(x,y+2.14,-8.1,5.61,4.35,8.28,rgb(0x7a6257),13);
 b.box(x,y+.06,-4.14,5.99,.29,3.04,ebony,2);
 for(let s of [-1,1]){
 b.put(pipe,x+s*2.54,y+2.14,-3.36,.27,4.42,.27,chestnut,2);
 b.box(x+s*1.27,y+2.03,-3.91,1.77,2.48,.23,scale([.73,.462,.188],i===2?.27:.044),15,.47);
 emit(x+s*2.53,y+.51,-2.97,[1.,.29,.046],10.7,3.49,1)
 }
 railing(b,f,x,y+.13,-2.75,5.66,i+1);
 }
 b.box(-44.96,25.95,-8.1,5.96,.55,9.16,chestnut,2);
 gable(b,f,-44.96,26.25,-8.1,6.84,11.37,1.71);
 // Short, staggered kiosks instead of a uniform frontier at street height.
 for(let [x,y,z] of [[-74,8.2,-1.4],[-51.7,8.2,.11],[18.03,8.21,-1.1],[38.8,8.2,-1.58],[69.,8.2,-1.01]]){
 b.box(x,y+.43,z,2.11,.87,.76,rgb(0x634130),2);
 b.box(x,y+.9,z,2.29,.093,.91,rgb(0x947554),14);
 for(let s of [-1,1])b.put(pipe,x+s*.981,y+1.36,z-.22,.071,2.72,.071,ebony,2);
 b.box(x,y+2.68,z,2.38,.161,1.61,scale(chestnut,1.33),2);
 b.box(x,y+2.58,z+.54,1.84,.072,.127,scale(pearl,.51),1);
 for(let i=-3;i<=3;i++)b.put(pipe,x+i*.264,y+1.06,z,.19,.25,.19,pick(brass,jade,stone),14);
 emit(x,y+2.3,z+.4,[.89,.72,.43],5.17,3.44,-1)
 }
 f.finish();b.finish()
}

// An enclosed street tower marks the lower alley. The side galleries return to the upper terrace.
function riverGateTower(){
 let b=new Batch('入口窄楼与转角挑廊'),f=new Batch('入口窄楼檐下细部',b.g);
 const X=-13.63,Z=.031;
 b.box(X,19.52,Z,4.86,22.74,1.48,rgb(0x342423),12);
 for(let j=0;j<5;j++){
 let y=8.21+j*4.54;
 b.box(X,y+.094,Z+.42,5.37,.32,2.19,ebony,2);
 for(let s of [-1,1]){
 b.box(X+s*2.24,y+2.31,Z+.74,.29,4.64,.43,chestnut,2);
 b.box(X+s*2.24,y+.61,Z+1,.131,.64,.13,scale(honey,.66),1);
 emit(X+s*2.19,y+.36,Z+1.26,[1,.39,.064],9.33,3.92,1)
 }
 if(j%2===0&&j){
 b.box(X,y+2.14,Z+.79,3.02,2.73,.33,ebony,2);
 b.put(pipe,X,y+2.1,Z+.958,1.97,.25,1.97,brass,14,euler(PI*.5,0,0));
 b.put(pipe,X,y+2.1,Z+1.089,1.63,.081,1.63,ebony,2,euler(PI*.5,0,0));
 b.box(X,y+2.1,Z+1.151,.89,.89,.059,scale(amber,.205),1,0,0,euler(0,0,PI*.25))
 }else{
 b.box(X,y+2.17,Z+.82,3.88,3.44,.25,chestnut,2);
 for(let k=-1;k<2;k++){
 b.box(X+1.19*k,y+2.18,Z+1,1.04,2.93,.128,j===0?[.47,.288,.153]:[.22,.058,.013],15,.727+j+k);
 f.box(X+1.19*k,y+2.18,Z+1.079,.058,3.03,.094,ebony,2)
 }
 if(j)railing(b,f,X,y+.23,Z+1.35,4.84,j)
 }
 if(j===1||j===3)lean(b,f,X,y+3.98,Z+.56,5.84,1.72,.48)
 }
 b.box(X,30.93,Z,5.39,.31,2.34,ebony,2);
 gable(b,f,X,31.09,Z,6.51,4.48,1.62);
 for(let s of [-1,1]){
 b.box(X+2.49*s,28.97,Z+1.03,.18,.18,1.98,brass,14);
 for(let j=0;j<3;j++)lantern(b,X+2.49*s,28.98,Z+1.84,.53,s,j*1.09)
 }
 // An office wing behind the eastern approach breaks up the shoulder of the escarpment.
 const xx=137,zz=-59.7;
 b.box(xx,33,zz,13.86,52,10.8,rgb(0x343541),12);
 b.box(xx,72,zz,13.19,26.34,10.29,rgb(0x1c222d),4,.76,.362);
 for(let h=60;h<86;h+=3.75)b.box(xx,h,zz,13.66,.33,10.58,rgb(0x303643),9);
 b.box(xx,85.52,zz,13.6,.74,10.74,stone);
 b.box(xx+2,86.94,zz,8.44,2.26,6.64,rgb(0x282932));
 for(let j=0;j<39;j++){
 let x=random(147,160),r=random(19,49);
 let z=bend(x)-r,y=ground(x,r);
 if(j%3===0)emit(x,y+1.49,z+1.9,[1,.44,.134],22,6.8);
 tree(b,x,y-1.6,z,random(3,8))
 }
 f.finish();b.finish()
}

// A pair of through lanes with staggered timber walkways. The lower decks are borne by
// the stilt rows on both sides of the alley, preserving a continuous path below.
// Lathed, lidded ceramic tea caddies. Profiles include a closed foot and a glazed shoulder.
const caddyProfiles=[
 [[0,0],[.288,0],[.306,.046],[.292,.084],[.42,.14],[.471,.235],[.476,.567],[.43,.681],[.294,.728],[.293,.751],[.322,.768],[.333,.84],[.293,.874],[.075,.886],[.091,.954],[.064,1],[0,1]],
 [[0,0],[.36,0],[.397,.029],[.382,.09],[.463,.146],[.452,.602],[.414,.694],[.322,.731],[.308,.759],[.387,.793],[.391,.864],[.329,.89],[.1,.954],[0,.966]]
].map(ps=>new T.LatheGeometry(ps.map(p=>new T.Vector2(...p)),28));
function caddy(b,x,y,z,d,h,id){
 const color=[0x203c3b,0x853224,0xede5c6,0x20375c,0x786048,0xbad5c4,0x482328][id%7];
 b.put(caddyProfiles[id%2],x,y,z,d,h,d,rgb(color),30,qy(id*.23),0,.19*id)
}
function alleys(){
 const b=new Batch('穿楼巷和挑廊'),fine=new Batch('挑廊木件',b.g);
 const old=rng;rng=125186;
 for(const [left,right,z,level] of [[12,17,-5.27,12.73],[29,34.3,-8.53,12.73]]){
 let w=right-left,x=(left+right)/2;
 b.box(x,8.137,-8.263,w,.19,16.526,rgb(0x837061),12);
 b.box(x,level-.126,z-1.32,w+.37,.43,2.77,ebony,2);
 for(let dz of [-.12,-2.55]){
 b.box(x,level-.43,z+dz,w+.44,.32,.29,chestnut,2);
 for(let side of [left+.31,right-.31]){
 let dir=side<x?1:-1;
 b.put(pipe,side,(level+8.17)*.5,z+dz,.285,level-8.14,.285,chestnut,2);
 b.put(pipe,side,8.53,z+dz,.417,.69,.417,stone,12);
 b.rod([side,level-1.78,z+dz],[side+dir*1.26,level-.42,z+dz],.195,chestnut,2);
 }
 railing(b,fine,x,level+.065,z+dz,w,1);
 }
 b.box(x,level-.366,z+.041,w,.068,.104,scale(honey,.36),1);
 for(let j=0;j<3;j++){
 let X=x+(j-1)*1.28;
 b.box(X,level-.46,z+.13,.11,.13,.73,brass,14);
 lantern(b,X,level-.46,z+.407,j===1?.61:.46,z*.2+j*.3)
 }
 emit(x,level-.84,z-1.06,[1,.39,.071],14,5.71,-1);
 // Rear shops stand above the landward end of the ground-level passage.
 let R=-19.42;
 shop(b,x,8.233,R,w-.67,3.54,.46);
 for(let t of [-1,1]){
 b.box(x+t*(w*.5-.381),9.94,R+.21,.22,3.53,.52,chestnut,2);
 b.box(x+t*(w*.5-.381),8.45,R+.21,.294,.446,.633,stone,12);
 }
 for(let i=0;i<3;i++){
 let y=8.76+i*.716;
 b.box(x,y,R+.29,w-.86,.094,.431,ebony,2);
 for(let j=0;j<10;j++){
 const q=j*.395-1.783;
 caddy(fine,x+q,y+.046,R+.28,.284,.31+.127*sin(2.62*j+.5*i),3*i+j+(x>20?1:4))
 }
 }
 b.box(x,8.503,R+.241,w-.69,.55,.58,chestnut,2);
 for(let j=0;j<11;j++)b.box(x+(.1*j-.5)*(w-.93),11.134,R+.161,.074,.99,.193,ebony,2);
 for(let j=0;j<3;j++)b.box(x,10.717+.439*j,R+.198,w-.97,.068,.192,chestnut,2);
 b.box(x,11.91,R+.03,w-.42,.44,2.35,chestnut,2);
 b.box(x,11.92,R+1.21,w-.52,.087,.141,scale(pearl,.47),1);
 for(let j=0;j<12;j++){
 let lateral=random(-1.21,1.21),depth=random(-10.7,-1.13),height=random(.9,1.04);
 if(j%3===1)crowd(b,x+(j%2?1:-1)*(1.32+abs(lateral)*.08),8.232,depth,height)
 }
 for(let k=0;k<2;k++){
 let s=k?1:-1,edge=k?right:left;
 let fz=z+1.36;
 b.box(edge-s*.11,10.08,fz,.27,3.79,2.89,ebony,2);
 b.box(edge-s*.24,10.16,fz,.19,2.38,2.66,scale(k?[.17,.36,.51]:[.67,.227,.053],.47),23,8+k,.21);
 b.box(edge-s*.4,8.82,fz,.87,1.14,2.51,chestnut,2);
 b.box(edge-s*.4,9.44,fz,.93,.16,2.61,brass,14);
 for(let j=0;j<8;j++)caddy(fine,edge-s*.59,9.517,fz-1.02+j*.29,.217,.25+.131*(.5+.5*sin(j*2+z)),j+2*k);
 // Match the vertical mullions to the counter. The glass is recessed between the posts.
 for(let j=0;j<6;j++)b.box(edge-s*.36,10.553,fz-1.343+.537*j,.09,2.132,.049,ebony,2);
 for(let j=0;j<3;j++)b.box(edge-s*.369,10.96+.208*j,fz,.098,.045,2.729,chestnut,2);
 b.box(edge-s*.56,11.655,fz,1.13,.146,2.86,ebony,2);
 b.box(edge-s*.922,11.577,fz,.044,.051,2.49,scale(pearl,.32),1);
 for(let j=0;j<5;j++){
 let zz=fz-1.092+.55*j;
 b.box(edge-s*.841,8.832,zz,.05,.862,.453,ebony,2);
 b.box(edge-s*.866,8.832,zz,.028,.761,.363,chestnut,2);
 b.put(pipe,edge-s*.89,8.926,zz,.067,.058,.067,brass,14,euler(0,0,PI/2))
 }
 emit(edge-s*.51,11.36,fz,[1,.42,.173],9.51,3.85,-1)
 }
 }
 // Connect the two entrances behind the central court; no shop occupies the turning line.
 b.box(23.15,8.137,-18.1,22.3,.19,3.15,rgb(0x797061),12);
 b.box(23.15,12.046,-20.44,22.97,8.01,1.57,rgb(0x554035),12);
 for(let end of [11.92,34.38]){
 b.box(end,11.63,-16.55,.42,7.15,6.63,stone,12);
 let s=end<20?1:-1,xf=end+.248*s;
 b.box(xf,9.955,-17.36,.166,3.46,3.175,ebony,2);
 b.box(xf+s*.093,10.128,-17.36,.063,2.523,2.86,scale(honey,.096),1);
 for(let j=0;j<=10;j++)b.box(xf+s*.137,10.105,-18.815+.291*j,.084,2.613,.048,chestnut,2);
 for(let j=0;j<=5;j++)b.box(xf+s*.131,8.852+.512*j,-17.36,.086,.048,2.956,chestnut,2);
 for(let j=0;j<4;j++){
 const z=-18.41+j*.701;
 b.box(xf+s*.152,10.136,z,.124,.482,.482,ebony,2,0,0,euler(PI*.25,0,0));
 b.box(xf+s*.178,10.136,z,.1,.387,.387,brass,14,0,0,euler(PI*.25,0,0))
 }
 b.box(xf+s*.158,11.641,-17.36,.678,.185,3.274,chestnut,2);
 b.box(xf+s*.225,8.668,-17.36,.682,.863,3.241,chestnut,2);
 emit(xf+s*.964,11.331,-17.36,[1,.494,.211],12,3.96,-1)
 }
 for(let i=0;i<4;i++){
 let x=18.59+3.11*i;
 b.box(x,10.27,-19.49,3.08,3.93,.38,chestnut,2);
 b.box(x,10.21,-19.298,2.76,2.89,.104,scale([.92,.52,.24],.11),23,i%2?8:13,.061);
 b.box(x,11.96,-19.11,3.25,.28,1.18,ebony,2);
 b.box(x,11.80,-18.997,1.19,.052,.5,scale(pearl,.54),1);
 emit(x,11.61,-18.82,[.93,.55,.224],16.1,4.7,-1);
 // One corner is a working tea counter. The neighbouring three bays keep the open shelving.
 if(i===3){teaCounter(b,fine,x);continue}
 // Deep open shelves against a recessed, frosted back panel.
 b.box(x,8.625,-19.183,3.06,.799,.586,ebony,2);
 for(let side of [-1,1])b.box(x+1.477*side,10.23,-19.126,.127,3.81,.44,chestnut,2);
 for(let j=0;j<4;j++){
 let y=9.03+.68*j;
 b.box(x,y,-19.14,2.91,.089,.52,chestnut,2);
 b.box(x,y-.04,-18.975,2.76,.04,.037,scale(j===2?frost:pearl,j===2?.21:.27),1);
 for(let k=0;k<7;k++){
 let X=x+(k-3)*.399,h=.244+.2*(.5+.5*cos((i+1)*(j+1)+k*1.65));
 const col=[jade,brass,rgb(0xbb3123),rgb(0x386893),rgb(0xd9bb86)][(k+2*j+3*i)%5];
 if((k+2*j+i)%4===0){
 b.box(X,y+.034+.5*h,-19.093,.292,h,.194,col,13);
 b.box(X,y+.035+.5*h,-18.991,.081,h*.947,.021,rgb(0x642115),2);
 b.box(X,y+.035+.5*h,-18.978,.068,.068,.022,brass,14,0,0,euler(0,0,.785));
 b.box(X,y+.032+.889*h,-19.093,.305,.038,.208,brass,14);
 }else{
 caddy(fine,X+.018*sin(12*k),y+.043,-19.076+.035*cos(i+j+k),.309,h*1.2,k+floor(j*1.5)+3*i)
 }
 }
 emit(x-.16,y+.56,-18.76,[.9,.56,.253],1.22,1.84,-1)
 }
 for(let k=0;k<3;k++){
 let y=8.95+1.04*k;
 b.box(x,y,-16.126,2.89,.078,.192,ebony,2);
 b.box(x,y+.38,-16.061,2.47,.62,.102,rgb(k===2?0x654539:0x3f2622),2);
 for(let m=0;m<6;m++)for(let n=0;n<2;n++){
 let X=x-1.014+.405*m,Y=y+.23+.301*n;
 b.box(X,Y,-16.144,.374,.272,.106,rgb((m+k)%3===0?0x5e2816:0x48271f),2);
 b.box(X,Y,-16.197,.157,.091,.021,brass,14);
 b.put(pipe,X,Y,-16.222,.052,.052,.052,brass,14,euler(PI/2,0,0))
 }
 }
 b.box(x,10.2,-16.028,.103,3.35,.137,chestnut,2);
 b.box(x,11.48,-16.123,2.56,.14,.337,ebony,2);
 b.box(x,11.38,-16.213,1.18,.088,.172,scale(pearl,.31),1);
 emit(x,11.18,-16.46,[1,.38,.081],9,3.67,-1);
 }
 for(let x of [-33,-28,-18,-8,2,36,57,64,75]){
 for(let i=0;i<9;i++)crowd(b,x+random(-1.92,1.92),8.2,random(1.91,3.87),random(.88,1.09),random(-1.23,1.23));
 }
 rng=old;fine.finish();b.finish()
}

// Return wall at Dicui Cliff. Stepped, wet stone gives way to a much drier masonry gallery.
function dampTerraces(b,f){
 const old=rng;rng=923121;
 const palette=[0x41473f,0x343b35,0x51554d,0x3c493c,0x494438];
 for(let i=0;i<9;i++){
 let y=9.16+i*2.216,z=-11.47-i*.625,x=-85.72-.147*i;
 b.box(x,y,-17.98,4.72,2.716,4.74,rgb(0x41453c),12);
 for(let j=-1;j<=1;j++){
 let X=x+j*2.408+.46*sin(2.6*i+j),Z=z+.614*cos(i+2.7*j);
 let w=1.67+random(.136,.497),D=1.91+random(.717,1.496);
 crag(b,X,y+random(-.298,.423),Z,w,random(2.814,3.594),D,rgb(pick(...palette)));
 crag(b,X+.43,y+.473,Z+1.095,.953,1.283,D*.816,rgb(pick(...palette)));
 if((i+j)%3===0){
 let T=[X-.196,y+1.232,Z+1.421];
 b.rod([X,y-.528,Z-.872],T,.095,jade,2,.089,pole);
 for(let a=0;a<8;a++){
 const tip=offset(T,random(-.583,.643),random(.232,.676),random(.032,.746));
 b.rod(T,tip,.027,rgb(0x494335),2,.028,pole);
 b.put(sprayGeometry,...tip,1.251,1.418,1.257,rgb(pick(0x427248,0x566a34,0x516545)),5,euler(-.45,a*2.353,.402*sin(a)),a%4)
 }
 }
 }
 }
 for(let [x,y,w,z] of [[-72.534,20.516,4.723,-14.987],[-79.341,27.907,4.559,-14.935],[-75.91,32.722,5.142,-14.89]]){
 lean(b,f,x,y,z,w,1.486,.514);
 b.box(x,y-.194,z+1.365,w+.016,.192,.21,chestnut,2);
 for(let s of [-1,1]){
 const X=x+s*(w*.5-.521);
 b.box(X,y-.12,z+.602,.214,.231,1.83,chestnut,2);
 b.rod([X,y-1.281,z-.187],[X,y-.234,z+1.317],.159,chestnut,2);
 }
 b.box(x,y-.247,z+1.417,w*.871,.052,.124,scale(amber,.128),1);
 emit(x,y-.394,z+1.357,[1,.327,.097],8.357,4.141,-1);
 b.box(x,y-.296,z+.734,.08,.168,1.852,brass,14);
 if(y<28)lantern(b,x,y-.263,z+1.532,.458,x)
 }
 for(let level of [12.5,18.33,23.64])emit(-85.465,level,-9.128,[.237,.533,.71],33,7.96,1);
 rng=old
}

// A local replacement for the last merchandise bay. The public side is clear of the camera turn.
function teaCounter(b,f,x){
 const seed=rng;rng=12744;
 const Y=8.232,Z=-18.746;
 b.box(x,Y+.427,Z,2.787,.864,.328,rgb(0x4a271f),2);
 b.box(x,Y+.904,Z,2.939,.102,.41,brass,14);
 for(let k=-2;k<=2;k++){
 const X=x+.521*k;
 b.box(X,Y+.426,Z+.171,.465,.676,.061,ebony,2);
 b.box(X,Y+.435,Z+.201,.411,.612,.038,chestnut,2);
 b.box(X,Y+.49,Z+.236,.107,.107,.042,brass,14,0,0,euler(0,0,.786));
 }
 for(let s of [-1,1]){
 b.box(x+1.452*s,Y+1.822,-19.019,.151,3.684,.678,ebony,2);
 b.box(x+s*.939,Y+3.387,-19.084,.146,.161,.993,chestnut,2);
 lantern(b,x+s*.939,Y+3.411,-18.735,.351,x*.231+s)
 }
 const lip=Y+.955;
 for(let j=0;j<3;j++)caddy(f,x-1.092+.273*j,lip-.001,Z,.221,.349+.093*sin(j*2.46),j+6);
 // Tea tray with small porcelain cups beside a kettle and handle.
 f.box(x+.682,lip+.022,Z,.818,.047,.356,ebony,2);
 for(let k=0;k<3;k++)for(let s of [-1,1]){
 let X=x+.433+.167*k,zz=Z+.073*s;
 f.put(pipe,X,lip+.052,zz,.133,.014,.133,rgb(0x9a8d76),14);
 f.put(pipe,X,lip+.091,zz,.094,.068,.094,rgb(0xd7d4c7),13);
 f.put(pipe,X,lip+.124,zz,.079,.007,.079,rgb(0x9b5931),14)
 }
 f.put(globe,x+1.179,lip+.115,Z,.259,.238,.237,brass,14);
 f.put(pipe,x+1.179,lip+.231,Z,.142,.025,.142,ebony,2);
 for(let j=0;j<12;j++){
 let p=i=>[x+1.179+.121*cos(PI*i/12),lip+.178+.175*sin(PI*i/12),Z];
 f.rod(p(j),p(j+1),.018,brass,14,.021,pipe)
 }
 f.rod([x+1.144,lip+.127,Z],[x+.974,lip+.218,Z],.041,brass,14,.045,pipe);
 b.box(x,Y+2.741,-19.13,2.687,.313,.285,ebony,2);
 b.box(x,Y+2.573,-19.064,2.491,.042,.145,scale(pearl,.173),1);
 emit(x-.163,Y+2.616,-18.249,[1,.493,.186],6.579,3.52,-1);
 crowd(b,x-.064,Y,-19.037,.986,.057,true);
 rng=seed
}

// The upper promenade has a second return stair. Its 26 steps lead to the narrow terrace above
// the two trade houses. Doors and display cases are set behind the circulation line.
const cliffFlight={label:'临崖廊街石梯',x:16.582,z:-37.934,y0:29.24,y1:33.765,run:-.285,steps:26,width:1.818};
function cliffGallery(){
 const seed=rng;rng=431502;
 const b=new Batch('临崖廊街承台'),f=new Batch('临崖廊街细部',b.g);
 ridgeFlight(cliffFlight);
 const top=33.765,Y=29.24;
 b.box(8.096,top-.334,-37.963,2.152,.668,2.354,rgb(0x726659),12);
 b.box(8.08,top-.732,-38.674,2.209,.363,2.185,chestnut,2);
 b.box(7.61,top-2.314,-39.738,.441,4.317,1.616,stone,12);
 b.rod([7.61,top-3.188,-39.721],[7.61,top-.414,-36.967],.357,ebony,2);
 b.box(7.124,top+.566,-38.028,.161,1.179,2.453,chestnut,2);
 b.box(8.151,top+.529,-36.973,2.182,1.084,.104,stone,12);
 b.box(8.151,top+1.081,-36.973,2.38,.109,.163,brass,14);
 // Carried on transverse beams anchored to the continuous wall.
 for(let j=0;j<=6;j++){
 const x=9.33+j*1.166,y=top-(x-9.172)/7.41*(top-Y);
 b.box(x,y-.445,-38.809,.204,.263,3.748,ebony,2);
 b.rod([x,y-2.68,-40.218],[x,y-.496,-37.193],.213,chestnut,2);
 }
 const left=16.582,right=30.421,midX=(left+right)/2,width=right-left;
 b.box(midX,Y-.317,-38.259,width,.634,3.489,stone,12);
 b.box(midX,Y-.227,-36.516,width+.041,.101,.116,scale(honey,.315),1);
 b.box(midX,Y+.91,-36.722,width,.082,.136,brass,14);
 b.box(midX,Y+.308,-36.73,width,.107,.156,chestnut,2);
 for(let i=0;i<22;i++)b.box(left+.227+i*(width-.42)/21,Y+.484,-36.73,.097,.981,.097,ebony,2);
 b.box(right-.109,Y+1.477,-38.087,.216,3.21,2.871,ebony,2);
 for(let j=0;j<5;j++){
 const X=18.119+j*2.719;
 b.box(X,Y-.664,-38.171,.254,.243,3.827,chestnut,2);
 b.rod([X,Y-2.674,-39.809],[X,Y-.722,-36.631],.23,chestnut,2);
 b.put(pipe,X,Y+1.667,-36.981,.178,3.477,.178,chestnut,2);
 b.box(X,Y+3.524,-38.155,.198,.257,3.887,chestnut,2);
 b.box(X,Y+1.642,-39.398,2.694,3.309,.641,ebony,2);
 // Mullions are embedded in the sash, and the illuminated slit cuts into the lintel.
 const closed=j===2,glaze=j===1||j===4;
 const paneColor=glaze?[.177,.541,.727]:[.77,.359,.102];
 const backing=b.box(X,Y+1.588,-39.406,2.497,2.774,.552,rgb(0x251719),0);
 const face=b.put(sheet,X,Y+1.614,-38.980,2.358,2.397,1,scale(paneColor,closed?.102:.662),23,ident,[10,11,9,13,8][j],closed?.048:.347+.157*cos(j*.91));
 shopReveals.push({group:b.g,glass:face,back:backing});
 for(let side of [-1,1]){
 b.box(X+side*1.223,Y+1.591,-38.987,.146,3.036,.368,chestnut,2);
 b.box(X+side*1.182,Y+1.631,-38.778,.043,2.641,.073,brass,14)
 }
 b.box(X,Y+2.945,-38.951,2.547,.229,.508,brass,14);
 b.box(X,Y+2.836,-38.740,1.946,.058,.146,scale(glaze?frost:pearl,closed?.079:.222),1);
 b.box(X,Y+.438,-38.979,2.334,.875,.424,ebony,2);
 if(closed){
 b.box(X,Y+1.755,-38.928,2.298,2.049,.134,rgb(0x4d2f27),2);
 for(let m=-5;m<=5;m++)f.box(X+m*.209,Y+1.782,-38.828,.071,1.991,.125,brass,14);
 for(let t of [1.136,2.31])b.box(X,Y+t,-38.773,2.284,.114,.079,chestnut,2)
 }else{
 let grid=j===0?3:j===4?5:2;
 for(let k=1;k<grid;k++)b.box(X+2.336*(k/grid-.5),Y+1.834,-38.872,.062,2.192,.291,ebony,2);
 for(let i=0;i<2;i++){
 let h=Y+.849+.668*i;
 b.box(X,h,-38.856,2.348,.101,.336,chestnut,2);
 for(let k=0;k<6;k++){
 const u=X+.353*(k-2.5),v=h+.049;
 if((k+i+j)%4===2)continue;
 if(j===1||i===1)caddy(f,u,v,-38.818,.223,.237+.167*(.5+.5*cos(k*1.32+j)),k+2*j+5*i);
 else{
 f.box(u,v+.139,-38.779,.241,.281,.146,scale(k%2===0?jade:brass,.846),13);
 f.box(u,v+.175,-38.699,.247,.021,.021,brass,14)
 }
 }
 }
 b.box(X,Y+2.473,-38.884,2.376,.078,.134,ebony,2);
 for(let k=-4;k<=4;k++)f.box(X+k*.258,Y+2.582,-38.833,.126,.126,.152,brass,14,.0,.0,euler(0,0,.7854))
 }
 if(j%2===0){
 b.box(X,Y+3.283,-36.882,.113,.11,.937,chestnut,2);
 lantern(b,X,Y+3.31,-36.49,.473,X)
 }
 emit(X,Y+2.763,-38.421,j%2?[.42,.688,.871]:[1,.456,.114],8.447,3.173,-1)
 }
 b.box(midX,Y+3.338,-37.192,width+.194,.379,.578,ebony,2);
 b.box(midX,Y+3.576,-38.313,width+.127,.188,3.221,stone,12);
 lean(b,f,midX,Y+3.735,-39.768,width+.184,3.78,.72);
 f.finish();b.finish();rng=seed
}
