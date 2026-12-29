import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const {sin,cos,atan2,sqrt,abs,PI,max,min,floor,ceil,round,pow,exp,hypot}=Math, tau=2*PI;
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),mix=(a,b,t)=>a+(b-a)*t,sat=x=>min(1,max(0,x));
function smooth(a,b,x){let t=sat((x-a)/(b-a));return t*t*(3-2*t)}
const mid=(a,b,t=.5)=>a.map((x,i)=>mix(x,b[i],t)),offset=(a,x,y,z)=>[a[0]+x,a[1]+y,a[2]+z];
let rng=3019;
function random(a=0,b=1){rng=(Math.imul(rng,1664525)+1013904223)>>>0;return mix(a,b,rng/4294967296)}
function pick(...a){return a[floor(random()*a.length)]}
const scale=(c,s)=>c.map(x=>x*s),rgb=(h,k=1)=>new T.Color(h).multiplyScalar(k).toArray();
const LEVEL=-11.8;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.65,6600),refCam=camera.clone();
const canvas=document.querySelector('canvas'),renderer=new T.WebGLRenderer({canvas,powerPreference:'high-performance',preserveDrawingBuffer:true,alpha:false});
const controls=new OrbitControls(camera,canvas);
const U={launch:{value:new T.Vector4()},clockTime:{value:0},isMirror:{value:0},mist:{value:.00113},fogHue:{value:V(.0031,.0053,.0103)},pixelSize:{value:1}};
const M={stone:0,light:1,timber:2,tile:3,office:4,leaf:5,rock:6,waterfall:7,road:8,steel:9,glass:10,lantern:11,silt:12,plaster:13,rail:14,window:15};
const brass=rgb(0x98612e),chestnut=rgb(0x743721),ebony=rgb(0x30171a),clay=rgb(0x363641),stone=rgb(0x626069),jade=rgb(0x2c5047);
const amber=[2.65,.838,.074],honey=[1.88,.421,.035],pearl=[5.3,3.46,1.6],frost=[3.4,4.4,6.2],vermilion=[3.75,.126,.024];
const cube=new T.BoxGeometry(),pipe=new T.CylinderGeometry(.5,.5,1,10),pole=new T.CylinderGeometry(.5,.5,1,6),globe=new T.SphereGeometry(.5,12,9),sheet=new T.PlaneGeometry(),up=V(0,1,0);
const qy=a=>new T.Quaternion().setFromAxisAngle(up,a),euler=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ')),ident=qy(0);
const motion=[],detailGroups=[];
const materials=new Map();
function material(inst,k){
 const key=inst+':'+k;if(!materials.has(key))materials.set(key,makeSurface(inst,k));return materials.get(key)
}
// Each group has an independent transform and bounds. Fine objects are omitted outside their LOD radius.
class Batch{
 constructor(name,parent=scene,limit=Infinity){
 this.g=new T.Group();this.g.name=name;parent.add(this.g);this.bins=new Map();this.panels=new Map();this.limit=limit;
 }
 put(shape,x,y,z,w,h,d,c,k=0,q=ident,p=0,r=0){
 let key=shape.id*100+k,b=this.bins.get(key);
 if(!b){b={shape,k,m:[],color:[],info:[],pivots:[],gaits:[]};this.bins.set(key,b)}
 let tr=new T.Matrix4().compose(V(x,y,z),q,V(w,h,d));
 b.m.push(...tr.elements);b.color.push(...c);b.info.push(p,r);if(k===28){b.pivots.push(...this.skeleton);b.gaits.push(this.track||0,this.limb||0,this.phaseOffset||0,this.velocity||0)}
 return b.m.length/16-1;
 }
 box(x,y,z,w,h,d,c,k=0,p=0,r=0,q=ident){return this.put(cube,x,y,z,w,h,d,c,k,q,p,r)}
 rod(a,b,w,c,k=0,d=w,shape=cube,p=0,r=0){
 let A=V(...a),v=V(...b).sub(A),l=v.length();if(l<.0001)return;
 let B=A.addScaledVector(v,.5),q=new T.Quaternion().setFromUnitVectors(up,v.normalize());
 return this.put(shape,B.x,B.y,B.z,w,l,d,c,k,q,p,r);
 }
 ribbon(a,b,c,d,color,k=0,p=0,r=0,tex=[0,0,1,0,1,1,0,1]){
 let bch=this.panels.get(k);if(!bch){bch={pos:[],color:[],info:[],uv:[],idx:[]};this.panels.set(k,bch)}
 let j=bch.pos.length/3;
 bch.pos.push(...a,...b,...c,...d);bch.idx.push(j,j+1,j+2,j,j+2,j+3);
 bch.uv.push(...tex);for(let i=0;i<4;i++){bch.color.push(...color);bch.info.push(p,r)}
 }
 finish(){
 for(let {shape,k,m,color,info,pivots,gaits} of this.bins.values()){
 let geo=shape.clone();
 geo.setAttribute('pigment',new T.InstancedBufferAttribute(new Float32Array(color),3));
 geo.setAttribute('params',new T.InstancedBufferAttribute(new Float32Array(info),2));
 if(k===28){
 geo.setAttribute('skeletonPose',new T.InstancedBufferAttribute(new Float32Array(pivots),4));
 geo.setAttribute('walker',new T.InstancedBufferAttribute(new Float32Array(gaits),4));
 }
 let obj=new T.InstancedMesh(geo,material(true,k),m.length/16);obj.instanceMatrix.array.set(m);obj.computeBoundingSphere();obj.userData.kind=k;this.g.add(obj)
 }
 for(let [k,b] of this.panels){
 let geo=new T.BufferGeometry();
 for(let [name,a,n] of [['position',b.pos,3],['pigment',b.color,3],['params',b.info,2],['uv',b.uv,2]])geo.setAttribute(name,new T.Float32BufferAttribute(a,n));
 geo.setIndex(b.idx);geo.computeVertexNormals();if(k===6&&this.weathered)softenJoints(geo,this.weathered);geo.computeBoundingSphere();let obj=new T.Mesh(geo,material(false,k));obj.userData.kind=k;this.g.add(obj)
 }
 this.bins.clear();this.panels.clear();
 if(isFinite(this.limit)){let bounds=new T.Box3().setFromObject(this.g);detailGroups.push({g:this.g,center:bounds.getCenter(V()),limit:this.limit})}
 return this.g;
 }
}
function textureCanvas(w,h,paint){
 let c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'),w,h);
 let t=new T.CanvasTexture(c);t.anisotropy=4;t.wrapS=t.wrapT=T.RepeatWrapping;return t
}
function noiseTexture(){
 let w=512,a=new Uint8Array(w*w*4);
 for(let j=0;j<a.length;j++)a[j]=random(0,256);
 let t=new T.DataTexture(a,w,w);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t
}
U.grain={value:noiseTexture()};
const chunks=`
uniform float clockTime,isMirror,mist,pixelSize;
uniform vec3 fogHue;
uniform sampler2D grain;
float sat(float x){return clamp(x,0.,1.);}
float sq(float v){return v*v;}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n2(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);return textureLod(grain,(i+f+.5)/512.,0.).r;}
float fb(vec2 p){
 mat2 m=mat2(1.61,1.24,-1.24,1.61);
 return .52*n2(p)+.25*n2(m*p)+.135*n2(m*m*p)+.068*n2(m*m*m*p)+.027*n2(m*m*m*m*p);
}
vec3 air(vec3 col,vec3 wp){
 vec3 delta=wp-cameraPosition;
 float h=max(0.,wp.y);
 float dist=length(delta);
 float amount=dist*mist*mix(1.09,.83,smoothstep(35.,240.,h));
 float v=exp(-amount*amount);
 vec3 sky=fogHue*mix(1.,.58,smoothstep(.0,.36,delta.y/dist));
 float basin=exp(-abs(wp.y-72.)*.013);
 vec3 haze=vec3(.0063,.0036,.0035)*basin*(.6+.65*n2(wp.xz*.008))*smoothstep(125.,550.,dist)*(1.-smoothstep(720.,1630.,dist));
 float local=(1.-smoothstep(270.,830.,dist))*(1.-smoothstep(80.,192.,cameraPosition.y));
 float thermal=exp(-sq((wp.y-28.)/44.))*smoothstep(255.,615.,dist);
 sky*=1.-.79*local;
 haze+=vec3(.012,.017,.026)*thermal*fb(wp.xz*.009+vec2(clockTime*.001,0.))*(1.-smoothstep(745.,1340.,dist));
 vec3 safe=max(col,vec3(0.));float peak=max(safe.x,max(safe.y,safe.z));
 if(!(peak>=0.))safe=vec3(0.);else safe*=min(1.,8./max(.001,peak));
 float depthBand=length(vec2(abs(wp.x)*.908,max(.0,-wp.z)*1.41));
 float region=max(smoothstep(124.,737.,depthBand),smoothstep(356.,785.,wp.z));
 float attached=1.-smoothstep(1320.,2170.,dist);
 float atmosphere=region*smoothstep(148.,811.,dist)*attached;
 float veil=(.51+.52*basin)*(.73+.33*n2(wp.xz*.00438));
 vec3 ambient=vec3(.0038,.0053,.0104)*veil*atmosphere;
 vec3 skyLight=sky+haze*(1.-.9*local);
 return mix(skyLight,safe,v*(1.-.196*atmosphere))+ambient;
}
float bankOffset(float x){
 float t=clamp((abs(x)-154.)/666.,0.,1.);
 return t*t*(3.-2.*t)*(79.*sin(x*.00363)+51.*sin(x*.0022-1.)+9.*sin(x*.012));
}
float radiant(vec3 P){
 vec3 d=vec3(max(abs(P.x+5.)-128.,0.),P.y-35.,P.z+30.);
 return 1190./(1190.+dot(d,d));
}
`;
