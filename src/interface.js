const byId=id=>document.getElementById(id),buttons=[...document.querySelectorAll("nav button")];
const route=[0,1,2,3,8,5,10];
let spinning=false,dirty=true,tipTimer=0,locked=false;
const bounds={
 0:[152,581,.82,1.68,-1.17,.74],
 1:[49,174,.73,1.68,-.85,.97],
 2:[147,487,.58,1.655,-2.54,-.33],
 3:[425,628,.36,.96,-Infinity,Infinity],
 8:[93,425,1.,1.64,-.98,.66],
 5:[39,98,.88,1.61,-.91,.53],
 10:[60,357,.77,1.65,-1.18,.72]
};
const slots=[...route,strollIndex];
function clampView(i){
 let [m,M,a,b,l,r]=bounds[i]||bounds[0];
 Object.assign(controls,{minDistance:m,maxDistance:M,minPolarAngle:a,maxPolarAngle:b,minAzimuthAngle:l,maxAzimuthAngle:r});
}
function framing(){
 let w=innerWidth,h=innerHeight;
 if((active===8||active===10)&&w/h>1.51)w=Math.round(1.5*h);
 resize(w,h);dirty=true;
}
function tip(text){
 let el=byId('tip');el.textContent=text;el.style.opacity=1;
 clearTimeout(tipTimer);tipTimer=setTimeout(()=>el.style.opacity=0,2350)
}
function choose(i,animated=true,climb=false){
 if(locked)return;
 closeComparison();
 clearTimeout(tipTimer);byId("tip").style.opacity=0;
 spin(false);
 lens(1);const dest=slots[i];
 const inLane=dest===strollIndex;
 const picker=byId("districtPicker"),gallery=inLane&&climb==='gallery';
 picker.value=gallery?'ride':'';picker.hidden=inLane&&!gallery;picker.classList.toggle("scouting",gallery);
 controls.enabled=!inLane;
 camera.near=inLane?.13:.65;
 byId('lane').hidden=!inLane;
 controls.enableDamping=false;controls.update();controls.enableDamping=true;
 buttons.forEach((b,j)=>b.setAttribute('aria-current',String(!gallery&&i===j)));
 const prev=active;
 if(inLane){
 active=dest;transition=null;upperMode=climb;rideRate=1;const riding=climb==="gallery";
 byId('laneSwap').textContent=riding?'1×':climb?'⇄ 入巷':'⇄ 上街';
 byId('laneSwap').title=riding?'切换游览速度，1、2、3 倍':climb?'切换到穿楼巷 · 8':'切换到上街石梯 · 9';
 byId('laneSwap').setAttribute('aria-label',byId('laneSwap').title);
 byId('laneRange').setAttribute('aria-label',riding?'登桥漫步进度':climb?'上街石梯进度':'穿楼巷漫步进度');
 if(prev===8||prev===10)framing();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches&&!paused)byId('pause').click();
 showStroll(0);
 tip(riding?(paused?'拖动进度条选位置，按空格出发':'登桥漫步 · 点击倍速或拖动进度条') :paused?'已暂停，拖动进度条或按空格漫步':'放大可定住机位，方向键可逐步前进');
 return
 }
 view(dest,prev<districtStart&&prev!==strollIndex&&animated&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
 if(dest===8||prev===8||dest===10||prev===10)framing();
 if(!transition){setPose(views[dest]);clampView(dest);stayAboveCity()}
 dirty=true
}
function spin(toggle){
 spinning=toggle;byId('orbit').setAttribute('aria-pressed',String(spinning))
}
function save(){
 if(locked)return;
 locked=true;
 try{
 const aspect=camera.aspect,scale=2880/max(aspect,1);
 const oldAspect=camera.aspect;
 resize(round(scale*aspect),round(scale),1);
 camera.aspect=oldAspect;camera.updateProjectionMatrix();frame(t);
 canvas.toBlob(blob=>{
 if(!blob){tip("导出未成功");return}
 let a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download="洪崖洞·"+(active>=districtStart?scouts[active-districtStart][1]:active===strollIndex&&upperMode?(upperMode==="gallery"?"登桥漫步":"上街石梯"):buttons[slots.indexOf(active)].textContent)+".png";a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),10000);tip("已生成无界面 PNG")
 },"image/png")
 }finally{framing();frame(t);locked=false}
}
function ui(){
 zoomTools();strollUI();initScouts();initDrawer();
 buttons.forEach((btn,i)=>{btn.title=btn.textContent+" · "+(i+1);btn.onclick=()=>choose(i)});
 for(let b of document.querySelectorAll("aside button,#reveal"))b.setAttribute('aria-label',b.title);
 byId('pause').onclick=()=>{
 if(active===strollIndex&&paused&&walked>=walkDuration())showStroll(0);
 paused=!paused;byId('pause').setAttribute('aria-pressed',String(paused));
 byId('pause').title=paused?'恢复动态 · 空格':'暂停动态 · 空格';byId('pause').setAttribute('aria-label',byId('pause').title);
 byId('pause').querySelector('path').setAttribute('d',paused?'M7 5L18 12 7 19Z':'M8 5v14M16 5v14');
 dirty=true
 };
 byId('orbit').onclick=()=>{
 lens(1);if(active!==3)choose(3);
 if(paused)byId('pause').click();spin(!spinning);
 tip(spinning?'高空环视已开启，拖动可停止':'高空环视已停止')
 };
 byId('save').onclick=save;
 byId('screen').hidden=!document.fullscreenEnabled;
 byId('screen').onclick=async()=>{try{
 if(document.fullscreenElement)await document.exitFullscreen();
 else await document.documentElement.requestFullscreen()
 }catch(e){console.warn(e.message);tip("当前窗口不支持全屏")}};
 byId('hide').onclick=byId('reveal').onclick=()=>document.body.classList.toggle('clean');
 addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;
 if(e.key.toLowerCase()==='v'){
 e.preventDefault();
 if(comparison)choose(comparison.value<.5?4:6,false);
 else openComparison(active===10?1:0);
 return
 }
 if(e.key.toLowerCase()==='g'){
 e.preventDefault();choose(7,false,'gallery');return
 }
 if(e.key.toLowerCase()==='b'){
 e.preventDefault();const count=scouts.length;
 const start=active>=districtStart?active-districtStart:e.shiftKey?0:-1;
 chooseScout((start+(e.shiftKey?-1:1)+count)%count);return
 }
 if(e.target===byId('districtPicker')&&!/^[1-9]$/.test(e.key))return;
 if(e.key==="9"){choose(7,false,true);return}
 if(/^[1-8]$/.test(e.key)){choose(Number(e.key)-1);return}
 let id=({' ':'pause',h:'hide',s:'save',f:'screen',r:'orbit'})[e.key.toLowerCase()];
 if(id){e.preventDefault();byId(id).click()}
 });
 addEventListener('resize',()=>{framing();camera.fov=verticalFov(comparison?comparisonPose(comparison.value)[6]:active===strollIndex&&upperMode==="gallery"?galleryWalk.pose(walked)[6]:views[active][6]);camera.updateProjectionMatrix()});
 controls.addEventListener('change',()=>dirty=true);
 controls.addEventListener('start',()=>{
 if(transition){setPose(transition.to);transition=null;clampView(active);stayAboveCity()}
 spin(false);dirty=true
 });
 controls.dampingFactor=.095;controls.zoomSpeed=.71;controls.rotateSpeed=.53;
 choose(0,false);
 const requested=scouts.findIndex(s=>s[0]===location.hash.slice(1));
 if(location.hash==="#compare")openComparison();else if(location.hash==="#ride")choose(7,false,"gallery");else if(requested!==-1)chooseScout(requested)
}
function verticalFov(base){
 return max(base,min(107,2*atan2(Math.tan(base*PI/360)*((active===8||active===10)?1.5:1.706),camera.aspect)*180/PI));
}
function pathHeight(x,z){
 // Full tower + fan clearance, with an eased approach on both sides.
 const lateral=1-smooth(29,86,abs(x-178));
 const reach=min(smooth(-139,-68,z),1-smooth(821,902,z));
 const cable=1-smooth(173,295,abs(z-164));
 let h=mix(3.2,84+81*cable,lateral*reach);
 const slope=1-smooth(-17,37,z-bend(x));
 h=max(h,3.2+42*slope);
 let town=max(smooth(-33,-98,z-bend(x)),smooth(north(x)-86,north(x)+68,z));
 return max(h,3.2+277*town)
}
function protectPath(p){
 const h=pathHeight(p.x,p.z);
 p.y=max(h,p.y)
}
function stayAboveCity(){
 const p=camera.position,old=p.clone();
 if(active>=districtStart){protectScout(p,active);if(p.distanceToSquared(old)>1e-8){camera.lookAt(controls.target);dirty=true}return}
 if(active===3)p.y=max(p.y,280);
 if(active===1&&p.z<28)p.z=28;
 if(active===5){p.z=max(p.z,-9.4);p.y=max(p.y,44.8)}
 if(active===2&&p.z<29)p.z=29;
 if((active===8||active===10)&&p.z<42)p.z=42;
 protectPath(p);
 if(old.distanceToSquared(p)>.0000001){camera.lookAt(controls.target);dirty=true}
}
function tick(now){
 let dt=last?min(.11,(now-last)/1000):0;last=now;
 if(!paused&&!(active===strollIndex&&upperMode==='gallery'&&walked<walkDuration()&&magnification>1))t+=dt;
 if(comparison){
 controls.enabled=false
 }else if(active===strollIndex){
 if(!paused&&magnification===1&&walked<walkDuration())showStroll(walked+dt*(upperMode==="gallery"?rideRate:1))
 }else if(transition){
 let progress=sat((now-transition.begin)/transition.duration);
 let q=smooth(0,1,progress),v=mid(transition.from,transition.to,q);
 v[1]+=transition.lift*sin(q*PI);
 v[2]+=transition.push*sin(q*PI);setPose(v);protectPath(camera.position);camera.lookAt(controls.target);dirty=true;
 if(progress===1){transition=null;clampView(active)}
 }else{
 if(spinning&&!paused){
 let delta=camera.position.clone().sub(controls.target);
 delta.applyAxisAngle(up,dt*.083);
 camera.position.copy(delta.add(controls.target))
 }
 controls.update();stayAboveCity()
 }
 if(!paused||dirty){frame(t);dirty=false}
 requestAnimationFrame(tick)
}

// These additional viewpoints use their own orbit radii. Switch by cut to avoid
// crossing intervening buildings, and preserve the same zoom and export workflow.
const scouts=[
 ['longBank','沿江全貌',[-314,134,405,-157,29,0,42],48],
 ['westBank','西侧街坊',[-306,59,167,-169,26,-9,36],32],
 ['westArcade','西岸骑楼',[-219,25,59,-191,18,-10,31],12],
 ['westAerial','西坡院落',[-131,186,109,-235,29,-33,49],36],
 ['bridgeGarden','桥下坡道',[118,61,101,166,25,-18,28],17],
 ['eastBank','东侧桥头',[37,64,202,171,34,-15,31],34],
 ['eastHillside','桥东坡街',[325,58,112,258,27,-14,37],23],
 ['eastAerial','东岸俯瞰',[334,183,128,207,48,-33,48],26],
 ['reverseHill','崖后街区',[-88,274,-256,-23,39,-25,52],17],
 ['farQuay','江北灯岸',[54,51,413,153,26,731,32],35],
 ['cliffWide','西侧崖畔',[-273,65.44,113.45,-142,29.339,-22.364,32],23],
 ['cliffFace','临崖步道',[-199,36.6,70.5,-185,30.4,-33.39,29],12],
 ['cliffTop','折返平台',[-156,92.8,-2,-188,29.893,-39.67,41],9],
 ['cliffStreet','崖下街口',[-169.447,16.72,48.181,-185.76,16.045,-17.067,37],7],
 ["bankSteps","临水长梯",[128.16,2.86,58.27,119.1,-4.41,30.78,36],5],
 ["bankLights","廊下水光",[27.46,-4.99,65.44,55.78,-6.29,30.63,33],6],
 ["foreshore","石滩与平台",[-133.3,9.51,61.4,-151.29,-6.45,33.95,38],7],
 ["tideBridge","桥下江岸",[236.2,24.37,92.62,150.2,-2.21,32.34,36],11],
 ["terrace35","下层商街",[-18.23,1.386,64.991,17.37,1.045,26.611,23],9],
 ["tideDeck","水边回望",[164.28,-5.56,47.216,132.67,-7.928,34.461,28],4],
 ["splash","瀑脚湿石",[-105.45,13.176,14.833,-99.21,10.863,-0.27,31],2.58],
 ['ridge36','沧白路上街',[-29.46,48.27,29.9,8.64,42.31,-50.76,21],5.9],
 ['copper36','滨江铜花窗',[-29.34,6.31,45.7,-22.826,5.238,27.656,29],3.518],
 ['stores36','桥下廊街',[6.87,3.81,51.316,32.016,5.517,26.412,28],7.16],
 ['return36','梯口回望',[130.69,-6.663,33.423,146.86,-7.91,32.88,57],.667],
 ['landing37','石梯望江',[127.41,-4.64,32.54,139.14,-8.366,35.11,55],.462],
 ['turn37','岸边转角',[138.17,-5.771,38.74,130.112,-7.6,32.024,38],1.51],
 ['south37','看江台地',[73.4,-3.575,57.74,100.742,-6.976,33.94,32],3.42],
 ['shopLight37','临水橱窗',[41.522,3.822,44.720,53.748,1.066,29.298,25],3.6],
 ['arcade38','城垣双亭',[-79.28,48.918,36.613,-50.69,39.351,-38.68,27],5.917],
 ['stone38','旧墙与甬道',[-56.44,44.624,-19.223,-53.181,39.793,-39.85,39],1.662],
 ['southWall38','城楼西望',[-101.398,66.184,-13.73,-57.324,40.994,-43.616,35],7.34],
 ['upper38','崖顶夜市',[-21.104,52.489,38.091,12.433,39.269,-43.793,26],8.136],
 ['upperWide39','山城天际线',[-127.32,97.491,141.418,11.138,62.807,-72.917,28],28.8],
 ['urban39','崖上楼群',[-45.172,72.68,27.291,20.619,59.416,-73.815,28],12.4],
 ['topBlocks39','俯看背街',[-36.17,164.331,-12.162,13.472,51.834,-88.59,48],18.64],
 ['eastUpper39','玻璃楼与楼冠',[5.186,77.67,-1.322,78.56,65.152,-73.611,33],11.2],
 ['back39','山后望江',[42.32,141.489,-187.215,13.174,53.77,-53.132,54],16.47],
 ["bridgeQuarter41","桥头全景",[95.126,68.18,127.45,167.112,34.117,-10.14,34],21.4],
 ["bankEntry41","嘉滨入口",[195.9,12.386,20.31,200.813,14.62,-5.243,37],3.19],
 ["inside41","廊内扶梯",[193.183,12.491,-7.226,207.527,18.232,-7.643,62],0.367],
 ["lift41","观景电梯",[207.391,46.371,-6.058,208.833,46.311,-10.317,51],0.574],
 ["lookout41","沿江望桥",[220.914,33.946,73.84,193.675,35.116,-7.853,46.33],14.66],
 ["bridgeRoof41","桥头阳台",[226.68,86.84,45.93,188.231,57.23,-9.617,35],7.112],
 ["fromBridge41","桥面入廊",[189.235,64.653,-10.344,198.771,64.266,-6.966,63],0.351],
 ["skyline41","天台望江",[195.863,64.723,-5.088,167.5,81.187,153.894,49],0.477],
 ['court43','临江茶座',[-1.11,9.422,57.44,26.68,3.583,29.46,26],4.7],
 ['veranda43','弧廊夜市',[32.22,5.211,49.774,52.77,3.339,30.234,28],4.57],
 ['upperRiver43','街市全貌',[-59.573,31.56,108.508,4.561,4.046,22.82,24],8.1],
 ['reach43','江面回望',[-39.384,3.659,79.151,29.733,1.322,31.813,26],6.9],
 ['lamp43','檐下红灯',[40.56,5.62,36.729,29.271,4.798,28.917,44],1.238],
 ['arch44','城门街市',[-44.425,15.977,46.906,-22.009,11.327,-3.71,23],4.125],
 ['entry44','石阶入口',[-23.116,11.245,12.93,-22.647,11.071,-3.881,44],.291],
 ['bus44','临江巴士',[-43.27,12.634,32.37,-27.814,9.926,16.314,27],1.452],
 ['crimson44','江上红影',[-75.661,55.369,173.179,41.27,61.45,-67.89,9],7.612],
 ['champagne44','浅金楼窗',[-65.83,53.422,94.978,41.193,60.383,-68.294,10],4.647],
 ['return44','琉璃转角',[-9.271,59.177,-52.372,23.738,59.107,-84.998,27],2.372],
 ['vault45','城门上廊',[-25.369,20.061,24.486,-22.694,19.638,-6.396,28],3.67],
 ['landing45','双亭回望',[-30.394,24.1,9.299,-22.99,19.179,-5.247,36],1.163],
 ['trees45','上街树影',[-19.105,52.622,-22.134,1.43,44.971,-63.737,31],5.317],
 ['block45','沧白街景',[-41.37,67.814,42.328,14.479,57.961,-68.212,21],7.432]
];
function initScouts(){
 const picker=byId('districtPicker');
 picker.add(new Option('周边街区 · B',''));
 picker.add(new Option('登桥漫步 · G','ride'));
 picker.add(new Option('远近对照 · V','compare'));
 const headings={longBank:'沿江与两岸',cliffWide:'戴家巷崖壁',bankSteps:'临水步道',splash:'瀑布与商廊',arcade38:'西侧城墙',upperWide39:'渝中楼群',bridgeQuarter41:'桥头观景台',court43:'滨江商廊',arch44:'入口与远近对照',vault45:'城门到上街'};
 let section;
 for(let [i,[id,name,pose,limit]] of scouts.entries()){
 if(headings[id]){
 section=document.createElement('optgroup');section.label=headings[id];picker.appendChild(section)
 }
 const v=V().fromArray(pose).sub(V().fromArray(pose,3));
 const q=new T.Spherical().setFromVector3(v);
 let side=min(.181,limit/q.radius*.96);
 bounds[districtStart+i]=[q.radius-limit*.63,q.radius+limit*.69,q.phi-side*.67,q.phi+side*.67,q.theta-side,q.theta+side];
 section.appendChild(new Option(name,id))
 }
 picker.onchange=()=>{
 if(picker.value==='compare'){openComparison(active===10?1:0);picker.blur();return}
 if(picker.value==='ride'){choose(7,false,'gallery');picker.blur();return}
 const i=scouts.findIndex(s=>s[0]===picker.value);
 if(i<0)choose(0,false);else chooseScout(i);
 picker.blur()
 }
}
function protectScout(p,i){
 const [,,pose,radius]=scouts[i-districtStart];
 const start=V().fromArray(pose),v=p.clone().sub(start);
 if(v.length()>radius)p.copy(start.add(v.setLength(radius)))
}
function chooseScout(index){
 if(locked||!scouts[index])return;
 closeComparison();
 clearTimeout(tipTimer);byId("tip").style.opacity=0;
 spin(false);
 const picker=byId('districtPicker'),prev=active;
 transition=null;controls.enabled=true;
 controls.enableDamping=false;controls.update();controls.enableDamping=true;
 camera.near=.65;byId('lane').hidden=true;picker.hidden=false;
 picker.classList.add('scouting');picker.value=scouts[index][0];
 for(let b of buttons)b.setAttribute('aria-current','false');
 active=districtStart+index;
 if(prev===8||prev===10)framing();
 lens(1);clampView(active);view(active);dirty=true
}
