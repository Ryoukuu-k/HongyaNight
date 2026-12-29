// 3c. Pedestrian connection between the old riverside galleries and the newer ridge.
// A shop threshold, a stair or a landing always shares a top datum with the adjacent surface.
const ridgeY=38.84;
const flightsOnRidge=[
 {label:'穿店石梯',x:-3.8,z:-45.227,y0:33.765,y1:ridgeY,run:.355,steps:28,width:2.26},
 {label:'上街西梯',x:-39.44,z:-61.72,y0:ridgeY,y1:42.45,run:.372,steps:20,width:2.269},
 {label:'上街东梯',x:25.54,z:-61.72,y0:ridgeY,y1:42.45,run:-.372,steps:20,width:2.269}
];
function ridgeFlight({label,x,z,y0,y1,run,steps,width}){
 const b=new Batch(label),tread=abs(run),dy=(y1-y0)/steps,edge=width*.5-.12;
 const end=x+steps*run,dir=Math.sign(run);
 for(let i=0;i<steps;i++){
 let X=x+run*(i+.5),Y=y0+dy*(i+1);
 const stoneColor=rgb(i%3===0?0x877566:0x716455);
 b.box(X,(Y+y0-.346)*.5,z,tread+.001,Y-y0+.346,width,stoneColor,12);
 b.box(X-dir*(tread*.5-.036),Y+.002,z,.067,.013,width-.162,scale(i%5===0?pearl:honey,i%5===0?.146:.078),1);
 for(let side of [-1,1]){
 let Z=z+edge*side;
 if(i%3===0||i===steps-1)b.box(X,Y+.467,Z,.092,1.117,.095,chestnut,2);
 if((i+2)%5===0){
 b.box(X,Y+.178,Z,.143,.415,.165,ebony,2);
 b.box(X,Y+.277,Z-.076*side,.089,.129,.035,scale(pearl,.405),1);
 emit(X,Y+.29,Z-side*.219,[1,.471,.133],1.61,2.25,-1)
 }
 }
 }
 for(let side of [-1,1]){
 let Z=z+edge*side;
 for(let h of [.35,1.041])b.rod([x,y0+h,Z],[end,y1+h,Z],h<1?.068:.102,brass,14);
 for(let i=0;i<steps;i++){
 let X=x+run*(i+.57),Y=y0+dy*(i+.57);
 b.box(X,Y+.686,Z,.057,.744,.052,ebony,2)
 }
 }
 b.finish()
}
function upperPass(){
 let seed=rng;rng=981037;
 const b=new Batch('崖顶支路及上街平台'),f=new Batch('上街檐角与栏杆',b.g);
 const Y=ridgeY;
 // The guard rail breaks at the landing and returns along the face of the platform.
 for(let [a,c] of [[-20.6,6.14],[9.67,17.01]])railing(b,f,(a+c)/2,Y,-46.558,c-a,0);
 for(let s of [-1,1]){
 const Z=-44.397+s*1.536;
 b.box(-7.434,34.423,Z,.098,1.36,.101,brass,14)
 }
 b.box(-7.434,35.061,-44.397,.113,.141,3.137,chestnut,2);
 b.box(-7.409,34.16,-44.397,.116,.118,3.169,ebony,2);
 // The west end of the lower flight is reached through the third opening in the food street.
 b.box(-5.68,32.4475,-46.1475,3.76,2.635,.705,stone,12);
 b.box(7.905,35.849,-45.228,3.53,5.982,2.544,rgb(0x645045),12);
 b.box(7.905,Y+.548,-44.066,3.53,1.108,.163,chestnut,2);
 b.box(7.905,Y+1.132,-44.074,3.59,.075,.199,brass,14);
 b.box(9.612,Y+.533,-45.24,.139,1.099,2.37,ebony,2);
 for(let x of [-7.19,-3.03]){
 b.box(x,35.689,-42.22,.317,4.16,.31,chestnut,2);
 b.box(x,34.024,-42.22,.413,.573,.42,stone,12);
 b.box(x,37.51,-41.79,.3,.22,1.27,chestnut,2);
 lantern(b,x,37.57,-41.322,.52,x)
 }
 b.box(-5.11,37.571,-42.21,4.51,.43,.552,ebony,2);
 b.box(-5.23,35.728,-46.417,2.17,1.143,.247,ebony,2);
 for(let j=-3;j<=3;j++){
 b.box(-5.23+j*.284,35.742,-46.254,.234,.848,.132,scale(amber,.119+.076*cos(j*1.08)),15,j+3);
 b.box(-5.23+j*.284,35.732,-46.18,.074,.991,.04,chestnut,2)
 }
 emit(-5.21,35.791,-46.073,[1,.462,.108],6.7,3.13,-1);
 b.box(-5.11,37.821,-42.482,4.526,.254,2.92,chestnut,2);
 gable(b,f,-5.11,37.966,-42.282,4.593,3.23,.86);
 emit(-5.09,37.33,-42.205,[1,.411,.105],21.7,5.59,-1);
 // Clear margins on the wall side of the stair. Retaining wall slots throw pools across the treads.
 for(let i=0;i<6;i++){
 let x=-3.16+i*1.687,y=34.98+(x+3.8)/9.94*5.075;
 b.box(x,y,-46.432,.411,.71,.163,chestnut,2);
 b.box(x,y,-46.332,.265,.511,.091,scale(pearl,.318),1);
 emit(x,y,-46.096,[.972,.51,.125],4,3.15,-1)
 }
 // The main terrace extends to z = -63.5. Add the two less brightly lit side pavements.
 for(let [lo,hi] of [[-140,-43.9],[53.9,140]]){
 const x=(lo+hi)/2;
 b.box(x,38.372,-59.6,hi-lo,.936,7.8,rgb(0x6a635e),12);
 for(let i=0;i<4;i++){
 let end=i<2?lo:hi,mid=end+(i<2?-1:1)*(.162+.325*(i%2));
 if(abs(end)>139)b.box(mid,38.352-.108*(i%2),-59.6,.326,.624-.137*(i%2),7.8,stone,12)
 }
 }
 for(let j=-9;j<=9;j++){
 let cx=j*14.44+.725;
 b.box(cx,Y+.023,-55.974,12.63,.05,.129,brass,14);
 b.box(cx,Y+.017,-59.427,12.69,.048,.19,rgb(0x9d948a),12);
 }
 b.box(-6.95,40.318,-62.339,50.1,4.264,3.978,rgb(0x625953),12);
 // Doors and glazed bays on the base of the office block. The landing is open at both ends.
 for(let i=0;i<12;i++){
 let X=-13.02+i*2.66,height=3.36+(i%4===2?.28:0);
 b.box(X,44.817,-64.829,2.64,4.73,.38,ebony,2);
 b.box(X,44.594,-64.612,2.34,height,.097,scale([.171,.66,1.261],i===3||i===8?.113:.814),23,8+i%4,i===3||i===8?.059:.284+.487*pow(sin(.753*i),2));
 b.box(X-1.29,44.643,-64.36,.199,4.44,.7,stone,12);
 b.box(X,47.015,-63.73,2.717,.179,2.728,rgb(0x514e53),9);
 b.box(X,46.906,-62.468,2.38,.093,.118,scale(frost,i%4===1?.207:.044),1);
 if(i%2===1)emit(X,46.675,-63.051,[.421,.674,.89],14.31,5.38,-1);
 teaWindow(b,f,X,42.45,-64.546,i)
 }
 for(let i=0;i<25;i++){
 let x=-31.91+i*2.076;
 b.box(x,42.965,-60.491,.11,1.092,.11,stone,12);
 b.box(x,43.49,-60.491,.167,.123,.157,brass,14)
 }
 b.box(-6.96,43.493,-60.491,50.011,.093,.114,chestnut,2);
 b.box(-6.96,42.79,-60.491,50.011,.077,.093,chestnut,2);
 flightsOnRidge.forEach(ridgeFlight);
 // Low street lamps, stone tree pits and benches share the same pedestrian paving.
 for(let j=-10;j<=10;j++){
 const X=12.671*j-1.693+1.371*sin(j*2.447),Z=-55.942+.131*cos(j*3.317);
 if(abs(X-7.835)<1.3||abs(X+9.54)<1.6)continue;
 const h=3.97+.542*cos(j*1.319);
 b.put(pipe,X,Y+h*.5,Z,.146,h,.146,brass,14);
 b.put(pipe,X,Y+.349,Z,.324,.713,.324,stone,12);
 b.box(X,Y+h-.141,Z-.44,.125,.129,1.061,chestnut,2);
 b.put(pipe,X,Y+h-.47,Z-.854,.384,.645,.384,scale(j%4===0?frost:pearl,.376),1);
 b.put(pipe,X,Y+h-.148,Z-.854,.586,.096,.586,ebony,2);
 emit(X,Y+h-.573,Z-.85,j%4===0?[.61,.751,.93]:[1,.53,.174],23.6,7.47,-1);
 if(j%3!==1){
 let xx=X+1.611;
 if(abs(xx-7.835)<2.07||abs(xx+9.54)<2.27||abs(xx-33.47)<2.314)continue;
 for(let s of [-.728,.728])b.box(xx+s,Y+.242,Z-.148,.21,.494,.54,stone,12);
 for(let t of [-1,0,1])b.box(xx,Y+.502,Z-.148+t*.194,2.01,.121,.152,chestnut,2)
 }
 }
 for(let i=0;i<64;i++){
 let X=random(-114,118);
 if(abs(X-7.835)<1.54||abs(X+9.54)<1.6||abs(X+40.86)<1.274||abs(X-26.89)<1.276)continue;
 crowd(b,X,Y,random(-59.08,-58.293),random(.86,1.05),pick(-1,1)*random(1.3,1.88))
 }
 // Visitors pause on the shop side, leaving the open stair landing and through route unobstructed.
 const beforeGroups=rng;
 for(let [X,Z,face,count] of [[-19.4,-54.162,.327,4],[-4.743,-54.95,1.117,3],[2.228,-54.812,-.78,3],[13.146,-54.047,2.8,4],[20.07,-54.533,-1.436,3],[30.836,-53.277,.847,4],[42.778,-54.21,2.874,5]]){
 for(let a=0;a<count;a++){
 let rad=tau*a/count+face;
 crowd(b,X+.77*cos(rad),Y,Z+.75*sin(rad),.902+.113*cos(rad*3),-PI*.5-rad)
 }
 }
 for(let [x,n] of [[-25.74,3],[-19.716,2],[-10.711,3],[-1.3,4],[7.14,3],[14.44,2]]){
 for(let k=0;k<n;k++){
 const X=x+(k-(n-1)*.5)*.742;
 crowd(b,X,42.45,-63.312+.121*cos(x+k*2.27),.89+random(0,.156),PI+random(-.99,.84))
 }
 }
 rng=beforeGroups;f.finish();b.finish();
 ridgeCourts();ridgeInfill();rng=seed
}
function ridgeCourts(){
 const b=new Batch('三处穿街口与沿街店面'),f=new Batch('上街铺面挑檐',b.g),Y=ridgeY;
 // Group edges are independent of the terrace's module, leaving three open pedestrian passages.
 const schedule=[[-19.9,[3.18,5.37]],[-7.47,[4.71,3.253,5.137]],[10.12,[3.4,5.75,4.03,3.21,4.34]],[35.48,[4.05,3.84,5.97,3.34]]];
 let j=0;
 for(let [start,bays] of schedule){
 let X=start;
 for(let w of bays){
 let x=X+w*.5,Z=-50.241+.426*cos(j*2.73),h=3.52+.79*(.5+.5*cos(j*11.152)),H=Y+h;
 shop(b,x,Y,Z,w-.124,h,.93+.77*pow(cos(1.415*j),2));
 rearShop(b,f,x,Y,Z-1.505,w,h,j);
 upperGlazing(b,f,x,Y,Z,w,h,j);
 b.box(x,H+.048,Z-.137,w-.064,.222,3.043,ebony,2);
 if([0,3,6,7,10,13].includes(j)){
 const rise=.92+.389*sin(j*.618);
 gable(b,f,x,H+.186,Z-.162,w-.028,3.463,rise)
 }else if(j===11||j===2||j===8){
 b.box(x,H+.736,Z-.39,w-.123,1.326,2.24,stone,12);
 b.box(x,H+.8,Z+.775,w-.871,.817,.181,scale(pick(...neon),.346),23,13,.412);
 b.box(x,H+1.439,Z-.311,w-.042,.194,2.515,ebony,2)
 }else{
 lean(b,f,x,H+.193,Z-.64,w-.072,2.739,.58);
 b.box(x,H+.403,Z+.02,w-.326,.582,1.48,chestnut,2);
 b.box(x,H+.353,Z-.448,w-.214,.616,.412,ebony,2)
 }
 if(j%3!==0){
 const left=x-w*.41;
 b.put(pipe,left,Y+.5*h,Z+1.14,.211,h+.06,.21,chestnut,2);
 b.box(left,H-.227,Z+1.133,.241,.133,1.57,brass,14);
 lantern(b,left,H-.214,Z+1.733,.461,x*.46)
 }
 j++;X+=w
 }
 }
 f.finish();b.finish()
}

// Shelves and lights face the pedestrian street. The main doors are on the opposite side.
function rearShop(b,f,x,y,z,w,h,id){
 let width=w-.41,amberGlass=id%3!==2;
 b.box(x,y+1.77,z-.054,width,2.56,.145,ebony,2);
 const cells=max(3,round(width/.685));
 for(let j=0;j<cells;j++){
 const X=x+width*((j+.5)/cells-.5);
 if(amberGlass)b.box(X,y+1.896,z-.137,width/cells-.086,1.588,.06,scale([1,.44,.077],.145+.105*sin(X*1.72)),15,j*.56);
 else{
 b.box(X,y+1.948,z-.128,width/cells-.048,1.78,.067,rgb(0x363234),9);
 for(let k=0;k<12;k++)f.box(X,y+1.17+.138*k,z-.176,width/cells-.052,.058,.068,rgb(0x5c5351),9)
 }
 }
 b.box(x,y+.613,z-.232,width+.12,1.137,.395,chestnut,2);
 b.box(x,y+1.091,z-.314,width+.261,.123,.617,ebony,2);
 b.box(x,y+2.943,z-.329,width+.113,.27,.687,ebony,2);
 for(let d of [-1,1])b.box(x+d*(width*.5-.068),y+1.781,z-.163,.191,3.48,.229,chestnut,2);
 if(amberGlass){
 for(let j=0;j<4;j++)caddy(f,x-.574+j*.381,y+1.152,z-.423,.268,.254+.099*(1.+cos(j*2.43)),id+j*3);
 b.box(x,y+2.804,z-.513,width*.611,.058,.073,scale(pearl,.3),1);
 emit(x,y+2.657,z-.781,[1,.526,.215],8.515,3.391,-1)
 }
 if(id%3===0){
 b.box(x,y+3.049,z-.68,.116,.114,1.678,brass,14);
 lantern(b,x,y+3.055,z-1.329,.621,.92*x)
 }
}
function teaWindow(b,f,x,y,z,i){
 let s=i%3,c=s===1?rgb(0x644632):rgb(0x41322d);
 b.box(x,y+.494,z+.145,2.504,.989,.455,c,2);
 b.box(x,y+.983,z+.201,2.603,.121,.509,ebony,2);
 b.box(x,y+3.487,z+.087,2.57,.096,.276,brass,14);
 for(let direction of [-1,1])b.box(x+1.142*direction,y+2.07,z+.08,.096,3.653,.248,c,2);
 if(i===3||i===8){
 b.box(x,y+2.261,z+.169,2.167,2.514,.083,ebony,2);
 for(let m=0;m<17;m++)b.box(x,y+1.145+m*.139,z+.232,2.196,.099,.086,stone,9);
 b.box(x,y+2.117,z+.31,.057,2.139,.086,brass,14);
 }else if(s!==2){
 for(let row=0;row<3;row++){
 let H=y+1.639+row*.641;
 b.box(x,H,z+.162,2.249,.103,.33,c,2);
 b.box(x,H-.061,z+.179,1.76,.039,.136,scale(s===0?pearl:frost,.211),1);
 let count=3+(i+row)%3;
 for(let j=0;j<count;j++){
 let X=x+1.814*((j+.5)/count-.5),base=row===0?y+1.0435:H-.5895;
 let k=17*i+row*7+j;
 if(k%3===2){b.box(X,base+.2,z+.165,.251,.4,.212,scale(k%2===1?jade:brass,1.33),14);b.box(X,base+.257,z+.274,.262,.035,.021,rgb(0xdbb765),14)}
 else caddy(f,X,base,z+.168,.239,.357+.123*sin(k*2.29),k)
 }
 }
 }else{
 for(let j=-3;j<=3;j++){
 b.box(x+j*.278,y+2.252,z+.127,.063,2.39,.14,ebony,2);
 f.box(x+j*.278,y+3.12,z+.207,.156,.156,.064,brass,14,.0,.0,euler(0,0,PI*.25))
 }
 }
 b.box(x,y+3.993,z+.459,2.528,.216,1.041,c,2);
 b.box(x,y+3.858,z+.909,1.908,.056,.096,scale(s===0?frost:pearl,.374),1);
 emit(x,y+3.529,z+1.08,s===0?[.478,.778,1]:[1,.615,.24],12.47,4.95,-1)
}
function ridgeInfill(){
 const b=new Batch('背街石屏和临巷廊铺'),f=new Batch('背街细部',b.g);
 let y=ridgeY,z=-60.312;
 // A continuous stone footing with recessed bronze frames and a carved, backlit grille.
 b.box(-6.951,y+.283,z+.061,50.072,.561,.417,rgb(0x65594a),12);
 b.box(-6.951,y+3.383,z+.111,50.078,.223,.481,stone,12);
 for(let j=0;j<10;j++){
 let x=-29.4+4.983*j;
 b.box(x,y+1.879,z,4.14,2.343,.187,rgb(0x403636),12);
 for(let t of [-1,1]){
 b.box(x+2.127*t,y+1.873,z+.118,.24,2.613,.342,stone,12);
 b.box(x,y+1.877+1.179*t,z+.149,4.152,.098,.177,brass,14)
 }
 if(j%3===1){
 b.box(x,y+1.81,z+.105,3.81,1.851,.125,scale([1,.331,.093],.078),15,j);
 for(let i=-6;i<=6;i++){
 let X=x+i*.28;
 b.box(X,y+1.81,z+.191,.061,1.935,.118,ebony,2);
 f.box(X,y+2.479,z+.248,.118,.118,.072,brass,14,.0,.0,euler(0,0,PI/4))
 }
 }else{
 for(let i=-2;i<=2;i++){
 let X=x+i*.777,H=y+1.881+.139*sin(.49*i+j);
 b.box(X,H,z+.129,.463,.463,.167,brass,14,0,0,euler(0,0,PI*.25));
 b.box(X,H,z+.217,.384,.384,.08,rgb(0x785238),12,0,0,euler(0,0,PI*.25));
 for(let k=0;k<6;k++){
 let a=k*PI/3;
 f.put(globe,X+.125*sin(a),H+.122*cos(a),z+.252,.126,.128,.14,brass,14)
 }
 }
 }
 b.box(x,y+3.203,z+.191,3.851,.194,.414,ebony,2);
 b.box(x,y+3.108,z+.297,2.876,.058,.088,scale(pearl,.246+.063*sin(j)),1);
 emit(x,y+2.984,z+.535,[1,.586,.221],14.3,4.836,-1)
 }
 for(let i=0;i<5;i++){
 let X=20.64+i*4.862,Z=-64.003-.165*cos(i*1.213);
 b.box(X,38.316,-64.586,4.893,1.045,2.21,stone,12);
 b.box(X,y+2.471,Z-.721,4.84,4.958,1.465,rgb(0x493934),12);
 b.box(X,y+2.149,Z+.028,4.49,3.426,.194,scale([.277,.634,.765],.132),23,i%2?10:13,.108);
 b.box(X,y+.437,Z+.277,4.46,.846,.543,ebony,2);
 for(let j=0;j<3;j++){
 let Y=y+.849+.798*j;
 b.box(X,Y,Z+.367,4.437,.081,.51,brass,14);
 b.box(X,Y-.055,Z+.441,3.436,.045,.128,scale(i%2?pearl:frost,.234),1);
 for(let k=0;k<11;k++){
 const x=X+(k-5)*.387,seed=i*59+k+7*j,z=Z+.412;
 const H=.336+.27*(.5+.5*cos(seed*16.27));
 if(seed%5===2)continue;
 if(i===3||i===0||j===2)caddy(f,x,Y+.04,z,.292,H,seed);
 else if(i===2){
 for(let q=0;q<3;q++){
 let d=.317-.037*q;
 b.put(pipe,x,Y+.108+q*.134,z,d,.135,d,brass,14);
 b.put(pipe,x,Y+.142+q*.134,z,d+.005,.028,d+.005,ebony,2)
 }
 }else{
 let c=rgb([0x466677,0xb0755d,0x367562,0x874537,0xba9f83][seed%5]);
 b.box(x,Y+.04+H*.5,z,.287,H,.167,c,13);
 b.box(x,Y+.04+H*.73,z+.085,.286,.043,.037,brass,14);
 b.box(x,Y+.04+H*.55,z+.102,.047,H*.9,.026,ebony,2)
 }
 }
 }
 b.box(X,y+3.424,Z+.289,4.34,.529,.452,chestnut,2);
 for(let s of [-1,1]){b.box(X+s*1.222,y+3.26,Z+.801,.161,.121,1.47,chestnut,2);lantern(b,X+s*1.222,y+3.26,Z+1.402,.361,X+s)}
 b.box(X,y+3.897,Z+.678,4.851,.24,1.879,ebony,2);
 b.box(X,y+3.784,Z+1.384,3.566,.055,.103,scale(i%3===1?pearl:frost,.379),1);
 b.box(X,y+4.78,Z-.561,4.936,.325,1.934,stone,12);
 for(let j=-2;j<=2;j++){
 b.box(X+j*1.134,y+2.014,Z+.127,.096,3.967,.254,brass,14);
 if(j!==0)continue;
 for(let s of [-1,1]){
 b.box(X+s*2.236,y+.694,Z+.959,.235,1.367,.246,stone,12);
 b.box(X+s*2.236,y+2.537,Z+.959,.174,2.506,.181,ebony,2)
 }
 }
 for(let j=0;j<3;j++)b.box(X,y+.927+.816*j,Z+.069,4.371,.069,.178,chestnut,2);
 emit(X,y+3.525,Z+1.571,i%3===1?[1,.537,.225]:[.346,.624,.847],16.58,5.683,-1)
 }
 f.finish();b.finish()
}
