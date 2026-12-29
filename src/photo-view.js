
// The comparison control interpolates only the camera: same mesh, stall
// lighting and time at both ends. Normal orbit resumes on leaving this view.
let comparison=null;
const comparisonPose=u=>mid(views[8],views[10],sat(u));
function setComparison(t){
 if(!comparison)return;
 const m=sat(t);
 comparison.value=m;
 setPose(comparisonPose(m));
 controls.enabled=false;
 const slider=byId('laneRange');
 slider.value=round(m*1000);
 const label=m<.001?'实景同角':m>.999?'近照同角':'向近处 '+round(100*m)+'%';
 slider.setAttribute('aria-valuetext',label);
 byId('laneMark').textContent=label;
 byId('laneSwap').textContent=m<.5?'到近照':'到远景';
 const text=m<.5?'转到近照角度':'转到第一张照片角度';
 byId('laneSwap').setAttribute('aria-label',text);byId('laneSwap').title=text;
 buttons.forEach((button,i)=>button.setAttribute('aria-current',String(i===4&&m<.001||i===6&&m>.999)));
 dirty=true
}
function closeComparison(){
 if(!comparison)return;
 const {savedTime,savedPause}=comparison;
 comparison=null;
 t=savedTime;
 if(savedPause!==paused)byId('pause').click();
 byId('lane').hidden=true
}
function openComparison(from=0){
 if(locked)return;
 const savedTime=t,savedPause=paused;
 choose(4,false);
 if(!paused)byId('pause').click();
 comparison={savedTime,savedPause,value:0};
 t=10;
 const picker=byId('districtPicker');
 picker.value='compare';picker.hidden=false;picker.classList.add('scouting');
 byId('lane').hidden=false;
 byId('laneRange').setAttribute('aria-label','远近两机位连续对照');
 setComparison(from);
 tip('拖动滑杆对照远近 · 空格恢复动态')
}
