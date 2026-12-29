// Binned local illumination. Build a compact world-space index. Each fragment searches only overlapping light spheres.
const bulbs=[];
function emit(x,y,z,color,power,radius=5,axis=0){
 bulbs.push({x,y,z,c:scale(color,power),r:radius,axis})
}
function indexLights(){
 const W=208,H=36,D=240,cap=16;
 let cells=new Map(),parameters=new Float32Array(ceil((bulbs.length+1)/64)*64*8);
 bulbs.forEach(({x,y,z,c,r,axis},i)=>{
 parameters.set([x,y,z,1/(r*r),...c,axis],8*(i+1));
 for(let a=max(0,floor((x+576-r)/6));a<=min(W-1,floor((x+576+r)/6));a++)
 for(let b=max(0,floor((y+24-r)/6));b<=min(H-1,floor((y+24+r)/6));b++)
 for(let d=max(0,floor((z+396-r)/6));d<=min(D-1,floor((z+396+r)/6));d++){
 let distance=hypot(x+573-6*a,y+21-6*b,z+393-6*d);
 if(distance>r+5.22)continue;
 let key=(d*H+b)*W+a;
 if(!cells.has(key))cells.set(key,[]);
 cells.get(key).push([i+1,max(...c)/(.24+distance*distance)])
 }
 });
 // An empty 6 m cell costs one pointer, not 16 light records. Keep a single grid
 // across the hill, bridge and opposite bank so crossing the old radius cannot switch lights.
 const pages=new Float32Array(W*H*D),rows=ceil((cells.size+1)/256);
 const indices=new Float32Array(rows*256*cap);
 let slot=0,clipped=0;
 for(let [key,entries] of cells){
 const a=key%W,b=floor(key/W)%H,d=floor(key/(W*H));
 const k=(floor(d/8)*H+b)*(W*8)+(d%8)*W+a;
 pages[k]=++slot;
 if(entries.length>cap)clipped++;
 entries.sort((a,b)=>b[1]-a[1]);entries.slice(0,cap).forEach(([n],i)=>indices[slot*cap+i]=n)
 }
 function texture(data,w,h,fmt=T.RGBAFormat){
 let t=new T.DataTexture(data,w,h,fmt,T.FloatType);
 t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return {value:t}
 }
 U.lightPages=texture(pages,W*8,H*D/8,T.RedFormat);
 U.zoneIndex=texture(indices,1024,rows);
 U.zoneLight=texture(parameters,128,parameters.length/512);
 Object.assign(illuminationSurvey,{slots:slot,clipped,lights:bulbs.length,
 bounds:[[-576,672],[-24,192],[-396,1044]],bytes:pages.byteLength+indices.byteLength+parameters.byteLength,
 maxTexture:max(W*8,H*D/8,1024,rows,parameters.length/512)})
}
const illuminationSurvey={};
const lightCode=`
uniform highp sampler2D zoneIndex,zoneLight,lightPages;
vec3 streetLight(vec3 P,vec3 N,vec3 V,vec3 base,float rough,float metal){
 ivec3 id=ivec3(floor((P+vec3(576.,24.,396.))/6.));
 if(any(lessThan(id,ivec3(0)))||any(greaterThanEqual(id,ivec3(208,36,240))))return vec3(0.);
 int slot=int(texelFetch(lightPages,ivec2(id.x+208*(id.z%8),id.y+36*(id.z/8)),0).r);
 if(slot==0)return vec3(0.);
 vec3 sum=vec3(0.);
 for(int i=0;i<4;i++){
 ivec4 offset=ivec4(texelFetch(zoneIndex,ivec2((slot%256)*4+i,slot/256),0));
 for(int j=0;j<4;j++){
 int index=offset[j];if(index==0)return sum;
 vec4 pos=texelFetch(zoneLight,ivec2((index%64)*2,index/64),0);
 vec3 ray=pos.xyz-P;float d2=dot(ray,ray);
 if(d2*pos.w>=1.)continue;
 vec4 power=texelFetch(zoneLight,ivec2((index%64)*2+1,index/64),0);
 vec3 dir=ray*inversesqrt(max(.00001,d2));
 float attenuation=sq(1.-d2*pos.w)/(.39+d2);
 if(power.w!=0.)attenuation*=smoothstep(-.05,.78,-dir.y*sign(power.w));
 vec3 incident=power.rgb*attenuation;
 sum+=reflectance(N,V,dir,incident,base,max(rough,.36),metal)+.065*incident*base;
 }
 }
 return sum;
}
`;

// Small, depth-tested scattering volumes around the lamp filaments. The integral has a softened finite core.
function lampScatter(){
 let pos=[],tint=[],attributes=[];
 function mote(x,y,z,c,r,s,glint){
 pos.push(x,y,z);tint.push(...c);attributes.push(r,s,glint)
 }
 for(let {x,y,z,r,c,axis} of bulbs){
 let flux=max(...c);
 if(flux<1.72)continue;
 let light=scale(c,1/flux);
 if(axis<0&&r>10&&(z<116||y<55))mote(x,y,z,light,4.37,.057,1);
 else if(r>6&&flux>12)mote(x,y+.26,z,light,4.01,.014,.05);
 else if(axis===0&&c[0]>c[1]*6)mote(x,y,z+.18,light,1.03,.068,.15)
 }
 for(let i=10;i<72;i+=2)for(let s of [-1,1])mote(BX+s*7.93,70.21,i*12, [.69,.85,1.],4.51,.028,.7);
 let g=new T.BufferGeometry();
 for(let [name,values] of [['position',pos],['tint',tint],['lamp',attributes]])g.setAttribute(name,new T.Float32BufferAttribute(values,3));
 let m=new T.ShaderMaterial({uniforms:U,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
 vertexShader:chunks+`
 attribute vec3 tint,lamp;varying vec3 color;varying float glint;
 void main(){
 vec4 eye=modelViewMatrix*vec4(position,1.);
 float d=max(.02,-eye.z);
 float diameter=lamp.x*projectionMatrix[1][1]/(pixelSize*d);
 float screenSize=clamp(diameter,2.,148.);
 color=tint*lamp.y*exp(-sq(mist*d))*min(1.,diameter/screenSize);
 glint=lamp.z;
 eye.z+=min(lamp.x*.175,.39);
 gl_Position=projectionMatrix*eye;gl_PointSize=screenSize;
 }`,
 fragmentShader:chunks+`
 varying vec3 color;varying float glint;
 void main(){
 vec2 p=gl_PointCoord-.5;float l=length(p);
 float scatter=pow(max(0.,1.-l*2.),2.)/(1.+sq(l*9.));
 float ray=exp(-abs(p.y)*93.-abs(p.x)*6.)+.51*exp(-abs(p.x)*118.-abs(p.y)*12.);
 gl_FragColor=vec4(color*(scatter+glint*ray*.53),1.);
 }`});
 const mistPoints=new T.Points(g,m);mistPoints.name='灯下湿雾';mistPoints.renderOrder=9;scene.add(mistPoints)
}
