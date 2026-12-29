// 5e. Walk the existing masonry line using the same 6 m survey points as the retaining wall.
// The first ten bays carry shops, then shuttered storerooms, wet steps and sparse pier lights.
const bankWorks={bays:0,lit:0,storefronts:0,piers:0,lookouts:0,remnant:[]};
function watersideReturns(){
 const old=rng;rng=183631;
 const b=new Batch('渐远的临水拱廊和石坎'),f=new Batch('拱廊栏杆与伸缩缝');
 for(let side of [-1,1]){
 const far=side>0?354:324;
 const start=104.37;
 for(let u=start,j=0;u<far;u=u===start?108:u+6,j++){
 const v=u===start?108:u+6;
 const x=side*u,end=side*v;
 const a=curveAt(x).z,c=curveAt(end).z;
 const K=1-smooth(start+9,far,u),h=-1.789-.214*smooth(182,far,u);
 const q=(x+end)/2,theta=-atan2((c-a)*side,v-u),length=hypot(end-x,c-a);
 // Use the same tangent for the bays and the waterline joint.
 const local=(xx,yy,zz)=>[q+cos(theta)*xx+sin(theta)*zz,yy,(a+c)*.5-sin(theta)*xx+cos(theta)*zz];
 const pathHeight=mag=>-1.789-.214*smooth(182,far,mag);
 const left=(z,dy=0)=>[x,h+dy,a+z],right=(z,dy=0)=>[end,pathHeight(v)+dy,c+z];
 const light=[.604+.29*cos(j*1.28),.43+.228*sin(j*1.643),.193];
 const cold=(side>0&&j%6<3)||(side<0&&(j+3)%5===0);
 const colour=cold?[.239,.56,.895]:light;
 const fade=.024+.976*K;
 const store=side>0?(j<5||j>=6&&j<=10||j===13||j===14||j===19||j===24):(j<=3||j>=6&&j<=8||j===12||j===14||j===20);
 const w=length-.795;
 const toe=30.567-1.193*smooth(188,far,u),toe2=30.567-1.193*smooth(188,far,v);
 b.ribbon(left(26.121),left(toe),right(toe2),right(26.121),rgb(0x786959),12);
 b.ribbon(left(toe),right(toe2),right(toe2,-.404),left(toe,-.404),rgb(0x504650),12);
 b.ribbon(left(toe,-.412),right(toe2,-.412),right(26.22,-.412),left(26.22,-.412),stone,12);
 const A=left(toe-.247,1.071),B=right(toe2-.247,1.071);
 const gate=waterEntries.some(e=>abs(e[0]-q)<.12);
 if(gate)balconyGap(b,f,x,end,h,toe-.247,1.071);
 else{
 b.rod(A,B,.093,brass,14);
 b.rod(left(toe-.247,.394),right(toe2-.247,.394),.068,districtIron,14);
 for(let m=0;m<7;m++){
 const point=mid(A,B,m/7);
 f.rod(point,offset(point,0,-1.097,0),.055,districtIron,14)
 }
 }
 const P=left(toe-.53,-.279);
 b.box(P[0],h-4.873,P[2],.692,9.732,.949,districtStone,12);
 b.box(P[0],h-1.87,P[2],.843,.538,1.239,rgb(0x877465),12);
 b.rod(left(toe-.52,-1.786),left(27.114,-.231),.362,districtStone,12);
 if(j===0||u>far-9){
 f.box(P[0],h-.164,P[2],.688,8.822,1.72,districtStone,12)
 }
 bankWorks.piers++;bankWorks.bays++;
 const luminance=(side>0?.973:.743)*(.617+.31*sin(j*1.391)+.217*cos(j*.616))*K;
 const pz=28.121;
 // Local coordinates on each short, rotated bay. Shelf depth and glazing offsets are real.
 function block(dx,dy,z,bw,bh,bd,material,k,p=0,r=0){
 let center=local(dx,dy,z);return b.box(...center,bw,bh,bd,material,k,p,r,qy(theta))
 }
 // Follow the local z offset of the river walk, not a rotation about the centre of the peninsula.
 const shift=-sin(theta)*28;
 const frame=beltFrame(q,0,false,theta);frame.point=(u,y,z)=>local(u+shift,y,z*cos(theta));
 const emitInBay=(x,y,z,rgb,power,radius,axis)=>emit(...frame.point(x,y,z),rgb,power,radius,axis);
 const X=shift;
 const depthAnchor=pz*cos(theta);
 block(X,h+1.993,depthAnchor-.921,w+.77,4.004,1.152,rgb(0x443637),12);
 block(X,h+3.89,depthAnchor+.153,length-.035,.393,2.733,rgb(0x39323a),38);
 for(let dir of [-1,1]){
 const xx=X+dir*(length/2-.243);
 block(xx,h+1.846,depthAnchor+.456,.407,3.804,1.363,stone,12);
 block(xx,h+3.356,depthAnchor+.401,.672,.317,1.494,districtStone,12);
 }
 if(store){
 bankWorks.storefronts++;
 const panels=pick(2,3,3,4),dw=w/panels;
 for(let m=0;m<panels;m++){
 const off=X+(m+.5-panels*.5)*dw;
 block(off,h+1.673,depthAnchor-.226,dw-.017,2.973,.327,districtIron,38);
 block(off,h+1.699,depthAnchor+.023,dw-.166,2.594,.102,scale(colour,.493*luminance),23,pick(8,10,11,13),luminance*.719);
 block(off-dw*.5+.051,h+1.715,depthAnchor-.011,.094,3.15,.322,districtIron,38);
 block(off,h+2.308,depthAnchor+.071,dw,.112,.155,brass,14)
 }
 block(X,h+3.243,depthAnchor+.197,w-.09,.465,.986,ebony,2);
 block(X,h+3.197,depthAnchor+.699,w*(.61+.23*pow(cos(j*.63),2)),.117,.098,scale(colour,luminance*1.339),1);
 block(X,h+2.928,depthAnchor+.303,w,.112,1.768,rgb(0x636061),9);
 block(X,h+2.858,depthAnchor+1.158,w*.901,.071,.111,scale(colour,luminance*.571),1);
 b.rod(left(toe,-.19),right(toe2,-.19),.071,scale(colour,.226*luminance),1);
 emitInBay(.018,h+2.747,29.227,colour,16.76*luminance,5.461,-1)
 }else{
 for(let m=0;m<5;m++)block(X+(m-2)*w*.188,h+1.602,depthAnchor-.254,w*.153,3.255,.412,rgb(0x544a47),38,.128*fade,j*.675);
 block(X,h+3.167,depthAnchor-.161,w,.371,.573,districtStone,12)
 }
 if(j%3!==1&&fade>.117){
 b.box(P[0],h-1.693,P[2]+.683,.331,.116,.202,scale(colour,fade*.396),1);
 emit(P[0],h-1.693,P[2]+1.25,colour,45.41*fade,9.312,-1);
 bankWorks.lit++
 }
 if(j%4===2&&K>.22&&!gate){
 // Vertical iron service ladders continue down the wall toward the seasonal water line.
 const origin=left(toe-.122,-.144);
 for(let s of [-1,1])b.rod(offset(origin,.298*s,0,0),offset(origin,.298*s,-8.199,0),.077,brass,14,.077,pipe);
 for(let i=0;i<22;i++)b.box(origin[0],h-.396-.366*i,origin[2],.644,.042,.052,districtIron,14)
 }
 }
 }
 b.finish();f.finish();rng=old
}
function bankGardens(){
 const b=new Batch('桥下坡地 · 叠石花台与步道灯');
 const saved=rng;rng=318502;
 // Low, terraced beds hug the contours around the two bridge piers.
 for(let k=0;k<3;k++){
 let row=31.31+k*4.361;
 for(let i=0;i<7;i++){
 let x=165.386+4.154*i,z=bend(x)-row-.65*sin(x*.308);
 if(x>186&&k>0)continue;
 let top=max(...[-1,1].flatMap(u=>[-1,1].map(v=>shoreHeight(x+u*1.923,z+v*1.353,true))))+.311;
 const H=top-shoreHeight(x,z+1.631,true)+.724;
 b.box(x,top-H*.5,z,4.072,H,2.816,rgb(0x5e5549),12);
 b.box(x,top+.057,z,4.145,.193,2.937,rgb(0x736a5d),12);
 b.box(x,top+.149,z,3.798,.109,2.395,rgb(0x3c3728),38);
 for(let j=0;j<5;j++){
 const xx=x+.677*(j-2);
 b.put(pipe,xx,top+.423,z,.04,.582,.04,jade,2);
 for(let l=0;l<4;l++)b.put(sprayGeometry,xx,top+.911,z,1.32,1.53,1.42,rgb(0x527044),5,euler(-.373,l*1.36,random(-.5,.5)),l)
 }
 if((k+i)%3===0)tree(b,x+.412,top+.085,z,random(2.446,5.129),true);
 if(i%3!==1){
 b.box(x,top-.196,z+1.363,2.981,.059,.133,scale(honey,.163),1);
 emit(x,top-.261,z+1.968,[1,.531,.224],23.1,5.192,-1)
 }
 }
 }
 b.finish();rng=saved
}
