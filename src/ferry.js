// An operating passenger launch on the south navigation lane. The route is parallel to the revetment.
function ferry(){
 rng=78014;
 let b=new Batch('江轮 · 上下客舱与驾驶台');
 let dark=rgb(0x132133),paint=rgb(0xbbb3a3),board=rgb(0x595042);
 let ends=[[-15,1.87,.96],[-13,2.97,1.38],[-9,3.45,1.52],[6,3.45,1.5],[10,2.79,1.29],[13,1.77,.86],[16,.057,.03]];
 for(let i=0;i<ends.length-1;i++){
 const cross=(idx,s,k)=>{
 let [x,w,r]=ends[idx];return [[x,-1.3,r*s],[x,.23,w*s*.891],[x,1.73+.53*smooth(8,16,x),w*s],[x,2.01+.53*smooth(8,16,x),w*s]][k]
 };
 for(let s of [-1,1]){
 for(let k=0;k<3;k++)b.ribbon(cross(i,s,k),cross(i+1,s,k),cross(i+1,s,k+1),cross(i,s,k+1),k===2?paint:dark,9);
 b.rod(cross(i,s,1),cross(i+1,s,1),.117,[.095,.37,.64],1);
 let a=cross(i,s,3),p=cross(i+1,s,3);
 b.rod(a,p,.097,brass,9);
 b.rod(offset(a,0,.81,0),offset(p,0,.81,0),.067,scale(pearl,.23),1);
 let n=ceil((p[0]-a[0])/1.21);
 for(let j=0;j<=n;j++){let A=mid(a,p,j/n);b.rod(A,offset(A,0,.82,0),.066,paint,9)}
 }
 b.ribbon(cross(i,1,3),cross(i,-1,3),cross(i+1,-1,3),cross(i+1,1,3),board,0);
 for(let k=0;k<3;k++)if(!i)b.ribbon(cross(0,1,k),cross(0,-1,k),cross(0,-1,k+1),cross(0,1,k+1),dark,9)
 }
 for(let j=0;j<2;j++){
 let X=j?1.1:-1.03,Y=2+j*2.54,D=j?4.35:5.09,W=j?13.52:20.3;
 b.box(X,Y+1.17,0,W,2.41,D,paint,9);
 b.box(X,Y+2.43,0,W+1.08,.24,D+.67,dark,9);
 for(let s of [-1,1]){
 b.box(X,Y+2.417,s*(D*.5+.37),W+1.12,.089,.12,scale(j?pearl:amber,j?.31:.23),1);
 let n=j?8:12;
 for(let i=0;i<n;i++){
 let u=X-W/2+W*(i+.5)/n,lit=pick([.63,.326,.103],[.058,.117,.158],[.27,.128,.041],[.054,.058,.062]);
 b.box(u,Y+1.29,s*(D*.5+.036),W/n-.13,1.61,.09,lit,25,random(1,63));
 b.box(u,Y+.39,s*(D*.5+.081),W/n,.11,.184,board,9)
 }
 for(let k=-1;k<=1;k++)b.box(X+s*(W*.5+.02),Y+1.23,k*D*.28,.094,1.39,D*.26,scale([.62,.79,1.],k===0?.17:.072),15,.85)
 }
 }
 b.put(pipe,-1,8.16,0,.145,2.27,.145,paint,9);
 b.box(-1,8.85,0,.15,.1,2.76,stone,9);
 for(let s of [-1,1])b.put(globe,-1,8.92,s*1.28,.24,.21,.23,s===1?[2.9,.028,.015]:[.01,1.6,.48],1);
 b.put(globe,-1,9.36,0,.19,.23,.19,pearl,1);
 b.box(-4,7.53,0,2.08,1.06,1.26,dark,9);
 b.box(-4,7.94,0,2.14,.16,1.32,scale(vermilion,.45),1);
 let obj=b.finish();
 motion.push(t=>{
 let x=(t*4.71+1948)%3800-1900;
 let z=88+12*sin(x*.008)+bend(x);
 let a=-atan2(12*.008*cos(x*.008)+(bend(x+3)-bend(x-3))/6,1);
 obj.position.set(x,LEVEL+.014+.048*sin(.88*t),z);
 obj.rotation.set(.009*sin(t*1.24),a,.006*sin(t*1.31),'YXZ');
 U.launch.value.set(x,z,cos(a),sin(a));
 })
}
