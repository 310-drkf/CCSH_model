const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const source=fs.readFileSync('src/main.js','utf8')+`\nwindow.activityTest={place:side=>{x=activityX+side*11.8;z=activityZ-.8;yaw=side>0?Math.PI/2:-Math.PI/2;pitch=0;lookout=0;previousFrame=undefined},ground:()=>{x=activityX;z=activityZ+6.1;yaw=0;pitch=0;lookout=0;previousFrame=undefined},pose:()=>[x,z,elevation(x,z),free(x,z)],arc:()=>[elevation(activityX,activityZ+5.2),elevation(activityX,activityZ+4.8),elevation(activityX,activityZ+3)]};`
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:path.resolve('src')},bundle:true,write:false}).outputFiles[0].text
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:480,height:300}}),errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
 await page.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[name]=()=>{}})
 await page.goto('file://'+process.cwd()+'/index.html')
 const result=await page.evaluate(()=>{
  let t=performance.now()+1000
  const key=(type)=>document.body.dispatchEvent(new KeyboardEvent(type,{code:'KeyW',bubbles:true}))
  const arc=activityTest.arc(),sides=[]
  for(const side of [-1,1]){
   activityTest.place(side);tick(t+=76);const start=activityTest.pose()
   key('keydown');for(let i=0;i<30;i++)tick(t+=76);key('keyup')
   const landing=activityTest.pose(),visible=!document.querySelector('#activity-enter').hidden
   if(side<0)document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE',bubbles:true}));else document.querySelector('#activity-enter').click()
   const entered=[document.body.classList.contains('inside'),document.querySelector('#building-picker').value,document.querySelector('#floor-picker').value]
   document.querySelector('#exit-floor').click();tick(t+=76);const back=activityTest.pose()
   sides.push({start,landing,visible,entered,back})
  }
  activityTest.ground();tick(t+=76);key('keydown');for(let i=0;i<25;i++)tick(t+=76);key('keyup')
  const landing=activityTest.pose(),groundVisible=!document.querySelector('#activity-enter').hidden,buttonText=document.querySelector('#activity-enter').textContent
  document.querySelector('#activity-enter').click();const groundEntered=[document.body.classList.contains('inside'),document.querySelector('#building-picker').value,document.querySelector('#floor-picker').value]
  document.querySelector('#exit-floor').click();tick(t+=76)
  return {arc,sides,ground:{landing,visible:groundVisible,buttonText,entered:groundEntered,back:activityTest.pose()}}
 })
 assert.deepEqual(result.arc,[.1,.2,.6],'semicircular steps have walkable elevations')
 for(const side of result.sides){
  assert.equal(side.start[3],true,'stair foot is accessible')
  assert.ok(side.landing[2]>2.9,'walking reaches the upper landing')
  assert.equal(side.visible,true,'entry appears at the upper landing')
  assert.deepEqual(side.entered,[true,'4','2'],'entry opens the historical second-floor hall')
  assert.deepEqual(side.back,side.landing,'return restores the exterior landing')
 }
 assert.equal(result.ground.visible,true,'ground entrance prompt is visible')
 assert.match(result.ground.buttonText,/一樓/)
 assert.deepEqual(result.ground.entered,[true,'4','1'],'ground entrance opens the first floor')
 assert.deepEqual(result.ground.back,result.ground.landing,'ground exit restores the exterior position')
 assert.ok(result.ground.landing[2]>=.5,'ground entrance is reached over the steps')
 assert.deepEqual(errors,[])
 const mobile=await browser.newPage({viewport:{width:320,height:568},isMobile:true,hasTouch:true})
 await mobile.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
 await mobile.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[name]=()=>{}})
 await mobile.goto('file://'+process.cwd()+'/index.html')
 const layout=await mobile.evaluate(()=>{
  let t=performance.now()+1000;activityTest.place(1);tick(t+=76)
  document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW',bubbles:true}));for(let i=0;i<30;i++)tick(t+=76);document.body.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW',bubbles:true}))
  const prompt=document.querySelector('#activity-enter'),a=prompt.getBoundingClientRect(),b=document.querySelector('#pad [data-k=KeyW]').getBoundingClientRect()
  const overlap=a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top
  prompt.click();return {overlap,entered:document.body.classList.contains('inside')}
 })
 assert.equal(layout.overlap,false,'mobile entry prompt does not cover the movement button')
 assert.equal(layout.entered,true,'mobile entry opens the hall')
 await mobile.close()
 console.log('Activity centre exterior stairs, entry and return passed')
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1})
