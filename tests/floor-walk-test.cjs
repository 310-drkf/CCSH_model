// Exercise the generated doorway and furniture collisions with deterministic frames.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const source=fs.readFileSync('src/main.js','utf8')+'\nwindow.floorTest={sample:()=>tour.state.split(",").map(Number),turn:(dx,dy)=>tour.turn(dx,dy)};'
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:path.resolve('src')},bundle:true,write:false}).outputFiles[0].text
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:480,height:300}})
 await page.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
 await page.addInitScript(()=>{
  window.requestAnimationFrame=f=>window.tick=f
  for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[name]=()=>{}
 })
 await page.goto('file://'+process.cwd()+'/index.html')
 await page.evaluate(()=>document.querySelector('#enter-floor').click())
 await page.keyboard.down('w')
 const samples=await page.evaluate(()=>{
  let time=performance.now()+1000
  tick(time); tick(time+=76) // Reach the first doorway.
  floorTest.turn(-Math.PI/(2*.005),0)
  for(let i=0;i<16;i++)tick(time+=76)
  const inside=floorTest.sample()
  for(let i=0;i<8;i++)tick(time+=76)
  return [inside,floorTest.sample(),time]
 })
 await page.keyboard.up('w')
 assert.ok(samples[0][1]<-2,'can enter the room')
 assert.ok(samples[0][1]>-4,'desk stops forward movement')
 assert.equal(samples[0][1],samples[1][1],'cannot walk through the desk')
 await page.keyboard.down('s')
 const back=await page.evaluate(time=>{for(let i=0;i<10;i++)tick(time+=76);return floorTest.sample()},samples[2])
 await page.keyboard.up('s')
 assert.ok(back[1]>-.2,'can return to the corridor')
 console.log('Room doorway, furniture collision and return passed')
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1})
