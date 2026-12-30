const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const buildings=require('../data/buildings/roofs.json')
const {pathToFileURL}=require('node:url')
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:1100,height:700}}),errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 page.on('console',message=>{if(message.type()==='error')errors.push(message.text())})
 await page.addInitScript(()=>{
  window.__drawCalls=0
  for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){
   const original=WebGL2RenderingContext.prototype[name]
   WebGL2RenderingContext.prototype[name]=function(...args){window.__drawCalls++;return original.apply(this,args)}
  }
 })
 await page.goto(pathToFileURL(process.cwd()+'/index.html').href)
 assert.equal(await page.locator('#building-picker option').count(),buildings.length+2)
 for(const [i,b] of [...buildings,{name:'忠孝樓·中央塔樓',floors:7},{name:'機踏車停車棚',floors:3}].entries()){
  await page.locator('#building-picker').selectOption(String(i))
  assert.equal(await page.locator('#floor-picker option').count(),b.floors+(b.basements||0)+(b.historicalFloors||[]).length,b.name)
  for(const level of b.historicalBasements||[])assert.match(await page.locator('#floor-picker option[value="-'+level+'"]').textContent(),/舊圖/)
  for(const level of b.historicalFloors||[])assert.match(await page.locator('#floor-picker option[value="'+level+'"]').textContent(),/舊圖/)
  for(const [level,use] of Object.entries(b.facilityUses||{})){
   assert.match(await page.locator('#floor-picker option[value="'+level+'"]').textContent(),new RegExp(use+'・場館資料'))
   await page.locator('#floor-picker').selectOption(level)
   assert.ok((await page.locator('#floor-note').textContent()).includes('場館資料標示'+use))
  }
  for(const [level,use] of Object.entries(b.historicalUses||{})){
   assert.match(await page.locator('#floor-picker option[value="'+level+'"]').textContent(),new RegExp(use+'・舊圖'))
   await page.locator('#floor-picker').selectOption(level)
   assert.ok((await page.locator('#floor-note').textContent()).includes('舊圖標示'+use))
  }
  for(const [level,use] of Object.entries(b.uses115||{})){
   await page.locator('#floor-picker').selectOption(level)
   assert.match(await page.locator('#floor-note').textContent(),new RegExp('115 學年度圖標示'+use))
   assert.match(await page.locator('#floor-note').textContent(),/房間位置為示意/)
  }
  for(const [level,use] of Object.entries(b.schematicUses||{})){
   assert.ok((await page.locator('#floor-picker option[value="'+level+'"]').textContent()).includes(use+'示意'))
   await page.locator('#floor-picker').selectOption(level)
   assert.ok((await page.locator('#floor-note').textContent()).includes(use+'位置及樓層為示意'))
  }
  await page.locator('#floor-picker').selectOption(String(b.floors))
 }
 await page.locator('#building-picker').selectOption('1')
 await page.locator('#floor-picker').selectOption('-1')
 await page.locator('#enter-floor').click()
 assert.equal(await page.locator('#floor-picker').inputValue(),'-1')
 await page.locator('#floor-picker').selectOption('5')
 assert.equal(await page.locator('body').evaluate(e=>e.classList.contains('inside')),true)
 await page.waitForTimeout(350)
 await page.screenshot({path:'references/floor-preview.png'})
 const idle=await page.evaluate(()=>window.__drawCalls)
 await page.waitForTimeout(300)
 assert.equal(await page.evaluate(()=>window.__drawCalls),idle,'idle floor tour should not redraw')
 const before=await page.locator('body > canvas').last().screenshot()
 await page.keyboard.down('w');await page.waitForTimeout(650);await page.keyboard.up('w')
 const after=await page.locator('body > canvas').last().screenshot()
 assert.notDeepEqual(before,after,'W should move in the floor tour')
 assert.ok((await page.evaluate(()=>window.__drawCalls))>idle,'movement should render new frames')
 await page.locator('#floor-picker').selectOption('-1')
 await page.locator('#building-picker').selectOption('6')
 assert.equal(await page.locator('#floor-picker').inputValue(),'1','basement falls back to ground when not listed')
 await page.locator('#building-picker').selectOption('1')
 await page.locator('#floor-picker').selectOption('5')
 await page.locator('#building-picker').selectOption('6')
 assert.equal(await page.locator('#floor-picker').inputValue(),'4','floor clamps to building maximum')
 await page.locator('#building-picker').selectOption(String(buildings.length))
 assert.equal(await page.locator('#floor-picker option').count(),7)
 await page.locator('#building-picker').selectOption(String(buildings.length+1))
 assert.equal(await page.locator('#floor-picker option').count(),3)
 for(const [building,level] of [['6','2'],['6','1'],['4','2'],['4','3'],['4','-1'],['9','1'],['1','-2'],['1','-1']]){
  await page.locator('#building-picker').selectOption(building)
  await page.locator('#floor-picker').selectOption(level)
  if(building==='4'&&['2','3'].includes(level)){
   if(await page.locator('body').evaluate(e=>e.classList.contains('inside')))await page.locator('#floor-picker').selectOption(level)
   else await page.locator('#enter-floor').click()
   assert.equal(await page.locator('body').evaluate(e=>e.classList.contains('inside')),false,'activity hall belongs to the outdoor scene')
  }
  else if(!(await page.locator('body').evaluate(e=>e.classList.contains('inside'))))await page.locator('#enter-floor').click()
  await page.locator('body > canvas').last().screenshot()
 }
 await page.locator('#exit-floor').click()
 assert.equal(await page.locator('body').evaluate(e=>e.classList.contains('inside')),false)
 assert.deepEqual(errors,[])
 const mobile=await browser.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true})
 await mobile.goto(pathToFileURL(process.cwd()+'/index.html').href)
 await mobile.locator('#enter-floor').click()
 await mobile.locator('#building-picker').selectOption('5')
 await mobile.locator('#floor-picker').selectOption('1')
 assert.match(await mobile.locator('#floor-note').textContent(),/115 學年度圖標示高一 1 至 6 班教室/)
 assert.ok((await mobile.locator('#floor-panel').boundingBox()).y+(await mobile.locator('#floor-panel').boundingBox()).height<568,'floor note should fit on the narrow screen')
 assert.match(await mobile.locator('#floor-note').textContent(),/WASD/)
 await mobile.locator('#floor-toggle').click()
 assert.equal(await mobile.locator('#floor-toggle').getAttribute('aria-expanded'),'false')
 assert.equal(await mobile.locator('#building-picker').isVisible(),false)
 await mobile.locator('#floor-toggle').click()
 assert.equal(await mobile.locator('#building-picker').isVisible(),true)
 assert.equal(await mobile.locator('#pad').isVisible(),true)
 const mobileBefore=await mobile.locator('body > canvas').last().screenshot()
 const key=mobile.locator('#pad [data-k=KeyW]'),bounds=await key.boundingBox()
 await mobile.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2)
 await mobile.mouse.down();await mobile.waitForTimeout(500);await mobile.mouse.up()
 const mobileAfter=await mobile.locator('body > canvas').last().screenshot()
 assert.notDeepEqual(mobileBefore,mobileAfter,'mobile control should move in the floor tour')
 await mobile.locator('#building-picker').selectOption('0')
 await mobile.locator('#floor-picker').selectOption('2')
 assert.match(await mobile.locator('#floor-note').textContent(),/舊圖標示K 書教室/)
 assert.ok((await mobile.locator('#floor-panel').boundingBox()).y+(await mobile.locator('#floor-panel').boundingBox()).height<568,'historical-use note should fit on the narrow screen')
 await mobile.locator('#exit-floor').click()
 assert.equal(await mobile.locator('body').evaluate(e=>e.classList.contains('inside')),false)
 await mobile.close()
 console.log('All building floor selectors, walking, switching and return passed')
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1})
