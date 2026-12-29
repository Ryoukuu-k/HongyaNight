// The primary dock stays short. Detailed views stay addressable via B,
// deep links and grouped options; the sheet features only a curated set.
function initDrawer(){
 const menu=byId('views'),cinema=byId('cinema'),film=byId('trailer'),more=byId('more');
 const choices=[['5','实景同角'],['7','近照同角'],['compare','远近对照'],['6','檐下灯火'],
 ['upperWide39','山城天际线'],['bridgeQuarter41','桥下街巷'],['cliffFace','临崖步道'],['court43','滨江茶座']];
 for(const [id,label] of choices){
 const btn=document.createElement('button'),img=new Image();
 img.src=cameraPreviews[id];img.alt='';btn.dataset.pick=id;btn.append(img,label);byId('gallery').appendChild(btn)
 }
 const update=()=>{
 const key=comparison?'compare':active===strollIndex?(upperMode==='gallery'?'ride':upperMode?'9':'8'):active>=districtStart?scouts[active-districtStart][0]:String(1+slots.indexOf(active));
 const label=choices.find(o=>o[0]===key)?.[1]||({8:'穿楼巷',9:'上街石梯',ride:'登桥漫步'})[key]||scouts.find(o=>o[0]===key)?.[1];
 more.classList.toggle('on',!!label);
 byId('status').hidden=!label;byId('status').textContent=label||'';
 menu.querySelectorAll('[data-pick]').forEach(b=>b.classList.toggle('active',b.dataset.pick===key))
 };
 const watch=new MutationObserver(update);
 watch.observe(document.querySelector('nav'),{attributes:true,subtree:true,attributeFilter:['aria-current']});
 watch.observe(byId('lane'),{attributes:true,attributeFilter:['hidden']});
 watch.observe(byId('districtPicker'),{attributes:true,attributeFilter:['class','hidden']});
 more.onclick=()=>{update();menu.showModal()};
 byId('exitViews').onclick=()=>menu.close();
 menu.addEventListener('click',e=>{
 const target=e.target.closest('[data-pick]');
 if(!target)return;
 const id=target.dataset.pick;menu.close();
 if(id==='compare')openComparison();else if(id==='ride')choose(7,false,'gallery');
 else if(id==='9')choose(7,false,true);
 else if(+id>0)choose(+id-1,false);
 else chooseScout(scouts.findIndex(s=>s[0]===id));
 update()
 });
 byId('districtPicker').addEventListener('change',()=>{menu.close();update()});
 for(const id of ['orbit','save'])byId(id).addEventListener('click',()=>menu.close(),{capture:true});
 for(const el of [menu,cinema])el.addEventListener('click',e=>{
 if(e.target!==el)return;
 const q=el.getBoundingClientRect();if(e.clientX<q.left||e.clientX>q.right||e.clientY<q.top||e.clientY>q.bottom)el.close()
 });
 // The HTML is a self-contained viewer. The film button only appears
 // when the optional neighbouring movie can actually be played.
 // The encoded desktop and the live page share the last camera position.
 // Closing early preserves the visitor's current view. Only a completed
 // screening enters the river panorama.
 let restoreMotion=false,landing=false,watchFilm=0;
 const lastCamera=[-177,90.88,501,40,45.81,58,34.12];
 function enterScene(){
  if(landing||!cinema.open)return;
  landing=true;
  choose(0,false);framing();
  const ratio=2880/1204;
  const fov=2*Math.atan(Math.tan(34.12*Math.PI/360)*ratio/camera.aspect)*180/Math.PI;
  view([...lastCamera.slice(0,6),Math.min(108,fov)]);
  t=5+Math.max(0,film.currentTime-51);last=performance.now();
  frame(t);dirty=true;
  const box=film.getBoundingClientRect();
  const w=Math.min(box.width,box.height*ratio),h=w/ratio;
  const left=box.x+(box.width-w)*.5,top=box.y+(box.height-h)*.5;
  const k=Math.min(3.8,innerWidth/(w*.646));
  const cx=left+w*.637,cy=top+h*.522;
  cinema.style.setProperty('--zoom',String(k));
  cinema.style.setProperty('--dx',(innerWidth*.5-box.x-k*(cx-box.x))+'px');
  cinema.style.setProperty('--dy',(innerHeight*.5-box.y-k*(cy-box.y))+'px');
  document.body.classList.add('arriving');
  film.controls=false;cinema.classList.add('landing');
 }
 function syncFilm(){
  if(!cinema.open||landing)return;
  if(!film.paused&&!film.seeking&&Math.abs(film.duration-72)<.12&&film.currentTime>=70.27&&film.playbackRate===1)enterScene();
  if(!landing)watchFilm=requestAnimationFrame(syncFilm)
 }
 film.addEventListener('ended',()=>{
  if(!cinema.open)return;
  if(Math.abs(film.duration-72)<.12)enterScene();
  cinema.close()
 });
 const link=byId('showFilm');
 film.onloadedmetadata=()=>{if(film.videoWidth>0)link.hidden=false};
 film.onerror=()=>{link.hidden=true};
 film.src=new URL('../嘉陵夜色·洪崖洞.mp4',document.baseURI).href;
 link.onclick=()=>{
 restoreMotion=!paused;
 if(restoreMotion)byId('pause').click();
 cinema.showModal();
 film.controls=true;film.currentTime=0;film.play().catch(()=>{});syncFilm()
 };
 byId('exitFilm').onclick=()=>cinema.close();
 cinema.onclose=()=>{
  cancelAnimationFrame(watchFilm);film.pause();film.controls=true;
  if(restoreMotion&&paused)byId('pause').click();
  if(landing){
   t=26;camera.lookAt(controls.target);dirty=true;
   cinema.classList.remove('landing');document.body.classList.remove('arriving','clean');
   byId('showFilm').blur()
  }
  landing=false;restoreMotion=false
 };
 addEventListener('keydown',e=>{
 if(cinema.open||menu.open){
 if(e.key==='Escape'){e.preventDefault();(cinema.open?cinema:menu).close()}
 e.stopImmediatePropagation()
 }
 },true);
 update()
}
