// The gateway skyline is built as three distinct profiles. Local coordinates are in metres.
// The right marker remains the tallest point, matching the silhouette from the reference.
function entranceMarker(b,f){
 const x=66.973,z=-39.616,front=z+1.349;
 const red=rgb(0x651c12),tile=rgb(0x48352d);
 b.box(x,19.68,z,2.03,22.22,2.658,stone,12);
 b.box(x,34.51,z,2.02,8.702,2.635,ebony,2);
 b.box(x,44.826,z,2.052,12.588,2.697,red,2);
 for(let h of [38.814,42.631,47.536]){
 b.box(x,h,-41.61,2.127,.313,6.25,ebony,2);
 b.box(x,h+.027,z+.91,2.166,.244,.882,brass,14)
 }
 for(let side of [-1,1]){
 b.box(x+side*.967,44.813,z+1.368,.138,12.151,.198,ebony,2);
 b.box(x+side*.961,44.934,z+1.477,.042,11.938,.041,[.038,.362,.507],1);
 b.box(x+side*.998,44.926,z-.98,.11,12.377,.199,tile,2);
 }
 b.box(x,44.278,front+.023,1.793,10.572,.124,rgb(0x470b06),2);
 for(let j=0;j<5;j++){
 const y=40.044+1.77*j;
 b.put(pipe,x,y,front+.123,.921,.206,.921,brass,14,euler(PI/2,0,0));
 b.put(pipe,x,y,front+.233,.756,.086,.756,ebony,2,euler(PI/2,0,0));
 for(let k=0;k<8;k++){
 const a=tau*k/8;
 let dx=.256*cos(a),dy=.256*sin(a);
 f.put(globe,x+dx,y+dy,front+.278,.135,.204,.076,scale(amber,.97),1,euler(0,0,a-PI/2));
 }
 b.put(globe,x,y,front+.288,.238,.267,.123,honey,1);
 emit(x,y-.606,front+.628,[1,.29,.038],2.33,1.56,1)
 }
 b.box(x,49.751,front+.028,1.75,1.887,.133,ebony,2);
 for(let i=0;i<40;i++){
 const pt=j=>[x+.539*cos(tau*j/40),49.854+.55*sin(tau*j/40),front+.103];
 f.rod(pt(i),pt(i+1),.063,amber,1)
 }
 for(let j=0;j<6;j++){
 let a=tau*j/6,d=.285;
 b.put(globe,x+d*cos(a),49.854+d*sin(a),front+.127,.156,.263,.116,scale(amber,.87),1,euler(0,0,a-PI/2))
 }
 b.put(pipe,x,49.854,front+.136,.23,.114,.23,scale(amber,.31),1,euler(PI/2,0,0));
 for(let s of [-1,1]){
 b.box(x+s*.897,44.932,front+.129,.03,11.848,.032,scale(frost,.111),1);
 b.box(x+s*.844,50.965,z,.191,.27,3.62,chestnut,2);
 b.rod([x+s*.951,50.217,front-.124],[x+s*1.597,51.104,front+.199],.15,chestnut,2);
 b.box(x+s*.766,40.069,front+.073,.084,2.461,.124,brass,14)
 }
 for(let post of [-1,1])b.put(pipe,x+post*.975,50.162,z,.197,1.79,.198,chestnut,2);
 b.box(x,51.09,z,2.596,.31,3.222,ebony,2);
 b.box(x,51.21,z,3.212,.216,3.548,tile,3);
 roof(b,f,x,51.326,z,3.838,4.14,.896,1)
}
function signHouse(b,f,peak){
 const old=rng;rng=360263;
 const umber=rgb(0x502918),plaster=rgb(0x986e5c),black=rgb(0x261815);
 const rear=-54.61;
 // Upper storey in two volumes. Spare rooms sit behind the lantern screen.
 b.box(62.993,peak-.143,-47.547,17.672,.466,14.132,ebony,2);
 b.box(62.436,45.231,-47.884,16.513,5.321,12.317,plaster,13);
 b.box(61.239,47.853,-47.95,13.305,1.036,12.669,umber,2);
 b.box(69.537,47.529,-48.008,3.916,.722,12.528,black,2);
 for(let j=0;j<6;j++){
 const X=55.628+j*2.719;
 b.box(X,43.579,-41.698,2.562,1.524,.312,black,2);
 b.box(X,43.652,-41.499,2.224,1.239,.113,scale(j===1||j===4?[1,.469,.125]:[.44,.209,.064],j===1?1.61:j===4?.773:j===3?.249:.123),15,j);
 for(let i=-1;i<=1;i++)f.box(X+.518*i,43.628,-41.409,.099,1.326,.113,chestnut,2);
 b.box(X,43.849,-41.349,2.234,.086,.083,black,2);
 }
 for(let j=0;j<=6;j++){
 const X=54.259+j*2.719;
 b.box(X,45.016,-41.544,.164,4.922,.417,black,2);
 b.box(X,43.321,-41.293,.064,1.101,.132,brass,14);
 emit(X,42.96,-40.967,j%3===0?[1,.265,.117]:[1,.497,.229],8.267,2.659,1)
 }
 // A narrow screen with alternating half-round slats and a dark inner lining.
 b.box(59.917,46.304,-41.406,11.858,3.726,.341,black,2);
 for(let j=0;j<29;j++){
 let X=54.404+j*.392;
 b.put(pipe,X,46.253,-41.159,.161,3.576,.154,scale(brass,.581+.33*cos(j*.381)),14);
 if(j%5===0)emit(X,44.631,-40.845,[1,.413,.051],7.42,3.872,1)
 }
 for(let h of [42.846,44.454,47.974]){
 b.box(62.411,h,-41.076,16.55,.218,.63,ebony,2);
 b.box(62.411,h+.085,-40.745,16.3,.036,.043,scale(honey,h>47?.332:.091),1)
 }
 // A short shadow box above the inner gallery picks up reflected light from the shops below.
 b.box(56.242,46.42,-41.014,3.418,1.9,.327,black,2);
 for(let j=0;j<17;j++){
 let xx=54.623+.202*j;
 b.box(xx,46.418,-40.821,.127,1.79,.104,brass,14);
 b.box(xx,46.412,-40.761,.032,1.711,.038,scale(honey,.163+.044*cos(j*.917)),1)
 }
 for(let Y of [45.461,47.348])b.box(56.229,Y,-40.808,3.486,.109,.116,brass,14);
 // The ridge sits behind an interrupted band of low tile.
 b.box(62.663,48.362,-47.373,17.257,.265,13.985,black,2);
 courses(b,f,[53.883,48.523,-40.116],[17.48,0,0],[0,1.012,-7.078],17.48,7.078);
 courses(b,f,[53.883,48.523,rear],[17.48,0,0],[0,1.012,7.416],17.48,7.416);
 b.box(62.623,49.571,-47.194,17.573,.282,.332,brass,14);
 for(let s of [-1,1]){
 let X=62.623+8.597*s;
 for(let d of [-1,1])b.rod([X,48.455,-47.194+7.12*d],[X,49.545,-47.194],.141,chestnut,2);
 }
 b.box(62.434,48.456,-40.207,17.623,.274,.317,black,2);
 b.box(62.434,48.416,-40.031,17.62,.078,.076,scale(amber,.353),1);
 for(let j=0;j<16;j++)b.box(54.561+j*1.088,48.571,-40.067,.448,.116,.141,scale(amber,.762+.319*cos(j)),1);
 // Tiled canopy above the lower veranda extends toward the promenade.
 lean(b,f,59.255,40.623,-41.762,11.896,3.584,.896);
 for(let s of [-1,1]){
 b.rod([59.25+s*5.664,39.247,-42.437],[59.25+s*5.664,40.534,-38.291],.171,chestnut,2);
 b.box(59.25+s*5.664,40.602,-39.842,.189,.213,3.63,umber,2)
 }
 b.box(59.25,40.469,-38.316,11.829,.21,.246,black,2);
 b.box(59.25,40.361,-38.171,11.721,.054,.076,scale(amber,.611),1);
 // Left gable, seen against the high street. Its columns stand on the 38.84 m terrace.
 const X=49.133,Z=-44.621;
 b.box(X,40.747,Z,7.924,3.817,4.846,rgb(0x513929),2);
 b.box(X,42.872,Z,8.412,.464,5.692,ebony,2);
 b.box(X,45.312,Z,7.611,4.708,4.426,black,2);
 for(let Y of [39.403,43.364]){
 const H=Y<40?2.87:3.447;
 b.box(X-3.986,Y+H*.5,Z,.211,H+.177,4.542,ebony,2);
 for(let j=0;j<3;j++){
 let zz=Z+(j-1)*1.412;
 b.box(X-4.126,Y+H*.5,zz,.178,H-.223,1.225,scale(j===1?[1,.375,.175]:[.245,.477,.692],Y<40?.617:.112),15,1.285*j+Y);
 b.box(X-4.207,Y+H*.5,zz,.085,H-.146,.086,chestnut,2);
 b.box(X-4.235,Y+H*.58,zz,.085,.103,1.285,brass,14);
 }
 b.box(X-4.109,Y+H,Z,.44,.181,4.816,chestnut,2);
 b.box(X-4.142,Y+.061,Z,.489,.147,4.464,ebony,2);
 b.box(X-4.341,Y+.094,Z,.108,.067,4.33,scale(amber,.218),1)
 }
 for(let i=0;i<4;i++){
 let u=X+(i-1.5)*1.872;
 b.box(u,40.684,-42.119,1.69,2.923,.234,scale(i===0||i===3?[.17,.44,.75]:[.756,.381,.136],.456),23,i+8,.495);
 b.box(u+.898,40.738,-41.952,.13,3.832,.39,black,2);
 b.box(u,45.274,-42.351,1.657,2.981,.176,scale(i===0||i===3?[.97,.456,.152]:[.326,.193,.076],i===3?.193:.069),15,i+.7);
 b.box(u+.896,45.23,-42.21,.159,4.51,.176,umber,2);
 }
 for(let d of [-1,1]){
 b.box(X+d*3.944,45.221,Z,.22,4.614,4.831,chestnut,2);
 b.box(X+d*3.912,45.311,-42.097,.149,4.76,.347,black,2);
 b.box(X+d*3.763,45.315,-41.972,.037,4.071,.221,scale(amber,.193),1);
 }
 for(let j=0;j<4;j++)b.box(X,43.261+j*1.343,-42.245,8.115,.155,.348,black,2);
 b.box(X,47.611,Z,8.321,.281,5.563,ebony,2);
 // Two staggered kiosks to the west share the existing granite walk. The arcade runs behind the gable.
 gateReturns(b,f);
 gable(b,f,X,47.713,Z,8.858,6.358,2.097);
 lean(b,f,X-.613,43.136,-42.289,6.803,1.813,.621);
 b.box(X-.613,43.072,-40.524,6.832,.219,.241,umber,2);
 for(let j=0;j<5;j++){
 const q=X-3.417+j*1.416;
 b.box(q,43.028,-41.575,.143,.143,2.486,black,2);
 b.box(q,42.921,-40.582,.816,.091,.162,scale(j===0?pearl:frost,.514),1);
 }
 for(let s of [-1,1]){
 let u=X+3.362*s;
 b.box(u,47.218,-41.978,.268,.138,1.183,brass,14);
 for(let i=0;i<3;i++)lantern(b,u,47.25,-41.556,.437,u,.855*i);
 emit(u,43.764,-41.292,[1,.146,.034],9.25,4.29,1)
 }
 rng=old
}

// Street-level returns. These are built into the landing and never cross its railing.
function gateReturns(b,f){
 for(const [X,W,Z,H] of [[38.396,3.53,-43.186,3.573],[42.471,4.372,-42.311,4.995]]){
 const Y=38.84;
 b.box(X,Y+H/2,Z-1.941,W,H,3.882,ebony,2);
 const bays=3;
 for(let i=0;i<bays;i++){
 let xx=X+W*((i+.5)/bays-.5);
 b.box(xx,Y+1.792,Z+.083,W/bays-.124,2.667,.152,scale(i===1?[.76,.143,.043]:[.257,.641,.867],.55),23,i+8,.734);
 for(let d=0;d<3;d++){
 let h=Y+.474+d*.57;
 b.box(xx,h,Z+.168,W/bays-.06,.104,.231,chestnut,2);
 for(let k=0;k<3;k++)caddy(f,xx+(k-1)*.306,h+.052,Z+.188,.182,.274+.083*cos(i+k+d),i*7+k+d)
 }
 b.box(xx+W/(bays*2),Y+1.868,Z+.136,.118,3.821,.302,chestnut,2);
 }
 b.box(X,Y+3.19,Z+.059,W+.227,.379,.828,rgb(0x2c293a),9);
 b.box(X,Y+3.186,Z+.47,W-.16,.112,.043,[.066,.432,.536],1);
 if(H>4){
 b.box(X,Y+3.978,Z+.064,W-.412,.87,.258,rgb(0x473d36),12);
 for(let k=-4;k<=4;k++){
 b.box(X+k*.397,Y+3.978,Z+.209,.276,.758,.093,scale(k%3===0?amber:pearl,.079+.05*cos(k*.361)),15,k)
 }
 }
 b.box(X,Y+H+.036,Z-1.826,W+.433,.364,4.321,chestnut,2);
 for(let d of [-1,1]){
 let post=X+d*W*.463;
 b.box(post,Y+H*.489,Z+.275,.192,H,.226,brass,14);
 b.box(post,Y+H-.091,Z+.441,.221,.137,1.674,ebony,2);
 lantern(b,post,Y+H-.115,Z+1.13,.459,post)
 }
 lean(b,f,X,Y+H-.114,Z-1.873,W+.225,3.32,.743);
 for(let k=-2;k<=2;k++){
 let u=X+k*W*.198;
 b.rod([u,Y+H-.291,Z+1.435],[u,Y+H+.231,Z-.916],.119,ebony,2)
 }
 emit(X,Y+2.95,Z+.812,X<40?[.501,.781,.942]:[.926,.509,.337],20.948,5.4,-1)
 }
 for(let i=0;i<5;i++){
 const X=54.52+2.186*i;
 b.box(X,40.264,-39.119,.127,.174,2.129,chestnut,2);
 if(i%2===0)lantern(b,X,40.299,-38.232,.527,.64*X);
 b.put(pipe,X,39.41,-40.048,.159,2.211,.159,brass,14)
 }
 b.box(59.171,38.501,-40.845,10.881,.218,2.896,ebony,2);
 b.box(59.171,38.851,-39.557,10.756,.061,.103,brass,14);
 for(let k=0;k<17;k++)b.box(54.137+.633*k,38.741,-39.557,.066,.348,.074,brass,14)
}
function riversideLoggia(b,f,peak){
 const backup=rng;rng=36112;
 const limestone=rgb(0x967661),metal=rgb(0x373139),pale=rgb(0x9e8c7b);
 const lo=74.612,hi=94.088,X=(lo+hi)/2,Z=-42.917,D=10.028;
 b.box(92.612,28.593,-47.993,3.031,20.327,10.885,stone,12);
 // Tall returns frame the corner shops, with a recessed glazing line.
 for(let s of [-1,1]){
 const x=X+s*9.574;
 b.box(x,peak-3.164,Z+.052,.813,6.726,1.516,limestone,12);
 b.box(x,peak-6.109,Z+.273,1.102,.666,1.441,stone,12);
 b.box(x,peak-2.13,Z+.873,.421,3.871,.131,pale,12);
 b.box(x,peak-3.956,Z+.979,.266,.137,.127,scale(pearl,.117),1)
 }
 // A recessed podium has a continuous covered arcade behind its stepped cornice.
 b.box(X,peak-.097,Z-D*.5,hi-lo+.32,.569,D+4.155,stone,12);
 b.box(X,peak+.142,Z+.953,hi-lo+.817,.458,2.434,limestone,12);
 b.box(X,peak+.442,Z+1.781,hi-lo+.476,.159,.489,pale,12);
 b.box(X,peak+.302,Z+2.216,hi-lo+.692,.077,.137,scale(pearl,.081),1);
 b.box(X,peak+1.823,Z-4.72,hi-lo-.919,3.763,6.212,metal,9);
 for(let i=0;i<8;i++){
 const x=lo+(i+.5)*(hi-lo)/8;
 let breakage=.42+.22*sin(i*4.69)+.144*cos(i*2.156);
 b.box(x,peak+1.907,Z-1.431,2.253,2.405,.227,scale(i%4===0?[.365,.515,.728]:[.672,.32,.136],.229),23,8+i%4,breakage);
 b.box(x,peak+1.795,Z-1.24,2.339,.115,.186,metal,9);
 for(let s of [-1,1])b.box(x+s*1.089,peak+1.832,Z-1.293,.123,2.963,.267,metal,9);
 b.box(x,peak+3.243,Z-.472,2.49,.811,2.73,limestone,12);
 b.box(x,peak+3.622,Z-3.787,2.492,.227,8.316,rgb(0x403e42),9);
 if(i%3!==0)b.box(x,peak+2.81,Z+.479,1.849,.079,.141,scale(i===2?frost:pearl,.17*breakage),1);
 if(i%2===0){
 b.put(pipe,x,peak+.937,Z+.079,.114,1.211,.118,brass,14);
 b.put(pipe,x,peak+1.481,Z+.079,1.126,.078,1.126,rgb(0x735142),2);
 for(let s of [-1,1])b.put(pipe,x+s*.266,peak+1.644,Z+.1,.122,.272,.122,pale,14)
 }
 emit(x,peak+2.667,Z+.137,[1,.591,.222],8.451*breakage,4.95,-1)
 }
 for(let k=0;k<=8;k++){
 let x=lo+k*(hi-lo)/8;
 b.box(x,peak+1.783,Z+.696,.286,3.226,.361,limestone,12);
 b.box(x,peak+.652,Z+.776,.417,.537,.469,pale,12);
 b.box(x,peak+3.434,Z+.416,.437,.656,.723,brass,14);
 b.box(x,peak+.817,Z+1.023,.136,.377,.093,scale(pearl,.119),1);
 if(k<8){
 let length=(hi-lo)/8,mid=x+length*.5;
 for(let j=0;j<4;j++)b.box(x+.324+j*.573,peak+.904,Z+1.779,.063,.901,.071,metal,9);
 b.box(mid,peak+1.382,Z+1.779,length,.124,.093,metal,9)
 }
 }
 for(let i=0;i<7;i++){
 const x=lo+2.562+i*2.432;
 b.box(x,peak+4.091,Z-1.517,.339,.918,.421,limestone,12);
 b.box(x,peak+4.484,Z-1.524,.471,.128,.721,stone,12);
 }
 for(let Y of [peak+4.18,peak+4.487])b.box(X,Y,Z-1.52,18.34,.071,.093,metal,9);
 for(let i=0;i<3;i++){
 let x=lo+4.534+i*4.39;
 b.box(x,peak+4.073,Z-4.26,3.721,.711,1.53,metal,9);
 for(let k=-3;k<=3;k++)b.box(x+k*.476,peak+4.127,Z-3.471,.212,.481,.114,stone,9)
 }
 rng=backup
}
