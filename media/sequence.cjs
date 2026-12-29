// Camera, surface, and two optical passes used exclusively by the film.
module.exports=(patch,read)=>{
 patch('U.grain={value:noiseTexture()};',`U.grain={value:noiseTexture()};
 U.movieNow={value:77};`);
 patch('uniform float clockTime,isMirror,mist,pixelSize;', 'uniform float clockTime,isMirror,mist,pixelSize,movieNow;');
 patch('vec3 air(vec3 col,vec3 wp){',read('media/dusk.glsl')+'\nvec3 air(vec3 col,vec3 wp){\n if(movieNow<15.2)col=lightUp(col,wp);');
 patch('const glassRig=',read('media/engraving.js')+'\nconst glassRig=');
 patch('window.night={glassRig,','window.night={setSecond,glassRig,');
 patch('screen(film,null);','screen(film,null); if(U.movieNow.value>=18&&U.movieNow.value<22)drawEdges();');
 patch('const film=pass(',read('media/letters.js')+'\nconst film=pass(');
 patch('vec3 nightGrade(vec3 c,vec2 p){',read('media/letters.glsl')+'\nvec3 nightGrade(vec3 c,vec2 p){');
 patch('return outc*(1.-shadeRig.z*dot(p-.5,p-.5));','return lineType(outc*(1.-shadeRig.z*dot(p-.5,p-.5)),p);');
 patch('glassRig:{value:glassRig},shadeRig:', 'titleMap:{value:wordsMap},wordPlane:{value:wordPlane},wordParam:{value:wordParam},glassRig:{value:glassRig},shadeRig:');
 patch('let nc=style===1', 'if(cy>23&&cy<54&&cx>-35&&cx<46)contourRoof(pos,W,nt,side);let nc=style===1');
 patch('function gable(b,fine,x,y,z,w,d,h){','function gable(b,fine,x,y,z,w,d,h){ if(y>18&&x>-33&&x<48)outlineGable(x,y,z,w,d,h);');

}

