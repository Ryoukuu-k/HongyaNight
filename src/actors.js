// Close pedestrians use a small, shared library of sculpted profiles. Local coordinates
// are in metres for the 1.71 m reference pose; skeletonPose keeps every part in phase.
function turnedProfile(rings,n=20,adjust=null){
 const g=new T.BufferGeometry(),points=[],faces=[],uv=[];
 for(let i=0;i<rings.length;i++){
 const [y,rx,rz,oz=0]=rings[i];
 for(let j=0;j<n;j++){
 let a=tau*j/n,v=[rx*sin(a),y,oz+rz*cos(a)];
 points.push(...(adjust?adjust(v,a,i):v));uv.push(j/n,i/(rings.length-1));
 if(i>0){
 const k=(i-1)*n+j,h=(i-1)*n+(j+1)%n;
 faces.push(k,h,k+n,k+n,h,h+n)
 }
 }
 }
 let base=n*(rings.length-1);
 for(let j=1;j<n-1;j++)faces.push(0,j+1,j,base,base+j,base+j+1);
 g.setAttribute('position',new T.Float32BufferAttribute(points,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces);g.computeVertexNormals();
 return g
}
const jaw=turnedProfile([
 [-.109,.024,.031,.036],[-.094,.048,.06,.022],[-.067,.065,.081,.011],[-.026,.079,.095,.004],
 [-.006,.081,.091,.005],[.021,.084,.096,.001],[.056,.081,.092,-.006],[.088,.065,.068,-.01],[.109,.034,.04,-.01],[.116,.008,.012,-.009]
],22,([x,y,z],a,i)=>{
 if(cos(a)>.57){
 const orbit=exp(-sqJS((abs(x)-.033)/.02)-sqJS((y-.002)/.018));
 z-=orbit*.007;z+=exp(-sqJS(x/.01)-sqJS((y+.014)/.039))*.006
 }
 return [x,y,z]
});
const coiffure=Array.from({length:3},(_,k)=>turnedProfile([
 [-.061,.081,.093,-.014],[-.023,.089,.107,-.014],[.041,.094,.11,-.012],[.092,.083,.094,-.018],[.121,.061,.073,-.015],[.136,.031,.039,-.014],[.14,.006,.009,-.011]
],22,([x,y,z],a,i)=>{
 let t=smooth(-.053,.682,cos(a)),bang=.009*cos(a*9+k*1.34)+.009*sin(2*a+k);
 if(i<3)y+=(t*(.124+bang)-.018+.013*cos(a*3))*(1-i*.358);
 if(k===2&&i<3)y-=.037*(1-t)*(1-i/3);
 if(k===0){x+=.017*smooth(.015,.131,y);y-=.015*smooth(.041,.15,y)}
 return [x,y,z]
}));
const paddedJacket=turnedProfile([
 [.864,.167,.118],[.874,.182,.137],[.93,.194,.139],[1.016,.18,.129],[1.031,.176,.125],[1.052,.18,.137],
 [1.161,.181,.134],[1.177,.173,.128],[1.19,.182,.137],[1.295,.188,.132],[1.31,.184,.121],
 [1.327,.199,.129],[1.384,.207,.126],[1.432,.181,.111],[1.462,.122,.096],[1.469,.085,.081]
],18);
const longCoat=turnedProfile([[.699,.21,.154],[.726,.212,.155],[.913,.185,.14],[1.124,.151,.124],[1.21,.163,.117],[1.369,.192,.132],[1.422,.166,.122],[1.455,.117,.083]],18);
const capCrown=turnedProfile([[.033,.089,.119],[.053,.097,.124],[.072,.098,.125],[.074,.091,.114],[.116,.079,.096],[.148,.048,.061],[.157,.012,.013]],18);
const tailoredLimb=turnedProfile([[-.511,.415,.397],[-.43,.44,.47],[-.07,.54,.538],[.221,.524,.531],[.41,.476,.48],[.492,.307,.357],[.52,.083,.112]],10);
const shoeLast=turnedProfile([[0,.051,.119,.041],[.024,.059,.124,.046],[.046,.062,.122,.046],[.072,.061,.108,.038],[.093,.056,.075,.009],[.117,.051,.059,-.004]],14);
shoeLast.userData.isFootwear=true;
function portrait(b,P,q,hip,size,coat,pants,hair,skin,style,arms,bag,ell,limb){
 const skinTone=scale(skin,.78+.29*style),ink=rgb(0x422e29);
 const mesh=(shape,p,c,finish=0)=>b.put(shape,...P(...p),size,size,size,c,28,q,0,finish);
 const origin=[hip,1.591,.056];
 mesh(style>.668?longCoat:paddedJacket,[hip,0,.012],coat,1);
 ell(hip,1.467,.038,.114,.174,.123,skinTone);
 mesh(jaw,origin,skinTone,2);mesh(coiffure[floor(style*3)],origin,hair,3);
 if(style>.761){
 ell(hip,1.5,-.032,.169,.327,.123,hair);
 if(style>.9)ell(hip,1.615,-.091,.109,.115,.101,hair)
 }
 if(style<.193)mesh(capCrown,origin,scale(pants,1.4),1);
 for(let s of [-1,1]){
 ell(hip+.08*s,1.571,.036,.023,.053,.035,skinTone);
 ell(hip+.032*s,1.591,.142,.021,.008,.008,ink);
 ell(hip+.033*s,1.605,.143,.033,.006,.009,hair);
 if(style>.423&&style<.572){
 ell(hip+.034*s,1.591,.149,.052,.029,.008,rgb(0x4f4242));
 limb([hip+.056*s,1.593,.146],[hip+.082*s,1.595,.037],.004,hair)
 }
 }
 ell(hip,1.575,.154,.022,.048,.025,skinTone);
 ell(hip,1.555,.154,.031,.018,.023,skinTone);
 ell(hip,1.534,.147,.041,.006,.009,rgb(0x7d3832));
 let collar=style<.32?rgb(0x63372a):scale(coat,1.43);
 ell(hip,1.443,-.028,.305,.134,.24,scale(coat,.72));
 ell(hip,1.442,.053,.22,.069,.16,collar);
 if(style>.67)ell(hip-.04,1.299,.142,.077,.299,.048,collar);
 if(!b.velocity){
 // Knit caps, rain hoods and winter scarves use the same local frame as
 // the moving shoulders. Preserve sight lines above the eyes.
 if(style<.164){
 const cloth=scale(coat,1.81);
 ell(hip,1.693,.031,.227,.089,.226,cloth);
 ell(hip,1.761,.016,.066,.071,.071,scale(collar,1.683))
 }else if(style<.341){
 ell(hip,1.436,-.039,.376,.181,.253,scale(coat,1.321));
 const terracotta=style<.223?rgb(0xa55536):rgb(0x45637a);
 ell(hip,1.453,.064,.276,.108,.23,terracotta);
 limb([hip+.058,1.44,.142],[hip+.086,1.101,.156],.064,terracotta)
 }else if(style>.824){
 ell(hip,1.434,-.018,.348,.131,.261,scale(coat,1.321));
 ell(hip+.075,1.626,-.09,.096,.101,.141,hair);
 }
 }
 const top=style>.668?.834:.902;
 limb([hip,top,.146],[hip,1.409,.134],.012,scale(pants,1.62));
 for(let k=0;k<4;k++)ell(hip+.018,top+.06+.119*k,.151,.014,.014,.011,brass);
 if(bag){
 ell(hip,1.208,-.161,.309,.447,.173,pants);ell(hip,1.129,-.234,.231,.189,.075,scale(pants,1.3));
 for(let s of [-1,1]){
 limb([hip+s*.133,1.391,-.136],[hip+s*.12,1.458,.049],.045,pants);
 limb([hip+s*.12,1.458,.049],[hip+s*.107,1.163,.11],.042,pants)
 }
 }
}

