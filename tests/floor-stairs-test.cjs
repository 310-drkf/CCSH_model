const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const source=fs.readFileSync('src/main.js','utf8')+'\nwindow.floorTest={turn:(dx,dy)=>tour.turn(dx,dy),sample:()=>tour.state.split(",").map(Number),elevation:()=>tour.elevation};'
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
  const building=document.querySelector('#building-picker'),floor=document.querySelector('#floor-picker')
  const key=(code,type)=>document.body.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true}))
  let time=performance.now()+1000
  const step=()=>tick(time+=76)
  const enter=(i,level)=>{
   building.value=String(i);building.dispatchEvent(new Event('change'))
   floor.value=String(level);floor.dispatchEvent(new Event('change'))
   document.querySelector('#enter-floor').click();step()
  }
  const walk=(direction)=>{
   // Select the left or right stair lane before walking along the corridor.
   key(direction>0?'KeyD':'KeyA','keydown');for(let i=0;i<3;i++)step();key(direction>0?'KeyD':'KeyA','keyup')
   let max=0;key('KeyW','keydown')
   for(let i=0;i<300;i++){step();max=Math.max(max,Math.abs(floorTest.elevation()))}
   key('KeyW','keyup');return {floor:+floor.value,max,state:floorTest.sample()}
  }
  const enterDance=()=>{
   enter(4,-1);key('KeyW','keydown');for(let i=0;i<2;i++)step();key('KeyW','keyup')
   floorTest.turn(-Math.PI/(2*.005),0)
   key('KeyW','keydown');for(let i=0;i<9;i++)step();key('KeyW','keyup');const inside=floorTest.sample()
   key('KeyS','keydown');for(let i=0;i<10;i++)step();key('KeyS','keyup')
   return {inside,back:floorTest.sample()}
  }
  const enterTableArea=()=>{
   enter(4,-1);key('KeyW','keydown');for(let i=0;i<70;i++)step();key('KeyW','keyup')
   floorTest.turn(-Math.PI/(2*.005),0)
   key('KeyW','keydown');for(let i=0;i<40;i++)step();const stopped=floorTest.sample()
   for(let i=0;i<8;i++)step();const blocked=floorTest.sample();key('KeyW','keyup')
   key('KeyS','keydown');for(let i=0;i<30;i++)step();key('KeyS','keyup')
   return {stopped,blocked,back:floorTest.sample()}
  }
  const vehicle=(level)=>{
   enter(1,level);key('KeyW','keydown');for(let i=0;i<25;i++)step();key('KeyW','keyup')
   floorTest.turn(-Math.PI/(2*.005),0)
   key('KeyW','keydown');for(let i=0;i<40;i++)step();const stopped=floorTest.sample()
   for(let i=0;i<8;i++)step();const blocked=floorTest.sample();key('KeyW','keyup')
   key('KeyS','keydown');for(let i=0;i<30;i++)step();key('KeyS','keyup')
   return {stopped,blocked,back:floorTest.sample()}
  }
  enter(0,1);const up=walk(1)
  floorTest.turn(-Math.PI/.005,0)
  key('KeyW','keydown');for(let i=0;i<40;i++)step();key('KeyW','keyup')
  const down=+floor.value
  enter(1,-2);const basement=walk(1)
  enter(5,-1);const garage=walk(1)
  enter(2,-1);const eastGarage=walk(1)
  enter(3,5);const historical=walk(1)
  enter(4,2);const auditorium=walk(1)
  enter(4,-1);const dance=walk(1)
  enter(6,2);const reading=walk(1)
  enter(6,1);const library=walk(1)
  enter(9,1);const cooking=walk(1)
  enter(10,6);const tower=walk(1)
  enter(11,1);const parking=walk(1)
  enter(0,4);const top=walk(1)
  enter(1,-2);const bottom=walk(-1)
  const danceEntry=enterDance(),tableArea=enterTableArea(),car=vehicle(-2),scooter=vehicle(-1)
  return {up,down,basement,garage,eastGarage,historical,auditorium,dance,reading,library,cooking,tower,parking,top,bottom,danceEntry,tableArea,car,scooter}
 })
 assert.equal(results.up.floor,2);assert.ok(results.up.max>2.5,'camera ascends the steps')
 assert.equal(results.down,1,'can descend to the previous floor')
 assert.equal(results.basement.floor,-1,'B2 ascends to B1')
 assert.equal(results.garage.floor,1,'historical garage stairs reach the ground floor')
 assert.equal(results.eastGarage.floor,1,'east basement stairs reach the ground floor')
 assert.equal(results.historical.floor,6,'historical upper floor is reachable')
 assert.equal(results.auditorium.floor,3,'auditorium stairs reach the next level')
 assert.equal(results.dance.floor,1,'activity basement stairs reach the ground floor')
 assert.equal(results.reading.floor,3,'reading room stairs reach the next level')
 assert.equal(results.library.floor,2,'library stairs reach the reading room level')
 assert.equal(results.cooking.floor,2,'cooking room stairs reach the next level')
 assert.equal(results.tower.floor,7,'tower stairs reach the next level')
 assert.equal(results.parking.floor,2,'parking stairs reach the next level')
 assert.equal(results.top.floor,4,'top floor blocks further ascent')
 assert.equal(results.bottom.floor,-2,'bottom floor blocks further descent')
 assert.ok(results.danceEntry.inside[1]<-2,'can enter the dance room')
 assert.ok(results.danceEntry.back[1]>-.2,'can return from the dance room')
 assert.ok(results.tableArea.stopped[1]<-4,'can enter the table-tennis area')
 assert.equal(results.tableArea.stopped[1],results.tableArea.blocked[1],'table blocks movement')
 assert.ok(results.tableArea.back[1]>-.2,'can return from the table-tennis area')
 for(const vehicle of [results.car,results.scooter]){
  assert.ok(vehicle.stopped[1]<-4,'can enter the parking area')
  assert.equal(vehicle.stopped[1],vehicle.blocked[1],'vehicle blocks movement')
  assert.ok(vehicle.back[1]>-.2,'can return from the vehicle')
 }
 console.log('Stairs, basements, tower, parking and boundaries passed')
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1})
