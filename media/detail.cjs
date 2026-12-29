// Film-only construction details, without disturbing the site RNG.
module.exports=(patch,read)=>{
 patch('N=ceil(W/1.54)+8;', 'N=ceil(W/((abs(cx+7.7)<1||abs(cx+9.2)<.5)?.152:1.54))+8;');
 patch('b.rod(pos(u,0,-.155),pos(v,0,-.155)',read('media/joinery.js')+'b.rod(pos(u,0,-.155),pos(v,0,-.155)');
 patch('const segments=24;', 'const segments=48;');
 patch('[.405,.5],[.38,.21],[.31,.21],[.24,.26],[.144,.25],[.09,.48],[.001,.51]',
 '[.431,.522],[.41,.503],[.394,.43],[.384,.371],[.355,.41],[.339,.354],[.308,.315],[.243,.311],[.178,.363],[.144,.347],[.099,.484],[.023,.501],[.001,.51]');
 patch('if(j===7)y+=.19*(.5+.5*cos(a*6));','if(j>9&&j<13)y+=.136*pow(.5+.5*cos(a*6.),1.4);');
 patch('float finish=.11+.71*rim+.51*stamp+.48*(1.-smoothstep(.043,.099,length(loc.xz)));',
 `float patina=1.-smoothstep(.006,.023,abs(length(loc.xz)-.345));
 float finish=(.056+.16*rim+.59*stamp+.33*patina+.55*(1.-smoothstep(.043,.099,length(loc.xz))));
 float dirt=texture2D(grain,P.xy*.497).r;
 C*=.54+.51*dirt;
 float spec=pow(max(0.,dot(normalize(vec3(-.2,.51,.91)+V),n)),23.);
 L+=vec3(.124,.078,.032)*spec*(.769+.88*dirt);`);
 patch('rough=.51+.29*wav;ao=.85;',`float grainClose=1.-smoothstep(12.,40.,distance(P,cameraPosition));
 vec2 plank=vec2(P.x+P.z,P.y);
 float fibers=texture2D(grain,(plank*vec2(.292,.038)+.026*wav)).r;
 float vein=.5+.5*sin(452.*plank.x+5.*wav+6.9*fibers);
 C*=mix(1.,.627+.53*fibers+.182*vein,grainClose);
 rough=.51+.29*wav-.137*grainClose*vein;ao=.85;`);
 patch('b.put(pipe,X,Y+1.56,z,.434',`if(variant===16||variant===46||variant===17){
 const C=rgb(0x95632b);
 for(let [h,d,w] of [[.718,.447,.052],[.806,.454,.022],[3.08,.451,.089],[3.181,.444,.041],[3.247,.466,.109]]){
 fine.put(pipe,X,Y+h,z,d,w,d,C,14)
 }
 for(let h of [.947,3.015])for(let j=-1;j<=1;j++){
 const a=j*.78;
 fine.put(globe,X+.213*sin(a),Y+h,z+.213*cos(a),.038,.038,.038,C,14)
 }
 }
 b.put(pipe,X,Y+1.56,z,.434`);
 patch('fine.put(globe,X+bay*.5,y+.72,z+.061',`if(x>-68&&x<-46&&y>23&&y<30){
 for(let side of [-1,1]){
 for(let d of [-1,1]){
 const joint=[X+bay*.5+side*.202,y+.717+d*.085,z+.031];
 fine.rod([X+bay*.5+side*.081,y+.72+d*.174,z+.031],joint,.027,brass,14);
 fine.rod(joint,[X+bay*.5+side*.113,y+.717,z+.031],.024,brass,14)
 }
 }
 for(let c of [.189,.812]){
 fine.box(X+bay*c,y+1.114,z+.088,.046,.112,.031,rgb(0xa2733e),14);
 fine.put(globe,X+bay*c,y+1.108,z+.104,.022,.022,.022,brass,14)
 }
 }
 fine.put(globe,X+bay*.5,y+.72,z+.061`);
 patch('c+=wake*vec3(.18,.29,.38)*pow(fb(local*1.75+clockTime*.75),2.4);',
 `float eddy=fb(vec2(local.x*.69+clockTime*1.18,local.y*2.14+sin(local.x*.21)));
 float hood=1.-smoothstep(.0,2.,abs(abs(local.y)-max(.1,16.-local.x)*.44));
 float bow=hood*smoothstep(8.,14.,local.x)*(1.-smoothstep(15.8,17.25,local.x));
 float bubbles=fb(local*vec2(2.31,3.979)+vec2(clockTime,clockTime*.14));
 float froth=(.52*wake+.29*bow)*smoothstep(.236,.806,eddy*.57+bubbles*.43);
 c+=vec3(.22,.41,.54)*froth;`);
 patch('let obj=b.finish();\n motion.push(t=>{\n let x=(t*4.71+1948)%3800-1900;', read('media/ferry-detail.js')+'\n let obj=b.finish();\n motion.push(t=>{\n let x=(t*4.71+1948)%3800-1900;');
 // Use a single seed at the foot of each column, never at a world-space
 // height crossing the shaft. Retain the surrounding exposure at distance.
 patch('float foot=(.062+1.29*exp(-(3.84+2.11*n2(P.xz))*st.y))*(.28+1.39*n2(P.xz*.629+floor(P.y*.22)));',`
 float hall=(1.-smoothstep(9.,14.,abs(P.x+58.)))*(1.-smoothstep(18.,23.,d));
 float seed0=n2(P.xz*.629+floor(P.y*.22));
 float grain1=texture2D(grain,vec2(1.381*st.x,.068*st.y)).g;
 float local1=n2(P.xz*.629+floor((P.y-3.04*st.y+1.39)*.22));
 float foot=(.062+1.29*exp(-(3.84+2.11*n2(P.xz))*st.y))*mix(.28+1.39*seed0,.378+1.12*local1,hall);
 foot*=mix(1.,.847+.212*grain1+.063*fb(vec2(st.x*26.,st.y*2.165)),hall);
 `);
 patch('room+=.38*smoothstep(.83,.91,g.y);',`room+=.38*smoothstep(.83,.91,g.y);
 room*=1.-.386*smoothstep(.957,1.,cos(g.x*83.6+tint))*(1.-smoothstep(.1,.56,g.x));
 room+=.16*pow(smoothstep(.073,.955,abs(g.x*2.-1.)),2.)*(.374+.626*tint);`);
 patch('vec3 liquid=tint*energy+.024*sun;',`vec3 liquid=tint*energy+.024*sun;
 liquid+=vec3(.115,.203,.251)*pow(v0,5.)*(.27+.842*whorl+.247*clumps);
 liquid*=1.109;`);
 patch('a*a*f*drift*mix(.187,.012,s)', 'a*a*f*drift*mix(.279,.019,s)');
}

