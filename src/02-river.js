// 2. River, cut stone quays, wooded scarps and the waterfall
function bend(x){return smooth(154,820,abs(x))*(79*sin(x*.00363)+51*sin(x*.0022-1.)+9*sin(x*.012))}
function north(x){return 692+sin(x*.006)*57+cos(x*.013)*19+85*sin(x*.0023)}
function ground(x,r,south=true){
 let a=south?smooth(149,245,abs(x)):1;
 let h=south?8.2:2.4;
 let steps=south?9*smooth(14,20,r)+9*smooth(31,37,r)+12*smooth(44,51,r)+18*smooth(76,106,r):14*smooth(1,78,r);
 let rolling=(13+8*cos(x*.014)+5*sin(x*.047))*smooth(2,80,r)*a;
 let back=smooth(80,360,r)*(32+22*cos(.007*x+.013*r)+11*sin(.024*x+.02*r)+9*sin(.052*x-.015*r));
 let peaks=smooth(380,1240,r)*(89+85*cos(x*.004-r*.003)+51*sin(x*.012+.007*r)+18*sin(x*.048+r*.024));
 let hill=h+steps+rolling+back+peaks;
 // Blend the portal approaches into the hill. Keep the deck clear until it passes the portal's back wall.
 let q=abs(x-178),inside=1-smooth(19,37,q);
 if(south){
 let softened=h+smooth(0,89,r)*(54+7*sin(x*.023)+9*sin(x*.047+r*.033)+7*sin(x*.067-r*.059))+back+peaks;
 hill=mix(hill,softened,smooth(150,238,abs(x)));
 if(r>=0){
 let road=h+smooth(0,99,r)*46+smooth(106,121,r)*34+back;
 hill=mix(hill,road,inside*(1-smooth(135,198,r)));
 }
 }else{
 let z=north(x)+r;
 hill=mix(hill,2.4+smooth(0,97,r)*42+smooth(866,895,z)*39,inside*(1-smooth(906,994,z)));
 }
 if(south&&r<45){let v=(1-smooth(7.9,12.14,abs(x-97.22)))*(1-smooth(37,45,r)); hill=mix(hill,min(hill,7.99+max(0,r-1.2)*.295),v)}
 if(south&&r<=19.68&&x>=6&&x<=41)hill=min(hill,8.2);
 return hill;
}
function riverMaterial(){
 return new T.ShaderMaterial({uniforms:{...U,walkSources:{value:Array.from({length:8},()=>new T.Vector4(0,0,0,0))},walkTints:{value:Array.from({length:8},()=>V())},reflection:{value:mirror.texture},refDepth:{value:mirror.depthTexture},refClip:{value:new T.Vector2(.65,6600)},mirrorVP:{value:new T.Matrix4()}},
 vertexShader:`
 uniform mat4 mirrorVP;varying vec4 proj;varying vec3 P;
 void main(){P=(modelMatrix*vec4(position,1.)).xyz;proj=mirrorVP*vec4(P,1.);gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
 fragmentShader:chunks+`
 uniform sampler2D reflection,refDepth;uniform vec2 refClip;
 uniform vec4 walkSources[8];uniform vec3 walkTints[8];
 uniform mat4 mirrorVP;uniform vec4 launch;varying vec3 P;varying vec4 proj;
 vec2 field(vec2 p,float time){
 mat2 r=mat2(.978,.207,-.207,.978);
 vec2 t=vec2(time,-time*.54);
 vec2 fine=(texture2D(grain,(p*vec2(.72,2.67)+t*.78)/512.).rg-.5);
 fine+=.57*(texture2D(grain,((p*r)*vec2(1.4,5.3)-t*.91)/512.).br-.5);
 vec2 swell=texture2D(grain,(p*vec2(.155,.47)-t*.17)/512.).ab-.5;
 vec2 large=texture2D(grain,(r*p*.069+t*.052)/512.).rg-.5;
 return .4*fine+.46*swell+.23*large;
 }
 void main(){
 vec3 V=normalize(cameraPosition-P);float dist=distance(P,cameraPosition);
 vec2 p=P.xz;
 vec2 slope=field(p,clockTime);slope+=.22*field(p*1.78+.73,clockTime*1.7);
 vec2 local=mat2(launch.z,launch.w,-launch.w,launch.z)*(p-launch.xy);
 float trail=1.-smoothstep(12.,72.,-local.x);
 float width=3.15+max(.0,8.-local.x)*.174;
 float wash=exp(-abs(abs(local.y)-width)*.97)*trail*(1.-smoothstep(8.,14.,local.x));
 float wake=wash+.49*trail*(1.-smoothstep(.0,5.,abs(local.y)))*(1.-smoothstep(-18.,-14.,local.x));
 slope+=wake*(texture2D(grain,(local*vec2(1.63,1.43)-clockTime*.53)/512.).rg-.5);
 vec2 pier=p-vec2(178.,164.);
 float damp=exp(-max(length(pier*vec2(.74,1.))-11.,0.)*.24);
 slope+=damp*sin(length(pier)*3.9-clockTime*2.35)*normalize(pier+.003)*.19;
 vec3 N=normalize(vec3(slope.x*.124,1.,slope.y*.177));
 float fr=.021+.979*pow(1.-sat(dot(V,N)),5.);
 vec2 uv=proj.xy/proj.w*.5+.5;
 vec2 lateral=normalize(vec2(V.z,-V.x)+.0001);
 // Ray starting at the water facet, reflected along its local normal. Estimate the
 // available path to the first opaque surface in the mirror camera's depth buffer.
 float mirrorZ=texture2D(refDepth,uv).x;
 float sceneZ=refClip.x*refClip.y/(refClip.y-(refClip.y-refClip.x)*mirrorZ);
 vec3 dir=reflect(-V,N);
 vec4 slopeVP=mirrorVP*vec4(dir,0.);
 float span=clamp((sceneZ-proj.w)/max(.065,slopeVP.w),.004,3.2*proj.w);
 vec4 hit=proj+span*slopeVP;
 vec2 optical=hit.xy/max(.0001,hit.w)*.5+.5-uv;
 vec2 fineWave=vec2(dot(slope,lateral)*.014,dot(slope,V.xz)*.108);
 vec2 bound=vec2(.046,.108);
 vec2 warp=bound*tanh((optical*.842+fineWave*.498)/bound);
 warp*=1.-smoothstep(428.,1370.,dist);
 vec3 refl=vec3(0.);
 for(int i=-3;i<=3;i++){
 vec2 q=uv+warp+vec2(.000143,.001148)*float(i)*(1.+.47*abs(slope.y));
 refl+=texture2D(reflection,clamp(q,vec2(.001),vec2(.999))).rgb*(4.-abs(float(i)))/16.;
 }
 float glitter=pow(sat(dot(N,normalize(vec3(-.18,1.,-.12)))),52.);
 vec3 c=(vec3(.0013,.0051,.012)+glitter*vec3(.002,.005,.009))*(.86+slope.y*.41);
 c+=refl*(.65+1.52*fr)*vec3(.93,.967,1.);
 c+=vec3(.047,.009,.00063)*radiant(P);
 // Low water under the overhanging esplanade receives little skylight.
 // Leave the strongest glints outside that diffuse shadow.
 float fromQuay=p.y-bankOffset(p.x);
 float overhang=(1.-smoothstep(38.,58.,fromQuay))*(1.-smoothstep(95.,275.,abs(p.x)));
 float ambient=1.-smoothstep(.008,.138,dot(c,vec3(.24,.57,.19)));
 c*=1.-.658*overhang*ambient;
 // Supplement the filtered planar reflection with the glints of actual
 // low fixtures. Their source positions come from the curved outer rail.
 if(abs(p.x-47.)<69.&&fromQuay<104.){
 vec3 rip=normalize(N+vec3(.029*slope.y,0.,.057*slope.x));
 float waterFade=1.-smoothstep(51.,66.,abs(p.x-47.));
 for(int j=0;j<8;j++){
 vec4 s=walkSources[j];vec3 v=s.xyz-P;
 float d2=max(dot(v,v),.01);
 vec3 h=normalize(normalize(v)+V);
 float cosA=sat(dot(h,rip));
 float spot=pow(cosA,1774.)+.051*pow(cosA,263.);
 float L=waterFade*(1.-smoothstep(70.,104.,fromQuay))*s.w/(.69+.26*d2);
 c+=walkTints[j]*(L*spot)*(.211+.87*glitter);
 }
 }
 float edge=1.-smoothstep(2450.,4170.,max(abs(P.x),abs(P.z)));
 float foamDist=length(max(abs(p-vec2(178.,164.))-vec2(13.,10.5),vec2(0.)));
 float pierAlong=abs(mod(p.y-407.+41.,82.)-41.);
 float approach=length(max(vec2(abs(p.x-178.)-9.6,pierAlong-5.23),vec2(0.)));
 if(p.y>376.)foamDist=min(foamDist,approach);
 float foam=exp(-foamDist*.59)*smoothstep(.36,.75,fb(p*vec2(1.41,2.24)+clockTime*.73));
 c+=vec3(.19,.242,.298)*foam+vec3(.096,.061,.026)*exp(-foamDist*.43)*(.41+.52*glitter);
 c+=wake*vec3(.18,.29,.38)*pow(fb(local*1.75+clockTime*.75),2.4);
 gl_FragColor=vec4(mix(fogHue,air(c,P),edge),edge);
 }`,transparent:true,depthWrite:true});
}
// Sample exactly the two triangles emitted by each skew bank cell. At large |x| the mesh
// uses 32 m cells, so evaluating the continuous height function at a trunk can miss by metres.
const shoreCells=[[],[]];
function shoreHeight(x,z,south){
 const cells=shoreCells[+south];
 let low=0,high=cells.length-1;
 while(low<high){let i=(low+high)>>1;if(cells[i].right<x)low=i+1;else high=i}
 const c=cells[low],u=sat((x-c.left)/(c.right-c.left));
 const r=(z-mix(c.z0,c.z1,u))*(south?-1:1);
 let j=0;
 while(j<c.pts.length-2&&r>c.pts[j+1])j++;
 const v=sat((r-c.pts[j])/(c.pts[j+1]-c.pts[j]));
 const A=c.H0[j],B=c.H1[j],C=c.H1[j+1],D=c.H0[j+1];
 return v<=u?(1-u)*A+(u-v)*B+v*C:(1-v)*A+(v-u)*D+u*C
}
function terrain(){
 water=new T.Mesh(new T.PlaneGeometry(8600,8600),riverMaterial());water.position.y=LEVEL;water.rotation.x=-PI/2;water.renderOrder=-1;scene.add(water);
 let bank=new Batch('江滩与护堤');
 for(let south of [true,false]){
 let pts=[0,3,8,12,15,18,19.68,21,24,30,36,40,44,48,58,62,69,78,85,95,101,105,109,115,122,140,180,230,295,380,490,650,860,1120,1500,1960,2540];
 let land=new Batch(south?'渝中半岛山体':'江北山脊');
 let s=south?-1:1;
 function P(x,r){return [x,ground(x,r,south),(south?bend(x):north(x))+s*r]}
 for(let x=-2480;x<2480;){
 let dx=abs(x)<280?5:abs(x)<700?10:32;
 const row=pts.map(r=>P(x,r)),next=pts.map(r=>P(x+dx,r));
 shoreCells[+south].push({left:x,right:x+dx,z0:row[0][2],z1:next[0][2],pts,H0:row.map(v=>v[1]),H1:next.map(v=>v[1])});
 for(let j=0;j<pts.length-1;j++){
 let u=pts[j],v=pts[j+1];let color=u<80?rgb(0x534740):rgb(0x28342f);
 land.ribbon(row[j],next[j],next[j+1],row[j+1],color,u<90?M.rock:M.stone);
 }
 x+=dx;
 }
 land.finish();
 }
 // Section of the continuous river wall. Lights are attached to parapets, not floating over the river.
 for(let x=-2208;x<2208;x+=6){
 let z=bend(x),end=bend(x+6),k=1/(1+sqJS(x/340));
 let A=(y,q)=>[x,y,z+q],B=(y,q)=>[x+6,y,end+q];
 function strip(y,q,u,r,c,k=0){bank.ribbon(A(y,q),B(y,q),B(u,r),A(u,r),c,k)}
 strip(8.2,0,8.2,4.2,rgb(0x777375),12);
 strip(8.18,4.2,8.18,17.5,rgb(0x414450),8);
 strip(8.24,17.5,8.24,22.6,rgb(0x847869),12);
 strip(8.24,22.6,3.4,23.15,rgb(0x827464),12);
 strip(3.4,23.15,3.32,26.3,rgb(0x5c5853),12);
 strip(3.32,26.3,-8.5,27.8,rgb(0x403c36),12);
 strip(-8.5,27.8,-8.55,30.5,rgb(0x353338),12);
 strip(-8.55,30.5,LEVEL-4,35.6,rgb(0x584d49),12);
 for(let q of [4.25,17.46])bank.rod(A(8.21,q),B(8.21,q),.23,stone,12,.28);
 bank.rod(A(8.15,22.6),B(8.15,22.6),.26,stone,12,.48);
 bank.rod(A(7.92,22.81),B(7.92,22.81),.076,scale(amber,k*.48),1);
 bank.rod(A(9.29,22.35),B(9.29,22.35),.105,brass,9);
 bank.rod(A(8.61,22.35),B(8.61,22.35),.065,brass,9);
 bank.box(x,6.9,z+22.87,.35,3,.57,rgb(0x605951),12);
 for(let j=0;j<3;j++)bank.box(x+2*j,8.76,mix(z,end,j/3)+22.35,.097,1.08,.11,brass,9);
 for(let q of [7.52,10.84,14.17])bank.rod(A(8.215,q),mid(A(8.215,q),B(8.215,q),q===10.84?1:.52),.072,rgb(q===10.84?0xf0b14b:0xacacaa),0,.12);
 if(x%24===0){
 let p=A(15.46,18.5);emit(x,15.97,z+16.12,[1,.62,.294],98,14,-1);
 bank.rod(A(8.15,18.5),p,.15,rgb(0x686875),9,.15,pipe);
 bank.rod(p,A(16.3,16.32),.126,stone,9,.126,pipe);
 bank.box(x,16.22,z+16.12,.48,.18,1.05,scale(pearl,.4+1.2*k),1);
 bank.box(x,16.38,z+16.12,.57,.16,1.15,stone,9);
 }
 let a=north(x),b=north(x+6),shore=rgb(0x514f49);
 bank.ribbon([x,2.4,a],[x+6,2.4,b],[x+6,LEVEL-3,b-29],[x,LEVEL-3,a-29],shore,6);
 }
 bank.finish();
}
function sqJS(x){return x*x}
