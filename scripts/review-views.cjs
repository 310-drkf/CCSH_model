// Fixed viewpoints are for automated review only, not for the walking interface.
const fs=require('node:fs'),path=require('node:path'),esbuild=require('esbuild')
const {metersPerPixel:scale,originPixel:[originX]}=require('../data/campus.json')
const gate=(435-originX)*scale,activityX=((296+365)/2-originX)*scale
const positions=[
 [11,-6,0,.27],[-18,6,Math.PI/2,.16],[4,6,-Math.PI/2,.12],[6,-4,Math.PI,.16],
 [-95,5,-Math.PI/2,.31],[-46,-76,Math.PI,.21],[11,-76,Math.PI,.21],[96,-27,Math.PI/2,.22],
 [96,9,Math.PI/2,.16],[96,39,Math.PI/2,.2],[7,17,Math.PI-.25,.32],[gate,44,0,.01],
 [31,18,-.88,.19],[40,-21,Math.PI-.55,-.18,14],[-2.5,55.8,.02,.2],[17,24,1.97,.085],
 [16,1,-Math.PI/2,.155],[5,36,Math.PI,.05],[10,19,2.28,.19],[gate+2,39,0,-.055],
 [-6,2,-Math.PI/2,.12,5],[-10,26,-1.03,.105],[93,66,.78,-.62,52],[-16,-5,Math.PI+.38,-.36,36],
 [-2,4,-.13,-.43,35],[66,19,-.45,.15],[-10,-78,-2.5,-.59,38],[-5.95,-9,0,.18],
 [28,-12,-.89,.04,6],[93,73,.77,-.57,27],[85,70,.65,.45],[10,68,.51,.46],
 [34.76,-15.76,-Math.PI/4,.135],[34.6,-21.9,-1.54,.04,3.55],[40.74,-9.3,-.15,.09],
 [42.58,-23.58,2.38,-.08],[-2,7.2,0,-Math.PI/2,62],[36,25,Math.PI/2,-.14,5.8],
 [12,-8,-2.32,-.86,28],[-14,-8,2.32,-.86,28],[activityX,-5,0,.18]
]
const hook=`\nwindow.reviewViewCount=${positions.length};window.selectReviewView=index=>{
 const view=${JSON.stringify(positions)}[index];if(!view)throw Error('Missing review view '+index);
 activityUpper=false;activityBalcony=false;activityBelow=false;resetJump();
 [x,z,yaw,pitch,lookout]=[view[0],view[1],view[2],view[3],view[4]||0];
 if(topView)toggle();previousFrame=undefined;
};`
function bundle(extra=''){
 const source=fs.readFileSync('src/main.js','utf8')+hook+extra
 return esbuild.buildSync({stdin:{contents:source,resolveDir:path.resolve('src')},bundle:true,write:false}).outputFiles[0].text
}
async function install(page,extra=''){
 const js=bundle(extra)
 await page.route('**/campus.js',route=>route.fulfill({body:js,contentType:'application/javascript'}))
}
const choose=(page,index)=>page.evaluate(i=>window.selectReviewView(+i),index)
module.exports={bundle,install,choose}
