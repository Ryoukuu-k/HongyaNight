// Travel along the ceramic lip, then from the central gables to each wing.
// The mirrored river pass receives the very same world-space light field.
vec3 lightUp(vec3 c,vec3 p){
 float t=movieNow;
 float facade=(1.-smoothstep(98.,162.,abs(p.x)))*(1.-smoothstep(58.,75.,-p.z))*(1.-smoothstep(14.,36.,p.z))*(1.-smoothstep(55.,72.,p.y));
 float tile=(1.-smoothstep(7.55,8.39,abs(p.x+7.70)))*(1.-smoothstep(7.91,9.01,abs(p.z+27.)))*smoothstep(29.1,29.9,p.y)*(1.-smoothstep(35.2,36.1,p.y));
 float phase=max(0.,p.x+15.13)+.491*max(0.,-p.z-19.1);
 float at=.239+phase*.283;
 float line=smoothstep(at,at+.925,t);
 float cone=smoothstep(at-.72,at+1.452,t);
 float key=smoothstep(.47,1.73,max(c.x,max(c.y,c.z)));
 float lip=mix(cone,line,key);
 float r=length(vec3((p.x+9.)*.663,(p.y-30.)*1.31,(p.z+24.)*.697));
 float off=6.26+min(6.76,r*.111)+.74*(hash(floor(p.xz*.137))-.5);
 float start=off+1.14*(hash(vec2(floor(p.x*.107),floor(p.y*.228)))-.5);
 float lit=smoothstep(start-.33,start+1.31,t);
 float dusk=.071+.224*smoothstep(2.,7.,t);
 float ambient=mix(.32+.68*smoothstep(2.9,13.,t),dusk,facade);
 float factor=mix(ambient,1.,lit);
 factor=mix(factor,.004+.996*lip,tile);
 float lift=smoothstep(.0,1.3,t);
 vec3 moon=vec3(.007,.013,.027)*(.32+.72*sqrt(clamp(dot(c,vec3(.3,.48,.17)),.0,1.)));
 vec3 base=mix(moon,c*vec3(.98,1.,1.),factor);
 return base*(.42+.58*lift);
}
