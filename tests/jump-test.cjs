const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const source=fs.readFileSync('src/main.js','utf8')+`
window.jumpTest={
 place:(u,v,a=0)=>{inFloor=false;document.body.classList.remove('inside');activityUpper=false;activityBelow=false;activityBalcony=false;x=gate+u;z=v;yaw=a;pitch=0;lookout=0;resetJump();previousFrame=undefined},
 stair:()=>{inFloor=false;activityUpper=false;activityBelow=false;activityBalcony=false;x=activityX+11.8;z=activityZ-.8;yaw=Math.PI/2;lookout=0;resetJump();previousFrame=undefined},
 sample:()=>({x,z,height:inFloor?tour.cameraHeight:cam.position.y,ground:inFloor?tour.elevation:elevation(x,z),jump:jumpOffset,velocity:jumpVelocity,inside:inFloor})
};`
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:path.resolve('src')},bundle:true,write:false}).outputFiles[0].text
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
 async function pageFor(options){
  const page=await browser.newPage(options)
  await page.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
  await page.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[name]=()=>{}})
  await page.goto(pathToFileURL(path.resolve('index.html')).href)
  return page
 }
 const page=await pageFor({viewport:{width:1000,height:700}})
 const result=await page.evaluate(()=>{
  let t=performance.now()+1000
  const step=(count=1)=>{const samples=[];for(let i=0;i<count;i++){tick(t+=50);samples.push(jumpTest.sample())}return samples}
  const key=(code,type='keydown',repeat=false)=>document.body.dispatchEvent(new KeyboardEvent(type,{code,repeat,bubbles:true,cancelable:true}))
  jumpTest.place(0,39);step();const ground=jumpTest.sample()
  key('Space');const rise=step(3),beforeRepeat=jumpTest.sample();key('Space','keydown',true);key('Space');const afterRepeat=jumpTest.sample()
  const landing=step(24);key('Space','keyup');const stationary=step(6)
  jumpTest.place(3.6,37.8,-Math.PI/2);step();const wallStart=jumpTest.sample();key('Space');key('KeyW');const wall=step(8);key('KeyW','keyup');key('Space','keyup');step(20)
  jumpTest.stair();step();const stairStart=jumpTest.sample();key('Space');key('KeyW');const stair=step(14);key('KeyW','keyup');key('Space','keyup');step(20)
  document.querySelector('#enter-floor').click();step();const insideGround=jumpTest.sample();key('Space');const insideRise=step(4);const insideLand=step(24);key('Space','keyup')
  key('Space');step(2);document.querySelector('#exit-floor').click();step();const returned=jumpTest.sample()
  return {ground,rise,beforeRepeat,afterRepeat,landing,stationary,wallStart,wall,stairStart,stair,insideGround,insideRise,insideLand,returned}
 })
 assert.equal(result.ground.height,1.5,'outdoor eye height is lower')
 assert.ok(result.rise.at(-1).height>result.ground.height+.2,'space raises the outdoor camera')
 assert.equal(result.afterRepeat.velocity,result.beforeRepeat.velocity,'a second press cannot restart an airborne jump')
 assert.equal(result.landing.at(-1).height,1.5,'camera lands on the ground')
 assert.ok(result.stationary.every(p=>p.jump===0),'holding space does not trigger repeated jumps')
 assert.ok(result.wall.some(p=>p.jump>0)&&result.wall.every(p=>p.x===result.wallStart.x),'horizontal collision remains active in the air')
 assert.ok(result.stair.at(-1).x<result.stairStart.x-1&&result.stair.at(-1).ground>result.stairStart.ground,'jumping while moving preserves staircase progress')
 assert.equal(result.insideGround.inside,true)
 assert.equal(result.insideGround.height,1.5,'indoor eye height matches outdoors')
 assert.ok(result.insideRise.at(-1).height>result.insideGround.height+.2,'space also raises the indoor camera')
 assert.equal(result.insideLand.at(-1).height,1.5,'indoor jump lands')
 assert.equal(result.returned.jump,0,'leaving a floor clears an active jump')
 const mobile=await pageFor({viewport:{width:320,height:568},isMobile:true,hasTouch:true})
 await mobile.evaluate(()=>{window.testTime=performance.now()+1000;tick(testTime)})
 const button=mobile.locator('#jump'),bounds=await button.boundingBox()
 assert.ok(await button.isVisible()&&bounds.x>=0&&bounds.x+bounds.width<=320&&bounds.y+bounds.height<=568,'mobile jump control fits on screen')
 await mobile.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2);await mobile.mouse.down()
 const mobileRise=await mobile.evaluate(()=>{for(let i=0;i<4;i++)tick(testTime+=50);return jumpTest.sample()})
 await mobile.mouse.up()
 assert.ok(mobileRise.jump>.2,'mobile button starts a jump')
 await mobile.close();await page.close()
 console.log('Desktop and mobile jump, landing, collisions, stairs and indoor floors passed')
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1})
