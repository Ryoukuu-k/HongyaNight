// Upper Yuzhong, from the ridge front to the next street. Local plans are
// compact reconstructions of the silhouettes in the user's riverfront photo.
// Front, returns, plant rooms and podiums are geometry seen from either side.
const upperCityData={plots:[],panes:0,lit:0,plant:0,trees:[],courts:0};
function hillCity(){
 const seed=rng;rng=390397;
 const b=new Batch('沧白路上方 · 商厦与居住街坊'),f=new Batch('山城上街 · 窗间墙、空调与檐口',scene,492);
 const p=new Batch('沧白路上方 · 屋顶与临街台地');
 const stone=rgb(0x5b5250),steel=rgb(0x373a42),trim=rgb(0x786f63),bronze=rgb(0x493124);
 const cool=[.22,.62,.942],orange=[1,.643,.293],wine=[1.132,.024,.031];
 const lots=[
 // position, width, river edge, depth, cornice, subtype
 [-54.159,21.534,-69.7,16.94,61.13,'old'],
 [-37.691,8.594,-66.86,16.71,60.68,'corner'],
 [-24.83,14.317,-69.31,16.81,72.29,'flats'],
 [4.177,40.487,-65,18.284,56.071,'hall'],
 [23.213,15.956,-86.794,4.568,63.921,'blue'],
 [42.724,19.437,-68.624,18.338,92.632,'red'],
 [59.872,12.178,-71.318,16.281,87.672,'flats'],
 [74.682,14.532,-69.819,18.689,105.574,'tall'],
 [94.779,21.362,-68.129,17.321,75.892,'inn'],
 [118.67,23.386,-69.372,17.362,82.204,'quiet'],
 [139.012,14.739,-72.55,15.617,68.574,'corner']
 ];
 const tints={old:0x312929,corner:0x4a4245,flats:0x44383b,red:0x302529,tall:0x483b3e,quiet:0x292733,inn:0x80664f,blue:0x223243,hall:0x6d625e};
 function ledge(x,y,z,w,d,tone){
 p.box(x,y-.027,z,w,.336,d,stone,12);
 p.box(x,y+.163,z,w-.162,.151,d-.132,steel,9);
 if(tone)p.box(x,y-.093,z+d*.5,w-.37,.046,.063,scale(tone,.246),1)
 }
 function room(X,Y,Z,w,h,lit,color,id,front=1){
 b.box(X,Y,Z-front*.141,w+.083,h+.098,.171,steel,9);
 const power=lit?random(.058,.539):random(.003,.019);
 const tint=lit?color:pick([.217,.302,.538],[.431,.296,.33],[.677,.301,.183]);
 const fade=(X>52&&X<84)?1.641:.842;
 b.box(X,Y,Z,w,h,.157,scale(tint,power*fade),45,random(),id);
 upperCityData.panes++;if(lit)upperCityData.lit++
 }
 function airCon(x,y,z,r){
 f.box(x,y,z,1.134,.691,.542,rgb(0x796f67),9);
 f.put(pipe,x-.208,y,z+.269,.528,.089,.528,steel,9,euler(PI*.5,0,0));
 for(let j=0;j<5;j++)f.box(x-.209,y-.179+.092*j,z+.323,.474,.016,.042,trim,9);
 for(let s of [-1,1]){
 f.box(x+s*.387,y-.383,z,.096,.117,.769,steel,9);
 f.rod([x+s*.387,y-.779,z-.341],[x+s*.387,y-.372,z+.223],.061,steel,9)
 }
 f.rod([x+.392,y+.216,z-.219],[x+.547,y+.544,z-.446],.062,bronze,9,.07,pipe);
 upperCityData.plant++
 }
 function roofWorks(x,z,w,d,h,kind){
 const roomW=w*(kind==='quiet'?.58:.413);
 p.box(x-w*.141,h+1.422,z-d*.56,roomW,2.879,d*.341,rgb(0x36333a),12);
 p.box(x-w*.141,h+2.901,z-d*.56,roomW+.304,.183,d*.341+.357,steel,9);
 for(let side of [-1,1]){
 p.box(x+side*(w*.5-.105),h+.453,z-d*.5,.231,.88,d,stone,12);
 p.box(x,h+.453,z-d*.5+side*(d*.5-.104),w-.31,.884,.219,stone,12)
 }
 const rows=max(1,floor(w*.25));
 for(let l=0;l<rows;l++){
 const u=x+(l-rows*.5+.5)*min(3.11,(w-1)/rows),t=z-max(.893,d*.164);
 p.box(u,h+.391,t,1.83,.718,1.12,steel,9);
 for(let j=0;j<4;j++)p.box(u,h+.164+j*.146,t+.534,1.651,.061,.193,trim,9);
 f.put(pipe,u,h+.741,t,.891,.157,.891,bronze,9);
 for(let k=0;k<3;k++)f.box(u,h+.828,t,.668,.035,.118,steel,9,0,0,qy(k*PI/3));
 upperCityData.plant++
 }
 if(w>11.17&&d>11.06){
 const u=x+w*.263;
 for(let k of [-1,1]){
 let v=z-d*.581+k*1.541;
 p.put(pipe,u,h+.832,v,2.314,1.652,2.314,rgb(0x514e51),9);
 p.put(pipe,u,h+1.672,v,2.514,.136,2.514,trim,9);
 p.put(pipe,u,h+1.758,v,.814,.096,.814,steel,9);
 for(let j of [.19,.91,1.49])p.put(pipe,u,h+j,v,2.394,.049,2.394,steel,9)
 }
 }
 }
 function flats(x,w,z,h,kind){
 const tall=kind==='tall'||kind==='quiet';
 const rows=round((h-48)/(tall?3.471:3.267)),pitch=(h-48)/rows;
 const N=max(3,round(w/(kind==='old'?3.229:2.621))),bay=w/N;
 for(let i=0;i<=N;i++){
 const u=x+(i-N*.5)*bay;
 const deep=i%3===0;
 b.box(u,24+h*.5,z+.203,deep?.382:.203,h-48,.479,deep?stone:steel,12);
 if(deep)b.box(u+.093,24+h*.5,z+.426,.048,h-48,.137,bronze,9)
 }
 for(let j=0;j<rows;j++){
 let y=48+j*pitch;
 const deep=j===0||j%5===1;
 b.box(x,y+.18,z+.197,w+.29,deep?.554:.376,deep?.943:.783,deep?stone:steel,12);
 for(let k=0;k<N;k++){
 let X=x+bay*(k+.5-N*.5),H=pitch*.601;
 const hasPorch=(k%4===0||k===N-1)&&!tall&&kind!=='corner';
 const lit=random()>(kind==='quiet'?.966:tall?.919:.803);
 const c=kind==='old'&&k>1&&k<N-1&&j<3?wine:pick(cool,orange,orange,[.458,.593,.646]);
 room(X,y+pitch*.509,z+.121,bay-.42,H,lit,c,j*N+k);
 f.box(X+bay*.11,y+pitch*.51,z+.215,.086,H+.082,.124,steel,9);
 f.box(X,y+pitch*.782,z+.186,bay-.356,.117,.217,bronze,9);
 if(k===1&&j%4!==1&&kind!=='quiet')airCon(X,y+.578,z+.484,j);
 if(hasPorch){
 f.box(X,y+.277,z+.576,bay-.148,.212,1.411,stone,12);
 f.box(X,y+.592,z+1.21,bay-.148,.497,.123,steel,9);
 for(let t=-2;t<=2;t++)f.box(X+.418*t,y+.954,z+1.236,.034,.665,.047,bronze,9);
 f.box(X,y+1.31,z+1.239,bay-.071,.094,.129,trim,9);
 for(let s of [-1,1]){
 f.box(X+s*(bay*.5-.119),y+.862,z+1.189,.087,1.116,.1,steel,9);
 f.box(X+s*(bay*.5-.119),y+.884,z+.804,.064,.991,.912,steel,9)
 }
 }
 if(lit&&j%3===1&&k%2===0)b.box(X,y+pitch*.807,z+.331,bay*.587,.064,.081,scale(c,.173),1);
 if(kind==='old'&&k>1&&k<N-1&&j<3){
 f.box(X,y+pitch*.51,z+.238,bay-.491,H*.831,.063,scale(wine,.037+.039*pow(cos(.76*j+X),2)),15,j+k*.46)
 }
 }
 }
 }
 function hotel(x,w,z,h){
 const col=rgb(0xb89a78),warm=[1.329,.948,.478],N=6,W=w-3.018,dx=W/N;
 for(let s of [-1,1]){
 b.box(x+s*(w*.5-.748),48+(h-48)*.5,z+.476,1.816,h-47.85,1.313,col,46,.421,1);
 b.box(x+s*(w*.5-1.132),48+(h-48)*.5,z+1.12,.417,h-47.77,.394,trim,46,.659,1);
 }
 for(let i=0;i<=N;i++){
 const u=x-W*.5+dx*i;
 b.box(u,(h+48)*.5,z+.583,.813,h-48,1.463,col,46,.82,1);
 b.box(u,(h+48)*.5,z+1.261,.511,h-48,.236,rgb(0x987c66),46,.77,1);
 emit(u,48.67,z+1.91,warm,49.811,12.531,1)
 }
 for(let j=0;j<8;j++){
 let pitch=(h-49.411)/8,y=48.34+j*pitch;
 for(let i=0;i<N;i++){
 const u=x-W*.5+dx*(i+.5),active=(i===2&&j%3===1||i===4&&j===5);
 room(u,y+1.618,z+.148,dx-.472,2.413,active,orange,i+j*6);
 f.box(u,y+1.615,z+.227,.102,2.231,.133,bronze,9);
 f.box(u,y+.416,z+.487,dx-.146,.337,.927,rgb(0x71503b),12);
 b.box(u,y+.548,z+.981,dx-.502,.107,.169,scale(warm,.93+.208*cos(i+j*.74)),1);
 f.box(u,y+.622,z+.316,dx-.672,.08,.448,brass,9);
 const alive=(j+i)%3!==1;
 emit(u,y+.628,z+1.174,warm,alive?29.121:14.861,4.831,1);
 // Illuminated interior reveals taper toward the dark window centre.
 f.box(u,y+2.745,z+.45,dx-.531,.231,.782,col,46,.758,1);
 for(let side of [-1,1]){
 f.box(u+side*(dx*.5-.415),y+2.219,z+.461,.271,1.332,.661,col,46,.929,1)
 }
 for(let sign of [-1,1]){
 f.box(u+sign*(dx*.5-.371),y+1.716,z+.389,.146,2.159,.491,stone,46,alive?.282:.136,1);
 f.box(u+sign*(dx*.5-.421),y+2.912,z+.831,.219,.166,.766,rgb(0x9c8058),9)
 }
 }
 }
 for(let j=0;j<3;j++){
 const y=h-1.476+j*.648;
 b.box(x,y,z-8.291,w+.371+j*.573,.722,19.183+j*.668,col,46,.96+.217*cos(j*2.31),1);
 b.box(x,y-.181,z+1.319+j*.361,w+.499+j*.558,.103,.229,scale(warm,(j===0?.941:.164)),1)
 }
 const x0=x+.22;
 b.box(x0,h+.659,z-.421,w*.707,1.981,.663,steel,9);
 for(let i=-5;i<=5;i++){
 const u=x0+i*.984,H=1.222-.138*abs(i);
 b.box(u,h+.739,z-.068,.672,H,.136,rgb(0x60544a),9);
 b.box(u,h+.89,z+.019,.487,H*.521,.084,scale(cool,.956+.323*cos(i*1.716)),1)
 }
 }


 function gallery(x,w,z,h,red){
 const rows=red?14:5,n=red?15:14;
 const pitch=(h-48)/rows;
 function at(k,y,d=0){
 const s=k/n-.5,t=2*s;
 if(!red){
 // Five progressively rotated bays meet the flanking stairwell on a
 // quarter-cylinder. The last return drops behind the next party wall.
 const radius=2.092;
 if(k<=5){
 const theta=PI*.5*k/5;
 return [x-w*.5+radius*(1-cos(theta)),y,z+.127+radius*sin(theta)+d]
 }
 const u=(k-5)/(n-5);
 return [x-w*.5+radius+(w-radius)*u,y,z+.127+radius*(1-.366*u-.634*pow(u,6))+d]
 }
 return [x+s*w,y,z+.127+1.97*max(0,1-t*t)+d]
 }
 for(let i=0;i<n;i++){
 const a=at(i,48),c=at(i+1,48),L=hypot(c[0]-a[0],c[2]-a[2]),angle=qy(-atan2(c[2]-a[2],c[0]-a[0]));
 const l=(y,s=0)=>at(i,y,s),r=(y,s=0)=>at(i+1,y,s);
 b.rod(l(47.94),l(h+.034),i%5?.075:.167,steel,9);
 for(let j=0;j<rows;j++){
 const y=48+j*pitch;
 const glint=sin(i*7.81+j*1.481);
 const splatter=.433+.46*cos(1.561*i+j*.287);
 const intensity=red?.019+1.061*exp(-sqJS((i-3.583+1.317*sin(j*2.116+.79))/3.93)-sqJS((y-57.123)/10.86))*(.346+.524*splatter):.051+.216*pow(cos(j*1.68+.31*i),2);
 let c=red?mixLight([.007,.012,.021],[1.37,.003,.011],intensity*(.41+1.187*pow(cos(i*.807+j*1.261),2))):scale(cool,intensity);
 if(red){
 const blank=(i*17+23*j+floor(7*cos(j)))%13;
 if(blank===3||blank===7||blank===0)c=scale([.143,.237,.377],.018+.027*abs(glint));
 // Gaps change both by bay and by occupied storey.
 const drape=.735+.223*sin(j*1.617+.19*i)+.134*cos(j*4.102-.27*i);
 c[0]*=drape;
 if(j===1||j===4||j===6)c[0]*=.647;
 if(i===1&&j===3||i===6&&j===5)c[0]*=2.36;
 if(i>n*.61&&j%4!==3)c=scale(j%2?cool:[.656,.546,.343],.119+.086*glint);
 if(i>6&&j<4&&blank===4)c=scale([.096,.662,1.184],.77);
 }else if(j>=2)c=scale([.076,.51,1.233],.252+.156*pow(sin(i*1.09+j),2));
 const centre=mid(l(y+pitch*.506),r(y+pitch*.506));
 b.box(...centre,L-.042,pitch-.31,.172,c,red?49:45,random(),i+j*n,angle);
 if(red&&j<10){
 // Champagne-toned sunshades span actual panel joints. Their broad
 // horizontal faces reflect neighbouring lights through the curved glazing.
 const b0=l(y+.362,.166),b1=r(y+.362,.166);
 const upper=j>1&&j<8,active=i>0&&i<13;
 const gain=(active?.96:.348)*(upper?1:.56)*(.85+.135*cos(i*.677+j*.741));
 b.rod(b0,b1,.244,rgb(0x846a51),50,.291,cube,gain,j);
 f.rod(l(y+.548,.079),r(y+.548,.079),.071,bronze,9,.271);
 if(i%3===1)f.box(centre[0],y+.542,centre[2]+.114,.083,.672,.217,bronze,9);
 if(j%3===0&&i>3&&i<13){
 f.rod(l(y+pitch-.246,.121),r(y+pitch-.246,.121),.073,scale(orange,.091),1)
 }
 }
 f.box(centre[0],y+pitch*.696,centre[2]+.062,L,.055,.146,steel,9,0,0,angle);
 const sill=(red?j%3===0:j%2===0)?.188:.104;
 b.rod(l(y+.223),r(y+.223),sill,steel,9,.386);
 const u=l(y+.219),v=r(y+.219);
 const U=[u[0],u[1],z-.061],V=[v[0],v[1],z-.061];
 b.ribbon(U,u,v,V,steel,9);
 b.ribbon(offset(U,0,-.107,0),offset(V,0,-.107,0),offset(v,0,-.107,0),offset(u,0,-.107,0),steel,9);
 for(let s of [u,v])if(abs(s[0]-x)>w*.49)b.rod(s,[s[0],s[1],z-.16],.203,steel,9);
 if(!red&&j>1&&(i===0||i===n-1)){
 const s=i===0?-1:1;
 // Wrap the corner light around the stairwell reveal.
 let X=x+s*(w*.5+.127);
 const dark=rgb(0x25313f);
 for(let k=0;k<3;k++){
 const Z=z-.534-k*1.149;
 b.box(X,y+pitch*.48,Z,.273,pitch-.343,1.023,scale([.094,.439,.88],.143+.056*cos(k*1.83+j)),45,j*.517,17+k);
 f.box(X+s*.141,y+.351,Z,.094,.071,1.112,scale([.057,.319,.87],.418-.084*k),1);
 f.box(X,y+pitch*.483,Z-.52,.364,pitch-.068,.091,dark,9);
 upperCityData.panes++
 }
 b.box(X,y+.143,z-1.611,.438,.246,3.95,dark,9);
 }
 if(!red&&j>=2&&i>=0&&i<n-1){
 const light=scale(j===3?[.087,.258,.944]:[.019,.514,.91],.859+.314*cos(.21*i));
 b.rod(l(y+.289,.205),r(y+.289,.205),j===2?.109:.148,light,1);
 if(i%3===1){
 b.rod(l(y+.182,.091),l(y+pitch-.087,.091),.186,steel,9);
 b.rod(l(y+.511,.181),l(y+pitch-.138,.181),.073,scale(light,.474),1)
 }
 if(i%3===1)emit(centre[0],y+.191,centre[2]+.44,light,12.571,5.321,1)
 }
 if(red&&j<7){
 const tone=i<7?[.983,.038,.021]:[.18,.451,.863];
 if((j+i)%4===0&&j>2)f.box(centre[0],y+pitch*.783,centre[2]+.117,L*.81,.089,.132,scale(tone,.187),1,0,0,angle);
 if(j<2&&i>1&&i<n-2){
 const deco=scale(i%5===0?[.794,.457,.17]:[.062,.633,1.148],.441+.213*cos(i*.747));
 const u=mid(l(y+.472,.268),r(y+.472,.268));
 f.box(...u,L*.976,.648,.383,steel,9,0,0,angle);
 f.box(u[0],u[1],u[2]+.21,L*.843,.491,.137,deco,41,i+4,2.081,angle)
 }
 }
 if(j===rows-1||red&&j===5){
 b.rod(l(y+pitch-.13),r(y+pitch-.13),.376,steel,9,.762);
 if(!red||i%5!==4&&j===5)b.rod(l(y+pitch-.269,.399),r(y+pitch-.269,.399),.047,scale(red?[.71,.46,.216]:cool,.21),1)
 }
 upperCityData.panes++;if(intensity>.153)upperCityData.lit++
 }
 }
 function mixLight(a,c,t){return a.map((v,i)=>mix(v,c[i],t))}
 }
 function shopFoundation(x,w,z,kind){
 const left=x-w*.5+.437,n=max(2,floor(w/4.47)),bay=(w-.874)/n;
 const h=ground(x,-z-.1)+.551;
 // Two stepped aprons anchor the occupied podium to the cliff pavement.
 let floorY=39.233;
 const base=37.103;
 for(let i=0;i<n;i++){
 const u=left+bay*(i+.5),hue=pick(cool,orange,[.123,.586,1.362],[.831,.084,.068]);
 let light=kind==='quiet'?.197:kind==='red'?1.243:random(.421,1.28);
 const rear=z+.273+.084*cos(i*1.941+x);
 b.box(u,(base+floorY)*.5,z+.824,bay,floorY-base,2.541,stone,12);
 b.box(u,43.514,z-.05,bay-.036,8.67,.482,steel,9);
 for(let k=0;k<2;k++){
 let y=floorY+k*4.37;
 b.box(u,y+1.967,rear,bay-.472,2.817,.273,scale(hue,light*(k?.44:1.314)),23,[10,13,11,9][(i+2*k)%4],light*(k?.41:1.067));
 b.box(u,y+3.593,rear+.217,bay-.15,.613,.774,bronze,9);
 b.box(u,y+4.086,rear+.317,bay-.013,.229,1.027,rgb(0x666067),12);
 b.box(u-bay*.5+.114,y+2.131,z+.476,.273,4.272,.974,stone,12);
 if(!k&&i%3!==1){
 lampCabinet(f,u,y+3.527,rear+.681,bay*.708,.411,hue,light*1.237,i+38);
 emit(u,y+3.07,rear+.927,hue,light*34.13,4.111,-1)
 }
 for(let s of [-1,1])f.box(u+s*bay*.183,y+1.902,rear+.14,.112,2.89,.183,steel,9)
 }
 upperCityData.courts++;
 }
 }
 for(const [x,w,z,d,h,kind] of lots){
 let terrain=[];
 for(let a of [-.486,0,.486])for(let t of [.037,.48,.981])terrain.push(shoreHeight(x+a*w,z-d*t,true));
 const low=min(...terrain)-3.32;
 const base=48;
 const saved=rng;rng=390193+round(x*371);
 b.box(x,(low+base)*.5,z-d*.5,w+.378,base-low,d+.206,rgb(0x393134),12);
 b.box(x,base+(h-base)*.5,z-d*.5,w,h-base,d,rgb(tints[kind]),4,kind==='quiet'?.111:.376,random());
 ledge(x,h+.134,z-d*.5,w+.431,d+.641,null);
 if(kind==='hall'){
 let tints=[];for(let i=0;i<13;i++)tints.push(scale(pick([.33,.313,.343],[.52,.396,.273],[.149,.213,.176]),.66+.21*cos(i)));
 cangbaiOffices(b,x,z,w,tints)
 }else if(kind==='inn')hotel(x,w,z,h);
 else if(kind==='red'||kind==='blue')gallery(x,w,z,h,kind==='red');
 else flats(x,w,z,h,kind);
 if(x< -32.66||x>49)shopFoundation(x,w,z,kind);
 if(kind==='old'||kind==='corner'||(kind==='flats'&&x<0)){
 for(let j=0;j<(kind==='old'?2:3);j++){
 const t=x+(j===0?-.163:.181)*w,y=kind==='flats'?48.9+j*2.38:h-.712-j*2.54;
 const width=j===0?w*.672:w*.354;
 const front=z+1.714;
 const tint=j===1?(kind==='flats'?[1.316,.045,.042]:orange):cool;
 for(let sign of [-1,1])f.box(t+sign*.39*width,y,front-.91,.093,.128,1.931,steel,9);
 lampCabinet(f,t,y,front,width,.417+.371*cos(j*.48),tint,j===0?1.038:.741,j+13);
 emit(t,y-.369,front+.242,tint,13.827,4.446,-1)
 }
 }
 if(kind==='corner'||kind==='flats'){
 const X=x+w*.386;
 b.box(X,54.776,z+1.171,.34,12.412,.669,stone,46,.218,1);
 for(let j=0;j<5;j++){
 const y=49.092+2.863*j;
 b.box(X,y,z+.338,.39,.502,1.684,steel,9);
 f.box(X,y,z+1.517,.288,.584,.131,scale(j%2?orange:cool,.357),1)
 }
 }
 else if(kind==='red'){
 const X=x+4.39,W=w-9.65;
 shopFoundation(X,W,z,kind)
 }
 // The return facing the street on the hill has visible core windows,
 // parapets and working/service entrances, not bare black boxes.
 let levels=floor((h-48)/3.72);
 for(let i=0;i<levels;i++){
 const yy=49.819+i*3.722;
 b.box(x,yy-1.46,z-d-.121,w,.222,.453,steel,9);
 for(let j=0;j<3;j++)room(x+w*.263+(j-1)*.991,yy,z-d-.13,.828,2.24,random()>.671,cool,37+i*4+j,-1);
 for(let s of [-1,1]){
 const X=x+s*(w*.5+.092);
 if(i%4===1)f.box(X,yy-.765,z-d*.382,.461,.468,d*.437,trim,9);
 f.box(X,yy,z-d*.726,.322,2.243,.207,steel,9)
 }
 }
 roofWorks(x,z,w,d,h+.243,kind);
 upperCityData.plots.push({x,z,w,d,h,kind,low,minGround:min(...terrain),maxGround:max(...terrain)});
 rng=saved
 }
 hillMezzanine(b,f,p);
 b.finish();f.finish();p.finish();rng=seed
}

// The small restaurant terrace above the lane sits on the service shop roof.
// Keep its parapet well below the crown of the curved office tower.
function hillMezzanine(b,f,p){
 const iron=rgb(0x353841),ash=rgb(0x605956),timber=rgb(0x502e21),blue=[.123,.648,1.42];
 let y=44.013,z=-65.106;
 b.box(30.741,y-.129,z-.142,21.022,.312,4.137,ash,12);
 for(let i=0;i<5;i++){
 const x=22.39+i*4.156,D=.3*sin(i*2.47);
 let Z=z+.43+D;
 const tint=i===1?[1.5,.083,.059]:i===4?[.792,.49,.298]:blue;
 b.box(x,y+1.466,Z-1.087,4.182,2.923,2.115,iron,9);
 b.box(x,y+1.442,Z,3.984,2.375,.134,scale(tint,i%2?.481:.92),23,[9,11,8,10,13][i],i===2?.97:.638);
 b.box(x,y+.268,Z+.073,4.127,.504,.251,ash,12);
 for(let j=-2;j<=2;j++){
 f.box(x+j*.963,y+1.475,Z+.104,.091,2.79,.167,timber,2);
 if(j!==0&&j!==2)f.box(x+j*.964,y+.896,Z+.243,.812,.108,.277,brass,14)
 }
 b.box(x,y+2.732,Z+.503,4.166,.198,1.739,iron,9);
 b.box(x,y+2.451,Z+1.127,4.108,.612,.317,iron,9);
 lampCabinet(f,x,y+2.466,Z+1.376,3.74-.662*(i%2),.431,tint,i===1?1.174:1.561,i+44);
 emit(x,y+2.281,Z+1.133,tint,14.83,3.641,-1);
 for(let s of [-1,1])b.box(x+s*1.904,y+1.419,Z+1.058,.137,2.851,.169,ash,12)
 }
 b.box(30.76,y+2.958,z-.096,21.24,.284,3.737,ash,12);
 b.box(30.76,y+3.082,z+1.657,21.44,.113,.295,steelTrim(),9);
 for(let i=0;i<=20;i++){
 const X=20.63+i*1.023;
 f.box(X,y+.496,z+1.896,.051,1.1,.059,iron,9)
 }
 b.box(30.84,y+.999,z+1.882,20.617,.073,.121,iron,9);
 b.box(30.84,y+.229,z+1.882,20.617,.051,.101,iron,9);
 function steelTrim(){return rgb(0x433f45)}
 for(let [u,v,W] of [[-8.54,-66.37,5.624],[6.15,-66.31,6.611],[18.266,-66.343,2.714]]){
 const top=56.434;
 p.box(u,top+.167,v,W,.444,.837,ash,12);
 p.box(u,top+.403,v,W-.096,.048,.687,rgb(0x251e19),12);
 for(let i=-3;i<=3;i++){
 const X=u+i*(W-.56)/7.08;
 p.put(pipe,X,top+.734,v,.061,.663,.059,timber,9);
 for(let j=0;j<3;j++)p.put(sprayGeometry,X,top+1.041,v,1.641,1.342+.28*sin(X),1.49,rgb(0x36452e),5,euler(-.724,j*2.231,X*.11),j)
 }
 }
}
