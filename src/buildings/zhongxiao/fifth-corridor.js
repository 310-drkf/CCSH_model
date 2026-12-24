// The footage ends at the two landings. This connecting corridor and its
// openings use adjacent floors as a guide and remain a provisional model.
export const corridor={west:15.22,east:39.30,north:32.22,south:35.08}
export const fifthCut=[corridor.west,corridor.east,14.801,17.73,corridor.north,corridor.south]

export function fifthCorridor(box){
 const {west,east,north,south}=corridor
 const y=14.8,mid=(west+east)/2,width=east-west
 const stone=0x9c9990,white=0xd8d2c2,rail=0x65578b,metal=0xb1b6bb,floor=0x585b61
 const b=(x,h,z,w,t,d,c)=>box(x,y+h,z,w,t,d,c)
 b(mid,-.11,(north+south)/2,width,.22,south-north,stone)
 b(mid,.011,(north+south)/2,width,.022,south-north-.08,floor)
 b(mid,3.03,(north+south)/2,width,.15,south-north,white)
 for(const z of [north+.11,south-.11]){
  b(mid,.065,z,width,.13,.2,stone)
  b(mid,2.92,z,width,.17,.2,stone)
 }
 const bays=Math.ceil(width/4.8)
 for(let i=0;i<=bays;i++){
  const x=west+width*i/bays
  b(x,1.82,north+.12,.32,3.64,.25,stone)
  b(x,2.91,(north+south)/2,.32,.36,south-north,stone)
  b(x,.011,(north+south)/2,.30,.024,south-north-.12,0xb7b2a7)
  if(i===bays)continue
  const xmid=x+width/bays/2
  b(xmid,2.90,33.52,1.32,.07,.22,0xf7f1d9)
  for(const v of [33.45,33.59])b(xmid,2.856,v,1.23,.026,.036,0xffffe5)
  b(xmid,1.90,south-.14,width/bays-.38,1.36,.08,0x627583)
  for(let j=-2;j<=2;j++)b(xmid+j*(width/bays-.48)/4,1.90,south-.20,.045,1.43,.05,white)
  for(const h of [1.18,2.57])b(xmid,h,south-.20,width/bays-.38,.045,.05,white)
 }
 b(mid,.33,north+.12,width,.66,.2,stone)
 b(mid,.68,north+.12,width,.05,.25,white)
 for(const h of [.8,.98,1.17])b(mid,h,north+.12,width,.04,.055,rail)
 for(let x=west+.4;x<east;x+=1.2)b(x,.94,north+.12,.047,.55,.05,metal)
 for(const x of [west+.08,east-.08])b(x,.027,33.53,.15,.02,2.43,0xe2c264)
}
