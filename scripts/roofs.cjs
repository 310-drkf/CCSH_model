const {chromium}=require('playwright-core');
const {install,choose}=require('./review-views.cjs')
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
const p=await b.newPage({viewport:{width:960,height:600}});p.on('pageerror',console.error)
await install(p)
await p.goto('file://'+process.cwd()+'/index.html');await p.waitForTimeout(600)
for(let name of ['22','23','24','25','26','6','27','28','29']){await choose(p,name)
await p.waitForTimeout(300);await p.screenshot({path:'references/court'+name+'.jpg'})
}
}finally{await b.close()}})()
