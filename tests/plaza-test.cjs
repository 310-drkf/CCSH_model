const {choose:chooseView,bundle}=require('../scripts/review-views.cjs')
const {chromium}=require('playwright-core'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 const p=await b.newPage({viewport:{width:380,height:250}})
 const js=bundle('\nwindow.sample=()=>[x,z,cam.position.y,free(x,z)];')
 await p.route('**/campus.js',r=>r.fulfill({body:js,contentType:'application/javascript'}))
 await p.addInitScript(()=>{
  window.requestAnimationFrame=f=>window.tick=f
  // Position and height checks do not depend on drawing pixels.
  for(const name of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']) WebGL2RenderingContext.prototype[name]=()=>{}
 })
 await p.goto('file://'+process.cwd()+'/index.html',{timeout:90000})
 for(let i=32;i<37;i++){
  await chooseView(p,String(i))
  const pose=await p.evaluate(()=>{tick(performance.now());return sample()})
  console.log(i,pose);assert.ok(pose[3])
 }
 await chooseView(p,'32')
 await p.keyboard.down('w')
 const path=await p.evaluate(()=>{let t=performance.now();tick(t);return Array.from({length:62},()=>{tick(t+=46);return sample()})})
 const heights=Array.from(new Set(path.map(q=>q[2].toFixed(3))))
 console.log(heights,path.at(-1));assert.ok(heights.length>=10);assert.ok(path.at(-1)[2]>2.59);assert.ok(path.at(-1)[0]>path.at(-3)[0],'landing continues through the open entrance')
 await p.keyboard.up('w');await p.keyboard.down('s')
 const end=await p.evaluate(()=>{let t=performance.now()+4000;for(let i=0;i<40;i++)tick(t+=46);return sample()})
 assert.ok(end[2]<1.55)
 }finally{await b.close()}
})()
