// Film settings: plane of focus in camera space, lens diameter (as
// fraction of frame height), exposure and sample rotation.
vec3 focusPass(vec3 original,vec2 p,vec2 px){
 if(glassRig.y<.000001)return original;
 float z=linearZ(textureLod(sceneZ,p,0.).r),h=1./px.y;
 float f=glassRig.x;
 float base=glassRig.y*h;
 float CoC=clamp(base*(1.-f/z),-.047*h,.039*h);
 float rad=abs(CoC);if(rad<.56)return original;
 float phase=glassRig.w+6.28*hash(floor(p/px));
 vec2 dir=vec2(cos(phase),sin(phase));
 vec3 sum=original*.64;float total=.64;
 for(int j=0;j<36;j++){
  dir=mat2(-.737368,.675490,-.675490,-.737368)*dir;
  vec2 tc=clamp(p+px*dir*sqrt((float(j)+.5)/36.)*rad,.0001,.9999);
  float other=linearZ(textureLod(sceneZ,tc,0.).r);
  float w=1.-smoothstep(.021,.13,(z-other)/max(.1,z));
  vec3 q=textureLod(colorTex,tc,0.).rgb;
  sum+=q*w;total+=w;
 }
 return mix(original,sum/total,smoothstep(.5,1.65,rad));
}
vec3 nightGrade(vec3 c,vec2 p){
 float v=dot(c,vec3(.2126,.7152,.0722));
 float low=1.-smoothstep(.022,.35,v);
 vec3 cool=vec3(.004,.013,.033)*low;
 vec3 outc=c*(.978+.046*smoothstep(.11,.41,v))+cool;
 outc=mix(outc,vec3(v),.054*smoothstep(.33,.91,v));
 return outc*(1.-shadeRig.z*dot(p-.5,p-.5));
}
