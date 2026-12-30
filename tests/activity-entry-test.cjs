const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const source=fs.readFileSync('src/main.js','utf8')+`\nwindow.activityTest={place:side=>{activityUpper=false;activityBalcony=false;inFloor=false;document.body.classList.remove('inside');x=activityX+side*11.8;z=activityZ-.8;yaw=side>0?Math.PI/2:-Math.PI/2;pitch=0;lookout=0;previousFrame=undefined},approach:side=>{activityUpper=false;activityBalcony=false;inFloor=false;document.body.classList.remove('inside');x=activityX+side*11.8;z=activityZ+1.7;yaw=0;pitch=0;previousFrame=undefined},ground:()=>{activityUpper=false;activityBalcony=false;x=activityX;z=activityZ+6.1;yaw=0;pitch=0;lookout=0;previousFrame=undefined},turn:value=>yaw=value,pose:()=>({x:x-activityX,z:z-activitySouth,height:elevation(x,z),free:free(x,z),upper:activityUpper,balcony:activityBalcony,inside:inFloor}),arc:()=>[elevation(activityX,activityZ+5.2),elevation(activityX,activityZ+4.8),elevation(activityX,activityZ+3)]};`
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:path.resolve('src')},bundle:true,write:false}).outputFiles[0].text
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:480,height:300}}),errors=[]
 page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text())})
 await page.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
 await page.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[name]=()=>{}})
 await page.goto('file://'+process.cwd()+'/index.html')
 const result=await page.evaluate(()=>{
  let t=performance.now()+1000
  const key=(code,type)=>document.body.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true}))
  const run=(code,n)=>{key(code,'keydown');const samples=[];for(let i=0;i<n;i++){tick(t+=76);samples.push(activityTest.pose())}key(code,'keyup');return samples}
  const arc=activityTest.arc(),sides=[]
  for(const side of [-1,1]){
   activityTest.approach(side);tick(t+=76);run('KeyW',7);const start=activityTest.pose()
   activityTest.turn(side>0?Math.PI/2:-Math.PI/2)
   const climb=run('KeyW',31),landing=activityTest.pose(),prompt=!document.querySelector('#building-entry').hidden
   activityTest.turn(0);const into=run('KeyW',10),hall=activityTest.pose()
   run('KeyS',10);activityTest.turn(-side*Math.PI/2);const down=run('KeyW',31),outside=activityTest.pose()
   sides.push({start,climb,landing,prompt,into,hall,down,outside})
  }
  activityTest.place(1);tick(t+=76);run('KeyW',31);activityTest.turn(0);run('KeyW',15)
  activityTest.turn(Math.PI/2);run('KeyW',30);const staircaseApproach=activityTest.pose()
  activityTest.turn(0);const balconyClimb=run('KeyW',28),balconyTop=activityTest.pose()
  const balconyDown=run('KeyS',28),balconyBottom=activityTest.pose()
  document.querySelector('#building-picker').value='4';document.querySelector('#building-picker').dispatchEvent(new Event('change'))
  document.querySelector('#floor-picker').value='2';document.querySelector('#floor-picker').dispatchEvent(new Event('change'))
  document.querySelector('#enter-floor').click();tick(t+=76);run('KeyW',44);const aisle=activityTest.pose()
  activityTest.ground();tick(t+=76);run('KeyW',25)
  const ground={landing:activityTest.pose(),visible:!document.querySelector('#building-entry').hidden,text:document.querySelector('#building-entry').textContent}
  document.querySelector('#building-entry').click();ground.entered=[document.body.classList.contains('inside'),document.querySelector('#floor-picker').value]
  document.querySelector('#exit-floor').click();tick(t+=76);ground.back=activityTest.pose()
  return {arc,sides,ground,staircaseApproach,balconyClimb,balconyTop,balconyDown,balconyBottom,aisle}
 })
 assert.deepEqual(result.arc,[.1,.2,.6])
 for(const side of result.sides){
  assert.equal(side.start.free,true,'stair foot is accessible')
  assert.ok(Math.abs(side.start.z-1.5)<.4,'approach reaches the foot of the stair from the plaza')
  assert.equal(side.landing.upper,true,'upper floor reached by walking')
  assert.equal(side.landing.inside,false,'stairs remain in the outdoor scene')
  assert.equal(side.prompt,false,'upper stairs do not require an entry button')
  assert.ok(Math.abs(side.landing.x)<2,'landing leads to the central opening')
  assert.ok(side.hall.z<-.5,'walk through the doorway into the hall')
  assert.equal(side.hall.upper,true);assert.equal(side.hall.inside,false)
  assert.equal(side.hall.height,3.55,'hall floor continues at landing height')
  assert.ok(side.climb.every(p=>!p.inside)&&side.into.every(p=>!p.inside)&&side.down.every(p=>!p.inside),'no scene transition during the route')
  assert.equal(side.outside.upper,false,'walking down returns to ground level')
  assert.ok(side.outside.height<.4,'stair reaches ground')
 }
 assert.ok(result.staircaseApproach.x<-9.5&&result.staircaseApproach.z<-3,'balcony stair is reachable from the exterior entrance')
 assert.equal(result.balconyTop.balcony,true,'hall stair reaches the upper gallery')
 assert.equal(result.balconyTop.height,7.25,'gallery has the upper floor height')
 assert.equal(result.balconyBottom.balcony,false,'can return down to the hall')
 assert.equal(result.balconyBottom.height,3.55)
 assert.ok(result.balconyClimb.every(p=>!p.inside)&&result.balconyDown.every(p=>!p.inside),'gallery does not change scenes')
 assert.ok(result.aisle.z<-14,'central aisle stays walkable between the chair rows')
 assert.equal(result.aisle.inside,false)
 assert.equal(result.ground.visible,true);assert.match(result.ground.text,/一樓/)
 assert.deepEqual(result.ground.entered,[true,'1']);assert.equal(result.ground.back.inside,false)
 assert.deepEqual(errors,[])
 const mobile=await browser.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true})
 await mobile.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
 await mobile.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[name]=()=>{}})
 await mobile.goto('file://'+process.cwd()+'/index.html')
 await mobile.evaluate(()=>{activityTest.place(1);tick(performance.now()+1000)})
 const bounds=await mobile.locator('#pad [data-k=KeyW]').boundingBox()
 await mobile.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2);await mobile.mouse.down()
 const mobileState=await mobile.evaluate(()=>{let time=performance.now()+1100;for(let i=0;i<31;i++)tick(time+=76);return activityTest.pose()})
 await mobile.mouse.up()
 assert.equal(mobileState.upper,true,'mobile movement reaches the upper landing')
 assert.equal(mobileState.inside,false,'mobile walking does not switch scenes')
 await mobile.close()
 console.log('Activity centre stairs and hall form a continuous walkable scene')
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1})
