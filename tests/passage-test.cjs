const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const source=fs.readFileSync('src/main.js','utf8')+`\nwindow.passageTest={place:(offset,depth=42,angle=0)=>{x=gate+offset;z=depth;yaw=angle;pitch=0;lookout=0;activityUpper=false;activityBelow=false;activityBalcony=false;previousFrame=undefined},pose:()=>({x,z,height:elevation(x,z),free:free(x,z)})};`
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:path.resolve('src')},bundle:true,write:false}).outputFiles[0].text
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:480,height:300}})
 await page.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
 await page.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[name]=()=>{}})
 await page.goto('file://'+process.cwd()+'/index.html')
 const routes=await page.evaluate(()=>{
  let time=performance.now()+1000
  const run=(offset,depth=42,angle=0)=>{passageTest.place(offset,depth,angle);tick(time+=76);document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW',bubbles:true}));const poses=[];for(let i=0;i<55;i++){tick(time+=76);poses.push(passageTest.pose())}document.body.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW',bubbles:true}));return poses}
  return {left:run(-.4),centre:run(.25),right:run(7),returnCentre:run(.25,24,Math.PI),returnRight:run(7,24,Math.PI),boardLeft:run(2.4,37.8,-Math.PI/2),boardRight:run(7,37.8,Math.PI/2)}
 })
 for(const name of ['left','centre','right']){
  assert.ok(routes[name].at(-1).z<23,name+' route crosses the passage to the track')
  assert.ok(routes[name].every(p=>p.free&&p.height===0),name+' route is level and unobstructed')
 }
 for(const name of ['returnCentre','returnRight']){
  assert.ok(routes[name].at(-1).z>41,name+' route returns through the passage')
  assert.ok(routes[name].every(p=>p.free&&p.height===0),name+' route remains level')
 }
 for(const [name,direction] of [['boardLeft',1],['boardRight',-1]]){
  const poses=routes[name],travel=(poses.at(-1).x-poses[0].x)*direction
  assert.ok(travel>.2&&travel<3,name+' reaches the visible display and stops')
  assert.equal(poses.at(-1).x,poses.at(-2).x,name+' does not cross the display')
 }
 console.log('Level passage routes and visible notice-board collision passed')
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1})
