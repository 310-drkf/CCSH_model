const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),movementPage=require('./movement-page.cjs')
const probe=`window.jumpTest={
 place:(a,b,angle=0)=>{x=a;z=b;yaw=angle;pitch=0;deck=0;active=null;lookout=0;resetJump();previousFrame=undefined},
 pose:()=>({x,z,height:cam.position.y,ground:walkHeight(),jump:jumpOffset,velocity:jumpVelocity,deck,free:free(x,z)})
};`
;(async()=>{const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
 async function open(options){
  const page=await browser.newPage(options);await movementPage(page,probe)
  await page.addInitScript(()=>window.requestAnimationFrame=f=>window.tick=f)
  await page.goto('file://'+process.cwd()+'/index.html',{timeout:90000});return page
 }
 const page=await open({viewport:{width:1000,height:700}})
 const result=await page.evaluate(()=>{
  let t=performance.now()+1000
  const step=(n=1)=>{const out=[];for(let i=0;i<n;i++){tick(t+=50);out.push(jumpTest.pose())}return out}
  const key=(code,type='keydown',repeat=false)=>document.body.dispatchEvent(new KeyboardEvent(type,{code,repeat,bubbles:true,cancelable:true}))
  jumpTest.place(1.84,52);step();const ground=jumpTest.pose()
  key('Space');const rise=step(3),beforeRepeat=jumpTest.pose();key('Space','keydown',true);key('Space');const afterRepeat=jumpTest.pose()
  const landed=step(24),held=step(6);key('Space','keyup')
  jumpTest.place(2.15,34.8,-Math.PI/2);step();const boardStart=jumpTest.pose();key('Space');key('KeyW');const board=step(25);key('KeyW','keyup');key('Space','keyup');step(20)
  const picker=document.querySelector('select');picker.value='44';picker.dispatchEvent(new Event('change'));step();const stairStart=jumpTest.pose()
  key('Space');key('KeyW');const stair=step(18);key('KeyW','keyup');key('Space','keyup');step(20)
  picker.value='45';picker.dispatchEvent(new Event('change'));step();const upper=jumpTest.pose();key('Space');const upperRise=step(4);step(24);key('Space','keyup')
  key('Space');step(2);document.querySelector('#mode').click();step();const bird=jumpTest.pose();key('Space');step(2);const birdAfter=jumpTest.pose()
  return {ground,rise,beforeRepeat,afterRepeat,landed,held,boardStart,board,stairStart,stair,upper,upperRise,bird,birdAfter}
 })
 assert.ok(Math.abs(result.ground.height-result.ground.ground-1.5)<1e-7,'walking eye height is 1.5 m')
 assert.ok(result.rise.at(-1).jump>.2,'space raises the camera')
 assert.equal(result.afterRepeat.velocity,result.beforeRepeat.velocity,'airborne presses do not restart the jump')
 assert.equal(result.landed.at(-1).jump,0,'jump lands')
 assert.ok(result.held.every(p=>p.jump===0),'holding space does not repeat jumps')
 assert.ok(result.board.at(-1).x>result.boardStart.x&&result.board.at(-1).x<4.7,'visible board remains solid while jumping')
 assert.equal(result.board.at(-1).x,result.board.at(-2).x,'jump does not cross the board')
 assert.ok(result.stair.some(p=>p.jump>0)&&Math.abs(result.stair.at(-1).ground-result.stairStart.ground)>.1,'jumping while moving follows the existing stair height')
 assert.ok(result.upper.deck>0&&result.upperRise.at(-1).jump>.2,'jump works on an upper-floor route')
 assert.equal(result.bird.jump,0);assert.equal(result.birdAfter.jump,0,'bird view cannot start a jump')
 const mobile=await open({viewport:{width:320,height:568},isMobile:true,hasTouch:true})
 await mobile.evaluate(()=>{window.testTime=performance.now()+1000;tick(testTime)})
 const button=mobile.locator('#jump'),bounds=await button.boundingBox()
 assert.ok(await button.isVisible()&&bounds.x>=0&&bounds.x+bounds.width<=320&&bounds.y+bounds.height<=568,'mobile jump control fits on screen')
 await mobile.mouse.move(bounds.x+bounds.width/2,bounds.y+bounds.height/2);await mobile.mouse.down()
 const mobileRise=await mobile.evaluate(()=>{for(let i=0;i<4;i++)tick(testTime+=50);return jumpTest.pose()})
 await mobile.mouse.up();assert.ok(mobileRise.jump>.2,'mobile button starts a jump')
 await mobile.close();await page.close()
 console.log('Reference model: desktop and mobile jump, landing, collision and stairs passed')
}finally{await browser.close()}})().catch(error=>{console.error(error);process.exitCode=1})
