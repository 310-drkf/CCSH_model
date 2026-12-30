// Exercise each building footprint and its basement with deterministic frames.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const source=fs.readFileSync('src/main.js','utf8')+'\nwindow.floorTest={sample:()=>tour.state.split(",").map(Number),turn:(dx,dy)=>tour.turn(dx,dy),choices:tour.choices};'
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:path.resolve('src')},bundle:true,write:false}).outputFiles[0].text
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:480,height:300}})
 await page.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
 await page.addInitScript(()=>{
  window.requestAnimationFrame=f=>window.tick=f
  for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[name]=()=>{}
 })
 await page.goto('file://'+process.cwd()+'/index.html')
 const results=await page.evaluate(()=>{
  document.querySelector('#enter-floor').click()
  const building=document.querySelector('#building-picker'),floor=document.querySelector('#floor-picker')
  let time=performance.now()+1000
  const key=(code,type)=>document.body.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true}))
  const run=[]
  for(const [i,b] of floorTest.choices.entries()){
   if(i===floorTest.choices.length-1||b.kind==='tower'||b.name==='四維樓')continue // These are not generic classroom scenes.
   for(const level of [1,...Array.from({length:b.basements||0},(_,n)=>-n-1)]){
    if((level<0&&(b.name==='信義樓'||b.name.startsWith('忠孝樓')))||(b.name==='科實樓'&&level===1)||(b.name==='教資館'&&level===1)||(b.name==='四維樓'&&level===-1))continue // Distinct historical-use scenes.
    building.value=String(i);building.dispatchEvent(new Event('change'))
    floor.value=String(level);floor.dispatchEvent(new Event('change'))
    tick(time+=76);key('KeyW','keydown');tick(time+=76)
    floorTest.turn(-Math.PI/(2*.005),0)
    for(let j=0;j<(level<0?48:16);j++)tick(time+=76)
    const inside=floorTest.sample()
    for(let j=0;j<8;j++)tick(time+=76)
    const stopped=floorTest.sample();key('KeyW','keyup');key('KeyS','keydown')
    for(let j=0;j<(level<0?48:20);j++)tick(time+=76)
    key('KeyS','keyup');run.push({name:b.name,level,inside,stopped,back:floorTest.sample()})
   }
  }
  return run
 })
 for(const r of results){
  const label=r.name+' '+r.level
  assert.ok(r.inside[1]<-2,label+' should enter the room')
  assert.equal(r.inside[1],r.stopped[1],label+' should stop at furniture or wall')
  assert.ok(r.back[1]>-.2,label+' should return to the corridor')
 }
 console.log('Room doorway, collisions and return passed for '+results.length+' building floors')
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1})
