// The hipped roof in the opening shot gets a continuous oil-rubbed drip
// moulding and a recessed diffuser. Include narrow copper drip edges.
 const closeEave=Math.abs(cx+7.7)<1||Math.abs(cx+9.2)<.5;
 if(closeEave){
 const face=(s,h,over)=>{
 const a=pos(s,0,h),inset=pos(s,.01);
 const dz=side===0?1:side===2?-1:0,dx=side===1?1:side===3?-1:0;
 return [a[0]+dx*over,a[1],a[2]+dz*over]
 };
 const band=(a,b,w,c,k)=>{
 fine.ribbon(face(u,a,w),face(v,a,w),face(v,b,w),face(u,b,w),c,k);
 const p=face(u,b,w),q=face(v,b,w);
 fine.ribbon(p,q,face(v,b,0),face(u,b,0),chestnut,2);
 };
 band(-.064,-.119,.022,ebony,2);
 band(-.109,-.181,.029,rgb(0x6d4224),14);
 band(-.118,-.166,.031,scale(amber,.43),1);
 band(-.163,-.169,.032,scale(pearl,.51),1);
 band(-.244,-.268,.022,rgb(0x925636),14)
 }else 
