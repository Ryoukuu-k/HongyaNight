// Arc-length parameterised, constant eye level through two 90 degree turns.
// The end frames lie on the public pavement. Never fly through the shop roof.
const strollIndex=11, radius=1.26, runIn=17.77-radius, crossing=17.15-2*radius, arc=radius*PI/2;
const fullLength=2*(runIn+arc)+crossing, strollTime=fullLength/1.51;
let walked=0;
function streetLine(d){
 const x=14.5,X=31.65;
 if(d<=runIn)return [x,-d];
 d-=runIn;
 if(d<arc)return [x+radius*(1-cos(d/radius)),-runIn-radius*sin(d/radius)];
 d-=arc;
 if(d<crossing)return [x+radius+d,-17.77];
 d-=crossing;
 if(d<arc)return [X-radius+radius*sin(d/radius),-runIn-radius*cos(d/radius)];
 return [X,d-arc-runIn]
}
function strollPose(time){
 const d=fullLength*sat(time/strollTime);
 let [x,z]=streetLine(d),[u,v]=streetLine(d+2.16),[a,b]=streetLine(d-1.11);
 // Centre the turns between the shopfronts, with a brief glance at the apothecary windows.
 const yaw=atan2(u-a,v-b)+.33*exp(-pow((d-25.5)/3.7,2))+.075*sin(.55*d)*pow(sin(PI*d/fullLength),2);
 const eye=9.908+.012*sin(7*d);
 return [x,eye,z,x+4.1*sin(yaw),eye+.193+.13*cos(.39*d),z+4.1*cos(yaw),65]
}
function showStroll(time){
 const duration=walkDuration();
 walked=max(0,min(duration,time));
 const riding=upperMode==='gallery';
 if(riding)t=walked;
 setPose(riding?galleryWalk.pose(walked):upperMode?stairWalk.pose(walked):strollPose(walked));
 const range=byId('laneRange');
 range.value=round(1000*walked/duration);
 range.setAttribute('aria-valuetext',(riding?galleryWalk.sample(walked).part.name+' · ':'')+round(walked)+' 秒');
 let u=walked/duration;
 byId('laneMark').textContent=riding?galleryWalk.sample(walked).part.name:upperMode?(u===1?'崖顶':u<.246?'登梯':u<.47?'过街':u<.82?'街市':'东梯'):(u===1?'已到江边':u<.32?'入巷':u<.68?'横廊':'出巷');
 dirty=true
}
function strollUI(){
 let slider=byId('laneRange');
 byId('laneSwap').onclick=()=>{
 if(comparison){setComparison(comparison.value<.5?1:0);return}
 if(upperMode!=='gallery'){choose(7,false,!upperMode);return}
 rideRate=rideRate===1?2:rideRate===2?3:1;
 byId('laneSwap').textContent=rideRate+'×';
 tip('游览速度 '+rideRate+'×')
 };
 slider.oninput=()=>{
 if(comparison){setComparison(slider.valueAsNumber/1000);return}
 if(!paused)byId('pause').click();
 showStroll(slider.valueAsNumber*walkDuration()/1000)
 };
 addEventListener('keydown',e=>{
 if(comparison&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&['ArrowLeft','ArrowRight'].includes(e.key)){
 e.preventDefault();setComparison(comparison.value+(e.key==='ArrowLeft'?-.01:.01));return
 }
 if(active!==strollIndex||e.ctrlKey||e.altKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();
 if(!paused)byId('pause').click();
 showStroll(walked+(e.key==='ArrowLeft'?-.55:.55))
 })
}

// Second walk from the gallery to the ridge. Round each landing without cutting a corner
// across a handrail. Distance is measured along the route rather than along a screen tween.
const stairWalk=(()=>{
 const pts=[[-5.11,-40.337],[-5.11,-45.227],[7.835,-45.227],[7.835,-57.223],[26.89,-57.223],[26.89,-61.72],[11.26,-61.72]];
 let ranges=[],pathLength=0,prev=pts[0];
 function segment(length,position){ranges.push({start:pathLength,length,position});pathLength+=length}
 function straight(a,b){
 const d=hypot(b[0]-a[0],b[1]-a[1]);
 segment(d,t=>mid(a,b,t))
 }
 for(let i=1;i<pts.length-1;i++){
 let p=pts[i],u=pts[i-1],v=pts[i+1],r=i===3?.736:.694;
 const a=mid(p,u,r/hypot(u[0]-p[0],u[1]-p[1])),b=mid(p,v,r/hypot(v[0]-p[0],v[1]-p[1]));
 straight(prev,a);
 const centre=a.map((x,j)=>x+b[j]-p[j]);
 segment(r*PI*.5,t=>centre.map((c,j)=>c+cos(t*PI*.5)*(a[j]-c)+sin(t*PI*.5)*(b[j]-c)));
 prev=b
 }
 straight(prev,pts.at(-1));
 function point(d){
 const range=ranges.find(q=>q.start+q.length>d)||ranges.at(-1);
 let [x,z]=range.position((d-range.start)/range.length);
 let h=d<6?33.765:38.84;
 if(z> -46.163)h=33.765+5.075*sat((x+3.8+.144)/9.94);
 else if(z< -60.996)h=38.84+3.61*sat((25.54+.153-x)/7.44);
 return [x,h,z]
 }
 const duration=pathLength/1.43;
 function pose(t){
 let d=pathLength*sat(t/duration);
 let [x,h,z]=point(d),[u,v,w]=point(d+1.56),[a,b,c]=point(d-.684);
 const sweep=-.192*exp(-sqJS((d-39)/4.5))+.353*exp(-sqJS((d-21.4)/2.3));
 let yaw=atan2(u-a,w-c)+sweep;
 const bob=.014*sin(d*8.53)*sin(PI*d/pathLength),eye=h+1.631+bob;
 const look=.179+.114*cos(.47*d)+1.303*(v-b);
 return [x,eye,z,x+4.32*sin(yaw),eye+look,z+4.32*cos(yaw),63]
 }
 return {pathLength,duration,pose,point}
})();
let upperMode=false;
const walkDuration=()=>upperMode==='gallery'?galleryWalk.duration:upperMode?stairWalk.duration:strollTime;

