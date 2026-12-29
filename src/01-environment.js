// 1. HDR sky, depth-aware occlusion, film response, reflection and volumetric haze
const hdr=renderer.extensions.has('EXT_color_buffer_float');
const target=(depth=false)=>new T.WebGLRenderTarget(1,1,{type:hdr?T.HalfFloatType:T.UnsignedByteType,depthBuffer:depth});
const full=target(true),mirror=target(true),shaded=target(),bloom=Array.from({length:6},()=>target());
full.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);
mirror.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);
let water;
const passScene=new T.Scene(),plane=new T.Mesh(new T.PlaneGeometry(2,2)),eye=new T.OrthographicCamera(-1,1,1,-1,0,1);
passScene.add(plane);
function pass(f,extra={}){
 return new T.ShaderMaterial({uniforms:{...U,...extra},depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:'varying vec2 uv0;'+chunks+f})
}
function screen(mat,out){
 plane.material=mat;renderer.setRenderTarget(out);renderer.render(passScene,eye)
}
function environment(){
 const dome=new T.Mesh(new T.SphereGeometry(5200,48,24),new T.ShaderMaterial({
 uniforms:U,side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
 fragmentShader:chunks+`
 varying vec3 ray;
 void main(){
 vec3 d=normalize(ray);float h=max(0.,d.y);
 vec2 p=d.xz/(h+.072);
 vec3 zenith=vec3(.0009,.0025,.008);
 vec3 c=mix(fogHue,zenith,1.-exp(-h*4.4));
 float clouds=fb(p*.71+vec2(.00047*clockTime,1.2));
 float veil=fb(p*2.7+clouds);
 vec3 city=mix(vec3(.031,.013,.008),vec3(.003,.009,.021),smoothstep(-.87,.04,d.z));
 c+=smoothstep(.0,.085,h)*(city*exp(-h*5.1)+vec3(.006,.013,.026)*exp(-h*2.8))*(.4+.9*clouds);
 c*=1.+(.59*(clouds-.48)+.28*(veil-.5))*smoothstep(.024,.19,h);
 gl_FragColor=vec4(c,1.);
 }`}));
 dome.frustumCulled=false;dome.renderOrder=-100;scene.add(dome);
}
const depthAO=pass(`
 uniform sampler2D colorTex,depthTex;
 uniform vec2 px;
 uniform float nearZ,farZ,focus;
 uniform mat4 worldFromClip,clipFromWorld;
 uniform vec3 observer;
 // Trace the view ray reflected by a wet street back into the opaque depth buffer.
 vec3 streetReflection(vec3 p,vec3 v){
 vec2 ripple=textureLod(grain,p.xz*.092,0.).rg-.5;
 ripple+=.57*(textureLod(grain,p.xz*vec2(.021,.053),0.).br-.5);
 vec3 direction=reflect(v,normalize(vec3(ripple.x*.042,1.,ripple.y*.048)));
 float d=0.,gap=0.;
 for(int j=0;j<29;j++){
 float dt=.122+.057*float(j);
 d+=dt;
 vec4 clip=clipFromWorld*vec4(p+direction*d,1.);
 vec2 uv=clip.xy/clip.w*.5+.5;
 if(any(lessThan(uv,vec2(.004)))||any(greaterThan(uv,vec2(.996))))break;
 float diff=clip.w-nearZ*farZ/(farZ-textureLod(depthTex,uv,0.).x*(farZ-nearZ));
 if(diff>.021&&gap<=.021&&d>.52&&diff<dt*1.48+.50){
 // Refine a screen-space hit before applying the rough street reflection.
 float lo=d-dt,hi=d;
 for(int k=0;k<4;k++){
 float a=(lo+hi)*.5;
 vec4 hit=clipFromWorld*vec4(p+direction*a,1.);
 vec2 tc=hit.xy/hit.w*.5+.5;
 float z=nearZ*farZ/(farZ-textureLod(depthTex,tc,0.).x*(farZ-nearZ));
 if(hit.w>z){hi=a;uv=tc;}else lo=a;
 }
 float edge=smoothstep(.004,.066,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
 vec2 blur=px*vec2(.952,1.33)*min(1.69,.76+d*.27);
 vec3 a=textureLod(colorTex,uv,0.).rgb;
 vec3 b=textureLod(colorTex,uv+blur,0.).rgb;
 vec3 c=textureLod(colorTex,uv-blur,0.).rgb;
 vec3 e=textureLod(colorTex,uv+vec2(-1.,1.)*blur,0.).rgb+textureLod(colorTex,uv+vec2(1.,-1.)*blur,0.).rgb;
 return min(vec3(1.31),(a*2.+b+c+e)/6.)*edge*exp(-d*.052);
 }
 gap=diff;
 }
 return vec3(0.);
 }
 float depth(vec2 p){float b=texture2D(depthTex,p).x;return nearZ*farZ/(farZ-b*(farZ-nearZ));}
 void main(){
 vec2 p=uv0;vec3 base=clamp(texture2D(colorTex,p).rgb,vec3(0.),vec3(9.));
 float z=depth(p),o=0.;
 if(z<850.){
 vec2 rad=px*clamp(focus*1.8/z,2.5,57.);
 vec2 dir=vec2(.9239,.38268);
 for(int i=0;i<8;i++){
 vec2 d=dir*rad*(.14+.111*float(i));
 float a=z-depth(p+d),b=z-depth(p-d);
 float bias=max(.036,.00042*z);
 float w=1./(1.+abs(a+b)*.34);
 o+=(smoothstep(bias,1.14,a)+smoothstep(bias,1.14,b))*smoothstep(.0,.27,a+b)*w;
 dir=mat2(-.7374,.6755,-.6755,-.7374)*dir;
 }
 }
 if(z<630.){
 vec4 w=worldFromClip*vec4(p*2.-1.,textureLod(depthTex,p,0.).x*2.-1.,1.);
 vec3 P=w.xyz/w.w;
 float shore=P.z-bankOffset(P.x);
 bool south=abs(P.x)<634. && shore>0. && shore<22.55 && abs(P.y-8.215)<.077;
 bool viaduct=abs(P.x-178.)<11.2 && abs(P.y-62.985)<.08;
 if((south||viaduct)&&P.y<observer.y){
 vec3 v=normalize(P-observer);
 float puddle=smoothstep(.16,.72,fb(P.xz*vec2(.45,.32)));
 float weight=(.036+.126*puddle)*(.53+.47*pow(1.-abs(v.y),3.));
 base+=streetReflection(P,v)*weight*(1.-smoothstep(405.,630.,z))*(south?1.-smoothstep(307.,634.,abs(P.x)):1.);
 }
 }
 float lum=dot(base,vec3(.2126,.7152,.0722));
 vec3 c=base*(1.-min(.64,o*.117)*(1.-smoothstep(260.,850.,z))*(1.-smoothstep(.055,.56,lum)));
 gl_FragColor=vec4(c,1.);
 }`,{colorTex:{value:full.texture},depthTex:{value:full.depthTexture},px:{value:new T.Vector2()},nearZ:{value:camera.near},farZ:{value:camera.far},focus:{value:1},worldFromClip:{value:new T.Matrix4()},clipFromWorld:{value:new T.Matrix4()},observer:{value:camera.position}});
const pyramid=pass(`
 uniform sampler2D source;
 uniform vec2 px;uniform bool isolate;
 vec3 sampleLight(vec2 d){
 vec3 c=clamp(texture2D(source,uv0+px*d).rgb,vec3(0.),vec3(6.2));
 if(isolate){float peak=max(c.r,max(c.g,c.b));c*=smoothstep(.12,.96,peak)*.94;}
 return c;
 }
 void main(){
 vec3 c=sampleLight(vec2(0.))*4.;
 for(int x=-1;x<=1;x+=2)for(int y=-1;y<=1;y+=2)c+=sampleLight(vec2(x,y)*.81)*2.+sampleLight(vec2(x,y)*1.84);
 gl_FragColor=vec4(c/16.,1.);
 }`,{source:{},px:{value:new T.Vector2()},isolate:{}});
const film=pass(`
 uniform sampler2D colorTex,b1,b2,b3,b4,b5,b6,sceneZ;
 uniform mat4 backProject;
 uniform vec3 viewer;
 uniform float lensNear,lensFar;
 // Defocus is applied before tone mapping. It increases both with the view path and with
 // distance into the hillside. Preserve in-focus towers and the river's reflected highlights.
 float linearZ(float z){return lensNear*lensFar/(lensFar-(lensFar-lensNear)*z);}
 vec3 distantImage(vec3 col,vec2 p,vec2 pixel){
 float depth=texture2D(sceneZ,p).x;
 if(depth>.9999995)return col;
 vec4 q=backProject*vec4(p*2.-1.,depth*2.-1.,1.);
 vec3 city=q.xyz/q.w;
 float dist=distance(viewer,city);
 if(dist<115.)return col;
 float hillside=max(0.,bankOffset(city.x)-city.z);
 float zone=length(vec2(abs(city.x)*.931,hillside*1.47));
 float across=smoothstep(442.,786.,city.z);
 float contours=zone+18.*sin(.041*city.x+.023*city.z)+9.*cos(.019*city.x-.073*city.z);
 float surround=max(smoothstep(136.,556.,contours),across*.73);
 float amount=max(surround*smoothstep(116.,618.,dist),smoothstep(594.,1210.,dist));
 float shield=(1.-smoothstep(14.,37.,abs(city.x-178.)))*smoothstep(-126.,-88.,city.z)*(1.-smoothstep(500.,827.,city.z));
 float water=1.-smoothstep(.09,1.6,abs(city.y+11.8));
 amount*=1.-.85*max(shield,water);
 if(amount<.012)return col;
 vec2 radius=pixel*(.47+3.14*amount)*clamp(1./(pixel.y*960.),.88,2.4);
 vec2 dir=vec2(.887,.462);
 vec3 sum=col*1.86;
 float weight=1.86,centerDepth=linearZ(depth);
 for(int i=0;i<12;i++){
 float f=(float(i)+.5)/12.;
 dir=mat2(-.737368,.675490,-.675490,-.737368)*dir;
 vec2 tp=clamp(p+dir*radius*sqrt(f),vec2(.0001),vec2(.9999));
 float z=linearZ(textureLod(sceneZ,tp,0.).x);
 float mask=smoothstep(-.235,-.047,(z-centerDepth)/max(1.,centerDepth));
 float w=mask*(1.-.58*f);
 sum+=textureLod(colorTex,tp,0.).rgb*w;weight+=w;
 }
 return mix(col,sum/weight,smoothstep(.0,.869,amount)*.955);
 }
 vec3 response(vec3 c){
 vec3 x=max(c-.00293,vec3(0.));
 x*=mix(vec3(.77),vec3(1.21),smoothstep(.006,.175,x));
 x=x*(2.06*x+.15)/(x*(2.01*x+.69)+.143);
 return pow(max(x,vec3(0.)),vec3(.47));
 }
 void main(){
 vec2 p=uv0;
 vec2 aberr=(p-.5)*pixelSize*.55;
 vec2 s=1./vec2(textureSize(colorTex,0));
 vec3 raw=vec3(texture2D(colorTex,p+aberr).r,texture2D(colorTex,p).g,texture2D(colorTex,p-aberr).b);
 // Sample a small, approximately circular point spread function. Stabilise subpixel wires and tiles.
 vec3 sum=vec3(0.);
 for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)sum+=texture2D(colorTex,p+vec2(i,j)*s*.69).rgb;
 float edge=clamp(length(raw-sum*.25),0.,1.);
 raw=mix(raw,sum*.25,.156+.128*edge);
 raw=distantImage(raw,p,s);
 // Six restrained rays from the aperture are driven only by high-radiance luminaires.
 vec3 diffraction=vec3(0.);
 for(int i=0;i<3;i++){
 float theta=1.04719755*float(i)+.07;
 vec2 dir=vec2(cos(theta),sin(theta))*s;
 for(int j=1;j<6;j++){
 float k=float(j);
 vec2 stepUV=dir*(k*1.55);
 diffraction+=max(texture2D(colorTex,p+stepUV).rgb-vec3(1.61),vec3(0.))*(.018/(1.+k*k));
 diffraction+=max(texture2D(colorTex,p-stepUV).rgb-vec3(1.61),vec3(0.))*(.018/(1.+k*k));
 }
 }
 raw+=diffraction;
 vec3 lens=texture2D(b1,p).rgb;
 raw+=.018*min(lens,vec3(1.7));
 vec3 halo=texture2D(b1,p).rgb*.083+texture2D(b2,p).rgb*.088+texture2D(b3,p).rgb*.105+texture2D(b4,p).rgb*.133+texture2D(b5,p).rgb*.158+texture2D(b6,p).rgb*.145;
 vec3 c=raw+halo*.445;
 float v=1.-.43*dot(p-.5,p-.5);
 c=response(c*vec3(.948,1.041,.901)*v);
 c+=vec3(.003,.004,.007);
 c+=.012*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(c,1.);
 }`,{colorTex:{value:shaded.texture},sceneZ:{value:full.depthTexture},backProject:depthAO.uniforms.worldFromClip,viewer:{value:camera.position},lensNear:depthAO.uniforms.nearZ,lensFar:depthAO.uniforms.farZ,...Object.fromEntries(bloom.map((b,i)=>['b'+(i+1),{value:b.texture}]))});
function resize(w=innerWidth,h=innerHeight,ratio=min(devicePixelRatio*1.16,sqrt(2730000/(w*h)))){
 renderer.setSize(w,h);renderer.setPixelRatio(ratio);
 const W=floor(w*ratio),H=floor(h*ratio);
 camera.aspect=w/h;camera.updateProjectionMatrix();
 for(let r of [full,shaded])r.setSize(W,H);
 if(hdr&&renderer.capabilities.maxSamples>=4&&W*H<3600000)full.samples=4;
 mirror.setSize(ceil(W*.951),ceil(H*1.04));mirror.samples=hdr&&renderer.capabilities.maxSamples>=2?2:0;
 bloom.forEach((b,i)=>b.setSize(max(2,W>>(i+1)),max(2,H>>(i+1))));
 depthAO.uniforms.px.value.set(1/W,1/H);U.pixelSize.value=1/H;
}
function render(){
 // All near-field joinery stays resident during orbit so the crest cannot visibly switch on a distance boundary.
 for(let l of detailGroups)l.g.visible=true;
 applyLens(camera);const m=refCam;
 m.copy(camera);applyLens(m,true);
 // Keep enough off-screen scenery to sample a complete ripple at the image boundary.
 const pe=m.projectionMatrix.elements;
 pe[0]/=1.118;pe[8]/=1.118;pe[5]/=1.242;pe[9]/=1.242;
 m.projectionMatrixInverse.copy(m.projectionMatrix).invert();
 water.material.uniforms.refClip.value.set(m.near,m.far);
 m.position.y=2*LEVEL-camera.position.y;m.up.set(0,-1,0);
 m.lookAt(controls.target.x,2*LEVEL-controls.target.y,controls.target.z);m.updateMatrixWorld();
 water.material.uniforms.mirrorVP.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse);
 U.isMirror.value=1;water.visible=false;
 renderer.setRenderTarget(mirror);renderer.render(scene,m);
 U.isMirror.value=0;water.visible=true;renderer.setRenderTarget(full);renderer.render(scene,camera);
 depthAO.uniforms.nearZ.value=camera.near;depthAO.uniforms.farZ.value=camera.far;
 depthAO.uniforms.clipFromWorld.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
 depthAO.uniforms.worldFromClip.value.copy(depthAO.uniforms.clipFromWorld.value).invert();
 depthAO.uniforms.focus.value=full.height*.5*camera.projectionMatrix.elements[5];screen(depthAO,shaded);
 let source=shaded;
 for(let b of bloom){
 pyramid.uniforms.source.value=source.texture;pyramid.uniforms.px.value.set(1/source.width,1/source.height);
 pyramid.uniforms.isolate.value=source===shaded;
 screen(pyramid,b);source=b;
 }
 screen(film,null);
}
