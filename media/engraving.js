// Vector reveal from the same parametric curves as the roof patches.
// Never use mesh edges: triangles and hidden faces do not appear.
const strokes=[],edgeScene=new T.Scene();
let edgePass;
function curve(fn,n,w,a){
 let q=fn(0);
 for(let i=1;i<=n;i++){
 const p=fn(i/n);strokes.push([q,p,w,a]);q=p
 }
}
function contourRoof(pos,W,nt,side){
 curve(u=>pos(u,0,.134),68,2.29,1);
 curve(u=>pos(u,0,-.196),68,1.31,.879);
 curve(v=>pos(0,v,.406),27,2.13,1);
 curve(u=>pos(u,1,.408),4,1.883,1);
 for(let j=1;j<nt;j+=6)curve(v=>pos(j/nt,v,.107),17,1.38,.72);
 for(let j=1;j<=3;j++)curve(u=>pos(u,j*.25,.102),38,1.037,.357);
}
function outlineGable(x,y,z,w,d,h){
 for(let s of [-1,1]){
 let p=(u,v)=>[x+.5*w*s*(1-v),y+h*v+.097+.17*pow(abs(2*u-1),5)-.35*v*(1-v),z+(u-.5)*d];
 curve(u=>p(u,0),4,1.98,1.);
 for(let j=0;j<=14;j++)curve(v=>p(j/14,v),6,j%14===0?2.11:1.36,j%14===0?1:.738);
 for(let i=1;i<=2;i++)curve(u=>p(u,i*.3333),14,1.21,.523);
 const e=offset(p(1,0),0,-.321,0);
 curve(q=>offset(e,-w*s*.5*q,0,0),1,1.522,.775);
 }
 curve(u=>[x,y+h+.296,z+(u-.5)*(d+.32)],1,2.,1.)
}
function drawEdges(){
 if(!edgePass){
 const g=new T.BufferGeometry(),A=[],B=[],K=[];
 for(const [a,b,w,f] of strokes){
 for(const [j,s] of [[0,-1],[1,-1],[1,1],[1,1],[0,1],[0,-1]]){
 A.push(...a);B.push(...b);K.push(j,s,w,f)
 }
 }
 g.setAttribute('position',new T.Float32BufferAttribute(A,3));g.setAttribute('other',new T.Float32BufferAttribute(B,3));
 g.setAttribute('label',new T.Float32BufferAttribute(K,4));
 edgePass=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,
 uniforms:{...U,depthMap:{value:full.depthTexture},nearZ:{value:0},farZ:{value:0},resolution:{value:new T.Vector2()}},
 vertexShader:`
 attribute vec3 other;attribute vec4 label;
 uniform vec2 resolution;varying vec4 coords;
 void main(){
 vec4 a=projectionMatrix*viewMatrix*vec4(position,1.);
 vec4 b=projectionMatrix*viewMatrix*vec4(other,1.);
 if(a.w<.31||b.w<.31){gl_Position=vec4(2.,2.,0.,1.);return;}
 vec2 edge=(b.xy/b.w-a.xy/a.w)*resolution;
 vec2 normal=normalize(vec2(edge.y,-edge.x)+vec2(.00001));
 vec4 t=mix(a,b,label.x);
 float thickness=label.z*resolution.y/834.;
 t.xy+=normal*(thickness+1.06)*label.y*t.w/resolution;
 coords=vec4(label.y,thickness,label.w,t.w);
 gl_Position=t;
 }`,
 fragmentShader:`
 uniform float movieNow,nearZ,farZ; uniform vec2 resolution;
 uniform sampler2D depthMap;varying vec4 coords;
 void main(){
 vec2 uv=gl_FragCoord.xy/resolution;
 float z=texture2D(depthMap,uv).x;
 float d=nearZ*farZ/(farZ-(farZ-nearZ)*z);
 if(d<coords.w-.077||d>coords.w+1.39)discard;
 float drift=movieNow-18.-uv.x*1.393-.24*(1.-uv.y);
 float key=smoothstep(.061,.565,drift)*(1.-smoothstep(1.42,2.209,drift));
 float stroke=clamp(.5+.5*coords.y-.5*(coords.y+1.06)*abs(coords.x),0.,1.);
 gl_FragColor=vec4(vec3(1.,.867,.644),stroke*key*coords.z*.923);
 }`});
 const line=new T.Mesh(g,edgePass);line.frustumCulled=false;edgeScene.add(line)
 }
 edgePass.uniforms.resolution.value.set(full.width,full.height);
 edgePass.uniforms.nearZ.value=camera.near;edgePass.uniforms.farZ.value=camera.far;
 const auto=renderer.autoClear;renderer.autoClear=false;renderer.render(edgeScene,camera);renderer.autoClear=auto
}
