import * as T from 'three'

// The reference material confirms floor counts, not room plans. This is a
// deliberately generic, separate walkthrough rather than a surveyed interior.
export function createFloorTour(buildings, scale) {
 const scene=new T.Scene()
 scene.background=new T.Color(0xc8dfe5)
 scene.add(new T.HemisphereLight(0xeaf6ff,0x8d8875,2.15))
 const sun=new T.DirectionalLight(0xfff0d7,2);sun.position.set(-15,25,10);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-65,right:65,top:65,bottom:-65,near:.5,far:130})
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(innerWidth<720?512:1024,innerWidth<720?512:1024)
 sun.shadow.bias=-.0002;sun.shadow.normalBias=.035;scene.add(sun)
 const camera=new T.PerspectiveCamera(69,1,.06,300)
 const choices=[...buildings,{name:'忠孝樓·中央塔樓',boundsPx:[0,0,17,22],floors:7,kind:'tower',historical:true},{name:'機踏車停車棚',boundsPx:[0,0,43,23],floors:3}]
 let group, signTexture, signMaterial, signGeometry, limits, barriers=[], stairAssets=[], probe, probeTarget, mirrorSurfaces=[], nextUp, nextDown, x=0,z=0,yaw=-Math.PI/2,pitch=0
 const mat=(color)=>new T.MeshStandardMaterial({color,roughness:.86})
 const wall=mat(0xe7e2d4), trim=mat(0xa3aaa0), floor=mat(0xc5beb0), accent=mat(0x6c8983), dark=mat(0x566b69), wood=mat(0xa98158), sky=mat(0x8ab9c5), joints=mat(0xa3aaa2), board=mat(0x334e48)
 // A soft contact shadow complements the directional-light shadow without a hard rectangle.
 const contactCanvas=document.createElement('canvas');contactCanvas.width=contactCanvas.height=128
 const ca=contactCanvas.getContext('2d'),contactGradient=ca.createRadialGradient(64,64,5,64,64,63)
 contactGradient.addColorStop(0,'rgba(30,38,33,.32)');contactGradient.addColorStop(.55,'rgba(30,38,33,.17)');contactGradient.addColorStop(1,'rgba(30,38,33,0)')
 ca.fillStyle=contactGradient;ca.fillRect(0,0,128,128)
 const contactMap=new T.CanvasTexture(contactCanvas);contactMap.colorSpace=T.SRGBColorSpace
 const contact=new T.MeshBasicMaterial({map:contactMap,transparent:true,depthWrite:false})
 const hallWood=mat(0xc49a69), seat=mat(0xaeb5b0), curtain=mat(0x684343), readingFloor=mat(0xaaa99f), hallFloor=mat(0xb9b8af), sportRail=mat(0x8e4946)
 const garageFloor=mat(0xa6aaa5), safety=mat(0xd9bd65), danceFloor=mat(0x343c3d), mirror=mat(0xa4b1ae), tableBlue=mat(0x435f78), rubber=mat(0x303738), vehicleGlass=mat(0x6f888b), lampGlass=mat(0xe8e3c4)
 const vehicleColors=[0xb5c0bc,0x718d93,0x9d7771,0x89948a].map(mat)
 const steel=new T.MeshStandardMaterial({color:0xc3cfca,metalness:.12,roughness:.42}),cooktop=mat(0x424e50)
 const bookColors=[0x5c7880,0x9b7467,0x6d806a,0xc2a77b,0x7b6c70,0xc5bdb1].map(mat)
 const ceiling=new T.MeshStandardMaterial({color:0xe7e8e0,emissive:0xe7e4d9,emissiveIntensity:.16,roughness:.92}),ceilingGrid=mat(0xc7c8c0)
 const lamp=new T.MeshStandardMaterial({color:0xfff4dd,emissive:0xf5e4c2,emissiveIntensity:.55,roughness:.65})
 const tileCanvas=document.createElement('canvas');tileCanvas.width=tileCanvas.height=512
 const tileCtx=tileCanvas.getContext('2d');tileCtx.fillStyle='#dedbd1';tileCtx.fillRect(0,0,512,512)
 for(let row=0;row<8;row++)for(let col=0;col<8;col++){
  const shade=218+(row*7+col*11)%10;tileCtx.fillStyle=`rgb(${shade},${shade-2},${shade-7})`
  tileCtx.fillRect(col*64+1,row*64+1,62,62)
 }
 // Fine, deterministic aggregate gives the illustrative tiles a subtle surface rather than flat colour.
 let grainSeed=73
 function grainRandom(){grainSeed=(grainSeed*16807)%2147483647;return grainSeed/2147483647}
 for(let i=0;i<24000;i++){
  const px=Math.floor(grainRandom()*512),py=Math.floor(grainRandom()*512)
  tileCtx.fillStyle=i%2?'rgba(74,72,65,.08)':'rgba(255,255,250,.12)';tileCtx.fillRect(px,py,1,1)
 }
 const floorMap=new T.CanvasTexture(tileCanvas);floorMap.colorSpace=T.SRGBColorSpace
 floorMap.wrapS=floorMap.wrapT=T.RepeatWrapping;floorMap.anisotropy=4;floor.map=floorMap;floor.color.set(0xffffff);readingFloor.map=floorMap
 // Project the floor grid in metres so small landings and large halls have the same tile scale.
 for(const material of [floor,readingFloor]){
  material.bumpMap=floorMap;material.bumpScale=.006
  material.customProgramCacheKey=()=> 'interior-floor-world-uv'
  material.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
   #ifdef USE_MAP
    vMapUv=(modelMatrix*vec4(position,1.0)).xz/3.2;
    vBumpMapUv=vMapUv;
   #endif`)}
 }
 // Low-contrast grain remains illustrative; furniture dimensions and finishes are not surveyed.
 const furnitureCanvas=document.createElement('canvas');furnitureCanvas.width=256;furnitureCanvas.height=256
 const fa=furnitureCanvas.getContext('2d');fa.fillStyle='#d5bb98';fa.fillRect(0,0,256,256)
 for(let i=0;i<350;i++){
  const yy=grainRandom()*256,xx=grainRandom()*256
  fa.strokeStyle=i%3?'rgba(95,64,37,.055)':'rgba(255,245,221,.13)';fa.lineWidth=.5+grainRandom()
  fa.beginPath();fa.moveTo(xx,yy);fa.bezierCurveTo(xx+24,yy-1+grainRandom()*2,xx+55,yy-1+grainRandom()*2,xx+100,yy);fa.stroke()
 }
 const furnitureMap=new T.CanvasTexture(furnitureCanvas);furnitureMap.colorSpace=T.SRGBColorSpace;furnitureMap.anisotropy=4
 wood.map=furnitureMap;wood.bumpMap=furnitureMap;wood.bumpScale=.003
 // Chalkboard smudges echo the school activity photo without reproducing its writing.
 const boardCanvas=document.createElement('canvas');boardCanvas.width=512;boardCanvas.height=256
 const ba2=boardCanvas.getContext('2d');ba2.fillStyle='#344f49';ba2.fillRect(0,0,512,256)
 for(let i=0;i<70;i++){
  const px=grainRandom()*512,py=grainRandom()*256
  ba2.strokeStyle='rgba(222,228,210,.025)';ba2.lineWidth=4+grainRandom()*12
  ba2.beginPath();ba2.moveTo(px,py);ba2.bezierCurveTo(px+22,py-8,px+50,py+8,px+85,py-2);ba2.stroke()
 }
 const boardMap=new T.CanvasTexture(boardCanvas);boardMap.colorSpace=T.SRGBColorSpace;boardMap.anisotropy=4
 board.map=boardMap;board.color.set(0xffffff)
 // Fine brushed-metal streaks are shared by the schematic worktops, ducts and rails.
 const metalCanvas=document.createElement('canvas');metalCanvas.width=metalCanvas.height=256
 const ma=metalCanvas.getContext('2d');ma.fillStyle='#f3f3f1';ma.fillRect(0,0,256,256)
 for(let i=0;i<2200;i++){
  const yy=Math.floor(grainRandom()*256),xx=grainRandom()*256
  ma.fillStyle=i%2?'rgba(71,76,75,.045)':'rgba(255,255,255,.16)';ma.fillRect(xx,yy,12+grainRandom()*85,1)
 }
 const metalMap=new T.CanvasTexture(metalCanvas);metalMap.colorSpace=T.SRGBColorSpace;metalMap.anisotropy=4
 steel.map=metalMap;steel.bumpMap=metalMap;steel.bumpScale=.002
 // Soft, procedural daylight and foliage keep unverified views illustrative.
 const view=document.createElement('canvas');view.width=512;view.height=256
 const va=view.getContext('2d'),gradient=va.createLinearGradient(0,0,0,256)
 gradient.addColorStop(0,'#9ac5d3');gradient.addColorStop(.7,'#dbe6dc');gradient.addColorStop(1,'#9eb99a')
 va.fillStyle=gradient;va.fillRect(0,0,512,256)
 let leafSeed=41
 function leafRandom(){leafSeed=(leafSeed*16807)%2147483647;return leafSeed/2147483647}
 va.filter='blur(2px)'
 for(let tree=0;tree<8;tree++){
  const cx=tree*76-15+leafRandom()*30,cy=239-leafRandom()*22,radius=25+leafRandom()*16
  for(let leaf=0;leaf<48;leaf++){
   const angle=leafRandom()*Math.PI*2,spread=Math.sqrt(leafRandom())*radius
   va.fillStyle=['#779887','#8da997','#a3b9a5','#b2c3ad'][Math.floor(leafRandom()*4)]
   va.beginPath();va.ellipse(cx+Math.cos(angle)*spread,cy+Math.sin(angle)*spread*.65,5+leafRandom()*8,4+leafRandom()*6,0,0,Math.PI*2);va.fill()
  }
 }
 va.filter='none'
 const viewMap=new T.CanvasTexture(view);viewMap.colorSpace=T.SRGBColorSpace;sky.map=viewMap;sky.color.set(0xffffff);sky.roughness=.45
 const plaster=document.createElement('canvas');plaster.width=plaster.height=128
 const pa=plaster.getContext('2d');pa.fillStyle='#efede5';pa.fillRect(0,0,128,128)
 for(let i=0;i<900;i++){const x=(i*47)%128,y=(i*71+Math.floor(i/128)*17)%128;pa.fillStyle=i%3?'rgba(115,112,100,.035)':'rgba(255,255,255,.12)';pa.fillRect(x,y,1,1)}
 const wallMap=new T.CanvasTexture(plaster);wallMap.colorSpace=T.SRGBColorSpace;wallMap.wrapS=wallMap.wrapT=T.RepeatWrapping;wallMap.repeat.set(2,2);wall.map=wallMap
 const bookCanvas=document.createElement('canvas');bookCanvas.width=128;bookCanvas.height=256
 const ba=bookCanvas.getContext('2d');ba.fillStyle='#f0eee7';ba.fillRect(0,0,128,256)
 ba.fillStyle='rgba(30,30,25,.14)';ba.fillRect(0,0,7,256);ba.fillRect(119,0,9,256)
 for(const y of [35,43,187,195]){ba.fillStyle='rgba(255,255,245,.48)';ba.fillRect(15,y,98,3)}
 for(let j=0;j<5;j++){ba.fillStyle='rgba(245,240,220,.35)';ba.fillRect(25,70+j*8,78-(j%2)*20,2)}
 const bookMap=new T.CanvasTexture(bookCanvas);bookMap.colorSpace=T.SRGBColorSpace
 for(const material of bookColors)material.map=bookMap
 const terrazzo=document.createElement('canvas');terrazzo.width=terrazzo.height=512
 const ta=terrazzo.getContext('2d');ta.fillStyle='#d0cfc7';ta.fillRect(0,0,512,512)
 // The venue photo shows fine-grained floor tiles and faint joints.
 for(let row=0;row<8;row++)for(let col=0;col<8;col++){
  const shade=205+(row*3+col*5)%5;ta.fillStyle=`rgb(${shade},${shade},${shade-7})`
  ta.fillRect(col*64+1,row*64+1,63,63)
 }
 ta.fillStyle='rgba(88,88,81,.18)'
 for(let line=0;line<8;line++){ta.fillRect(line*64,0,1,512);ta.fillRect(0,line*64,512,1)}
 let terrazzoSeed=103
 function terrazzoRandom(){terrazzoSeed=(terrazzoSeed*16807)%2147483647;return terrazzoSeed/2147483647}
 for(let i=0;i<16000;i++){
  const x=Math.floor(terrazzoRandom()*512),y=Math.floor(terrazzoRandom()*512)
  ta.fillStyle=i%2?'rgba(75,78,72,.1)':'rgba(255,255,245,.2)';ta.fillRect(x,y,1,1)
 }
 const hallMap=new T.CanvasTexture(terrazzo);hallMap.colorSpace=T.SRGBColorSpace;hallMap.wrapS=hallMap.wrapT=T.RepeatWrapping;hallMap.anisotropy=4
 hallFloor.map=hallMap;hallFloor.bumpMap=hallMap;hallFloor.bumpScale=.004;hallFloor.color.set(0xffffff)
 hallFloor.customProgramCacheKey=()=> 'hall-floor-world-uv'
 hallFloor.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
  #ifdef USE_MAP
   vMapUv=(modelMatrix*vec4(position,1.0)).xz/4.0;
   vBumpMapUv=vMapUv;
  #endif`)}
 const planks=document.createElement('canvas');planks.width=planks.height=512
 const wa=planks.getContext('2d');wa.fillStyle='#cca97c';wa.fillRect(0,0,512,512)
 for(let row=0;row<16;row++){
  const y=row*32;wa.fillStyle=row%2?'#d5b58b':'#cda87b';wa.fillRect(0,y,512,31)
  wa.fillStyle='rgba(80,52,30,.16)';wa.fillRect(0,y,512,1)
  for(let j=0;j<3;j++)wa.fillRect(((j*190+row*83)%512),y,1,31)
  for(let j=0;j<10;j++){const yy=y+3+(j*7)%25;wa.fillStyle='rgba(92,62,39,.055)';wa.fillRect((j*91+row*43)%512,yy,75,1)}
 }
 const woodMap=new T.CanvasTexture(planks);woodMap.colorSpace=T.SRGBColorSpace;woodMap.wrapS=woodMap.wrapT=T.RepeatWrapping;woodMap.repeat.set(8,4);hallWood.map=woodMap;hallWood.color.set(0xffffff)
 const wallTiles=document.createElement('canvas');wallTiles.width=wallTiles.height=256
 const ka=wallTiles.getContext('2d');ka.fillStyle='#bcbdb6';ka.fillRect(0,0,256,256)
 for(let row=0;row<8;row++)for(let col=0;col<8;col++){
  const v=233+(row*3+col*5)%10;ka.fillStyle=`rgb(${v},${v},${v-4})`;ka.fillRect(col*32+1,row*32+1,31,31)
 }
 const kitchenMap=new T.CanvasTexture(wallTiles);kitchenMap.colorSpace=T.SRGBColorSpace;kitchenMap.wrapS=kitchenMap.wrapT=T.RepeatWrapping
 const kitchenWall=new T.MeshStandardMaterial({map:kitchenMap,bumpMap:kitchenMap,bumpScale:.003,roughness:.85})
 kitchenWall.customProgramCacheKey=()=> 'kitchen-wall-world-uv'
 kitchenWall.onBeforeCompile=shader=>{shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
  #ifdef USE_MAP
   vec3 kitchenPosition=(modelMatrix*vec4(position,1.0)).xyz;
   vec3 kitchenNormal=normalize(mat3(modelMatrix)*normal);
   vec2 kitchenUV=abs(kitchenNormal.y)>.5?kitchenPosition.xz:(abs(kitchenNormal.x)>.5?kitchenPosition.zy:kitchenPosition.xy);
   vMapUv=kitchenUV/2.4;
   vBumpMapUv=vMapUv;
  #endif`)}
 const geo=new T.BoxGeometry(),hoodGeo=new T.CylinderGeometry(.5,.7,1,4).rotateY(Math.PI/4),wheelGeo=new T.CylinderGeometry(.31,.31,.18,12).rotateZ(Math.PI/2)
 const profile=new T.Shape();profile.moveTo(-2,.38);profile.lineTo(-1.92,.78);profile.lineTo(-1.18,.91);profile.lineTo(-.68,1.34);profile.lineTo(.72,1.34);profile.lineTo(1.25,.91);profile.lineTo(1.92,.77);profile.lineTo(2,.38);profile.closePath()
 const carGeo=new T.ExtrudeGeometry(profile,{depth:1.7,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:1}).rotateY(Math.PI/2)
 const glazing=new T.Shape();glazing.moveTo(-.99,.92);glazing.lineTo(-.63,1.27);glazing.lineTo(.66,1.27);glazing.lineTo(1.02,.92);glazing.closePath()
 const carGlassGeo=new T.ExtrudeGeometry(glazing,{depth:.025,bevelEnabled:false}).rotateY(Math.PI/2)
 function box(x,y,z,w,h,d,m){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.receiveShadow=true;o.castShadow=(m===wood&&y<=1.1)||(m===dark&&y<=1.2&&h<1)||m===seat;group.add(o);return o}
 function barrier(cx,cz,w,d){barriers.push([cx,cz,w/2+.27,d/2+.27])}
 function create(index,level){
  if(group){scene.remove(group);group.traverse(object=>{if(object.isInstancedMesh)object.dispose()});group.clear();if(signTexture)signTexture.dispose();if(signMaterial)signMaterial.dispose();if(signGeometry)signGeometry.dispose();for(const item of stairAssets)item.dispose();stairAssets=[];if(probeTarget)probeTarget.dispose();probeTarget=probe=null;mirror.envMap=null;mirror.needsUpdate=true;mirrorSurfaces=[]}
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
  const specialHall=b.name==='四維樓'&&level===2,readingRoom=b.name==='教資館'&&(level===1||level===2),cookingRoom=b.name==='科實樓'&&level===1,activityBasement=b.name==='四維樓'&&level===-1
  const depth=b.kind==='tower'?8:T.MathUtils.clamp(Math.min(r-l,e-t)*scale,specialHall?20:9,specialHall?32:readingRoom?23:17)
  const count=Math.max(2,Math.round(length/7)),span=length/count
  const roomDepth=depth-3.2, mid=-3.2/2-roomDepth/2
  limits={length,depth}
  const shadowExtent=Math.max(length+20,depth+10)/2
  Object.assign(sun.shadow.camera,{left:-shadowExtent,right:shadowExtent,top:shadowExtent,bottom:-shadowExtent})
  sun.shadow.camera.updateProjectionMatrix()
  const levels=[...Array.from({length:b.basements||0},(_,i)=>-(b.basements-i)),...Array.from({length:b.floors},(_,i)=>i+1),...(b.historicalFloors||[])]
  const levelIndex=levels.indexOf(level);nextDown=levels[levelIndex-1];nextUp=levels[levelIndex+1]
  function ends(material){
   // The stair opening occupies only the corridor width at the east end.
   box(-length/2,1.8,-roomDepth/2,.16,3.6,depth,material);barrier(-length/2,-roomDepth/2,.16,depth)
   box(length/2,1.8,mid,.16,3.6,roomDepth,material);barrier(length/2,mid,.16,roomDepth)
  }
  function stairs(){
   const start=length/2+2,run=6.4,steps=20
   box(length/2+1,-.1,0,2,.2,3.2,floor)
   // Enclose both flights so the standalone schematic is an interior stairwell.
   const midX=length/2+4.25
   for(const side of [-1,1])box(midX,1.8,side*1.65,8.5,11,.15,wall)
   box(midX,7.25,0,8.5,.15,3.45,ceiling)
   box(length/2+8.5,1.8,0,.15,11,3.4,wall)
   for(let i=0;i<3;i++)box(length/2+1.4+i*2.5,7.14,0,1.15,.04,.34,lamp)
   for(const [dir,cz,target] of [[-1,-.8,nextDown],[1,.8,nextUp]]){
    const c=document.createElement('canvas');c.width=512;c.height=128;const a=c.getContext('2d')
    a.fillStyle='#315b55';a.fillRect(0,0,512,128);a.fillStyle='#fff8e5';a.font='bold 50px sans-serif';a.textAlign='center'
    const historical=target!==undefined&&(b.historical||(target<0?(b.historicalBasements||[]).includes(-target):(b.historicalFloors||[]).includes(target)))
    a.fillText(target===undefined?(dir>0?'頂層':'底層'):(dir>0?'上樓 → ':'下樓 → ')+(target<0?'B'+(-target):target+' 樓')+(historical?' 舊圖':''),256,83)
    const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace
    const material=new T.MeshBasicMaterial({map:texture}),geometry=new T.PlaneGeometry(1.3,.33)
    stairAssets.push(texture,material,geometry)
    const label=new T.Mesh(geometry,material);label.rotation.y=-Math.PI/2;label.position.set(start-.06,2.65,cz);group.add(label)
    if(target===undefined){box(start,.9,cz,.15,1.8,1.42,trim);continue}
    for(let j=0;j<steps;j++){
     const x=start+(j+.5)*run/steps,y=dir*3.7*(j+1)/steps
     box(x,y-.05,cz,run/steps+.005,.1,1.42,floor)
     box(x-run/steps/2,y-dir*3.7/(steps*2),cz,.035,3.7/steps,1.42,trim)
     box(x+run/steps/2-.035,y+.006,cz,.035,.015,1.38,trim)
     if(j%5===0)for(const side of [-1,1])box(x,y+.48,cz+side*.69,.045,.95,.045,dark)
    }
    for(const side of [-1,1]){
     const rail=box(start+run/2,dir*3.7/2+.94,cz+side*.69,Math.hypot(run,3.7),.06,.06,dark)
     rail.rotation.z=dir*Math.atan2(3.7,run)
    }
   }
  }
  stairs()
  if(b.kind==='tower'){
   box(0,-.1,-roomDepth/2,length,.2,depth,floor)
   box(0,3.65,-roomDepth/2,length,.2,depth,ceiling)
   ends(wall)
   for(const side of [1.6,-1.6-roomDepth]){box(0,1.8,side,length,3.6,.16,wall);barrier(0,side,length,.16)}
   box(0,1.45,-1.5-roomDepth,2.1,2.5,.09,trim)
   box(0,1.45,-1.43-roomDepth,.05,2.4,.04,dark)
   sign(0,1.49)
   x=-length/2+1.2;z=0;yaw=-Math.PI/2;pitch=0;return
  }
  if(activityBasement){
   // Sports Ministry venue information lists dance and table tennis on B1.
   box(0,-.1,-roomDepth/2,length,.2,depth,hallFloor)
   box(0,3.65,-roomDepth/2,length,.2,depth,ceiling);ends(wall)
   for(const side of [1.6,-1.6-roomDepth]){box(0,1.8,side,length,3.6,.16,wall);barrier(0,side,length,.16)}
   box(0,1.8,mid,.16,3.6,roomDepth,wall);barrier(0,mid,.16,roomDepth)
   // Black dance flooring, timber walls, mirrors and practice rails follow the venue photo.
   const danceX=-length/4,danceW=length/2-.25,back=-1.6-roomDepth+.1
   box(danceX,.015,mid,danceW,.03,roomDepth,danceFloor)
   const doorX=-length/2+3,doorWidth=3.2
   for(const [left,right] of [[-length/2,doorX-doorWidth/2],[doorX+doorWidth/2,0]])if(right>left){
    box((left+right)/2,1.45,-1.6,right-left,2.9,.14,wood);barrier((left+right)/2,-1.6,right-left,.14)
    for(let xx=left+1;xx<right;xx+=1)box(xx,1.45,-1.51,.025,2.85,.035,dark)
   }
   box(doorX,3.25,-1.6,doorWidth,.7,.14,wall)
   function roomLabel(text,px){
    const c=document.createElement('canvas');c.width=512;c.height=128;const a=c.getContext('2d')
    a.fillStyle='#315b55';a.fillRect(0,0,512,128);a.fillStyle='#f5f2db';a.font='bold 56px sans-serif';a.textAlign='center';a.fillText(text,256,86)
    const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace
    const material=new T.MeshBasicMaterial({map:texture}),geometry=new T.PlaneGeometry(1.65,.4);stairAssets.push(texture,material,geometry)
    const label=new T.Mesh(geometry,material);label.position.set(px,2.92,-1.48);group.add(label)
   }
   roomLabel('舞蹈教室',doorX);roomLabel('桌球場',length/4)
   box(length/4,3.3,-1.48,.05,.45,.05,dark)
   box(danceX,.45,back,danceW,.9,.08,wood)
   mirrorSurfaces.push(box(danceX,2.02,back+.06,danceW,2.15,.05,mirror))
   probeTarget=new T.WebGLCubeRenderTarget(128,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
   mirror.envMap=probeTarget.texture;mirror.color.set(0xffffff);mirror.metalness=.9;mirror.roughness=.08;mirror.envMapIntensity=1.15;mirror.needsUpdate=true
   probe=new T.CubeCamera(.1,90,probeTarget);probe.position.set(danceX,1.7,mid)
   for(let xx=-length/2+1;xx<0;xx+=2.5)box(xx,2.02,back+.1,.055,2.16,.04,dark)
   for(const y of [1.05,1.28])box(danceX,y,back+.4,danceW,.045,.05,steel)
   for(let xx=-length/2+1;xx<0;xx+=3)box(xx,.63,back+.4,.05,1.24,.05,steel)
   for(let j=1;j<6;j++)box(danceX,.035,-1.6-roomDepth*j/6,danceW,.008,.025,ceilingGrid)
   // Blue tables, nets and legs indicate a separate table-tennis area.
   for(let xx=4;xx<length/2-2;xx+=5){
    const zz=mid
    box(xx,.76,zz,1.53,.08,2.74,tableBlue);box(xx,.82,zz,1.5,.025,.025,wall)
    for(const side of [-1,1]){box(xx+side*.75,.805,zz,.02,.01,2.74,wall);box(xx,.805,zz+side*1.35,1.53,.01,.02,wall)}
    box(xx,.9,zz,1.5,.16,.025,dark);box(xx,.98,zz,1.5,.025,.035,wall)
    for(const sx of [-1,1])for(const sz of [-1,1])box(xx+sx*.58,.36,zz+sz*1.05,.06,.72,.06,dark)
    box(xx,.009,zz,1.65,.008,2.85,contact);barrier(xx,zz,1.53,2.74)
   }
   for(let xx=-length/2+3;xx<length/2;xx+=5)for(const zz of [-2.4,mid,-roomDepth])box(xx,3.53,zz,1,.04,.32,lamp)
   for(let xx=-length/2+2;xx<length/2;xx+=2.4)box(xx,3.535,-roomDepth/2,.025,.01,depth,ceilingGrid)
   for(let zz=-1.6-roomDepth+2;zz<1.6;zz+=2.4)box(0,3.535,zz,length,.01,.025,ceilingGrid)
   for(let xx=-length/2+5;xx<length/2;xx+=14)sign(xx,1.49)
   x=-length/2+1.2;z=0;yaw=-Math.PI/2;pitch=0;return
  }
  if(specialHall){
   // The archived school map names a second-floor auditorium. Geometry is schematic.
   box(0,-.1,-roomDepth/2,length,.2,depth,hallFloor)
   box(0,5.6,-roomDepth/2,length,.2,depth,ceiling)
   ends(wall)
   for(const edge of [-1,1])box(edge*length/2,4.6,-roomDepth/2,.16,2,depth,wall)
   for(const side of [1.6,-1.6-roomDepth]){box(0,2.8,side,length,5.6,.16,wall);barrier(0,side,length,.16)}
   // Court lines remain visible under an illustrative assembly arrangement.
   const courtX=2.5,courtZ=mid,courtLength=Math.min(28,length-12),courtWidth=Math.min(15,roomDepth-3)
   for(const side of [-1,1]){
    box(courtX,.012,courtZ+side*courtWidth/2,courtLength,.012,.055,wall)
    box(courtX+side*courtLength/2,.012,courtZ,.055,.012,courtWidth,wall)
    const boardX=courtX+side*(courtLength/2-.5)
    box(boardX,3.48,courtZ,.08,1.05,1.8,wall)
    const postX=boardX+side*.85
    box(postX,1.7,courtZ,.12,3.4,.12,dark);box((postX+boardX)/2,3.3,courtZ,.85,.1,.1,dark);barrier(postX,courtZ,.12,.12)
    const hoop=new T.Mesh(new T.TorusGeometry(.227,.02,8,24).rotateX(Math.PI/2),sportRail)
    hoop.position.set(boardX-side*.45,3.05,courtZ);group.add(hoop);stairAssets.push(hoop.geometry)
   }
   const centreCircle=new T.Mesh(new T.TorusGeometry(1.8,.025,6,48).rotateX(Math.PI/2),wall)
   centreCircle.position.set(courtX,.022,courtZ);group.add(centreCircle);stairAssets.push(centreCircle.geometry)
   box(courtX,.012,courtZ,.055,.012,courtWidth,wall)
   for(let xx=-length/2+3;xx<length/2-2;xx+=5){
    box(xx,4.75,-1.6-roomDepth+.1,3.6,1,.05,sky)
    for(const dx of [-1.75,0,1.75])box(xx+dx,4.75,-1.6-roomDepth+.16,.05,1.04,.06,trim)
   }
   // Warm stage flooring, curtains, and a simple screen.
   box(-length/2+4,.04,mid,7,.08,Math.min(10,roomDepth-1),hallWood)
   box(-length/2+.12,2.7,mid,.12,5.4,Math.min(10,roomDepth),curtain)
   box(-length/2+.22,3.1,mid,.07,2.2,4.6,wall)
   const rows=Math.min(9,Math.floor((roomDepth-4)/2))
   const chairFrames=[]
   for(let row=0;row<rows;row++){
    const zz=-3.2-row*2,lo=-length/2+9,hi=length/2-2
    for(let xx=lo;xx<hi;xx+=1.1){
     box(xx,.42,zz,.78,.12,.64,seat);box(xx,.77,zz-.29,.78,.64,.1,seat)
     // Folding chair tubes share one instanced mesh across the hall.
     for(const side of [-1,1]){
      for(const angle of [-.62,.62])chairFrames.push(new T.Matrix4().compose(
       new T.Vector3(xx+side*.32,.27,zz),new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),angle),new T.Vector3(.035,.65,.035)))
      chairFrames.push(new T.Matrix4().makeScale(.035,.51,.035).setPosition(xx+side*.32,.7,zz-.29))
     }
    }
    barrier((lo+hi)/2,zz,hi-lo,.75)
   }
   const chairFrameMesh=new T.InstancedMesh(geo,trim,chairFrames.length)
   chairFrames.forEach((matrix,index)=>chairFrameMesh.setMatrixAt(index,matrix));chairFrameMesh.instanceMatrix.needsUpdate=true;chairFrameMesh.receiveShadow=true;group.add(chairFrameMesh)
   // Balcony rail and warm linear luminaires suggest the scale in public photos.
   box(1,3.55,-1.6-roomDepth+.65,length-2,.16,1.3,hallWood)
   box(1,4.45,-1.6-roomDepth+1.25,length-2,.06,.06,sportRail)
   for(let xx=-length/2+1;xx<length/2;xx+=2.4)box(xx,4,-1.6-roomDepth+1.25,.06,.9,.06,sportRail)
   for(let xx=-length/2+4;xx<length/2;xx+=5)for(const zz of [-3.5,-roomDepth/2-1.6,-roomDepth])box(xx,5.48,zz,1,.045,.35,lamp)
   for(let xx=-length/2+2;xx<length/2;xx+=2.4)box(xx,5.49,-roomDepth/2,.025,.01,depth,ceilingGrid)
   for(let zz=-1.6-roomDepth+2;zz<1.6;zz+=2.4)box(0,5.49,zz,length,.01,.025,ceilingGrid)
   for(let xx=-length/2+5;xx<length/2;xx+=14)sign(xx,1.49)
   x=-length/2+1.2;z=0;yaw=-Math.PI/2;pitch=0;return
  }
  if(readingRoom){
   // The archived plan labels library and reading areas; their layout is illustrative.
   box(0,-.1,-roomDepth/2,length,.2,depth,readingFloor)
   box(0,3.65,-roomDepth/2,length,.2,depth,ceiling)
   ends(wall)
   for(const side of [1.6,-1.6-roomDepth]){box(0,1.8,side,length,3.6,.16,wall);barrier(0,side,length,.16)}
   for(let xx=-length/2+3;xx<length/2;xx+=5)for(const zz of [-2.4,-roomDepth/2-1.6,-roomDepth])box(xx,3.53,zz,1.2,.04,.36,lamp)
   for(let xx=-length/2+2;xx<length/2;xx+=2.4)box(xx,3.535,-roomDepth/2,.025,.01,depth,ceilingGrid)
   for(let zz=-1.6-roomDepth+2;zz<1.6;zz+=2.4)box(0,3.535,zz,length,.01,.025,ceilingGrid)
   // Stationary fans and ceiling panels reference the public library activity photo.
   for(let xx=-length/2+5;xx<length/2-2;xx+=8)for(const zz of [-5,-roomDepth+2]){
    box(xx,3.39,zz,.12,.28,.12,dark)
    for(let blade=0;blade<4;blade++){
     const angle=blade*Math.PI/2,fan=box(xx+Math.cos(angle)*.44,3.23,zz+Math.sin(angle)*.44,.78,.025,.11,dark)
     fan.rotation.y=-angle
    }
   }
   // A simple service counter distinguishes the historical first-floor library area.
   if(level===1){
    box(0,.53,-2.75,3.6,1.06,.8,wood);box(0,1.1,-2.75,3.75,.08,.9,steel);barrier(0,-2.75,3.6,.8)
    const c=document.createElement('canvas');c.width=512;c.height=128;const a=c.getContext('2d')
    a.fillStyle='#315b55';a.fillRect(0,0,512,128);a.fillStyle='#f5f2db';a.font='bold 52px sans-serif';a.textAlign='center';a.fillText('圖書館・示意',256,84)
    const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace
    const material=new T.MeshBasicMaterial({map:texture}),geometry=new T.PlaneGeometry(1.6,.4);stairAssets.push(texture,material,geometry)
    const plaque=new T.Mesh(geometry,material);plaque.position.set(0,.62,-2.32);group.add(plaque)
   }
   // Shelving and book colours follow a school activity image, not a surveyed plan.
   const volumes=bookColors.map(()=>[])
   for(let col=0;col<3;col++)for(let row=0;row<2;row++){
    const xx=-length/2+4+col*(length-8)/2,zz=-5.2-row*5
    box(xx,.009,zz,2.45,.008,.8,contact)
    box(xx,1.1,zz-.24,2.25,2.2,.05,wood)
    for(const side of [-1,1])box(xx+side*1.15,1.1,zz,.07,2.2,.5,wood)
    for(let shelf=0;shelf<5;shelf++){
     box(xx,.08+shelf*.51,zz,2.35,.07,.5,wood)
     if(shelf===4)continue
     for(let book=0;book<17;book++)volumes[(book+shelf+col*2+row)%bookColors.length].push(new T.Matrix4().makeScale(.09,.3,.3).setPosition(xx-1.02+book*.125,.28+shelf*.51,zz))
    }
    barrier(xx,zz,2.35,.5)
   }
   for(let i=0;i<volumes.length;i++){
    const shelfBooks=new T.InstancedMesh(geo,bookColors[i],volumes[i].length)
    volumes[i].forEach((matrix,index)=>shelfBooks.setMatrixAt(index,matrix));shelfBooks.instanceMatrix.needsUpdate=true;group.add(shelfBooks)
   }
   for(let col=0;col<3;col++){
    const xx=-length/2+4+col*(length-8)/2,zz=-roomDepth+1.1
    box(xx,.74,zz,2.1,.1,1,wood);box(xx,.009,zz,2.15,.008,1.05,contact)
    for(const sx of [-1,1])for(const sz of [-1,1])box(xx+sx*.85,.35,zz+sz*.35,.06,.7,.06,dark)
    barrier(xx,zz,2.1,1)
   }
   for(let xx=-length/2+5;xx<length/2;xx+=14)sign(xx,1.49)
   x=-length/2+1.2;z=0;yaw=-Math.PI/2;pitch=0;return
  }
  if(cookingRoom){
   // Archived plan labels cooking classrooms; this is an illustrative shared space.
   box(0,-.1,-roomDepth/2,length,.2,depth,floor)
   box(0,3.65,-roomDepth/2,length,.2,depth,ceiling)
   ends(kitchenWall)
   for(const side of [1.6,-1.6-roomDepth]){box(0,1.8,side,length,3.6,.16,kitchenWall);barrier(0,side,length,.16)}
   for(let xx=-length/2+3;xx<length/2;xx+=5)for(const zz of [-2.2,-6.2,-10.5])box(xx,3.53,zz,1.15,.04,.35,lamp)
   // Diffuse fill approximates the many ceiling lights visible in the reference photo.
   group.add(new T.AmbientLight(0xfff6e7,.45))
   // Stainless worktops, ducts and stationary fans echo a public school activity image.
   for(const zz of [-5,-10])box(0,3.35,zz,length-2,.35,.75,steel)
   for(let xx=-length/2+4;xx<length/2-2;xx+=7)for(const zz of [-2.8,-7.5]){
    box(xx,3.34,zz,.16,.25,.16,dark)
    for(let blade=0;blade<4;blade++){
     const angle=blade*Math.PI/2,fan=box(xx+Math.cos(angle)*.48,3.22,zz+Math.sin(angle)*.48,.85,.025,.12,dark)
     fan.rotation.y=-angle
    }
   }
   for(let xx=-length/2+6;xx<length/2-2;xx+=6)for(const zz of [-5,-10]){
    box(xx,.43,zz,3.8,.86,1.35,steel);box(xx,.89,zz,3.9,.07,1.45,steel)
    for(const dx of [-1.38,-.46,.46,1.38])box(xx+dx,.43,zz+.68,.025,.74,.02,cooktop)
    box(xx,.91,zz+.58,3.7,.015,.025,wall)
    box(xx-.95,.94,zz,1.3,.025,.82,cooktop)
    for(const dx of [-1.25,-.7]){box(xx+dx,.96,zz,.38,.035,.38,dark);box(xx+dx,.98,zz,.24,.02,.24,steel)}
    box(xx+1,.94,zz,1,.025,.72,cooktop);box(xx+1,.965,zz,.8,.025,.53,steel)
    box(xx+1.3,1.13,zz-.48,.05,.35,.05,steel);box(xx+1.12,1.3,zz-.48,.4,.05,.05,steel)
    const hood=new T.Mesh(hoodGeo,steel);hood.position.set(xx,2.75,zz);hood.scale.set(3.9,.45,1.55);hood.receiveShadow=true;group.add(hood)
    box(xx,3.3,zz,1.15,.75,.75,steel)
    box(xx,.009,zz,4,.008,1.55,contact);barrier(xx,zz,3.9,1.45)
   }
   for(let xx=-length/2+5;xx<length/2;xx+=14)sign(xx,1.49)
   x=-length/2+1.2;z=0;yaw=-Math.PI/2;pitch=0;return
  }
  if(index===choices.length-1||(level<0&&(b.name==='信義樓'||b.name.startsWith('忠孝樓')))){
   // Small signs identify the selected level without implying an actual plan.
   for(let px=-length/2+5;px<length/2;px+=14)sign(px,1.48)
   const underground=level<0
   box(0,-.1,-roomDepth/2,length,.2,depth,underground?garageFloor:floor)
   box(0,3.65,-roomDepth/2,length,.2,depth,ceiling)
   ends(trim)
   for(const side of [1.6,-1.6-roomDepth]){
    box(0,underground?1.8:.6,side,length,underground?3.6:1.2,.14,underground?wall:trim);barrier(0,side,length,.14)
    for(let j=0;j<=count;j++){const xx=-length/2+j*span;box(xx,1.8,side,.25,3.6,.25,dark);if(underground)box(xx,.45,side,.28,.12,.28,safety)}
   }
   if(underground){for(let xx=-length/2+3;xx<length/2;xx+=5)box(xx,3.52,0,1,.04,.3,lamp);box(0,3.4,mid,length-1,.2,.4,steel)}
   const spaces=underground?Math.max(2,Math.floor(length/(level===-2?2.7:1.1))):count*2
   for(let j=0;j<spaces;j++){
    const xx=-length/2+(j+.5)*length/spaces
    box(xx,.015,mid,.05,.025,roomDepth-.7,wall)
   }
   if(underground){
    function wheel(wx,wz,scale=1){const o=new T.Mesh(wheelGeo,rubber);o.position.set(wx,.31*scale,wz);o.scale.setScalar(scale);o.castShadow=true;group.add(o)}
    function car(cx,cz,color){
     const shell=new T.Mesh(carGeo,vehicleColors[color%vehicleColors.length]);shell.position.set(cx-.85,0,cz);shell.receiveShadow=true;group.add(shell)
     for(const dx of [-.88,.855]){const window=new T.Mesh(carGlassGeo,vehicleGlass);window.position.set(cx+dx,0,cz);group.add(window)}
     box(cx,.71,cz+1.94,1.4,.12,.08,lampGlass)
     box(cx,.71,cz-1.94,1.4,.1,.08,curtain)
     box(cx,.009,cz,1.9,.008,4.2,contact)
     for(const dx of [-.84,.84])for(const dz of [-1.28,1.28])wheel(cx+dx,cz+dz)
     barrier(cx,cz,1.85,4.15)
    }
    function scooter(cx,cz,color){
     for(const dz of [-.65,.65])wheel(cx,cz+dz,.72)
     box(cx,.58,cz,.48,.38,1.22,vehicleColors[color%vehicleColors.length])
     box(cx,.88,cz+.06,.4,.12,.58,dark)
     box(cx,.94,cz-.58,.08,.8,.08,steel);box(cx,1.31,cz-.58,.63,.06,.06,dark)
     box(cx,.01,cz,.65,.008,1.65,contact);barrier(cx,cz,.6,1.65)
    }
    const n=Math.min(5,Math.max(1,Math.floor((length-8)/10)))
    for(let i=0;i<n;i++){
     const xx=-length/2+(i+1)*length/(n+1)
     if(level===-2)car(xx,mid,i)
     else scooter(xx,mid,i)
    }
   }
   x=-length/2+1.2;z=0;yaw=-Math.PI/2;pitch=0;return
  }
  box(0,-.1,-roomDepth/2,length,.2,depth,floor)
  box(0,3.65,-roomDepth/2,length,.2,depth,ceiling)
  box(0,.04,0,length,.035,3.2,trim)
  for(let px=-length/2+2;px<length/2;px+=2){box(px,.06,0,.025,.012,3.1,joints)}
  for(let px=-length/2+5;px<length/2;px+=14)sign(px,1.49)
  for(let px=-length/2+3;px<length/2;px+=5)box(px,3.53,0,1,.035,.38,lamp)
  // Outer walls and interior room partitions, with doors left open.
  box(0,1.8,1.6,length,3.6,.16,wall);barrier(0,1.6,length,.16)
  ends(wall)
  for(let j=0;j<count;j++){
   const cx=-length/2+span*(j+.5),doorWidth=Math.min(1.6,span*.28),doorX=cx-span*.28
   // Hall wall consists of two pieces around each open doorway.
   const left=cx-span/2,right=cx+span/2
   for(const [a,bx] of [[left,doorX-doorWidth/2],[doorX+doorWidth/2,right]]){
    if(bx>a){box((a+bx)/2,1.8,-1.6,bx-a,3.6,.14,wall);box((a+bx)/2,.11,-1.68,bx-a,.22,.05,trim);barrier((a+bx)/2,-1.6,bx-a,.14)}
   }
   box(doorX,2.95,-1.6,doorWidth,1.3,.14,wall)
   if(level>0)box(doorX,2.75,-1.68,doorWidth-.15,.38,.04,sky)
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
   box(cx,3.53,mid,1.1,.045,.32,lamp)
   if(level>0){
    // School activity photo shows a dark green board with a pale frame.
    // These fixtures only indicate scale; the actual room functions are unknown.
    const bw=Math.min(2.7,span*.48)
    box(cx,1.93,-1.68,bw,1.2,.04,board)
    for(const yy of [1.31,2.55])box(cx,yy,-1.7,bw+.12,.06,.09,trim)
    for(const xx of [-1,1])box(cx+xx*bw/2,1.93,-1.7,.06,1.25,.09,trim)
    // A central panel seam and shallow chalk ledge follow the visible board detail.
    box(cx,1.93,-1.713,.025,1.18,.025,dark)
    box(cx,1.27,-1.76,bw+.12,.045,.16,trim)
    for(const dx of [-.24,.24])for(const dz of [-.25,.25]){
     const tx=cx+dx*span,tz=mid+dz*roomDepth
     box(tx,.73,tz,1.1,.09,.55,wood)
     box(tx,.008,tz,1.15,.008,.62,contact)
     for(const side of [-1,1])for(const end of [-1,1])box(tx+side*.42,.35,tz+end*.2,.045,.7,.045,dark)
     for(const end of [-1,1])box(tx,.15,tz+end*.2,.88,.035,.035,dark)
     const chairZ=tz-.68
     box(tx,.46,chairZ,.5,.06,.45,wood);box(tx,.74,chairZ-.21,.5,.5,.06,wood)
     for(const side of [-1,1])for(const end of [-1,1])box(tx+side*.2,.22,chairZ+end*.17,.035,.44,.035,dark)
     box(tx,.009,chairZ,.55,.008,.5,contact)
     barrier(tx,tz,1.1,.55);barrier(tx,chairZ,.5,.45)
    }
   }
  }
  // Horizontal bands and a sill bring the corridor closer to school photos.
  box(0,.12,1.48,length,.22,.09,trim)
  box(0,.95,1.48,length,.13,.09,accent)
  if(level>0)for(let j=0;j<count;j++)box(-length/2+span*(j+.5),2.8,1.47,Math.min(1.4,span*.4),.5,.06,sky)
  x=-length/2+1.2;z=0;yaw=-Math.PI/2;pitch=0
 }
 function free(a,b){
  const edge=limits.length/2,start=edge+2
  if(a>edge-.3){
   if(a>start+6.4+.3||Math.abs(b)>1.3)return false
   if(a>start-.25&&(Math.abs(b)<.3||(b>0?nextUp:nextDown)===undefined))return false
   return true
  }
  return a>-edge+.3&&b<1.3&&b>-(limits.depth-1.6)+.3&&!barriers.some(([cx,cz,hw,hd])=>Math.abs(a-cx)<hw&&Math.abs(b-cz)<hd)
 }
 function move(f,s,speed){
  const dx=speed*(s*Math.cos(yaw)-f*Math.sin(yaw)),dz=speed*(-f*Math.cos(yaw)-s*Math.sin(yaw))
  if(free(x+dx,z))x+=dx;if(free(x,z+dz))z+=dz
  if(x>limits.length/2+8.25)return z>0?nextUp:nextDown
 }
 function arrive(fromBelow){x=limits.length/2+1;z=fromBelow?-.8:.8;yaw=Math.PI/2;pitch=0}
 function height(){const progress=T.MathUtils.clamp((x-limits.length/2-2)/6.4,0,1);return Math.floor(progress*20)*3.7/20*(z>0?1:-1)}
 function turn(dx,dy){yaw-=dx*.005;pitch=T.MathUtils.clamp(pitch-dy*.005,-1.3,1.3)}
 function render(renderer,eyeHeight=1.5,jumpOffset=0){
  if(probe){for(const surface of mirrorSurfaces)surface.visible=false;probe.update(renderer,scene);for(const surface of mirrorSurfaces)surface.visible=true;probe=null}
  camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera.position.set(x,eyeHeight+height()+jumpOffset,z);camera.rotation.set(pitch,yaw,0,'YXZ');renderer.render(scene,camera)
 }
 return {choices,create,move,arrive,turn,render,get elevation(){return height()},get cameraHeight(){return camera.position.y},get state(){return [x,z,yaw,pitch].join(",")}}
}
