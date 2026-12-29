const views=[
 [-119,50,428,65,52,20,39],
 [-121,24.2,62,-90,23.1,-10,35],
 [-83,88,359,166,63,167,39],
 [-233,283,364,17,34,97,49],
 [78,102,334,181,53,642,43],
 [36,47.533,-7,62,46.323,-40,32],
 [38,91,61,177,60,-67,33],
 [19,57,105,175,59,155,35],
 [-88,61,191,0,28,-14,27],
 [-35,15,45,-13,15,0,30],
 [-81.591,51.917,116.648,8.998,27.472,-17,28.082],strollPose(0)
];
const districtStart=views.length;
 for(const entry of scouts)views.push(entry[2]);
 let active=0,paused=false,t=0,last=0,transition=null;
function setPose(pos){
 camera.position.fromArray(pos);controls.target.fromArray(pos,3);
 camera.fov=verticalFov(pos[6]);camera.updateProjectionMatrix();
 camera.lookAt(controls.target);
}
function view(i,animate=false){
 const v=Array.isArray(i)?i:views[i];
 if(!Array.isArray(i))active=i;
 transition=null;
 if(!animate)setPose(v);else{
 let distance=camera.position.distanceTo(V(...v.slice(0,3)));
 transition={begin:performance.now(),duration:min(2540,790+distance*3.6),lift:min(166,distance*.34),push:min(36,distance*.099),
 from:[...camera.position.toArray(),...controls.target.toArray(),camera.fov],to:v};
 }
}
function frame(seconds){
 U.clockTime.value=seconds;for(let update of motion)update(seconds);
 render()
}
async function boot(){
 const tex=await new T.TextureLoader().loadAsync('data:image/webp;base64,__FACADES__');
 tex.anisotropy=4;U.masonry={value:tex};
 environment();terrain();planDistricts();openCliff();planSlopeLanes();ecology();hongya();hangStreet();upperPass();alleys();bridge();city();upperDistrict();eastHotel();bankside();quayGalleries();oppositeQuays();hillsideWalk();bluffRoute();extendedDistricts();slopeLanes();flankGardens();bridgeQuarter();watersideReturns();bankGardens();cliffPark();riverwalk();marketCrown();courtyardLife();plantedFrontage();waterfrontPromenade();bridgeLookout();galleryWalk=makeGalleryWalk(lookout);indexLights();captureOcclusion();ferry();lampScatter();
 resize();view(0);
 controls.enablePan=false;controls.enableDamping=true;controls.minDistance=18;controls.maxDistance=832;controls.maxPolarAngle=1.61;controls.minPolarAngle=.07;
 window.night={balconyRecord,balconyAudit,comparisonPose,forecourtData,gatePlazaAudit,terraceAudit,terraceData,galleryWalk,lookout,lookoutAudit,upperCityData,upperCityAudit,wallSection,shopfrontStudy,riverwalkAudit,cliffAudit,cliffData,districtAudit,scouts,districtStart,skyBlocks,bankWorks,quarterDetail,laneNetwork,belt,illuminationSurvey,stairWalk,strollPose,strollTime,lens,inclineCheck,walkwayAudit,flowAudit,reliefAudit,quayAudit,shopRecessAudit,roofSurvey,ridgeAudit,impactAudit,forestAudit,lowerStairAudit,laneAudit,entryAudit,passageAudit,stairAudit,pathAudit,isolationReport,IDpass,verifyGrade,supportReport,trafficSweep,trafficProbe,bend,curveAt,view,frame,views,protectPath,fenestration,resize,canvas,renderer,scene,camera,controls};
 if(!location.search.includes('inspect')){
 ui();tick(performance.now());document.body.classList.add('ready')
 }
}
boot().catch(err=>{console.error(err);document.querySelector('#progress').textContent='请使用开启硬件加速的 Chrome 或 Edge 打开此场景'})
