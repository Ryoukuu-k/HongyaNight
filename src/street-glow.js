// Common fittings for the occupied terraces. All light is emitted in world
// space by attached fixtures. Leave breaks at the passage mouths.
const cityGlass=[[.062,.516,1.344],[.226,.857,1.227],[1.685,.045,.029],[.942,.546,.26],[.069,.29,1.062]];
const shopfrontStudy={upper:0,lower:0,medallions:0,openings:[],lowFixtures:[]};
function lampCabinet(b,x,y,z,w,h,c,power,id){
 const trim=rgb(0x1e242f);
 b.box(x,y,z,w+.072,h+.091,.198,trim,9);
 // Highly diffusing etched glass. The structural back and the visible front
 // have separate depths, so the panel remains stable at long focal lengths.
 b.put(sheet,x,y,z+.113,w,h,1,scale(c,power),41,ident,id,w/h);
 for(let s of [-1,1])b.box(x,y+s*(h*.5+.013),z+.092,w+.073,.043,.084,brass,9)
}
function upperGlazing(b,f,x,y,z,w,h,id){
 const k=(id*3+1)%5,W=w-.362;
 if(id===3||id===10)return;
 let bright=.65+.35*pow(cos(.71*x),2);
 const c=(id===6||id===9||id===12)?cityGlass[2]:cityGlass[id%3===0?1:0];
 const ys=y+h-.324;
 const position=id===1||id===8||id===13?z+1.438:z+1.684;
 for(let s of [-1,1]){
 let cx=x+s*(w*.289);
 b.box(cx,ys+.207,z+(position-z)*.5,.071,.096,position-z+.122,ebony,9);
 b.box(cx,ys-.098,position-.127,.094,.731,.162,districtIron,9);
 b.rod([cx,ys+.233,position-.19],[cx,ys-.571,z+.257],.074,districtIron,9)
 }
 const width=(.837+.147*cos(x*.7))*W;
 lampCabinet(b,x,ys-.031,position,width,.448+(id%3)*.104,c,bright*(id===7?1.931:1.227),id);
 const cool=id%4!==2;
 let cold=cool?cityGlass[id%2]:[1.244,.463,.125];
 b.box(x,ys-.384,position-.156,width+.099,.16,.427,ebony,9);
 b.box(x,ys-.28,position-.199,width*.811,.291,.211,districtIron,9);
 b.box(x,ys-.474,position-.172,width*.864,.038,.162,scale(cold,.698),1);
 emit(x,ys-.623,position-.011,cold,24.82*bright,5.84,-1);
 if([1,5,7,11].includes(id)){
 const u=x+w*.409;
 b.box(u,ys-.723,z+.714,.067,1.647,1.217,districtIron,9);
 lampCabinet(b,u,ys-.782,z+1.383,.342,1.448,cityGlass[k],1.11,id+21)
 }
 shopfrontStudy.upper++
}
function marketCrown(){
 const seed=rng;rng=365486;
 const ring=new T.TorusGeometry(.5,.045,7,36);
 const b=new Batch('沧白路 · 临街玻璃雨篷和灯盒'),f=new Batch('高架下 · 铜花漏窗和临水橱窗');
 // Cangbai Road. Keep a gap above the portal. The awnings cantilever from
 // the back row of shops, not the timber roof below it.
 for(let i=0;i<12;i++){
 const x=-13.02+i*2.66,y=46.036,z=-62.281;
 if(i===3||i===8)continue;
 let c=cityGlass[[1,0,4,1,1,2,0,1,3,2,4,0][i]];
 const w=2.348-.627*pow(sin(i*.64),2);
 const h=.447+.157*(1+sin(i*2.83));
 for(let s of [-1,1])b.box(x+.662*s,46.534,z-.162,.071,.943,.545,districtIron,9);
 lampCabinet(b,x,y+.09*sin(.86*i),z,w,h,c,.831+.21*cos(.93*i),i+3);
 b.box(x,45.603,z-.1,w+.171,.074,.541,ebony,9);
 b.box(x,45.836,z-.116,w*.517,.47,.136,districtIron,9);
 emit(x,45.32,z+.023,c,14.473,5.22,-1)
 }
 for(let i=0;i<8;i++){
 const x=19.61+i*4.47;
 const c=cityGlass[[1,2,0,1,2,2,1,3][i]];
 b.box(x,38.123,-38.774,4.326,.138,1.044,districtIron,9);
 for(let side of [-1,1])b.box(x+side*1.273,38.291,-38.984,.087,.588,.426,districtIron,9);
 lampCabinet(b,x,38.303,-38.264,3.813-.724*cos(x),.524,c,1.13+.314*cos(i*2.113),4+i);
 const K=i===0||i===5?cityGlass[2]:cityGlass[0];
 for(let s of [-1,1]){
 b.box(x+s*1.846,35.828,-38.885,.072,2.421,.143,scale(K,.371),1)
 }
 emit(x,37.474,-37.919,[.219,.612,.998],23.37,4.78,-1)
 }
 // Mount a few luminous, framed tracery panels on the large upper spandrel.
 // Dark posts separate the occupied bays, so the fascia does not read as one LED bar.
 for(let [i,[x,w,z]] of [[-18.642,3.35,-46.5],[-14.926,3.62,-46.5],[-11.648,2.685,-46.5],
 [12.686,4.38,-46.5],[15.95,1.733,-46.5]].entries()){
 const c=i===2||i===4?cityGlass[2]:cityGlass[i%2];
 b.box(x,38.249,z+.121,w,.829,.284,rgb(0x423435),9);
 lampCabinet(b,x,38.208,z+.343,w-.22,.474,c,1.115,i+26)
 }
 // A few bright shop aprons face the river beneath the upper street.
 // The red lattice is mounted on the masonry brow. Leave the two passage
 // openings and the main stair clear.
 for(let [id,[a,u,y,z]] of [[-18.89,-14.18,39.329,-46.558],[-13.94,-11.25,39.329,-46.558],
  [17.711,23.936,39.271,-39.06],[24.037,28.891,39.271,-39.06],
  [32.71,38.367,39.271,-39.06],[38.569,41.72,39.271,-39.06],[44.318,48.492,39.271,-39.06]].entries()){
 const x=(a+u)*.5,W=u-a;
 const hot=[1.878,.042,.021],cool=[.081,.761,1.273];
 const diffuse=id===0||id===5?cool:hot;
 b.box(x,y,z+.129,W,.762,.114,rgb(0x332326),9);
 // Two L-shaped through-bolted saddles fasten the apron to the shoulder
 // rail even where a panel spans a long gap between balusters.
 for(let s of [-1,1]){
 const u=x+s*(W*.5-.242);
 b.box(u,39.173,z+.018,.132,.128,.258,districtIron,9);
 b.box(u,y+.11,z+.082,.097,.524,.102,districtIron,9);
 b.put(pipe,u,39.174,z+.218,.063,.071,.063,brass,9,euler(PI*.5,0,0))
 }
 b.box(x,y+.368,z+.187,W+.123,.08,.205,brass,9);
 b.box(x,y-.362,z+.154,W+.068,.083,.161,ebony,9);
 const count=max(3,floor(W/.796));
 for(let k=0;k<count;k++){
 const pos=a+(k+.5)*W/count,diameter=.303+.121*pow(sin(k*3.42+id),2);
 const hue=k===0&&id%2===1?pearl:diffuse;
 f.put(ring,pos,y,z+.208,diameter,diameter,.769,scale(hue,1.287),1);
 for(let s of [-1,1])f.rod([pos-.123,y+.127*s,z+.215],[pos+.123,y-.127*s,z+.215],.056,scale(hue,.93),1);
 f.box(pos,y,z+.186,.42,.42,.058,rgb(0x6c312a),14)
 }
 emit(x,y+.158,z+.442,diffuse,5.872,2.986,1)
 }
 // Warm copperwork is ornamental. There is only one textual sign in the scene.

 for(const [j,[a,c,count]] of [[-32.51,-19.27,5],[-15.811,-6.412,4]].entries()){
 const mid=(a+c)*.5,w=c-a;
 f.box(mid,6.115,28.218,w+.127,1.569,.221,rgb(0x201819),9);
 for(let s of [-1,1]){
 f.box(mid,6.115+s*.756,28.35,w+.198,.074,.084,brass,14);
 f.box(mid+s*(w*.5-.043),6.115,28.333,.085,1.573,.095,brass,9);
 }
 for(let i=0;i<count;i++){
 const x=a+w*(i+.5)/count+.187*sin(i*2.681+j*3.14),y=6.131,z=28.381;
 const size=[.851,1.088,.804,.966,1.037,.89,1.115,.836,1.015][i+5*j],r=1.257*size;
 // Thread a hanger back into the slab and clear the edge of the shopfront.
 f.box(x,6.736,27.773,.151,.209,1.171,districtIron,9);
 f.box(x,6.312,28.188,.311,1.047,.17,districtIron,9);
 const power=.713+.311*cos(x*1.54);
 const gold=[1.736,.471,.049];
 f.put(pipe,x,y,z,r,.144,r,rgb(0x532811),14,euler(PI*.5,0,0));
 const square=(i+j)%3===0;
 if(square){
 for(let t=0;t<8;t++){
 const A=t*PI*.25+.39,B=A+PI*.25;
 f.rod([x+.672*size*cos(A),y+.672*size*sin(A),z+.103],[x+.672*size*cos(B),y+.672*size*sin(B),z+.103],.067,scale(gold,power*.758),1)
 }
 }else f.put(ring,x,y,z+.086,r,r,r,scale(gold,.668*power),1);
 f.put(ring,x,y,z+.132,.453*size,.453*size,.24,rgb(0x905524),14);
 const m=square?4:(i+j)%4===2?7:8;
 for(let k=0;k<m;k++){
 let theta=tau*k/m+PI/m+j*.31;
 const u=x+.331*size*sin(theta),v=y+.331*size*cos(theta);
 f.put(globe,u,v,z+.091,square?.326:.219,square?.534:.428,.134,scale(gold,power),1,euler(0,0,-theta));
 f.put(globe,u,v,z+.151,square?.178:.102,square?.316:.249,.041,rgb(0x603119),14,euler(0,0,-theta))
 }
 f.put(globe,x,y,z+.097,.289,.289,.156,scale([1.912,.754,.073],power),1);
 emit(x,y+.19,z+.448,gold,5.18,3.341,-1);
 shopfrontStudy.medallions++
 }
 }
 // Different shop fittings run along the river-facing beam. Short cooler
 // lamps concentrate at the right, replacing an unbroken strip of blue.
 for(let [i,[l,u]] of [[6.703,11.123],[13.287,18.269],[18.604,24.31],[25.29,29.719],[31.48,34.91],
 [35.39,41.242],[41.632,46.842],[49.02,52.069],[53.21,55.39],[57.08,61.118],[62.31,68.171],[69.66,74.325],[75.061,77.967]].entries()){
 const x=(l+u)*.5,w=u-l,c=cityGlass[[0,2,1,0,4,1,0,2,0,1,4,1,3][i]];
 const h=.343+.253*pow(sin(.94*i),2);
 for(let s of [-1,1])f.box(x+s*w*.338,6.893,27.592,.133,.24,1.457,districtIron,9);
 f.box(x,6.667,28.211,w+.153,.582,.284,ebony,9);
 const F=i%3===0?.521:i%4===1?.903:.728;
 const X=x+(w-w*F)*.347*cos(i*2.524);
 lampCabinet(f,X,6.661+.036*sin(i*1.73),28.431,w*F,h,c,.748+.291*cos(x),i+31);
 for(let s of [-1,1]){
 const U=x+s*(w*.462);
 f.box(U,6.667,28.365,.058,.579,.105,brass,9)
 }
 if(i%4!==2){
 const y=5.234-.287*sin(.675*x),z=28.533;
 const h=.639+.166*cos(x);
 const side=x+w*.418;
 f.box(side,(6.571+y)*.5,z-.335,.084,6.62-y,.225,districtIron,9);
 f.box(side,y,z-.207,.346,h,.313,districtIron,9);
 lampCabinet(f,side,y,z,.313,h,cityGlass[i%3===1?2:1],1.221,i+44)
 }
 emit(X,6.221,28.691,c,7.427,3.817,-1);
 shopfrontStudy.lower++;
 }
 b.finish();f.finish();rng=seed
}

// The modern facade is visible beyond the pedestrians on the upper balcony.
// Two rows of recessed offices; each has a sill, curtain tracks, panes and an
// overhanging lintel. Different occupants open blinds to different heights.
function cangbaiOffices(b,x,z,w,glassTints){
 const wall=rgb(0x786666),stoneBand=rgb(0x948179),metal=rgb(0x2a2932),glass=rgb(0x212838);
 b.box(x,52,z+.184,w,8.13,.411,wall,12);
 for(let side of [-1,1]){
 const u=x+side*(w*.5-.85);
 b.box(u,52,z+.621,1.837,8.278,1.234,stoneBand,12);
 for(let j=0;j<32;j++)b.box(u,48.135+.246*j,z+1.244,1.521,.091,.143,metal,9);
 b.box(u,52,z+1.055,1.62,7.691,.234,metal,9)
 }
 const pitch=(w-3.37)/8;
 for(let j=0;j<2;j++){
 const y=49.97+3.852*j;
 const header=j===0?3.959:4.124;
 b.box(x,y-1.618,z+.819,w,.758,1.085,wall,12);
 b.box(x,y-1.359,z+1.336,w+.24,.144,.421,stoneBand,12);
 b.box(x,y+1.285,z+.795,w,.476,1.012,wall,12);
 b.box(x,y+1.072,z+1.071,w-.39,.108,.762,metal,9);
 for(let i=0;i<8;i++){
 const X=x+(i-3.5)*pitch,idx=i+8*j;
 const tint=glassTints[(i+5*j)%13];
 const occupied=[0,3,5,13,14].includes(idx),light=idx===3||idx===14?[.735,.325,.219]:[.261,.517,.736];
 b.box(X,y-.151,z+.522,pitch-.073,2.614,.151,glass,10);
 for(let l=-1;l<=1;l++){
 const u=X+l*1.348,closed=.5+.5*sin(idx*2.16+l*6.72);
 const exposure=occupied?.37+.26*closed:.018+.037*closed;
 b.put(sheet,u,y-.146,z+.628,1.333,2.26,1,scale(light,exposure*.591),23,ident,[11,9,13,10,8][(idx*7+l+1)%5],exposure*.581);
 b.box(u-.685,y-.127,z+.763,.081,2.495,.215,metal,9);
 if(!occupied||closed>.61){
 let amount=floor(2+7*closed);
 for(let t=0;t<amount;t++){
 b.box(u,y+.948-.128*t,z+.677,1.32,.091,.058,scale(tint,.37),9,0,0,euler(.164,0,0))
 }
 }
 }
 b.box(X,y+.631,z+.802,pitch-.093,.081,.142,metal,9);
 b.box(X-pitch*.5,y-.091,z+.782,.431,header,1.031,stoneBand,12);
 b.box(X-pitch*.5+.203,y-.106,z+1.302,.057,header,.089,metal,9);
 if(occupied)b.box(X,y+.996,z+.945,1.944,.043,.166,scale(light,.293),1)
 }
 }
 b.box(x,55.761,z+.798,w+.13,.976,1.258,wall,12);
 b.box(x,56.181,z+1.362,w+.826,.197,.435,stoneBand,12);
 for(let s of [-1,1]){
 const u=x+s*11.2;
 b.box(u,47.478,z+1.061,.619,.347,.54,metal,9);
 b.box(u,47.751,z+.814,.379,.543,.468,metal,9);
 b.box(u,47.934,z+.466,.511,.263,.775,metal,9);
 emit(u,47.773,z+1.886,[.493,.624,.816],46.616,8.32,1)
 }
}
