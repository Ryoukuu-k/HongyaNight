// Two cached directional depth maps, sampled with PCF. They are rebuilt on load, never on the fly during camera movement.
// Omit vehicles, swaying lights, particle spray and cutout foliage from the baked occluder set.
const coverGLSL=`
uniform highp sampler2D vaultA,vaultB;
uniform mat4 shadowA,shadowB;
float coverAt(sampler2D field,mat4 matrix,vec3 point,vec3 normal){
 vec3 q=(matrix*vec4(point+.077*normal,1.)).xyz*.5+.5;
 if(any(lessThan(q,vec3(.001)))||any(greaterThan(q,vec3(.999))))return 1.;
 vec2 stepUV=1./vec2(textureSize(field,0));float r=0.;
 float bias=.00022;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
 float z=textureLod(field,q.xy+vec2(i,j)*stepUV*1.19,0.).r;
 r+=smoothstep(-.00039,.000019,z-q.z+bias);
 }
 float border=min(min(q.x,q.y),min(1.-q.x,1.-q.y));
 return mix(1.,r/9.,smoothstep(.0,.038,border));
}
`;
function captureOcclusion(){
 let saved=[];
 scene.traverse(o=>{
 if(!o.material)return;
 if(o===water||o.renderOrder===-100||o.isPoints||[1,5,7,11,16,17,26,44,47].includes(o.userData.kind)||o.parent.name==='双向交通与车灯'||o.parent.name==='行人与店门细节'||o.parent.name==='临江观景厢'){
 saved.push([o,o.visible]);o.visible=false
 }
 });
 scene.overrideMaterial=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false});
 function bake(label,origin,focus,w,h,x,y){
 let c=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,1,700);
 c.position.copy(origin);c.lookAt(focus);c.updateMatrixWorld();
 let t=new T.WebGLRenderTarget(x,y,{depthTexture:new T.DepthTexture(x,y,T.UnsignedIntType)});
 renderer.setRenderTarget(t);renderer.render(scene,c);
 U['vault'+label]={value:t.depthTexture};
 U['shadow'+label]={value:new T.Matrix4().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)}
 }
 bake('A',V(-60,411,121),V(5,25,7),440,298,3584,2304);
 bake('B',V(237,184,389),V(25,33,7),494,259,3584,1792);
 renderer.setRenderTarget(null);
 scene.overrideMaterial.dispose();scene.overrideMaterial=null;
 saved.forEach(([o,v])=>o.visible=v)
}
