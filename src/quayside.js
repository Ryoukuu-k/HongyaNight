// 3d. Arcades under the riverside viaduct. Structure and retail frontage have independent grids.
// World x runs along the river. Z points towards the water. Both decks are continuous.
const quayInventory=[];
function riversideMarket(b,people){
 const saved=rng;rng=427415;
 const trim=new Batch('滨江廊街窗套与金属细部'),deck=new Batch('沿江双层廊街与廊柱');
 const pale=rgb(0x76818a),paint=rgb(0x46484c),steel=rgb(0x303643),dark=rgb(0x1c242c);
 const ceramic=rgb(0x618391),bronzed=rgb(0x925633);
 const profiles=[
 [-104.2,-98.8,-95.3,-86.9,-80.6,-73.4,-68.9,-62.52,-56.72,-52.1,-46.86,-42.11,-37.6,-31.26,-27.17,-20.84,-17.4,-11.12,-6.32,2.54,6.77,11.44,19.08,24.51,29.89,33.46,41.06,49.37,53.33,60.43,64.15,72.8,80.75,85.85,88.97,96.27,104.2],
 [-104.2,-97.81,-90.49,-80.62,-76.79,-70.67,-60.2,-56.6,-48.05,-40.67,-31.25,-26.99,-20.29,-15.49,-5.45,1.17,8.79,13.87,19.59,24.47,28.97,38.55,46.54,53.77,57.66,61.01,70.58,74.92,83.77,94.13,98.88,104.2]
 ];
 for(let row=0;row<2;row++){
 const Y=2.74-4.53*row,Z=row?28.75:25.77;
 // A continuous slab gives the walkway an unbroken bearing surface.
 deck.box(0,Y-.17,Z-1.53,208.4,.34,7.26,rgb(0x585254),12);
 deck.box(0,Y+3.977,Z-.69,208.4,.439,5.45,rgb(0x373443),12);
 for(let i=-20;i<20;i++){
 let x=(i+.5)*5.21,edge=x-2.57;
 deck.box(edge,row?-3.18:-.72,Z+1.62,.478,row?11.71:16.52,.56,rgb(0x544f52),12);
 deck.box(edge,Y+3.48,Z+1.41,.763,.586,1.106,stone,12);
 deck.box(edge,Y+.476,Z+1.58,.543,.953,.657,paint,12);
 if(!row&&i>=-2&&i<15){ /* The stepped outer edge replaces the inner rail here. */ }
 else if(row&&waterEntries.some(e=>abs(e[0]-x)<.05))balconyGap(deck,trim,x-2.605,x+2.605,Y,Z+1.78,.968);
 else{
 for(let h of [.312,.968])deck.box(x,Y+h,Z+1.78,5.21,.073,.094,steel,9);
 for(let k=0;k<9;k++)deck.box(x-2.35+k*.587,Y+.497,Z+1.78,.034,1.037,.051,brass,9);
 }
 deck.box(x,Y-.185,Z+2.087,5.197,.081,.142,paint,9);
 if(((i+2*row+40)%5!==3)&&x>-66){
 let cool=x>7&&i%3!==0;
 deck.box(x,Y-.17,Z+2.171,5.046,.056,.05,scale(cool?frost:pearl,(.025+.041*pow(cos(x*.102),2))*(row?.69:.98)),1)
 }
 }
 const cuts=profiles[row];
 for(let j=1;j<cuts.length;j++){
 const lo=cuts[j-1],hi=cuts[j],X=(lo+hi)*.5,w=hi-lo-.085;
 const phase=.36*j+1.03*row;
 const rear=Z-(row?.62:.346)-.257*sin(j*1.746+row*.86);
 const center=1-smooth(9,128,abs(X-19));
 const nature=(j*5+row*2)%7;
 const cool=(X> -19&&X<70)?nature!==1&&nature!==4:nature===2||nature===5;
 const light=cool?pick([.312,.615,.862],[.29,.567,.782],[.461,.684,.747]):pick([.939,.388,.082],[.89,.53,.232],[.894,.243,.057]);
 const blank=(row?[2,6,8,12,21,27,31]:[1,5,8,14,23,29,35]).includes(j);
 const level=(row?.418:.887)*(.357+.851*center)*(.73+.548*cos(2.13*j+row))*(1.+.52*exp(-sqJS((X-6)/25)));
 // Granite piers take the lintels and screen retail edges from the road supports.
 const height=3.232+.357*cos(j*1.59+row*2.21);
 deck.box(lo+.041,Y+1.856,Z-.385,.244,3.781,1.429,paint,12);
 if(blank){
 deck.box(X,Y+1.86,rear-.157,w-.138,3.735,.452,dark,12);
 const width=min(w-.38,3.941);
 deck.box(X,Y+1.519,rear+.106,width+.16,3.047,.21,steel,9);
 for(let k=0;k<14;k++)trim.box(X,Y+.182+.199*k,rear+.215,width,.048,.077,paint,9);
 deck.box(X,Y+3.281,rear+.524,width+.47,.274,1.466,steel,9);
 deck.box(X,Y+3.147,rear+.866,width*.51,.061,.079,scale(frost,.089),1);
 emit(X,Y+3.043,rear+1.197,[.243,.456,.745],6.73,4.11,-1);
 continue
 }
 // Preserve a physical 150 mm reveal on each pane. A recessed door breaks up the run of glass.
 let left=lo+.227,right=hi-.116,span=right-left,midX=(left+right)*.5;
 const side=cos(j*1.83+row)>0?1:-1,doorWidth=min(1.74,span*.37);
 const doorway=midX+side*(span-doorWidth)*.5,fieldX=midX-side*doorWidth*.5,fieldWidth=span-doorWidth;
 let depth=rear-.146;
 const lampPool=exp(-sqJS((X-14.6)/30.2)),apronY=Y+.055;
 const color=cool?[.152,.393,.641]:[.693,.227,.047];
 // The glazed stone in front of each door catches its own window and overhead lamps.
 deck.box(midX,Y+.024,Z+.295,span,.062,2.929,scale(color,.159),12,42,level*(.76+lampPool*.84));
 const edgePower=level*(.087+.274*lampPool);
 if(!row&&X> -24&&X<66){
 let coolWash=cool?[.317,.686,.901]:[.638,.379,.221];
 let power=.49+.18*cos(.437*X)+.237*lampPool;
 deck.box(doorway,Y+.084,rear+.156,doorWidth*.989,.154,.493,rgb(0x747679),9);
 deck.box(doorway,Y+.101,rear+.413,doorWidth*.935,.044,.046,scale(coolWash,power),1);
 for(let i=ceil(lo/5.21);i*5.21<hi;i++){
 let start=max(i*5.21-4.743,lo+.163),end=min(i*5.21-.481,hi-.121);
 if(end-start<.51)continue;
 deck.box((start+end)*.5,Y+.318,Z+1.832,end-start,.052,.039,scale(coolWash,power*.682),1);
 emit((start+end)*.5,Y+.474,Z+1.66,coolWash,1.66*power,2.59,-1)
 }
 }
 if(nature!==1)deck.box(midX,Y-.039,Z+2.112,span-.117,.069,.095,scale(light,edgePower*(row?.612:1.21)),1);
 if(cool||X> -20&&X<24)emit(midX,Y+1.053,Z+.986,light,7.941*level,3.742,-1);
 function pane(x,width,z,h,brightness,slot){
 let back=deck.box(x,Y+h*.5,z-1.505+.5*shopDepth,width,h,shopDepth,rgb(0x39373b),0);
 let glass=deck.put(sheet,x,Y+h*.486,z-.022,width-.049,h*.862,1,scale(light,.5*brightness),23,ident,slot,brightness);
 shopReveals.push({group:deck.g,glass,back});
 for(let sign of [-1,1])deck.box(x+sign*(width*.5-.044),Y+h*.49,z-.058,.089,h,.386,steel,9);
 deck.box(x,Y+h*.922,z-.019,width,.123,.369,bronzed,14);
 }
 const atlasID=[8,10,13,9,11,8,13][nature];
 pane(fieldX,fieldWidth,rear,height,level,atlasID);
 pane(doorway,doorWidth,depth,height,.51*level,10+(j%2));
 quayInventory.push({row,lo,hi,doorway,span,fieldWidth,doorWidth,level});
 const bays=max(2,round(fieldWidth/(nature===2?2.5:1.601)));
 for(let k=1;k<bays;k++)deck.box(fieldX+fieldWidth*(k/bays-.5),Y+1.417,rear+.069,.068,2.832,.193,steel,9);
 for(let s of [-1,1]){
 const xx=doorway+doorWidth*.145*s;
 trim.box(xx,Y+1.359,depth+.136,.044,.58,.066,pale,9);
 for(let q of [-1,1])trim.box(xx,Y+1.359+.219*q,depth+.055,.047,.046,.166,pale,9)
 }
 deck.box(doorway,Y+1.314,depth+.014,.041,2.617,.078,dark,9);
 deck.box(fieldX,Y+.375,rear+.142,fieldWidth,.762,.466,steel,9);
 const fascia=nature===3?rgb(0x75292b):nature===4?rgb(0x174957):dark;
 deck.box(midX,Y+(height+3.781)*.5,rear+.143,span,3.781-height,.88,fascia,9);
 const canopy=nature===0||nature===3||nature===6;
 let trimZ=rear+.59;
 if(canopy){
 let d=.97+.353*sin(phase);
 deck.box(midX,Y+height-.082,rear+.525+d*.5,span+.117,.118,d+.115,fascia,9,0,0,euler(.119,0,0));
 trimZ=rear+.539+d;
 for(let s of [-1,1])deck.rod([midX+s*span*.433,Y+height-.596,rear+.071],[midX+s*span*.433,Y+height-.151,trimZ-.143],.049,steel,9)
 }
 deck.box(midX,Y+height-.161,trimZ,span+.049,.208,.131,fascia,9);
 const signLight=nature===0?[1.42,.056,.018]:nature===5?[.91,.521,.141]:light;
 const barLength=span*(.513+.39*pow(sin(j*8.27),2));
 deck.box(midX,Y+height-.262,trimZ+.039,barLength,.066,.108,scale(signLight,.53+level),1);
 // Layer short coloured lightboxes, a hanging roundel and narrow mullions
 // behind the column line. They contain no invented place names or lettering.
 if(X> -35&&X<90&&(j+row)%5!==2){
 const mode=(j+2*row)%5;
 const strip=cool?(j%3===0?[.043,.642,1.321]:[.257,.384,1.296]):[1.372,.456,.084];
 const colours=[strip,[1.631,.064,.027],[.231,.817,1.64],[1.24,.881,.418],[.837,.104,.476]];
 const faceZ=trimZ+.094,signY=Y+min(height+.135,3.49);
 if(X> -18&&X<70&&!row){
 const mixed=colours[(mode+3)%5],strength=1.22+.291*cos(X*.164);
 const length=min(span-.23,3.34+.93*sin(phase));
 const u=midX+side*(span-length)*.34;
 deck.box(u,Y+3.483,Z+1.807,length+.136,.674,.294,steel,9);
 for(let s of [-1,1])deck.box(u+length*.34*s,Y+3.613,Z+1.414,.079,.473,.769,steel,9);
 deck.box(u,Y+3.504,Z+1.975,length,.499,.057,scale(mixed,.23*strength),1);
 for(let m=0;m<floor(length/.306);m++){
 const xc=u-length/2+.173+m*.306;
 if((m+j)%4!==0)trim.box(xc,Y+3.506,Z+2.022,.172,.261+.051*sin(m*3.338),.065,scale(m%3===0?pearl:mixed,strength),1)
 }
 emit(u,Y+3.145,Z+2.251,mixed,8.261,4.13,-1);
 }
 const W=max(.68,(fieldWidth-.3)*(.644+.334*pow(sin(X*.658),2)));
 const lumen=(row?.597:1.21)*(.683+.419*lampPool+.25*cos(j*2.37));
 deck.box(fieldX,signY,faceZ,W+.134,.491,.152,steel,9);
 // One bonded cover with a continuous filter for the illuminated inlay.
 const pane=deck.put(sheet,fieldX,signY,faceZ+.185,W,.393,1,scale(colours[mode],lumen*.586),43,ident,W,j);
 for(let d of [-1,1]){
 deck.box(fieldX,signY+d*.217,faceZ+.108,W+.121,.067,.199,steel,9);
 deck.box(fieldX+d*(W*.5+.016),signY,faceZ+.104,.054,.407,.207,steel,9)
 }
 shopfrontStudy.openings.push({pane,width:W,face:faceZ+.185,caseZ:faceZ+.076});
 for(let s of [-1,1])deck.box(fieldX+s*(W*.5-.114),signY-.232,faceZ-.148,.071,.493,.412,steel,9);
 let sideZ=rear+.569;
 if(j%3===1){
 let u=doorway+side*doorWidth*.337;
 deck.box(u,Y+2.562,sideZ,.086,.761,.784,steel,9);
 deck.box(u,Y+2.862,rear+.262,.089,.122,1.047,steel,9);
 deck.put(pipe,u,Y+2.342,sideZ+.371,.58,.113,.58,scale(colours[(mode+2)%5],lumen*.596),1,euler(PI*.5,0,0));
 deck.put(pipe,u,Y+2.342,sideZ+.438,.394,.046,.394,steel,9,euler(PI*.5,0,0))
 }
 emit(fieldX,signY-.082,faceZ+.354,colours[mode],9.41*lumen,3.217,-1);
 }
 // Tuck the bright side of the cabinet into the shop return. Shelf lighting
 // is independently broken across the shadow line of the door, not the beam.
 if(fieldX>3.4&&fieldX<76&&fieldWidth>1.77&&j%5!==2){
 const k=(j*5+row)%8;
 const tone=k===0||k===5?[1.661,.097,.061]:k===4?[1.14,.697,.298]:k===1?[.348,.746,1.186]:[.073,.688,1.61];
 const power=(row?.648:.953)*(.425+.571*pow(cos(j*.816),2));
 const u=fieldX-side*(fieldWidth*.5-.127);
 const z=rear+.311;
 deck.box(u,Y+1.476,z-.074,.153,2.841,.549,steel,9);
 deck.box(u,Y+1.976,z+.201,.156,1.726,.137,scale(tone,power*.874),1);
 deck.box(fieldX,Y+2.369,rear+.177,fieldWidth-.174,.111,.378,steel,9);
 const width=(fieldWidth-.217)*(.638+.29*pow(cos(.631*j),2));
 deck.box(fieldX,Y+2.304,rear+.233,width,.062,.196,scale(tone,power*1.153),1);
 for(let t=0;t<2;t++){
 const h=Y+.748+t*.604;
 deck.box(fieldX,h,rear+.232,fieldWidth-.137,.067,.363,steel,9);
 deck.box(fieldX+side*.081,h-.042,rear+.279,width*.807,.036,.131,scale(tone,power*.714),1)
 }
 emit(u+side*.369,Y+2.267,rear+.691,tone,power*19.438,3.473,-1);
 emit(fieldX,Y+2.164,rear+.532,tone,power*7.214,2.931,-1)
 }
 // Frosted porcelain lights, interior shelves, warm counter and short menu lamps without lettering.
 if(fieldWidth>2.25){
 for(let k=0;k<2;k++){
 let y=Y+.802+k*.605;
 deck.box(fieldX,y,rear+.246,fieldWidth-.118,.078,.391,chestnut,2);
 for(let c=0;c<floor(fieldWidth/.415)-1;c++){
 const u=fieldX-fieldWidth*.5+.357+c*.413;
 if((k+c+j)%3!==0)caddy(trim,u,y+.039,rear+.233,.207,.22+.107*(1.+cos(u*2.07)),abs(j*13+c+3*k))
 }
 }
 }
 const spotCount=max(1,floor(span/2.37));
 for(let i=0;i<spotCount;i++){
 const X=midX+span*((i+.5)/spotCount-.5),H=Y+height-.511;
 deck.put(pipe,X,H+.313,rear+.598,.036,.681,.036,steel,9);
 deck.put(pipe,X,H,rear+.598,.199,.173,.199,brass,14);
 deck.put(globe,X,H-.092,rear+.598,.155,.153,.155,scale(cool?frost:pearl,.31+level*.43),1)
 }
 emit(doorway,Y+2.64,rear+.934,light,16.52*level,4.92,-1);
 emit(fieldX,Y+2.825,rear+.617,light,14.51*level,4.27,-1);
 // Local light on the apron fades at each doorway. Keep a continuous strip along the water clear.
 let count=(X> -21&&X<53)?(row?3:5):1;
 for(let k=0;k<count;k++){
 let u=midX+random(-.438,.438)*span,t=Z+random(.642,1.232);
 if(abs(u-doorway)<.78||abs(u/5.21-round(u/5.21))<.118)continue;
 if(u> -13&&u<1&&row&&t>29.52)continue;
 crowd(people,u,apronY,t,random(.872,1.069),PI+random(-1.1,1.1))
 }
 }
 }
 trim.finish();deck.finish();rng=saved
}
