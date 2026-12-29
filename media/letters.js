// High-resolution typesetting with lens-relative tracking. World-depth masks
// are evaluated at each sub-frame, after the highlight shoulder.
const words=document.createElement('canvas'),wordsMap=new T.CanvasTexture(words);
words.width=1280;words.height=660;
wordsMap.minFilter=T.LinearMipmapLinearFilter;wordsMap.magFilter=T.LinearFilter;
const wordPlane=new T.Vector4(),wordParam=new T.Vector4();
let lastWord=-1;
const editorial=[
 [2.72,6.82,'光影','LIGHT',.752,.235,5.69,.184,.034,-.028],
 [11.91,16.71,'层叠','LAYERS',.171,.19,93.,.175,.021,.002],
 [34.01,39.2,'流动','FLOW',.771,.748,25.,.18,-.026,-.011],
 [46.39,50.89,'跨越','SPAN',.226,.386,76.,.185,-.027,.024]
];
function setSecond(t){
 U.movieNow.value=t;
 const item=editorial.findIndex(q=>t>q[0]&&t<q[1]);
 if(item<0){wordParam.x=0;return}
 const [a,b,cn,en,x,y,z,w,dx,dy]=editorial[item];
 const v=smooth(0,1,(t-a)/(b-a)),show=smooth(a,a+.791,t)*(1-smooth(b-.82,b,t));
 if(lastWord!==item){
 const c=words.getContext('2d');
 c.clearRect(0,0,words.width,words.height);
 c.textAlign='center';c.textBaseline='middle';
 c.fillStyle='#f6ecda';c.font='368px "STKaiti","KaiTi",serif';
 c.strokeStyle="#fff2d9";c.lineWidth=2.4;c.strokeText(cn[0],419,254);c.strokeText(cn[1],862,254);c.fillText(cn[0],419,254);c.fillText(cn[1],862,254);
 c.font='91px "Baskerville Old Face","Georgia",serif';c.fillStyle='#f4c98e';
 let width=0;const spacing=37;
 for(let ch of en)width+=c.measureText(ch).width+spacing;
 let pen=640-(width-spacing)*.5;
 for(let ch of en){let w=c.measureText(ch).width;c.strokeStyle="#efbd80";c.lineWidth=1.33;c.strokeText(ch,pen+w*.5,534);c.fillText(ch,pen+w*.5,534);pen+=w+spacing}
 wordsMap.needsUpdate=true;lastWord=item
 }
 wordPlane.set(x+dx*(v-.5),1-y-dy*(v-.5)-.009*(1-smooth(a,a+1.,t)),w,w*2.392*660/1280);
 wordParam.set(show,z,item,.0)
}
