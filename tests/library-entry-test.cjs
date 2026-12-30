const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path')
const source=fs.readFileSync('src/main.js','utf8')+'\nwindow.libraryTest={pose:()=>[x,z,elevation(x,z)]};'
const js=require('esbuild').buildSync({stdin:{contents:source,resolveDir:path.resolve('src')},bundle:true,write:false}).outputFiles[0].text
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
 const page=await browser.newPage({viewport:{width:480,height:300}}),errors=[]
 page.on('pageerror',error=>errors.push(error.message))
 await page.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
 await page.addInitScript(()=>{window.requestAnimationFrame=f=>window.tick=f;for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[name]=()=>{}})
 await page.goto('file://'+process.cwd()+'/index.html')
 const result=await page.evaluate(()=>{
  let t=performance.now()+1000
  const picker=document.querySelector('#view-picker');picker.value='32';picker.dispatchEvent(new Event('change'));tick(t+=76)
  document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW',bubbles:true}));for(let i=0;i<62;i++)tick(t+=46);document.body.dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW',bubbles:true}))
  const landing=libraryTest.pose(),button=document.querySelector('#building-entry'),visible=!button.hidden,text=button.textContent
  document.body.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE',bubbles:true}))
  const entered=[document.body.classList.contains('inside'),document.querySelector('#building-picker').value,document.querySelector('#floor-picker').value]
  document.querySelector('#exit-floor').click();tick(t+=76);const back=libraryTest.pose()
  button.click();const clicked=[document.body.classList.contains('inside'),document.querySelector('#building-picker').value,document.querySelector('#floor-picker').value]
  return {landing,visible,text,entered,back,clicked}
 })
 assert.ok(result.landing[2]>1.1,'can reach the elevated library landing')
 assert.equal(result.visible,true);assert.match(result.text,/圖書館一樓/)
 assert.deepEqual(result.entered,[true,'6','1'],'E opens the first-floor library')
 assert.deepEqual(result.back,result.landing,'return restores the library landing')
 assert.deepEqual(result.clicked,[true,'6','1'],'entry button opens the same floor')
 assert.deepEqual(errors,[])
 console.log('Library stairs, entrance and return passed')
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1})
