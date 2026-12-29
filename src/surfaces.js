// Cook-Torrance BRDF. Linear-light albedo, direct illuminance and emissive radiance are separate.
const brdf=`
vec3 reflectance(vec3 n,vec3 v,vec3 l,vec3 irradiance,vec3 base,float rough,float metal){
 vec3 h=normalize(v+l);
 float nl=sat(dot(n,l)),nv=max(.03,dot(n,v)),nh=sat(dot(n,h)),vh=sat(dot(v,h));
 float a=sq(rough),a2=a*a;
 float D=a2/(3.14159*sq(nh*nh*(a2-1.)+1.));
 float k=sq(rough+1.)*.125;
 vec3 F0=mix(vec3(.035),base,metal);
 vec3 F=F0+(1.-F0)*pow(1.-vh,5.);
 float G=.25/(mix(nv,1.,k)*mix(nl,1.,k));
 return ((1.-metal)*base*(1.-F)/3.14159+D*F*G)*nl*irradiance;
}
float noiseFloor(vec2 f,vec2 cell){
 float rand=hash(cell);
 float scrim=.54+.46*smoothstep(.23,.48,fract(f.x*3.38+rand));
 float ceiling=exp(-sq((f.y-.62)*13.));
 float objects=step(n2(vec2(cell.x+f.x*6.,cell.y))*.4,f.y);
 return scrim*objects+.47*ceiling;
}
float boxmask(vec2 f,vec2 b,vec2 aa){vec2 c=smoothstep(b-aa,b+aa,min(f,1.-f));return c.x*c.y;}
`;
function makeSurface(inst,k){
 return new T.ShaderMaterial({
 transparent:k===16||k===17||k===26||k===47||k===51,depthWrite:k!==16&&k!==17&&k!==26&&k!==47&&k!==51,blending:k===17||k===26?T.AdditiveBlending:T.NormalBlending,uniforms:U,defines:{TYPE:k,INST:inst?1:0},side:T.DoubleSide,
 vertexShader:chunks+`
 attribute vec3 pigment;attribute vec2 params;
 #if TYPE==28
 attribute vec4 skeletonPose,walker;
 #endif
 varying vec3 P,N,ink;varying vec2 st;
 // These are constant per pane or instance. Flat interpolation avoids
 // tiny subpixel differences flipping discrete material selectors.
 flat varying vec2 par;varying vec3 loc;
 void main(){
 vec4 p=vec4(position,1.);vec3 nor=normal;
 #if INST == 1
 mat3 r=mat3(instanceMatrix);p=instanceMatrix*p;
 nor=normalize(r*(nor/vec3(dot(r[0],r[0]),dot(r[1],r[1]),dot(r[2],r[2]))));
 #endif
 vec4 world=modelMatrix*p;
 #if TYPE==44
 // A single pitch is the repeat period. Both the going and the rise have
 // sign, allowing two independent directions on either side of the landing.
 float phase=fract(clockTime*.427/abs(params.x))-.5;
 world.xy+=phase*params;
 #endif
 #if TYPE==20 && INST==1
 // Preserve total luminous coverage under sub-pixel minification of the stays.
 float pixelWorld=2.*abs((viewMatrix*world).z)*pixelSize/projectionMatrix[1][1];
 float width=length(r[0]);
 float filterGain=clamp(pixelWorld*1.13/width,1.,3.2);
 world.xyz+=mat3(modelMatrix)*r*vec3(position.x,0.,position.z)*(filterGain-1.);
 #endif
 #if TYPE==7
 // Cross-stream meander, pinning both source rock and contact fan.
 float phase=sqrt(max(.03,1.033-uv.y))*12.3-clockTime*5.31+params.y;
 float envelope=smoothstep(.09,.4,uv.y)*(1.-smoothstep(.79,1.,uv.y));
 world.x+=envelope*(.10*sin(phase+uv.x*6.2)+.065*sin(phase*1.41+uv.x*9.));
 world.z+=envelope*(.148*cos(phase*.82)+.073*sin(uv.x*13.+phase*1.34));
 #endif
 #if TYPE == 5
 float tip=uv.y*uv.y;
 world.x+=.067*(tip+.072)*sin(world.z*.72+clockTime*1.78+world.x*.59);
 world.y+=.033*tip*sin(world.x*.65+clockTime*2.24+world.z*.37);
 #endif
 #if TYPE==34
 float motion=clockTime*1.71+params.x;
 world.x+=uv.y*(.022*sin(motion)+.012*sin(1.87*motion+position.x));
 world.z+=uv.y*.019*cos(motion*1.383);
 #endif
 #if TYPE==28
 // Shared local frame for a whole person. Feet stay on the original support.
 vec3 pivot=skeletonPose.xyz;
 float scale=skeletonPose.w,altitude=(world.y-pivot.y)/scale;
 float phase=hash(pivot.xz)*6.283185;
 float w=sin(clockTime*(.7+.2*cos(phase))+phase);
 float yaw=smoothstep(1.433,1.5,altitude)*(.21*sin(clockTime*.843+phase)+.128*cos(clockTime*.53+phase*2.));
 mat2 turn=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw));
 world.xz=pivot.xz+turn*(world.xz-pivot.xz);
 nor.xz=turn*nor.xz;
 world.xz+=smoothstep(.21,1.51,altitude)*.028*vec2(w,cos(phase*2.+clockTime*.91));
 if(walker.w>.01){
 // Each pedestrian completes a pair of half-turns on the paved walk. Leg support and
 // a passing foot are offset by half a stride; the upper body doesn't skate with the ankle.
 float r=.617,len=244.,arc=r*3.14159265;
 float delta=clockTime*walker.w;
 float s=mod(walker.x+delta,2.*(len+arc));
 vec2 center,fd;
 if(s<len){center=vec2(-122.+s,20.155-r);fd=vec2(1.,0.);}
 else if(s<len+arc){float a=(s-len)/r;center=vec2(122.+r*sin(a),20.155-r*cos(a));fd=vec2(cos(a),sin(a));}
 else if(s<2.*len+arc){center=vec2(122.-(s-len-arc),20.155+r);fd=vec2(-1.,0.);}
 else{float a=(s-2.*len-arc)/r;center=vec2(-122.-r*sin(a),20.155+r*cos(a));fd=vec2(-cos(a),-sin(a));}
 float stride=1.089*scale;
 float stepPhase=delta/stride+walker.z+(walker.y<-.5?.5:0.);
 float wCycle=fract(stepPhase),swing=sat(2.*wCycle-1.);
 float gait=wCycle<.5?.25-wCycle:-.25+.5*smoothstep(0.,1.,swing);
 float lift=sin(3.14159*swing);
 vec3 local=world.xyz-pivot;
 if(abs(walker.y)>.5&&abs(walker.y)<1.5){
 float weight=1.-smoothstep(.13,1.,altitude);
 local.z+=weight*stride*gait+.087*lift*exp(-sq((altitude-.46)*5.));
 local.y+=weight*(.112*lift+.022*lift*lift);
 }else if(abs(walker.y)>1.5){
 local.z-=stride*gait*(1.-smoothstep(.91,1.39,altitude))*.53;
 }
 local.y+=.0143*cos(12.56637*stepPhase)*smoothstep(.251,1.18,altitude);
 vec2 right=vec2(fd.y,-fd.x);
 world.xz=center+right*local.x+fd*local.z;
 world.y=pivot.y+local.y;
 nor.xz=right*nor.x+fd*nor.z;
 }
 #endif
 P=world.xyz;N=normalize(mat3(modelMatrix)*nor);ink=pigment;st=uv;par=params;loc=position;
 #if TYPE==20
 ink/=filterGain;
 #endif
 gl_Position=projectionMatrix*viewMatrix*world;
 }`,
 fragmentShader:chunks+brdf+lightCode+coverGLSL+`
 uniform sampler2D masonry;
 #if TYPE==48
 uniform vec4 shopPools[17];
 #endif
 vec3 patchTex(float tile,vec2 t){
 vec2 origin=vec2(mod(tile,4.),3.-floor(tile/4.));
 vec2 sampleUV=(origin+.024+.952*clamp(t,.0,1.))*.25;
 vec3 sampleColor=texture2D(masonry,sampleUV).rgb;
 return sampleColor*sampleColor;
 }
 varying vec3 P,N,ink,loc;varying vec2 st;flat varying vec2 par;
 #if TYPE==5
 uniform sampler2D leafAtlas;
 #endif
 void main(){
 if(isMirror>.5&&P.y< -11.799)discard;
 #if TYPE==28
 if(par.x>.9){gl_FragColor=vec4(air(ink,P),1.);return;}
 #endif
 vec3 V=normalize(cameraPosition-P),n=normalize(N);if(dot(n,V)<0.)n=-n;
 vec3 C=ink,L=vec3(0.);
 float d=length(cameraPosition-P);
  #if TYPE==18
 float foot=(.062+1.29*exp(-(3.84+2.11*n2(P.xz))*st.y))*(.28+1.39*n2(P.xz*.629+floor(P.y*.22)));
 vec3 ash=vec3(.026,.005,.002)*(.56+.56*fb(st*vec2(44.,4.)));
 vec3 light=ink*foot*par.x*(.46+.54*max(0.,dot(n,V)))*(1.-smoothstep(.56,1.,st.y));
 gl_FragColor=vec4(air(light+ash,P),1.);return;
 #elif TYPE==16
 float a=par.x>.5?(1.-smoothstep(.052,.49,length(st-.5)))*par.y:1.-smoothstep(.28,.51,max(abs(st.x-.5),abs(st.y-.5)));
 gl_FragColor=vec4(ink,.93*a*exp(-sq(d*mist)));return;
 #elif TYPE==26
 float h=par.y>.5?st.x:st.y;
 float edge=abs((par.y>.5?st.y:st.x)-.5);
 float factor=(1.-smoothstep(.0,.41,edge))*exp(-h*4.87)*(1.-smoothstep(.72,1.,h));
 gl_FragColor=vec4(ink,factor*exp(-sq(d*mist)));return;
 #elif TYPE==17
 float k=1.-st.y;float w=.057+.125*k;
 float a=smoothstep(.0,.16,k)*(1.-smoothstep(.03,.98,k))*(1.-smoothstep(.02,.48,abs(st.x-.5)));
 a*=(.50+.28*exp(-sq((abs(st.x-.5)-w)*9.)))*(.47+.79*n2(P.xz*vec2(5.,12.)));
 gl_FragColor=vec4(ink,.49*a*exp(-sq(d*mist)));return;
 #elif TYPE==51
 // The street, traffic and ceiling pass across the side panes as the
 // vehicle turns, with darker transmission through the upper sun strip.
 vec3 reflected=reflect(-V,n);
 float Fres=.067+.933*pow(1.-sat(dot(n,V)),4.);
 float drip=.59+.41*n2(P.xz*.756+reflected.xz*.891);
 float glaze=exp(-86.*abs(reflected.y-.098-.031*sin(.84*P.x)));
 float dark=smoothstep(.713,.758,st.y);
 float rain=n2(st*vec2(132.,14.)+par.yy);
 vec3 col=ink*.546+vec3(.029,.041,.068)*(.456+1.47*Fres)+vec3(.147,.082,.031)*glaze*drip;
 float light=(.007+.018*rain)*(.6+.48*drip);
 gl_FragColor=vec4(air(col*mix(1.,.41,dark)+light*ink,P),sat(.326+.36*Fres+dark*.236));return;
 #elif TYPE==52
 float topLight=dot(n,normalize(vec3(.04,.81,.16)));
 float backEdge=pow(1.-sat(dot(n,V)),2.);
 vec3 fill=vec3(.144,.139,.138)+vec3(.336,.246,.137)*max(.0,topLight);
 gl_FragColor=vec4(air(ink*fill+vec3(.052,.037,.022)*backEdge,P),1.);return;
 #elif TYPE==47
 // Tinted glass panes. Each panel consists of one surface with a thin
 // polished border. Preserve views into the illuminated circulation space.
 float f=.058+.942*pow(1.-sat(dot(n,V)),4.2);
 vec3 refl=reflect(-V,n);
 float band=pow(max(0.,.5+.5*cos(23.*refl.x+5.*P.y)),14.)*.46;
 float edge=1.-smoothstep(.001,.019,min(min(st.x,1.-st.x),min(st.y,1.-st.y)));
 vec3 gleam=vec3(.089,.147,.184)*(.26+band+f)+vec3(.091,.041,.012)*edge;
 gl_FragColor=vec4(air(ink*.16+gleam,P),clamp(.106+.43*f+.18*edge+par.x,.103,.811));return;
 #elif TYPE==48
 // Polished granite, broken shop reflections and puddles on real balcony
 // surfaces. Follow a reflected view ray to the soffit lighting plane.
 vec2 xy=P.xz;
 float stoneGrain=texture2D(grain,xy*.023).g;
 float wet=fb(xy*vec2(.447,.923)+.21*stoneGrain);
 vec2 t=xy/vec2(1.232,.921);t.x+=.5*mod(floor(t.y),2.);
 float grout=boxmask(fract(t),vec2(.008,.013),min(vec2(.218),fwidth(t)*.348+.005));
 float dye=hash(floor(t));
 vec3 base=ink*(.021+.078*stoneGrain+.023*dye);
 vec3 Nw=normalize(n+(.022+.069*wet)*(texture2D(grain,P.xz*.087).rgb-.5));
 vec3 reflected=reflect(-V,Nw);
 vec3 spec=vec3(0.);
 float depth=abs(P.z-27.92);
 float reach=depth/max(.25,-reflected.z);
 float lateral=P.x+reach*reflected.x;
 float panelY=P.y+reach*reflected.y;
 float lightWash=exp(-.446*sq(panelY-4.57));
 float spread=.23+.77*wet;
 for(int k=0;k<17;k++){
 vec4 source=shopPools[k];
 float lamp=exp(-.153*sq(source.x-lateral));
 float local=exp(-.121*sq(source.x-P.x))*.162;
 spec+=source.yzw*(lamp*lightWash+local);
 }
 base+=spec*(.005+.22*spread)*(.327+stoneGrain)*(.36+.762*grout);
 base*=.62+.38*grout;
 base+=streetLight(P,Nw,V,ink,.366,0.)*.763;
 gl_FragColor=vec4(air(base,P),1.);return;
 #elif TYPE==46
 // Warm stone with a narrow grazed highlight between the deep rebates.
 float stoneNoise=.66+.25*fb(P.xy*vec2(.807,.561))+.31*texture2D(grain,P.xy*.116).r;
 float profile=fract((P.y-48.34)/3.31);
 float down=exp(-profile*4.41)+.17*exp(-abs(profile-.891)*20.);
 float pair=.7+.3*pow(cos(P.x*1.133),2.);
 float stack=smoothstep(45.7,48.43,P.y)*(1.-smoothstep(74.,77.3,P.y));
 vec3 pigment0=mix(ink*vec3(.08,.062,.051),vec3(.079,.033,.016),.181);
 vec3 stoneLight=pigment0*(1.021+2.91*down*pair)*stoneNoise*(.39+.93*par.x);
 float litEdge=pow(sat(dot(n,normalize(vec3(.38,.039,.927)))),1.517);
 vec3 front=(.32+.68*litEdge)*stoneLight*(.69+.312*stack);
 gl_FragColor=vec4(air(front,P),1.);return;
 #elif TYPE==50
 // The micro-fins have one fixed world orientation. The reflected
 // champagne light changes continuously as the observer moves around them.
 vec2 sight=normalize(V.xz+vec2(.00003));
 float front=smoothstep(.047,.452,n.z);
 float skew=dot(sight,vec2(-.868,-.497));
 float grazing=smoothstep(-.058,.058,skew+.007*cos(par.y*1.53));
 float corrugation=.966+.034*sin(P.x*4.671);
 float trimLight=par.x*(.007+.836*pow(grazing,1.32))*front;
 vec3 brushed=ink*(.029+.024*fb(P.xy*.527));
 vec3 lit=brushed+vec3(1.081,.83,.469)*trimLight*corrugation;
 gl_FragColor=vec4(air(lit,P),1.);return;
 #elif TYPE==45||TYPE==49
 // Commercial curtain wall. Segmented blinds and reflected street light
 // use physical storey coordinates, so the lighting stays attached in orbit.
 float paneId=par.y;
 float seed=hash(vec2(floor(paneId+.5),floor(par.x*67.+.5)+1.71));
 vec2 local=st;
 float lens=.128+.72*smoothstep(.025,.163,min(local.x,1.-local.x));
 float reveal=.41+.59*smoothstep(.03,.22,min(local.y,1.-local.y));
 vec2 q=local+vec2(V.x,V.y)*.086;
 vec3 room=patchTex(8.+mod(floor(paneId*7.0),4.),clamp(q,.014,.982));
 float closing=step(.41,seed)*smoothstep(.07,.19,q.y-.43*seed);
 float blind=.44+.56*smoothstep(.114,.39,fract(q.y*15.77));
 blind=mix(blind,.77,smoothstep(.25,.68,fwidth(q.y)*15.77));
 float spots=.22+.82*room.g+.68*room.r;
 vec3 tint=ink*(.26+.74*spots)*mix(1.,.47+.327*blind,closing);
 float grazing=pow(1.-sat(dot(n,V)),2.7);
 float cool=fb(P.xy*vec2(.191,.126)+3.*V.xy);
 tint+=vec3(.003,.006,.013)*(.37+2.1*grazing)*(.47+cool);
 float redBay=smoothstep(31.,37.,P.x)*(1.-smoothstep(52.,57.,P.x))*smoothstep(46.,50.,P.y);
 tint+=redBay*vec3(.0061,.0039,.0062)*(.622+room.r);
 #if TYPE==49
 vec2 sight=normalize(V.xz+vec2(.00003));
 float skew=dot(sight,vec2(-.868,-.497));
 float goldView=smoothstep(-.052,.043,skew+.007*sin(P.y*.79)+.004*(seed-.5));
 // Different blind heights are tied to the individual office, not the camera.
 float floorId=floor((P.y-48.)/3.188);
 float sash=fract((P.y-48.)/3.188);
 float pull=hash(vec2(floor(paneId+.5),floorId));
 float band=mix(.167,.733,pull);
 float dark=1.-smoothstep(band-.04,band+.018,sash);
 float horizon=.197+.58*smoothstep(.196,.74,room.r);
 tint.r*=mix(1.,horizon,dark*.81*(1.-goldView));
 tint+=vec3(.004,.009,.016)*dark*(.35+.65*pull);
 float innerShelf=1.-smoothstep(.025,.094,abs(sash-(.311+.253*pull)));
 float gleam=.237+.72*smoothstep(.04,.29,pull);
 tint.r+=ink.r*.542*innerShelf*gleam*(1.-goldView);
 float corner=smoothstep(44.,48.8,P.x)*(1.-smoothstep(50.684,52.85,P.x));
 float gain=goldView*(.044+.135*corner);
 vec3 inward=vec3(.006,.011,.017)+gain*vec3(.77,.641,.395)*(.256+.88*room.r);
 float lamps=step(.873,seed)*.527*(.32+.68*blind);
 inward+=vec3(.321,.277,.192)*lamps;
 tint=mix(tint,inward,goldView*.967);
 tint+=mix(vec3(.003,.004,.009),vec3(.512,.428,.281),goldView)*corner*(.086+.27*seed);
 #endif
 tint+=.026*ink*exp(-sq(23.*(st.y-.871)));
 gl_FragColor=vec4(air(tint*lens*reveal,P),1.);return;
 #elif TYPE==43
 // Diffuse a line of recessed enamel slats behind a common cabinet cover.
 // Integrate the strip width over the pixel footprint instead of drawing a
 // stack of millimetre-thick coplanar quads on the far side of the river.
 float u=st.x*par.x/.277,v=st.y-.5;
 float f=max(fwidth(u),.0004),g=max(fwidth(v),.0004);
 float m=mod(floor(u)+3.*par.y,7.);
 float open=step(.01,abs(m-2.))*step(.01,abs(m-5.));
 float h=mix(.146,.288,mod(m,2.));
 float x1=fract(u)-.5;
 float hx=(clamp(x1+f*.5,-.293,.293)-clamp(x1-f*.5,-.293,.293))/f;
 float hy=(clamp(v+g*.5,-h,h)-clamp(v-g*.5,-h,h))/g;
 float edge=smoothstep(0.,.12,min(st.x,1.-st.x)*par.x);
 float blend=smoothstep(.317,1.016,max(f,g));
 float louvre=mix(hx*hy*open,.187,blend);
 vec3 stripe=mix(vec3(.893,.799,.6),ink*1.49,step(3.5,m));
 stripe=mix(stripe,ink*.71+vec3(.319,.284,.236),blend);
 float housing=.561+.216*smoothstep(.0,.231,st.y);
 vec3 lum=ink*housing+stripe*louvre*edge;
 gl_FragColor=vec4(air(lum*(.94+.087*texture2D(grain,st*.138).b),P),1.);
 return;
 #elif TYPE==41
 // A frosted lightbox with a dark gasket, batten shadows and micro-prismatic
 // glazing. Fade the narrow ribs to their mean power beyond the pixel limit.
 vec2 f=vec2(st.x*par.y,st.y);
 float id=floor(par.x+.003);
 float w=max(.0002,length(fwidth(f)));
 float edge=min(min(st.x,1.-st.x)*par.y,min(st.y,1.-st.y));
 float pane=smoothstep(.013-w*.22,.063+w*.52,edge);
 float k=fract((f.x+.34*hash(vec2(id,3.)))*1.74);
 float aperture=smoothstep(.057-w*.3,.171+w*.217,min(k,1.-k));
 float prismatic=sin(193.*f.x+id*.169)*.063*(1.-smoothstep(.009,.037,w));
 float slat=floor(f.x*1.74);
 float variation=hash(vec2(slat,id));
 float intensity=.163+.336*variation;
 float drum=step(.81,variation);
 vec2 prism=vec2(k-.5,f.y-.5);
 float dotMask=1.-smoothstep(.272-w*.119,.309+w*.152,length(prism));
 float enamel=smoothstep(.074,.159,abs(f.y-.51))*(1.-smoothstep(.348,.38,abs(f.y-.51)));
 float lattice=mix(.23+.74*aperture,.187+dotMask*.815,drum);
 intensity+=.218*enamel*(.36+variation);
 float exposure=1.-smoothstep(.083,.552,w);
 intensity+=aperture*(.24+.42*exp(-sq((f.y-.574)*4.)))+prismatic;
 intensity*=mix(.843,.121+1.316*lattice,exposure);
 intensity*=.82+.18*smoothstep(.082,.245,f.y);
 float frost=.921+.132*texture2D(grain,f*.147).b;
 float temp=hash(vec2(id,4.17));
 vec3 enamelColor=mix(ink,vec3(1.01,.937,.748),.178*drum*dotMask*exposure);
 vec3 L0=enamelColor*(.008+mix(pane*intensity,.508,smoothstep(.46,1.09,w)))*frost*(.673+.526*temp);
 gl_FragColor=vec4(air(L0,P),1.);return;
 #elif TYPE==1
 gl_FragColor=vec4(air(ink,P),1.);return;
 #elif TYPE==7
 float v0=1.-st.y,flight=sqrt(.036+v0);
 float spray=pow(st.y,5.)+.91*pow(v0,4.);
 vec2 xy=vec2(st.x*6.+par.y,flight*10.6-clockTime*4.12+par.y);
 float whorl=fb(xy*vec2(.74,.89)+.21*P.xz);
 float curl=fb(xy*vec2(1.63,1.136)+vec2(1.26*whorl,whorl));
 vec2 cell=xy*vec2(3.72,1.74)+vec2(whorl*3.41+curl*1.23,whorl*.71);
 float clumps=fb(cell);
 float glitter=texture2D(grain,(cell*vec2(2.581,3.982)+clockTime*.18)/512.).b;
 float e=abs(st.x*2.-1.+.17*(whorl-.45));
 float torn=.52*clumps+.23*curl+.25*whorl+.098*(glitter-.5);
 float lace=n2(vec2(xy.x*5.29+curl*4.2,xy.y*4.073))+n2(9.63*xy+P.zy*.5)-1.;
 float open=.272+.241*pow(e,2.)+.107*pow(sin(v0*3.14),2.)+.034*sin(par.y*1.12)+.131*lace;
 if(torn<open)discard;
 float aeration=smoothstep(.18,.69,torn+.142*spray);
 float sun=smoothstep(.38,.96,glitter)*pow(clumps,1.41);
 float energy=(.034+.203*pow(aeration,1.82)+.082*sun)*(.473+.564*spray)*(.86+.241*glitter-.244*lace);
 vec3 tint=mix(vec3(.058,.198,.272),vec3(.338,.63,.791),aeration);
 vec3 liquid=tint*energy+.024*sun;
 liquid*=.75+.39*smoothstep(.02,.22,torn-open);
 gl_FragColor=vec4(air(liquid,P),1.);return;
 #elif TYPE==11
 float vein=.5+.5*cos(st.x*113.097);
 float rib=1.-.46*pow(vein,4.);
 float band=abs(st.y-.5);
 float trim=smoothstep(.007,.0+0.001+0.017,abs(band-.248));
 rib*=.85+.15*trim;
 rib*=.82+.18*smoothstep(.02,.1,fract(st.y*7.));
 float paper=texture2D(grain,st*.29).g;
 vec3 c=ink*rib*(.44+.62*pow(sin(3.14159*st.y),2.))*( .76+.24*paper);
 c.g+=.069*pow(max(0.,dot(n,V)),5.);
 float wire=1.-smoothstep(.002,.009,abs(band-.247));
 c=mix(c,vec3(1.39,.44,.043),wire*.87);
 c*=.82+.19*fb(st*vec2(105.,12.));
 gl_FragColor=vec4(air(c,P),1.);return;
 #elif TYPE==23
 // Real material samples from the brief on the wall behind the glass. Small parallax from the reveal.
 vec2 inner=clamp(st+.081*V.xy,vec2(.016),vec2(.984));
 vec3 strip=patchTex(floor(par.x+.5),inner);
 vec3 lit=ink*(.13+.87*strip)*(.49+.51*fb(vec2(P.x*2.31,P.y*.86)));
 lit+=.74*strip*par.y;
 if(P.z> -67.&&P.z< -38.&&P.x> -21.&&P.x<54.&&P.y>33.4&&P.y<47.2){
  // Skylight and the pale blue awnings cool the street-facing glass, while
  // the shelves remain brighter than their unlit neighbours.
  float lanternWarm=smoothstep(.23,.74,ink.r-ink.b);
  vec3 warmOffice=mix(vec3(.886,.913,.971),vec3(1.264,.731,.764),lanternWarm);
  lit*=mix(warmOffice,vec3(.663,1.152,1.529),smoothstep(.06,.43,ink.b-ink.r));
  lit+=vec3(.003,.015,.026)*smoothstep(.06,.26,st.y)*(1.-smoothstep(.34,.83,st.y));
 }
 if(P.z>24.&&P.z<35.&&P.y<7.2){
 float right=smoothstep(-4.,16.5,P.x)*(1.-smoothstep(65.,84.,P.x));
 float warm=1.-smoothstep(12.,24.,abs(P.x+19.));
 lit*=mix(vec3(.79),vec3(.514,.943,1.37),right*smoothstep(.03,.26,ink.b-ink.r));
 lit*=1.-.51*warm;
 lit*=.691+.271*smoothstep(.168,.58,lit.b+lit.r);
 float overheadShade=1.-smoothstep(1.24,2.69,P.y);
 lit*=1.-.55*overheadShade;
 // A clear group of bright cases stands deeper under the shaded pedestrian deck.
 float frontCase=smoothstep(3.32,4.71,P.y)*(1.-smoothstep(5.981,6.645,P.y));
 float iced=smoothstep(.024,.23,ink.b-ink.r);
 lit+=frontCase*right*mix(vec3(.027,.017,.011),vec3(.063,.121,.263),iced)*(.21+.97*strip.g);
 float interior=right*smoothstep(.023,.223,ink.b-ink.r)*smoothstep(.15,.704,hash(vec2(floor(par.x+.5),floor(par.y*27.))+.451));
 float sideBand=smoothstep(.147,.313,st.x)*(1.-smoothstep(.837,.947,st.x));
 lit+=interior*sideBand*vec3(.013,.219,.711)*(.42+.87*strip.g);
 }
 float sheen=pow(1.-sat(dot(n,V)),2.);
 vec2 reflectedUV=st*vec2(.75,.86)-V.xy*.19;
 lit+=patchTex(3.,fract(reflectedUV))*(.31+.69*sheen);
 float gl=exp(-sq((st.y-.802)*22.))*(.58+.41*sin(st.x*24.));
 lit+=vec3(.17,.14,.111)*gl;
 lit*=mix(.41,1.,smoothstep(.02,.19,st.y));
 gl_FragColor=vec4(air(lit,P),1.);return;
 #elif TYPE==25
 float seed=hash(vec2(floor(par.x+.5),2.14));
 vec2 g=st;
 float tint=hash(vec2(31.782,floor(par.x/3.)));
 float room=(.485+.358*smoothstep(.2,.8,g.y))*(.65+.63*tint);
 if(seed>.31&&par.y<.5){
 vec2 head=g-vec2(.25+.45*seed,.47+.12*sin(seed*22.));
 room*=.27+.73*smoothstep(.111,.14,length(head*vec2(1.,.74)));
 room*=.18+.82*smoothstep(.16,.24,length((head-vec2(.0,-.37))*vec2(.95,.4)));
 }
 room+=.38*smoothstep(.83,.91,g.y);
 vec3 lum=ink*room*mix(vec3(.64,.73,.92),vec3(1.27,.776,.391),tint);
 lum+=vec3(.027,.021,.019)*pow(1.-sat(dot(n,V)),2.)+.036*ink*n2(P.xy*.814);
 gl_FragColor=vec4(air(lum,P),1.);return;
 #elif TYPE==24
 vec3 curtain=patchTex(floor(par.x+.5),st);
 vec3 shadeGlass=curtain*par.y+ink;
 gl_FragColor=vec4(air(shadeGlass,P),1.);return;
 #elif TYPE==15
 float b=smoothstep(.0,.21,st.y)*(1.-.5*smoothstep(.82,1.,st.y));
 float shade=1.-.69*smoothstep(.28,.55,abs(st.x-.5));
 float roll=hash(vec2(par.x,18.));
 float scrim=smoothstep(.18,.24,fract((st.x+roll)*7.));
 float blinds=smoothstep(.43,.5,fract(st.y*9.2));
 vec3 c=(ink/(1.+ink*.62))*(.21+.89*b)*shade*(.43+.57*scrim);
 c*=mix(.48+.52*blinds,1.,step(.27,roll));
 c*=.58+.74*fb(vec2(st.x*4.35,st.y*2.47)+par.x*17.);
 float curtain=mix(.27,1.,smoothstep(.16,.31,abs(st.x-.17*roll))*smoothstep(.01,.12,abs(st.y-.21)));
 c*=mix(1.,curtain,.26+.21*step(.53,roll));
 if(P.x>49.&&P.x<74.&&P.y>38.&&P.y<51.&&P.z< -33.&&P.z> -56.){
 float edge=smoothstep(.14,.44,abs(st.x-.5));
 float spots=.73+.47*pow(.5+.5*cos(P.x*2.1+P.y*1.37),2.);
 c*=1.723+edge*spots;
 c+=ink*min(.094,.137*edge)*(.38+.67*st.y);
 }
 c+=vec3(.006,.008,.015)*pow(1.-sat(dot(V,n)),3.);
 gl_FragColor=vec4(air(c,P),1.);return;
 #endif
 float rough=.72,metal=.0,ao=1.,glow=radiant(P);
 vec3 emission=vec3(0.);
 vec2 uvw=abs(n.y)>.61?P.xz:(abs(n.x)>.61?P.zy:P.xy);
 #if TYPE==4
 // Per-building aperture size, apartment groups, recessed service floors and occasional curtain walls.
 float idseed=floor(par.y*32768.+.5);
 vec2 grid=vec2((abs(n.x)>.55?P.z:P.x)/mix(1.67,3.36,fract(par.y*31.)),(P.y+par.y*30.)/mix(3.,4.3,fract(par.y*51.)));
 vec2 id=floor(grid),f=fract(grid),aa=min(vec2(.31),fwidth(grid)*.45+.005);
 float fseed=hash(vec2(id.y,idseed));
 float occ=hash(floor(id/vec2(3.,1.))+idseed*.09);
 float light=hash(id+idseed*.09);
 float shade=boxmask(f,vec2(.088+.13*fract(par.y*3.7),.15+.11*fract(par.y*8.)),aa);
 float floorBand=.5+.5*smoothstep(.04,.13,min(f.y,1.-f.y));
 C*=floorBand*(.48+.53*light)*(.58+.53*hash(floor(grid*vec2(.33,.23))));
 vec3 lamp=mix(vec3(.49,.7,1.),vec3(1.,.55,.21),smoothstep(.28,.71,hash(floor(id/vec2(2.,1.))+idseed*.8)));
 float density=mix(.743,.935,fract(par.y*4.3));
 float energy=pow(hash(id+70.),3.)*1.02+.042;
 if(fract(par.y*9.)>.82&&fseed>.84){density=.3;energy=.28;}
 emission=lamp*shade*par.x*(.0007+energy*step(density,occ*.41+light*.59))*step(abs(n.y),.72);
 float bar=smoothstep(.024,.061,abs(f.x-.5));
 float pane=mix(.64,.97,bar)*(.57+.43*smoothstep(0.,.74,f.y));
 vec3 reflectionLobe=mix(vec3(.007,.013,.021),vec3(.015,.007,.006),hash(id*.018));
 float spill=fb(grid*vec2(.46,.27));
 C*=.88+.21*spill;
 emission*=pane*(.33+.86*noiseFloor(f,id));
 emission+=reflectionLobe*pow(spill,2.2)*(.53+.47*bar);
 float selection=floor(fract(par.y*47.6)*4.);
 vec2 groupUV=vec2(grid.x*.114,grid.y*.077);
 vec2 mirrored=1.-abs(mod(groupUV,2.)-1.);
 vec3 face=patchTex(selection,mirrored);
 emission+=face*.263*step(abs(n.y),.55)*par.x;
 rough=.42;metal=.22;
 #elif TYPE==37
 // Fired tile roofs on hillside houses. A broad amber grazing source gives way to
 // a cold, rough glaze by distance, with a rolled tile seam along the drainage direction.
 float phase=st.x*6.283185;
 float seam=.5+.5*cos(phase);
 float overlap=.058+.942*smoothstep(.015,.142,fract(st.y));
 float broken=hash(floor(st*vec2(1.,.398))+vec2(par.y*114.));
 float tileFilm=.497+.42*n2(P.xz*3.14);
 C*=vec3(.75,.74,.78)*(.646+.48*broken)*(.44+.56*overlap);
 n=normalize(n+vec3(.182*sin(phase),0.,.048*sin(st.y*6.283)));
 rough=.27+.34*tileFilm;metal=.071;
 emission+=par.x*vec3(.788,.241,.038)*(.099+.737*pow(seam,2.72))*(.4+.79*broken)*(.26+.74*overlap)*(.36+tileFilm)*(.635+.365*sin(P.x*.42+P.z*.127));
 #elif TYPE==44
 float groove=fract(P.z*39.7);
 float coverage=smoothstep(.072,.296,groove)*(1.-smoothstep(.784,.934,groove));
 coverage=mix(coverage,.6,smoothstep(.19,.536,fwidth(P.z)*39.7));
 float lip=smoothstep(.32,.462,abs(loc.x));
 C*=.44+.82*coverage;
 float tread=step(.86,n.y);
 C=mix(C,vec3(.491,.279,.093),tread*lip);
 rough=.398+.25*coverage;metal=.443;
 emission+=vec3(.104,.073,.031)*lip*tread+vec3(.0043,.004,.0031)*(.28+.72*coverage);
 #elif TYPE==38
 vec2 p0=uvw*vec2(1.46,3.7);
 p0.x+=.5*mod(floor(p0.y),2.);
 float grout=boxmask(fract(p0),vec2(.021,.044),min(vec2(.224),fwidth(p0)*.41+.009));
 float variation=.76+.26*hash(floor(p0)+par.y);
 C*=(.63+.37*grout)*variation*(.58+.62*fb(uvw*vec2(.11,.245)));
 rough=.693;metal=.026;
 emission+=C*vec3(.225,.167,.106)*par.x*(.388+.52*abs(n.z));
 #elif TYPE==2
 vec2 woodUV=st*vec2(23.,1.);
 float wav=n2(woodUV*.6+par.x);
 C*=.55+.28*wav+.34*n2(woodUV*vec2(2.,3.)+wav)+.21*texture2D(grain,st*vec2(.44,.025)).g;
 rough=.51+.29*wav;ao=.85;
 #elif TYPE==3
 vec2 t=vec2(st.x,st.y);
 float r=smoothstep(.01,.13,fract(t.y));
 C*=.65+.31*r+.15*n2(P.xz*6.);
 rough=.36+.25*n2(P.xz*1.7);ao=.79;
 #elif TYPE==5
 vec4 a=texture2D(leafAtlas,vec2(st.x*.25+.25*floor(par.x),st.y));
 float da=min(min(st.x,1.-st.x),min(st.y,1.-st.y));
 float edge=smoothstep(.003,.143,da+(.055*n2(st*49.)-.02));
 if(a.a*edge<.352)discard;
 C*=a.rgb*(.55+.45*st.y);n=normalize(n*.4+vec3(.05,.7,.24));
 rough=.61;ao=.76;
 #elif TYPE==34
 float rib=1.-smoothstep(.012,.051,abs(st.x-.5));
 float wave=.41+.59*st.y;
 float veins=pow(.5+.5*cos(34.*st.y-9.*abs(st.x-.5)),11.);
 C*=(.56+.23*wave+.24*rib+.081*veins);
 rough=.521;metal=.01;
 #elif TYPE==6
 vec3 weights=pow(abs(n),vec3(4.));
 weights/=max(dot(weights,vec3(1.)),.001);
 // Do the three projections before weighting them. Interpolating the positions
 // themselves stretched the stone grain into streaks on rounded cut faces.
 vec3 aP=P*vec3(.78,1.,.76);
 vec3 grainL=weights.x*texture2D(grain,aP.zy*.067).rgb
            +weights.y*texture2D(grain,aP.xz*.067).rgb
            +weights.z*texture2D(grain,aP.xy*.067).rgb;
 vec3 tiny=weights.x*texture2D(grain,aP.zy*.386).rgb
          +weights.y*texture2D(grain,aP.xz*.386).rgb
          +weights.z*texture2D(grain,aP.xy*.386).rgb;
 vec2 seam=vec2(.89*P.x+.648*P.z,P.y-.092*P.x-.134*P.z);
 float fleck=dot(weights,vec3(fb(P.zy*.58),fb(P.xz*.53),fb(P.xy*.53)));
 float str=fb(seam*vec2(.33,.67)+.463*fleck);
 float ridges=fb(vec2(seam.x*.84,seam.y*3.5+str*1.54));
 float grainBand=seam.y*.527+str*.773+.74*fleck+.131*grainL.g;
 float fissures=abs(fract(grainBand)-.5);
 float erosion=fb(vec2(P.x*.277+P.z*.16,P.y*.53+fleck*.436));
 float cuts=1.-(1.-smoothstep(.001,.088+.093*grainL.r,fissures))*smoothstep(.312,.591,erosion);
 cuts*=.79+.21*smoothstep(.012,.124,abs(fract(P.x*.17+P.y*.081+.91*fleck+.136*grainL.b)-.5));
 float moss=fb(seam*.83+8.)+.15*grainL.r;
 C*=mix(vec3(.411,.646,.317),vec3(1.,.974,.984),smoothstep(.31,.57,moss));
 C*=(.301+.54*fleck+.46*str+.466*ridges)*(.495+.505*cuts)*(.619+.58*grainL.g+.269*tiny.r);
 n=normalize(n+.267*(grainL-.5)+.153*(tiny-.5));
 rough=mix(.43,.88,ridges);ao*=.62+.38*cuts;
 if(abs(P.x+99.)<8.31&&P.z> -4.5&&P.z<4.65&&P.y<12.65){
 float wet=1.-smoothstep(8.59,9.43,P.y-.382*ridges-.182*grainL.r);
 float wetEdge=1.-smoothstep(.008,.185,abs(P.y-8.571+.121*(tiny.b-.46)));
 C*=mix(vec3(1.),vec3(.48,.545,.571),wet);
 rough=mix(rough,.322+.159*grainL.g,wet);
 emission+=vec3(.015,.034,.044)*wetEdge*(.41+.58*grainL.b);
 }
 #elif TYPE==8
 vec2 t=P.xz;
 float grit=texture2D(grain,t*.22).x;
 float rain=fb(t*.7);C*=.36+.55*rain+.28*grit;
 rough=.23+grit*.26;metal=.08;
 #elif TYPE==9
 metal=.47;rough=.31+.21*texture2D(grain,uvw*.014).x;
 C*=.83+.22*n2(uvw*.75);
 if(par.x>.0&&abs(P.z-164.)<7.){
 vec2 plate=vec2(uvw.x*.422,P.y*.195);
 vec2 border=abs(fract(plate+.5)-.5);
 float seam=1.-smoothstep(.003,.016,min(border.x,border.y));
 C*=1.-.42*seam;
 C*=.76+.37*hash(floor(plate));
 C*=.84+.26*fb(uvw*vec2(1.15,.135));
 }
 #elif TYPE==10
 metal=.64;rough=.155;C*=.51;
 #elif TYPE==33
 // Cabin pillars follow the glass shell all the way from belt line to roof.
 float v=sat(loc.y/.51),aft=mix(.351-.148*v,.356-.061*v,par.x);
 float pillar=min(abs(loc.z-.003),min(abs(loc.z-(.363-.15*v)),abs(loc.z+aft)));
 float trim=1.-smoothstep(.012,.019+min(.024,fwidth(loc.z)),pillar);
 trim*=smoothstep(.173,.269,abs(loc.x));
 trim=max(trim,1.-smoothstep(.082,.106,v));trim=max(trim,smoothstep(.858,.943,v));
 float front=step(.15,loc.z);
 float leather=exp(-sq((loc.z-.127)/.058)-sq((v-.51)/.297))+.7*exp(-sq((loc.z+.163)/.062)-sq((v-.52)/.26));
 vec3 glass=mix(vec3(.032,.062,.081),vec3(.088,.103,.124),par.y)*(.31+.47*v);
 C=mix(glass*(1.-.36*leather),C*.645+.021,trim);
 rough=.19+.083*trim;metal=.27;
 #elif TYPE==28
 float weave=texture2D(grain,P.xy*.126+P.zy*.036).r;
 rough=.796;
 C*=.91+.211*weave;
 if(par.y>2.5){C*=.89+.35*weave;rough=.429;}
 #elif TYPE==32
 vec2 h=loc.xz*2.;float rad=length(h);
 float groove=smoothstep(.14,.39,abs(sin(4.5*(atan(h.x,h.y)+clockTime*par.y))))*smoothstep(.244,.294,rad)*(1.-smoothstep(.763,.85,rad));
 C*=mix(.88,.047,groove);C*=1.-.61*(1.-smoothstep(.121,.158,rad));
 rough=.28;metal=.55;
 #elif TYPE==31
 rough=.244;metal=.316;
 C*=.83+.14*n2(P.xz*62.);
 #elif TYPE==12
 vec2 t=uvw*vec2(.58,1.36);t.x+=mod(floor(t.y),2.)*.5;
 float joint=boxmask(fract(t),vec2(.011,.026),min(.23*fwidth(t)+.007,vec2(.17)));
 C*=(.54+.4*hash(floor(t)))*(.52+.48*joint)*(.67+.48*texture2D(grain,uvw*.055).r);
 C*=.4+.6*smoothstep(.18,2.3,P.y+.68*n2(uvw*.7));rough=.48;
 // Stone faces fed by the spillway. Runoff follows the joints and collects below the cornice.
 if(P.x> -91.&&P.x< -68.&&P.z< -9.&&P.z> -19.&&P.y<34.){
 float cap=.76+.669*fb(vec2(P.x*.614,P.y*.128));
 float seep=1.-smoothstep(-84.82,-73.55,P.x+cap*1.47);
 float streak=fb(vec2(P.x*4.46+.51*n2(P.xy*.416),P.y*.173));
 float wet=smoothstep(.313,.664,streak)*(.224+.723*seep);
 float moss=fb(P.xy*.753+.29*streak)*(.46+.47*seep);
 C*=mix(vec3(.923,.907,.86),vec3(.304,.457,.361),wet);
 C*=mix(vec3(1.),vec3(.426,.633,.39),smoothstep(.34,.64,moss));
 rough=mix(.598,.151,wet);
 n=normalize(n+.098*(texture2D(grain,P.xy*vec2(.057,.021)).brg-.5));
 }
 #elif TYPE==13
 C*=.73+.38*fb(uvw*.63);rough=.83;
 #elif TYPE==30
 // Fired stoneware. Underglaze bands follow the turned silhouette and a small floral rosette.
 float t=loc.y, a=atan(loc.x,loc.z)+par.y;
 float aa=max(.003,fwidth(t));
 float lip=1.-smoothstep(.009,.009+aa,min(abs(t-.178),abs(t-.625)));
 float line=1.-smoothstep(.004,.004+aa,min(abs(t-.215),abs(t-.592)));
 vec2 med=vec2((fract((a+.262)*1.909859)-.5)*.264,(t-.404));
 float r=length(med),petal=.057+.019*cos(atan(med.x,med.y)*5.);
 float stamp=1.-smoothstep(petal,petal+aa,r);
 float rings=1.-smoothstep(.004,.004+aa,abs(r-.098));
 float paper=fb(P.xy*52.+.3*vec2(sin(a*27.),t));
 vec3 motif=mix(vec3(.61,.416,.13),vec3(.012,.068,.139),step(.18,C.g));
 C=mix(C,motif,min(1.,lip+line+.82*stamp+.89*rings)*(.68+.21*paper));
 C*=.81+.27*paper;
 if(t>.755)C=mix(vec3(.127,.034,.018),vec3(.41,.221,.053),(1.-smoothstep(.0,.02,abs(t-.846))));
 rough=.146+.087*paper;metal=.07;
 #elif TYPE==14
 float patina=fb(uvw*34.+3.5);
 C*=.72+.47*patina;rough=.21+.24*patina;metal=.55;
 #else
 C*=.79+.34*texture2D(grain,uvw*.032).x;
 #endif
 vec3 ambient=mix(vec3(.007,.014,.024),vec3(.054,.075,.128),n.y*.5+.5);
 L+=ambient*C*ao;
 #if TYPE==3
 float tileId=floor(st.x);
 float balance=fb(P.xz*.61+.127);
 float wash=.5+.5*cos((P.x+.27*P.z)*2.8+balance*6.);
 float seam=.59+.41*smoothstep(.013,.124,fract(st.y));
 float gild=.5+.5*cos(6.283185*st.x);
 float varyingTile=mix(.37+.63*hash(vec2(tileId,floor(st.y*.64))),.702,smoothstep(.38,1.62,fwidth(st.x)));
 float fall=1.-smoothstep(.32,3.9,st.y);
 float width=fwidth(st.x);
 // Integrate a periodic ridge across the optical footprint. The cover tiles
 // have separate coordinates, fluted roof pans sit half a tile away.
 float phaseX=st.x+(par.x<.5?.5:0.);
 float radius=.096;float fw=clamp(width,.006,1.);
 float left=phaseX-.5*fw+radius,right=left+fw;
 float areaL=2.*radius*floor(left)+min(fract(left),2.*radius);
 float areaR=2.*radius*floor(right)+min(fract(right),2.*radius);
 float raised=mix(clamp((areaR-areaL)/fw,0.,1.),2.*radius,smoothstep(.49,1.33,width));
 float sideTile=par.x>1.51?mix(1.-smoothstep(.12,.687,st.x),.381,smoothstep(.35,1.024,width)):raised;
 float rPower=.028+1.874*sideTile+.237*fall;
 float variation=fb(P.xz*.32+.43);
 float worn=.79+.3*n2(P.xz*20.);
 worn*=.73+variation*.61+.061*cos(st.x*2.24);
 emission=vec3(1.,.196,.00011)*(1.39+1.92*fall)*rPower*worn*varyingTile*glow*seam*(.57+balance+.89*wash);
 #elif TYPE==30
 vec3 env=reflect(-V,n);
 float gloss=pow(max(.0,dot(env,normalize(vec3(-.57,.59,.56)))),64.);
 float lineImage=pow(max(.0,1.-abs(env.y-.179)),48.)*smoothstep(.05,.4,env.z);
 L+=C*(vec3(.142,.14,.163)+.18*max(.0,n.y));
 L+=vec3(.65,.52,.37)*(.64*gloss+.123*lineImage);
 #elif TYPE==29
 float rim=smoothstep(.356,.436,length(loc.xz));
 float petal=pow(.5+.5*cos(atan(loc.x,loc.z)*6.),2.);
 float stamp=mix(.119,.48,petal)*smoothstep(.07,.124,length(loc.xz))*(1.-smoothstep(.24,.36,length(loc.xz)));
 float finish=.11+.71*rim+.51*stamp+.48*(1.-smoothstep(.043,.099,length(loc.xz)));
 L+=vec3(.91,.217,.018)*finish*par.x*(.38+.62*max(0.,dot(n,V)))*(.69+.35*n2(P.xy*72.));
 #elif TYPE==19
 float joints=smoothstep(.01,.13,fract((st.y*.35+par.y)*19.));
 float light=par.x*(.95-.66*par.y)*(.31+.77*fb(P.xz*1.37))*(.32+.68*joints);
 float microFacet=pow(sat(dot(n,normalize(vec3(.29,.944,.13)))),10.);
 float glossMix=mix(microFacet,.219,smoothstep(.18,.68,fwidth(st.x)));
 L+=vec3(1.,.216,.005)*light*(.247+5.513*glossMix);
 #elif TYPE==20
 float b=.279+.124*abs(n.x)+.086*sin(P.y*.065+par.x);
 float wash=exp(-.036*abs(P.y-63.));
 float cableSide=sat(dot(n,V));
 float wireSheen=.48+.372*cableSide+.38*pow(cableSide,10.);
 L+=ink*(b+.49*wash)*par.x*wireSheen;
 #elif TYPE==27
 float stain=fb(P.zy*vec2(.74,.273));
 float joint=min(fract(P.y*.325),1.-fract(P.y*.325));
 float wetline=smoothstep(-9.57,-6.13,P.y+.66*stain);
 float glint=exp(-abs(P.y+8.21)*.57);
 C*=mix(.33,.96,wetline)*(.6+.55*stain)*(.66+.34*smoothstep(.0,.02,joint));
 L+=C*vec3(.68,.337,.196)*par.x*(.235+2.18*glint+exp(-abs(P.y-49.)*.17));
 #elif TYPE==21
 vec2 p=vec2(P.x*.25+P.z*.22,P.y*.45);
 float grout=smoothstep(.0,.054,min(fract(p.y),1.-fract(p.y)));
 C*=.42+.55*grout;
 float wet=smoothstep(-11.45,-8.3,P.y+.27*fb(p*4.));
 L+=vec3(.096,.029,.009)*(.22+.78*wet)*(.35+.54*hash(floor(p)))*grout*(.41+.59*fb(p*1.42));
 #elif TYPE==22
 L+=ink*par.x*(1.-smoothstep(.08,.95,st.y));

 #endif
 L+=reflectance(n,V,normalize(vec3(-.42,.78,.54)),vec3(.104,.153,.263),C,rough,metal);
 vec3 incandescent=vec3(1.,.269,.027);
 L+=C*incandescent*.168*glow;
 #if TYPE==2||TYPE==3||TYPE==13||TYPE==14
 float local=par.x;
 L+=reflectance(n,V,normalize(vec3(.25,-.57,.78)),incandescent*(.42+local*.89)*glow,C,rough,metal);
 L+=incandescent*C*(.211+local*.28)*glow;
 #endif
 #if TYPE==34
 float edge=pow(1.-abs(dot(n,V)),2.84);
 L+=C*vec3(.087,.126,.082)*(.72+.43*st.y)+edge*vec3(.012,.025,.013);
 #endif
 #if TYPE==12
 if(abs(par.x-42.)<.01&&n.y>.56){
 // Local, rough reflection across wet shop thresholds, masked by pier returns.
 float room=1.-smoothstep(.308,.493,abs(loc.x));
 float gleam=pow(sat(.268+loc.z),1.37);
 float distortion=n2(P.xz*vec2(11.5,14.51))-.5;
 float ribs=pow(.5+.5*cos((loc.x+distortion*.019)*31.416),2.);
 float track=.29+.371*fb(P.xz*vec2(.568,5.2))+.344*ribs;
 L+=ink*par.y*room*track*(.52+gleam)*(.72+.36*pow(1.-dot(n,V),3.));
 }
 #endif
 #if TYPE==6||TYPE==5||TYPE==12
 vec3 q=P-vec3(-99.,10.,2.);
 float dist=length(vec3(q.x,q.y*.42,q.z));
 L+=reflectance(n,V,normalize(vec3(-q.x,-q.y,7.)),vec3(.86,3.8,6.7)*mix(.695,1.,smoothstep(8.6,11.,P.y))/(1.+.016*dist*dist),C,rough,metal);
 L+=C*vec3(.092,.48,.84)*exp(-.137*dist);
 if(P.x> -91.&&P.x< -69.&&P.z< -8.&&P.z> -21.&&P.y<34.){
 float edge=exp(-.197*abs(P.x+86.));
 float caustic=fb(P.xy*vec2(.144,.347)+vec2(.043,-.117)*clockTime);
 float rim=pow(1.-sat(dot(n,V)),2.);
 L+=vec3(.18,.61,.746)*(.081+.294*caustic)*(C+.049*rim)*edge;
 L+=vec3(.042,.079,.081)*exp(-abs(P.y-18.8)*.155)*edge*.117;
 }
 #endif
 #if TYPE==9
 L+=C*vec3(1.,.23,.086)*par.x*(.149+.272*abs(n.z)+.102*sin(P.y*.18));
 #endif
 #if TYPE==28
 float key=.5+.5*max(n.y,0.);
 float bounce=pow(1.-sat(dot(n,V)),3.);
 L+=C*(vec3(.033,.031,.046)+key*vec3(.044,.031,.008));
 L+=vec3(.048,.027,.019)*bounce*key;
 // Light grazing the shoulders of the queue links the shop windows to
 // the street. Keep floors and feet cooler than the timber lattice.
 float quayCrowd=(1.-smoothstep(5.2,8.9,abs(P.z-1.4)))*smoothstep(8.63,9.716,P.y)*(1.-smoothstep(10.41,11.27,P.y));
 float arcadePool=.473+.527*pow(.5+.5*sin(P.x*.671),2.);
 L+=quayCrowd*arcadePool*vec3(.021,.056,.096)*(.217+1.42*bounce)*(.416+.584*key);
 if(par.y>1.5&&par.y<2.5)L+=C*(.043+.172*key)*vec3(1.,.651,.346);
 #endif
 #if TYPE==32
 L+=C*(.18+.21*abs(n.z));
 #endif
 #if TYPE==33
 vec3 R=reflect(-V,n);
 float a=atan(R.x,R.z);
 float fp=max(.0001,fwidth(a));
 float glint=exp(-11.*abs(R.y-.31-.051*sin(13.*a)));
 vec3 sweep=mix(vec3(.044,.12,.22),vec3(.53,.24,.067),smoothstep(-.51,.64,R.z));
 float flicker=.6+.26*sin(27.*a+P.x*.69)*(1.-smoothstep(.014,.14,fp));
 L+=mix(sweep*glint*flicker*.43+vec3(.011,.017,.028)*(.5+v+R.y*.44),C*.266,trim);
 L+=C*(.069+.16*abs(n.y));
 #endif
 #if TYPE==31||TYPE==10
 // Wet enamel and glass carry separate streetlamp streaks. The clusters travel across the paint.
 vec3 refl=reflect(-V,n);
 float deck=step(45.,P.y);
 float road=mix(P.x,P.z,deck);
 float nearPole=mod(road+12.,24.)-12.;
 float pool=.18+.81*exp(-.032*nearPole*nearPole);
 vec3 sky=mix(vec3(.246,.292,.371),vec3(.173,.213,.327),deck);
 vec3 tungsten=mix(vec3(1.,.648,.276),vec3(.718,.815,1.),deck);
 float longLine=exp(-16.*abs(refl.y-.159-.023*sin(road*.21)));
 float lobe=exp(-34.*abs(refl.y-.531));
 float corner=pow(1.-max(0.,dot(n,V)),3.);
 L+=sky*(.058+.117*corner+.136*lobe)*(.51+.29*refl.y);
 L+=tungsten*(longLine*(.085+pool*.167)+lobe*.091)*(.3+.7*abs(refl.z));
 #if TYPE==31
 L+=C*(.032+pool*.051+max(n.y,0.)*.044)*mix(vec3(1.,.829,.698),vec3(.61,.71,.83),deck);
 #else
 L+=.056*sky*pow(max(n.y,.0),2.);
 #endif
 #endif
 #if TYPE==8
 float bridge=step(45.,P.y);float coord=mix(P.x,P.z,bridge);
 float crossZ=mix(P.z-19.-bankOffset(P.x),abs(P.x-178.)-8.,bridge);
 vec3 lamp=vec3(mod(coord+12.,24.)-12.,-7.,crossZ);
 vec3 irradiance=mix(vec3(1.,.56,.21),vec3(.82,.91,1.),bridge);
 L+=reflectance(n,V,normalize(-lamp),irradiance*143./dot(lamp,lamp),C,rough,metal);
 #endif
 #if TYPE!=4
 if(d<1050.)L+=streetLight(P,n,V,C,rough,metal)*(1.-smoothstep(540.,1050.,d));
 #endif
 #if TYPE==2||TYPE==3||TYPE==13||TYPE==14||TYPE==19
 L+=vec3(.034,.009,.0002)*glow*sqrt(C.r)*max(n.z,.17);
 L.b*=.067;L.rg*=vec2(1.274,1.491);
 #if TYPE==13
 if(C.g>.16&&C.b>.1)L+=C*vec3(.114,.121,.138)*(.57+.4*n2(P.xy*.91));
 #endif
 #endif
 #if TYPE==3 || TYPE==19
 float dimZone=1.-.69*smoothstep(75.,124.,P.x)-.31*smoothstep(96.,143.,-P.x);
 float pools=.68+.73*n2(P.xz*.11)+.24*cos(P.x*.75+P.z*.61);
 float grazing=1.-.74*smoothstep(.2,.88,dot(n,V))+.24*smoothstep(.19,.55,abs(n.z));
 float rands=fb(vec2(P.x*.058,P.z*.08));
 float crown=1.-.32*exp(-sq((P.x-61.)/20.))*smoothstep(25.,41.,P.y);
 float backlight=1.-.54*smoothstep(.18,.67,n.y)*smoothstep(.235,.85,V.y);
 float patina=1.-.56*(1.-smoothstep(6.,10.,abs(P.x+57.)))*(1.-smoothstep(5.6,9.,abs(P.z+7.)))-.52*(1.-smoothstep(5.7,9.1,abs(P.x-22.8)))*(1.-smoothstep(4.6,8.,abs(P.z+10.)))-.68*(1.-smoothstep(6.2,9.8,abs(P.x+76.)))*(1.-smoothstep(4.61,9.2,abs(P.z+29.)));
 float roofAO=.52+.49*smoothstep(-.8,.12,n.z)+.15*sin(1.75*P.x+.38*P.z);
 float signShade=1.-.783*smoothstep(43.,49.,P.y)*smoothstep(33.,43.,-P.z)*(1.-smoothstep(8.,18.,abs(P.x-57.)));
 float variationMask=signShade*roofAO*patina*backlight*(crown+.08)*dimZone*max(.19,pools)*grazing*(.11+1.71*rands)*(1.-.44*smoothstep(42.,78.,-P.x)*smoothstep(30.,43.,P.y));
 float lowerTiles=smoothstep(34.8,40.,P.y)*smoothstep(25.,40.,-P.z)*(1.-smoothstep(32.,43.,abs(P.x-12.)));
 float topVelvet=1.-lowerTiles*(.58+.152*sin(P.x*.83));
 // A roof lit from below receives a grazing wash on its near tiles. The
 // dormer behind it intercepts that wash. Cope and ridge lamps are independent.
 float rearCourt=smoothstep(33.1,37.1,P.y)*smoothstep(28.,37.,-P.z)*(1.-smoothstep(29.,37.,abs(P.x-11.)));
 float tiledSide=1.-.548*pow(abs(n.x),1.24);
 float mottling=.327+.673*smoothstep(.346,.695,fb(P.xz*.12));
 float form=1.-.456*smoothstep(.31,.81,n.y)*smoothstep(14.,31.,P.y);
 float roofFalloff=mix(.16+.84*form*(.761+.239*tiledSide),.177*mottling+.087,rearCourt);
 // Recessed shop awnings receive less skylight than the projecting
 // pavilion on the ridge. Preserve its broad amber rake and valance.
 float pavilion=smoothstep(40.,51.,P.x)*(1.-smoothstep(74.,84.,P.x))*smoothstep(28.,41.,P.y)*smoothstep(30.,40.,-P.z);
 roofFalloff=mix(roofFalloff,1.22,pavilion);
 topVelvet=mix(topVelvet,1.,pavilion);
 #if TYPE==3
 roofFalloff=mix(roofFalloff,.89,smoothstep(.74,.992,fall)*.682);
 #endif
 float middle=1.-smoothstep(28.,63.,abs(P.x-8.));
 float tuck=(1.-smoothstep(34.,42.,P.y))*smoothstep(14.6,20.,P.y)*middle;
 #if TYPE==3
 float grooveDark=mix(.29,1.179,sideTile)*(.63+.59*fall);
 L*=mix(1.,grooveDark,tuck);
 emission*=mix(1.,.436+.819*sideTile+.23*fall,tuck);
 #endif
 L*=variationMask*topVelvet*roofFalloff;
 emission*=variationMask*topVelvet*roofFalloff;
 L/=1.+.54*max(0.,L.r-.32);emission/=1.+.71*max(0.,emission.r-.39);
 #endif
 if(abs(P.x)<245.&&P.z<247.&&P.z> -135.){
 float va=coverAt(vaultA,shadowA,P,n),vb=coverAt(vaultB,shadowB,P,n);
 float vis=.46+.29*va+.25*vb;
 // The back of the western vaulted walk sits under a wide roof. Retain
 // the outside arch rim and let only the recessed surfaces fall into shade.
 float behind=smoothstep(38.44,40.77,-P.z)*(1.-smoothstep(45.68,47.16,-P.z));
 float archWest=smoothstep(-78.,-67.,P.x)*(1.-smoothstep(-32.,-21.,P.x));
 vis*=1.-.693*behind*archWest*smoothstep(34.2,35.6,P.y)*(1.-smoothstep(40.73,41.9,P.y));
 #if TYPE==3||TYPE==19
 float cut=.61+.25*va+.17*vb;
 L*=cut;emission*=cut;
 #elif TYPE==2||TYPE==13||TYPE==14
 L*=vis+.15;
 #else
 L*=vis;
 #endif
 }
 // The access decks shelter their soffits from the sky. Preserve the
 // individual pools of light and damp reflections underneath them.
 if(P.y<8.01&&P.y> -13.1&&abs(P.x)<286.){
 float bank=P.z-bankOffset(P.x);
 float street=smoothstep(18.5,23.9,bank)*(1.-smoothstep(29.7,34.7,bank));
 float foot=smoothstep(26.,32.2,bank)*(1.-smoothstep(36.2,43.6,bank))*(1.-smoothstep(-11.1,-6.6,P.y));
 float opening=max(street*(1.-smoothstep(5.8,7.98,P.y)),foot);
 float axial=1.-smoothstep(94.,273.,abs(P.x));
 float shelter=opening*axial*(1.-smoothstep(.008,.148,dot(L,vec3(.24,.59,.17))));
 L*=1.-shelter*.742;
 }
 #if TYPE==2||TYPE==12||TYPE==14
 float dryShade=smoothstep(33.4,38.,P.y)*smoothstep(29.,39.,-P.z)*(1.-smoothstep(45.,56.,P.y));
 float woodStall=dryShade*(1.-smoothstep(28.5,38.,abs(P.x-11.)));
 float courtShade=dryShade*smoothstep(-81.,-74.,P.x)*(1.-smoothstep(-32.,-21.,P.x));
 float shelter=mix(1.,.669,woodStall);
 L*=shelter*(1.-.406*courtShade);
 float shaft=smoothstep(44.,48.,P.y)*(1.-smoothstep(88.,102.,P.y))*smoothstep(60.,65.,-P.z)*(1.-smoothstep(86.,96.,-P.z));
 float whiteHouse=1.-smoothstep(18.9,21.3,abs(P.x-4.177));
 float bounceBlue=exp(-sq((P.x-21.9)/4.36)-sq((P.y-54.11)/3.39)-sq((P.z+80.03)/8.44));
 L+=vec3(.0021,.054,.141)*bounceBlue*(.41+.53*max(n.x,0.)+.21*abs(n.z));
 float sideFlats=smoothstep(49.,58.,P.x)*(1.-smoothstep(79.,83.,P.x));
 L+=C*shaft*(whiteHouse*vec3(.131,.101,.096)+sideFlats*vec3(.197,.115,.121))*(.53+.47*abs(n.z));
 #endif
 #if TYPE==9||TYPE==31
 float lanePaint=(1.-smoothstep(3.4,7.26,abs(P.z-11.173)))*smoothstep(8.611,9.738,P.y)*(1.-smoothstep(10.431,12.086,P.y));
 L*=1.-.29*lanePaint*max(n.y,0.);
 #endif
 gl_FragColor=vec4(air(L+emission,P),1.);
 }
 `});
}
