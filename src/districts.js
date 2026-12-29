// 5b. The occupied slope extends beyond the original monument.
// Each plot has a tangent surveyed from the triangulated shoreline, an oriented building
// envelope and its own foundation. Rib density, frontage and lighting change continuously.
const belt={lots:[],streets:[],landings:[],retained:[],excludedTrees:0,oldBlocks:0,entries:0,lamps:0,scale:1};
function riverEdge(x,isNorth){return isNorth?north(x):bend(x)}
function riverAddress(x,r,isNorth){return riverEdge(x,isNorth)+(isNorth?1:-1)*r}
function beltFrame(x,r,isNorth=false,heading=null){
 const z=riverAddress(x,r,isNorth),rise=riverEdge(x+5,isNorth)-riverEdge(x-5,isNorth);
 const angle=heading===null?-atan2(rise,10)+(isNorth?PI:0):heading;
 const c=cos(angle),s=sin(angle),q=qy(angle);
 return {x,z,r,isNorth,angle,c,s,q,point:(u,h,v)=>[x+c*u+s*v,h,z-s*u+c*v],local:(X,Z)=>[c*(X-x)-s*(Z-z),s*(X-x)+c*(Z-z)]}
}
function elevationOn(lot,u,v){
 const [x,_,z]=lot.point(u,0,v);return shoreHeight(x,z,!lot.isNorth)
}
function lotDistance(lot,x,z){
 const [u,v]=lot.local(x,z);
 return hypot(max(0,abs(u)-lot.w*.5-.861),max(0,v-2.245,-lot.d-1.13-v))
}
function reservedStreet(x,z,clearance=0){
 for(let t of belt.lots){
 if(abs(t.x-x)>clearance+27||abs(t.z-z)>clearance+29)continue;
 if(lotDistance(t,x,z)<clearance+.001)return true
 }
 return false
}
function envelopesSeparate(a,b,margin=0){
 const ax=a.x+a.s*a.offset,az=a.z+a.c*a.offset;
 const bx=b.x+b.s*b.offset,bz=b.z+b.c*b.offset;
 for(const [x,z] of [[a.c,-a.s],[a.s,a.c],[b.c,-b.s],[b.s,b.c]]){
 const depth=t=>abs(x*t.c-z*t.s)*t.halfX+abs(x*t.s+z*t.c)*t.halfZ;
 if(abs(x*(bx-ax)+z*(bz-az))>=depth(a)+depth(b)+margin)return true
 }
 return false
}
function planDistricts(){
 const prev=rng;rng=326149;
 const lanes=[ // signed x range, cross-bank distance and typical house width
 [-150.33,-487,3.44,13.8],[-155.49,-451,22.4,16.85],
 [-152.66,-496,44.98,18.16],[-159.45,-418,69.23,17.18],
 [215.4,489,3.73,14.37],[216.2,472,23.82,16.55],
 [246.7,497,44.36,18.03],[218.32,419,69.4,18.83],
 [-318,148,4.8,17.34],[209,489,5.4,19.6]
 ];
 for(let [row,[start,end,offset,baseWidth]] of lanes.entries()){
 const across=row>=8,slope=across?0:row%4,sign=Math.sign(end-start);
 let d=start,index=0;
 while((end-d)*sign>11){
 const width=baseWidth*random(.752,1.359);
 let x=d+sign*width*.5,dist=abs(x),reach=across?abs(x-127):max(0,dist-(x>0?186:150));
 const grain=1-smooth(0,across?425:322,reach+.51*slope*22);
 const quality=(.16+.84*grain)*(across?.684:1);
 let depth=across?random(8.5,12.4):slope===0?random(7.66,10.56):random(7.43,11.91);
 let r=offset+random(-.53,slope?4.46:2.81);
 let group=index+1;index++;
 let gap=group%4===0?random(6.3,11.71):random(2.24,4.15);
 if(group===1&&!across&&slope===0)gap=2.582;
 if((group>1||across)&&random()<(.146+.32*(1-grain)+.059*slope)*(across?1.2:.674)){
 d+=sign*(width*.51+gap);continue
 }
 if((end-x)*sign<width*.5-2.12)break;
 const atLink=row===4&&group===1;
 let t=beltFrame(atLink?x-1.387:x,r,across);
 let affinity=across?.127:max(.04,(1-smooth(0,207,reach))*(1-.19*slope));
 let style=(random()<.69*affinity&&slope<3)?'timber':random()<.51?'brick':random()<.52?'apartment':'studio';
 if(!across&&slope===0&&group===1)style='timber';
 if(!across&&slope===2&&group===1)style='brick';
 if(across)style=group%3===1?'studio':'brick';
 let stories=across?pick(1,2,2,3):slope===0?pick(2,3,3,4):slope===1?pick(2,3,4,4,5):pick(3,4,5,5,6);
 if(!across&&group===1&&slope===0)stories=x<0?4:3;
 if(!across&&slope===3&&group%3===0)stories+=2;
 if(style==='timber')stories=min(stories,4);
 let rate=(.13+.87*pow(quality,1.34))*(across?.73:slope===0?1.05:.953);
 let w=width-.294;
 if(atLink){w+=2.774;stories=21;style='apartment';t.bridgeNeighbour=true}
 const back=depth+1.18,front=2.518;
 Object.assign(t,{row,w,d:depth,slope,quality,affinity,style,stories,rate,group,
 offset:(front-back)*.5,halfX:w*.5+.92,halfZ:(front+back)*.5,
 profile:random(),seed:floor(random(11,200000127)),address:belt.lots.length});
 if(belt.lots.some(a=>!envelopesSeparate(t,a,.169))){d+=sign*(width+gap);continue}
 let low=Infinity,high=-Infinity,street=-Infinity;
 for(let ix=0;ix<=8;ix++)for(let iz=0;iz<=6;iz++){
 let u=w*(ix/8-.5),v=-depth*iz/6;
 const y=elevationOn(t,u,v);
 low=min(low,y);high=max(high,y);if(!iz)street=max(street,y)
 }
 const floorHeight=(style==='timber'?3.68:3.34)+random(-.163,.216);
 const foot=street+.175;
 const under=max(1,ceil((high+.27-foot)/3.758));
 const retail=foot+under*3.78;
 const roof=retail+stories*floorHeight;
 Object.assign(t,{low,high,foot,under,retail,roof,floorHeight,bottom:low-2.69});
 belt.lots.push(t);d+=sign*(width+gap)
 }
 }
 rng=prev
}
class StreetBuilder{
 constructor(b,t){this.b=b;this.t=t}
 p(x,y,z){return this.t.point(x,y,z)}
 put(shape,x,y,z,w,h,d,c,k=0,q=ident,a=0,v=0){
 const tr=this.t.q.clone().multiply(q);
 return this.b.put(shape,...this.p(x,y,z),w,h,d,c,k,tr,a,v)
 }
 box(x,y,z,w,h,d,c,k=0,a=0,v=0,q=ident){return this.put(cube,x,y,z,w,h,d,c,k,q,a,v)}
 rod(a,b,w,c,k=0,d=w,shape=cube,p=0,r=0){this.b.rod(this.p(...a),this.p(...b),w,c,k,d,shape,p,r)}
 ribbon(a,b,c,d,color,k=0,p=0,r=0,uv){this.b.ribbon(...[a,b,c,d].map(q=>this.p(...q)),color,k,p,r,uv)}
 lamp(x,y,z,color,power,radius,axis=0){emit(...this.p(x,y,z),color,power,radius,axis);belt.lamps++}
}
const districtWood=rgb(0x573326),districtIron=rgb(0x313540),districtStone=rgb(0x645953);
const warmShop=[.91,.517,.239],coldShop=[.319,.637,.846],teaLight=[1.12,.379,.054];
function districtRoof(b,t,y,w,d,hip){
 const a=w*.5+.736,front=1.978,back=-d-.597;
 const depth=(front-back)*.5,midZ=front-depth,rise=min(w*.174,3.16)+.163;
 const ridge=hip?max(.587,a-depth*.65):a-.063;
 const color=rgb(pick(0x484245,0x434044,0x47434a,0x3b3a40));
 const eave=t.rate*(.314+1.221*t.affinity)*(t.style==='timber'?1:.602);
 const n=max(8,round((a*2)/(.48+.55*(1-t.quality))));
 const profile=(u,v,s,dy=0)=>{
 let end=s*depth*(1-v);
 return [u*mix(a,ridge,v),y+rise*(v*.482+.518*v*v)+dy+pow(abs(u),5)*sqJS(1-v)*(hip?.673:.183),midZ+end]
 };
 for(let s of [-1,1]){
 for(let j=0;j<3;j++){
 const v=j/3,q=(j+1)/3;
 for(let i=0;i<n;i++){
 let u=2*i/n-1,U=2*(i+1)/n-1;
 b.ribbon(profile(u,v,s),profile(U,v,s),profile(U,q,s),profile(u,q,s),color,37,eave*(s===1?1:.56),t.profile,[i,v*10,i+1,v*10,i+1,q*10,i,q*10]);
 if(i%2===0&&t.quality>.552)b.rod(profile(u,v,s,.045),profile(u,q,s,.045),.096,scale(color,1.45),38,.105,pipe,.186,t.profile);
 if(j===0){
 b.rod(profile(u,0,s,-.096),profile(U,0,s,-.096),.184,districtWood,38);
 if(s>0||t.quality>.516)b.rod(profile(u,0,s,-.027),profile(U,0,s,-.027),.072,scale(amber,eave*(s>0?.92:.38)),1);
 if(t.quality>.712)b.put(globe,...profile(u,0,s,.015),.143,.133,.147,brass,14)
 }
 }
 }
 for(let edge of [-1,1]){
 for(let j=0;j<3;j++){
 let A=profile(edge,j/3,s),B=profile(edge,(j+1)/3,s);
 const anchor=[edge*(w*.5-.029),y-.128,midZ];
 b.ribbon(A,B,anchor,anchor,districtWood,38,.227,t.profile);
 b.rod(A,B,.213,districtWood,38);
 if(s===1)b.rod(offset(A,0,.118,0),offset(B,0,.118,0),.066,scale(amber,eave*.813),1)
 }
 }
 }
 b.box(0,y+rise+.083,midZ,2*ridge+.248,.241,.244,districtWood,38);
 b.box(0,y+rise+.202,midZ,2*ridge+.288,.081,.099,scale(honey,.52*eave),1);
 for(let end of [-1,1]){
 const a=[end*ridge,y+rise+.122,midZ],c=offset(a,.42*end,hip?.633:.19,0);
 b.rod(a,c,.184,districtWood,38);
 if(hip)b.rod(offset(a,0,.119,0),offset(c,0,.119,0),.056,scale(amber,.764*eave),1)
 }
}
function districtWalkup(b,t){
 const w=t.w,d=t.d,y=t.foot,under=t.under;
 // A single embedded plinth, a sheltered strip, and real shop reveals on the front.
 const idx=b.box(0,(t.retail+t.bottom)*.5,-d*.5-.276,w,t.retail-t.bottom,d-.552,districtStone,38,.029,t.profile);
 t.seat={object:b.b.g,index:idx};
 b.box(0,y-.196,.35,w+.446,.388,2.644,rgb(0x80736b),12);
 b.box(0,y-.336,.148,w-.163,.701,2.047,districtStone,38);
 // The facing road meets each plinth via its own steps, following the bend instead of a rectangular platform.
 let nose=1.531;
 const count=ceil(w/4),width=w/count;
 const open=(!t.slope||t.slope===1||t.quality>.433)&&t.profile>.116;
 for(let j=0;j<under;j++){
 const Y=y+j*3.78;
 b.box(0,Y+3.574,.227,w+.372,.414,2.393,districtStone,38,.091,t.profile);
 for(let i=0;i<count;i++){
 const X=-w*.5+width*(i+.5),heat=t.rate*random(.34,1.229)*(.86+.24*(j===0));
 const lit=open&&random()<(j===0?.89:.612);
 const light=pick(coldShop,warmShop,warmShop,teaLight);
 b.box(X-width*.5+.082,Y+1.754,.042,.224,3.578,1.36,districtStone,38,.083,t.profile);
 b.box(X,Y+1.689,-.342,width-.285,3.382,.441,districtIron,38,.022,t.profile);
 if(lit){
 b.put(sheet,X,Y+1.575,.034,width-.361,2.58,1,scale(light,heat*.476),23,ident,pick(8,10,11,13),heat*.747);
 for(let l of [-1,0,1])b.box(X+(width-.312)*l*.292,Y+1.608,.039,.074,2.716,.446,districtIron,38);
 b.box(X,Y+.686,.041,width-.279,.116,.459,brass,14);
 b.box(X,Y+2.647,.026,width-.198,.084,.426,districtWood,38);
 b.box(X,Y+3.125,.123,width-.133,.436,1.037,districtWood,38);
 b.box(X,Y+3.082,.667,width*random(.447,.843),.117,.089,scale(light,heat*1.47),1);
 if(t.quality>.348){
 b.box(X,Y+2.872,.733,width-.102,.139,1.488,rgb(pick(0x763429,0x684732,0x234842)),38,.089,t.profile,euler(.159,0,0));
 b.box(X,Y+2.721,1.471,width-.095,.194,.104,scale(light,heat*.187),1);
 b.lamp(X,Y+2.61,1.351,light,12.62*heat,4.291,-1)
 }
 }else{
 b.box(X,Y+1.644,-.095,width-.295,2.816,.167,rgb(0x463c38),38,.062,t.profile);
 if(t.quality>.47)for(let k=0;k<7;k++)b.box(X,Y+.467+k*.387,.021,width-.352,.078,.104,districtIron,38)
 }
 if(t.quality>.479){
 b.put(pipe,X-width*.5+.129,Y+1.791,1.199,.198,3.593,.198,districtWood,38);
 b.rod([X-width*.5+.127,Y+2.55,1.193],[X-width*.5+.536,Y+3.493,.913],.15,districtWood,38);
 }
 }
 b.box(w*.5-.074,Y+1.769,.04,.217,3.578,1.349,districtStone,38,.08,t.profile);
 if(j>0)b.box(0,Y+.621,1.216,w-.112,.152,.146,brass,14)
 }
 if(t.slope===0){
 const land=elevationOn(t,0,nose+.543),rise=max(.01,y-land),n=max(1,ceil(rise/.185));
 for(let i=0;i<n;i++){
 const Z=nose+(i+.5)*.81/n;
 b.box(0,y-i*rise/n-.214,Z, min(w-.33,3.69),.418,.81/n+.008,stone,12)
 }
 }
}

function districtFlatRoof(b,t,y,w,d,col){
 const H=y+.233,L=-d*.5;
 b.box(0,y-.034,L,w+.721,.451,d+.766,districtStone,38,.037,t.profile);
 for(let side of [-1,1]){
 b.box(0,H+.261,L+side*(d*.5+.164),w+.505,.713,.226,col,38,.077,t.profile);
 b.box(side*(w*.5+.157),H+.26,L,.234,.723,d+.199,col,38,.092,t.profile)
 }
 const sign=t.profile<.41?1:-1;
 const X=sign*w*.225;
 b.box(X,H+1.276,L-.64,w*.298,2.665,d*.361,col,38,.157,t.profile);
 b.box(X,H+2.62,L-.64,w*.317,.17,d*.397,stone,12);
 const doorZ=L-.64+d*.1805+.03;
 b.box(X,H+1.132,doorZ,1.05,2.358,.132,ebony,2);
 b.box(X+.27,H+1.513,doorZ+.093,.089,.13,.116,brass,14);
 if(t.quality>.38){
 const Z=L+.156;
 if(t.style==='brick'){
 b.put(pipe,-X,H+.619,Z,2.061,1.424,2.061,stone,12);
 b.put(pipe,-X,H+1.554,Z,1.613,.858,1.613,rgb(0x808087),9);
 for(let k=0;k<3;k++)b.put(pipe,-X,H+1.274+k*.34,Z,1.647,.047,1.647,districtIron,9)
 }else{
 for(let k=0;k<2;k++){
 let a=-X+k*1.273-1.011;
 b.box(a,H+.462,Z,1.172,1.023,1.483,stone,12);
 b.put(pipe,a,H+1.008,Z,.906,.103,.906,districtIron,9);
 b.put(pipe,a,H+1.061,Z,.173,.117,.173,stone,9)
 }
 }
 b.box(X-w*.113,H+3.457,L-.791,.086,1.55,.086,brass,14);
 b.box(X-w*.113,H+4.106,L-.791,1.031,.097,.116,districtIron,9);
 for(let k=0;k<3;k++)b.box(X-w*.113+(k-1)*.37,H+4.144,L-.791,.064,.067,.754,stone,9);
 }
 const tint=pick(coldShop,warmShop);
 if(t.profile>.468)b.lamp(X,H+1.812,L+.22*d,tint,t.rate*12.42,4.117,-1);
 if(t.quality>.553&&t.profile>.294){
 const len=w*.272;
 b.box(-X,H+.419,L+d*.286,len,.979,.77,districtStone,38);
 for(let j=-1;j<=1;j++){
 let bx=-X+j*len*.263;
 b.put(pipe,bx,H+1.276,L+d*.287,.097,.916,.094,chestnut,2);
 for(let k=0;k<3;k++)b.put(sprayGeometry,bx,H+1.785,L+d*.286,1.942,2.131,1.972,rgb(0x4a7742),5,euler(-.46,j+2.26*k,.35),k)
 }
 }
}
function steppedHouse(b,t){
 const {retail:y,w,d,stories,floorHeight:h,rate,quality:q,profile:seed}=t;
 const timber=t.style==='timber',brick=t.style==='brick',studio=t.style==='studio',flat=studio||t.style==='apartment';
 const plaster=rgb(timber?pick(0x9c6244,0x794635,0x986439):brick?pick(0x804539,0x856357,0x775247,0x646056):pick(0x757077,0x747989,0x827363,0x737781));
 const rail=timber?chestnut:brick?rgb(0x4e3933):districtIron;
 const width=w-.413,depth=d-.25,high=h*stories,Z=-.893;
 const bodySeed=t.profile*.954+.036;
 b.box(0,y+high*.5,(Z-depth)*.5,width,high,depth+Z,plaster,38,rate,bodySeed);
 const steps=max(3,round(width/(timber?3.229:studio?3.656:3.113))),bay=(width-.231)/steps;
 const handed=t.profile<.479?-1:1;
 for(let level=0;level<stories;level++){
 const Y=y+h*level;
 const terrace=timber||((level+floor(seed*12))%3===0)||(!studio&&level===0);
 const ledge=terrace?1.364:.398;
 b.box(0,Y+.058,Z+ledge*.5-.115,width+.224,.361,ledge+.354,districtStone,38,.062,seed);
 if(terrace){
 b.box(0,Y+1.231,Z+ledge-.08,width+.141,.09,.082,rail,38,rate,seed);
 b.box(0,Y+.521,Z+ledge-.066,width+.161,.073,.072,rail,38);
 const count=round(w/(q>.55?.66:1.193));
 for(let k=0;k<=count;k++)b.box(width*(k/count-.5),Y+.733,Z+ledge-.066,.065,1.114,.069,rail,38);
 if(timber&&level===0||q>.835&&level===stories-1){
 b.box(0,Y+.014,Z+ledge+.041,width,.053,.063,scale(honey,.121*rate),1)
 }
 }
 for(let i=0;i<steps;i++){
 let X=bay*(i+(1-steps)*.5);
 const reveal=Z+.077;
 const a=(i+floor(seed*17))%4;
 const occupied=random()<(timber?.49:brick?.37:.267);
 const broad=studio||a!==0;
 let winW=bay*(studio?.904:broad?.708:.547);
 let wh=h*(studio?.706:timber?.598:a===0?.49:.545),cy=Y+h*.531;
 const color=occupied?pick([.647,.732,.865],[1.,.465,.138],[.952,.672,.307],[.781,.343,.107]):[.067,.077,.112];
 const pane=scale(color,(occupied?random(.106,.638):random(.024,.147))*rate);
 b.box(X,cy,reveal,winW+.223,wh+.207,.208,rail,38,rate,seed);
 b.box(X,cy,reveal+.113,winW,wh,.129,pane,15,random());
 if(q>.306||timber){
 const line=timber?3:studio?2:1;
 for(let j=0;j<line;j++)b.box(X+winW*((j+1)/(line+1)-.5),cy,reveal+.179,.059,wh+.07,.111,rail,38);
 b.box(X,cy+wh*.247,reveal+.193,winW+.046,.064,.091,rail,38);
 b.box(X,cy-wh*.5-.087,reveal+.14,winW+.317,.136,.495,stone,12)
 }
 if(!timber&&a===0&&q>.592){
 let ax=X+bay*.328;
 b.box(ax,Y+.757,reveal+.249,.781,.557,.47,rgb(0x928c83),12);
 b.put(pipe,ax,Y+.757,reveal+.499,.41,.051,.41,districtIron,9,euler(PI/2,0,0));
 for(let k=-1;k<=1;k++)b.box(ax,Y+.757+k*.112,reveal+.541,.411,.026,.038,stone,9);
 }
 if(timber){
 const post=X-bay*.5;
 b.box(post,Y+h*.5,Z+.124,.172,h,.255,districtWood,2);
 b.put(pipe,post,Y+h*.5,Z+.832,.213,h,.213,chestnut,2);
 b.box(X,Y+h-.324,Z+.677,bay+.073,.229,1.626,districtWood,2);
 for(let s of [-1,1])b.rod([post,Y+h-1.094,Z+.822],[post+s*.562,Y+h-.351,Z+.822],.125,chestnut,2);
 if(i===1&&level===stories-1||i===steps-1&&level===0){
 b.box(X,Y+h-.388,Z+1.062,.092,.102,.88,brass,14);
 b.put(silkBody,X,Y+h-.744,Z+1.389,.417,.57,.417,scale([1.721,.038,.008],rate),11);
 b.put(pipe,X,Y+h-.514,Z+1.389,.163,.275,.163,brass,14);
 b.put(pipe,X,Y+h-1.117,Z+1.389,.082,.216,.081,scale(vermilion,.344*rate),1);
 }
 }else if(brick||studio)b.box(X-bay*.5,Y+h*.5,Z+.165,.184,h,.393,plaster,38,rate,seed);
 if(occupied&&q>.462&&i%2===1)b.lamp(X,Y+h-.677,Z+.572,color,rate*4.245,3.922,-1)
 }
 if(timber)b.put(pipe,(width-.231)*.5,Y+h*.5,Z+.832,.21,h,.21,chestnut,2);
 // Return facade, normally oblique to the water.
 for(let side of [-1,1]){
 const along=ceil(depth/3.24);
 for(let i=0;i<along-1;i++){
 const zz=-2.196-(depth-2.023)*(i+.028)/along;
 const light=random()<.267;
 let H=Y+h*.548;
 b.box(side*(width*.5+.061),H,zz,.203,1.743,1.487,rail,38,.05);
 b.box(side*(width*.5+.184),H,zz,.131,1.54,1.306,scale(pick(warmShop,coldShop),rate*(light?.275:.004)),15,random());
 if(q>.521)b.box(side*(width*.5+.266),H,zz,.123,1.54,.084,rail,38)
 }
 b.box(side*(width*.5+.046),Y+.042,Z-depth*.454,.167,.268,depth-.647,districtStone,38);
 b.put(pipe,side*(width*.5+.132),Y+h*.5,-depth+.125,.098,h+.174,.094,districtIron,14)
 }
 // A second face on the uphill lane keeps reverse aerial views lit.
 for(let k=0;k<steps;k++){
 const X=bay*(k+(1-steps)*.5);
 const val=random()<(level%2?.346:.229)?.43:.012;
 b.box(X,Y+h*.519,-depth-.078,bay*.661,1.711,.207,rail,38,.062);
 b.box(X,Y+h*.52,-depth-.197,bay*.589,1.581,.157,scale(pick(warmShop,coldShop),val*rate),15,random());
 if(q>.47)b.box(X,Y+h*.518,-depth-.272,.077,1.63,.104,rail,38)
 }
 if(timber&&level%2===1||q>.42&&level===0)for(let s of [-1,1])b.lamp(s*w*.418,Y+.619,.78,warmShop,15.68*rate,5.11,1)
 }
 if(timber||brick&&t.profile<.681){
 b.box(0,y+high-.097,-d*.5,w+.31,.362,d+.261,rail,38,.24,seed);
 districtRoof(b,t,y+high+.026,w,d,timber&&t.profile<.75)
 }else districtFlatRoof(b,t,y+high,w,d,plaster)
}
function extendedDistricts(){
 const prev=rng;
 const sectors=new Map();
 for(let t of belt.lots){
 const key=(t.isNorth?'江北':'渝中')+Math.floor(t.x/128);
 let group=sectors.get(key);
 if(!group){group=new Batch('沿坡街坊 '+key);sectors.set(key,group)}
 const b=new StreetBuilder(group,t);
 rng=t.seed;
 districtWalkup(b,t);
 if(t.bridgeNeighbour)bridgeFlats(b,t);
 else{steppedHouse(b,t);highStreetDetails(b,t)}
 }
 for(let batch of sectors.values())batch.finish();
 rng=prev
}
