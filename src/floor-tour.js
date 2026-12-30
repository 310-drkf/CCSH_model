import * as T from 'three'

// The reference material confirms floor counts, not room plans. This is a
// deliberately generic, separate walkthrough rather than a surveyed interior.
export function createFloorTour(buildings, scale) {
 const scene=new T.Scene()
 scene.background=new T.Color(0xc8dfe5)
 scene.add(new T.HemisphereLight(0xeaf6ff,0x8d8875,2.15))
 const sun=new T.DirectionalLight(0xfff0d7,2);sun.position.set(-15,25,10);scene.add(sun)
 const camera=new T.PerspectiveCamera(69,1,.06,300)
 const choices=[...buildings,{name:'忠孝樓·中央塔樓',boundsPx:[0,0,17,22],floors:7,kind:'tower',historical:true},{name:'機踏車停車棚',boundsPx:[0,0,43,23],floors:3}]
 let group, signTexture, signMaterial, signGeometry, limits, barriers=[],x=0,z=0,yaw=-Math.PI/2,pitch=0
 const mat=(color)=>new T.MeshStandardMaterial({color,roughness:.86})
 const wall=mat(0xe7e2d4), trim=mat(0xa3aaa0), floor=mat(0xc5beb0), accent=mat(0x6c8983), dark=mat(0x566b69), wood=mat(0xa98158), sky=mat(0x8ab9c5), joints=mat(0xa3aaa2), board=mat(0x334e48)
 const geo=new T.BoxGeometry()
 function box(x,y,z,w,h,d,m){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(w,h,d);group.add(o);return o}
 function barrier(cx,cz,w,d){barriers.push([cx,cz,w/2+.27,d/2+.27])}
 function create(index,level){
  if(group){scene.remove(group);group.clear();if(signTexture)signTexture.dispose();if(signMaterial)signMaterial.dispose();if(signGeometry)signGeometry.dispose()}
  group=new T.Group();scene.add(group);barriers=[]
  const b=choices[index], [l,t,r,e]=b.boundsPx
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=192
  const ctx=canvas.getContext('2d');ctx.fillStyle='#315b55';ctx.fillRect(0,0,1024,192)
  ctx.fillStyle='#f5f2db';ctx.font='bold 76px sans-serif';ctx.fillText(b.name+'  ·  '+(level<0?'B'+(-level):level+' 樓'),38,102)
  ctx.font='38px sans-serif';ctx.fillText('示意導覽',40,160)
  signTexture=new T.CanvasTexture(canvas);signTexture.colorSpace=T.SRGBColorSpace
  signMaterial=new T.MeshBasicMaterial({map:signTexture});signGeometry=new T.PlaneGeometry(2.7,.5)
  function sign(px,pz){const m=new T.Mesh(signGeometry,signMaterial);m.position.set(px,2.35,pz);m.rotation.y=Math.PI;group.add(m)}
  const length=b.kind==='tower'?7:T.MathUtils.clamp(Math.max(r-l,e-t)*scale,18,75)
  const depth=b.kind==='tower'?8:T.MathUtils.clamp(Math.min(r-l,e-t)*scale,9,17)
  const count=Math.max(2,Math.round(length/7)),span=length/count
  const roomDepth=depth-3.2, mid=-3.2/2-roomDepth/2
  limits={length,depth}
  if(b.kind==='tower'){
   box(0,-.1,-roomDepth/2,length,.2,depth,floor)
   box(0,3.65,-roomDepth/2,length,.2,depth,wall)
   for(const edge of [-1,1]){box(edge*length/2,1.8,-roomDepth/2,.16,3.6,depth,wall);barrier(edge*length/2,-roomDepth/2,.16,depth)}
   for(const side of [1.6,-1.6-roomDepth]){box(0,1.8,side,length,3.6,.16,wall);barrier(0,side,length,.16)}
   box(0,1.45,-1.5-roomDepth,2.1,2.5,.09,trim)
   box(0,1.45,-1.43-roomDepth,.05,2.4,.04,dark)
   sign(0,1.49)
   x=0;z=0;yaw=0;pitch=0;return
  }
  if(index===choices.length-1){
   // Small signs identify the selected level without implying an actual plan.
   for(let px=-length/2+5;px<length/2;px+=14)sign(px,1.48)
   box(0,-.1,-roomDepth/2,length,.2,depth,floor)
   box(0,3.65,-roomDepth/2,length,.2,depth,wall)
   for(const edge of [-1,1]){box(edge*length/2,1.8,-roomDepth/2,.2,3.6,depth,trim);barrier(edge*length/2,-roomDepth/2,.2,depth)}
   for(const side of [1.6,-1.6-roomDepth]){
    box(0,.6,side,length,1.2,.14,trim);barrier(0,side,length,.14)
    for(let j=0;j<=count;j++){const xx=-length/2+j*span;box(xx,1.8,side,.25,3.6,.25,dark)}
   }
   for(let j=0;j<count*2;j++){
    const xx=-length/2+(j+.5)*length/(count*2)
    box(xx,.015,mid,.05,.025,roomDepth-.7,wall)
   }
   x=-length/2+1.2;z=0;yaw=-Math.PI/2;pitch=0;return
  }
  box(0,-.1,-roomDepth/2,length,.2,depth,floor)
  box(0,3.65,-roomDepth/2,length,.2,depth,wall)
  box(0,.04,0,length,.035,3.2,trim)
  for(let px=-length/2+2;px<length/2;px+=2){box(px,.06,0,.025,.012,3.1,joints)}
  for(let px=-length/2+5;px<length/2;px+=14)sign(px,1.49)
  for(let px=-length/2+3;px<length/2;px+=5)box(px,3.53,0,1,.035,.38,wall)
  // Outer walls and interior room partitions, with doors left open.
  box(0,1.8,1.6,length,3.6,.16,wall);barrier(0,1.6,length,.16)
  for(const edge of [-1,1]){box(edge*length/2,1.8,-roomDepth/2,.16,3.6,depth,wall);barrier(edge*length/2,-roomDepth/2,.16,depth)}
  for(let j=0;j<count;j++){
   const cx=-length/2+span*(j+.5),doorWidth=Math.min(1.6,span*.28),doorX=cx-span*.28
   // Hall wall consists of two pieces around each open doorway.
   const left=cx-span/2,right=cx+span/2
   for(const [a,bx] of [[left,doorX-doorWidth/2],[doorX+doorWidth/2,right]]){
    if(bx>a){box((a+bx)/2,1.8,-1.6,bx-a,3.6,.14,wall);barrier((a+bx)/2,-1.6,bx-a,.14)}
   }
   box(doorX,2.95,-1.6,doorWidth,1.3,.14,wall)
   box(doorX-doorWidth/2,1.15,-1.59,.08,2.3,.2,wood)
   box(doorX+doorWidth/2,1.15,-1.59,.08,2.3,.2,wood)
   if(j){const px=left;box(px,1.8,mid,.14,3.6,roomDepth,wall);barrier(px,mid,.14,roomDepth)}
   const outer=-1.6-roomDepth
   if(level<0){box(cx,1.8,outer,span,3.6,.16,wall)}
   else{
    box(cx,.55,outer,span,1.1,.16,wall);box(cx,3.18,outer,span,.84,.16,wall)
    for(const dx of [-.5,0,.5])box(cx+dx*span,2.1,outer,.12,2.05,.2,trim)
    for(const dx of [-.25,.25])box(cx+dx*span,2.1,outer,span*.48,1.9,.05,sky)
    box(cx,2.05,outer,span,.08,.2,trim)
   }
   box(cx,2.95,mid,1.1,.045,.32,wall)
   if(level>0){
    // School activity photo shows a dark green board with a pale frame.
    // These fixtures only indicate scale; the actual room functions are unknown.
    const bw=Math.min(2.7,span*.48)
    box(cx,1.93,-1.68,bw,1.2,.04,board)
    for(const yy of [1.31,2.55])box(cx,yy,-1.7,bw+.12,.06,.09,trim)
    for(const xx of [-1,1])box(cx+xx*bw/2,1.93,-1.7,.06,1.25,.09,trim)
    for(const dx of [-.24,.24])for(const dz of [-.25,.25]){
     const tx=cx+dx*span,tz=mid+dz*roomDepth
     box(tx,.73,tz,1.1,.09,.55,wood)
     for(const side of [-1,1])box(tx+side*.42,.35,tz,.06,.7,.06,dark)
     barrier(tx,tz,1.1,.55)
    }
   }
  }
  // Horizontal bands and a sill bring the corridor closer to school photos.
  box(0,.95,1.48,length,.13,.09,accent)
  if(level>0)for(let j=0;j<count;j++)box(-length/2+span*(j+.5),2.8,1.47,Math.min(1.4,span*.4),.5,.06,sky)
  x=-length/2+1.2;z=0;yaw=-Math.PI/2;pitch=0
 }
 function free(a,b){return Math.abs(a)<limits.length/2-.3&&b<1.3&&b>-(limits.depth-1.6)+.3&&!barriers.some(([cx,cz,hw,hd])=>Math.abs(a-cx)<hw&&Math.abs(b-cz)<hd)}
 function move(f,s,speed){const dx=speed*(s*Math.cos(yaw)-f*Math.sin(yaw)),dz=speed*(-f*Math.cos(yaw)-s*Math.sin(yaw));if(free(x+dx,z))x+=dx;if(free(x,z+dz))z+=dz}
 function turn(dx,dy){yaw-=dx*.005;pitch=T.MathUtils.clamp(pitch-dy*.005,-1.3,1.3)}
 function render(renderer){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera.position.set(x,1.65,z);camera.rotation.set(pitch,yaw,0,'YXZ');renderer.render(scene,camera)}
 return {choices,create,move,turn,render,get state(){return [x,z,yaw,pitch].join(",")}}
}
