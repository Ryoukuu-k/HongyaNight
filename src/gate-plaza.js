// The shop activity wraps the arch, keeping a clear route between road
// and stair. The lantern canopy is in the vault, well behind the opening.
const forecourtData={clusters:[],people:[],sources:[],entrance:-22.7};
function courtyardLife(){
 const state=rng;rng=442317;
 const b=new Batch('门洞 · 穿街铜灯与石沿'),f=new Batch('石阶入口 · 候客人群');
 const cold=[.145,.596,1.177],porcelain=[.579,.864,1.21],tungsten=[1.33,.644,.181],mercury=[.313,.548,1.37];
 const bronze=rgb(0x785537),reed=rgb(0x986645),wood=rgb(0x6d3521),metal=rgb(0x303740);
 const bx=forecourtData.entrance,y=13.143,z=-2.078;
 b.box(bx,y,z,5.925,.839,1.121,wood,2);
 b.box(bx,y+.483,z,6.061,.147,1.377,bronze,9);
 b.box(bx,y-.394,z,5.793,.131,1.243,metal,9);
 for(let s of [-1,1]){
 const x=bx+2.127*s;
 b.put(pipe,x,y+1.411,z,.062,2.42,.066,bronze,9);
 b.box(x,y+.59,z,.377,.225,.583,bronze,9);
 b.rod([x+s*.46,y-.72,z-.483],[x+s*.39,y+.014,z+.363],.122,wood,2)
 }
 // The backing and the light cover are physically separated. No shop names.
 lampCabinet(b,bx,y+.031,z+.634,4.027,.392,[1.102,.587,.192],.749,116);
 for(let j=-7;j<=7;j++){
 const x=bx+j*.361;
 b.box(x,y-.449,z+.031,.127,.111,1.317,reed,9);
 if(j%2===0)b.put(pipe,x,y-.518,z+.31,.115,.117,.115,scale(porcelain,.364),1)
 }
 for(let j=-1;j<=1;j++)emit(bx+j*1.817,y-.642,z+.091,porcelain,22.758,5.46,-1);
 for(let s of [-1,1]){
 const x=bx+s*2.736;
 b.box(x,10.176,-1.339,.223,3.997,.973,wood,2);
 for(let i=0;i<6;i++){
 const H=8.344+i*.496;
 b.box(x-s*.117,H+.253,-1.326,.132,.388,.751,scale(i%3?cold:tungsten,.392),41,5+i,1.392);
 b.box(x-s*.164,H+.441,-1.326,.143,.064,.883,bronze,9)
 }
 emit(x-s*.473,10.741,-.617,s>0?tungsten:cold,15.477,4.796,-1);
 // Two inset sconces in the jamb, with a short perpendicular hood.
 const P=bx+s*4.487;
 b.box(P,10.416,-.322,.496,2.983,.428,metal,9);
 b.box(P,10.418,-.048,.327,2.549,.173,scale(tungsten,.419),1);
 for(let j=0;j<6;j++)b.box(P,9.224+.473*j,.037,.412,.047,.084,bronze,9);
 b.box(P,11.809,-.066,.744,.176,.83,wood,2);
 emit(P,10.931,.485,s===1?mercury:cold,16.69,4.498,-1);
 b.rod([P,9.666,-.074],[P,10.563,.603],.107,bronze,9);
 b.box(P,10.554,.304,.82,.072,.801,metal,9);
 b.box(P,10.514,.559,.746,.041,.192,scale(cold,.631),1)
 }
 // Pairs and groups waiting outside different shop entrances. Keep the
 // moving kerbside stream, the other two walk routes and the gateway clear.
 const specs=[
 [-52.51,2.373,1.611,-2.927],[-43.075,1.744,1.953,1.092],[-36.03,2.654,1.446,-1.982],
 [-30.426,2.368,2.188,2.111],[-26.473,2.546,1.367,-1.479],[-18.889,2.177,1.806,-2.45],
 [-14.33,2.147,1.142,2.092],[-9.585,2.419,1.737,2.365],[-3.211,2.276,1.413,-2.377],
 [2.666,2.326,1.623,-1.102],[6.773,2.423,1.469,1.776],[12.18,2.581,1.322,-1.31],
 [21.82,2.067,1.917,-2.285],[26.141,2.047,1.544,1.996],[36.721,2.421,1.493,-.727]
 ];
 for(let [ind,[X,Z,S,orient]] of specs.entries()){
 const count=forecourtData.people.length;
 for(let j=0;j<27;j++){
 const x=X+S*random(-1,1),z=Z+random(-1.277,1.214);
 if(z<1.1||z>3.704||abs(x+22.7)<1.412||abs(x-14.5)<1.77||abs(x-31.65)<1.77)continue;
 if(pedestrians.some(([u,v,t])=>abs(v-8.2)<1.56&&hypot(u-x,t-z)<.708))continue;
 const N=pedestrians.length;
 crowd(f,x,8.2,z,random(.853,1.041),orient+(j%4?0:PI)+random(-1.018,.947));
 if(N<pedestrians.length)forecourtData.people.push([x,8.2,z]);
 if(forecourtData.people.length-count>=((ind%4)+4))break
 }
 if(forecourtData.people.length>count)forecourtData.clusters.push({x:X,z:Z,n:forecourtData.people.length-count});
 if(ind%3!==1){
 const x=X+.069,z=.313,t=ind%4===0?tungsten:porcelain;
 // Recessed kerb uplight with a short glare shield.
 b.put(pipe,x,8.212,z,.211,.076,.211,metal,9);
 b.put(pipe,x,8.251,z,.156,.027,.156,scale(t,.443),1);
 emit(x,8.431,z,t,7.29,3.73,1);forecourtData.sources.push([x,z])
 }
 }
 b.finish();f.finish();rng=state
}

// Recessed trading gallery above the street arch. The public balcony is
// still carried by the old gate; all new shoes are seated on that same slab.
const balconyRecord={people:[],brace:[],planters:[],screen:[]};
function gatewayBalcony(b,f){
 const seed=rng;rng=454127;
 const x=-22.7,y=17.08;
 const dark=rgb(0x412417),wood=rgb(0x6f3923),bronze=rgb(0x755139),amberWash=[1.24,.524,.134];
 // The wide timber spandrel follows the face of the arch and supports
 // a carved strip interrupted at the two end piers.
 b.box(x,y-.18,-.041,11.776,.387,.366,dark,2);
 b.box(x,y-.061,.121,11.833,.106,.157,bronze,14);
 for(let j=-9;j<=9;j++){
 const X=x+.607*j;
 b.box(X,y-.269,.151,.247,.144,.212,wood,2);
 f.put(pipe,X,y-.255,.269,.076,.084,.076,bronze,14,euler(PI*.5,0,0));
 if(j%2===0){
 f.box(X,y+.04,-.097,.13,.178,.438,dark,2);
 f.box(X,y+.253,-.098,.074,.482,.168,wood,2);
 f.box(X,y+.268,.006,.047,.329,.058,scale(amberWash,.177+.056*cos(j)),1)
 }
 }
 for(let s of [-1,1]){
 const X=x+s*4.39,front=-1.623;
 // One dark railing return over each end of the recessed wood walk.
 b.box(x+s*5.533,y+.963,-2.053,.111,.128,3.722,wood,2);
 b.box(x+s*5.533,y+.285,-2.053,.079,.084,3.721,bronze,14);
 for(let j=0;j<10;j++)f.box(x+s*5.533,y+.497,-.366-j*.372,.065,1.107,.072,dark,2);
 for(let j=0;j<3;j++){
 const u=X+s*(j-1)*.714;
 const v=front+.187*sin(4*j+s);
 const start=pedestrians.length;
 crowd(f,u,y,v,random(.862,1.027),s*random(-.327,.626));
 if(start< pedestrianCountAtGate())balconyRecord.people.push([u,y,v])
 }
 // Recessed beams support small lights directed back onto waiting visitors.
 for(let k=0;k<3;k++){
 const u=x+s*(1.397+1.607*k);
 b.box(u,y+.36,-.191,.138,.124,.211,bronze,9);
 b.box(u,y+.383,-.299,.093,.069,.058,scale(amberWash,.238),1);
 emit(u,y+.393,-.487,k===1?[.296,.601,.806]:[.87,.418,.147],6.23,3.283,1)
 }
 // An internal row of shutters brings the wood fascia towards the stair
 // rather than extending the roof itself out across the opening.
 for(let j=0;j<5;j++){
 const u=x+s*4.28+(j-2)*.388;
 f.box(u,21.336,-3.873,.283,.316,.208,bronze,14);
 f.box(u,21.327,-3.762,.189,.187,.069,wood,2,0,0,euler(0,0,.785));
 if(j===0||j===4)b.box(u,21.261,-3.731,.043,.271,.063,scale(amberWash,.253),1)
 }
 const near=[X,19.141,-3.261];
 emit(...near,[.603,.718,1.],7.61,4.382,-1);
 }
 function pedestrianCountAtGate(){return pedestrians.length}
 rng=seed
}

// Subtropical canopies mask sections of the office podium. The planters
// occupy the outer side of the upper pavement, away from the stair return.
function plantedFrontage(){
 const seed=rng;rng=454413;
 const b=new Batch('上街白楼 · 黄葛与青石树池');
 const y=42.45,stone=rgb(0x6f6156),dark=rgb(0x292623);
 for(let [i,[x,z,h,w]] of [[-12.16,-59.647,4.133,1.242],[-1.071,-59.596,8.837,1.733],[8.181,-59.695,5.994,1.373]].entries()){
 // Cantilever the planting bed from the stone spandrel outside the
 // existing rail. The full-width back lane continues behind each tree.
 const seat=(z-60.35+.676)*.5,depth=z+60.35+.676;
 b.box(x,y-.156,seat,w+.314,.312,depth,stone,12);
 for(let s of [-1,1]){
 const X=x+s*w*.397;
 b.box(X,y-.368,seat-.161,.197,.154,depth+.551,dark,9);
 b.rod([X,y-1.363,-60.407],[X,y-.403,z+.411],.166,dark,9,.219);
 b.box(X,y-1.29,-60.174,.277,.397,.414,stone,12)
 }
 b.box(x,y+.234,z,w,.533,1.014,stone,12);
 b.box(x,y+.493,z,w+.091,.131,1.133,rgb(0x825d49),9);
 b.box(x,y+.563,z,w-.179,.094,.943,dark,12);
 let crown=new Batch('高街树冠 '+i,b.g);
 crown.g.position.set(x,y+.572,z);
 crown.g.scale.set(1.12,1,.588);
 const treeBase=tree(crown,0,.059,0,h,true);
 const Q=treeBase.crown;
 for(let k=0;k<5;k++){
 const dx=(k-2)*.186;
 b.rod([x+dx,y+.626,z+.224*cos(k)],[x+Q[0]*.12,y+1.293,z],.084,dark,2,.078,pipe);
 b.put(sprayGeometry,x+dx,y+.892,z,.636,.881,.743,rgb(0x465736),5,euler(-.331,k*.948,.231),k%4)
 }
 crown.finish();
 emit(x-.17,y+1.086,z+.432,[.896,.633,.211],i===1?35.126:13.718,5.478,1);
 balconyRecord.planters.push([x,y,z,w])
 }
 b.finish();rng=seed
}
