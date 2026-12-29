 // Stainless handrails curve round the two corners of the upper saloon.
 // Deck hardware is children of the hull, including the navigation lights.
 const rail=rgb(0xbcb6a6),steel=rgb(0x393d43),rope=rgb(0x776b5a);
 const signal=rgb(0xbd3814),cream=rgb(0xb7a896);
 for(let s of [-1,1]){
 for(let j=0;j<2;j++){
 const x=j?1.1:-1.03,y=2+2.54*j,n=j?8:12,width=j?13.52:20.3;
 const z=s*(j?2.219:2.586);
 for(let i=0;i<n;i++){
 const u=x+width*((i+.5)/n-.5),v=u-.5*width/n;
 for(const h of [.483,1.724,2.092])b.box(u,y+h,z+s*.059,width/n,.049,.077,dark,9);
 b.box(v,y+1.29,z+s*.072,.091,1.773,.073,steel,9);
 b.box(u-.332,y+1.281,z+s*.077,.056,1.563,.066,steel,9);
 if(i%3===0)b.box(u,y+2.124,z+s*.078,1.194,.059,.071,scale(pearl,.102),1)
 }
 }
 const z=2.69*s;
 for(let j=0;j<21;j++){
 const u=-11.379+1.087*j;
 b.put(pipe,u,4.906,z,.054,.806,.054,rail,9);
 if(j<20)for(let h of [4.791,5.037,5.29])b.rod([u,h,z],[u+1.09,h,z],.049,rail,9,.049,pipe)
 }
 for(let j=0;j<4;j++){
 const x=-10.57+j*1.288;
 b.box(x,4.636,s*1.819,.771,.097,.762,steel,9);
 b.box(x,4.94,s*1.885,.711,.561,.677,paint,9);
 b.box(x,5.277,s*1.885,.817,.146,.782,board,9);
 }
 for(let j=0;j<7;j++){
 const x=-12.82+j*3.683;
 const z=(x<-9?2.97:x>6?2.76:3.45)*s;
 b.rod([x,2.807,z],[x+.08,1.33,z+s*.166],.035,rope,9,.038,pipe);
 b.put(pipe,x+.08,1.405,z+s*.167,.302,.877,.305,steel,9);
 b.put(pipe,x+.08,1.699,z+s*.167,.315,.083,.315,cream,9)
 }
 for(let x of [-8.01,-1.14,5.26]){
 const z=3.49*s;
 for(let i=0;i<16;i++){
 const p=k=>[x+.336*Math.sin(k*Math.PI/8),2.481+.336*Math.cos(k*Math.PI/8),z];
 b.rod(p(i),p(i+1),.125,i%4===0?cream:signal,9,.123,pipe)
 }
 }
 for(let j=0;j<6;j++){
 const x=8.037+1.136*j;
 b.put(pipe,x,2.41,z*(1-j*.089),.062,.886,.062,rail,9);
 if(j<5)for(const h of [2.299,2.842])b.rod([x,h,z*(1-j*.089)],[x+1.136,h,z*(1-(j+1)*.089)],.047,rail,9,.053,pipe)
 }
 b.rod([-1,8.09,0],[-2.671,7.081,s*1.045],.061,steel,9,.061,pipe);
 b.rod([-1,8.83,s*.68],[-1,9.823,s*.68],.035,rail,9,.031,pipe);
 b.box(7.972,5.845,s*.78,.115,1.376,1.43,[.057,.122,.171],15,9.4);
 b.box(7.972,5.96,s*1.528,.138,1.594,.091,rail,9);
 }
 for(let x of [2.652,4.19,5.75]){
 b.box(x,7.154,0,1.278,.246,2.637,rail,9);
 for(let v of [-.811,0,.811])b.put(pipe,x,7.312,v,.59,.093,.59,dark,9)
 }
 b.put(pipe,-5.619,7.37,0,.61,.652,.61,rail,9);
 b.put(globe,-5.619,7.782,0,.821,.773,.821,cream,9);
 b.rod([-5.607,7.21,0],[-6.143,8.722,0],.048,steel,9,.044,pipe);

