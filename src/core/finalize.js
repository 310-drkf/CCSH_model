import {removeExactCopies} from "../core/geometry-audit.js"
import {Matrix4,Euler,Color} from 'three'

export function buildFinalize({crown,apronBeds,batches,finish,walls}){
 // Seasonal flowering vines follow the existing frame without blocking paths.
 const flowers=[]
 batches.set(finish.flower,flowers)
 for(let j=0;j<12;j++)for(let k=0;k<3;k++){
  const n=j*3+k,x=39.45+k*1.34+Math.sin(n*2.7)*.18,z=-16.4+j*.79+Math.cos(n*1.9)*.16
  const mat=new Matrix4().makeRotationFromEuler(new Euler(-1.18+k*.16,n*.71,Math.sin(n)*.15,'YXZ'))
  mat.scale({x:1.7+Math.sin(n*1.6)*.25,y:1.32,z:1}).setPosition(x,3.47+Math.sin(n*2.1)*.11,z)
  flowers.push([mat,new Color(0xffffff)])
 }
 for(let j=0;j<9;j++){
  const x=j%2?39.22:42.51,z=-15.9+j*.93
  const mat=new Matrix4().makeRotationY(j%2?Math.PI/2:-Math.PI/2)
  mat.scale({x:1.32,y:1.24,z:1}).setPosition(x,2.93+Math.sin(j*2.3)*.18,z)
  flowers.push([mat,new Color(0xffffff)])
 }
 for(const u of [16,29])for(let i=-2;i<=2;i++)crown(u+i*.46,1.53,-24.8,.47)
 for(const {x,z,h,d} of apronBeds){
  for(let j=-1;j<=1;j++)crown(x,h+.302,z+j*d*.245,.51)
 }
 removeExactCopies(batches,finish.mats)
 finish.bakeContacts(walls)
}
