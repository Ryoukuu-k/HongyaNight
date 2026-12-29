// 3b. Timber courts and stilt houses. Coordinates denote the outer post line, not the wall.
const fenestration={total:0,dim:0};
function railing(b,fine,x,y,z,w,style){
 let posts=round(w/1.2),bay=w/posts;
 b.box(x,y+1.11,z,w,.136,.18,chestnut,2,.8);
 b.box(x,y+.32,z,w,.123,.14,ebony,2);
 b.box(x,y+1.19,z,w,.039,.093,scale(honey,.041),1);
 for(let i=0;i<=posts;i++){
 let X=x-w*.5+i*bay;
 b.box(X,y+.59,z,.097,1.18,.11,ebony,2);
 if(i===posts)break;
 let pts=[[X+.03,y+.72,z],[X+bay/2,y+1.028,z],[X+bay-.03,y+.72,z],[X+bay/2,y+.395,z]];
 if(style%2===0){
 for(let j=0;j<4;j++)fine.rod(pts[j],pts[(j+1)%4],.056,chestnut,2);
 fine.rod(pts[1],pts[3],.049,chestnut,2);fine.box(X+bay*.5,y+.72,z,.13,.13,.13,brass,14);
 fine.put(globe,X+bay*.5,y+.72,z+.061,.078,.078,.048,rgb(0xc88936),14);
 }else{
 for(let q of [-.23,.23])fine.box(X+bay*(.5+q),y+.73,z,.061,.66,.088,chestnut,2);
 fine.box(X+bay*.5,y+.73,z,bay,.054,.08,chestnut,2);
 }
 }
}
function wing(cx,z,width,depth,base,floors,top,variant){
 const lightStart=bulbs.length;
 let b=new Batch('穿斗房 '+cx+' / '+base),fine=new Batch('瓦当与花格 '+cx,b.g,290);
 let H=variant===30?4.07:variant===18?3.94:variant===67?3.997:4.35,y=8.38+4.35*base,peak=y+H*floors,back=z-depth;
 let left=cx-width/2,right=cx+width/2,n=round(width/3.75),dx=width/n;
 let tint=rgb(pick(0x693623,0x612d1c,0x713f2c,0x533026)),wall=rgb(pick(0xb78556,0x573426,0x4d2b22,0x544033));
 // Stilt bents carry the projecting veranda. The back wall is set in from the column line.
 let lift=base===0?0:4.6;
 const onTerrace=[47,64,67,68].includes(variant);
 if(!onTerrace&&variant!==50)b.box(cx,(8.06+y-lift)*.5,back+depth*.36,width-.7,max(.36,y-lift-8.06),depth*.72,rgb(0x554132),12);
 b.box(cx,(y+peak)*.5,back+(depth-2.55)*.5,width-.29,peak-y,depth-2.55,wall,13);
 for(let i=0;i<=n;i++){
 let x=left+dx*i;
 let h=y-7.92;
 if(base>0&&!onTerrace){
 b.put(pipe,x,7.94+h*.5,z-.53,.58,h,.58,ebony,2);
 b.put(pipe,x,7.95+h*.5,z-3.44,.46,h,.46,ebony,2);
 b.rod([x,y-3.68,z-3.44],[x,y-.07,z+.94],.31,tint,2);
 for(let j=y-4.5;j>8;j-=4.5){
 b.box(x,j,z-1.85,.35,.32,4.14,tint,2);
 if(i<n)b.box(x+.5*dx,j,z-.55,dx,.27,.31,tint,2);
 }
 if(i<n)b.rod([x,y-3.48,z-.53],[x+dx,y-.22,z-.53],.22,tint,2);
 }
 }
 function windowLight(){
 let r=random();fenestration.total++;
 if(r<.639){fenestration.dim++;return scale([.099,.027,.002],random(.021,.37))}
 let hue=pick([1.,.38,.044],[1.,.44,.074],[1.,.48,.111],[1.,.286,.049]);
 const facing=sin(.391*cx+.226*z);
 const glaze=.92+.21*facing;
 return scale(hue,(r<.88?random(.096,.491):random(.436,1.439))*glaze);
 }
 for(let j=0;j<floors;j++){
 let Y=y+H*j;
 b.box(cx,Y-.14,z-depth/2+.48,width+.96,.5,depth+2.12,ebony,2);
 b.box(cx,Y-.1,z+1.58,width+.99,.108,.122,scale(honey,variant%5===0?.16:.029),1);
 b.box(cx,Y+H-.28,z,width+.88,.51,.39,tint,2,.65);
 b.box(cx,Y+H-.59,z,width+.47,.128,.32,brass,14);
 b.box(cx,Y+H-.37,z+.224,width+.44,.071,.076,scale(amber,.041),1);
 for(let s of [-1,1]){
 let x=cx+s*width*.5;
 b.box(x+s*.42,Y-.08,z-depth/2+.51,.12,.103,depth+1.94,scale(honey,.075),1);
 b.box(x+s*.37,Y+1.08,z-depth/2+.5,.115,.13,depth+2,brass,2);
 b.box(x+s*.37,Y+.37,z-depth/2+.5,.095,.11,depth+2,ebony,2);
 for(let k=0;k<=depth+1.87;k+=.54)fine.box(x+s*.37,Y+.6,z+1.45-k,.095,1.12,.095,ebony,2);
 for(let a=0;a<depth-.64;a+=2.85){
 if(a>.1)b.put(pipe,x,Y+H*.5,z-a,.28,H,.28,tint,2,ident,.82);
 if(a<2.6||a>depth-1.3)continue;
 b.box(x-s*.11,Y+2.32,z-a-.8,.128,2.53,1.78,windowLight(),15,random());
 }
 }
 for(let i=0;i<=n;i++){
 let X=left+i*dx;
 emit(X,Y+.54,z+.54,[1,.273,.021],(7.94+3.48*sin(X*1.83+Y))*(variant%4===0?1.26:.91),4.36,1);
 b.put(pipe,X,Y+H*.5,z,.42,H,.42,tint,2,ident,.91);
 b.put(pipe,X,Y+1.56,z,.434,3.04,.434,[2.99,.839,.018],18,ident,random(.34,1.4));
 b.box(X,Y+.48,z+.205,.113,.29,.055,scale(honey,.42),1);
 b.put(pipe,X,Y+.35,z,.49,.62,.49,stone,12);
 b.box(X,Y+H-.42,z,.53,.24,2.73,tint,2,.5);
 b.box(X,Y+H-.74,z,.94,.26,.52,chestnut,2);
 b.box(X,Y+H-.5,z,1.44,.22,.6,tint,2);
 for(let s of [-1,1])fine.rod([X,Y+H-1.47,z],[X+s*.83,Y+H-.5,z],.145,tint,2,.19);
 if(i===n)break;
 let W=dx-.56,midX=X+dx*.5,glass=windowLight();
 if(variant===30&&j>=1&&i%3!==0)glass=scale([1,.48,.089],1.57+1.143*j);
 if(variant===30&&j>=1&&i%3===0&&(i+j)%2===0)glass=scale([.92,.46,.16],.66);

 if(variant===64&&i===1)glass=scale([1,.464,.097],.728);
 if(variant===67)glass=j===1?scale([.783,.378,.186],.052+.194*i):scale([.194,.517,.773],.72-.3*i);
 if(variant===68)glass=scale(i===0?[.943,.445,.132]:[.31,.456,.612],.291+.32*i);
 if(variant===47)glass=scale([1,.631,.188],.366);
 if(variant===36&&i===0)glass=scale(j===2?[.164,.427,.727]:[.74,.363,.089],j===3?.32:.835);
 if(variant===22&&j===3&&i===1)glass=scale([.89,.37,.121],1.18);
 if(j===1&&cx>12&&cx<82&&(i+variant)%3!==1)glass=scale([.19,.55,.89],.59+.28*sin(i*2.1));
 if(variant===30&&j===1&&i===2)glass=scale([1,.579,.182],.39);
 if(base===0&&j===0)glass=scale(pick([.47,.7,1.],[1.,.53,.21],[.44,.87,.92]),random(.29,1.29));
 if(glass[0]>.16)emit(midX,Y+2.7,z-1.86,glass,8.6,4.27);
 b.box(midX,Y+2.39,z-2.54,W+.29,3.23,.27,ebony,2);
 if(variant===30||variant%3===2){
 for(let s of [-1,1]){
 b.box(midX+s*(W*.5+.048),Y+2.36,z-2.16,.126,3.32,.68,ebony,2);
 fine.box(midX+s*W*.38,Y+2.38,z-2.133,.096,.108,.532,brass,14)
 }
 b.box(midX,Y+.88,z-2.18,W+.21,.14,.69,tint,2);
 if((i+j)%2===0){
 let X=midX-.21*W;
 fine.put(pipe,X,Y+1.13,z-1.99,.327,.39,.286,brass,14);
 fine.put(globe,X,Y+1.37,z-1.99,.27,.28,.23,rgb(0x5c7654),2);
 fine.box(midX+.21*W,Y+1.18,z-2.035,.48,.46,.25,ebony,2)
 }
 }
 if((variant+2*j)%5===0&&j!==0){
 for(let s of [-1,1])b.box(midX+s*W*.5,Y+2.52,z-2.33,.13,2.82,.43,tint,2);
 b.box(midX,Y+2.44,z-2.386,W,2.92,.085,scale(glass,.16),15,random());
 for(let d of [-1,1])fine.box(midX+d*W*(.5-.18*cos(.48)),Y+2.52,z-2.18+W*.18*sin(.48),W*.36,2.69,.111,ebony,2,.0,.0,qy(.48*d));
 }else b.box(midX,Y+2.39,z-2.386,W,2.93,.084,glass,15,random());
 for(let k=-2;k<=2;k++){
 fine.box(midX+W*k/6,Y+2.39,z-2.306,k===0?.114:.066,3.14,.079,tint,2);
 }
 for(let k of [1.06,3.03,3.71])fine.box(midX,Y+k,z-2.291,W+.12,.083,.08,ebony,2);
 for(let k=-2;k<=2;k++)fine.box(midX+W*k/6,Y+3.41,z-2.245,.25,.25,.07,brass,14,0,0,euler(0,0,PI*.25));
 if((i+variant+j)%4===0&&(i!==1||variant%2===0)){
 b.box(midX,Y+H-.35,z+.29,.087,.095,.73,brass,14);
 lantern(b,midX,Y+H-.35,z+.47,.63,X*.14+j);
 if(variant%3===0)lantern(b,midX,Y+H-.35,z+.47,.54,X*.14+j,1.25);
 }
 if((variant===47||variant===67&&j===1||variant===8&&j===2||(variant+j)%3===1||variant%4===1)&&base+j>0){
 b.box(midX,Y+1.35,z-.2,W,1.82,.28,ebony,2);
 b.box(midX,Y+.42,z-.213,W,.72,.26,tint,2);
 for(let s of [-1,1])b.box(midX+s*(W*.5-.07),Y+1.35,z-.15,.19,2.18,.25,tint,2);
 let pale=(variant+i+j)%5<=1;
 b.box(midX,Y+1.36,z-.069,W-.35,1.48,.074,rgb(pale?0xb9afa1:0x986134),13);
 b.box(midX,Y+1.36,z-.01,W-.6,1.22,.06,pale?rgb(0x978f87):tint,pale?13:2);
 let style=(j+variant*3+((variant+j)%3===0?i:0))%5;
 if(style<2){
 let sides=style===0?8:18;
 b.put(pipe,midX,Y+1.4,z+.043,.98,.127,.98,ebony,2,euler(PI/2,0,0));
 for(let p=0;p<sides;p++){
 let pt=k=>[midX+.44*cos(k*tau/sides),Y+1.4+.44*sin(k*tau/sides),z+.117];
 fine.rod(pt(p),pt(p+1),.057,brass,14)
 }
 fine.put(pipe,midX,Y+1.4,z+.132,.44,.075,.44,brass,14,euler(PI/2,0,0));
 }else if(style===2){
 b.box(midX,Y+1.4,z+.069,.62,.62,.128,brass,14,0,0,euler(0,0,.7854));
 b.box(midX,Y+1.4,z+.136,.43,.43,.023,scale(honey,.144),1,0,0,euler(0,0,.7854));
 }else{
 for(let p of [-1,1]){
 b.box(midX+W*.22*p,Y+1.36,z+.06,W*.32,.87,.12,ebony,2);
 fine.box(midX+W*.22*p,Y+1.36,z+.132,W*.24,.58,.051,brass,14);
 }
 }
 emit(midX,Y+.42,z+.54,[1,.23,.014],4.7,2.75,1);
 }
 if(j+base>0||i===0||i===n-1)railing(b,fine,midX,Y+.095,z+1.24,dx,variant);
 }
 if(j<floors-1&&(variant+j)%2===0){
 lean(b,fine,cx,Y+H-.66,z+1.49,width+1.61,1.58,.65);
 for(let a=0;a<=n;a++){
 b.rod([left+a*dx,Y+H-.81,z+2.92],[left+a*dx,Y+H-.25,z+.74],.162,ebony,2);
 b.rod([left+a*dx,Y+H-.32,z+.46],[left+a*dx,Y+H-.27,z+1.52],.182,chestnut,2)
 }
 }
 }
 if([20,36,39,46,52].includes(variant)){
 // A return gallery cuts into a single end bay. The support and the lanterns share one beam.
 const restore=rng,sign=variant%2===0?-1:1;
 const X=cx+sign*(width-dx)*.5,S=peak-H;
 b.box(X,S-.119,z+1.841,dx+.023,.397,1.637,ebony,2);
 b.box(X,S-.153,z+2.618,dx+.65,.227,.259,tint,2);
 for(let side of [-1,1]){
 let ax=X+side*dx*.5;
 b.rod([ax,S-1.824,z],[ax,S-.21,z+2.386],.171,ebony,2);
 b.put(pipe,ax,S+.48*H,z+2.288,.215,H,.215,tint,2);
 b.box(ax,peak-.426,z+2.03,.189,.241,2.744,ebony,2);
 b.rod([ax,peak-1.35,z+2.288],[ax,peak-.43,z+3.23],.115,chestnut,2);
 lantern(b,ax,peak-.432,z+3.301,.429,ax)
 }
 b.box(X,peak-.392,z+2.272,dx+.37,.296,.459,tint,2);
 b.box(X,peak-.581,z+2.344,dx+.37,.112,.076,scale(honey,.32),1);
 lean(b,fine,X,peak-.394,z+1.402,dx+.761,2.033,.483);
 railing(b,fine,X,S+.076,z+2.461,dx,1);
 rng=restore
 }
 if(variant===31){
 riversideLoggia(b,fine,peak);
 }else if(variant===7||variant===8){
 steppedTerrace(b,fine,cx,z,peak,width,depth,variant);
 }else if(variant===30){
 signHouse(b,fine,peak);
 }else if(variant===4){
 // A shorter top floor sits behind an accessible viewing terrace, leaving the gate axis open.
 const h=peak,top=h+.014,L=cx-width/2,R=cx+width/2;
 b.box(cx,h-.157,-9.36,width+.437,.342,12.393,ebony,2);
 b.box(cx,h-.235,-3.147,width+.53,.135,.116,chestnut,2);
 railing(b,fine,cx,top,-3.364,width+.015,0);
 railing(b,fine,R-1.374,top,-14.884,2.96,1);
 for(let s of [-1,1]){
 const x=cx+s*width*.5;
 b.box(x,top+1.101,-9.13,.122,.115,11.68,chestnut,2);
 b.box(x,top+.323,-9.13,.119,.11,11.68,ebony,2);
 for(let i=0;i<12;i++)b.box(x,top+.586,-3.385-1.036*i,.093,1.15,.094,brass,14)
 }
 for(let i=0;i<=3;i++){
 let x=L+i*width/3;
 b.box(x,h-.432,-4.19,.254,.293,2.849,tint,2);
 b.rod([x,h-2.004,-4.704],[x,h-.433,-2.932],.147,ebony,2);
 b.box(x,h-.512,-3.58,.167,.121,2.78,chestnut,2);
 if(i===0||i===3)lantern(b,x,h-.526,-2.276,.643,x);
 emit(x,h+.173,-3.205,[1,.41,.064],8.927,3.32,1)
 }
 lean(b,fine,cx-.042,h-.376,-3.976,width+.742,2.068,.339);
 b.box(R-1.431,top+1.124,-10.44,2.339,2.272,5.843,rgb(0x40302c),2);
 for(let j=-1;j<=1;j++)b.box(R-1.431+j*.653,top+1.236,-7.463,.557,1.239,.179,scale([.83,.383,.087],.299+.18*j),15,j*.7);
 lean(b,fine,R-1.361,top+2.326,-11.273,2.977,4.683,.677);
 for(let s of [-1,1])b.box(R-1.437+s*1.13,top+2.383,-9.764,.144,.695,2.116,chestnut,2);
 for(let u of [L+1.135,L+2.172,L+5.59,R-.955])crowd(fine,u,top,-4.265,.938,sin(u)*.27)
 }else if(variant===18){
 const R=width+2.14,D=depth+4.48,zc=z-depth*.5;
 gable(b,fine,cx,peak+.03,zc,R,D,3.03);
 // Inset lattice and deep bargeboards on the upper street's central cross gable.
 const face=zc+D*.5-.71;
 b.box(cx,peak+.79,face+.15,5.81,1.59,.49,ebony,2);
 for(let i=-4;i<=4;i++){
 let x=cx+i*.62;
 b.box(x,peak+.83,face+.411,.49,1.11,.074,scale([1.,.37,.04],.267+.137*cos(i*1.6)),15,2+i*.317);
 fine.box(x,peak+.83,face+.465,.045,1.12,.07,ebony,2);
 }
 for(let s of [-1,1]){
 let left=[cx+s*(R*.5-.37),peak-.13,face+.57],top=[cx,peak+2.98,face+.57];
 b.rod(left,top,.286,ebony,2,.35);
 b.rod(offset(left,0,.14,.13),offset(top,0,.14,.13),.106,scale(amber,.71),1);
 b.box(cx+3.06*s,peak+.86,face+.31,.26,1.81,.52,chestnut,2);
 b.rod([cx+3.06*s,peak+.14,face+.45],[cx+4.73*s,peak+1.16,face+.45],.127,chestnut,2);
 }
 b.box(cx,peak+.14,face+.49,R-.42,.3,.38,ebony,2);
 lean(b,fine,cx-.34,peak-.385,face+.21,8.14,1.869,.55);
 const saved=rng;
 // Front gallery carried across three bays, anchored to the actual posts at each return.
 const floor=peak-H,Y=floor+.116,edge=z+3.16;
 b.box(cx,floor-.105,z+2.152,width+.29,.419,2.408,ebony,2);
 b.box(cx,Y-.153,edge+.053,width+.42,.074,.14,scale(honey,.23),1);
 railing(b,fine,cx,Y,edge,width,0);
 for(let j=0;j<=n;j++){
 const X=left+j*dx;
 b.box(X,Y-.31,z+1.54,.326,.377,3.74,tint,2);
 b.rod([X,Y-2.29,z],[X,Y-.342,edge+.041],.218,ebony,2);
 b.put(pipe,X,Y+1.64,edge-.34,.241,3.47,.241,tint,2,ident,.77);
 b.box(X,peak-.535,z+2.18,.211,.236,3.923,tint,2);
 b.rod([X,peak-1.517,edge-.34],[X,peak-.543,edge+.783],.163,chestnut,2);
 emit(X,Y+.286,edge+.179,[1,.318,.06],5.89,3.6,1);
 if(j===0||j===n){
 for(let k=0;k<4;k++){
 const drop=k*.632;
 lantern(b,X,peak-.447,edge+.619,.454,X*.8,drop);
 if(k)fine.box(X,peak-.421-drop,edge+.619,.03,1.024,.036,brass,14);
 }
 }
 }
 for(let s of [-1,1]){
 b.box(cx+width*.5*s,Y+1.108,z+2.14,.143,.14,2.15,chestnut,2);
 b.box(cx+width*.5*s,Y+.39,z+2.14,.119,.14,2.15,ebony,2);
 lean(b,fine,cx+s*width*.373,peak-.561,z+1.26,width*.266,2.89,.563);
 }
 b.box(cx,peak-.504,edge-.313,width+.53,.326,.316,ebony,2);
 b.box(cx,peak-.694,edge-.322,width+.515,.071,.106,scale(amber,.137),1);
 rng=saved;
 // Compress this pier stack about its foundation, keeping luminaires and geometry in register.
 b.g.scale.y=.934;b.g.position.y=7.92*(1-.934);
 for(let i=lightStart;i<bulbs.length;i++)bulbs[i].y=7.92+(bulbs[i].y-7.92)*.934;
 }else if([2,3,4,6,8,11,13,17,20,21,23,32,36,39,46,47,50,67,68,22,64].includes(variant)){
 const height=width*(variant===68?.321:variant===50?.362:variant===47?.314:variant===67?.251:variant===20?.257:variant===64?.298:variant===36?.381:variant===6?.297:variant===46?.311:variant===39?.357:.215);
 gable(b,fine,cx,peak,z-depth*.5,width+1.98,depth+4.49,height);
 if([3,4,6,17,20,21,22,36,39,46,50,64,68].includes(variant))attic(b,fine,cx,z+1.535,peak,width,height,variant);
 }
 else roof(b,fine,cx,peak+.04,z-depth*.5,width+(variant===30?1.12:2.18),depth+(variant===30?3.41:4.57),variant===30?2.32:top?4.11:[9,16,52].includes(variant)?2.938:3.42,
    [9,16,19,52].includes(variant)?3:[1,15,27].includes(variant)?4:variant%2);
 if([6,9,20,22,39,52,67].includes(variant)){
 // Staggered lean-tos fill just one or two street bays, leaving the next veranda open.
 let saved=rng;
 const count=variant===9||variant===22||variant===52?2:1;
 for(let q=0;q<count;q++){
 let start=q?n-1:(variant%2?0:1),span=variant===22&&q===0?2:1;
 let j=variant===7?1:(variant%2===0?2:1);
 if(q)j=3;
 if(j>floors||((variant+j-1)%2===0&&j<floors))continue;
 let level=y+H*j-.79,mid=left+dx*(start+span*.5);
 lean(b,fine,mid,level,z+.24,dx*span+.65,2.517,.666);
 for(let dir of [-1,1]){
 let X=mid+dir*span*.5*dx;
 b.rod([X,level-1.23,z+.035],[X,level-.156,z+2.54],.159,tint,2);
 b.box(X,level+.122,z+1.32,.174,.207,2.92,tint,2);
 }
 b.box(mid,level-.098,z+2.5,dx*span+.52,.23,.27,ebony,2);
 for(let i=0;i<span*3;i++){
 let X=mid+dx*((i+.5)/3-span*.5);
 if((i+variant)%2===0)lantern(b,X,level-.151,z+2.489,.378,X)
 }
 }
 rng=saved;
 }
 if(top){
 let w=width*(variant%2===1?.53:.61),u=peak+2.43,Z=z-depth*.5;
 b.box(cx,u+2.27,Z,w,4.66,7.45,ebony,2);
 b.box(cx,u+4.46,Z,w+1.4,.44,8.12,tint,2);
 let count=round(w/2.35);
 for(let i=0;i<count;i++){
 let x=cx-w/2+(i+.5)*w/count;
 b.box(x,u+2.36,Z+3.77,w/count-.31,2.72,.15,windowLight(),15,random());
 b.put(pipe,x+w/count*.5,u+2.3,Z+3.77,.28,4.61,.28,tint,2);
 }
 roof(b,fine,cx,u+4.52,Z,w+3.8,11.47,3.88);
 }
 fine.finish();b.finish();
}
function attic(b,fine,x,z,y,w,h,id){
 const saved=rng;
 const span=min(w*.424,h*2.26),count=max(3,round(span/.697)),ww=span/count,upper=.485*h;
 const ink=rgb(0x4e2518);
 b.box(x,y+.5*upper+.084,z+.192,span+.323,upper+.184,.428,ebony,2);
 for(let j=0;j<count;j++){
 const X=x+ww*(j+.5-count*.5);
 const t=.54+.42*cos(id*1.143+.77*j);
 b.box(X,y+upper*.5+.109,z+.422,ww*.878,upper*.859,.073,scale([1,.353,.051],.019+.215*t),15,j*.73);
 fine.box(X,y+upper*.5+.099,z+.469,.049,upper*.896,.056,ink,2)
 }
 b.box(x,y+.145,z+.382,span+.55,.147,.316,brass,14);
 b.box(x,y+.1+upper,z+.435,span+.647,.137,.231,chestnut,2);
 for(let s of [-1,1]){
 b.box(x+s*(span*.5+.03),y+upper*.49,z+.42,.174,upper+.189,.179,tintBrass(),14);
 b.rod([x+s*span*.51,y+.21,z+.277],[x+s*(span*.5+.65),y+h*.325,z+.277],.114,chestnut,2)
 }
 const depth=id%2?1.559:1.063;
 lean(b,fine,x,y-.156,z+.17,span+.931,depth,.459);
 for(let s of [-1,1]){
 let a=x+s*span*.39;
 b.rod([a,y-.721,z-.4],[a,y-.29,z+depth-.113],.119,ebony,2);
 b.box(a,y-.21,z+.317,.121,.117,2*depth-.071,chestnut,2)
 }
 rng=saved
}
function plaque(){
 const x=62.017,y=46.183,z=-38.65,w=7.14,h=3.44;
 let b=new Batch('洪崖洞 · 唯一主匾');
 // Two independent rails are cantilevered from the recessed timber screen.
 b.box(x,y,z,w+.48,h+.49,.48,ebony,2,.45);
 for(let side of [-1,1]){
 b.box(x+side*(w*.5-.093),y,z+.26,.059,h-.11,.059,[.012,.125,.229],1);
 emit(x+side*2.71,y-1.63,z+.61,[1.,.458,.095],7.6,3.81,1);
 }
 for(let s of [-1,1]){
 b.box(x+s*w*.5,y,z+.245,.127,h+.14,.12,brass,14);
 b.box(x,y+s*h*.5,z+.245,w,.127,.12,brass,14);
 b.box(x+s*2.71,y+1.39,z-1.98,.23,.22,4.36,brass,14);
 b.box(x+s*2.71,y-.91,z-1.98,.23,.22,4.36,brass,14);
 b.box(x+s*2.71,y-.224,z-3.9,.34,4.71,.33,chestnut,2);
 b.rod([x+s*2.71,y-2.28,z-3.9],[x+s*2.71,y-.91,z-.17],.17,tintBrass(),14);
 }
 b.finish();
 const relief=carvedLetters();
 let map=textureCanvas(1536,512,(ctx,W,H)=>{
 ctx.fillStyle='#560c08';ctx.fillRect(0,0,W,H);ctx.strokeStyle='#8bfbff';ctx.lineWidth=17;ctx.strokeRect(15,15,W-30,H-30);ctx.lineWidth=3;ctx.strokeRect(31,31,W-62,H-62);
 for(let i=0;i<4;i++){
 ctx.save();ctx.translate(i%2?W:0,i>1?H:0);ctx.scale(i%2?-1:1,i>1?-1:1);
 ctx.lineWidth=8;ctx.strokeRect(48,48,49,49);ctx.strokeRect(66,66,53,53);ctx.restore();
 }
 drawBacklight(ctx,W,H,w,h,relief);
 });
 mountLettering(b.g,relief,map,x,y,z+.251,w,h)
}
function tintBrass(){return brass}

function hongya(){
 rng=614;
 // Asymmetric contour based on the supplied riverfront photograph. The left ravine marks a break in the street wall.
 const plan=[
 [-139,-4,17,11,0,2,0],[-120,-2,16,12,0,4,0],
 [-76,-5,13,10,0,1,0],[-58,-2.4,14,12,0,3,0],[-36.57,-4.78,10.41,10.62,0,4,0],
 [-9.16,-7.873,10.486,9.13,0,2,0],[6,-1.5,12,12,0,3,0],[23,-5,12,11,0,2,0],
 [41,-3.64,13.4,10.7,0,3,0],[60,-4,19,11,0,3,0],[77,-4.8,11,10,0,2,0],[113,-6,12,10,0,1,0],
 [128,-3,12,10,0,2,0],[142,-9,10,10,0,1,0],
 [-132,-23,28,11,2,4,0],[-77,-23,20,13,2,3,0],[-55,-22,20,12,3,3,0],[-36.5,-22,13,12,3,3,0],
 [7.97,-19.72,14.76,12.46,2,3,0],[-7.65,-21.6,12.31,10.81,3,2,0],[29,-23.4,15,11.8,2,3,0],[46,-21.2,13.7,11.8,3,4,0],
 [66,-23,22,12,3,4,0],[85,-24,12,12,2,2,0],[120,-26,19,11,3,2,0],[141,-24,16,12,2,2,0],
 [-132,-43,31,13,5,3,1],[-101,-45,23,12,6,2,0],
 [29,-42,18,12,6,1,0],[46,-40,13,12,6,1,0],[63,-42.6,17,12,6,2,0],[83,-42,16,12,5,2,0],[119,-45,18,12,5,2,0],[141,-46,15,13,5,1,0]
 ];
 // Independent deterministic seeds keep the existing lights in the other courts intact
 // whenever a roof is split into more than one house.
 const seeds=[614,2305453694,244330997,2934550482,2466736559,3633078739,95629837,2876822016,3166836257,2234773676,850480843,
 null,null,null,2167360008,3363021856,1654443095,1007206896,34838339,1088365295,1193441127,259244265,1644434844,1171297415,
 null,null,139657020,892588708,null,null,3104504949,1983742556];
 const pairs={
 6:[[.343,-4.332,4.103,8.112,0,4,0,36],[8.287,-1.84,7.472,11.41,0,3,0,6]],
 9:[[55.39,-2.86,10.55,10.42,0,3,0,9],[66.53,-5.74,6.59,10.07,0,4,0,39]],
 16:[[-59.17,-21.38,10.77,11.72,3,3,0,16],[-47.831,-23.372,6.398,11.35,3,2,0,46]],
 20:[[25.3,-22.83,9.104,11.41,2,2,0,20],[34.42,-24.47,4.87,10.775,2,3,0,50]],
 22:[[60.49,-21.87,11.088,12.41,3,3,0,22],[73.15,-24.55,8.089,11.47,3,4,0,52]]
 };
 plan.forEach((v,j)=>{
 if(seeds[j]===null)return;
 rng=seeds[j];
 if(pairs[j])for(let p of pairs[j])wing(...p);else wing(...v,j);
 if(j===4)wing(-38.267,-7.912,6.704,6.833,4,1,0,64);
 if(j===7){
 wing(19.187,-8.338,4.121,6.614,2,1,0,47);
 wing(26.218,-5.943,5.446,8.438,2,2,0,67)
 }
 if(j===8)wing(43.318,-7.267,7.711,6.54,3,1,0,68)
 });
 rng=3649195592;westGate();market();plaque();lanes();riverTerraces();forecourt();riverGateTower();
}


// Two stepped trading houses. Their upper rooms stand on this load-bearing deck instead
// of sending another set of piles down through the public passage.
function steppedTerrace(b,f,x,z,h,w,d,id){
 const seed=rng;rng=17403+id;
 const west=id===7,L=x-w*.5,R=x+w*.5,front=z+2.164,back=z-d-.036;
 const y=h+.076;
 b.box(x,h-.139,(front+back)*.5,w+.546,.429,front-back,ebony,2);
 b.box(x,h-.143,front+.036,w+.716,.297,.246,chestnut,2);
 b.box(x,h-.176,front+.168,w+.627,.064,.077,scale(honey,.154),1);
 const a=west?3:4;
 for(let i=0;i<=a;i++){
 const X=L+i*w/a;
 b.box(X,h-.484,z+.127,.299,.426,4.612,chestnut,2);
 b.rod([X,h-2.612,z-.241],[X,h-.548,front-.176],.237,chestnut,2);
 b.rod([X,h-1.346,z-.277],[X,h-.536,z+1.314],.131,brass,14);
 b.put(pipe,X,h+.493,front-.282,.153,.99,.153,chestnut,2);
 if(i===a||!i){
 b.box(X,h-.523,z+1.55,.216,.163,4.655,brass,14);
 lantern(b,X,h-.519,z+3.822,.476,X)
 }
 emit(X,h+.157,front+.199,[1,.344,.072],5.176,3.437,1);
 }
 for(let end of [L,R]){
 const Z=(front+back)*.5;
 b.box(end,y+1.091,Z,.12,.17,front-back-.31,brass,14);
 b.box(end,y+.373,Z,.122,.08,front-back-.31,chestnut,2);
 for(let i=0;i<16;i++)b.box(end,y+.533,back+.365+i*(front-back-.732)/15,.076,1.11,.12,ebony,2)
 }
 railing(b,f,x,y,front-.124,w+.159,west?0:1);
 if(west){
 lean(b,f,x,h-.521,z+1.151,w+.651,2.437,.542);
 b.box(x,h-.655,z+3.426,w+.473,.223,.26,ebony,2);
 b.box(x,h-.739,z+3.485,w+.221,.045,.196,scale(amber,.163),1);
 for(let i=0;i<3;i++){
 const X=L+.693+i*1.652;
 b.box(X,y+.39,front-1.523,1.406,.801,.562,rgb(0x533e30),2);
 for(let k=0;k<3;k++){
 const dx=X+(k-1)*.419;
 f.put(pipe,dx,y+.557,front-1.513,.162,.91,.174,jade,2);
 f.put(sprayGeometry,dx,y+1.096,front-1.545,1.01,.883,.742,rgb(0x405d37),5,euler(.071,.522*i+.23*k,.197),k)
 }
 }
 // Intermediate door in the gap between the two houses. A long clerestory faces the river.
 let M=22.347;
 b.box(M,y+1.709,-13.125,2.253,3.414,2.854,chestnut,2);
 b.box(M,y+1.583,-11.654,1.629,2.843,.148,scale([.67,.354,.117],.593),15,.617);
 for(let k=-2;k<=2;k++)b.box(M+k*.31,y+1.572,-11.481,.113,2.856,.213,ebony,2);
 b.box(M,y+3.211,-11.551,1.941,.262,.397,brass,14);
 b.box(M,y+.169,-11.391,1.94,.338,.712,stone,12)
 }else{
 const shelfX=L+2.182;
 b.box(shelfX,y+1.623,-10.326,3.866,3.277,6.817,rgb(0x583e2d),13);
 b.box(shelfX,y+1.576,-6.908,3.581,2.334,.219,ebony,2);
 for(let i=0;i<4;i++){
 const X=shelfX+(i-1.5)*.811;
 b.box(X,y+1.652,-6.77,.674,2.057,.163,scale([1,.612,.229],.103+pow(cos(X*3.511),2)*.428),15,X)
 }
 b.box(shelfX,y+3.26,-10.2,4.214,.248,7.437,ebony,2);
 lean(b,f,shelfX,y+3.31,-10.418,4.793,5.041,.753);
 courses(b,f,[shelfX-2.3965,y+3.31,-14.636],[4.793,0,0],[0,.753,4.218],4.793,4.218);
 b.box(shelfX,y+4.117,-10.418,4.887,.232,.243,brass,14);
 for(let s of [-1,1]){
 const xx=shelfX+s*1.945;
 b.ribbon([xx,y+3.35,-14.413],[xx,y+3.35,-5.71],[xx,y+3.985,-10.418],[xx,y+3.985,-10.418],chestnut,2);
 }
 b.box(shelfX,y+3.21,-5.5,4.513,.239,.315,ebony,2);
 for(let s of [-1,1]){
 let X=shelfX+s*1.816;
 b.put(pipe,X,y+1.588,-5.749,.186,3.195,.18,chestnut,2);
 b.rod([X,y+2.362,-5.75],[X-.83*s,y+3.135,-5.651],.117,chestnut,2);
 lantern(b,X,y+3.159,-5.412,.437,s)
 }
 for(let q=0;q<2;q++){
 let X=R-1.531-q*3.212,Z=front-1.843;
 b.put(pipe,X,y+.353,Z,.186,.763,.186,chestnut,2);
 b.put(pipe,X,y+.748,Z,1.172,.096,1.172,ebony,2);
 for(let j=-1;j<=1;j++)caddy(f,X+.302*j,y+.796,Z,.139,.169+.068*abs(j),q*3+j+2);
 for(let s of [-1,1]){
 b.put(pipe,X+.897*s,y+.217,Z,.317,.434,.317,brass,14);
 b.put(pipe,X+.897*s,y+.442,Z,.442,.077,.442,chestnut,2)
 }
 }
 crowd(b,R-5.537,y,front-3.151,.988,.12);
 crowd(b,R-3.821,y,front-3.48,.931,-.436);
 for(let [a,dz,drop] of [[L+.69,.91,.403],[L+5.47,1.54,.54],[R-3.91,.74,.432]]){
 const span=min(a===L+.69?4.27:4.1,R-a+.23);
 lean(b,f,a+span*.5,h-drop,z+1.713,span,1.268+dz*.496,drop+.061)
 }
 }
 rng=seed
}

