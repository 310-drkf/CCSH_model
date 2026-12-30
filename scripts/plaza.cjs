const {chromium}=require('playwright-core');
const {install,choose}=require('./review-views.cjs')
(async()=>{const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
const p=await b.newPage({viewport:{width:960,height:600}})
await install(p)
const errors=[]
p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
await p.goto('file://'+process.cwd()+'/index.html',{timeout:90000})
for(let n of [32,33,34,35,36,28]){
await choose(p,n);await p.evaluate(()=>new Promise(res=>requestAnimationFrame(()=>requestAnimationFrame(()=>res(true)))))
if(errors.length)throw Error(errors.join('\n').slice(0,1500))
await p.screenshot({path:'references/court'+n+'.jpg'});console.log(n)}
}finally{await b.close()}})()
