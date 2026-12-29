uniform sampler2D titleMap;
uniform vec4 wordPlane,wordParam;
vec3 lineType(vec3 c,vec2 p){
 if(movieNow>18.&&movieNow<22.){
 float k=movieNow-18.-p.x*1.393-.24*(1.-p.y);
 float s=smoothstep(.0,.55,k)*(1.-smoothstep(1.4,2.21,k));
 float z=linearZ(textureLod(sceneZ,p,0.).x);
 vec4 r=backProject*vec4(2.*p-1.,textureLod(sceneZ,p,0.).x*2.-1.,1.);
 vec3 world=r.xyz/r.w;
 s*=smoothstep(18.,25.,world.y)*(1.-smoothstep(37.,42.,world.y))*(1.-smoothstep(38.,50.,z));
 c=mix(c,c*vec3(.32,.36,.41)+vec3(.022,.034,.055),s*.863);
 }
 if(wordParam.x<.0001)return c;
 vec2 s=(p-wordPlane.xy)/wordPlane.zw;
 float veil=1.-smoothstep(.16,1.12,length(s*vec2(1.03,1.34)));
 if(veil<=.0)return c;
 float depth=linearZ(textureLod(sceneZ,p,0.).r);
 float projected=smoothstep(.985,1.003,depth/wordParam.y);
 float alpha=wordParam.x;
 vec3 result=mix(c,vec3(.012,.023,.053),veil*alpha*(wordParam.z==1.?.78:.702));
 if(max(abs(s.x),abs(s.y))<=.5){
 vec4 text=texture2D(titleMap,s+.5);
 result=mix(result,text.rgb,projected*alpha*min(1.,text.a*1.17));
 }
 return result;
}
