 // Half-barrel glazed covers over the lap, with narrow raised collars.
 const hero=Math.abs(cx+7.7)<1&&cy>29&&cy<31.5||Math.abs(cx+9.2)<.6&&cy<19;
 if(hero){
 const arc=(j,t,w=.093)=>{
 const g=Math.PI*j/9;
 return pos(u+Math.cos(g)*w/W,t,-.004+Math.sin(g)*w);
 };
 for(let j=0;j<9;j++){
 const skin=scale(tone,.753+.332*Math.sin(Math.PI*(j+.5)/9));
 for(let q=0;q<nc;q++){
 const a=q/nc,c=(q+1)/nc;
 fine.ribbon(arc(j,a),arc(j+1,a),arc(j+1,c),arc(j,c),skin,3,2,0,[j/9,a*z*2.77,(j+1)/9,a*z*2.77,(j+1)/9,c*z*2.77,j/9,c*z*2.77]);
 if(q%2===0&&q>0)fine.ribbon(arc(j,a,.093),arc(j+1,a,.093),arc(j+1,a+.0038,.104),arc(j,a+.0038,.104),scale(skin,.86),19,.026,.12);
 if(q%2===0&&q>0)fine.ribbon(arc(j,a+.0038,.104),arc(j+1,a+.0038,.104),arc(j+1,a+.031,.093),arc(j,a+.031,.093),skin,19,.064,.13)
 }
 }
 }else 
