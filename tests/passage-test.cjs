const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const source=fs.readFileSync('src/main.js','utf8')+`\nwindow.passageTest={place:offset=>{x=gate+offset;z=39;yaw=0;pitch=0;lookout=0;activityUpper=false;activityBelow=false;activityBalcony=false;previousFrame=undefined},pose:()=>({x,z,height:elevation(x,z),free:free(x,z)})};`
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:path.resolve('src')},bundle:true,write:false}).outputFiles[0].text
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:480,height:300}})
 await page.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
 await page.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[name]=()=>{}})
 await page.goto('file://'+process.cwd()+'/index.html')
 const routes=await page.evaluate(()=>{
  let time=performance.now()+1000
  const run=offset=>{passageTest.place(offset);tick(time+=76);document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW',bubbles:true}));const poses=[];for(let i=0;i<50;i++){tick(time+=76);poses.push(passageTest.pose())}document.body.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW',bubbles:true}));return poses}
  return {left:run(-.4),centre:run(.25),right:run(7),board:run(3.9)}
 })
 for(const name of ['left','centre','right']){
  assert.ok(routes[name].at(-1).z<23,name+' route crosses the passage to the track')
  assert.ok(routes[name].every(p=>p.free&&p.height===0),name+' route is level and unobstructed')
 }
 assert.ok(routes.board.at(-1).z>35,'the visible notice board remains a physical obstacle')
 console.log('Level passage routes and visible notice-board collision passed')
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1})
