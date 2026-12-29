// A true solid mesh for each glyph. Rendering the cabinet and lettering separately keeps
// the rounded bevels, interior cutouts and contact shadows visible even at oblique angles.
function decodeLettering(vertexData,triangleData,count){
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 const view=new DataView(bytes(vertexData).buffer);
 const positions=new Float32Array(count*3),normals=new Float32Array(count*3);
 for(let i=0;i<count;i++)for(let j=0;j<3;j++){
 positions[i*3+j]=view.getFloat32(i*18+4*j,true);
 normals[i*3+j]=view.getInt16(i*18+12+2*j,true)/32760
 }
 const ix=bytes(triangleData).buffer,g=new T.BufferGeometry();
 g.setAttribute('position',new T.BufferAttribute(positions,3));
 g.setAttribute('normal',new T.BufferAttribute(normals,3));
 g.setIndex(new T.BufferAttribute(count<65536?new Uint16Array(ix):new Uint32Array(ix),1));
 g.computeBoundingBox();g.computeBoundingSphere();g.userData.topology=reliefReport;
 return g
}
function drawBacklight(ctx,W,H,w,h,geometry){
 const pos=geometry.attributes.position,tri=geometry.index.array;
 const edges=new Map();
 for(let j=0;j<tri.length;j+=3){
 let a=tri[j],b=tri[j+1],c=tri[j+2];
 if(pos.getZ(a)<0&&pos.getZ(b)<0&&pos.getZ(c)>0)edges.set(a,b);
 }
 const path=new Path2D(),X=i=>(pos.getX(i)/w+.5)*W,Y=i=>(.5-pos.getY(i)/h)*H;
 while(edges.size){
 let key=edges.keys().next().value,start=key;path.moveTo(X(key),Y(key));
 do{
 const a=edges.get(key);edges.delete(key);
 if(a===undefined)throw Error('Incomplete junction on the brass backing');
 key=a;path.lineTo(X(key),Y(key))
 }while(key!==start);
 path.closePath()
 }
 // Diffuse backscatter and a narrow occlusion shadow. The readable inscription comes from geometry.
 ctx.save();
 ctx.shadowColor='rgba(252,91,11,.67)';ctx.shadowBlur=31;ctx.fillStyle='#691907';ctx.fill(path,'evenodd');
 ctx.shadowColor='rgba(19,3,2,.93)';ctx.shadowOffsetX=6;ctx.shadowOffsetY=7;ctx.shadowBlur=5.1;
 ctx.fillStyle='#31110a';ctx.fill(path,'evenodd');ctx.restore()
}
function mountLettering(group,relief,map,x,y,z,w,h){
 map.wrapS=map.wrapT=T.ClampToEdgeWrapping;map.needsUpdate=true;
 const vert=`varying vec2 st;varying vec3 P,N;
 void main(){st=uv;N=normalize(mat3(modelMatrix)*normal);P=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`;
 const backing=new T.BoxGeometry(w,h,.058).translate(0,0,-.029);
 let board=new T.Mesh(backing,new T.ShaderMaterial({uniforms:{...U,art:{value:map}},vertexShader:vert,
 fragmentShader:chunks+`
 uniform sampler2D art;
 varying vec2 st;varying vec3 P,N;
 void main(){
 vec3 ink=texture2D(art,st).rgb;
 vec3 v=normalize(cameraPosition-P);
 float blue=smoothstep(.29,.74,ink.b)*smoothstep(.61,.97,N.z);
 float fibre=texture2D(grain,st*vec2(.94,.5)).r;
 float swirls=fb(st*vec2(21.,35.));
 vec3 n=normalize(N+vec3(.039*fibre-.019,.025*swirls-.013,0.));
 float spec=pow(sat(dot(n,normalize(v+normalize(vec3(.58,.93,.48))))),19.);
 vec3 lacquer=ink*ink*vec3(1.157,.521,.297)*(.672+.334*swirls+.186*fibre);
 lacquer+=vec3(.151,.054,.017)*spec;
 lacquer*=.31+.69*sat(n.z);
 float d=min(st.x,1.-st.x)*7.14;
 float h0=min(st.y,1.-st.y)*3.44;
 float strip=step(d,h0);
 float stripe=mix(st.x*82.,st.y*40.,strip);
 float resolved=1.-smoothstep(.14,.68,fwidth(stripe));
 float lamp=.75+.25*resolved*cos(6.283185*stripe);
 vec3 c=mix(lacquer*vec3(1.178,.824,1.029),vec3(.031,.573,.781)*lamp,blue);
 gl_FragColor=vec4(air(c,P),1.);
 }`}));
 board.name='朱漆匾底';board.position.set(x,y,z);group.add(board);
 const mesh=new T.Mesh(relief,new T.ShaderMaterial({uniforms:U,
 vertexShader:`varying vec3 P,N,local;
 void main(){
 local=position;
 N=normalize(mat3(modelMatrix)*normal);
 P=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`,
 fragmentShader:chunks+`
 varying vec3 P,N,local;
 void main(){
 vec3 v=normalize(cameraPosition-P);
 float flake=fb(local.xy*vec2(22.,37.));
 float streak=fb(local.xy*vec2(43.,8.));
 vec3 n=normalize(N+vec3(.029*(flake-.522),.024*(streak-.47),.0));
 float ndl=sat(dot(n,normalize(vec3(-.58,.88,.4))));
 float face=smoothstep(.08,.977,n.z);
 float spec=pow(sat(dot(n,normalize(v+normalize(vec3(.58,.93,.48))))),33.);
 float bevel=exp(-sq((n.z-.634)*4.08));
 vec3 metal=mix(vec3(.178,.047,.006),vec3(2.223,.635,.039),face);
 metal*=.659+.366*flake+.147*streak;
 metal*=.767+.345*ndl;
 metal+=vec3(.774,.298,.044)*bevel*(.35+ndl);
 metal+=vec3(1.41,1.138,.634)*spec;
 metal+=vec3(.094,.046,.006)*(1.-face)*(.32+pow(1.-sat(dot(v,n)),2.));
 metal*=.7+.3*smoothstep(.001,.033,local.z);
 gl_FragColor=vec4(air(metal,P),1.);
 }`}));
 mesh.name='洪崖洞浮雕';mesh.position.copy(board.position);group.add(mesh)
}
