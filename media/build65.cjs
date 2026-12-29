// The interactive page and the negative share a source tree. Only the
// negative receives the additional variable-aperture depth pass.
const fs=require('fs'),path=require('path'),read=f=>fs.readFileSync(f,'utf8');
fs.mkdirSync('prints',{recursive:true});
const list=JSON.parse(read('build.cjs').split('const list=')[1].split(';')[0].replaceAll("'",'"'));
let s=list.map(f=>read('src/'+f+'.js')).join('\n');
function patch(old,b){if(!s.includes(old))throw Error(old);s=s.replace(old,()=>b)}
patch('const film=pass(', 'const glassRig=new T.Vector4(0,0,1,0), shadeRig=new T.Vector4(1,0,0,0);\nconst film=pass(');
patch('uniform float lensNear,lensFar;','uniform float lensNear,lensFar; uniform vec4 glassRig,shadeRig;');
patch('vec3 response(vec3 c){',read('media/optics.glsl')+'\n vec3 response(vec3 c){');
patch('raw=distantImage(raw,p,s);','raw=focusPass(distantImage(raw,p,s),p,s);');
patch('raw+=diffraction;', 'raw+=diffraction*(1.0-smoothstep(0.,.004,glassRig.y));');
patch('vec3 c=raw+halo*.445;', 'vec3 c=raw+halo*(.377+shadeRig.y);');
patch('vec3(.948,1.041,.901)*v','vec3(.942,1.035,.942)*v*shadeRig.x');
patch('c+=vec3(.003,.004,.007);','c=nightGrade(c,p);');
patch('lensNear:depthAO.uniforms.nearZ','glassRig:{value:glassRig},shadeRig:{value:shadeRig},lensNear:depthAO.uniforms.nearZ');
patch('window.night={','window.night={glassRig,shadeRig,');
patch('function roof(b,fine,cx,cy,cz,width,depth,rise,style=0){', 'function roof(b,fine,cx,cy,cz,width,depth,rise,style=0){(window.roofs??=[]).push([cx,cy,cz,width,depth,rise,style]);');
patch('let nc=7;', 'let nc=style===1||Math.abs(cx+7.7)<1?16:10;');
patch('let u=i/nt,tone=rgb(pick(0x42404a,0x39363b,0x343038,0x504841));','let u=i/nt,tone=rgb(pick(0x42404a,0x39363b,0x343038,0x504841));'+read('media/macro.js'));
require('./detail.cjs')(patch,read);
patch('let x=(t*4.71+1948)%3800-1900;', 'let x=((t+(window.boatOffset||0))*4.71+1948)%3800-1900;');
require('./sequence.cjs')(patch,read);
s=s.replace('__FACADES__',()=>fs.readFileSync('src/atlas.webp').toString('base64'));
const out=require('esbuild').buildSync({stdin:{contents:s,resolveDir:process.cwd()},bundle:true,target:'es2020',minify:true,write:false}).outputFiles[0].text;
fs.writeFileSync('prints/set.html',read('src/index.html').replace('/*app*/',()=>out.replaceAll('</script','<\\/script')))

