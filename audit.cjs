const fs=require('fs'),path=require('path'),url=require('url');
const temp=path.resolve('.work/temp');fs.mkdirSync(temp,{recursive:true});process.env.TEMP=process.env.TMP=temp;
const {chromium}=require('playwright-core');
const out=path.resolve('audit/'+(process.argv[2]||'dev'));fs.mkdirSync(out,{recursive:true});
(async()=>{
let ctx=await chromium.launchPersistentContext(path.resolve('.work/profile-'+(process.env.BROWSER||'chrome')+'-r27'),{channel:process.env.BROWSER||'chrome',args:['--enable-unsafe-swiftshader','--disable-background-networking'],headless:true,offline:true,viewport:{width:1440,height:810},downloadsPath:temp});
try{
let p=ctx.pages()[0],errors=[];
p.on('console',m=>{if(m.type()==='error')errors.push(m.text());console.log(m.text().slice(0,2100))});p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack?.slice(0,1400))});
await p.goto(url.pathToFileURL(path.resolve(process.env.NIGHT_OUTPUT||'洪崖洞.html')).href+'?inspect',{timeout:120000});
await p.waitForFunction(()=>window.night!==undefined||document.querySelector('#progress')?.textContent.includes('Chrome'),undefined,{timeout:30000});
 if(errors.length||!await p.evaluate(()=>!!window.night))throw Error('Offline startup failed: '+errors.join(' '));
console.log(await p.evaluate(()=>{let n=night,g=n.renderer.getContext();if(n.cliffData)console.log(JSON.stringify(n.cliffData.runs.map(r=>[r.index,r.j,Math.round(r.from[1]*100)/100,+r.delta.toFixed(3)])));if(n.belt)console.log(JSON.stringify({details:n.quarterDetail,stairs:n.laneNetwork?.steps.map(s=>[s.x,s.row,s.points.length]),parcels:n.belt.lots.length,lights:n.illuminationSurvey,removed:n.belt.oldBlocks,trees:n.belt.excludedTrees,materials:n.belt.lots.map(t=>t.style).reduce((a,v)=>(a[v]=(a[v]||0)+1,a),{})}));return [n.fenestration,g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)]}));
let poses={'01':0,'02':1,'03':2,'04':3,'far':4,'detail':5,'portal':6,'steel':7,'photo':8,'road':9,'shelter':[-22.9,22.39,-5.02,-22.7,21.13,-18.77,51]};
for(let i=0;i<8;i++){
 let a=i*Math.PI/4;
 poses['az'+i]=[30+Math.sin(a)*380,345,139+Math.cos(a)*380,30,26,139,57];
}
const bus=await p.evaluate(()=>({z:night.curveAt(-772).z,t:night.trafficProbe.time}));
poses.splashTime=[-105.45,13.176,14.833,-99.21,10.863,-.27,31];
poses.stayShift=[143.207,78,41,167.277,66.47,97,28];
let ascent=await p.evaluate(()=>[0,.09,.17,.245,.333,.46,.572,.704,.808,.902,1].map(u=>night.stairWalk.pose(night.stairWalk.duration*u)));
ascent.forEach((v,i)=>poses['ascent'+i]=v);
poses.switchback=[-12.79,43.86,-43.093,5.92,37.724,-45.65,44];
poses.passageTop=[7.835,40.61,-46.51,7.835,40.94,-64.24,58];
poses.galleryRise=[-5.09,35.44,-40.28,-5.09,35.42,-46.53,64];
poses.ridgeWest=[-41.93,40.784,-61.674,-31.6,43.48,-61.67,51];
poses.ridgeEast=[27.72,41.016,-61.752,15,43.63,-61.76,36];
poses.terrace=[-32.74,58.42,-59.467,4.3,40.62,-59.443,36];
poses.hipped=[37,42.233,14.58,61,29.281,-18.442,34];
poses.attic=[-7.56,26.316,17.425,5.96,21.648,-1.777,25];
poses.roofs=[-7,136,-13.2,2,26,-33.6,36];
poses.uphill=[-44,77,11,13,36,-57.5,31];
poses.crest=[-26.6,55,-58.18,45,43.14,-56.86,54];
poses.slopes=[-45.51,112.7,87,8,28,-24.1,32];
poses.eastTree=[274,72.87,-46.47,289.876,66.54,-75.4,38];
poses.lightTrail=[-153,28,306,42,-7.5,123,22];
poses.socket=[159.74,65.42,97.95,167.08,63.31,104.16,31];
poses.fan=[143,78,41,167.07,66.47,97,28];
poses.splash=[-105.45,13.176,14.833,-99.21,10.863,-.27,31];
poses.gorge=[-92.32,24.564,17.098,-99,22.6,-9.347,42];
poses.caisson=[141,-2.3,236,178,-7.729,167,33];
poses.surface=[-20,2.73,180,-34,1.87,57,27];
poses.gable=[-5.81,32.55,18.49,8.1,25.5,-18.28,27];
poses.frontGate=[-24.18,11.38,17.94,-22.7,11.573,-6.1,33];
poses.balcony=[-1.64,26.43,-3.13,8.11,25.27,-18.76,38];
poses.promenade=[-27,9.1,81,-1,2.66,26.04,28];
poses.alcove27=[.474,44.26,-61.92,9.78,43.91,-63.7,49];
poses.crown27=[-4.107,46.217,-62.11,4,43,-53.6,49];
if(process.env.FRAMING){
 poses.studyA=[-75.64,50.666,108.332,8.66,27.192,-17,30.128];
 poses.studyB=[-69.975,50.944,104.625,8.474,26.693,-17,32.036];
 poses.studyC=[-81.591,51.917,116.648,8.998,27.472,-17,28.082]
}
poses.landmark29=[40.39,49.781,-7.83,57.13,44.76,-41.53,27];
poses.west29=[28.6,48.271,-40.236,51.12,44.765,-44.829,37];
poses.towerPlan29=[64.19,78.25,-33.28,60.02,46,-43.14,40];
poses.signGrazing=[51.32,46.642,-33.81,61.93,46.192,-38.325,24];
poses.bronze=[60.778,46.488,-36.427,62.064,46.309,-38.383,42];
poses.coach31=[-33.11,14.237,27.891,-7.215,10.14,14.921,21];
poses.line31=[-28.62,16.874,34.183,-21.184,9.72,3.41,26];
poses.turn31=[118.137,9.866,23.851,121.721,9.421,19.85,39];
poses.waiting31=[-3.471,11.75,25.436,-12.075,9.864,18.642,43];
poses.busStep31=poses.coach31;
poses.waitStep31=poses.waiting31;
poses.bend31=poses.turn31;
// Identical camera coordinates used for the R31/R32 urban edge comparison.
const districtViews={
 westBank:[-306,59,167,-169,26,-9,36],eastBank:[37,64,202,171,34,-15,31],
 westArcade:[-219,25,59,-191,18,-10,31],eastHillside:[325,58,112,258,27,-14,37],
 wideRiver:[-191,128,581,36,49,19,40],reverseHill:[-88,274,-256,-23,39,-25,52],
 farQuay:[54,51,413,153,26,731,32],westAerial:[-131,186,109,-235,29,-33,49],
 bridgeGarden:[118,61,101,166,25,-18,28],westValley:[-356,69,89,-305,29,13,36],
 eastAerial:[334,183,128,207,48,-33,48],roofline:[-86,183,-43,-4,48,-133,47],
 westStreet:[-149,15.72,24,-190,12,5,44],longBank:[-314,134,405,-157,29,0,42]
};
Object.assign(poses,districtViews);
poses.eastArcade=[69.512,25.222,96.148,125,19,-13,27];
poses.amphitheatre=[192.326,42.791,62.492,174,22.137,-16.16,34];
poses.oldDistrict=[-56,138,-237,-3,77,-114,45];
poses.upperEast=[288,164,-36,194,72,-129,47];
poses.ridgeTown=[73.741,158.259,-82.15,-145.866,80.721,-149.18,44];
poses.garden33=[-176.377,12.81,25.171,-187.37,12.618,-9.17,27];
poses.wall33=[-174.362,38.647,-7.17,-191,31.863,-36.229,42];
poses.cliffEast=[-141.563,46.96,46.932,-186.991,31.659,-36.366,37];
poses.cliffStreet=[-169.447,16.72,48.181,-185.76,16.045,-17.067,37];
poses.bankSteps=[128.16,2.86,58.27,119.1,-4.41,30.78,36];
poses.bankLights=[27.46,-4.99,65.44,55.78,-6.29,30.63,33];
poses.foreshore=[-133.3,9.51,61.4,-151.29,-6.45,33.95,38];
poses.tideBridge=[236.2,24.37,92.62,150.2,-2.21,32.34,36];
poses.tideRoof=[88.009,54.347,68.271,126.27,-6.863,32.46,43];
poses.terrace35=[-18.23,1.386,64.991,17.37,1.045,26.611,23];
poses.ripple35=[20.46,-5.43,66.012,49.681,-11.79,38.31,16];
poses.tideDeck=[164.28,-5.56,47.216,132.67,-7.928,34.461,28];
poses.turn37=[138.17,-5.771,38.74,130.112,-7.6,32.024,38];
poses.waterView37=[151.36,-7.739,48.68,144.411,-9.395,40.358,29];
poses.landing37=[127.41,-4.64,32.54,139.14,-8.366,35.11,55];
poses.south37=[73.4,-3.575,57.74,100.742,-6.976,33.94,32];
poses.shopLight37=[41.522,3.822,44.720,53.748,1.066,29.298,25];
poses.vault45=[-25.369,20.061,24.486,-22.694,19.638,-6.396,28];
poses.landing45=[-30.394,24.1,9.299,-22.99,19.179,-5.247,36];
poses.trees45=[-19.105,52.622,-22.134,1.43,44.971,-63.737,31];
poses.block45=[-41.37,67.814,42.328,14.479,57.961,-68.212,21];
poses.gateCrowd45=[-23.42,19.137,-.491,-22.49,19.18,-9.57,59];
poses.roof46=[-15.366,54.178,26.915,5.063,32.766,-26.388,22.7];
poses.water46=[42.291,-7.587,53.194,52.882,-7.994,32.107,33];
poses.front46=[-12.242,9.614,59.22,23.175,3.573,28.316,24.8];
poses.bay46=[-41.627,16.773,91.107,22.918,-1.917,28.1,28];
poses.arch44=[-44.425,15.977,46.906,-22.009,11.327,-3.71,23];
poses.entry44=[-23.116,11.245,12.93,-22.647,11.071,-3.881,44];
poses.entryWide44=[-50.19,21.516,63.951,-14.211,11.17,-6.481,29];
poses.champagne44=[-65.83,53.422,94.978,41.193,60.383,-68.294,10];
poses.crimson44=[-75.661,55.369,173.179,41.27,61.45,-67.89,9];
poses.return44=[-9.271,59.177,-52.372,23.738,59.107,-84.998,27];
poses.bus44=[-43.27,12.634,32.37,-27.814,9.926,16.314,27];
poses.lower44=[-42.66,13.897,63.11,2.717,5.711,28.635,19];
poses.court43=[-1.11,9.422,57.44,26.68,3.583,29.46,26];
poses.veranda43=[32.22,5.211,49.774,52.77,3.339,30.234,28];
poses.shore43=[8.7,21.41,87.38,26.47,1.055,26.847,24];
poses.lamp43=[40.56,5.62,36.729,29.271,4.798,28.917,44];
poses.reach43=[-39.384,3.659,79.151,29.733,1.322,31.813,26];
poses.low43=[67.46,-5.648,70.612,40.265,-8.742,30.807,24];
poses.upperRiver43=[-59.573,31.56,108.508,4.561,4.046,22.82,24];
poses.courtTime43=[-1.11,9.422,57.44,26.68,3.583,29.46,26];
poses.lookout41=[220.914,33.946,73.84,193.675,35.116,-7.853,46.33];
poses.bridgeQuarter41=[95.126,68.18,127.45,167.112,34.117,-10.14,34];
poses.bankEntry41=[195.9,12.386,20.31,200.813,14.62,-5.243,37];
poses.bridgeRoof41=[226.68,86.84,45.93,188.231,57.23,-9.617,35];
poses.pierApproach41=[115.63,57.46,66.56,178.34,30.568,-12.159,41];
poses.inside41=[193.183,12.491,-7.226,207.527,18.232,-7.643,62];
poses.fromBridge41=[189.235,64.653,-10.344,198.771,64.266,-6.966,63];
poses.skyline41=[195.863,64.723,-5.088,167.5,81.187,153.894,49];
poses.foyer41=[199.873,18.243,12.53,200.192,24.617,-8.31,42];
poses.lift41=[207.391,46.371,-6.058,208.833,46.311,-10.317,51];
poses.liftWest41=[202.08,50.897,3.844,208.68,44.869,-11.317,36];
poses.frontSide41=[240.664,21.934,65.58,190.382,27.489,-11.71,38];
poses.upperEsc41=[207.264,19.247,-10.7,192.747,25.06,-10.714,58];
poses.motionStep41=[148.736,12.491,-7.226,163.08,18.232,-7.643,62];
poses.sideRise41=[123.375,39.191,44.621,157.374,29.46,-10.764,49];
poses.upperWide39=[-127.32,97.491,141.418,11.138,62.807,-72.917,28];
poses.urban39=[-45.172,72.68,27.291,20.619,59.416,-73.815,28];
poses.topBlocks39=[-36.17,164.331,-12.162,13.472,51.834,-88.59,48];
poses.back39=[42.32,141.489,-187.215,13.174,53.77,-53.132,54];
poses.westUpper39=[-61.946,63.727,-3.851,-30.438,54.53,-68.213,31];
poses.eastUpper39=[5.186,77.67,-1.322,78.56,65.152,-73.611,33];
poses.hillStreet39=[-54.7,50.232,-38.411,-37.27,44.811,-65.22,32];
poses.hotel39=[69.335,74.279,-30.46,96.221,66.885,-68.037,32];
poses.dusk39=[-3.561,58.751,-25.66,44.215,60.698,-69.947,31];
poses.arcade38=[-79.28,48.918,36.613,-50.69,39.351,-38.68,27];
poses.stone38=[-56.44,44.624,-19.223,-53.181,39.793,-39.85,39];
poses.southWall38=[-101.398,66.184,-13.73,-57.324,40.994,-43.616,35];
poses.upper38=[-21.104,52.489,38.091,12.433,39.269,-43.793,26];
poses.court36=[-6.48,47.19,-7.53,7.9,40.31,-48.72,24];
poses.copper36=[-29.34,6.31,45.7,-22.826,5.238,27.656,29];
poses.stores36=[6.87,3.81,51.316,32.016,5.517,26.412,28];
poses.return36=[130.69,-6.663,33.423,146.86,-7.91,32.88,57];
poses.ridge36=[-29.46,48.27,29.9,8.64,42.31,-50.76,21];
poses.beam34=[-200.73,27.711,-20.448,-185,25.541,-36.286,37];
poses.fern34=[-190.42,27.193,-17.22,-181.05,25.21,-30.873,24];
poses.quarry34=[-207.41,42.17,-34.3,-198.21,38.891,-49.641,34];
poses.pool34=[-98.27,12.391,8.56,-101.15,8.998,1.41,32];
poses.cliffFace=[-199,36.6,70.5,-185,30.4,-33.39,29];
poses.cliffWide=[-273,65.44,113.45,-142,29.339,-22.364,32];
poses.cliffTop=[-156,92.8,-2,-188,29.893,-39.67,41];
poses.cliffReturn=[-211.82,36.722,-6.762,-185.236,30.176,-41.773,31];
poses.westAlley=[-177.61,29.466,35.887,-172.1,17.093,-16.123,41];
poses.upperLane=[-259,109.65,-2,-206,34,-59.25,34];
poses.eastCorner=[262.722,47.316,77.141,236.56,25.478,-17,37];
poses.fleet31=[-42.3,26.56,30.6,-11.866,8.874,10.899,37];
poses.bus31=[-56.15,12.8,26.138,-34.99,9.65,10.89,29];
poses.stair30=[20.017,31.704,-37.416,9.134,34.234,-37.949,53];
poses.hall30=[12.641,38.733,-16.014,22.796,31.342,-37.812,31];
poses.gallery30=[16.476,30.947,-37.587,28.868,30.841,-37.812,61];
poses.gables30=[-8.65,32.045,36.891,30.8,23.15,-13.723,31];
poses.terraces30=[23.94,41.615,11.374,30.46,20.46,-8.466,53];
poses.ledge30=[6.42,19.788,18.369,26.397,17.944,-8.947,31];
poses.porch28=[-51.9,30.757,19.77,-35.818,26.14,-5.778,29];
poses.counter28=[24.393,9.862,-17.676,28.145,9.514,-19.01,43];
poses.court27=[-36.55,28.11,48.37,-16.42,21.3,-6.47,27];
poses.door27=[-21.162,18.842,.267,-22.61,18.967,-8.92,56];
poses.shopDoor=[7.12,3.68,39.85,2.21,4.31,25.23,34];
poses.wetStone=[-86,20.01,19.2,-81.32,19.65,-8.73,32];
poses.signSide=[70.36,47.153,-31.47,62.02,46.263,-38.376,33];
poses.quay=[-27.54,8.34,86.16,36,2.47,25.61,25];
poses.ramp=[255,111,-1,205,49,-64,43];
 poses.tunnel=[177,72,49,178,65.2,-96,28];
poses.grove=[47,56,142,184,26,-9,31];
let strollShots=await p.evaluate(()=>[0,.2,.335,.51,.665,.85,1].map(f=>night.strollPose(night.strollTime*f)));strollShots.forEach((v,i)=>poses['walk'+i]=v);
poses.alleyA=[14.5,9.94,3.21,14.5,10.5,-11,58];
poses.alleyB=[31.65,9.94,3.21,31.65,10.5,-11,58];
poses.alleyTurn=[14.5,9.94,-15.75,18.6,10.1,-18.31,67];
poses.alleyEnd=[30.65,9.94,-17.77,31.65,10.27,-8.01,66];
poses.alleyMid=[19.3,9.94,-17.8,29.9,10.13,-17.8,73];
poses.stairs=[-19.35,46.75,-21.5,-19.53,31.31,-37.68,36];
poses.landing=[-18.23,54.21,-34.23,-19.72,30.56,-36.26,36];
poses.macro=5;
poses.close=10;poses.zoom12=5;poses.tile12=5;poses.lamp12=5;poses.grille12=5;
 poses.bend=[-787,27,bus.z+29,-772,8,bus.z+13,43];
poses['motion2']=1;poses['motion3']=2;
if(process.env.TRIAL){
 poses.frontA=[-193,66,312,47,44,51,39];
 poses.frontB=[-272,68,259,36,42,53,38];
 poses.frontC=[-52,50,394,38,42,28,43];
 poses.frontD=[-230,79,287,30,42,51,38];
 poses.frontE=[-135,36,411,57,36,27,41];
 poses.frontF=[-319,69,301,37,41,39,32];
 }
const galleryTimes={};
 const rider=await p.evaluate(()=>{
 const g=night.galleryWalk;
 if(!g)return [];
 const ts=[.29,4.56,g.times[0].start+.122,g.times[0].start+6.471,g.times[1].start-2.86,g.times[1].start+13.71,g.times[2].start+26.35,g.times[3].start+13.2,g.times[5].start+13.49,g.times[6].start+6.82,g.times[7].start+8.56,g.arrival-4.22,g.arrival+.43,g.duration];
 return ts.map(t=>({t,pose:g.pose(t)}))
 });
 rider.forEach(({t,pose},i)=>{poses['ride'+i]=pose;galleryTimes['ride'+i]=t});
 let need=process.argv.slice(3);
 if(process.env.ISOLATE||!need.length){
 let data=await p.evaluate(()=>night.isolationReport());
 fs.writeFileSync(path.join(out,'components.json'),JSON.stringify(data));
 console.log('components',data.length,data.slice(0,14))
 const expanded=await p.evaluate(()=>night.isolationReport(42));
 fs.writeFileSync(path.join(out,'components-expanded.json'),JSON.stringify(expanded));
 console.log('expanded',expanded.length,expanded.slice(0,10))
 }
let data={};
 if(!need.length||process.env.TEST){
 let stats=await p.evaluate(()=>{night.view(0);night.frame(10);return {windows:night.fenestration,grade:night.verifyGrade(),supports:night.supportReport(),traffic:night.trafficSweep(),camera:night.pathAudit(),stairs:night.stairAudit(),passage:night.passageAudit(),entrance:night.entryAudit(),approach:night.inclineCheck,lettering:night.reliefAudit(),gallery:night.balconyAudit?.(),gatePlaza:night.gatePlazaAudit?.(),promenade:night.terraceAudit?.(),lookout:night.lookoutAudit?.(),upperCity:night.upperCityAudit?.(),rampart:night.wallSection,fascia:night.shopfrontStudy,waterside:night.riverwalkAudit?.(),cliff:night.cliffAudit?.(),district:night.districtAudit?.(),apron:night.walkwayAudit(),flow:night.flowAudit(),quay:night.quayAudit(),glazing:night.shopRecessAudit(),roofs:night.roofSurvey(),ridge:night.ridgeAudit(),falls:night.impactAudit,forest:night.forestAudit(),gateFeet:night.lowerStairAudit(),shopsPath:night.laneAudit()}});
 fs.writeFileSync(path.join(out,'geometry.json'),JSON.stringify(stats,null,2));console.log(stats)
 const checks=[...(stats.gallery?[stats.gallery]:[]),...(stats.gatePlaza?[stats.gatePlaza]:[]),...(stats.promenade?[stats.promenade]:[]),...(stats.lookout?[stats.lookout]:[]),...(stats.upperCity?[stats.upperCity]:[]),...(stats.waterside?[stats.waterside]:[]),...(stats.cliff?[stats.cliff]:[]),...(stats.district?[stats.district]:[]),stats.apron,stats.flow,stats.lettering,stats.quay,stats.glazing,stats.ridge,stats.roofs,stats.falls,stats.forest,stats.stairs,stats.passage,stats.entrance,stats.approach,stats.gateFeet,...Object.values(stats.shopsPath),...stats.traffic.lanes];
 if(checks.some(q=>q.pass===false)||stats.camera.failures>0||stats.supports.fail.length||stats.traffic.minKerbMargin<=0||stats.traffic.conservativeParallelLaneMargin<=0||stats.traffic.nearestMastMargin<=0)throw Error('Geometry audit failed, see geometry.json');
 }
for(let [name,v] of Object.entries(poses)){
 if(need.length&&!need.includes(name))continue;
 let w=Number(process.env.W)||(name==='close'?1620:name==='photo'?2100:name.startsWith('az')?1104:1600);
 let r=await p.evaluate(({v,w,name,bus,walkT})=>{
 let n=night;n.camera.near=(name.startsWith("ride")||name.startsWith("walk")||name.startsWith("ascent"))?.13:.65;n.resize(w,Math.round((name==='photo'||name==='close'||name.startsWith('study'))?w*2/3:w*9/16),1);if(name.startsWith('study'))n.view(10);n.view(v);n.lens(1);const zoom={zoom12:[12,.528,.516],macro:[4,.528,.516],tile12:[12,.295,.294],lamp12:[12,.433,.734],grille12:[12,.38,.476]};n.lens(...(zoom[name]||[1]));n.frame(walkT!==undefined?walkT:name==='bend'?bus.t:name==='motionStep41'?10.366:name.startsWith('motion')?12.3:name==='courtTime43'?10.838:name==='splashTime'?10.39:name==='busStep31'?10.781:name==='waitStep31'?10.64:name==='bend31'?10.65:10);
 let gl=n.renderer.getContext();
 return {image:n.canvas.toDataURL('image/jpeg',.965).split(',')[1],err:gl.getError(),pose:[...n.camera.position.toArray(),...n.controls.target.toArray(),n.camera.fov]};
 },{v,w,name,bus,walkT:galleryTimes[name]});
 if(errors.length>0||r.err)throw Error('Renderer error '+r.err);
 fs.writeFileSync(path.join(out,name+'.jpg'),Buffer.from(r.image,'base64'));if(name==='photo'||name==='01'){
 let mask=await p.evaluate(()=>night.IDpass().split(',')[1]);fs.writeFileSync(path.join(out,name+'-mask.png'),Buffer.from(mask,'base64'))
 }
 data[name]=r.pose;console.log(name);
}
fs.writeFileSync(path.join(out,'poses.json'),JSON.stringify(data,null,2));
if(!need.length){
const evidence=await p.evaluate(()=>{
 const n=night,w=960,h=540,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d',{willReadFrequently:true}),records=[];
 n.resize(w,h,1);
 for(let [i,step] of [[5,.009],[2,.073],[1,.014]]){
 let v=n.views[i],last=null,changes=[],series=[];
 for(let j=0;j<10;j++){
 let pose=v.slice();pose[0]+=(j-5)*step;pose[3]+=(j-5)*step;n.view(pose);n.frame(10);
 ctx.drawImage(n.canvas,0,0);
 let a=ctx.getImageData(0,0,w,h).data;
 if(last){
 let sum=0,spikes=0,blocks=new Int32Array(60*34),peak=0;
 for(let l=0,k=0;l<a.length;l+=4,k++){
 let val=Math.abs((a[l]-last[l])*.2126+(a[l+1]-last[l+1])*.7152+(a[l+2]-last[l+2])*.0722);
 sum+=val;
 if(val>88){spikes++;let index=(Math.floor(k/w)>>4)*60+((k%w)>>4);peak=Math.max(peak,++blocks[index])}
 }
 changes.push({mean:+(sum/(w*h)).toFixed(4),pctAbove88:+(100*spikes/(w*h)).toFixed(4),maxCluster16:peak})
 }
 last=a;
 if(j===0||j===5||j===9)series.push(canvas.toDataURL('image/jpeg',.95).split(',')[1]);
 }
 records.push({i,step,changes,series})
 }
 return records
});
for(let report of evidence){report.series.forEach((jpg,k)=>fs.writeFileSync(path.join(out,'slide-'+report.i+'-'+k+'.jpg'),Buffer.from(jpg,'base64')));delete report.series}
fs.writeFileSync(path.join(out,'motion.json'),JSON.stringify(evidence,null,2))
}
}finally{await ctx.close()}
})();
