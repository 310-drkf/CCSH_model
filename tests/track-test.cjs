require("node:fs").mkdirSync("references",{recursive:true})
const {chromium}=require('playwright-core'),fs=require('fs'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
 const p=await browser.newPage({viewport:{width:1200,height:600}})
 const source=fs.readFileSync('src/main.js','utf8')
 const part=source.slice(source.indexOf("const track=document"),source.indexOf('const tex=new T.CanvasTexture(track)'))
 const result=await p.evaluate(code=>{
  // The track canvas is tested independently of the 3D basketball supports.
  class Vec {
   constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}
   clone(){return new Vec(this.x,this.y,this.z)}
   sub(v){this.x-=v.x;this.y-=v.y;this.z-=v.z;return this}
   lerp(v,t){this.x+=(v.x-this.x)*t;this.y+=(v.y-this.y)*t;this.z+=(v.z-this.z)*t;return this}
   normalize(){return this}
   length(){return Math.hypot(this.x,this.y,this.z)}
  }
  const T={TorusGeometry:class {rotateX(){return this}},BoxGeometry:class {},MeshStandardMaterial:class {},Vector3:Vec,Quaternion:class {setFromUnitVectors(){return this}}}
  const box=()=>{},block=()=>{},red=0,cube={},batches={get:()=>[[{compose(){}}]]},finish={mats:{set(){}}}
  return eval(code+`
  document.body.style.margin="0";track.style.width="1200px";track.style.height=1200*fieldD/fieldW+"px";document.body.append(track)
  const img=a.getImageData(0,0,2048,1024).data
  const errors=[]
  for(const s of [-1,1])for(let t=-90;t<=90;t+=1){
   const rad=t*Math.PI/180
   for(let lane=0;lane<=laneCount;lane++){
    const r=radius-outerMargin-lane*laneWidth
    const x=Math.floor(1024+s*(tangent+Math.cos(rad)*r)*px)
    const y=Math.floor(512+Math.sin(rad)*r*pz)
    if(img[(y*2048+x)*4+1]<155)errors.push([s,t,lane])
   }
  }
  const counts=[]
  for(const x of [sx0+15,1024,sx1-15]){
   let prev=false,count=0
   for(let y=Math.floor(1024-trackBand*pz);y<1024;y++){
    const painted=img[(y*2048+Math.floor(x))*4+1]>180
    if(painted&&!prev)count++
    prev=painted
   }
   counts.push(count)
  }
  ;({errors,radius,tangent,laneWidth,counts})
  `)
 },part)
 console.log(result.radius,result.tangent,result.laneWidth,result.errors.length,result.errors.slice(0,3))
 assert.equal(result.errors.length,0);assert.deepEqual(result.counts,[7,7,7]);console.log(result.counts)
 await p.locator('canvas').screenshot({path:'references/track-plan.png',omitBackground:true})
 }finally{await browser.close()}
})()
