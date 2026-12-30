(()=>{var Ws=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var ap=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function op(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function lp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Tf(){let n=Zr("canvas");return n.style.display="block",n}function Mh(...n){let t="THREE."+n.shift();lr?lr("log",t,...n):console.log(t,...n)}function wf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ne(...n){n=wf(n);let t="THREE."+n.shift();if(lr)lr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function oe(...n){n=wf(n);let t="THREE."+n.shift();if(lr)lr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function kr(...n){let t=n.join(" ");t in fu||(fu[t]=!0,ne(...n))}function Ef(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Cs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Sh(n,t){return(n%t+t)%t}function cp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function hp(n,t,e){return n!==t?(e-n)/(t-n):0}function Vr(n,t,e){return(1-e)*n+e*t}function up(n,t,e,i){return Vr(n,t,1-Math.exp(-e*i))}function fp(n,t=1){return t-Math.abs(Sh(n,t*2)-t)}function dp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function pp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function mp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function gp(n,t){return n+Math.random()*(t-n)}function xp(n){return n*(.5-Math.random())}function _p(n){n!==void 0&&(du=n);let t=du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vp(n){return n*Gr}function yp(n){return n*cr}function Mp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Sp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function bh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),u=a((t-i)/2),d=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*x,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*x,o*c);break;case"ZYZ":n.set(l*x,l*d,o*h,o*c);break;default:ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Th(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(n,t){if(t.constructor===Float32Array)return n;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Rf(n,t){if(t.constructor===Float32Array)return n;let e=Th(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Tp(){let n={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Fe&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Fe&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qr]:{primaries:t,whitePoint:i,transfer:Yr,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:i,transfer:Fe,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),n}function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Do.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}function bc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function Ic(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fs.fromArray(n,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=t.dot(fs),c=e.dot(fs),h=i.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function kp(n,t,e,i,s,r,a,o){let l;if(t.side===mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===rs,o),l===null)return null;fo.copy(o),fo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(fo);return c<e.near||c>e.far?null:{distance:c,point:fo.clone(),object:n}}function po(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,lo),n.getVertexPosition(l,co),n.getVertexPosition(c,ho);let h=kp(n,t,e,i,lo,co,ho,Au);if(h){let f=new N;Qi.getBarycoord(Au,lo,co,ho,f),s&&(h.uv=Qi.getInterpolatedAttribute(s,o,l,c,f,new Dt)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,o,l,c,f,new Dt)),a&&(h.normal=Qi.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Qi.getNormal(lo,co,ho,u.normal),h.face=u,h.barycoord=f}return h}function wh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}function Du(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Hp(n,t){let e=1-n;return e*e*t}function Wp(n,t){return 2*(1-n)*n*t}function Xp(n,t){return n*n*t}function Hr(n,t,e,i){return Hp(n,t)+Wp(n,e)+Xp(n,i)}function qp(n,t){let e=1-n;return e*e*e*t}function Yp(n,t){let e=1-n;return 3*e*e*n*t}function Zp(n,t){return 3*(1-n)*n*n*t}function Jp(n,t){return n*n*n*t}function Wr(n,t,e,i,s){return qp(n,t)+Yp(n,e)+Zp(n,i)+Jp(n,s)}function $p(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=If(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=em(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=n[u],x=n[u+1];d<o&&(o=d),x<l&&(l=x),d>h&&(h=d),x>f&&(f=x)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ua(r,a,e,o,l,c,0),a}function If(n,t,e,i,s){let r;if(s===fm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Nu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Nu(a/i|0,n[a],n[a+1],r);return r&&mr(r,r.next)&&(da(r),r=r.next),r}function vs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(mr(e,e.next)||$e(e.prev,e,e.next)===0)){if(da(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ua(n,t,e,i,s,r,a){if(!n)return;!a&&r&&am(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?jp(n,i,s,r):Kp(n)){t.push(l.i,n.i,c.i),da(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Qp(vs(n),t),ua(n,t,e,i,s,r,2)):a===2&&tm(n,t,e,i,s,r):ua(vs(n),t,e,i,s,r,1);break}}}function Kp(n){let t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=d&&zr(s,o,r,l,a,c,x.x,x.y)&&$e(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function jp(n,t,e,i){let s=n.prev,r=n,a=n.next;if($e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),x=Math.min(h,f,u),b=Math.max(o,l,c),p=Math.max(h,f,u),m=Xc(d,x,t,e,i),v=Xc(b,p,t,e,i),T=n.prevZ,M=n.nextZ;for(;T&&T.z>=m&&M&&M.z<=v;){if(T.x>=d&&T.x<=b&&T.y>=x&&T.y<=p&&T!==s&&T!==a&&zr(o,h,l,f,c,u,T.x,T.y)&&$e(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=d&&M.x<=b&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&zr(o,h,l,f,c,u,M.x,M.y)&&$e(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=m;){if(T.x>=d&&T.x<=b&&T.y>=x&&T.y<=p&&T!==s&&T!==a&&zr(o,h,l,f,c,u,T.x,T.y)&&$e(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=b&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&zr(o,h,l,f,c,u,M.x,M.y)&&$e(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Qp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!mr(i,s)&&Df(i,e,e.next,s)&&fa(i,s)&&fa(s,i)&&(t.push(i.i,e.i,s.i),da(e),da(e.next),e=n=s),e=e.next}while(e!==n);return vs(e)}function tm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cm(a,o)){let l=Nf(a,o);a=vs(a,a.next),l=vs(l,l.next),ua(a,t,e,i,s,r,0),ua(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function em(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=If(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(lm(c))}s.sort(nm);for(let r=0;r<s.length;r++)e=im(s[r],e);return e}function nm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function im(n,t){let e=sm(n,t);if(!e)return t;let i=Nf(e,n);return vs(i,i.next),vs(e,e.next)}function sm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(mr(n,e))return e;do{if(mr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Lf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);fa(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&rm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function rm(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function am(n,t,e,i){let s=n;do s.z===0&&(s.z=Xc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,om(s)}function om(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Xc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function lm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Lf(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function zr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Lf(n,t,e,i,s,r,a,o)}function cm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!hm(n,t)&&(fa(n,t)&&fa(t,n)&&um(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||mr(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function mr(n,t){return n.x===t.x&&n.y===t.y}function Df(n,t,e,i){let s=_o($e(n,t,e)),r=_o($e(n,t,i)),a=_o($e(e,i,n)),o=_o($e(e,i,t));return!!(s!==r&&a!==o||s===0&&xo(n,e,t)||r===0&&xo(n,i,t)||a===0&&xo(e,n,i)||o===0&&xo(e,t,i))}function xo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function _o(n){return n>0?1:n<0?-1:0}function hm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Df(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fa(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function um(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Nf(n,t){let e=qc(n.i,n.x,n.y),i=qc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Nu(n,t,e,i){let s=qc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function da(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function Uu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Fu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function pm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ou(s))s.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function vn(n){let t={};for(let e=0;e<n.length;e++){let i=Rs(n[e]);for(let s in i)t[s]=i[s]}return t}function Ou(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Eh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}function nr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function vo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Ff(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function _m(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function vm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ff(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=_m(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Bu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function zu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function Rh(n,t,e,i){let s=Cm(i);switch(e){case mh:return n*t;case hl:return n*t/s.components*s.byteLength;case ul:return n*t/s.components*s.byteLength;case as:return n*t*2/s.components*s.byteLength;case fl:return n*t*2/s.components*s.byteLength;case gh:return n*t*3/s.components*s.byteLength;case si:return n*t*4/s.components*s.byteLength;case dl:return n*t*4/s.components*s.byteLength;case Ma:case Sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ba:case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(n,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(n,8)*Math.max(t,8)/2;case _l:case vl:case Ml:case Sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yl:case wa:case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bl:case zl:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ea:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cm(n){switch(n){case Rn:case uh:return{byteLength:1,components:1};case Mr:case fh:case ii:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case ni:case ol:case qn:return{byteLength:4,components:1};case dh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Wu,Kc,Xu,bs,qu,_r,rs,mn,zn,Ts,vr,jc,Qc,th,Yu,ws,Zu,Ju,$u,Ku,ju,Qu,tf,ef,eh,nh,nf,sf,rf,af,of,lf,cf,hf,uf,To,wo,Eo,ar,Ao,Co,Ro,Po,il,ff,df,vi,ih,sh,rh,ah,oh,lh,ch,hh,Es,yr,sl,rl,An,di,Io,fn,pf,ya,yn,al,kn,Rn,uh,fh,Mr,ol,ni,qn,ii,ll,cl,As,dh,ph,mh,gh,si,Bi,Gi,hl,ul,as,fl,dl,Ma,Sa,ba,Ta,pl,ml,gl,xl,_l,vl,yl,Ml,Sl,wa,bl,Tl,wl,El,Al,Cl,Rl,Pl,Il,Ll,Dl,Nl,Ul,Fl,Ol,Bl,zl,kl,Gl,Vl,Ea,Hl,Xr,Lo,So,Gc,Vc,Hc,Wc,mf,Aa,gf,Vi,Te,qr,Yr,Fe,bo,xf,_f,vf,yf,xh,Mf,Sf,_h,vh,bf,yh,Wn,or,fu,lr,Af,pi,gn,du,Gr,cr,os,Dt,Nn,N,_c,pu,ue,vc,mu,gu,Ee,Xs,Do,wp,hr,Ep,Mc,Mn,Ze,No,Un,Jr,Uo,we,qs,Jn,Ap,Cp,Zi,ja,Ln,xu,_u,Fn,$r,Rp,vu,Ys,Ii,Qa,Dr,Pp,Ip,yu,Mu,Su,bu,Lp,Zs,Sc,_n,Fi,Dp,ur,Pf,Ji,to,se,xn,Kr,gs,$n,Li,Tc,Di,Js,$s,Tu,wc,Ec,Ac,Cc,Rc,Pc,Qi,mi,Ni,Kn,eo,Ks,js,Qs,$i,Ki,us,Nr,no,io,fs,nn,so,Np,Qn,jr,Qr,De,Up,Ur,Lc,ts,Fp,Hn,Dc,tr,Dn,Fr,un,Sn,Nc,Op,Bp,jn,zp,zi,Ui,Uc,ro,ao,Fo,Cn,wu,ds,oo,Eu,lo,co,ho,Fc,uo,Au,fo,be,ta,ea,er,Cu,mo,Ru,Gp,Or,Br,xs,ps,Vp,go,es,Pu,Oo,na,Oe,ki,ia,sa,bn,ra,gi,On,fr,Bo,Iu,Lu,Oc,Bc,zc,zo,aa,ko,oa,dr,la,ca,ha,Go,pr,_s,ti,Yc,ms,xi,dm,dn,pa,ma,ei,ga,Uf,gm,xm,Xn,Vo,tn,gr,Ho,Wo,ns,Xo,qo,Yo,Zo,Bn,is,Jo,$o,Ko,xa,ss,jo,Qo,Of,tl,xr,ys,kc,ku,Gu,el,yo,Mo,fi,_a,ji,Vu,Hu,pn,Ms,Zc,Ss,va,ir,sr,_i,nl,Ah,ym,Ch,Mm,Sm,bm,Tm,wm,Em,Am,Jc,Xe,Ov,$c,Ph=Ws(()=>{Wu=0,Kc=1,Xu=2,bs=1,qu=2,_r=3,rs=0,mn=1,zn=2,Ts=0,vr=1,jc=2,Qc=3,th=4,Yu=5,ws=100,Zu=101,Ju=102,$u=103,Ku=104,ju=200,Qu=201,tf=202,ef=203,eh=204,nh=205,nf=206,sf=207,rf=208,af=209,of=210,lf=211,cf=212,hf=213,uf=214,To=0,wo=1,Eo=2,ar=3,Ao=4,Co=5,Ro=6,Po=7,il=0,ff=1,df=2,vi=0,ih=1,sh=2,rh=3,ah=4,oh=5,lh=6,ch=7,hh=300,Es=301,yr=302,sl=303,rl=304,An=1e3,di=1001,Io=1002,fn=1003,pf=1004,ya=1005,yn=1006,al=1007,kn=1008,Rn=1009,uh=1010,fh=1011,Mr=1012,ol=1013,ni=1014,qn=1015,ii=1016,ll=1017,cl=1018,As=1020,dh=35902,ph=35899,mh=1021,gh=1022,si=1023,Bi=1026,Gi=1027,hl=1028,ul=1029,as=1030,fl=1031,dl=1033,Ma=33776,Sa=33777,ba=33778,Ta=33779,pl=35840,ml=35841,gl=35842,xl=35843,_l=36196,vl=37492,yl=37496,Ml=37488,Sl=37489,wa=37490,bl=37491,Tl=37808,wl=37809,El=37810,Al=37811,Cl=37812,Rl=37813,Pl=37814,Il=37815,Ll=37816,Dl=37817,Nl=37818,Ul=37819,Fl=37820,Ol=37821,Bl=36492,zl=36494,kl=36495,Gl=36283,Vl=36284,Ea=36285,Hl=36286,Xr=2300,Lo=2301,So=2302,Gc=2303,Vc=2400,Hc=2401,Wc=2402,mf=3200,Aa=0,gf=1,Vi="",Te="srgb",qr="srgb-linear",Yr="linear",Fe="srgb",bo=7680,xf=519,_f=512,vf=513,yf=514,xh=515,Mf=516,Sf=517,_h=518,vh=519,bf=35044,yh="300 es",Wn=2e3,or=2001;fu={},lr=null;Af={[To]:To,[Eo]:Ro,[Ao]:Ao,[ar]:Co,[wo]:wo,[Ro]:Eo,[Po]:Po,[Co]:ar},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],du=1234567,Gr=Math.PI/180,cr=180/Math.PI;os={DEG2RAD:Gr,RAD2DEG:cr,generateUUID:Cs,clamp:Se,euclideanModulo:Sh,mapLinear:cp,inverseLerp:hp,lerp:Vr,damp:up,pingpong:fp,smoothstep:dp,smootherstep:pp,randInt:mp,randFloat:gp,randFloatSpread:xp,seededRandom:_p,degToRad:vp,radToDeg:yp,isPowerOfTwo:Mp,ceilPowerOfTwo:Sp,floorPowerOfTwo:bh,setQuaternionFromProperEuler:bp,normalize:Rf,denormalize:Cf},Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],x=r[a+2],b=r[a+3];if(f!==b||l!==u||c!==d||h!==x){let p=l*u+c*d+h*x+f*b;p<0&&(u=-u,d=-d,x=-x,b=-b,p=-p);let m=1-o;if(p<.9995){let v=Math.acos(p),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+u*o,c=c*m+d*o,h=h*m+x*o,f=f*m+b*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+x*o,f=f*m+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*d-c*u,t[e+1]=l*x+h*u+c*f-o*d,t[e+2]=c*x+h*d+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new N,pu=new Nn,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],x=i[8],b=s[0],p=s[3],m=s[6],v=s[1],T=s[4],M=s[7],E=s[2],w=s[5],g=s[8];return r[0]=a*b+o*v+l*E,r[3]=a*p+o*T+l*w,r[6]=a*m+o*M+l*g,r[1]=c*b+h*v+f*E,r[4]=c*p+h*T+f*w,r[7]=c*m+h*M+f*g,r[2]=u*b+d*v+x*E,r[5]=u*p+d*T+x*w,r[8]=u*m+d*M+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,x=e*f+i*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=f*b,t[1]=(s*c-h*i)*b,t[2]=(o*i-s*a)*b,t[3]=u*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=d*b,t[7]=(i*l-c*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new ue,mu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee=Tp();Do=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xs===void 0&&(Xs=Zr("canvas")),Xs.width=t.width,Xs.height=t.height;let s=Xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Oi(e[i]/255)*255):e[i]=Oi(e[i]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wp=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Ep=0,Mc=new N,Mn=class n extends pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=di,s=di,r=yn,a=kn,o=si,l=Rn,c=n.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Cs(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case An:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case Io:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case An:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case Io:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=hh;Mn.DEFAULT_ANISOTROPY=1;Ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-b)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+b)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,M=(d+1)/2,E=(m+1)/2,w=(h+u)/4,g=(f+b)/4,S=(x+p)/4;return T>M&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=g/i):M>E?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-x)*(p-x)+(f-b)*(f-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(f-b)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends No{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Jr=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Uo=class extends Mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},we=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,x,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,x,b,p)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,x,b,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=x,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),a=1/qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,x=o*h,b=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+x*c,e[5]=u-b*c,e[9]=-o*l,e[2]=b-u*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,x=c*h,b=c*f;e[0]=u+b*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=b+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,x=c*h,b=c*f;e[0]=u-b*o,e[4]=-a*f,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,x=o*h,b=o*f;e[0]=l*h,e[4]=x*c-d,e[8]=u*c+b,e[1]=l*f,e[5]=b*c+u,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,x=o*l,b=o*c;e[0]=l*h,e[4]=b-u*f,e[8]=x*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+x,e[10]=u-b*f}else if(t.order==="XZY"){let u=a*l,d=a*c,x=o*l,b=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+b,e[5]=a*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=o*h,e[10]=b*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ap,t,Cp)}lookAt(t,e,i){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Zi.crossVectors(i,Ln),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Zi.crossVectors(i,Ln)),Zi.normalize(),ja.crossVectors(Ln,Zi),s[0]=Zi.x,s[4]=ja.x,s[8]=Ln.x,s[1]=Zi.y,s[5]=ja.y,s[9]=Ln.y,s[2]=Zi.z,s[6]=ja.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],x=i[2],b=i[6],p=i[10],m=i[14],v=i[3],T=i[7],M=i[11],E=i[15],w=s[0],g=s[4],S=s[8],A=s[12],P=s[1],I=s[5],O=s[9],X=s[13],L=s[2],W=s[6],J=s[10],$=s[14],ut=s[3],k=s[7],z=s[11],it=s[15];return r[0]=a*w+o*P+l*L+c*ut,r[4]=a*g+o*I+l*W+c*k,r[8]=a*S+o*O+l*J+c*z,r[12]=a*A+o*X+l*$+c*it,r[1]=h*w+f*P+u*L+d*ut,r[5]=h*g+f*I+u*W+d*k,r[9]=h*S+f*O+u*J+d*z,r[13]=h*A+f*X+u*$+d*it,r[2]=x*w+b*P+p*L+m*ut,r[6]=x*g+b*I+p*W+m*k,r[10]=x*S+b*O+p*J+m*z,r[14]=x*A+b*X+p*$+m*it,r[3]=v*w+T*P+M*L+E*ut,r[7]=v*g+T*I+M*W+E*k,r[11]=v*S+T*O+M*J+E*z,r[15]=v*A+T*X+M*$+E*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],b=t[7],p=t[11],m=t[15],v=l*d-c*u,T=o*d-c*f,M=o*u-l*f,E=a*d-c*h,w=a*u-l*h,g=a*f-o*h;return e*(b*v-p*T+m*M)-i*(x*v-p*E+m*w)+s*(x*T-b*E+m*g)-r*(x*M-b*w+p*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],b=t[13],p=t[14],m=t[15],v=e*o-i*a,T=e*l-s*a,M=e*c-r*a,E=i*l-s*o,w=i*c-r*o,g=s*c-r*l,S=h*b-f*x,A=h*p-u*x,P=h*m-d*x,I=f*p-u*b,O=f*m-d*b,X=u*m-d*p,L=v*X-T*O+M*I+E*P-w*A+g*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/L;return t[0]=(o*X-l*O+c*I)*W,t[1]=(s*O-i*X-r*I)*W,t[2]=(b*g-p*w+m*E)*W,t[3]=(u*w-f*g-d*E)*W,t[4]=(l*P-a*X-c*A)*W,t[5]=(e*X-s*P+r*A)*W,t[6]=(p*M-x*g-m*T)*W,t[7]=(h*g-u*M+d*T)*W,t[8]=(a*O-o*P+c*S)*W,t[9]=(i*P-e*O-r*S)*W,t[10]=(x*w-b*M+m*v)*W,t[11]=(f*M-h*w-d*v)*W,t[12]=(o*A-a*I-l*S)*W,t[13]=(e*I-i*A+s*S)*W,t[14]=(b*T-x*E-p*v)*W,t[15]=(h*E-f*T+u*v)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,x=r*f,b=a*h,p=a*f,m=o*f,v=l*c,T=l*h,M=l*f,E=i.x,w=i.y,g=i.z;return s[0]=(1-(b+m))*E,s[1]=(d+M)*E,s[2]=(x-T)*E,s[3]=0,s[4]=(d-M)*w,s[5]=(1-(u+m))*w,s[6]=(p+v)*w,s[7]=0,s[8]=(x+T)*g,s[9]=(p-v)*g,s[10]=(1-(u+b))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let c=1/a,h=1/o,f=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=f,Jn.elements[9]*=f,Jn.elements[10]*=f,e.setFromRotationMatrix(Jn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),x,b;if(l)x=r/(a-r),b=a*r/(a-r);else if(o===Wn)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===or)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Wn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),x,b;if(l)x=1/(a-r),b=a/(a-r);else if(o===Wn)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===or)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qs=new N,Jn=new we,Ap=new N(0,0,0),Cp=new N(1,1,1),Zi=new N,ja=new N,Ln=new N,xu=new we,_u=new Nn,Fn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _u.setFromEuler(this),this.setFromQuaternion(_u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";$r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rp=0,vu=new N,Ys=new Nn,Ii=new we,Qa=new N,Dr=new N,Pp=new N,Ip=new Nn,yu=new N(1,0,0),Mu=new N(0,1,0),Su=new N(0,0,1),bu={type:"added"},Lp={type:"removed"},Zs={type:"childadded",child:null},Sc={type:"childremoved",child:null},_n=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Fn,i=new Nn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new ue}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qa.copy(t):Qa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Dr,Qa,this.up):Ii.lookAt(Qa,Dr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Ii),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),Zs.child=t,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new N(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Fi=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dp={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let p=e.getJointPose(b,i),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},to={h:0,s:0,l:0};se=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Sh(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=bc(a,r,t+1/3),this.g=bc(a,r,t),this.b=bc(a,r,t-1/3)}return Ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Te){function i(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){let i=Pf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return Ee.workingToColorSpace(xn.copy(this),t),Math.round(Se(xn.r*255,0,255))*65536+Math.round(Se(xn.g*255,0,255))*256+Math.round(Se(xn.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(xn.copy(this),e);let i=xn.r,s=xn.g,r=xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=Te){Ee.workingToColorSpace(xn.copy(this),t);let e=xn.r,i=xn.g,s=xn.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(to);let i=Vr(Ji.h,to.h,e),s=Vr(Ji.s,to.s,e),r=Vr(Ji.l,to.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new se;se.NAMES=Pf;Kr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new se(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},gs=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new N,Li=new N,Tc=new N,Di=new N,Js=new N,$s=new N,Tu=new N,wc=new N,Ec=new N,Ac=new N,Cc=new Ze,Rc=new Ze,Pc=new Ze,Qi=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$n.subVectors(s,e),Li.subVectors(i,e),Tc.subVectors(t,e);let a=$n.dot($n),o=$n.dot(Li),l=$n.dot(Tc),c=Li.dot(Li),h=Li.dot(Tc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(a,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Cc.setScalar(0),Rc.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,i),Pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cc,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,i,s){return $n.subVectors(i,e),Li.subVectors(t,e),$n.cross(Li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),$n.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Js.subVectors(s,i),$s.subVectors(r,i),wc.subVectors(t,i);let l=Js.dot(wc),c=$s.dot(wc);if(l<=0&&c<=0)return e.copy(i);Ec.subVectors(t,s);let h=Js.dot(Ec),f=$s.dot(Ec);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(Js,a);Ac.subVectors(t,r);let d=Js.dot(Ac),x=$s.dot(Ac);if(x>=0&&d<=x)return e.copy(r);let b=d*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector($s,o);let p=h*x-d*f;if(p<=0&&f-h>=0&&d-x>=0)return Tu.subVectors(r,s),o=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(Tu,o);let m=1/(p+b+u);return a=b*m,o=u*m,e.copy(i).addScaledVector(Js,a).addScaledVector($s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),no.subVectors(this.max,Nr),Ks.subVectors(t.a,Nr),js.subVectors(t.b,Nr),Qs.subVectors(t.c,Nr),$i.subVectors(js,Ks),Ki.subVectors(Qs,js),us.subVectors(Ks,Qs);let e=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-us.z,us.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,us.z,0,-us.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-us.y,us.x,0];return!Ic(e,Ks,js,Qs,no)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,Ks,js,Qs,no))?!1:(io.crossVectors($i,Ki),e=[io.x,io.y,io.z],Ic(e,Ks,js,Qs,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new N,new N,new N,new N,new N,new N,new N,new N],Kn=new N,eo=new mi,Ks=new N,js=new N,Qs=new N,$i=new N,Ki=new N,us=new N,Nr=new N,no=new N,io=new N,fs=new N;nn=new N,so=new Dt,Np=0,Qn=class extends pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bf,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?Th(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rf(t,this.array)}},jr=class extends Qn{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Qr=class extends Qn{constructor(t,e,i){super(new Uint32Array(t),e,i)}},De=class extends Qn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Up=new mi,Ur=new N,Lc=new N,ts=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Up.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Lc)),this.expandByPoint(Ur.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fp=0,Hn=new we,Dc=new _n,tr=new N,Dn=new mi,Fr=new mi,un=new N,Sn=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(op(t)?Qr:jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ue().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new De(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Dn.min,Fr.min),Dn.expandByPoint(un),un.addVectors(Dn.max,Fr.max),Dn.expandByPoint(un)):(Dn.expandByPoint(Fr.min),Dn.expandByPoint(Fr.max))}Dn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)un.fromBufferAttribute(o,c),l&&(tr.fromBufferAttribute(t,c),un.add(tr)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Qn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new N,l[A]=new N;let h=new N,f=new N,u=new N,d=new Dt,x=new Dt,b=new Dt,p=new N,m=new N;function v(A,P,I){c[A]=c[P]=c[I]=1,h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,I),d.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),b.fromBufferAttribute(r,I),f.sub(h),u.sub(h),x.sub(d),b.sub(d);let O=1/(x.x*b.y-b.x*x.y);isFinite(O)&&(p.copy(f).multiplyScalar(b.y).addScaledVector(u,-x.y).multiplyScalar(O),m.copy(u).multiplyScalar(x.x).addScaledVector(f,-b.x).multiplyScalar(O),o[A].add(p),o[P].add(p),o[I].add(p),l[A].add(m),l[P].add(m),l[I].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let A=0,P=T.length;A<P;++A){let I=T[A],O=I.start,X=I.count;for(let L=O,W=O+X;L<W;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let M=new N,E=new N,w=new N,g=new N;function S(A){w.fromBufferAttribute(s,A),g.copy(w);let P=o[A];M.copy(P),M.sub(w.multiplyScalar(w.dot(P))).normalize(),E.crossVectors(g,P);let O=E.dot(l[A])<0?-1:1;a.setXYZW(A,M.x,M.y,M.z,O)}for(let A=0,P=i.count;A<P;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),b=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let m=0;m<h;m++)u[x++]=c[d++]}return new Qn(u,h,f)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nc=new N,Op=new N,Bp=new ue,jn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nc.subVectors(i,e).cross(Op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bp.getNormalMatrix(t),s=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zp=0,zi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=vr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=nh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bo,this.stencilZFail=bo,this.stencilZPass=bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ui=new N,Uc=new N,ro=new N,ao=new N,Fo=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Uc.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),l=-ao.dot(ro),c=ao.lengthSq(),h=Math.abs(1-a*a),f,u,d,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let b=1/h;f*=b,u*=b,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uc).addScaledVector(ro,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let i=Ui.dot(this.direction),s=Ui.dot(Ui)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,x=e.x-a.x,b=e.y-a.y,p=e.z-a.z,m=i.x-a.x,v=i.y-a.y,T=i.z-a.z,M=Math.abs(l),E=Math.abs(c),w=Math.abs(h),g,S,A,P,I,O,X,L,W,J,$,ut;if(M>=E&&M>=w?(A=l,O=f,W=x,ut=m,l>=0?(g=c,S=h,P=u,I=d,X=b,L=p,J=v,$=T):(g=h,S=c,P=d,I=u,X=p,L=b,J=T,$=v)):E>=w?(A=c,O=u,W=b,ut=v,c>=0?(g=h,S=l,P=d,I=f,X=p,L=x,J=T,$=m):(g=l,S=h,P=f,I=d,X=x,L=p,J=m,$=T)):(A=h,O=d,W=p,ut=T,h>=0?(g=l,S=c,P=f,I=u,X=x,L=b,J=m,$=v):(g=c,S=l,P=u,I=f,X=b,L=x,J=v,$=m)),A===0)return null;let k=g/A,z=S/A,it=1/A,j=P-k*O,Vt=I-z*O,U=X-k*W,nt=L-z*W,vt=J-k*ut,kt=$-z*ut,yt=vt*nt-kt*U,Mt=j*kt-Vt*vt,le=U*Vt-nt*j;if(s){if(yt<0||Mt<0||le<0)return null}else if((yt<0||Mt<0||le<0)&&(yt>0||Mt>0||le>0))return null;let st=yt+Mt+le;if(st===0)return null;let Yt=it*(yt*O+Mt*W+le*ut);return(st>0?Yt<0:Yt>0)?null:this.at(Yt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cn=class extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wu=new we,ds=new Fo,oo=new ts,Eu=new N,lo=new N,co=new N,ho=new N,Fc=new N,uo=new N,Au=new N,fo=new N,be=class extends _n{constructor(t=new Sn,e=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Fc.fromBufferAttribute(f,t),a?uo.addScaledVector(Fc,h):uo.addScaledVector(Fc.sub(e),h))}e.add(uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oo.copy(i.boundingSphere),oo.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(oo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(oo,Eu)===null||ds.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(wu.copy(r).invert(),ds.copy(t.ray).applyMatrix4(wu),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=u.length;x<b;x++){let p=u[x],m=a[p.materialIndex],v=Math.max(p.start,d.start),T=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,E=T;M<E;M+=3){let w=o.getX(M),g=o.getX(M+1),S=o.getX(M+2);s=po(this,m,t,i,c,h,f,w,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let p=x,m=b;p<m;p+=3){let v=o.getX(p),T=o.getX(p+1),M=o.getX(p+2);s=po(this,a,t,i,c,h,f,v,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,b=u.length;x<b;x++){let p=u[x],m=a[p.materialIndex],v=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=v,E=T;M<E;M+=3){let w=M,g=M+1,S=M+2;s=po(this,m,t,i,c,h,f,w,g,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let p=x,m=b;p<m;p+=3){let v=p,T=p+1,M=p+2;s=po(this,a,t,i,c,h,f,v,T,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};ta=class extends Mn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=fn,h=fn,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ea=class extends Qn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},er=new we,Cu=new we,mo=[],Ru=new mi,Gp=new we,Or=new be,Br=new ts,xs=class extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Gp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),Ru.copy(t.boundingBox).applyMatrix4(er),this.boundingBox.union(Ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,er),Br.copy(t.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Br.copy(this.boundingSphere),Br.applyMatrix4(i),t.ray.intersectsSphere(Br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,er),Cu.multiplyMatrices(i,er),Or.matrixWorld=Cu,Or.raycast(t,mo);for(let a=0,o=mo.length;a<o;a++){let l=mo[a];l.instanceId=r,l.object=this,e.push(l)}mo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(s*this.count),s,this.count,hl,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ps=new ts,Vp=new Dt(.5,.5),go=new N,es=class{constructor(t=new jn,e=new jn,i=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],b=r[9],p=r[10],m=r[11],v=r[12],T=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,m-x,E-v).normalize(),s[1].setComponents(c+a,d+h,m+x,E+v).normalize(),s[2].setComponents(c+o,d+f,m+b,E+T).normalize(),s[3].setComponents(c-o,d-f,m-b,E-T).normalize(),i)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,d-u,m-p,E-M).normalize();else if(s[4].setComponents(c-l,d-u,m-p,E-M).normalize(),e===Wn)s[5].setComponents(c+l,d+u,m+p,E+M).normalize();else if(e===or)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=Vp.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new we,Oo=class n{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new es),i[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new es),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},na=class extends Mn{constructor(t=[],e=Es,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Oe=class extends Mn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ki=class extends Mn{constructor(t,e,i=ni,s,r,a,o=fn,l=fn,c,h=Bi,f=1){if(h!==Bi&&h!==Gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ia=class extends ki{constructor(t,e=ni,i=Es,s,r,a=fn,o=fn,l,c=Bi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sa=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bn=class n extends Sn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2));function x(b,p,m,v,T,M,E,w,g,S,A){let P=M/g,I=E/S,O=M/2,X=E/2,L=w/2,W=g+1,J=S+1,$=0,ut=0,k=new N;for(let z=0;z<J;z++){let it=z*I-X;for(let j=0;j<W;j++){let Vt=j*P-O;k[b]=Vt*v,k[p]=it*T,k[m]=L,c.push(k.x,k.y,k.z),k[b]=0,k[p]=0,k[m]=w>0?1:-1,h.push(k.x,k.y,k.z),f.push(j/g),f.push(1-z/S),$+=1}}for(let z=0;z<S;z++)for(let it=0;it<g;it++){let j=u+it+W*z,Vt=u+it+W*(z+1),U=u+(it+1)+W*(z+1),nt=u+(it+1)+W*z;l.push(j,Vt,nt),l.push(Vt,U,nt),ut+=6}o.addGroup(d,ut,A),d+=ut,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ra=class n extends Sn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new Dt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(o,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class n extends Sn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,b=[],p=i/2,m=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function v(){let M=new N,E=new N,w=0,g=(e-t)/i;for(let S=0;S<=r;S++){let A=[],P=S/r,I=P*(e-t)+t;for(let O=0;O<=s;O++){let X=O/s,L=X*l+o,W=Math.sin(L),J=Math.cos(L);E.x=I*W,E.y=-P*i+p,E.z=I*J,f.push(E.x,E.y,E.z),M.set(W,g,J).normalize(),u.push(M.x,M.y,M.z),d.push(X,1-P),A.push(x++)}b.push(A)}for(let S=0;S<s;S++)for(let A=0;A<r;A++){let P=b[A][S],I=b[A+1][S],O=b[A+1][S+1],X=b[A][S+1];(t>0||A!==0)&&(h.push(P,I,X),w+=3),(e>0||A!==r-1)&&(h.push(I,O,X),w+=3)}c.addGroup(m,w,0),m+=w}function T(M){let E=x,w=new Dt,g=new N,S=0,A=M===!0?t:e,P=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*P,0),u.push(0,P,0),d.push(.5,.5),x++;let I=x;for(let O=0;O<=s;O++){let L=O/s*l+o,W=Math.cos(L),J=Math.sin(L);g.x=A*J,g.y=p*P,g.z=A*W,f.push(g.x,g.y,g.z),u.push(0,P,0),w.x=W*.5+.5,w.y=J*.5*P+.5,d.push(w.x,w.y),x++}for(let O=0;O<s;O++){let X=E+O,L=I+O;M===!0?h.push(L,L+1,X):h.push(L+1,L,X),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Dt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new we;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends On{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Dt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bo=class extends fr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Iu=new N,Lu=new N,Oc=new wh,Bc=new wh,zc=new wh,zo=class extends On{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),c=Lu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),b=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);b<1e-4&&(b=1),x<1e-4&&(x=b),p<1e-4&&(p=b),Oc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,x,b,p),Bc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,x,b,p),zc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,x,b,p)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Bc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),zc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Oc.calc(l),Bc.calc(l),zc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};aa=class extends On{constructor(t=new Dt,e=new Dt,i=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Wr(t,s.x,r.x,a.x,o.x),Wr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends On{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Wr(t,s.x,r.x,a.x,o.x),Wr(t,s.y,r.y,a.y,o.y),Wr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends On{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends On{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends On{constructor(t=new Dt,e=new Dt,i=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Dt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Hr(t,s.x,r.x,a.x),Hr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends On{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Hr(t,s.x,r.x,a.x),Hr(t,s.y,r.y,a.y),Hr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Du(o,l.x,c.x,h.x,f.x),Du(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:zo,CubicBezierCurve:aa,CubicBezierCurve3:ko,EllipseCurve:fr,LineCurve:oa,LineCurve3:dr,QuadraticBezierCurve:la,QuadraticBezierCurve3:ca,SplineCurve:ha}),pr=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Go[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_s=class extends pr{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new oa(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new la(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new aa(this.currentPoint.clone(),new Dt(t,e),new Dt(i,s),new Dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ha(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new fr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ti=class extends _s{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new _s().fromJSON(s))}return this}};Yc=class{static triangulate(t,e,i=2){return $p(t,e,i)}},ms=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Uu(t),Fu(i,t);let a=t.length;e.forEach(Uu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Fu(i,e[l]);let o=Yc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};xi=class n extends Sn{constructor(t=new ti([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:dm,T,M=!1,E,w,g,S;if(m){T=m.getSpacedPoints(h),M=!0,u=!1;let ot=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(h,ot),w=new N,g=new N,S=new N}u||(p=0,d=0,x=0,b=0);let A=o.extractPoints(c),P=A.shape,I=A.holes;if(!ms.isClockWise(P)){P=P.reverse();for(let ot=0,wt=I.length;ot<wt;ot++){let ft=I[ot];ms.isClockWise(ft)&&(I[ot]=ft.reverse())}}function X(ot){let ft=10000000000000001e-36,Gt=ot[0];for(let Pt=1;Pt<=ot.length;Pt++){let Qt=Pt%ot.length,Ht=ot[Qt],ce=Ht.x-Gt.x,me=Ht.y-Gt.y,xe=ce*ce+me*me,F=Math.max(Math.abs(Ht.x),Math.abs(Ht.y),Math.abs(Gt.x),Math.abs(Gt.y)),Pe=ft*F*F;if(xe<=Pe){ot.splice(Qt,1),Pt--;continue}Gt=Ht}}X(P),I.forEach(X);let L=I.length,W=P;for(let ot=0;ot<L;ot++){let wt=I[ot];P=P.concat(wt)}function J(ot,wt,ft){return wt||oe("ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(wt,ft)}let $=P.length;function ut(ot,wt,ft){let Gt,Pt,Qt,Ht=ot.x-wt.x,ce=ot.y-wt.y,me=ft.x-ot.x,xe=ft.y-ot.y,F=Ht*Ht+ce*ce,Pe=Ht*xe-ce*me;if(Math.abs(Pe)>Number.EPSILON){let he=Math.sqrt(F),Ie=Math.sqrt(me*me+xe*xe),St=wt.x-ce/he,ze=wt.y+Ht/he,Jt=ft.x-xe/Ie,jt=ft.y+me/Ie,C=((Jt-St)*xe-(jt-ze)*me)/(Ht*xe-ce*me);Gt=St+Ht*C-ot.x,Pt=ze+ce*C-ot.y;let y=Gt*Gt+Pt*Pt;if(y<=2)return new Dt(Gt,Pt);Qt=Math.sqrt(y/2)}else{let he=!1;Ht>Number.EPSILON?me>Number.EPSILON&&(he=!0):Ht<-Number.EPSILON?me<-Number.EPSILON&&(he=!0):Math.sign(ce)===Math.sign(xe)&&(he=!0),he?(Gt=-ce,Pt=Ht,Qt=Math.sqrt(F)):(Gt=Ht,Pt=ce,Qt=Math.sqrt(F/2))}return new Dt(Gt/Qt,Pt/Qt)}let k=[];for(let ot=0,wt=W.length,ft=wt-1,Gt=ot+1;ot<wt;ot++,ft++,Gt++)ft===wt&&(ft=0),Gt===wt&&(Gt=0),k[ot]=ut(W[ot],W[ft],W[Gt]);let z=[],it,j=k.concat();for(let ot=0,wt=L;ot<wt;ot++){let ft=I[ot];it=[];for(let Gt=0,Pt=ft.length,Qt=Pt-1,Ht=Gt+1;Gt<Pt;Gt++,Qt++,Ht++)Qt===Pt&&(Qt=0),Ht===Pt&&(Ht=0),it[Gt]=ut(ft[Gt],ft[Qt],ft[Ht]);z.push(it),j=j.concat(it)}let Vt;if(p===0)Vt=ms.triangulateShape(W,I);else{let ot=[],wt=[];for(let ft=0;ft<p;ft++){let Gt=ft/p,Pt=d*Math.cos(Gt*Math.PI/2),Qt=x*Math.sin(Gt*Math.PI/2)+b;for(let Ht=0,ce=W.length;Ht<ce;Ht++){let me=J(W[Ht],k[Ht],Qt);Mt(me.x,me.y,-Pt),Gt===0&&ot.push(me)}for(let Ht=0,ce=L;Ht<ce;Ht++){let me=I[Ht];it=z[Ht];let xe=[];for(let F=0,Pe=me.length;F<Pe;F++){let he=J(me[F],it[F],Qt);Mt(he.x,he.y,-Pt),Gt===0&&xe.push(he)}Gt===0&&wt.push(xe)}}Vt=ms.triangulateShape(ot,wt)}let U=Vt.length,nt=x+b;for(let ot=0;ot<$;ot++){let wt=u?J(P[ot],j[ot],nt):P[ot];M?(g.copy(E.normals[0]).multiplyScalar(wt.x),w.copy(E.binormals[0]).multiplyScalar(wt.y),S.copy(T[0]).add(g).add(w),Mt(S.x,S.y,S.z)):Mt(wt.x,wt.y,0)}for(let ot=1;ot<=h;ot++)for(let wt=0;wt<$;wt++){let ft=u?J(P[wt],j[wt],nt):P[wt];M?(g.copy(E.normals[ot]).multiplyScalar(ft.x),w.copy(E.binormals[ot]).multiplyScalar(ft.y),S.copy(T[ot]).add(g).add(w),Mt(S.x,S.y,S.z)):Mt(ft.x,ft.y,f/h*ot)}for(let ot=p-1;ot>=0;ot--){let wt=ot/p,ft=d*Math.cos(wt*Math.PI/2),Gt=x*Math.sin(wt*Math.PI/2)+b;for(let Pt=0,Qt=W.length;Pt<Qt;Pt++){let Ht=J(W[Pt],k[Pt],Gt);Mt(Ht.x,Ht.y,f+ft)}for(let Pt=0,Qt=I.length;Pt<Qt;Pt++){let Ht=I[Pt];it=z[Pt];for(let ce=0,me=Ht.length;ce<me;ce++){let xe=J(Ht[ce],it[ce],Gt);M?Mt(xe.x,xe.y+T[h-1].y,T[h-1].x+ft):Mt(xe.x,xe.y,f+ft)}}}vt(),kt();function vt(){let ot=s.length/3;if(u){let wt=0,ft=$*wt;for(let Gt=0;Gt<U;Gt++){let Pt=Vt[Gt];le(Pt[2]+ft,Pt[1]+ft,Pt[0]+ft)}wt=h+p*2,ft=$*wt;for(let Gt=0;Gt<U;Gt++){let Pt=Vt[Gt];le(Pt[0]+ft,Pt[1]+ft,Pt[2]+ft)}}else{for(let wt=0;wt<U;wt++){let ft=Vt[wt];le(ft[2],ft[1],ft[0])}for(let wt=0;wt<U;wt++){let ft=Vt[wt];le(ft[0]+$*h,ft[1]+$*h,ft[2]+$*h)}}i.addGroup(ot,s.length/3-ot,0)}function kt(){let ot=s.length/3,wt=0;yt(W,wt),wt+=W.length;for(let ft=0,Gt=I.length;ft<Gt;ft++){let Pt=I[ft];yt(Pt,wt),wt+=Pt.length}i.addGroup(ot,s.length/3-ot,1)}function yt(ot,wt){let ft=ot.length;for(;--ft>=0;){let Gt=ft,Pt=ft-1;Pt<0&&(Pt=ot.length-1);for(let Qt=0,Ht=h+p*2;Qt<Ht;Qt++){let ce=$*Qt,me=$*(Qt+1),xe=wt+Gt+ce,F=wt+Pt+ce,Pe=wt+Pt+me,he=wt+Gt+me;st(xe,F,Pe,he)}}}function Mt(ot,wt,ft){l.push(ot),l.push(wt),l.push(ft)}function le(ot,wt,ft){Yt(ot),Yt(wt),Yt(ft);let Gt=s.length/3,Pt=v.generateTopUV(i,s,Gt-3,Gt-2,Gt-1);ee(Pt[0]),ee(Pt[1]),ee(Pt[2])}function st(ot,wt,ft,Gt){Yt(ot),Yt(wt),Yt(Gt),Yt(wt),Yt(ft),Yt(Gt);let Pt=s.length/3,Qt=v.generateSideWallUV(i,s,Pt-6,Pt-3,Pt-2,Pt-1);ee(Qt[0]),ee(Qt[1]),ee(Qt[3]),ee(Qt[1]),ee(Qt[2]),ee(Qt[3])}function Yt(ot){s.push(l[ot*3+0]),s.push(l[ot*3+1]),s.push(l[ot*3+2])}function ee(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return pm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Go[s.type]().fromJSON(s)),new n(i,t.options)}},dm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Dt(r,a),new Dt(o,l),new Dt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],x=t[s*3+2],b=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Dt(a,1-l),new Dt(c,1-f),new Dt(u,1-x),new Dt(b,1-m)]:[new Dt(o,1-l),new Dt(h,1-f),new Dt(d,1-x),new Dt(p,1-m)]}};dn=class n extends Sn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],x=[],b=[],p=[];for(let m=0;m<h;m++){let v=m*u-a;for(let T=0;T<c;T++){let M=T*f-r;x.push(M,-v,0),b.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,M=v+c*(m+1),E=v+1+c*(m+1),w=v+1+c*m;d.push(T,M,w),d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new De(x,3)),this.setAttribute("normal",new De(b,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},pa=class n extends Sn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new N,x=new Dt;for(let b=0;b<=s;b++){for(let p=0;p<=i;p++){let m=r+p/i*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}f+=u}for(let b=0;b<s;b++){let p=b*(i+1);for(let m=0;m<i;m++){let v=m+p,T=v,M=v+i+1,E=v+i+2,w=v+1;o.push(T,M,w),o.push(M,E,w)}}this.setIndex(o),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ma=class n extends Sn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,u=new N,d=[],x=[],b=[],p=[];for(let m=0;m<=i;m++){let v=[],T=m/i,M=a+T*o,E=t*Math.cos(M),w=Math.sqrt(t*t-E*E),g=0;m===0&&a===0?g=.5/e:m===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let A=S/e,P=s+A*r;f.x=-w*Math.cos(P),f.y=E,f.z=w*Math.sin(P),x.push(f.x,f.y,f.z),u.copy(f).normalize(),b.push(u.x,u.y,u.z),p.push(A+g,1-T),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let T=h[m][v+1],M=h[m][v],E=h[m+1][v],w=h[m+1][v+1];(m!==0||a>0)&&d.push(T,M,w),(m!==i-1||l<Math.PI)&&d.push(M,E,w)}this.setIndex(d),this.setAttribute("position",new De(x,3)),this.setAttribute("normal",new De(b,3)),this.setAttribute("uv",new De(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ei=class n extends Sn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new N,d=new N,x=new N;for(let b=0;b<=i;b++){let p=a+b/i*o;for(let m=0;m<=s;m++){let v=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),x.subVectors(d,u).normalize(),h.push(x.x,x.y,x.z),f.push(m/s),f.push(b/i)}}for(let b=1;b<=i;b++)for(let p=1;p<=s;p++){let m=(s+1)*b+p-1,v=(s+1)*(b-1)+p-1,T=(s+1)*(b-1)+p,M=(s+1)*b+p;l.push(m,v,M),l.push(v,T,M)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ga=class n extends Sn{constructor(t=new ca(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Dt,h=new N,f=[],u=[],d=[],x=[];b(),this.setIndex(x),this.setAttribute("position",new De(f,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(d,2));function b(){for(let T=0;T<e;T++)p(T);p(r===!1?e:0),v(),m()}function p(T){h=t.getPointAt(T/e,h);let M=a.normals[T],E=a.binormals[T];for(let w=0;w<=s;w++){let g=w/s*Math.PI*2,S=Math.sin(g),A=-Math.cos(g);l.x=A*M.x+S*E.x,l.y=A*M.y+S*E.y,l.z=A*M.z+S*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=e;T++)for(let M=1;M<=s;M++){let E=(s+1)*(T-1)+(M-1),w=(s+1)*T+(M-1),g=(s+1)*T+M,S=(s+1)*(T-1)+M;x.push(E,w,S),x.push(w,g,S)}}function v(){for(let T=0;T<=e;T++)for(let M=0;M<=s;M++)c.x=T/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Go[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Uf={clone:Rs,merge:vn},gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gm,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=mm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new se().setHex(s.value);break;case"v2":this.uniforms[i].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vo=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},gr=class extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ho=class extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wo=class extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xo=class extends ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hc:r=t,o=2*e-i;break;case Wc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:a=t,l=2*i-e;break;case Wc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),b=x*x,p=b*x,m=-u*p+2*u*b-u*x,v=(1+u)*p+(-1.5-2*u)*b+(-.5+u)*x+1,T=(-1-d)*p+(1.5+d)*b+.5*x,M=d*p-d*b;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+v*a[c+E]+T*a[l+E]+M*a[f+E];return r}},qo=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Yo=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zo=class extends ns{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(i-e)/(s-e),b=1-x;for(let p=0;p!==o;++p)r[p]=a[c+p]*b+a[l+p]*x;return r}let u=o*2,d=t-1;for(let x=0;x!==o;++x){let b=a[c+x],p=a[l+x],m=d*u+x*2,v=f[m],T=f[m+1],M=t*u+x*2,E=h[M],w=h[M+1],g=vm(i,e,v,E,s);r[x]=Ff(g,b,T,w,p)}return r}};Bn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=nr(e,this.TimeBufferType),this.values=nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:nr(t.times,Array),values:nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),vo(t.settings)&&(i.settings={inTangents:nr(t.settings.inTangents,Array),outTangents:nr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case Gc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ne("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;vo(this.settings)&&(Bu(this.settings.inTangents,t),Bu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;vo(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){oe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&lp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){oe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let x=0;x!==i;++x){let b=e[f+x];if(b!==e[u+x]||b!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,vo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Lo;is=class extends Bn{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Xr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;Jo=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};Jo.prototype.ValueTypeName="color";$o=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};$o.prototype.ValueTypeName="number";Ko=class extends ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ko(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;ss=class extends Bn{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Xr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;jo=class extends Bn{constructor(t,e,i,s){super(t,e,i,s)}};jo.prototype.ValueTypeName="vector";Qo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new Qo,tl=class{constructor(t){this.manager=t!==void 0?t:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";xr=class extends _n{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ys=class extends xr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},kc=new we,ku=new N,Gu=new N,el=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(ku),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(kc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},yo=new N,Mo=new Nn,fi=new N,_a=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(yo,Mo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Mo,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(yo,Mo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,Mo,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new N,Vu=new Dt,Hu=new Dt,pn=class extends _a{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Hu),e.subVectors(Hu,Vu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=class extends _a{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zc=class extends el{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends xr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Zc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},va=class extends xr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},ir=-90,sr=1,_i=class extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new pn(ir,sr,t,e);r.layers=this.layers,this.add(r);let a=new pn(ir,sr,t,e);a.layers=this.layers,this.add(a);let o=new pn(ir,sr,t,e);o.layers=this.layers,this.add(o);let l=new pn(ir,sr,t,e);l.layers=this.layers,this.add(l);let c=new pn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},nl=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ah="\\[\\]\\.:\\/",ym=new RegExp("["+Ah+"]","g"),Ch="[^"+Ah+"]",Mm="[^"+Ah.replace("\\.","")+"]",Sm=/((?:WC+[\/:])*)/.source.replace("WC",Ch),bm=/(WCOD+)?/.source.replace("WCOD",Mm),Tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),Em=new RegExp("^"+Sm+bm+Tm+wm+"$"),Am=["material","materials","bones","map"],Jc=class{constructor(t,e,i){let s=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(t){let e=Em.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Am.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Jc;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Ov=new Float32Array(1),$c=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function rd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Pm(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],b=f[d];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++u,f[u]=b)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let b=f[d];n.bufferSubData(c,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function ux(n,t,e,i,s,r){let a=new se(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let M=v.backgroundBlurriness>0;T=t.get(T,M)}return T}function x(v){let T=!1,M=d(v);M===null?p(a,o):M&&M.isColor&&(p(M,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(v,T){let M=d(T);M&&M.isCubeTexture?(c===void 0&&(c=new be(new bn(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Rs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hx.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ad),c.material.toneMapped=Ee.getTransfer(M.colorSpace)!==Fe,(h!==M||f!==M.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new be(new dn(2,2),new Xn({name:"BackgroundMaterial",uniforms:Rs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(M.colorSpace)!==Fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,T){v.getRGB(Wl,Eh(n)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,T,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,p(a,o)},render:x,addToRenderList:b,dispose:m}}function fx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(I,O,X,L,W){let J=!1,$=f(I,L,X,O);r!==$&&(r=$,c(r.object)),J=d(I,L,X,W),J&&x(I,L,X,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(I,O,X,L),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,O,X,L){let W=L.wireframe===!0,J=i[O.id];J===void 0&&(J={},i[O.id]=J);let $=I.isInstancedMesh===!0?I.id:0,ut=J[$];ut===void 0&&(ut={},J[$]=ut);let k=ut[X.id];k===void 0&&(k={},ut[X.id]=k);let z=k[W];return z===void 0&&(z=u(l()),k[W]=z),z}function u(I){let O=[],X=[],L=[];for(let W=0;W<e;W++)O[W]=0,X[W]=0,L[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,O,X,L){let W=r.attributes,J=O.attributes,$=0,ut=X.getAttributes();for(let k in ut)if(ut[k].location>=0){let it=W[k],j=J[k];if(j===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),it===void 0||it.attribute!==j||j&&it.data!==j.data)return!0;$++}return r.attributesNum!==$||r.index!==L}function x(I,O,X,L){let W={},J=O.attributes,$=0,ut=X.getAttributes();for(let k in ut)if(ut[k].location>=0){let it=J[k];it===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(it=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(it=I.instanceColor));let j={};j.attribute=it,it&&it.data&&(j.data=it.data),W[k]=j,$++}r.attributes=W,r.attributesNum=$,r.index=L}function b(){let I=r.newAttributes;for(let O=0,X=I.length;O<X;O++)I[O]=0}function p(I){m(I,0)}function m(I,O){let X=r.newAttributes,L=r.enabledAttributes,W=r.attributeDivisors;X[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),W[I]!==O&&(n.vertexAttribDivisor(I,O),W[I]=O)}function v(){let I=r.newAttributes,O=r.enabledAttributes;for(let X=0,L=O.length;X<L;X++)O[X]!==I[X]&&(n.disableVertexAttribArray(X),O[X]=0)}function T(I,O,X,L,W,J,$){$===!0?n.vertexAttribIPointer(I,O,X,W,J):n.vertexAttribPointer(I,O,X,L,W,J)}function M(I,O,X,L){b();let W=L.attributes,J=X.getAttributes(),$=O.defaultAttributeValues;for(let ut in J){let k=J[ut];if(k.location>=0){let z=W[ut];if(z===void 0&&(ut==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),ut==="instanceColor"&&I.instanceColor&&(z=I.instanceColor)),z!==void 0){let it=z.normalized,j=z.itemSize,Vt=t.get(z);if(Vt===void 0)continue;let U=Vt.buffer,nt=Vt.type,vt=Vt.bytesPerElement,kt=nt===n.INT||nt===n.UNSIGNED_INT||z.gpuType===ol;if(z.isInterleavedBufferAttribute){let yt=z.data,Mt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,le=z.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)m(k.location+st,yt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let st=0;st<k.locationSize;st++)p(k.location+st);n.bindBuffer(n.ARRAY_BUFFER,U);for(let st=0;st<k.locationSize;st++)T(k.location+st,j/k.locationSize,nt,it,Mt*vt,(le+j/k.locationSize*st)*vt,kt)}else{if(z.isInstancedBufferAttribute){for(let yt=0;yt<k.locationSize;yt++)m(k.location+yt,z.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let yt=0;yt<k.locationSize;yt++)p(k.location+yt);n.bindBuffer(n.ARRAY_BUFFER,U);for(let yt=0;yt<k.locationSize;yt++)T(k.location+yt,j/k.locationSize,nt,it,j*vt,j/k.locationSize*yt*vt,kt)}}else if($!==void 0){let it=$[ut];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(k.location,it);break;case 3:n.vertexAttrib3fv(k.location,it);break;case 4:n.vertexAttrib4fv(k.location,it);break;default:n.vertexAttrib1fv(k.location,it)}}}}v()}function E(){A();for(let I in i){let O=i[I];for(let X in O){let L=O[X];for(let W in L){let J=L[W];for(let $ in J)h(J[$].object),delete J[$];delete L[W]}}delete i[I]}}function w(I){if(i[I.id]===void 0)return;let O=i[I.id];for(let X in O){let L=O[X];for(let W in L){let J=L[W];for(let $ in J)h(J[$].object),delete J[$];delete L[W]}}delete i[I.id]}function g(I){for(let O in i){let X=i[O];for(let L in X){let W=X[L];if(W[I.id]===void 0)continue;let J=W[I.id];for(let $ in J)h(J[$].object),delete J[$];delete W[I.id]}}}function S(I){for(let O in i){let X=i[O],L=I.isInstancedMesh===!0?I.id:0,W=X[L];if(W!==void 0){for(let J in W){let $=W[J];for(let ut in $)h($[ut].object),delete $[ut];delete W[J]}delete X[L],Object.keys(X).length===0&&delete i[O]}}}function A(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:p,disableUnusedAttributes:v}}function dx(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function px(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==si&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let S=g===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Rn&&g!==qn&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:E,samples:w}}function mx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new jn,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,b=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let v=r?0:i,T=v*4,M=m.clippingState||null;l.value=M,M=h(x,u,T,d);for(let E=0;E!==T;++E)M[E]=e[E];m.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,x){let b=f!==null?f.length:0,p=null;if(b!==0){if(p=l.value,x!==!0||p===null){let m=d+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,M=d;T!==b;++T,M+=4)a.copy(f[T]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,p}}function zf(n,t,e){return new Hi(n,{minFilter:kn,generateMipmaps:t,type:ii,colorSpace:qr,depthBuffer:e})}function Pa(n,t,e){return new Xn({name:n,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:mn,blending:Ts,depthTest:!1,depthWrite:!1})}function Mx(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${od}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sx(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ld}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bx(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function kf(){return Pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gf(){return Pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===sl||d===rl)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let b=new Hi(x.height);return b.fromEquirectangularTexture(n,u),t.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===sl||d===rl,b=d===Es||d===yr;if(x||b){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new ql(n)),p=x?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return x&&v&&v.height>0||b&&v&&l(v)?(i===null&&(i=new ql(n)),p=x?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,d){return d===sl?u.mapping=Es:d===rl&&(u.mapping=yr),u}function l(u){let d=0,x=6;for(let b=0;b<x;b++)u[b]!==void 0&&d++;return d===x}function c(u){let d=u.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function wx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&kr("WebGLRenderer: "+i+" extension not supported."),s}}}function Ex(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(t.remove(b),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(x){let b=x.attributes;for(let p in b)t.update(b[p],n.ARRAY_BUFFER)}function f(x){let b=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let v=b!==null?b.array.length:p.array.length/3-1,T=p.count>=65535?Qr:jr,M=new T(Math.ceil(v/3)*6,1),E=M.array;if(b!==null){let g=b.array;m=b.version;for(let S=0,A=0;S<v;S+=3){let P=g[S+0],I=g[S+1],O=g[S+2];E[A++]=P,E[A++]=I,E[A++]=I,E[A++]=O,E[A++]=O,E[A++]=P}}else{m=p.version;for(let g=0,S=0;g<v;g+=3){let A=g+0,P=g+1,I=g+2;E[S++]=A,E[S++]=P,E[S++]=P,E[S++]=I,E[S++]=I,E[S++]=A}}M.version=m;let w=r.get(x);w&&t.remove(w),r.set(x,M)}function u(x){let b=r.get(x);if(b){let p=x.index;p!==null&&b.version<p.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let b=s[x].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Ax(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let b=0;for(let p=0;p<d;p++)b+=u[p];e.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Cx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:oe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Rx(n,t,e){let i=new WeakMap,s=new Ze;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let A=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),b===!0&&(T=3);let M=o.attributes.position.count*T,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*E*4*f),g=new Jr(w,M,E,f);g.type=qn,g.needsUpdate=!0;let S=T*4;for(let P=0;P<f;P++){let I=p[P],O=m[P],X=v[P],L=M*E*4*P;for(let W=0;W<I.count;W++){let J=W*S;d===!0&&(s.fromBufferAttribute(I,W),w[L+J+0]=s.x,w[L+J+1]=s.y,w[L+J+2]=s.z,w[L+J+3]=0),x===!0&&(s.fromBufferAttribute(O,W),w[L+J+4]=s.x,w[L+J+5]=s.y,w[L+J+6]=s.z,w[L+J+7]=0),b===!0&&(s.fromBufferAttribute(X,W),w[L+J+8]=s.x,w[L+J+9]=s.y,w[L+J+10]=s.z,w[L+J+11]=X.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Dt(M,E)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Px(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function Lx(n,t,e,i,s,r){let a=new Un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Sn;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let f=new Vo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new be(h,f),d=new Ms(-1,1,1,-1,0,1),x=null,b=null,p=!1,m,v=null,T=[],M=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let g=0;g<T.length;g++){let S=T[g];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){T=E,M=T.length>0&&T[0].isRenderPass===!0;let w=a.width,g=a.height;T.length>0&&o===null&&(o=new Un(w,g,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new Un(w,g,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&T.some(A=>A.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ki(w,g),r===!0&&(c.format=Gi,c.type=As)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let A=0;A<T.length;A++){let P=T[A];P.setSize&&P.setSize(w,g),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,w){if(p||E.toneMapping===vi&&T.length===0)return!1;if(v=w,w!==null){let g=w.width,S=w.height;(a.width!==g||a.height!==S)&&this.setSize(g,S)}return M===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=vi,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=m,p=!0;let g=a,S=o;for(let A=0;A<T.length;A++){let P=T[A];P.enabled!==!1&&(P.render(E,S,g,w),P.needsSwap!==!1&&(g=S,S=S===o?l:o))}if(x!==E.outputColorSpace||b!==E.toneMapping){x=E.outputColorSpace,b=E.toneMapping,f.defines={},Ee.getTransfer(x)===Fe&&(f.defines.SRGB_TRANSFER="");let A=Ix[b];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(v),E.render(u,d),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function br(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function an(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function on(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zl(n,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Dx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2fv(this.addr,t),on(e,t)}}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;n.uniform3fv(this.addr,t),on(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4fv(this.addr,t),on(e,t)}}function Ox(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(an(e,i))return;qf.set(i),n.uniformMatrix2fv(this.addr,!1,qf),on(e,i)}}function Bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(an(e,i))return;Xf.set(i),n.uniformMatrix3fv(this.addr,!1,Xf),on(e,i)}}function zx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(an(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(an(e,i))return;Wf.set(i),n.uniformMatrix4fv(this.addr,!1,Wf),on(e,i)}}function kx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2iv(this.addr,t),on(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3iv(this.addr,t),on(e,t)}}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4iv(this.addr,t),on(e,t)}}function Wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;n.uniform2uiv(this.addr,t),on(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;n.uniform3uiv(this.addr,t),on(e,t)}}function Yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;n.uniform4uiv(this.addr,t),on(e,t)}}function Jl(n){return n.version===0&&(n.compareFunction=vh,n.needsUpdate=!0),n}function Zx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Jl(hd):r=cd,e.setTexture2D(t||r,s)}function Jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||dd,s)}function $x(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Jl(ud):r=pd,e.setTextureCube(t||r,s)}function Kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||fd,s)}function jx(n){switch(n){case 5126:return Dx;case 35664:return Nx;case 35665:return Ux;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Gx;case 35668:case 35672:return Vx;case 35669:case 35673:return Hx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Kx}}function Qx(n,t){n.uniform1fv(this.addr,t)}function t_(n,t){let e=br(t,this.size,2);n.uniform2fv(this.addr,e)}function e_(n,t){let e=br(t,this.size,3);n.uniform3fv(this.addr,e)}function n_(n,t){let e=br(t,this.size,4);n.uniform4fv(this.addr,e)}function i_(n,t){let e=br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function s_(n,t){let e=br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function r_(n,t){let e=br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function a_(n,t){n.uniform1iv(this.addr,t)}function o_(n,t){n.uniform2iv(this.addr,t)}function l_(n,t){n.uniform3iv(this.addr,t)}function c_(n,t){n.uniform4iv(this.addr,t)}function h_(n,t){n.uniform1uiv(this.addr,t)}function u_(n,t){n.uniform2uiv(this.addr,t)}function f_(n,t){n.uniform3uiv(this.addr,t)}function d_(n,t){n.uniform4uiv(this.addr,t)}function p_(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Jl(hd):a=cd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function m_(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dd,r[a])}function g_(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Jl(ud):a=pd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function x_(n,t,e){let i=this.cache,s=t.length,r=Zl(e,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fd,r[a])}function __(n){switch(n){case 5126:return Qx;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return x_}}function Yf(n,t){n.seq.push(t),n.map[t.id]=t}function v_(n,t,e){let i=n.name,s=i.length;for(Ih.lastIndex=0;;){let r=Ih.exec(i),a=Ih.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yf(e,c===void 0?new Dh(o,n,t):new Nh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Uh(o),Yf(e,f)),e=f}}}function Zf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function S_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function b_(n){Ee._getMatrix(Jf,Ee.workingColorSpace,n);let t=`mat3( ${Jf.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case Yr:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function $f(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+S_(n.getShaderSource(t),o)}else return r}function T_(n,t){let e=b_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function E_(n,t){let e=w_[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function A_(){Ee.getLuminanceCoefficients(Xl);let n=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function C_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function R_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function P_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ra(n){return n!==""}function Kf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Fh(n){return n.replace(I_,L_)}function L_(n,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fh(e)}function Qf(n){return n.replace(D_,N_)}function N_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function F_(n){return U_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function B_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":O_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function k_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":z_[n.combine]||"ENVMAP_BLENDING_NONE"}function G_(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=F_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=B_(e),f=k_(e),u=C_(e),d=R_(r),x=s.createProgram(),b,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ra).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ra).join(`
`),p.length>0&&(p+=`
`)):(b=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),p=[td(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?ge.tonemapping_pars_fragment:"",e.toneMapping!==vi?E_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,T_("linearToOutputTexel",e.outputColorSpace),A_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),a=Fh(a),a=Kf(a,e),a=jf(a,e),o=Fh(o),o=Kf(o,e),o=jf(o,e),a=Qf(a),o=Qf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+b+a,T=m+p+o,M=Zf(s,s.VERTEX_SHADER,v),E=Zf(s,s.FRAGMENT_SHADER,T);s.attachShader(x,M),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(P){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(M)||"",X=s.getShaderInfoLog(E)||"",L=I.trim(),W=O.trim(),J=X.trim(),$=!0,ut=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,E);else{let k=$f(s,M,"vertex"),z=$f(s,E,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+k+`
`+z)}else L!==""?ne("WebGLProgram: Program Info Log:",L):(W===""||J==="")&&(ut=!1);ut&&(P.diagnostics={runnable:$,programLog:L,vertexShader:{log:W,prefix:b},fragmentShader:{log:J,prefix:p}})}s.deleteShader(M),s.deleteShader(E),g=new Sr(s,x),S=P_(s,x)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,y_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}function H_(n){return n===as||n===wa||n===Ea}function W_(n,t,e,i,s,r){let a=new $r,o=new Oh,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,S,A,P,I,O){let X=P.fog,L=I.geometry,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,$=t.get(g.envMap||W,J),ut=u[g.type],k=i.precision;g.precision!==null&&(k=i.getMaxPrecision(g.precision),k!==g.precision&&ne("WebGLProgram.getParameters:",g.precision,"not supported, using",k,"instead."));let z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,it=z!==void 0?z.length:0,j=0;L.morphAttributes.position!==void 0&&(j=1),L.morphAttributes.normal!==void 0&&(j=2),L.morphAttributes.color!==void 0&&(j=3);let Vt,U,nt,vt;if(ut){let Ut=Mi[ut];Vt=Ut.vertexShader,U=Ut.fragmentShader}else{Vt=g.vertexShader,U=g.fragmentShader;let Ut=o.getVertexShaderStage(g),_e=o.getFragmentShaderStage(g);o.update(g,Ut,_e),nt=Ut.id,vt=_e.id}let kt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Mt=I.isInstancedMesh===!0,le=I.isBatchedMesh===!0,st=!!g.map,Yt=!!g.matcap,ee=!!$,ot=ee&&$.isPMREMTexture===!0,wt=!!g.aoMap,ft=!!g.lightMap,Gt=!!g.bumpMap&&g.wireframe===!1,Pt=!!g.normalMap,Qt=!!g.displacementMap,Ht=!!g.emissiveMap,ce=!!g.metalnessMap,me=!!g.roughnessMap,xe=g.anisotropy>0,F=g.clearcoat>0,Pe=g.diffuseRoughness>0,he=g.dispersion>0,Ie=g.retroreflectivity>0,St=g.iridescence>0,ze=g.sheen>0,Jt=g.transmission>0,jt=xe&&!!g.anisotropyMap,C=F&&!!g.clearcoatMap,y=F&&!!g.clearcoatNormalMap,H=F&&!!g.clearcoatRoughnessMap,dt=Pe&&!!g.diffuseRoughnessMap,rt=St&&!!g.iridescenceMap,xt=St&&!!g.iridescenceThicknessMap,Ct=ze&&!!g.sheenColorMap,tt=ze&&!!g.sheenRoughnessMap,Q=!!g.specularMap,Rt=!!g.specularColorMap,D=!!g.specularIntensityMap,et=Jt&&!!g.transmissionMap,K=Jt&&!!g.thicknessMap,Et=!!g.gradientMap,pt=!!g.alphaMap,At=g.alphaTest>0,qt=!!g.alphaHash,ie=!!g.extensions,gt=vi;g.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let $t=ot?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,re={shaderID:ut,shaderType:g.type,shaderName:g.name,vertexShader:Vt,fragmentShader:U,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:vt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:k,batching:le,batchingColor:le&&I._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&I.instanceColor!==null,instancingMorph:Mt&&I.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:st,matcap:Yt,envMap:ee,envMapMode:ee&&$.mapping,envMapPMREM:ot,envMapMaxLod:ot?$t.length-1:null,envMapSize:ot?$t[0].width:null,aoMap:wt,lightMap:ft,bumpMap:Gt,normalMap:Pt,displacementMap:Qt,emissiveMap:Ht,normalMapObjectSpace:Pt&&g.normalMapType===gf,normalMapTangentSpace:Pt&&g.normalMapType===Aa,packedNormalMap:Pt&&g.normalMapType===Aa&&H_(g.normalMap.format),metalnessMap:ce,roughnessMap:me,anisotropy:xe,anisotropyMap:jt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:Pe,diffuseRoughnessMap:dt,dispersion:he,retroreflection:Ie,iridescence:St,iridescenceMap:rt,iridescenceThicknessMap:xt,sheen:ze,sheenColorMap:Ct,sheenRoughnessMap:tt,specularMap:Q,specularColorMap:Rt,specularIntensityMap:D,transmission:Jt,transmissionMap:et,thicknessMap:K,gradientMap:Et,opaque:g.transparent===!1&&g.blending===vr&&g.alphaToCoverage===!1,alphaMap:pt,alphaTest:At,alphaHash:qt,combine:g.combine,mapUv:st&&d(g.map.channel),aoMapUv:wt&&d(g.aoMap.channel),lightMapUv:ft&&d(g.lightMap.channel),bumpMapUv:Gt&&d(g.bumpMap.channel),normalMapUv:Pt&&d(g.normalMap.channel),displacementMapUv:Qt&&d(g.displacementMap.channel),emissiveMapUv:Ht&&d(g.emissiveMap.channel),metalnessMapUv:ce&&d(g.metalnessMap.channel),roughnessMapUv:me&&d(g.roughnessMap.channel),anisotropyMapUv:jt&&d(g.anisotropyMap.channel),clearcoatMapUv:C&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(g.sheenRoughnessMap.channel),specularMapUv:Q&&d(g.specularMap.channel),specularColorMapUv:Rt&&d(g.specularColorMap.channel),specularIntensityMapUv:D&&d(g.specularIntensityMap.channel),transmissionMapUv:et&&d(g.transmissionMap.channel),thicknessMapUv:K&&d(g.thicknessMap.channel),alphaMapUv:pt&&d(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Pt||xe),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(st||pt),fog:!!X,useFog:g.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&Pt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:j,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:st&&g.map.isVideoTexture===!0&&Ee.getTransfer(g.map.colorSpace)===Fe,decodeVideoTextureEmissive:Ht&&g.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(g.emissiveMap.colorSpace)===Fe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===zn,flipSided:g.side===mn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ie&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&g.extensions.multiDraw===!0||le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function b(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)S.push(A),S.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(p(S,g),m(S,g),S.push(n.outputColorSpace)),S.push(g.customProgramCacheKey),S.join()}function p(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbes),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function m(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let S=u[g.type],A;if(S){let P=Mi[S];A=Uf.clone(P.uniforms)}else A=g.uniforms;return A}function T(g,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new G_(n,S,g,s),c.push(A),h.set(S,A)),A}function M(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:w}}function X_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function q_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ed(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,x,b,p,m){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:x,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:m},n[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=x,v.materialVariant=a(u),v.groupOrder=b,v.renderOrder=u.renderOrder,v.z=p,v.group=m),t++,v}function l(u,d,x,b,p,m,v){v.reversedDepth===!0&&(p=-p);let T=o(u,d,x,b,p,m);x.transmission>0?i.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(u,d,x,b,p,m){let v=o(u,d,x,b,p,m);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||q_),i.length>1&&i.sort(d||ed),s.length>1&&s.sort(d||ed)}function f(){for(let u=t,d=n.length;u<d;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Y_(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new nd,n.set(i,[a])):s>=r.length?(a=new nd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Z_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new se};break;case"SpotLight":e={position:new N,direction:new N,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function J_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function K_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function j_(n){let t=new Z_,e=J_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new we,a=new we;function o(c){let h=0,f=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let d=0,x=0,b=0,p=0,m=0,v=0,T=0,M=0,E=0,w=0,g=0,S=0,A=0,P=0;c.sort(K_);for(let O=0,X=c.length;O<X;O++){let L=c[O],W=L.color,J=L.intensity,$=L.distance,ut=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===as?ut=L.shadow.map.texture:ut=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=W.r*J,f+=W.g*J,u+=W.b*J;else if(L.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(L.sh.coefficients[k],J);P++}else if(L.isSunLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,it=e.get(L);it.shadowIntensity=z.intensity,it.shadowBias=z.bias,it.shadowNormalBias=z.normalBias,it.shadowRadius=z.radius,it.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[x]=it,i.sunShadowMap[x]=ut;let j=z.getViewportCount();for(let Vt=0;Vt<j;Vt++)i.sunShadowMatrix[b+Vt]=z.getMatrix(Vt),i.sunShadowCascade[b+Vt]=z._cascadeData[Vt];b+=j,x++}i.sun[d]=k,d++}else if(L.isDirectionalLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,it=e.get(L);it.shadowIntensity=z.intensity,it.shadowBias=z.bias,it.shadowNormalBias=z.normalBias,it.shadowRadius=z.radius,it.shadowMapSize=z.mapSize,i.directionalShadow[p]=it,i.directionalShadowMap[p]=ut,i.directionalShadowMatrix[p]=L.shadow.matrix,E++}i.directional[p]=k,p++}else if(L.isSpotLight){let k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(W).multiplyScalar(J),k.distance=$,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,i.spot[v]=k;let z=L.shadow;if(L.map&&(i.spotLightMap[S]=L.map,S++,z.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[v]=z.matrix,L.castShadow){let it=e.get(L);it.shadowIntensity=z.intensity,it.shadowBias=z.bias,it.shadowNormalBias=z.normalBias,it.shadowRadius=z.radius,it.shadowMapSize=z.mapSize,i.spotShadow[v]=it,i.spotShadowMap[v]=ut,g++}v++}else if(L.isRectAreaLight){let k=t.get(L);k.color.copy(W).multiplyScalar(J),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=k,T++}else if(L.isPointLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let z=L.shadow,it=e.get(L);it.shadowIntensity=z.intensity,it.shadowBias=z.bias,it.shadowNormalBias=z.normalBias,it.shadowRadius=z.radius,it.shadowMapSize=z.mapSize,it.shadowCameraNear=z.camera.near,it.shadowCameraFar=z.camera.far,i.pointShadow[m]=it,i.pointShadowMap[m]=ut,i.pointShadowMatrix[m]=L.shadow.matrix,w++}i.point[m]=k,m++}else if(L.isHemisphereLight){let k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(J),k.groundColor.copy(L.groundColor).multiplyScalar(J),i.hemi[M]=k,M++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==T||I.hemiLength!==M||I.numSunShadows!==x||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==g||I.numSpotMaps!==S||I.numLightProbes!==P)&&(i.sun.length=d,i.directional.length=p,i.spot.length=v,i.rectArea.length=T,i.point.length=m,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,I.sunLength=d,I.directionalLength=p,I.pointLength=m,I.spotLength=v,I.rectAreaLength=T,I.hemiLength=M,I.numSunShadows=x,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=g,I.numSpotMaps=S,I.numLightProbes=P,i.version=$_++)}function l(c,h){let f=0,u=0,d=0,x=0,b=0,p=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(M.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let E=i.rectArea[b];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function id(n){let t=new j_(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Q_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new id(n),t.set(s,[o])):r>=a.length?(o=new id(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function sv(n,t,e){let i=new es,s=new Dt,r=new Dt,a=new Ze,o=new Ho,l=new Wo,c={},h=e.maxTextureSize,f={[rs]:mn,[mn]:rs,[zn]:zn},u=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:tv,fragmentShader:ev}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Sn;x.setAttribute("position",new Qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new be(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let m=this.type;this.render=function(w,g,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===qu&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let A=n.getRenderTarget(),P=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Ts),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=m!==this.type;X&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(W=>W.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,W=w.length;L<W;L++){let J=w[L],$=J.shadow;if($===void 0){ne("WebGLShadowMap:",J,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ut=$.getFrameExtents();s.multiply(ut),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,$.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=k,$.map===null||X===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===_r){if(J.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Un(s.x,s.y,{format:as,type:ii,minFilter:yn,magFilter:yn,generateMipmaps:!1}),$.map.texture.name=J.name+".shadowMap",$.map.depthTexture=new ki(s.x,s.y,qn),$.map.depthTexture.name=J.name+".shadowMapDepth",$.map.depthTexture.format=Bi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=fn,$.map.depthTexture.magFilter=fn}else J.isPointLight?($.map=new Hi(s.x),$.map.depthTexture=new ia(s.x,ni)):($.map=new Un(s.x,s.y),$.map.depthTexture=new ki(s.x,s.y,ni)),$.map.depthTexture.name=J.name+".shadowMap",$.map.depthTexture.format=Bi,this.type===bs?($.map.depthTexture.compareFunction=k?_h:xh,$.map.depthTexture.minFilter=yn,$.map.depthTexture.magFilter=yn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=fn,$.map.depthTexture.magFilter=fn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let z=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();J.isPointLight!==!0&&$.updateMatrices(J,S);let it=($.camera.layers.mask&4294967294)!==0?$.camera.layers:S.layers;for(let j=0;j<z;j++){let Vt=$.getCamera(j);if(J.isPointLight){let U=$.camera,nt=$.matrix,vt=J.distance||U.far;vt!==U.far&&(U.far=vt,U.updateProjectionMatrix()),Ca.setFromMatrixPosition(J.matrixWorld),U.position.copy(Ca),Lh.copy(U.position),Lh.add(nv[j]),U.up.copy(iv[j]),U.lookAt(Lh),U.updateMatrixWorld(),nt.makeTranslation(-Ca.x,-Ca.y,-Ca.z),sd.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),$._frustum.setFromProjectionMatrix(sd,U.coordinateSystem,U.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,j),n.clear();else{j===0&&(n.setRenderTarget($.map),n.clear());let U=$.getViewport(j);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),O.viewport(a)}i=$.getFrustum(j),M(g,S,Vt,J,it,this.type)}$.isPointLightShadow!==!0&&this.type===_r&&v($,S),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(A,P,I)};function v(w,g){let S=t.update(b);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Un(s.x,s.y,{format:as,type:ii}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(g,null,S,u,b,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(g,null,S,d,b,null)}function T(w,g,S,A){let P=null,I=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)P=I;else if(P=S.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=P.uuid,X=g.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let W=L[X];W===void 0&&(W=P.clone(),L[X]=W,g.addEventListener("dispose",E)),P=W}if(P.visible=g.visible,P.wireframe=g.wireframe,A===_r?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:f[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=S}return P}function M(w,g,S,A,P,I){if(w.visible===!1)return;if(w.layers.test(P)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===_r)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let L=t.update(w),W=w.material;if(Array.isArray(W)){let J=L.groups;for(let $=0,ut=J.length;$<ut;$++){let k=J[$],z=W[k.materialIndex];if(z&&z.visible){let it=T(w,z,A,I);w.onBeforeShadow(n,w,g,S,L,it,k),n.renderBufferDirect(S,null,L,it,w,k),w.onAfterShadow(n,w,g,S,L,it,k)}}}else if(W.visible){let J=T(w,W,A,I);w.onBeforeShadow(n,w,g,S,L,J,null),n.renderBufferDirect(S,null,L,J,w,null),w.onAfterShadow(n,w,g,S,L,J,null)}}let X=w.children;for(let L=0,W=X.length;L<W;L++)M(X[L],g,S,A,P,I)}function E(w){w.target.removeEventListener("dispose",E);for(let S in c){let A=c[S],P=w.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function rv(n,t){function e(){let D=!1,et=new Ze,K=null,Et=new Ze(0,0,0,0);return{setMask:function(pt){K!==pt&&!D&&(n.colorMask(pt,pt,pt,pt),K=pt)},setLocked:function(pt){D=pt},setClear:function(pt,At,qt,ie,gt){gt===!0&&(pt*=ie,At*=ie,qt*=ie),et.set(pt,At,qt,ie),Et.equals(et)===!1&&(n.clearColor(pt,At,qt,ie),Et.copy(et))},reset:function(){D=!1,K=null,Et.set(-1,0,0,0)}}}function i(){let D=!1,et=!1,K=null,Et=null,pt=null;return{setReversed:function(At){if(et!==At){let qt=t.get("EXT_clip_control");At?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),et=At;let ie=pt;pt=null,this.setClear(ie)}},getReversed:function(){return et},setTest:function(At){At?yt(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(At){K!==At&&!D&&(n.depthMask(At),K=At)},setFunc:function(At){if(et&&(At=Af[At]),Et!==At){switch(At){case To:n.depthFunc(n.NEVER);break;case wo:n.depthFunc(n.ALWAYS);break;case Eo:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case Ao:n.depthFunc(n.EQUAL);break;case Co:n.depthFunc(n.GEQUAL);break;case Ro:n.depthFunc(n.GREATER);break;case Po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=At}},setLocked:function(At){D=At},setClear:function(At){pt!==At&&(pt=At,et&&(At=1-At),n.clearDepth(At))},reset:function(){D=!1,K=null,Et=null,pt=null,et=!1}}}function s(){let D=!1,et=null,K=null,Et=null,pt=null,At=null,qt=null,ie=null,gt=null;return{setTest:function($t){D||($t?yt(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function($t){et!==$t&&!D&&(n.stencilMask($t),et=$t)},setFunc:function($t,re,Ut){(K!==$t||Et!==re||pt!==Ut)&&(n.stencilFunc($t,re,Ut),K=$t,Et=re,pt=Ut)},setOp:function($t,re,Ut){(At!==$t||qt!==re||ie!==Ut)&&(n.stencilOp($t,re,Ut),At=$t,qt=re,ie=Ut)},setLocked:function($t){D=$t},setClear:function($t){gt!==$t&&(n.clearStencil($t),gt=$t)},reset:function(){D=!1,et=null,K=null,Et=null,pt=null,At=null,qt=null,ie=null,gt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,x=[],b=null,p=!1,m=null,v=null,T=null,M=null,E=null,w=null,g=null,S=new se(0,0,0),A=0,P=!1,I=null,O=null,X=null,L=null,W=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ut=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(k)[1]),$=ut>=1):k.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),$=ut>=2);let z=null,it={},j=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),U=new Ze().fromArray(j),nt=new Ze().fromArray(Vt);function vt(D,et,K,Et){let pt=new Uint8Array(4),At=n.createTexture();n.bindTexture(D,At),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<K;qt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(et+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return At}let kt={};kt[n.TEXTURE_2D]=vt(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(ar),Gt(!1),Pt(Kc),yt(n.CULL_FACE),wt(Ts);function yt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Mt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function le(D,et){return u[D]!==et?(n.bindFramebuffer(D,et),u[D]=et,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=et),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=et),!0):!1}function st(D,et){let K=x,Et=!1;if(D){K=d.get(et),K===void 0&&(K=[],d.set(et,K));let pt=D.textures;if(K.length!==pt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let At=0,qt=pt.length;At<qt;At++)K[At]=n.COLOR_ATTACHMENT0+At;K.length=pt.length,Et=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,Et=!0);Et&&n.drawBuffers(K)}function Yt(D){return b!==D?(n.useProgram(D),b=D,!0):!1}let ee={[ws]:n.FUNC_ADD,[Zu]:n.FUNC_SUBTRACT,[Ju]:n.FUNC_REVERSE_SUBTRACT};ee[$u]=n.MIN,ee[Ku]=n.MAX;let ot={[ju]:n.ZERO,[Qu]:n.ONE,[tf]:n.SRC_COLOR,[eh]:n.SRC_ALPHA,[of]:n.SRC_ALPHA_SATURATE,[rf]:n.DST_COLOR,[nf]:n.DST_ALPHA,[ef]:n.ONE_MINUS_SRC_COLOR,[nh]:n.ONE_MINUS_SRC_ALPHA,[af]:n.ONE_MINUS_DST_COLOR,[sf]:n.ONE_MINUS_DST_ALPHA,[lf]:n.CONSTANT_COLOR,[cf]:n.ONE_MINUS_CONSTANT_COLOR,[hf]:n.CONSTANT_ALPHA,[uf]:n.ONE_MINUS_CONSTANT_ALPHA};function wt(D,et,K,Et,pt,At,qt,ie,gt,$t){if(D===Ts){p===!0&&(Mt(n.BLEND),p=!1);return}if(p===!1&&(yt(n.BLEND),p=!0),D!==Yu){if(D!==m||$t!==P){if((v!==ws||E!==ws)&&(n.blendEquation(n.FUNC_ADD),v=ws,E=ws),$t)switch(D){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFunc(n.ONE,n.ONE);break;case Qc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:oe("WebGLState: Invalid blending: ",D);break}else switch(D){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qc:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",D);break}T=null,M=null,w=null,g=null,S.set(0,0,0),A=0,m=D,P=$t}return}pt=pt||et,At=At||K,qt=qt||Et,(et!==v||pt!==E)&&(n.blendEquationSeparate(ee[et],ee[pt]),v=et,E=pt),(K!==T||Et!==M||At!==w||qt!==g)&&(n.blendFuncSeparate(ot[K],ot[Et],ot[At],ot[qt]),T=K,M=Et,w=At,g=qt),(ie.equals(S)===!1||gt!==A)&&(n.blendColor(ie.r,ie.g,ie.b,gt),S.copy(ie),A=gt),m=D,P=!1}function ft(D,et){D.side===zn?Mt(n.CULL_FACE):yt(n.CULL_FACE);let K=D.side===mn;et&&(K=!K),Gt(K),D.blending===vr&&D.transparent===!1?wt(Ts):wt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Et=D.stencilWrite;o.setTest(Et),Et&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ht(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function Pt(D){D!==Wu?(yt(n.CULL_FACE),D!==O&&(D===Kc?n.cullFace(n.BACK):D===Xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),O=D}function Qt(D){D!==X&&($&&n.lineWidth(D),X=D)}function Ht(D,et,K){D?(yt(n.POLYGON_OFFSET_FILL),(L!==et||W!==K)&&(L=et,W=K,a.getReversed()&&(et=-et,K=-K),n.polygonOffset(et,K))):Mt(n.POLYGON_OFFSET_FILL)}function ce(D){D?yt(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function me(D){D===void 0&&(D=n.TEXTURE0+J-1),z!==D&&(n.activeTexture(D),z=D)}function xe(D,et,K){K===void 0&&(z===null?K=n.TEXTURE0+J-1:K=z);let Et=it[K];Et===void 0&&(Et={type:void 0,texture:void 0},it[K]=Et),(Et.type!==D||Et.texture!==et)&&(z!==K&&(n.activeTexture(K),z=K),n.bindTexture(D,et||kt[D]),Et.type=D,Et.texture=et)}function F(){let D=it[z];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Pe(){try{n.compressedTexImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function he(){try{n.compressedTexImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function St(){try{n.texSubImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function jt(){try{n.texStorage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function C(){try{n.texStorage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function y(){try{n.texImage2D(...arguments)}catch(D){oe("WebGLState:",D)}}function H(){try{n.texImage3D(...arguments)}catch(D){oe("WebGLState:",D)}}function dt(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function rt(D,et){f[D]!==et&&(n.pixelStorei(D,et),f[D]=et)}function xt(D){U.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),U.copy(D))}function Ct(D){nt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),nt.copy(D))}function tt(D,et){let K=c.get(et);K===void 0&&(K=new WeakMap,c.set(et,K));let Et=K.get(D);Et===void 0&&(Et=n.getUniformBlockIndex(et,D.name),n.uniformBlockBinding(et,Et,Et),K.set(D,Et))}function Q(D,et,K){let pt=c.get(et).get(D);l[pt]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,K),l[pt]=K)}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,it={},u={},l={},d=new WeakMap,x=[],b=null,p=!1,m=null,v=null,T=null,M=null,E=null,w=null,g=null,S=new se(0,0,0),A=0,P=!1,I=null,O=null,X=null,L=null,W=null,U.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Mt,bindFramebuffer:le,drawBuffers:st,useProgram:Yt,setBlending:wt,setMaterial:ft,setFlipSided:Gt,setCullFace:Pt,setLineWidth:Qt,setPolygonOffset:Ht,setScissorTest:ce,activeTexture:me,bindTexture:xe,unbindTexture:F,compressedTexImage2D:Pe,compressedTexImage3D:he,texImage2D:y,texImage3D:H,pixelStorei:rt,getParameter:dt,updateUBOMapping:tt,uniformBlockBinding:Q,texStorage2D:jt,texStorage3D:C,texSubImage2D:Ie,texSubImage3D:St,compressedTexSubImage2D:ze,compressedTexSubImage3D:Jt,scissor:xt,viewport:Ct,reset:Rt}}function av(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,f=new Set,u,d=new WeakMap,x=new Set,b=new FinalizationRegistry(C=>x.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return p?new OffscreenCanvas(C,y):Zr("canvas")}function v(C,y,H){let dt=1,rt=jt(C);if((rt.width>H||rt.height>H)&&(dt=H/Math.max(rt.width,rt.height)),dt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xt=Math.floor(dt*rt.width),Ct=Math.floor(dt*rt.height);u===void 0&&(u=m(xt,Ct));let tt=y?m(xt,Ct):u;return tt.width=xt,tt.height=Ct,tt.getContext("2d").drawImage(C,0,0,xt,Ct),ne("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+xt+"x"+Ct+")."),tt}else return"data"in C&&ne("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function T(C){return C.generateMipmaps}function M(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(C,y,H,dt,rt,xt=!1){if(C!==null){if(n[C]!==void 0)return n[C];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ct;dt&&(Ct=t.get("EXT_texture_norm16"),Ct||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=y;if(y===n.RED&&(H===n.FLOAT&&(tt=n.R32F),H===n.HALF_FLOAT&&(tt=n.R16F),H===n.UNSIGNED_BYTE&&(tt=n.R8),H===n.UNSIGNED_SHORT&&Ct&&(tt=Ct.R16_EXT),H===n.SHORT&&Ct&&(tt=Ct.R16_SNORM_EXT)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.R8UI),H===n.UNSIGNED_SHORT&&(tt=n.R16UI),H===n.UNSIGNED_INT&&(tt=n.R32UI),H===n.BYTE&&(tt=n.R8I),H===n.SHORT&&(tt=n.R16I),H===n.INT&&(tt=n.R32I)),y===n.RG&&(H===n.FLOAT&&(tt=n.RG32F),H===n.HALF_FLOAT&&(tt=n.RG16F),H===n.UNSIGNED_BYTE&&(tt=n.RG8),H===n.UNSIGNED_SHORT&&Ct&&(tt=Ct.RG16_EXT),H===n.SHORT&&Ct&&(tt=Ct.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RG8UI),H===n.UNSIGNED_SHORT&&(tt=n.RG16UI),H===n.UNSIGNED_INT&&(tt=n.RG32UI),H===n.BYTE&&(tt=n.RG8I),H===n.SHORT&&(tt=n.RG16I),H===n.INT&&(tt=n.RG32I)),y===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),H===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),H===n.UNSIGNED_INT&&(tt=n.RGB32UI),H===n.BYTE&&(tt=n.RGB8I),H===n.SHORT&&(tt=n.RGB16I),H===n.INT&&(tt=n.RGB32I)),y===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),H===n.UNSIGNED_INT&&(tt=n.RGBA32UI),H===n.BYTE&&(tt=n.RGBA8I),H===n.SHORT&&(tt=n.RGBA16I),H===n.INT&&(tt=n.RGBA32I)),y===n.RGB&&(H===n.UNSIGNED_SHORT&&Ct&&(tt=Ct.RGB16_EXT),H===n.SHORT&&Ct&&(tt=Ct.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),y===n.RGBA){let Q=xt?Yr:Ee.getTransfer(rt);H===n.FLOAT&&(tt=n.RGBA32F),H===n.HALF_FLOAT&&(tt=n.RGBA16F),H===n.UNSIGNED_BYTE&&(tt=Q===Fe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&Ct&&(tt=Ct.RGBA16_EXT),H===n.SHORT&&Ct&&(tt=Ct.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function g(C,y){let H;return C?y===null||y===ni||y===As?H=n.DEPTH24_STENCIL8:y===qn?H=n.DEPTH32F_STENCIL8:y===Mr&&(H=n.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ni||y===As?H=n.DEPTH_COMPONENT24:y===qn?H=n.DEPTH_COMPONENT32F:y===Mr&&(H=n.DEPTH_COMPONENT16),H}function S(C,y){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==yn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function A(C){let y=new WeakRef(C);i.get(C).__ref=y,x.add(y),b.register(C,y,y)}function P(C){let y=i.get(C).__ref;y!==void 0&&(x.delete(y),b.unregister(y))}function I(C){X(C.target)}function O(C){L(C.target)}function X(C){C.removeEventListener("dispose",I),P(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function L(C){C.removeEventListener("dispose",O),P(C),ut(C)}function W(){for(let C of x){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):X(y))}x.clear(),f.clear()}function J(C){let y=i.get(C);if(y.__webglInit===void 0)return;let H=C.source,dt=d.get(H);if(dt){let rt=dt[y.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&$(C),Object.keys(dt).length===0&&d.delete(H)}i.remove(C)}function $(C){let y=i.get(C);n.deleteTexture(y.__webglTexture);let H=C.source,dt=d.get(H);delete dt[y.__cacheKey],a.memory.textures--}function ut(C){let y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&X(H),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(y.__webglFramebuffer[rt]))for(let xt=0;xt<y.__webglFramebuffer[rt].length;xt++)n.deleteFramebuffer(y.__webglFramebuffer[rt][xt]);else n.deleteFramebuffer(y.__webglFramebuffer[rt]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[rt])}else{if(Array.isArray(y.__webglFramebuffer))for(let rt=0;rt<y.__webglFramebuffer.length;rt++)n.deleteFramebuffer(y.__webglFramebuffer[rt]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let rt=0;rt<y.__webglColorRenderbuffer.length;rt++)y.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[rt]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let dt=C.textures;for(let rt=0,xt=dt.length;rt<xt;rt++){let Ct=i.get(dt[rt]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),a.memory.textures--),i.remove(dt[rt])}i.remove(C)}let k=0;function z(){k=0}function it(){return k}function j(C){k=C}function Vt(){let C=k;return C>=s.maxTextures&&ne("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,C}function U(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function nt(C,y){let H=i.get(C);if(C.isVideoTexture&&ze(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let dt=C.image;if(dt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(H,C,y);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function vt(C,y){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){ft(H,C,y);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function kt(C,y){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){ft(H,C,y);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function yt(C,y){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Gt(H,C,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}let Mt={[An]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[Io]:n.MIRRORED_REPEAT},le={[fn]:n.NEAREST,[pf]:n.NEAREST_MIPMAP_NEAREST,[ya]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[al]:n.LINEAR_MIPMAP_NEAREST,[kn]:n.LINEAR_MIPMAP_LINEAR},st={[_f]:n.NEVER,[vh]:n.ALWAYS,[vf]:n.LESS,[xh]:n.LEQUAL,[yf]:n.EQUAL,[_h]:n.GEQUAL,[Mf]:n.GREATER,[Sf]:n.NOTEQUAL};function Yt(C,y){if(y.type===qn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===yn||y.magFilter===al||y.magFilter===ya||y.magFilter===kn||y.minFilter===yn||y.minFilter===al||y.minFilter===ya||y.minFilter===kn)&&ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Mt[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Mt[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Mt[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,le[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,le[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,st[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===fn||y.minFilter!==ya&&y.minFilter!==kn||y.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function ee(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",I),A(y));let dt=y.source,rt=d.get(dt);rt===void 0&&(rt={},d.set(dt,rt));let xt=U(y);if(xt!==C.__cacheKey){rt[xt]===void 0&&(rt[xt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),rt[xt].usedTimes++;let Ct=rt[C.__cacheKey];Ct!==void 0&&(rt[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&$(y)),C.__cacheKey=xt,C.__webglTexture=rt[xt].texture}return H}function ot(C,y,H){return Math.floor(Math.floor(C/H)/y)}function wt(C,y,H,dt){let xt=C.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,H,dt,y.data);else{xt.sort((D,et)=>D.start-et.start);let Ct=0;for(let D=1;D<xt.length;D++){let et=xt[Ct],K=xt[D],Et=et.start+et.count,pt=ot(K.start,y.width,4),At=ot(et.start,y.width,4);K.start<=Et+1&&pt===At&&ot(K.start+K.count-1,y.width,4)===pt?et.count=Math.max(et.count,K.start+K.count-et.start):(++Ct,xt[Ct]=K)}xt.length=Ct+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let D=0,et=xt.length;D<et;D++){let K=xt[D],Et=Math.floor(K.start/4),pt=Math.ceil(K.count/4),At=Et%y.width,qt=Math.floor(Et/y.width),ie=pt,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(n.TEXTURE_2D,0,At,qt,ie,gt,H,dt,y.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function ft(C,y,H){let dt=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(dt=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(dt=n.TEXTURE_3D);let rt=ee(C,y),xt=y.source;e.bindTexture(dt,C.__webglTexture,n.TEXTURE0+H);let Ct=i.get(xt);if(xt.version!==Ct.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let gt=Ee.getPrimaries(Ee.workingColorSpace),$t=y.colorSpace===Vi?null:Ee.getPrimaries(y.colorSpace),re=y.colorSpace===Vi||gt===$t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,s.maxTextureSize);Q=Jt(y,Q);let Rt=r.convert(y.format,y.colorSpace),D=r.convert(y.type),et=w(y.internalFormat,Rt,D,y.normalized,y.colorSpace,y.isVideoTexture);Yt(dt,y);let K,Et=y.mipmaps,pt=y.isVideoTexture!==!0,At=Ct.__version===void 0||rt===!0,qt=xt.dataReady,ie=S(y,Q);if(y.isDepthTexture)et=g(y.format===Gi,y.type),At&&(pt?e.texStorage2D(n.TEXTURE_2D,1,et,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,Rt,D,null));else if(y.isDataTexture)if(Et.length>0){pt&&At&&e.texStorage2D(n.TEXTURE_2D,ie,et,Et[0].width,Et[0].height);for(let gt=0,$t=Et.length;gt<$t;gt++)K=Et[gt],pt?qt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,K.width,K.height,Rt,D,K.data):e.texImage2D(n.TEXTURE_2D,gt,et,K.width,K.height,0,Rt,D,K.data);y.generateMipmaps=!1}else pt?(At&&e.texStorage2D(n.TEXTURE_2D,ie,et,Q.width,Q.height),qt&&wt(y,Q,Rt,D)):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,Rt,D,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pt&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,et,Et[0].width,Et[0].height,Q.depth);for(let gt=0,$t=Et.length;gt<$t;gt++)if(K=Et[gt],y.format!==si)if(Rt!==null)if(pt){if(qt)if(y.layerUpdates.size>0){let re=Rh(K.width,K.height,y.format,y.type);for(let Ut of y.layerUpdates){let _e=K.data.subarray(Ut*re/K.data.BYTES_PER_ELEMENT,(Ut+1)*re/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Ut,K.width,K.height,1,Rt,_e)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,K.width,K.height,Q.depth,Rt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,et,K.width,K.height,Q.depth,0,K.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,K.width,K.height,Q.depth,Rt,D,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,et,K.width,K.height,Q.depth,0,Rt,D,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pt&&At&&e.texStorage2D(n.TEXTURE_2D,ie,et,Et[0].width,Et[0].height);for(let gt=0,$t=Et.length;gt<$t;gt++)K=Et[gt],y.format!==si?Rt!==null?pt?qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,K.width,K.height,Rt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,et,K.width,K.height,0,K.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?qt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,K.width,K.height,Rt,D,K.data):e.texImage2D(n.TEXTURE_2D,gt,et,K.width,K.height,0,Rt,D,K.data)}else if(y.isDataArrayTexture)if(pt){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,et,Q.width,Q.height,Q.depth),qt)if(y.layerUpdates.size>0){let gt=Rh(Q.width,Q.height,y.format,y.type);for(let $t of y.layerUpdates){let re=Q.data.subarray($t*gt/Q.data.BYTES_PER_ELEMENT,($t+1)*gt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$t,Q.width,Q.height,1,Rt,D,re)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Rt,D,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,Rt,D,Q.data);else if(y.isData3DTexture)pt?(At&&e.texStorage3D(n.TEXTURE_3D,ie,et,Q.width,Q.height,Q.depth),qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Rt,D,Q.data)):e.texImage3D(n.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,Rt,D,Q.data);else if(y.isFramebufferTexture){if(At)if(pt)e.texStorage2D(n.TEXTURE_2D,ie,et,Q.width,Q.height);else{let gt=Q.width,$t=Q.height;for(let re=0;re<ie;re++)e.texImage2D(n.TEXTURE_2D,re,et,gt,$t,0,Rt,D,null),gt>>=1,$t>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let gt=n.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),Q.parentNode!==gt){gt.appendChild(Q),f.add(y),gt.onpaint=$t=>{let re=$t.changedElements;for(let Ut of f)re.includes(Ut.image)&&(Ut.needsUpdate=!0)},gt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let re=n.RGBA,Ut=n.RGBA,_e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,re,Ut,_e,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Et.length>0){if(pt&&At){let gt=jt(Et[0]);e.texStorage2D(n.TEXTURE_2D,ie,et,gt.width,gt.height)}for(let gt=0,$t=Et.length;gt<$t;gt++)K=Et[gt],pt?qt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Rt,D,K):e.texImage2D(n.TEXTURE_2D,gt,et,Rt,D,K);y.generateMipmaps=!1}else if(pt){if(At){let gt=jt(Q);e.texStorage2D(n.TEXTURE_2D,ie,et,gt.width,gt.height)}qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,D,Q)}else e.texImage2D(n.TEXTURE_2D,0,et,Rt,D,Q);T(y)&&y.mipmapsAutoUpdate===!0&&M(dt),Ct.__version=xt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Gt(C,y,H){if(y.image.length!==6)return;let dt=ee(C,y),rt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let xt=i.get(rt);if(rt.version!==xt.__version||dt===!0){e.activeTexture(n.TEXTURE0+H);let Ct=Ee.getPrimaries(Ee.workingColorSpace),tt=y.colorSpace===Vi?null:Ee.getPrimaries(y.colorSpace),Q=y.colorSpace===Vi||Ct===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Rt=y.isCompressedTexture||y.image[0].isCompressedTexture,D=y.image[0]&&y.image[0].isDataTexture,et=[];for(let Ut=0;Ut<6;Ut++)!Rt&&!D?et[Ut]=v(y.image[Ut],!0,s.maxCubemapSize):et[Ut]=D?y.image[Ut].image:y.image[Ut],et[Ut]=Jt(y,et[Ut]);let K=et[0],Et=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),At=w(y.internalFormat,Et,pt,y.normalized,y.colorSpace),qt=y.isVideoTexture!==!0,ie=xt.__version===void 0||dt===!0,gt=rt.dataReady,$t=S(y,K);Yt(n.TEXTURE_CUBE_MAP,y);let re;if(y.isDepthTexture){if(At=g(y.format===Gi,y.type),ie)if(qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,At,K.width,K.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,At,K.width,K.height,0,Et,pt,null)}else if(Rt){qt&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,At,K.width,K.height);for(let Ut=0;Ut<6;Ut++){re=et[Ut].mipmaps;for(let _e=0;_e<re.length;_e++){let qe=re[_e];y.format!==si?Et!==null?qt?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,_e,0,0,qe.width,qe.height,Et,qe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,_e,At,qe.width,qe.height,0,qe.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,_e,0,0,qe.width,qe.height,Et,pt,qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,_e,At,qe.width,qe.height,0,Et,pt,qe.data)}}}else{if(re=y.mipmaps,qt&&ie){re.length>0&&$t++;let Ut=jt(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,At,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(D){qt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,et[Ut].width,et[Ut].height,Et,pt,et[Ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,At,et[Ut].width,et[Ut].height,0,Et,pt,et[Ut].data);for(let _e=0;_e<re.length;_e++){let In=re[_e].image[Ut].image;qt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,_e+1,0,0,In.width,In.height,Et,pt,In.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,_e+1,At,In.width,In.height,0,Et,pt,In.data)}}else{qt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Et,pt,et[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,At,Et,pt,et[Ut]);for(let _e=0;_e<re.length;_e++){let qe=re[_e];qt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,_e+1,0,0,Et,pt,qe.image[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,_e+1,At,Et,pt,qe.image[Ut])}}}T(y)&&y.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),xt.__version=rt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Pt(C,y,H,dt,rt,xt){let Ct=r.convert(H.format,H.colorSpace),tt=r.convert(H.type),Q=w(H.internalFormat,Ct,tt,H.normalized,H.colorSpace),Rt=i.get(y),D=i.get(H);if(D.__renderTarget=y,!Rt.__hasExternalTextures){let et=Math.max(1,y.width>>xt),K=Math.max(1,y.height>>xt);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,xt,Q,et,K,y.depth,0,Ct,tt,null):e.texImage2D(rt,xt,Q,et,K,0,Ct,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),St(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,rt,D.__webglTexture,0,Ie(y)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,dt,rt,D.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Qt(C,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let dt=y.depthTexture,rt=dt&&dt.isDepthTexture?dt.type:null,xt=g(y.stencilBuffer,rt),Ct=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(y),xt,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(y),xt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,xt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,C)}else{let dt=y.textures;for(let rt=0;rt<dt.length;rt++){let xt=dt[rt],Ct=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),Q=w(xt.internalFormat,Ct,tt,xt.normalized,xt.colorSpace);St(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(y),Q,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ht(C,y,H){let dt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(y.depthTexture);rt.__renderTarget=y;let xt=dt?y.depthTexture.image[0]:y.depthTexture.image;(!rt.__webglTexture||xt.width!==y.width||xt.height!==y.height)&&(xt.width=y.width,xt.height=y.height,y.depthTexture.needsUpdate=!0),dt?yt(y.depthTexture,0):nt(y.depthTexture,0);let Ct=rt.__webglTexture,tt=Ie(y),Q=dt?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,Rt=y.depthTexture.format===Gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Bi)St(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,Q,Ct,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,Q,Ct,0);else if(y.depthTexture.format===Gi)St(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,Q,Ct,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,Q,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(C){let y=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let dt=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),dt){let rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,dt.removeEventListener("dispose",rt)};dt.addEventListener("dispose",rt),y.__depthDisposeCallback=rt}y.__boundDepthTexture=dt}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let dt=0;dt<6;dt++)Ht(y.__webglFramebuffer[dt],C,dt);else C.texture.mipmaps.length>0?Ht(y.__webglFramebuffer[0],C,0):Ht(y.__webglFramebuffer,C,0);else if(H){y.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[dt]),y.__webglDepthbuffer[dt]===void 0)y.__webglDepthbuffer[dt]=n.createRenderbuffer(),Qt(y.__webglDepthbuffer[dt],C,!1);else{let rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer[dt];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,xt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Qt(y.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(C,y,H){let dt=i.get(C);y!==void 0&&Pt(dt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ce(C)}function xe(C){let y=C.texture,H=i.get(C),dt=i.get(y);C.addEventListener("dispose",O),A(C);let rt=C.textures,xt=C.isWebGLCubeRenderTarget===!0,Ct=rt.length>1;if(Ct||(dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture()),dt.__version=y.version,a.memory.textures++),xt){H.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0){H.__webglFramebuffer[tt]=[];for(let Q=0;Q<y.mipmaps.length;Q++)H.__webglFramebuffer[tt][Q]=n.createFramebuffer()}else H.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let tt=0;tt<y.mipmaps.length;tt++)H.__webglFramebuffer[tt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let tt=0,Q=rt.length;tt<Q;tt++){let Rt=i.get(rt[tt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&St(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let tt=0;tt<rt.length;tt++){let Q=rt[tt];H.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[tt]);let Rt=r.convert(Q.format,Q.colorSpace),D=r.convert(Q.type),et=w(Q.internalFormat,Rt,D,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),K=Ie(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,et,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,H.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Qt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,dt.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,y);for(let tt=0;tt<6;tt++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Pt(H.__webglFramebuffer[tt][Q],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Q);else Pt(H.__webglFramebuffer[tt],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);T(y)?M(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let tt=0,Q=rt.length;tt<Q;tt++){let Rt=rt[tt],D=i.get(Rt),et=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,D.__webglTexture),Yt(et,Rt),Pt(H.__webglFramebuffer,C,Rt,n.COLOR_ATTACHMENT0+tt,et,0),T(Rt)&&M(et)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,dt.__webglTexture),Yt(tt,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Pt(H.__webglFramebuffer[Q],C,y,n.COLOR_ATTACHMENT0,tt,Q);else Pt(H.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,tt,0);T(y)?M(tt):y.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ce(C)}function F(C){let y=C.textures;for(let H=0,dt=y.length;H<dt;H++){let rt=y[H];if(T(rt)&&rt.mipmapsAutoUpdate===!0){let xt=E(C),Ct=i.get(rt).__webglTexture;e.bindTexture(xt,Ct),M(xt),e.unbindTexture()}}}let Pe=[];function he(C){if(C.samples>0){if(St(C)===!1){let y=C.textures,H=C.width,dt=C.height,rt=n.COLOR_BUFFER_BIT,xt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(C),tt=y.length>1;if(tt)for(let Rt=0;Rt<y.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Rt=0;Rt<y.length;Rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let D=i.get(y[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,H,dt,0,0,H,dt,rt,n.NEAREST),l===!0&&(Pe.length=0,Pe.push(n.COLOR_ATTACHMENT0+Rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Pe.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let Rt=0;Rt<y.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let D=i.get(y[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,D,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ie(C){return Math.min(s.maxSamples,C.samples)}function St(C){let y=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ze(C){let y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Jt(C,y){let H=C.colorSpace,dt=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==qr&&H!==Vi&&(Ee.getTransfer(H)===Fe?(dt!==si||rt!==Rn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",H)),y}function jt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=z,this.getTextureUnits=it,this.setTextureUnits=j,this.setTexture2D=nt,this.setTexture2DArray=vt,this.setTexture3D=kt,this.setTextureCube=yt,this.rebindTextures=me,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=St,this.dispose=W}function ov(n,t){function e(i,s=Vi){let r,a=Ee.getTransfer(s);if(i===Rn)return n.UNSIGNED_BYTE;if(i===ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uh)return n.BYTE;if(i===fh)return n.SHORT;if(i===Mr)return n.UNSIGNED_SHORT;if(i===ol)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===ii)return n.HALF_FLOAT;if(i===mh)return n.ALPHA;if(i===gh)return n.RGB;if(i===si)return n.RGBA;if(i===Bi)return n.DEPTH_COMPONENT;if(i===Gi)return n.DEPTH_STENCIL;if(i===hl)return n.RED;if(i===ul)return n.RED_INTEGER;if(i===as)return n.RG;if(i===fl)return n.RG_INTEGER;if(i===dl)return n.RGBA_INTEGER;if(i===Ma||i===Sa||i===ba||i===Ta)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pl||i===ml||i===gl||i===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===vl||i===yl||i===Ml||i===Sl||i===wa||i===bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_l||i===vl)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ml)return r.COMPRESSED_R11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wa)return r.COMPRESSED_RG11_EAC;if(i===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Tl||i===wl||i===El||i===Al||i===Cl||i===Rl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Tl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===El)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Al)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Il)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ll)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ul)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fl)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ol)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bl||i===zl||i===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bl)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gl||i===Vl||i===Ea||i===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function uv(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Eh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,T,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),T=v.envMap,M=v.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(hv.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(md),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fv(n,t,e,i){let s={},r={};function a(v,T){let M=T.program;i.uniformBlockBinding(v,M,s[v.id])}function o(v,T){let M=s[v.id];M===void 0&&(x(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",p));let E=T.program;i.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let T=n.createBuffer(),M=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],M=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,g=M.length;w<g;w++){let S=M[w];if(Array.isArray(S))for(let A=0,P=S.length;A<P;A++)h(S[A],w,A,E);else h(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,T,M,E){if(u(v,T,M,E)===!0){let w=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let A=0;A<g.length;A++){let P=g[A],I=b(P,!0);f(P,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,v.__data)}}function f(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function u(v,T,M,E){let w=v.value,g=T+"_"+M;if(Array.isArray(w)){E[g]===void 0&&(E[g]=[]);let S=E[g],A=!1;for(let P=0;P<w.length;P++)d(w[P],S,P)===!0&&(A=!0);return A}return d(w,E,g)}function d(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let E=T[M];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function x(v){let T=v.uniforms,M=0,E=16;for(let g=0,S=T.length;g<S;g++){let A=Array.isArray(T[g])?T[g]:[T[g]];for(let P=0,I=A.length;P<I;P++){let O=A[P],X=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(T[g])||Array.isArray(O.value),W=M;for(let $=0,ut=X.length;$<ut;$++){let k=X[$],z=b(k,L),it=M%E,j=it%z.boundary,Vt=it+j;M+=j,Vt!==0&&E-Vt<z.storage&&(M+=E-Vt),$===0&&(W=M),M+=z.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((M-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let w=M%E;return w>0&&(M+=E-w),v.__size=M,v.__cache={},this}function b(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let T=v.target;T.removeEventListener("dispose",p),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}function pv(){return yi===null&&(yi=new ta(dv,16,16,as,ii),yi.name="DFG_LUT",yi.minFilter=yn,yi.magFilter=yn,yi.wrapS=di,yi.wrapT=di,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Im,Lm,Dm,Nm,Um,Fm,Om,Bm,zm,km,Gm,Vm,Hm,Wm,Xm,qm,Ym,Zm,Jm,$m,Km,jm,Qm,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,f0,d0,p0,m0,g0,x0,_0,v0,y0,M0,S0,b0,T0,w0,E0,A0,C0,R0,P0,I0,L0,D0,N0,U0,F0,O0,B0,z0,k0,G0,V0,H0,W0,X0,q0,Y0,Z0,J0,$0,K0,j0,Q0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,_g,vg,yg,Mg,Sg,bg,Tg,wg,Eg,Ag,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,Jg,$g,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,ge,zt,Mi,Wl,hx,ad,Hi,Bf,gx,xx,od,ld,_x,vx,yx,ql,Ix,cd,hd,ud,fd,dd,pd,Vf,Hf,Wf,Xf,qf,Dh,Nh,Uh,Ih,Sr,y_,M_,Jf,w_,Xl,I_,D_,U_,O_,z_,V_,Oh,Bh,$_,tv,ev,nv,iv,sd,Ca,Lh,lv,cv,zh,kh,hv,md,dv,yi,Yl,$l=Ws(()=>{Ph();Ph();Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Wm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Xm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,t0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,e0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,n0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a0="gl_FragColor = linearToOutputTexel( gl_FragColor );",o0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,d0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,p0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,m0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,g0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,S0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,A0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,C0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,R0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,P0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,I0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,L0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,D0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,k0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Q0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,pg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,mg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ig=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Og=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Bg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,zg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Xg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Jg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Kg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ex=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ix=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,rx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ax=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ox=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ge={alphahash_fragment:Im,alphahash_pars_fragment:Lm,alphamap_fragment:Dm,alphamap_pars_fragment:Nm,alphatest_fragment:Um,alphatest_pars_fragment:Fm,aomap_fragment:Om,aomap_pars_fragment:Bm,batching_pars_vertex:zm,batching_vertex:km,begin_vertex:Gm,beginnormal_vertex:Vm,bsdfs:Hm,iridescence_fragment:Wm,bumpmap_pars_fragment:Xm,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Ym,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:$m,color_pars_fragment:Km,color_pars_vertex:jm,color_vertex:Qm,common:t0,defaultnormal_vertex:e0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:r0,colorspace_fragment:a0,colorspace_pars_fragment:o0,envmap_fragment:l0,envmap_common_pars_fragment:c0,envmap_pars_fragment:h0,envmap_pars_vertex:u0,envmap_physical_pars_fragment:S0,envmap_vertex:f0,fog_vertex:d0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:x0,lightmap_pars_fragment:_0,lights_lambert_fragment:v0,lights_lambert_pars_fragment:y0,lights_pars_begin:M0,lights_toon_fragment:b0,lights_toon_pars_fragment:T0,lights_phong_fragment:w0,lights_phong_pars_fragment:E0,lights_physical_fragment:A0,lights_physical_pars_fragment:C0,lights_fragment_begin:R0,lights_fragment_maps:P0,lights_fragment_end:I0,lightprobes_pars_fragment:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:N0,logdepthbuf_pars_vertex:U0,logdepthbuf_vertex:F0,map_fragment:O0,map_pars_fragment:B0,map_particle_fragment:z0,map_particle_pars_fragment:k0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:V0,morphinstance_vertex:H0,morphcolor_vertex:W0,morphnormal_vertex:X0,morphtarget_pars_vertex:q0,morphtarget_vertex:Y0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:$0,normal_pars_vertex:K0,normal_vertex:j0,normalmap_pars_fragment:Q0,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:eg,clearcoat_pars_fragment:ng,iridescence_pars_fragment:ig,opaque_fragment:sg,packing:rg,premultiplied_alpha_fragment:ag,project_vertex:og,dithering_fragment:lg,dithering_pars_fragment:cg,roughnessmap_fragment:hg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:dg,shadowmap_vertex:pg,shadowmask_pars_fragment:mg,skinbase_vertex:gg,skinning_pars_vertex:xg,skinning_vertex:_g,skinnormal_vertex:vg,specularmap_fragment:yg,specularmap_pars_fragment:Mg,tonemapping_fragment:Sg,tonemapping_pars_fragment:bg,transmission_fragment:Tg,transmission_pars_fragment:wg,uv_pars_fragment:Eg,uv_pars_vertex:Ag,uv_vertex:Cg,worldpos_vertex:Rg,background_vert:Pg,background_frag:Ig,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ng,cube_frag:Ug,depth_vert:Fg,depth_frag:Og,distance_vert:Bg,distance_frag:zg,equirect_vert:kg,equirect_frag:Gg,linedashed_vert:Vg,linedashed_frag:Hg,meshbasic_vert:Wg,meshbasic_frag:Xg,meshlambert_vert:qg,meshlambert_frag:Yg,meshmatcap_vert:Zg,meshmatcap_frag:Jg,meshnormal_vert:$g,meshnormal_frag:Kg,meshphong_vert:jg,meshphong_frag:Qg,meshphysical_vert:tx,meshphysical_frag:ex,meshtoon_vert:nx,meshtoon_frag:ix,points_vert:sx,points_frag:rx,shadow_vert:ax,shadow_frag:ox,sprite_vert:lx,sprite_frag:cx},zt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},Mi={basic:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:vn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:vn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:vn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new se(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:vn([zt.points,zt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:vn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:vn([zt.common,zt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:vn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:vn([zt.sprite,zt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:vn([zt.common,zt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:vn([zt.lights,zt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Mi.physical={uniforms:vn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};Wl={r:0,b:0,g:0},hx=new we,ad=new ue;ad.set(-1,0,0,0,1,0,0,0,1);Hi=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new bn(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:Ts});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===kn&&(e.minFilter=yn),new _i(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Bf=256,gx=3,xx=20,od=256,ld=16,_x=3,vx=new N,yx=new se,ql=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _i(1,10,null),this._boxMesh=new be(new bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=vx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(yx));let p=new _i(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=x,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,bh(t))}_fromTexture(t,e){t.mapping===Es||t.mapping===yr?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=zf(t,!1,!1),i=Math.log2(t)-gx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Es||t.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Mx(),this._integrationMaterial=Sx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ld);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-_x)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(od*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=bx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};Ix={[ih]:"LINEAR_TONE_MAPPING",[sh]:"REINHARD_TONE_MAPPING",[rh]:"CINEON_TONE_MAPPING",[ah]:"ACES_FILMIC_TONE_MAPPING",[lh]:"AGX_TONE_MAPPING",[ch]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};cd=new Mn,hd=new ki(1,1),ud=new ia(1),fd=new Jr,dd=new Uo,pd=new na,Vf=[],Hf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);Dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jx(e.type)}},Nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=__(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ih=/(\w+)(\])?(\[|\.)?/g;Sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);v_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};y_=37297,M_=0;Jf=new ue;w_={[ih]:"Linear",[sh]:"Reinhard",[rh]:"Cineon",[ah]:"ACESFilmic",[lh]:"AgX",[ch]:"Neutral",[oh]:"Custom"};Xl=new N;I_=/^[ \t]*#include +<([\w\d./]+)>/gm;D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;U_={[bs]:"SHADOWMAP_TYPE_PCF",[_r]:"SHADOWMAP_TYPE_VSM"};O_={[yr]:"ENVMAP_MODE_REFRACTION"};z_={[il]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[df]:"ENVMAP_BLENDING_ADD"};V_=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Bh(t),e.set(t,i)),i}},Bh=class{constructor(t){this.id=V_++,this.code=t,this.usedTimes=0}};$_=0;tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],iv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],sd=new we,Ca=new N,Lh=new N;lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xn({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends pi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,b=typeof XRWebGLBinding<"u",p=new zh,m={},v=e.getContextAttributes(),T=null,M=null,E=[],w=[],g=new Dt,S=null,A=null,P=new pn;P.viewport=new Ze;let I=new pn;I.viewport=new Ze;let O=[P,I],X=new nl,L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let nt=E[U];return nt===void 0&&(nt=new ur,E[U]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(U){let nt=E[U];return nt===void 0&&(nt=new ur,E[U]=nt),nt.getGripSpace()},this.getHand=function(U){let nt=E[U];return nt===void 0&&(nt=new ur,E[U]=nt),nt.getHandSpace()};function J(U){let nt=w.indexOf(U.inputSource);if(nt===-1)return;let vt=E[nt];vt!==void 0&&(vt.update(U.inputSource,U.frame,c||a),vt.dispatchEvent({type:U.type,data:U.inputSource}))}function $(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ut);for(let U=0;U<E.length;U++){let nt=w[U];nt!==null&&(w[U]=null,E[U].disconnect(nt))}L=null,W=null,p.reset();for(let U in m)delete m[U];if(t.setRenderTarget(T),d=null,u=null,f=null,s=null,M=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),A!==null){let U=A.camera;U.fov=A.fov,U.zoom=A.zoom,U.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ut),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,kt=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?Gi:Bi,kt=v.stencil?As:ni);let Mt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Un(u.textureWidth,u.textureHeight,{format:si,type:Rn,depthTexture:new ki(u.textureWidth,u.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Un(d.framebufferWidth,d.framebufferHeight,{format:si,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ut(U){for(let nt=0;nt<U.removed.length;nt++){let vt=U.removed[nt],kt=w.indexOf(vt);kt>=0&&(w[kt]=null,E[kt].disconnect(vt))}for(let nt=0;nt<U.added.length;nt++){let vt=U.added[nt],kt=w.indexOf(vt);if(kt===-1){for(let Mt=0;Mt<E.length;Mt++)if(Mt>=w.length){w.push(vt),kt=Mt;break}else if(w[Mt]===null){w[Mt]=vt,kt=Mt;break}if(kt===-1)break}let yt=E[kt];yt&&yt.connect(vt)}}function k(U,nt){nt===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(nt.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let nt=U.near,vt=U.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(vt=p.depthFar)),X.near=I.near=P.near=nt,X.far=I.far=P.far=vt,(L!==X.near||W!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),L=X.near,W=X.far),X.layers.mask=U.layers.mask|6,P.layers.mask=X.layers.mask&-5,I.layers.mask=X.layers.mask&-3;let kt=U.parent,yt=X.cameras;k(X,kt);for(let Mt=0;Mt<yt.length;Mt++)k(yt[Mt],kt);X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),A===null&&U.isPerspectiveCamera&&(A={camera:U,fov:U.fov,zoom:U.zoom}),z(U,X,kt)};function z(U,nt,vt){vt===null?U.matrix.copy(nt.matrixWorld):(U.matrix.copy(vt.matrixWorld),U.matrix.invert(),U.matrix.multiply(nt.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(nt.projectionMatrix),U.projectionMatrixInverse.copy(nt.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=cr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(X)},this.getCameraTexture=function(U){return m[U]};let it=null;function j(U,nt){if(h=nt.getViewerPose(c||a),x=nt,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let kt=!1;vt.length!==X.cameras.length&&(X.cameras.length=0,kt=!0);for(let st=0;st<vt.length;st++){let Yt=vt[st],ee=null;if(d!==null)ee=d.getViewport(Yt);else{let wt=f.getViewSubImage(u,Yt);ee=wt.viewport,st===0&&(t.setRenderTargetTextures(M,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(M))}let ot=O[st];ot===void 0&&(ot=new pn,ot.layers.enable(st),ot.viewport=new Ze,O[st]=ot),ot.matrix.fromArray(Yt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(Yt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ee.x,ee.y,ee.width,ee.height),st===0&&(X.matrix.copy(ot.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),kt===!0&&X.cameras.push(ot)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let st=f.getDepthInformation(vt[0]);st&&st.isValid&&st.texture&&p.init(st,s.renderState)}if(yt&&yt.includes("camera-access")&&b){t.state.unbindTexture(),f=i.getBinding();for(let st=0;st<vt.length;st++){let Yt=vt[st].camera;if(Yt){let ee=m[Yt];ee||(ee=new sa,m[Yt]=ee);let ot=f.getCameraImage(Yt);ee.sourceTexture=ot}}}}for(let vt=0;vt<E.length;vt++){let kt=w[vt],yt=E[vt];kt!==null&&yt!==void 0&&yt.update(kt,nt,c||a)}it&&it(U,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),x=null}let Vt=new rd;Vt.setAnimationLoop(j),this.setAnimationLoop=function(U){it=U},this.dispose=function(){}}},hv=new we,md=new ue;md.set(-1,0,0,0,1,0,0,0,1);dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;Yl=class{constructor(t={}){let{canvas:e=Tf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Rn}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let b=d,p=new Set([dl,fl,ul]),m=new Set([Rn,ni,Mr,As,ll,cl]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},E=null,w=null,g=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,I=!1,O=null,X=null,L=null,W=null;this._outputColorSpace=Te;let J=0,$=0,ut=null,k=-1,z=null,it=new Ze,j=new Ze,Vt=null,U=new se(0),nt=0,vt=e.width,kt=e.height,yt=1,Mt=null,le=null,st=new Ze(0,0,vt,kt),Yt=new Ze(0,0,vt,kt),ee=!1,ot=new es,wt=new Oo,ft=!1,Gt=!1,Pt=new we,Qt=new N,Ht=new Ze,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function xe(){return ut===null?yt:1}let F=i;function Pe(_,R){return e.getContext(_,R)}let he,Ie,St,ze,Jt,jt,C,y,H,dt,rt,xt,Ct,tt,Q,Rt,D,et,K,Et,pt,At,qt;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),F===null){let R="webgl2";if(F=Pe(R,_),F===null)throw Pe(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(_){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),oe("WebGLRenderer: "+_.message),_}function ie(){he=new wx(F),he.init(),pt=new ov(F,he),Ie=new px(F,he,t,pt),St=new rv(F,he),Ie.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),X=F.createFramebuffer(),L=F.createFramebuffer(),W=F.createFramebuffer(),ze=new Cx(F),Jt=new X_,jt=new av(F,he,St,Jt,Ie,pt,ze),C=new Tx(P),y=new Pm(F),At=new fx(F,y),H=new Ex(F,y,ze,At),dt=new Px(F,H,y,At,ze),et=new Rx(F,Ie,jt),Q=new mx(Jt),rt=new W_(P,C,he,Ie,At,Q),xt=new uv(P,Jt),Ct=new Y_,tt=new Q_(he),D=new ux(P,C,St,dt,x,l),Rt=new sv(P,dt,Ie),qt=new fv(F,ze,Ie,St),K=new dx(F,he,ze),Et=new Ax(F,he,ze),ze.programs=rt.programs,P.capabilities=Ie,P.extensions=he,P.properties=Jt,P.renderLists=Ct,P.shadowMap=Rt,P.state=St,P.info=ze}b!==Rn&&(A=new Lx(b,e.width,e.height,o,s,r));let gt=new kh(P,F);this.xr=gt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let _=he.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=he.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(_){_!==void 0&&(yt=_,this.setSize(vt,kt,!1))},this.getSize=function(_){return _.set(vt,kt)},this.setSize=function(_,R,q=!0){if(gt.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=_,kt=R,e.width=Math.floor(_*yt),e.height=Math.floor(R*yt),q===!0&&(e.style.width=_+"px",e.style.height=R+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,_,R)},this.getDrawingBufferSize=function(_){return _.set(vt*yt,kt*yt).floor()},this.setDrawingBufferSize=function(_,R,q){vt=_,kt=R,yt=q,e.width=Math.floor(_*q),e.height=Math.floor(R*q),this.setViewport(0,0,_,R)},this.setEffects=function(_){if(b===Rn){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let R=0;R<_.length;R++)if(_[R].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(it)},this.getViewport=function(_){return _.copy(st)},this.setViewport=function(_,R,q,G){_.isVector4?st.set(_.x,_.y,_.z,_.w):st.set(_,R,q,G),St.viewport(it.copy(st).multiplyScalar(xe()).round())},this.getScissor=function(_){return _.copy(Yt)},this.setScissor=function(_,R,q,G){_.isVector4?Yt.set(_.x,_.y,_.z,_.w):Yt.set(_,R,q,G),St.scissor(j.copy(Yt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(_){St.setScissorTest(ee=_)},this.setOpaqueSort=function(_){Mt=_},this.setTransparentSort=function(_){le=_},this.getClearColor=function(_){return _.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(_=!0,R=!0,q=!0){let G=0;if(_){let V=!1;if(ut!==null){let _t=ut.texture.format;V=p.has(_t)}if(V){let _t=ut.texture.type,Ft=m.has(_t),bt=D.getClearColor(),Lt=D.getClearAlpha(),B=bt.r,ae=bt.g,ve=bt.b;Ft?(v[0]=B,v[1]=ae,v[2]=ve,v[3]=Lt,F.clearBufferuiv(F.COLOR,0,v)):(T[0]=B,T[1]=ae,T[2]=ve,T[3]=Lt,F.clearBufferiv(F.COLOR,0,T))}else G|=F.COLOR_BUFFER_BIT}R&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),O=_},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),D.dispose(),Ct.dispose(),tt.dispose(),jt.dispose(),Jt.dispose(),C.dispose(),dt.dispose(),H.dispose(),At.dispose(),qt.dispose(),rt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Lr),gt.removeEventListener("sessionend",Xa),Ri.stop()};function $t(_){_.preventDefault(),Mh("WebGLRenderer: Context Lost."),I=!0}function re(){Mh("WebGLRenderer: Context Restored."),I=!1;let _=ze.autoReset,R=Rt.enabled,q=Rt.autoUpdate,G=Rt.needsUpdate,V=Rt.type;ie(),ze.autoReset=_,Rt.enabled=R,Rt.autoUpdate=q,Rt.needsUpdate=G,Rt.type=V}function Ut(_){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function _e(_){let R=_.target;R.removeEventListener("dispose",_e),qe(R)}function qe(_){In(_),Jt.remove(_)}function In(_){let R=Jt.get(_).programs;R!==void 0&&(R.forEach(function(q){rt.releaseProgram(q)}),_.isShaderMaterial&&rt.releaseShaderCache(_))}this.renderBufferDirect=function(_,R,q,G,V,_t){R===null&&(R=ce);let Ft=V.isMesh&&V.matrixWorld.determinantAffine()<0,bt=$a(_,R,q,G,V);St.setMaterial(G,Ft);let Lt=q.index,B=1;if(G.wireframe===!0){if(Lt=H.getWireframeAttribute(q),Lt===void 0)return;B=2}let ae=q.drawRange,ve=q.attributes.position,Xt=ae.start*B,Me=(ae.start+ae.count)*B;_t!==null&&(Xt=Math.max(Xt,_t.start*B),Me=Math.min(Me,(_t.start+_t.count)*B)),Lt!==null?(Xt=Math.max(Xt,0),Me=Math.min(Me,Lt.count)):ve!=null&&(Xt=Math.max(Xt,0),Me=Math.min(Me,ve.count));let de=Me-Xt;if(de<0||de===1/0)return;At.setup(V,G,bt,q,Lt);let Le,fe=K;if(Lt!==null&&(Le=y.get(Lt),fe=Et,fe.setIndex(Le)),V.isMesh)G.wireframe===!0?(St.setLineWidth(G.wireframeLinewidth*xe()),fe.setMode(F.LINES)):fe.setMode(F.TRIANGLES);else if(V.isLine){let Ot=G.linewidth;Ot===void 0&&(Ot=1),St.setLineWidth(Ot*xe()),V.isLineSegments?fe.setMode(F.LINES):V.isLineLoop?fe.setMode(F.LINE_LOOP):fe.setMode(F.LINE_STRIP)}else V.isPoints?fe.setMode(F.POINTS):V.isSprite&&fe.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(he.get("WEBGL_multi_draw"))fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ot=V._multiDrawStarts,It=V._multiDrawCounts,en=V._multiDrawCount,Ce=Lt?y.get(Lt).bytesPerElement:1,ui=Jt.get(G).currentProgram.getUniforms();for(let Ye=0;Ye<en;Ye++)ui.setValue(F,"_gl_DrawID",Ye),fe.render(Ot[Ye]/Ce,It[Ye])}else if(V.isInstancedMesh)fe.renderInstances(Xt,de,V.count);else if(q.isInstancedBufferGeometry){let Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,It=Math.min(q.instanceCount,Ot);fe.renderInstances(Xt,de,It)}else fe.render(Xt,de)};function cs(_,R,q,G){O!==null&&_.isNodeMaterial&&O.setObject(G,_),ft===!0&&Q.setState(_,q,!1),_.transparent===!0&&_.side===zn&&_.forceSinglePass===!1?(_.side=mn,_.needsUpdate=!0,hs(_,R,G),_.side=rs,_.needsUpdate=!0,hs(_,R,G),_.side=zn):hs(_,R,G)}this.compile=function(_,R,q=null){q===null&&(q=_),O!==null&&O.renderStart(_,R,q),w=tt.get(q),w.init(R),S.push(w),q.traverseVisible(function(V){V.isLight&&V.layers.test(R.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),_!==q&&_.traverseVisible(function(V){V.isLight&&V.layers.test(R.layers)&&(w.pushLight(V),V.castShadow&&w.pushShadow(V))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),Gt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Gt),ft===!0&&Q.setGlobalState(this.clippingPlanes,R),O!==null&&Rt.render(w.state.shadowsArray,q,R);let G=new Set;return _.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _t=V.material;if(_t)if(Array.isArray(_t))for(let Ft=0;Ft<_t.length;Ft++){let bt=_t[Ft];cs(bt,q,R,V),G.add(bt)}else cs(_t,q,R,V),G.add(_t)}),w=S.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(_,R,q=null){let G=this.compile(_,R,q);return new Promise(V=>{function _t(){if(G.forEach(function(Ft){let Lt=Jt.get(Ft).currentProgram;(Lt===void 0||Lt.isReady())&&G.delete(Ft)}),G.size===0){V(_);return}setTimeout(_t,10)}he.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Ci=null;function ks(_){Ci&&Ci(_)}function Lr(){Ri.stop()}function Xa(){Ri.start()}let Ri=new rd;Ri.setAnimationLoop(ks),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(_){Ci=_,gt.setAnimationLoop(_),_===null?Ri.stop():Ri.start()},gt.addEventListener("sessionstart",Lr),gt.addEventListener("sessionend",Xa),this.render=function(_,R){if(R!==void 0&&R.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(_,R);let q=gt.enabled===!0&&gt.isPresenting===!0,G=A!==null&&(ut===null||q)&&A.begin(P,ut);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(R),R=gt.getCamera()),_.isScene===!0&&_.onBeforeRender(P,_,R,ut),w=tt.get(_,S.length),w.init(R),w.state.textureUnits=jt.getTextureUnits(),S.push(w),Pt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?wt.setFromArrayCamera(R):ot.setFromProjectionMatrix(Pt,Wn,R.reversedDepth),Gt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Gt),E=Ct.get(_,g.length),E.init(),g.push(E),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ft=P.xr.getDepthSensingMesh();Ft!==null&&En(Ft,R,-1/0,P.sortObjects)}En(_,R,0,P.sortObjects),E.finish(),O!==null&&O.updateLights(w.state.lightsArray),P.sortObjects===!0&&E.sort(Mt,le),me=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,me&&D.addToRenderList(E,_),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Q.beginShadows();let V=w.state.shadowsArray;if(Rt.render(V,_,R),ft===!0&&Q.endShadows(),(G&&A.hasRenderPass())===!1){let Ft=E.opaque,bt=E.transmissive;if(w.setupLights(),R.isArrayCamera){let Lt=R.cameras;if(bt.length>0)for(let B=0,ae=Lt.length;B<ae;B++){let ve=Lt[B];Pi(Ft,bt,_,ve)}me&&D.render(_);for(let B=0,ae=Lt.length;B<ae;B++){let ve=Lt[B];qa(E,_,ve,ve.viewport)}}else bt.length>0&&Pi(Ft,bt,_,R),me&&D.render(_),qa(E,_,R)}ut!==null&&$===0&&(jt.updateMultisampleRenderTarget(ut),jt.updateRenderTargetMipmap(ut)),G&&A.end(P),_.isScene===!0&&_.onAfterRender(P,_,R),At.resetDefaultState(),k=-1,z=null,S.pop(),S.length>0?(w=S[S.length-1],jt.setTextureUnits(w.state.textureUnits),ft===!0&&Q.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,O!==null&&O.renderEnd()};function En(_,R,q,G){if(_.visible===!1)return;if(_.layers.test(R.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(R);else if(_.isLight)w.pushLight(_),_.castShadow&&w.pushShadow(_);else if(_.isSprite){let Ft=R.isArrayCamera?wt:ot;if(!_.frustumCulled||_.intersectsFrustum(Ft)){G&&Ht.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Pt);let bt=dt.update(_),Lt=_.material;Lt.visible&&E.push(_,bt,Lt,q,Ht.z,null,R)}}else if(_.isMesh||_.isLine||_.isPoints){let Ft=R.isArrayCamera?wt:ot;if(!_.frustumCulled||_.intersectsFrustum(Ft)){let bt=dt.update(_),Lt=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ht.copy(_.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ht.copy(bt.boundingSphere.center)),Ht.applyMatrix4(_.matrixWorld).applyMatrix4(Pt)),Array.isArray(Lt)){let B=bt.groups;for(let ae=0,ve=B.length;ae<ve;ae++){let Xt=B[ae],Me=Lt[Xt.materialIndex];Me&&Me.visible&&E.push(_,bt,Me,q,Ht.z,Xt,R)}}else Lt.visible&&E.push(_,bt,Lt,q,Ht.z,null,R)}}}let _t=_.children;for(let Ft=0,bt=_t.length;Ft<bt;Ft++)En(_t[Ft],R,q,G)}function qa(_,R,q,G){let{opaque:V,transmissive:_t,transparent:Ft}=_;w.setupLightsView(q),ft===!0&&Q.setGlobalState(P.clippingPlanes,q),G&&St.viewport(it.copy(G)),V.length>0&&Gs(V,R,q),_t.length>0&&Gs(_t,R,q),Ft.length>0&&Gs(Ft,R,q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Pi(_,R,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Xt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Un(1,1,{generateMipmaps:!0,type:Xt?ii:Rn,minFilter:kn,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let _t=w.state.transmissionRenderTarget[G.id],Ft=G.viewport||it;_t.setSize(Ft.z*P.transmissionResolutionScale,Ft.w*P.transmissionResolutionScale);let bt=P.getRenderTarget(),Lt=P.getActiveCubeFace(),B=P.getActiveMipmapLevel();P.setRenderTarget(_t),P.getClearColor(U),nt=P.getClearAlpha(),nt<1&&P.setClearColor(16777215,.5),P.clear(),me&&D.render(q);let ae=P.toneMapping;P.toneMapping=vi;let ve=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),ft===!0&&Q.setGlobalState(P.clippingPlanes,G),Gs(_,q,G),jt.updateMultisampleRenderTarget(_t),jt.updateRenderTargetMipmap(_t),he.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Me=0,de=R.length;Me<de;Me++){let Le=R[Me],{object:fe,geometry:Ot,material:It,group:en}=Le;if(It.side===zn&&fe.layers.test(G.layers)){let Ce=It.side;It.side=mn,It.needsUpdate=!0,Z(fe,q,G,Ot,It,en),It.side=Ce,It.needsUpdate=!0,Xt=!0}}Xt===!0&&(jt.updateMultisampleRenderTarget(_t),jt.updateRenderTargetMipmap(_t))}P.setRenderTarget(bt,Lt,B),P.setClearColor(U,nt),ve!==void 0&&(G.viewport=ve),P.toneMapping=ae}function Gs(_,R,q){let G=R.isScene===!0?R.overrideMaterial:null;for(let V=0,_t=_.length;V<_t;V++){let Ft=_[V],{object:bt,geometry:Lt,group:B}=Ft,ae=Ft.material;ae.allowOverride===!0&&G!==null&&(ae=G),bt.layers.test(q.layers)&&Z(bt,R,q,Lt,ae,B)}}function Z(_,R,q,G,V,_t){O!==null&&V.isNodeMaterial&&O.setObject(_,V),_.onBeforeRender(P,R,q,G,V,_t),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),V.onBeforeRender(P,R,q,G,_,_t),V.transparent===!0&&V.side===zn&&V.forceSinglePass===!1?(V.side=mn,V.needsUpdate=!0,P.renderBufferDirect(q,R,G,V,_,_t),V.side=rs,V.needsUpdate=!0,P.renderBufferDirect(q,R,G,V,_,_t),V.side=zn):P.renderBufferDirect(q,R,G,V,_,_t),_.onAfterRender(P,R,q,G,V,_t)}function ke(_){let R=0;for(let q of _)q.texture!==null&&R++;return R}function hs(_,R,q){R.isScene!==!0&&(R=ce);let G=Jt.get(_),V=w.state.lights,_t=w.state.shadowsArray,Ft=V.state.version,bt=rt.getParameters(_,V.state,_t,R,q,w.state.lightProbeGridArray),Lt=rt.getProgramCacheKey(bt),B=G.programs;G.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,G.fog=R.fog;let ae=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;G.envMap=C.get(_.envMap||G.environment,ae),G.envMapRotation=G.environment!==null&&_.envMap===null?R.environmentRotation:_.envMapRotation,B===void 0&&(_.addEventListener("dispose",_e),B=new Map,G.programs=B,G.programVariants=new Map);let ve=B.get(Lt);if(ve!==void 0){if(G.currentProgram===ve&&G.lightsStateVersion===Ft)return Ja(_,bt),ve}else bt.uniforms=rt.getUniforms(_),O!==null&&_.isNodeMaterial&&O.build(_,q,bt),_.onBeforeCompile(bt,P),ve=rt.acquireProgram(bt,Lt),B.set(Lt,ve),G.uniforms=bt.uniforms;let Xt=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Xt.clippingPlanes=Q.uniform),Ja(_,bt),G.needsLights=xc(_),G.lightsStateVersion=Ft,G.needsLights&&(Xt.ambientLightColor.value=V.state.ambient,Xt.lightProbe.value=V.state.probe,Xt.sunLights.value=V.state.sun,Xt.sunLightShadows.value=V.state.sunShadow,Xt.directionalLights.value=V.state.directional,Xt.directionalLightShadows.value=V.state.directionalShadow,Xt.spotLights.value=V.state.spot,Xt.spotLightShadows.value=V.state.spotShadow,Xt.rectAreaLights.value=V.state.rectArea,Xt.ltc_1.value=V.state.rectAreaLTC1,Xt.ltc_2.value=V.state.rectAreaLTC2,Xt.pointLights.value=V.state.point,Xt.pointLightShadows.value=V.state.pointShadow,Xt.hemisphereLights.value=V.state.hemi,Xt.sunShadowMatrix.value=V.state.sunShadowMatrix,Xt.sunShadowCascade.value=V.state.sunShadowCascade,Xt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Xt.spotLightMatrix.value=V.state.spotLightMatrix,Xt.spotLightMap.value=V.state.spotLightMap,Xt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=ke(w.state.lightProbeGridArray),G.currentProgram=ve,G.uniformsList=null,ve}function Ya(_,R,q,G,V){let _t=Jt.get(_),Ft=_t.currentProgram.id+","+G+","+V,bt=_t.programVariants.get(Ft);return bt===void 0?(bt=hs(_,R,q),_t.programVariants.set(Ft,bt)):(_t.currentProgram=bt,_t.uniformsList=null,_t.outputColorSpace=G,_t.toneMapping=V),bt}function Za(_){if(_.uniformsList===null){let R=_.currentProgram.getUniforms();_.uniformsList=Sr.seqWithValue(R.seq,_.uniforms)}return _.uniformsList}function Ja(_,R){let q=Jt.get(_);q.outputColorSpace=R.outputColorSpace,q.batching=R.batching,q.batchingColor=R.batchingColor,q.instancing=R.instancing,q.instancingColor=R.instancingColor,q.instancingMorph=R.instancingMorph,q.skinning=R.skinning,q.morphTargets=R.morphTargets,q.morphNormals=R.morphNormals,q.morphColors=R.morphColors,q.morphTargetsCount=R.morphTargetsCount,q.numClippingPlanes=R.numClippingPlanes,q.numIntersection=R.numClipIntersection,q.vertexAlphas=R.vertexAlphas,q.vertexTangents=R.vertexTangents,q.toneMapping=R.toneMapping}function $a(_,R,q,G,V){R.isScene!==!0&&(R=ce),jt.resetTextureUnits();let _t=R.fog,Ft=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?R.environment:null,bt=ut===null?P.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ee.workingColorSpace,Lt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,B=C.get(G.envMap||Ft,Lt),ae=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ve=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Xt=!!q.morphAttributes.position,Me=!!q.morphAttributes.normal,de=!!q.morphAttributes.color,Le=vi;G.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Le=P.toneMapping);let fe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ot=fe!==void 0?fe.length:0,It=Jt.get(G),en=w.state.lights;if(ft===!0&&(Gt===!0||_!==z)){let Kt=_===z&&G.id===k;Q.setState(G,_,Kt)}let Ce=!1,ui=!1;G.version===It.__version?It.needsLights&&It.lightsStateVersion!==en.state.version||V.isBatchedMesh&&It.batching===!1||!V.isBatchedMesh&&It.batching===!0||V.isBatchedMesh&&It.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&It.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&It.instancing===!1||!V.isInstancedMesh&&It.instancing===!0||V.isSkinnedMesh&&It.skinning===!1||!V.isSkinnedMesh&&It.skinning===!0||V.isInstancedMesh&&It.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&It.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&It.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&It.instancingMorph===!1&&V.morphTexture!==null||It.envMap!==B||G.fog===!0&&It.fog!==_t||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Q.numPlanes||It.numIntersection!==Q.numIntersection)||It.vertexAlphas!==ae||It.vertexTangents!==ve||It.morphTargets!==Xt||It.morphNormals!==Me||It.morphColors!==de||It.morphTargetsCount!==Ot||It.numLightProbeGrids!==ke(w.state.lightProbeGridArray)?Ce=!0:(It.outputColorSpace!==bt||It.toneMapping!==Le)&&(ui=!0):(Ce=!0,It.__version=G.version);let Ye=It.currentProgram;(Ce===!0||ui===!0)&&(Ye=ui===!0?Ya(G,R,V,bt,Le):hs(G,R,V),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Ye,It));let Vs=!1,ct=!1,at=!1,lt=Ye.getUniforms(),Bt=It.uniforms;if(St.useProgram(Ye.program)&&(Vs=!0,ct=!0,at=!0),G.id!==k&&(k=G.id,ct=!0),Vs||z!==_){St.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),lt.setValue(F,"projectionMatrix",_.projectionMatrix),lt.setValue(F,"viewMatrix",_.matrixWorldInverse);let Y=lt.map.cameraPosition;Y!==void 0&&Y.setValue(F,Qt.setFromMatrixPosition(_.matrixWorld)),Ie.logarithmicDepthBuffer&&lt.setValue(F,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&lt.setValue(F,"isOrthographic",_.isOrthographicCamera===!0),z!==_&&(z=_,ct=!0,at=!0)}if(It.needsLights&&(en.state.sunShadowMap.length>0&&lt.setValue(F,"sunShadowMap",en.state.sunShadowMap,jt),en.state.directionalShadowMap.length>0&&lt.setValue(F,"directionalShadowMap",en.state.directionalShadowMap,jt),en.state.spotShadowMap.length>0&&lt.setValue(F,"spotShadowMap",en.state.spotShadowMap,jt),en.state.pointShadowMap.length>0&&lt.setValue(F,"pointShadowMap",en.state.pointShadowMap,jt)),V.isSkinnedMesh){lt.setOptional(F,V,"bindMatrix"),lt.setOptional(F,V,"bindMatrixInverse");let Kt=V.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),lt.setValue(F,"boneTexture",Kt.boneTexture,jt))}V.isBatchedMesh&&(lt.setOptional(F,V,"batchingTexture"),lt.setValue(F,"batchingTexture",V._matricesTexture,jt),lt.setOptional(F,V,"batchingIdTexture"),lt.setValue(F,"batchingIdTexture",V._indirectTexture,jt),lt.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&lt.setValue(F,"batchingColorTexture",V._colorsTexture,jt));let Zt=q.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&et.update(V,q,Ye),(ct||It.receiveShadow!==V.receiveShadow)&&(It.receiveShadow=V.receiveShadow,lt.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&R.environment!==null&&(Bt.envMapIntensity.value=R.environmentIntensity),Bt.dfgLUT!==void 0&&(Bt.dfgLUT.value=pv()),ct){if(lt.setValue(F,"toneMappingExposure",P.toneMappingExposure),It.needsLights&&gc(Bt,at),_t&&G.fog===!0&&xt.refreshFogUniforms(Bt,_t),xt.refreshMaterialUniforms(Bt,G,yt,kt,w.state.transmissionRenderTarget[_.id]),It.needsLights&&It.numLightProbeGrids>0){let Kt=M,Y=0;for(let Tt of w.state.lightProbeGridArray)Tt.texture!==null&&(Kt.textures[Y]=Tt.texture,Kt.min[Y]=Tt.boundingBox.min,Kt.max[Y]=Tt.boundingBox.max,Kt.resolution[Y]=Tt.resolution,Y++);for(let Tt in Kt)Kt[Tt].length=Y;Bt.probesSH.value=Kt.textures,Bt.probesMin.value=Kt.min,Bt.probesMax.value=Kt.max,Bt.probesResolution.value=Kt.resolution}Sr.upload(F,Za(It),Bt,jt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Sr.upload(F,Za(It),Bt,jt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&lt.setValue(F,"center",V.center),lt.setValue(F,"modelViewMatrix",V.modelViewMatrix),lt.setValue(F,"normalMatrix",V.normalMatrix),lt.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Kt=G.uniformsGroups;for(let Y=0,Tt=Kt.length;Y<Tt;Y++){let te=Kt[Y];qt.update(te,Ye),qt.bind(te,Ye)}}return Ye}function gc(_,R){_.ambientLightColor.needsUpdate=R,_.lightProbe.needsUpdate=R,_.sunLights.needsUpdate=R,_.sunLightShadows.needsUpdate=R,_.directionalLights.needsUpdate=R,_.directionalLightShadows.needsUpdate=R,_.pointLights.needsUpdate=R,_.pointLightShadows.needsUpdate=R,_.spotLights.needsUpdate=R,_.spotLightShadows.needsUpdate=R,_.rectAreaLights.needsUpdate=R,_.hemisphereLights.needsUpdate=R}function xc(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(_,R,q){let G=Jt.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Jt.get(_.texture).__webglTexture=R,Jt.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,R){let q=Jt.get(_);q.__webglFramebuffer=R,q.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(_,R=0,q=0){ut=_,J=R,$=q;let G=null,V=!1,_t=!1;if(_){let bt=Jt.get(_);if(bt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(F.FRAMEBUFFER,bt.__webglFramebuffer),it.copy(_.viewport),j.copy(_.scissor),Vt=_.scissorTest,St.viewport(it),St.scissor(j),St.setScissorTest(Vt),k=-1;return}else if(bt.__webglFramebuffer===void 0)jt.setupRenderTarget(_);else if(bt.__hasExternalTextures)jt.rebindTextures(_,Jt.get(_.texture).__webglTexture,Jt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ae=_.depthTexture;if(bt.__boundDepthTexture!==ae){if(ae!==null&&Jt.has(ae)&&(_.width!==ae.image.width||_.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(_)}}let Lt=_.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(_t=!0);let B=Jt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(B[R])?G=B[R][q]:G=B[R],V=!0):_.samples>0&&jt.useMultisampledRTT(_)===!1?G=Jt.get(_).__webglMultisampledFramebuffer:Array.isArray(B)?G=B[q]:G=B,it.copy(_.viewport),j.copy(_.scissor),Vt=_.scissorTest}else it.copy(st).multiplyScalar(yt).floor(),j.copy(Yt).multiplyScalar(yt).floor(),Vt=ee;if(q!==0&&(G=X),St.bindFramebuffer(F.FRAMEBUFFER,G)&&St.drawBuffers(_,G),St.viewport(it),St.scissor(j),St.setScissorTest(Vt),V){let bt=Jt.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+R,bt.__webglTexture,q)}else if(_t){let bt=R;for(let Lt=0;Lt<_.textures.length;Lt++){let B=Jt.get(_.textures[Lt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Lt,B.__webglTexture,q,bt)}}else if(_!==null&&q!==0){let bt=Jt.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,q)}k=-1};function ht(_){let R=Jt.get(_);return(R.__readFormat!==_.format||R.__readType!==_.type)&&(R.__readFormat=_.format,R.__readType=_.type,R.__formatReadable=Ie.textureFormatReadable(_.format),R.__typeReadable=Ie.textureTypeReadable(_.type)),R}this.readRenderTargetPixels=function(_,R,q,G,V,_t,Ft,bt=0){if(!(_&&_.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Jt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft],Array.isArray(Lt)&&(Lt=Lt[0])),Lt){St.bindFramebuffer(F.FRAMEBUFFER,Lt);try{let B=_.textures[bt],ae=B.format,ve=B.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);let Xt=ht(B);if(Xt.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=_.width-G&&q>=0&&q<=_.height-V&&F.readPixels(R,q,G,V,pt.convert(ae),pt.convert(ve),_t)}finally{let B=ut!==null?Jt.get(ut).__webglFramebuffer:null;St.bindFramebuffer(F.FRAMEBUFFER,B)}}},this.readRenderTargetPixelsAsync=async function(_,R,q,G,V,_t,Ft,bt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Jt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ft!==void 0&&(Lt=Lt[Ft],Array.isArray(Lt)&&(Lt=Lt[0])),Lt)if(R>=0&&R<=_.width-G&&q>=0&&q<=_.height-V){St.bindFramebuffer(F.FRAMEBUFFER,Lt);let B=_.textures[bt],ae=B.format,ve=B.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);let Xt=ht(B);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.bufferData(F.PIXEL_PACK_BUFFER,_t.byteLength,F.STREAM_READ),F.readPixels(R,q,G,V,pt.convert(ae),pt.convert(ve),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let de=ut!==null?Jt.get(ut).__webglFramebuffer:null;St.bindFramebuffer(F.FRAMEBUFFER,de);let Le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ef(F,Le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_t),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Me),F.deleteSync(Le),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,R=null,q=0){let G=Math.pow(2,-q),V=Math.floor(_.image.width*G),_t=Math.floor(_.image.height*G),Ft=R!==null?R.x:0,bt=R!==null?R.y:0;jt.setTexture2D(_,0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ft,bt,V,_t),St.unbindTexture()},this.copyTextureToTexture=function(_,R,q=null,G=null,V=0,_t=0){let Ft,bt,Lt,B,ae,ve,Xt,Me,de,Le=_.isCompressedTexture?_.mipmaps[_t]:_.image;if(q!==null)Ft=q.max.x-q.min.x,bt=q.max.y-q.min.y,Lt=q.isBox3?q.max.z-q.min.z:1,B=q.min.x,ae=q.min.y,ve=q.isBox3?q.min.z:0;else{let lt=Math.pow(2,-V);Ft=Math.floor(Le.width*lt),bt=Math.floor(Le.height*lt),_.isDataArrayTexture?Lt=Le.depth:_.isData3DTexture?Lt=Math.floor(Le.depth*lt):Lt=1,B=0,ae=0,ve=0}G!==null?(Xt=G.x,Me=G.y,de=G.z):(Xt=0,Me=0,de=0);let fe=pt.convert(R.format),Ot=pt.convert(R.type),It;R.isData3DTexture?(jt.setTexture3D(R,0),It=F.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(jt.setTexture2DArray(R,0),It=F.TEXTURE_2D_ARRAY):(jt.setTexture2D(R,0),It=F.TEXTURE_2D),St.activeTexture(F.TEXTURE0),St.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,R.flipY),St.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),St.pixelStorei(F.UNPACK_ALIGNMENT,R.unpackAlignment);let en=St.getParameter(F.UNPACK_ROW_LENGTH),Ce=St.getParameter(F.UNPACK_IMAGE_HEIGHT),ui=St.getParameter(F.UNPACK_SKIP_PIXELS),Ye=St.getParameter(F.UNPACK_SKIP_ROWS),Vs=St.getParameter(F.UNPACK_SKIP_IMAGES);St.pixelStorei(F.UNPACK_ROW_LENGTH,Le.width),St.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Le.height),St.pixelStorei(F.UNPACK_SKIP_PIXELS,B),St.pixelStorei(F.UNPACK_SKIP_ROWS,ae),St.pixelStorei(F.UNPACK_SKIP_IMAGES,ve);let ct=_.isDataArrayTexture||_.isData3DTexture,at=R.isDataArrayTexture||R.isData3DTexture;if(_.isDepthTexture){let lt=Jt.get(_),Bt=Jt.get(R),Zt=Jt.get(lt.__renderTarget),Kt=Jt.get(Bt.__renderTarget);St.bindFramebuffer(F.READ_FRAMEBUFFER,Zt.__webglFramebuffer),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Y=0;Y<Lt;Y++)ct&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.get(_).__webglTexture,V,ve+Y),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Jt.get(R).__webglTexture,_t,de+Y)),F.blitFramebuffer(B,ae,B+Ft,ae+bt,Xt,Me,Xt+Ft,Me+bt,F.DEPTH_BUFFER_BIT,F.NEAREST);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||_.isRenderTargetTexture||Jt.has(_)){let lt=Jt.get(_),Bt=Jt.get(R);St.bindFramebuffer(F.READ_FRAMEBUFFER,L),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let Zt=0;Zt<Lt;Zt++)ct?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,lt.__webglTexture,V,ve+Zt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,lt.__webglTexture,V),at?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.__webglTexture,_t,de+Zt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Bt.__webglTexture,_t),V!==0?F.blitFramebuffer(B,ae,B+Ft,ae+bt,Xt,Me,Xt+Ft,Me+bt,F.COLOR_BUFFER_BIT,F.NEAREST):at?F.copyTexSubImage3D(It,_t,Xt,Me,de+Zt,B,ae,Ft,bt):F.copyTexSubImage2D(It,_t,Xt,Me,B,ae,Ft,bt);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else at?_.isDataTexture||_.isData3DTexture?F.texSubImage3D(It,_t,Xt,Me,de,Ft,bt,Lt,fe,Ot,Le.data):R.isCompressedArrayTexture?F.compressedTexSubImage3D(It,_t,Xt,Me,de,Ft,bt,Lt,fe,Le.data):F.texSubImage3D(It,_t,Xt,Me,de,Ft,bt,Lt,fe,Ot,Le):_.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_t,Xt,Me,Ft,bt,fe,Ot,Le.data):_.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_t,Xt,Me,Le.width,Le.height,fe,Le.data):F.texSubImage2D(F.TEXTURE_2D,_t,Xt,Me,Ft,bt,fe,Ot,Le);St.pixelStorei(F.UNPACK_ROW_LENGTH,en),St.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce),St.pixelStorei(F.UNPACK_SKIP_PIXELS,ui),St.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),St.pixelStorei(F.UNPACK_SKIP_IMAGES,Vs),_t===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&F.generateMipmap(It),St.unbindTexture()},this.initRenderTarget=function(_){Jt.get(_).__webglFramebuffer===void 0&&jt.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?jt.setTextureCube(_,0):_.isData3DTexture?jt.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?jt.setTexture2DArray(_,0):jt.setTexture2D(_,0),St.unbindTexture()},this.resetState=function(){J=0,$=0,ut=null,St.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}});function Kl(n){let t=document.createElement("canvas");return t.width=t.height=n,t.getContext("2d")}function mv(n){let t=new Oe(n.canvas);return t.wrapS=t.wrapT=An,t.anisotropy=4,t}function _d(n,t){n.background=new se(9750765),n.fog=new Kr(14740210,.0025),n.add(new ys(14872575,15784382,1.47));let e=new Ss(16772561,2.45);e.position.set(68,107,61),n.add(e),t.shadowMap.enabled=!0,t.shadowMap.type=bs,e.castShadow=!0;let i=e.shadow;Object.assign(i.camera,{left:-118,right:118,top:106,bottom:-106,near:2,far:285}),i.camera.updateProjectionMatrix();let s=innerWidth<720?2048:Math.min(4096,t.capabilities.maxTextureSize);i.mapSize.set(s,s),i.bias=-13e-5,i.normalBias=.042,i.radius=1.7;let r=new be(new ma(420,32,16),new Xn({side:mn,depthWrite:!1,uniforms:{lightDir:{value:e.position.clone().normalize()}},vertexShader:`varying vec3 vDir;
 void main(){vDir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vDir;uniform vec3 lightDir;
 float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
 float noise(vec2 p){vec2 f=fract(p),i=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(vDir);float a=clamp(d.y,0.,1.);
 vec3 c=mix(vec3(.84,.91,.97),vec3(.088,.33,.68),pow(a,.59));
 vec2 p=d.xz/(a+.13)*vec2(2.6,5.);
 float n=.55*noise(p)+.26*noise(p*2.21)+.13*noise(p*4.67)+.06*noise(p*9.7);
 c=mix(c,vec3(.99,.98,.95),smoothstep(.5,.78,n)*.73*smoothstep(.04,.34,a));
 float l=max(dot(lightDir,d),0.);
 gl_FragColor=vec4(c+vec3(1.,.87,.69)*(.31*pow(l,14.)+.65*pow(l,260.)),1.);
 #include <colorspace_fragment>
 }`}));r.renderOrder=50,n.add(r)}function xd(n,t,e,i,s){let r=Kl(n),a=n/t,o=n/e;r.fillStyle="#909090",r.fillRect(0,0,n,n);for(let f=0;f<t;f++)for(let u=0;u<e;u++){let d=Math.floor(209+Si()*42),x=f*a,b=u*o;r.fillStyle="rgb("+d+","+d+","+(d-3)+")",r.fillRect(x+1,b+1,a-1,o-1),r.fillStyle="#ffffff38",r.fillRect(x+1,b+1,a-1,1),r.fillStyle="#00000021",r.fillRect(x+1,b+o-1,a-1,1)}let l=r.getImageData(0,0,n,n);for(let f=0;f<l.data.length;f+=4){let u=(Si()-.5)*23;for(let d=0;d<3;d++)l.data[f+d]+=u}r.putImageData(l,0,0);let c=mv(r),h=new tn({map:c,bumpMap:c,bumpScale:.009,roughness:s});return h.customProgramCacheKey=()=>"cladding"+i,h.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vec2 plane=abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy);
   vMapUv=plane/${i.toFixed(3)};
   vBumpMapUv=vMapUv;`)},h}function gv(){let n=Kl(256);for(let e=0;e<28;e++){let i=e*2.4,s=60+Si()*54,r=128+Math.cos(i)*s,a=128+Math.sin(i)*s;n.strokeStyle="#635834",n.lineWidth=1.8,n.beginPath(),n.moveTo(128,128),n.lineTo(r,a),n.stroke();for(let o=0;o<24;o++){let l=.14+Si()*.9,c=128+(r-128)*l+(Si()-.5)*27,h=128+(a-128)*l+(Si()-.5)*27,f=i+(o%2?1:-1)*(.2+Si()*.96);n.fillStyle=["#779558","#d8e995","#b4d588","#98b669","#f1f7b3"][Math.floor(Si()*5)],n.beginPath(),n.ellipse(c,h,6+Si()*7,2+Si()*3,f,0,Math.PI*2),n.fill()}}let t=new Oe(n.canvas);return t.colorSpace=Te,t}function xv(){let n=Kl(256),t=67,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<22;s++){let r=s*2.4,a=49+e()*58,o=128+Math.cos(r)*a,l=128+Math.sin(r)*a;n.strokeStyle="#493d32",n.lineWidth=2,n.beginPath(),n.moveTo(128,128),n.lineTo(o,l),n.stroke();for(let c=0;c<16;c++){let h=.17+e()*.82,f=128+(o-128)*h+(e()-.5)*29,u=128+(l-128)*h+(e()-.5)*29;if(n.fillStyle=["#4b733c","#71954b","#96ad62"][Math.floor(e()*3)],n.beginPath(),n.ellipse(f,u,6+e()*5,2+e()*2,r,0,Math.PI*2),n.fill(),c%4===0){let d=["#d56094","#ee8fb6","#b74d85"][Math.floor(e()*3)];n.fillStyle=d;for(let x=0;x<4;x++){let b=x*Math.PI/2;n.beginPath(),n.ellipse(f+Math.cos(b)*4,u+Math.sin(b)*4,4.4,2.5,b,0,Math.PI*2),n.fill()}}}}let i=new Oe(n.canvas);return i.colorSpace=Te,i}function vd(){let n=new bn,t=new bn,e=new bn,i=new dn,s=new dn,r=new Set([4548212,6517888,4478051,5792354,4806996,6452611,3425866,5069664,6583162,5592145,4675925,8622995,9997689,4605001]),a=new Set([15194555,14209730,11774617,14207923,12104874,14800827,13880501,14342089,12433063,14801094,12236463,13091770,11905944,10920859,9673892,11184547,14013385,13546913,13158847]),o=new Set([13945785,12156521,12037024,11709346,9538693,9604741,9407105,12369334,12632248,12960956]);function l(p,m,v,T,M){return r.has(p)&&v>.45?e:o.has(p)?t:a.has(p)&&v>.25&&Math.max(m,T)>.28?n:M}let c=new gr({map:gv(),alphaTest:.43,side:zn}),h=new tn({roughness:.18,metalness:.23}),f=new Hi(128,{generateMipmaps:!0,minFilter:kn}),u=new _i(.35,540,f);h.onBeforeCompile=p=>{p.uniforms.court={value:f.texture},p.vertexShader=`varying vec3 pointWS;
`+p.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pointWS=(instanceMatrix*vec4(position,1.)).xyz;`),p.fragmentShader=`varying vec3 pointWS;uniform samplerCube court;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 eye=normalize(cameraPosition-pointWS);
  vec3 n=transformDirectionByInverseViewMatrix(normal,viewMatrix);
  vec3 ray=reflect(-eye,n);
  vec3 env=textureLod(court,ray,1.1).rgb;
  float f=pow(1.-clamp(dot(eye,n),0.,1.),3.);
  outgoingLight=outgoingLight*.61+env*vec3(.61,.79,.92)*(.39+.53*f);
  #include <opaque_fragment>`)};let d=new Map([[n,xd(512,8,16,1.6,.57)],[t,xd(512,8,8,3.2,.9)],[e,h],[i,c]]);d.set(s,new gr({map:xv(),alphaTest:.43,side:zn}));function x(p,m,v){v.visible=!1,u.position.set(1,5,4),p.shadowMap.autoUpdate=!1,p.shadowMap.needsUpdate=!0,u.update(p,m),v.visible=!0}function b(p){let m=Kl(1024);m.fillStyle="white",m.fillRect(0,0,1024,1024),m.translate(512,512),m.scale(5,-5);for(let[E,w,g,S]of p)for(let A=1;A<9;A++){let P=A*.135;m.fillStyle="rgba(0,0,0,"+(.095-A*.009)+")",m.fillRect(E-g+.35-P,w-S+.35-P,2*(g-.35+P),2*(S-.35+P))}let v=new Oe(m.canvas),T=d.get(t),M=T.onBeforeCompile;T.onBeforeCompile=E=>{M(E),E.uniforms.contact={value:v},E.vertexShader=`varying vec2 aoPos;
`+E.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;aoPos=p.xz/204.8+.5;"),E.fragmentShader=`uniform sampler2D contact; varying vec2 aoPos;
`+E.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=texture2D(contact,aoPos).r;`)}}return{kind:l,mats:d,sprig:i,flower:s,pane:e,capture:x,bakeContacts:b}}var gd,Si,yd=Ws(()=>{$l();gd=117,Si=()=>(gd=gd*16807%2147483647)/2147483647});var Sd,Md=Ws(()=>{Sd={metersPerPixel:.368,originPixel:[430,218],imageSize:[850,700]}});var jl,bd=Ws(()=>{jl=[{name:"\u6559\u8CC7\u4E2D\u5FC3",boundsPx:[387,62,549,90],floors:4,historicalUses:{"1":"\u5927\u6703\u8B70\u5BA4\uFF0F\u85DD\u6587\u7A7A\u9593","2":"K \u66F8\u6559\u5BA4\uFF0F\u591A\u5143\u5B78\u7FD2\u6559\u5BA4\uFF0F\u6821\u53F2\u5BA4","3":"K \u66F8\u6559\u5BA4","4":"\u8A9E\u8A00\u5B78\u7FD2\u4E2D\u5FC3\uFF0F\u8A9E\u8A00\u6559\u5BA4"}},{name:"\u5FE0\u5B5D\u6A13\xB7\u897F\u68DF",boundsPx:[235,304,402,355],floors:5,basements:2,historicalBasements:[2],historicalUses:{"-1":"\u6A5F\u8ECA\u505C\u653E","-2":"\u6C7D\u8ECA\u505C\u653E","2":"\u7E3D\u52D9\u8655\uFF0F\u4EBA\u4E8B\u5BA4\uFF0F\u6703\u8A08\u5BA4","3":"\u96FB\u8166\u6559\u5BA4\uFF0F\u5B78\u79D1\u8FA6\u516C\u5BA4","5":"\u7E2B\u7D09\u6559\u5BA4"},uses115:{"1":"\u91AB\u8B77\u5BA4\u8207\u50B3\u9054\u5BA4","4":"\u9AD8\u4E00\u3001\u9AD8\u4E8C\u53CA\u9AD8\u4E09 11 \u73ED\u6559\u5BA4"}},{name:"\u5FE0\u5B5D\u6A13\xB7\u6771\u68DF",boundsPx:[463,305,544,355],floors:5,basements:2,historicalBasements:[1,2],historicalUses:{"-1":"\u6A5F\u8ECA\u505C\u653E","-2":"\u6C7D\u8ECA\u505C\u653E","1":"\u5B78\u52D9\u8655\uFF0F\u623F\u52D9\u7BA1\u7406\u6559\u5BA4","2":"\u6821\u9577\u5BA4\uFF0F\u6559\u52D9\u8655\uFF0F\u5BE6\u7FD2\u8F14\u5C0E\u8655","3":"\u5B78\u79D1\u8FA6\u516C\u5BA4","4":"\u9910\u98F2\u670D\u52D9\uFF0F\u793A\u7BC4\u6559\u5BA4","5":"\u8A9E\u8A00\u6559\u5BA4\uFF0F\u7A7A\u4E2D\u9732\u53F0"}},{name:"\u96C1\u7FD4\u6A13",boundsPx:[234,151,296,303],floors:5,historicalFloors:[6]},{name:"\u56DB\u7DAD\u6A13",boundsPx:[242,65,365,150],floors:3,basements:1,facilityUses:{"-1":"\u821E\u8E48\uFF0F\u684C\u7403","2":"\u79AE\u5802\uFF0F\u7C43\u7403"}},{name:"\u4FE1\u7FA9\u6A13",boundsPx:[365,94,560,140],floors:4,basements:1,historicalUses:{"-1":"\u5730\u4E0B\u505C\u8ECA"},uses115:{"1":"\u9AD8\u4E00 1 \u81F3 6 \u73ED\u6559\u5BA4","2":"\u9AD8\u4E00 7 \u81F3 10 \u73ED\u6559\u5BA4"}},{name:"\u6559\u8CC7\u9928",boundsPx:[560,80,622,150],floors:4,historicalUses:{"1":"\u5716\u66F8\u9928\u5340","2":"\u95B1\u89BD\u5BA4"}},{name:"\u4EC1\u611B\u6A13",boundsPx:[562,151,601,294],floors:4,uses115:{"1":"\u670D\u4E00\u53CA\u9910\u4E00\u5404 1 \u81F3 3 \u73ED\u6559\u5BA4"}},{name:"\u5370\u67D3\u5927\u6A13",boundsPx:[601,154,645,199],floors:4,historicalUses:{"2":"\u57FA\u790E\u7269\u7406\u5BE6\u9A57\u5BA4","3":"\u7248\u756B\u8A2D\u8A08\u6559\u5BA4","4":"\u5BB6\u653F\u6559\u5BA4"}},{name:"\u79D1\u5BE6\u6A13",boundsPx:[547,301,644,351],floors:4,basements:1,historicalUses:{"1":"\u4E2D\u9910\u6559\u5BA4","2":"\u8996\u807D\u6559\u5BA4\uFF0F\u897F\u9910\u70D8\u7119\u6559\u5BA4","3":"\u5316\u5B78\uFF0F\u7269\u7406\u5BE6\u9A57\u5BA4","4":"\u751F\u7269\uFF0F\u5730\u79D1\u5BE6\u9A57\u5BA4"}}]});function Td(n,t){let e=new gs;e.background=new se(13164517),e.add(new ys(15398655,9275509,2.15));let i=new Ss(16773335,2);i.position.set(-15,25,10),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-65,right:65,top:65,bottom:-65,near:.5,far:130}),i.shadow.camera.updateProjectionMatrix(),i.shadow.mapSize.set(innerWidth<720?512:1024,innerWidth<720?512:1024),i.shadow.bias=-2e-4,i.shadow.normalBias=.035,e.add(i);let s=new pn(69,1,.06,300),r=[...n,{name:"\u5FE0\u5B5D\u6A13\xB7\u4E2D\u592E\u5854\u6A13",boundsPx:[0,0,17,22],floors:7,kind:"tower",historical:!0},{name:"\u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",boundsPx:[0,0,43,23],floors:3}],a,o,l,c,h,f=[],u=[],d,x,b=[],p,m,v=0,T=0,M=-Math.PI/2,E=0,w=ht=>new tn({color:ht,roughness:.86}),g=w(15196884),S=w(10726048),A=w(12959408),P=w(7113091),I=w(5663593),O=w(11108696),X=w(9091525),L=w(10726050),W=w(3362376),J=document.createElement("canvas");J.width=J.height=128;let $=J.getContext("2d"),ut=$.createRadialGradient(64,64,5,64,64,63);ut.addColorStop(0,"rgba(30,38,33,.32)"),ut.addColorStop(.55,"rgba(30,38,33,.17)"),ut.addColorStop(1,"rgba(30,38,33,0)"),$.fillStyle=ut,$.fillRect(0,0,128,128);let k=new Oe(J);k.colorSpace=Te;let z=new Cn({map:k,transparent:!0,depthWrite:!1}),it=w(12884585),j=w(11449776),Vt=w(6832963),U=w(11184543),nt=w(12171439),vt=w(9324870),kt=w(10922661),yt=w(14269797),Mt=w(3423293),le=w(10793390),st=w(4415352),Yt=w(3159864),ee=w(7309451),ot=w(15262660),wt=[11911356,7441811,10319729,9016458].map(w),ft=new tn({color:12832714,metalness:.12,roughness:.42}),Gt=w(4345424),Pt=[6060160,10187879,7176298,12756859,8088688,12959153].map(w),Qt=new tn({color:15198432,emissive:15197401,emissiveIntensity:.16,roughness:.92}),Ht=w(13093056),ce=new tn({color:16774365,emissive:16114882,emissiveIntensity:.55,roughness:.65}),me=document.createElement("canvas");me.width=me.height=512;let xe=me.getContext("2d");xe.fillStyle="#dedbd1",xe.fillRect(0,0,512,512);for(let ht=0;ht<8;ht++)for(let _=0;_<8;_++){let R=218+(ht*7+_*11)%10;xe.fillStyle=`rgb(${R},${R-2},${R-7})`,xe.fillRect(_*64+1,ht*64+1,62,62)}let F=73;function Pe(){return F=F*16807%2147483647,F/2147483647}for(let ht=0;ht<24e3;ht++){let _=Math.floor(Pe()*512),R=Math.floor(Pe()*512);xe.fillStyle=ht%2?"rgba(74,72,65,.08)":"rgba(255,255,250,.12)",xe.fillRect(_,R,1,1)}let he=new Oe(me);he.colorSpace=Te,he.wrapS=he.wrapT=An,he.anisotropy=4,A.map=he,A.color.set(16777215),U.map=he;for(let ht of[A,U])ht.bumpMap=he,ht.bumpScale=.006,ht.customProgramCacheKey=()=>"interior-floor-world-uv",ht.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   #ifdef USE_MAP
    vMapUv=(modelMatrix*vec4(position,1.0)).xz/3.2;
    vBumpMapUv=vMapUv;
   #endif`)};let Ie=document.createElement("canvas");Ie.width=256,Ie.height=256;let St=Ie.getContext("2d");St.fillStyle="#d5bb98",St.fillRect(0,0,256,256);for(let ht=0;ht<350;ht++){let _=Pe()*256,R=Pe()*256;St.strokeStyle=ht%3?"rgba(95,64,37,.055)":"rgba(255,245,221,.13)",St.lineWidth=.5+Pe(),St.beginPath(),St.moveTo(R,_),St.bezierCurveTo(R+24,_-1+Pe()*2,R+55,_-1+Pe()*2,R+100,_),St.stroke()}let ze=new Oe(Ie);ze.colorSpace=Te,ze.anisotropy=4,O.map=ze,O.bumpMap=ze,O.bumpScale=.003;let Jt=document.createElement("canvas");Jt.width=512,Jt.height=256;let jt=Jt.getContext("2d");jt.fillStyle="#344f49",jt.fillRect(0,0,512,256);for(let ht=0;ht<70;ht++){let _=Pe()*512,R=Pe()*256;jt.strokeStyle="rgba(222,228,210,.025)",jt.lineWidth=4+Pe()*12,jt.beginPath(),jt.moveTo(_,R),jt.bezierCurveTo(_+22,R-8,_+50,R+8,_+85,R-2),jt.stroke()}let C=new Oe(Jt);C.colorSpace=Te,C.anisotropy=4,W.map=C,W.color.set(16777215);let y=document.createElement("canvas");y.width=y.height=256;let H=y.getContext("2d");H.fillStyle="#f3f3f1",H.fillRect(0,0,256,256);for(let ht=0;ht<2200;ht++){let _=Math.floor(Pe()*256),R=Pe()*256;H.fillStyle=ht%2?"rgba(71,76,75,.045)":"rgba(255,255,255,.16)",H.fillRect(R,_,12+Pe()*85,1)}let dt=new Oe(y);dt.colorSpace=Te,dt.anisotropy=4,ft.map=dt,ft.bumpMap=dt,ft.bumpScale=.002;let rt=document.createElement("canvas");rt.width=512,rt.height=256;let xt=rt.getContext("2d"),Ct=xt.createLinearGradient(0,0,0,256);Ct.addColorStop(0,"#9ac5d3"),Ct.addColorStop(.7,"#dbe6dc"),Ct.addColorStop(1,"#9eb99a"),xt.fillStyle=Ct,xt.fillRect(0,0,512,256);let tt=41;function Q(){return tt=tt*16807%2147483647,tt/2147483647}xt.filter="blur(2px)";for(let ht=0;ht<8;ht++){let _=ht*76-15+Q()*30,R=239-Q()*22,q=25+Q()*16;for(let G=0;G<48;G++){let V=Q()*Math.PI*2,_t=Math.sqrt(Q())*q;xt.fillStyle=["#779887","#8da997","#a3b9a5","#b2c3ad"][Math.floor(Q()*4)],xt.beginPath(),xt.ellipse(_+Math.cos(V)*_t,R+Math.sin(V)*_t*.65,5+Q()*8,4+Q()*6,0,0,Math.PI*2),xt.fill()}}xt.filter="none";let Rt=new Oe(rt);Rt.colorSpace=Te,X.map=Rt,X.color.set(16777215),X.roughness=.45;let D=document.createElement("canvas");D.width=D.height=128;let et=D.getContext("2d");et.fillStyle="#efede5",et.fillRect(0,0,128,128);for(let ht=0;ht<900;ht++){let _=ht*47%128,R=(ht*71+Math.floor(ht/128)*17)%128;et.fillStyle=ht%3?"rgba(115,112,100,.035)":"rgba(255,255,255,.12)",et.fillRect(_,R,1,1)}let K=new Oe(D);K.colorSpace=Te,K.wrapS=K.wrapT=An,K.repeat.set(2,2),g.map=K;let Et=document.createElement("canvas");Et.width=128,Et.height=256;let pt=Et.getContext("2d");pt.fillStyle="#f0eee7",pt.fillRect(0,0,128,256),pt.fillStyle="rgba(30,30,25,.14)",pt.fillRect(0,0,7,256),pt.fillRect(119,0,9,256);for(let ht of[35,43,187,195])pt.fillStyle="rgba(255,255,245,.48)",pt.fillRect(15,ht,98,3);for(let ht=0;ht<5;ht++)pt.fillStyle="rgba(245,240,220,.35)",pt.fillRect(25,70+ht*8,78-ht%2*20,2);let At=new Oe(Et);At.colorSpace=Te;for(let ht of Pt)ht.map=At;let qt=document.createElement("canvas");qt.width=qt.height=512;let ie=qt.getContext("2d");ie.fillStyle="#d0cfc7",ie.fillRect(0,0,512,512);for(let ht=0;ht<8;ht++)for(let _=0;_<8;_++){let R=205+(ht*3+_*5)%5;ie.fillStyle=`rgb(${R},${R},${R-7})`,ie.fillRect(_*64+1,ht*64+1,63,63)}ie.fillStyle="rgba(88,88,81,.18)";for(let ht=0;ht<8;ht++)ie.fillRect(ht*64,0,1,512),ie.fillRect(0,ht*64,512,1);let gt=103;function $t(){return gt=gt*16807%2147483647,gt/2147483647}for(let ht=0;ht<16e3;ht++){let _=Math.floor($t()*512),R=Math.floor($t()*512);ie.fillStyle=ht%2?"rgba(75,78,72,.1)":"rgba(255,255,245,.2)",ie.fillRect(_,R,1,1)}let re=new Oe(qt);re.colorSpace=Te,re.wrapS=re.wrapT=An,re.anisotropy=4,nt.map=re,nt.bumpMap=re,nt.bumpScale=.004,nt.color.set(16777215),nt.customProgramCacheKey=()=>"hall-floor-world-uv",nt.onBeforeCompile=ht=>{ht.vertexShader=ht.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  #ifdef USE_MAP
   vMapUv=(modelMatrix*vec4(position,1.0)).xz/4.0;
   vBumpMapUv=vMapUv;
  #endif`)};let Ut=document.createElement("canvas");Ut.width=Ut.height=512;let _e=Ut.getContext("2d");_e.fillStyle="#cca97c",_e.fillRect(0,0,512,512);for(let ht=0;ht<16;ht++){let _=ht*32;_e.fillStyle=ht%2?"#d5b58b":"#cda87b",_e.fillRect(0,_,512,31),_e.fillStyle="rgba(80,52,30,.16)",_e.fillRect(0,_,512,1);for(let R=0;R<3;R++)_e.fillRect((R*190+ht*83)%512,_,1,31);for(let R=0;R<10;R++){let q=_+3+R*7%25;_e.fillStyle="rgba(92,62,39,.055)",_e.fillRect((R*91+ht*43)%512,q,75,1)}}let qe=new Oe(Ut);qe.colorSpace=Te,qe.wrapS=qe.wrapT=An,qe.repeat.set(8,4),it.map=qe,it.color.set(16777215);let In=document.createElement("canvas");In.width=In.height=256;let cs=In.getContext("2d");cs.fillStyle="#bcbdb6",cs.fillRect(0,0,256,256);for(let ht=0;ht<8;ht++)for(let _=0;_<8;_++){let R=233+(ht*3+_*5)%10;cs.fillStyle=`rgb(${R},${R},${R-4})`,cs.fillRect(_*32+1,ht*32+1,31,31)}let Ci=new Oe(In);Ci.colorSpace=Te,Ci.wrapS=Ci.wrapT=An;let ks=new tn({map:Ci,bumpMap:Ci,bumpScale:.003,roughness:.85});ks.customProgramCacheKey=()=>"kitchen-wall-world-uv",ks.onBeforeCompile=ht=>{ht.vertexShader=ht.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  #ifdef USE_MAP
   vec3 kitchenPosition=(modelMatrix*vec4(position,1.0)).xyz;
   vec3 kitchenNormal=normalize(mat3(modelMatrix)*normal);
   vec2 kitchenUV=abs(kitchenNormal.y)>.5?kitchenPosition.xz:(abs(kitchenNormal.x)>.5?kitchenPosition.zy:kitchenPosition.xy);
   vMapUv=kitchenUV/2.4;
   vBumpMapUv=vMapUv;
  #endif`)};let Lr=new bn,Xa=new gi(.5,.7,1,4).rotateY(Math.PI/4),Ri=new gi(.31,.31,.18,12).rotateZ(Math.PI/2),En=new ti;En.moveTo(-2,.38),En.lineTo(-1.92,.78),En.lineTo(-1.18,.91),En.lineTo(-.68,1.34),En.lineTo(.72,1.34),En.lineTo(1.25,.91),En.lineTo(1.92,.77),En.lineTo(2,.38),En.closePath();let qa=new xi(En,{depth:1.7,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:1}).rotateY(Math.PI/2),Pi=new ti;Pi.moveTo(-.99,.92),Pi.lineTo(-.63,1.27),Pi.lineTo(.66,1.27),Pi.lineTo(1.02,.92),Pi.closePath();let Gs=new xi(Pi,{depth:.025,bevelEnabled:!1}).rotateY(Math.PI/2);function Z(ht,_,R,q,G,V,_t){let Ft=new be(Lr,_t);return Ft.position.set(ht,_,R),Ft.scale.set(q,G,V),Ft.receiveShadow=!0,Ft.castShadow=_t===O&&_<=1.1||_t===I&&_<=1.2&&G<1||_t===j,a.add(Ft),Ft}function ke(ht,_,R,q){f.push([ht,_,R/2+.27,q/2+.27])}function hs(ht,_){if(a){e.remove(a),a.traverse(ct=>{ct.isInstancedMesh&&ct.dispose()}),a.clear(),o&&o.dispose(),l&&l.dispose(),c&&c.dispose();for(let ct of u)ct.dispose();u=[],x&&x.dispose(),x=d=null,le.envMap=null,le.needsUpdate=!0,b=[]}a=new Fi,e.add(a),f=[];let R=r[ht],[q,G,V,_t]=R.boundsPx,Ft=document.createElement("canvas");Ft.width=1024,Ft.height=192;let bt=Ft.getContext("2d");bt.fillStyle="#315b55",bt.fillRect(0,0,1024,192),bt.fillStyle="#f5f2db",bt.font="bold 76px sans-serif",bt.fillText(R.name+"  \xB7  "+(_<0?"B"+-_:_+" \u6A13"),38,102),bt.font="38px sans-serif",bt.fillText("\u793A\u610F\u5C0E\u89BD",40,160),o=new Oe(Ft),o.colorSpace=Te,l=new Cn({map:o}),c=new dn(2.7,.5);function Lt(ct,at){let lt=new be(c,l);lt.position.set(ct,2.35,at),lt.rotation.y=Math.PI,a.add(lt)}let B=R.kind==="tower"?7:os.clamp(Math.max(V-q,_t-G)*t,18,75),ae=R.name==="\u56DB\u7DAD\u6A13"&&_===2,ve=R.name==="\u6559\u8CC7\u9928"&&(_===1||_===2),Xt=R.name==="\u79D1\u5BE6\u6A13"&&_===1,Me=R.name==="\u56DB\u7DAD\u6A13"&&_===-1,de=R.kind==="tower"?8:os.clamp(Math.min(V-q,_t-G)*t,ae?20:9,ae?32:ve?23:17),Le=Math.max(2,Math.round(B/7)),fe=B/Le,Ot=de-3.2,It=-3.2/2-Ot/2;h={length:B,depth:de};let en=Math.max(B+20,de+10)/2;Object.assign(i.shadow.camera,{left:-en,right:en,top:en,bottom:-en}),i.shadow.camera.updateProjectionMatrix();let Ce=[...Array.from({length:R.basements||0},(ct,at)=>-(R.basements-at)),...Array.from({length:R.floors},(ct,at)=>at+1),...R.historicalFloors||[]],ui=Ce.indexOf(_);m=Ce[ui-1],p=Ce[ui+1];function Ye(ct){Z(-B/2,1.8,-Ot/2,.16,3.6,de,ct),ke(-B/2,-Ot/2,.16,de),Z(B/2,1.8,It,.16,3.6,Ot,ct),ke(B/2,It,.16,Ot)}function Vs(){let ct=B/2+2,at=6.4,lt=20;Z(B/2+1,-.1,0,2,.2,3.2,A);let Bt=B/2+4.25;for(let Zt of[-1,1])Z(Bt,1.8,Zt*1.65,8.5,11,.15,g);Z(Bt,7.25,0,8.5,.15,3.45,Qt),Z(B/2+8.5,1.8,0,.15,11,3.4,g);for(let Zt=0;Zt<3;Zt++)Z(B/2+1.4+Zt*2.5,7.14,0,1.15,.04,.34,ce);for(let[Zt,Kt,Y]of[[-1,-.8,m],[1,.8,p]]){let Tt=document.createElement("canvas");Tt.width=512,Tt.height=128;let te=Tt.getContext("2d");te.fillStyle="#315b55",te.fillRect(0,0,512,128),te.fillStyle="#fff8e5",te.font="bold 50px sans-serif",te.textAlign="center";let Ne=Y!==void 0&&(R.historical||(Y<0?(R.historicalBasements||[]).includes(-Y):(R.historicalFloors||[]).includes(Y)));te.fillText(Y===void 0?Zt>0?"\u9802\u5C64":"\u5E95\u5C64":(Zt>0?"\u4E0A\u6A13 \u2192 ":"\u4E0B\u6A13 \u2192 ")+(Y<0?"B"+-Y:Y+" \u6A13")+(Ne?" \u820A\u5716":""),256,83);let Be=new Oe(Tt);Be.colorSpace=Te;let rn=new Cn({map:Be}),Yn=new dn(1.3,.33);u.push(Be,rn,Yn);let Vn=new be(Yn,rn);if(Vn.rotation.y=-Math.PI/2,Vn.position.set(ct-.06,2.65,Kt),a.add(Vn),Y===void 0){Z(ct,.9,Kt,.15,1.8,1.42,S);continue}for(let Zn=0;Zn<lt;Zn++){let Hs=ct+(Zn+.5)*at/lt,Ka=Zt*3.7*(Zn+1)/lt;if(Z(Hs,Ka-.05,Kt,at/lt+.005,.1,1.42,A),Z(Hs-at/lt/2,Ka-Zt*3.7/(lt*2),Kt,.035,3.7/lt,1.42,S),Z(Hs+at/lt/2-.035,Ka+.006,Kt,.035,.015,1.38,S),Zn%5===0)for(let rp of[-1,1])Z(Hs,Ka+.48,Kt+rp*.69,.045,.95,.045,I)}for(let Zn of[-1,1]){let Hs=Z(ct+at/2,Zt*3.7/2+.94,Kt+Zn*.69,Math.hypot(at,3.7),.06,.06,I);Hs.rotation.z=Zt*Math.atan2(3.7,at)}}}if(Vs(),R.kind==="tower"){Z(0,-.1,-Ot/2,B,.2,de,A),Z(0,3.65,-Ot/2,B,.2,de,Qt),Ye(g);for(let ct of[1.6,-1.6-Ot])Z(0,1.8,ct,B,3.6,.16,g),ke(0,ct,B,.16);Z(0,1.45,-1.5-Ot,2.1,2.5,.09,S),Z(0,1.45,-1.43-Ot,.05,2.4,.04,I),Lt(0,1.49),v=-B/2+1.2,T=0,M=-Math.PI/2,E=0;return}if(Me){let Kt=function(Y,Tt){let te=document.createElement("canvas");te.width=512,te.height=128;let Ne=te.getContext("2d");Ne.fillStyle="#315b55",Ne.fillRect(0,0,512,128),Ne.fillStyle="#f5f2db",Ne.font="bold 56px sans-serif",Ne.textAlign="center",Ne.fillText(Y,256,86);let Be=new Oe(te);Be.colorSpace=Te;let rn=new Cn({map:Be}),Yn=new dn(1.65,.4);u.push(Be,rn,Yn);let Vn=new be(Yn,rn);Vn.position.set(Tt,2.92,-1.48),a.add(Vn)};Z(0,-.1,-Ot/2,B,.2,de,nt),Z(0,3.65,-Ot/2,B,.2,de,Qt),Ye(g);for(let Y of[1.6,-1.6-Ot])Z(0,1.8,Y,B,3.6,.16,g),ke(0,Y,B,.16);Z(0,1.8,It,.16,3.6,Ot,g),ke(0,It,.16,Ot);let ct=-B/4,at=B/2-.25,lt=-1.6-Ot+.1;Z(ct,.015,It,at,.03,Ot,Mt);let Bt=-B/2+3,Zt=3.2;for(let[Y,Tt]of[[-B/2,Bt-Zt/2],[Bt+Zt/2,0]])if(Tt>Y){Z((Y+Tt)/2,1.45,-1.6,Tt-Y,2.9,.14,O),ke((Y+Tt)/2,-1.6,Tt-Y,.14);for(let te=Y+1;te<Tt;te+=1)Z(te,1.45,-1.51,.025,2.85,.035,I)}Z(Bt,3.25,-1.6,Zt,.7,.14,g),Kt("\u821E\u8E48\u6559\u5BA4",Bt),Kt("\u684C\u7403\u5834",B/4),Z(B/4,3.3,-1.48,.05,.45,.05,I),Z(ct,.45,lt,at,.9,.08,O),b.push(Z(ct,2.02,lt+.06,at,2.15,.05,le)),x=new Hi(128,{generateMipmaps:!0,minFilter:kn}),le.envMap=x.texture,le.color.set(16777215),le.metalness=.9,le.roughness=.08,le.envMapIntensity=1.15,le.needsUpdate=!0,d=new _i(.1,90,x),d.position.set(ct,1.7,It);for(let Y=-B/2+1;Y<0;Y+=2.5)Z(Y,2.02,lt+.1,.055,2.16,.04,I);for(let Y of[1.05,1.28])Z(ct,Y,lt+.4,at,.045,.05,ft);for(let Y=-B/2+1;Y<0;Y+=3)Z(Y,.63,lt+.4,.05,1.24,.05,ft);for(let Y=1;Y<6;Y++)Z(ct,.035,-1.6-Ot*Y/6,at,.008,.025,Ht);for(let Y=4;Y<B/2-2;Y+=5){let Tt=It;Z(Y,.76,Tt,1.53,.08,2.74,st),Z(Y,.82,Tt,1.5,.025,.025,g);for(let te of[-1,1])Z(Y+te*.75,.805,Tt,.02,.01,2.74,g),Z(Y,.805,Tt+te*1.35,1.53,.01,.02,g);Z(Y,.9,Tt,1.5,.16,.025,I),Z(Y,.98,Tt,1.5,.025,.035,g);for(let te of[-1,1])for(let Ne of[-1,1])Z(Y+te*.58,.36,Tt+Ne*1.05,.06,.72,.06,I);Z(Y,.009,Tt,1.65,.008,2.85,z),ke(Y,Tt,1.53,2.74)}for(let Y=-B/2+3;Y<B/2;Y+=5)for(let Tt of[-2.4,It,-Ot])Z(Y,3.53,Tt,1,.04,.32,ce);for(let Y=-B/2+2;Y<B/2;Y+=2.4)Z(Y,3.535,-Ot/2,.025,.01,de,Ht);for(let Y=-1.6-Ot+2;Y<1.6;Y+=2.4)Z(0,3.535,Y,B,.01,.025,Ht);for(let Y=-B/2+5;Y<B/2;Y+=14)Lt(Y,1.49);v=-B/2+1.2,T=0,M=-Math.PI/2,E=0;return}if(ae){Z(0,-.1,-Ot/2,B,.2,de,nt),Z(0,5.6,-Ot/2,B,.2,de,Qt),Ye(g);for(let Y of[-1,1])Z(Y*B/2,4.6,-Ot/2,.16,2,de,g);for(let Y of[1.6,-1.6-Ot])Z(0,2.8,Y,B,5.6,.16,g),ke(0,Y,B,.16);let ct=2.5,at=It,lt=Math.min(28,B-12),Bt=Math.min(15,Ot-3);for(let Y of[-1,1]){Z(ct,.012,at+Y*Bt/2,lt,.012,.055,g),Z(ct+Y*lt/2,.012,at,.055,.012,Bt,g);let Tt=ct+Y*(lt/2-.5);Z(Tt,3.48,at,.08,1.05,1.8,g);let te=Tt+Y*.85;Z(te,1.7,at,.12,3.4,.12,I),Z((te+Tt)/2,3.3,at,.85,.1,.1,I),ke(te,at,.12,.12);let Ne=new be(new ei(.227,.02,8,24).rotateX(Math.PI/2),vt);Ne.position.set(Tt-Y*.45,3.05,at),a.add(Ne),u.push(Ne.geometry)}let Zt=new be(new ei(1.8,.025,6,48).rotateX(Math.PI/2),g);Zt.position.set(ct,.022,at),a.add(Zt),u.push(Zt.geometry),Z(ct,.012,at,.055,.012,Bt,g);for(let Y=-B/2+3;Y<B/2-2;Y+=5){Z(Y,4.75,-1.6-Ot+.1,3.6,1,.05,X);for(let Tt of[-1.75,0,1.75])Z(Y+Tt,4.75,-1.6-Ot+.16,.05,1.04,.06,S)}Z(-B/2+4,.04,It,7,.08,Math.min(10,Ot-1),it),Z(-B/2+.12,2.7,It,.12,5.4,Math.min(10,Ot),Vt),Z(-B/2+.22,3.1,It,.07,2.2,4.6,g);let Kt=Math.min(9,Math.floor((Ot-4)/2));for(let Y=0;Y<Kt;Y++){let Tt=-3.2-Y*2,te=-B/2+9,Ne=B/2-2;for(let Be=te;Be<Ne;Be+=1.1){Z(Be,.42,Tt,.78,.12,.64,j),Z(Be,.77,Tt-.29,.78,.64,.1,j);for(let rn of[-1,1])Z(Be+rn*.29,.19,Tt,.06,.38,.5,I)}ke((te+Ne)/2,Tt,Ne-te,.75)}Z(1,3.55,-1.6-Ot+.65,B-2,.16,1.3,it),Z(1,4.45,-1.6-Ot+1.25,B-2,.06,.06,vt);for(let Y=-B/2+1;Y<B/2;Y+=2.4)Z(Y,4,-1.6-Ot+1.25,.06,.9,.06,vt);for(let Y=-B/2+4;Y<B/2;Y+=5)for(let Tt of[-3.5,-Ot/2-1.6,-Ot])Z(Y,5.48,Tt,1,.045,.35,ce);for(let Y=-B/2+2;Y<B/2;Y+=2.4)Z(Y,5.49,-Ot/2,.025,.01,de,Ht);for(let Y=-1.6-Ot+2;Y<1.6;Y+=2.4)Z(0,5.49,Y,B,.01,.025,Ht);for(let Y=-B/2+5;Y<B/2;Y+=14)Lt(Y,1.49);v=-B/2+1.2,T=0,M=-Math.PI/2,E=0;return}if(ve){Z(0,-.1,-Ot/2,B,.2,de,U),Z(0,3.65,-Ot/2,B,.2,de,Qt),Ye(g);for(let at of[1.6,-1.6-Ot])Z(0,1.8,at,B,3.6,.16,g),ke(0,at,B,.16);for(let at=-B/2+3;at<B/2;at+=5)for(let lt of[-2.4,-Ot/2-1.6,-Ot])Z(at,3.53,lt,1.2,.04,.36,ce);for(let at=-B/2+2;at<B/2;at+=2.4)Z(at,3.535,-Ot/2,.025,.01,de,Ht);for(let at=-1.6-Ot+2;at<1.6;at+=2.4)Z(0,3.535,at,B,.01,.025,Ht);for(let at=-B/2+5;at<B/2-2;at+=8)for(let lt of[-5,-Ot+2]){Z(at,3.39,lt,.12,.28,.12,I);for(let Bt=0;Bt<4;Bt++){let Zt=Bt*Math.PI/2,Kt=Z(at+Math.cos(Zt)*.44,3.23,lt+Math.sin(Zt)*.44,.78,.025,.11,I);Kt.rotation.y=-Zt}}if(_===1){Z(0,.53,-2.75,3.6,1.06,.8,O),Z(0,1.1,-2.75,3.75,.08,.9,ft),ke(0,-2.75,3.6,.8);let at=document.createElement("canvas");at.width=512,at.height=128;let lt=at.getContext("2d");lt.fillStyle="#315b55",lt.fillRect(0,0,512,128),lt.fillStyle="#f5f2db",lt.font="bold 52px sans-serif",lt.textAlign="center",lt.fillText("\u5716\u66F8\u9928\u30FB\u793A\u610F",256,84);let Bt=new Oe(at);Bt.colorSpace=Te;let Zt=new Cn({map:Bt}),Kt=new dn(1.6,.4);u.push(Bt,Zt,Kt);let Y=new be(Kt,Zt);Y.position.set(0,.62,-2.32),a.add(Y)}let ct=Pt.map(()=>[]);for(let at=0;at<3;at++)for(let lt=0;lt<2;lt++){let Bt=-B/2+4+at*(B-8)/2,Zt=-5.2-lt*5;Z(Bt,.009,Zt,2.45,.008,.8,z),Z(Bt,1.1,Zt-.24,2.25,2.2,.05,O);for(let Kt of[-1,1])Z(Bt+Kt*1.15,1.1,Zt,.07,2.2,.5,O);for(let Kt=0;Kt<5;Kt++)if(Z(Bt,.08+Kt*.51,Zt,2.35,.07,.5,O),Kt!==4)for(let Y=0;Y<17;Y++)ct[(Y+Kt+at*2+lt)%Pt.length].push(new we().makeScale(.09,.3,.3).setPosition(Bt-1.02+Y*.125,.28+Kt*.51,Zt));ke(Bt,Zt,2.35,.5)}for(let at=0;at<ct.length;at++){let lt=new xs(Lr,Pt[at],ct[at].length);ct[at].forEach((Bt,Zt)=>lt.setMatrixAt(Zt,Bt)),lt.instanceMatrix.needsUpdate=!0,a.add(lt)}for(let at=0;at<3;at++){let lt=-B/2+4+at*(B-8)/2,Bt=-Ot+1.1;Z(lt,.74,Bt,2.1,.1,1,O),Z(lt,.009,Bt,2.15,.008,1.05,z);for(let Zt of[-1,1])for(let Kt of[-1,1])Z(lt+Zt*.85,.35,Bt+Kt*.35,.06,.7,.06,I);ke(lt,Bt,2.1,1)}for(let at=-B/2+5;at<B/2;at+=14)Lt(at,1.49);v=-B/2+1.2,T=0,M=-Math.PI/2,E=0;return}if(Xt){Z(0,-.1,-Ot/2,B,.2,de,A),Z(0,3.65,-Ot/2,B,.2,de,Qt),Ye(ks);for(let ct of[1.6,-1.6-Ot])Z(0,1.8,ct,B,3.6,.16,ks),ke(0,ct,B,.16);for(let ct=-B/2+3;ct<B/2;ct+=5)for(let at of[-2.2,-6.2,-10.5])Z(ct,3.53,at,1.15,.04,.35,ce);a.add(new va(16774887,.45));for(let ct of[-5,-10])Z(0,3.35,ct,B-2,.35,.75,ft);for(let ct=-B/2+4;ct<B/2-2;ct+=7)for(let at of[-2.8,-7.5]){Z(ct,3.34,at,.16,.25,.16,I);for(let lt=0;lt<4;lt++){let Bt=lt*Math.PI/2,Zt=Z(ct+Math.cos(Bt)*.48,3.22,at+Math.sin(Bt)*.48,.85,.025,.12,I);Zt.rotation.y=-Bt}}for(let ct=-B/2+6;ct<B/2-2;ct+=6)for(let at of[-5,-10]){Z(ct,.43,at,3.8,.86,1.35,ft),Z(ct,.89,at,3.9,.07,1.45,ft);for(let Bt of[-1.38,-.46,.46,1.38])Z(ct+Bt,.43,at+.68,.025,.74,.02,Gt);Z(ct,.91,at+.58,3.7,.015,.025,g),Z(ct-.95,.94,at,1.3,.025,.82,Gt);for(let Bt of[-1.25,-.7])Z(ct+Bt,.96,at,.38,.035,.38,I),Z(ct+Bt,.98,at,.24,.02,.24,ft);Z(ct+1,.94,at,1,.025,.72,Gt),Z(ct+1,.965,at,.8,.025,.53,ft),Z(ct+1.3,1.13,at-.48,.05,.35,.05,ft),Z(ct+1.12,1.3,at-.48,.4,.05,.05,ft);let lt=new be(Xa,ft);lt.position.set(ct,2.75,at),lt.scale.set(3.9,.45,1.55),lt.receiveShadow=!0,a.add(lt),Z(ct,3.3,at,1.15,.75,.75,ft),Z(ct,.009,at,4,.008,1.55,z),ke(ct,at,3.9,1.45)}for(let ct=-B/2+5;ct<B/2;ct+=14)Lt(ct,1.49);v=-B/2+1.2,T=0,M=-Math.PI/2,E=0;return}if(ht===r.length-1||_<0&&(R.name==="\u4FE1\u7FA9\u6A13"||R.name.startsWith("\u5FE0\u5B5D\u6A13"))){for(let lt=-B/2+5;lt<B/2;lt+=14)Lt(lt,1.48);let ct=_<0;Z(0,-.1,-Ot/2,B,.2,de,ct?kt:A),Z(0,3.65,-Ot/2,B,.2,de,Qt),Ye(S);for(let lt of[1.6,-1.6-Ot]){Z(0,ct?1.8:.6,lt,B,ct?3.6:1.2,.14,ct?g:S),ke(0,lt,B,.14);for(let Bt=0;Bt<=Le;Bt++){let Zt=-B/2+Bt*fe;Z(Zt,1.8,lt,.25,3.6,.25,I),ct&&Z(Zt,.45,lt,.28,.12,.28,yt)}}if(ct){for(let lt=-B/2+3;lt<B/2;lt+=5)Z(lt,3.52,0,1,.04,.3,ce);Z(0,3.4,It,B-1,.2,.4,ft)}let at=ct?Math.max(2,Math.floor(B/(_===-2?2.7:1.1))):Le*2;for(let lt=0;lt<at;lt++){let Bt=-B/2+(lt+.5)*B/at;Z(Bt,.015,It,.05,.025,Ot-.7,g)}if(ct){let lt=function(Y,Tt,te=1){let Ne=new be(Ri,Yt);Ne.position.set(Y,.31*te,Tt),Ne.scale.setScalar(te),Ne.castShadow=!0,a.add(Ne)},Bt=function(Y,Tt,te){let Ne=new be(qa,wt[te%wt.length]);Ne.position.set(Y-.85,0,Tt),Ne.receiveShadow=!0,a.add(Ne);for(let Be of[-.88,.855]){let rn=new be(Gs,ee);rn.position.set(Y+Be,0,Tt),a.add(rn)}Z(Y,.71,Tt+1.94,1.4,.12,.08,ot),Z(Y,.71,Tt-1.94,1.4,.1,.08,Vt),Z(Y,.009,Tt,1.9,.008,4.2,z);for(let Be of[-.84,.84])for(let rn of[-1.28,1.28])lt(Y+Be,Tt+rn);ke(Y,Tt,1.85,4.15)},Zt=function(Y,Tt,te){for(let Ne of[-.65,.65])lt(Y,Tt+Ne,.72);Z(Y,.58,Tt,.48,.38,1.22,wt[te%wt.length]),Z(Y,.88,Tt+.06,.4,.12,.58,I),Z(Y,.94,Tt-.58,.08,.8,.08,ft),Z(Y,1.31,Tt-.58,.63,.06,.06,I),Z(Y,.01,Tt,.65,.008,1.65,z),ke(Y,Tt,.6,1.65)},Kt=Math.min(5,Math.max(1,Math.floor((B-8)/10)));for(let Y=0;Y<Kt;Y++){let Tt=-B/2+(Y+1)*B/(Kt+1);_===-2?Bt(Tt,It,Y):Zt(Tt,It,Y)}}v=-B/2+1.2,T=0,M=-Math.PI/2,E=0;return}Z(0,-.1,-Ot/2,B,.2,de,A),Z(0,3.65,-Ot/2,B,.2,de,Qt),Z(0,.04,0,B,.035,3.2,S);for(let ct=-B/2+2;ct<B/2;ct+=2)Z(ct,.06,0,.025,.012,3.1,L);for(let ct=-B/2+5;ct<B/2;ct+=14)Lt(ct,1.49);for(let ct=-B/2+3;ct<B/2;ct+=5)Z(ct,3.53,0,1,.035,.38,ce);Z(0,1.8,1.6,B,3.6,.16,g),ke(0,1.6,B,.16),Ye(g);for(let ct=0;ct<Le;ct++){let at=-B/2+fe*(ct+.5),lt=Math.min(1.6,fe*.28),Bt=at-fe*.28,Zt=at-fe/2,Kt=at+fe/2;for(let[Tt,te]of[[Zt,Bt-lt/2],[Bt+lt/2,Kt]])te>Tt&&(Z((Tt+te)/2,1.8,-1.6,te-Tt,3.6,.14,g),Z((Tt+te)/2,.11,-1.68,te-Tt,.22,.05,S),ke((Tt+te)/2,-1.6,te-Tt,.14));if(Z(Bt,2.95,-1.6,lt,1.3,.14,g),_>0&&Z(Bt,2.75,-1.68,lt-.15,.38,.04,X),Z(Bt-lt/2,1.15,-1.59,.08,2.3,.2,O),Z(Bt+lt/2,1.15,-1.59,.08,2.3,.2,O),ct){let Tt=Zt;Z(Tt,1.8,It,.14,3.6,Ot,g),ke(Tt,It,.14,Ot)}let Y=-1.6-Ot;if(_<0)Z(at,1.8,Y,fe,3.6,.16,g);else{Z(at,.55,Y,fe,1.1,.16,g),Z(at,3.18,Y,fe,.84,.16,g);for(let Tt of[-.5,0,.5])Z(at+Tt*fe,2.1,Y,.12,2.05,.2,S);for(let Tt of[-.25,.25])Z(at+Tt*fe,2.1,Y,fe*.48,1.9,.05,X);Z(at,2.05,Y,fe,.08,.2,S)}if(Z(at,3.53,It,1.1,.045,.32,ce),_>0){let Tt=Math.min(2.7,fe*.48);Z(at,1.93,-1.68,Tt,1.2,.04,W);for(let te of[1.31,2.55])Z(at,te,-1.7,Tt+.12,.06,.09,S);for(let te of[-1,1])Z(at+te*Tt/2,1.93,-1.7,.06,1.25,.09,S);Z(at,1.93,-1.713,.025,1.18,.025,I),Z(at,1.27,-1.76,Tt+.12,.045,.16,S);for(let te of[-.24,.24])for(let Ne of[-.25,.25]){let Be=at+te*fe,rn=It+Ne*Ot;Z(Be,.73,rn,1.1,.09,.55,O),Z(Be,.008,rn,1.15,.008,.62,z);for(let Vn of[-1,1])for(let Zn of[-1,1])Z(Be+Vn*.42,.35,rn+Zn*.2,.045,.7,.045,I);for(let Vn of[-1,1])Z(Be,.15,rn+Vn*.2,.88,.035,.035,I);let Yn=rn-.68;Z(Be,.46,Yn,.5,.06,.45,O),Z(Be,.74,Yn-.21,.5,.5,.06,O);for(let Vn of[-1,1])for(let Zn of[-1,1])Z(Be+Vn*.2,.22,Yn+Zn*.17,.035,.44,.035,I);Z(Be,.009,Yn,.55,.008,.5,z),ke(Be,rn,1.1,.55),ke(Be,Yn,.5,.45)}}}if(Z(0,.12,1.48,B,.22,.09,S),Z(0,.95,1.48,B,.13,.09,P),_>0)for(let ct=0;ct<Le;ct++)Z(-B/2+fe*(ct+.5),2.8,1.47,Math.min(1.4,fe*.4),.5,.06,X);v=-B/2+1.2,T=0,M=-Math.PI/2,E=0}function Ya(ht,_){let R=h.length/2,q=R+2;return ht>R-.3?!(ht>q+6.4+.3||Math.abs(_)>1.3||ht>q-.25&&(Math.abs(_)<.3||(_>0?p:m)===void 0)):ht>-R+.3&&_<1.3&&_>-(h.depth-1.6)+.3&&!f.some(([G,V,_t,Ft])=>Math.abs(ht-G)<_t&&Math.abs(_-V)<Ft)}function Za(ht,_,R){let q=R*(_*Math.cos(M)-ht*Math.sin(M)),G=R*(-ht*Math.cos(M)-_*Math.sin(M));if(Ya(v+q,T)&&(v+=q),Ya(v,T+G)&&(T+=G),v>h.length/2+8.25)return T>0?p:m}function Ja(ht){v=h.length/2+1,T=ht?-.8:.8,M=Math.PI/2,E=0}function $a(){let ht=os.clamp((v-h.length/2-2)/6.4,0,1);return Math.floor(ht*20)*3.7/20*(T>0?1:-1)}function gc(ht,_){M-=ht*.005,E=os.clamp(E-_*.005,-1.3,1.3)}function xc(ht){if(d){for(let _ of b)_.visible=!1;d.update(ht,e);for(let _ of b)_.visible=!0;d=null}s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),s.position.set(v,1.65+$a(),T),s.rotation.set(E,M,0,"YXZ"),ht.render(e,s)}return{choices:r,create:hs,move:Za,arrive:Ja,turn:gc,render:xc,get elevation(){return $a()},get state(){return[v,T,M,E].join(",")}}}var wd=Ws(()=>{$l()});var Uv=ap(()=>{$l();yd();Md();bd();wd();var wn=new gs,Da=new pn(69,1,.06,600),li=new Yl({antialias:!0});document.body.append(li.domElement);function Ld(){li.setPixelRatio(Math.min(1.6,devicePixelRatio)),li.setSize(innerWidth,innerHeight),Da.aspect=innerWidth/innerHeight,Da.updateProjectionMatrix()}onresize=Ld;Ld();_d(wn,li);var qi=vd(),Gn=new Map,oc=[],Ls=new bn;function mt(n,t,e,i,s,r,a,o=Ls){o===Ls&&(o=qi.kind(a,i,s,r,Ls)),Gn.has(o)||Gn.set(o,[]),Gn.get(o).push([new we().makeScale(i,s,r).setPosition(n,t,e),new se(a)])}function Re(n,t,e,i){oc.push([n,t,e/2+.34,i/2+.34])}var{metersPerPixel:Ge,originPixel:[yv,Mv]}=Sd,Ve=n=>(n-yv)*Ge,Ke=n=>(n-Mv)*Ge,Qe=11774617,ye=14209730,je=7828323,jh=jl.map(({name:n,boundsPx:t,floors:e})=>[n,...t,e]),Ds=15194555,Ue=16183519,qh=11032899,ls=4548212,Sv=2570054;for(let[n,t,e,i,s,r]of jh){let x=function(v,T,M,E,w,g,S){mt(Ve((v+M)/2),h+w,Ke((T+E)/2),(M-v)*Ge,g,(E-T)*Ge,S)},b=function(v,T,M,E,w){let g=Ve((v+M)/2),S=Ke((T+E)/2),A=(M-v)*Ge,P=(E-T)*Ge;for(let I of[-1,1])for(let O of[!1,!0]){let X=O?.31:.19,L=h+.24+(O?w:w/2),W=O?.085:w,J=O?15065038:13025711;mt(g+I*A/2,L,S,X,W,P+X,J),mt(g,L,S+I*P/2,A,W,X,J)}},p=function(v,T,M,E,w){x(v,T,M,E,.25+w/2,w,13683899),x(v-.7,T-.7,M+.7,E+.7,w+.18,.15,9539204),x(v-1,T-1,M+1,E+1,w+.34,.18,Ue);let g=Ve((v+M)/2),S=Ke(E)+.04;mt(g,h+1.31,S,1.18,2.12,.09,6450025);for(let A=0;A<5;A++)mt(g,h+1.68+A*.08,S+.06,.91,.044,.08,10396827)},a=Ve((t+i)/2),o=Ke((e+s)/2),l=(i-t)*Ge,c=(s-e)*Ge,h=r*3.7,f=n.startsWith("\u5FE0\u5B5D\u6A13");Re(a,o,l,c),mt(a,h/2,o,l,h,c,f?Qe:Ds);for(let v=0;v<r;v++){let T=v*3.7;mt(a,T+3.55,o,l+.9,.32,c+.9,Ue);for(let M of[-1,1])for(let E of[!0,!1]){let A=function(k,z,it,j,Vt,U,nt){let vt=M*((E?l:c)/2+it);mt(a+(E?vt:k),T+z,o+(E?k:vt),E?U:j,Vt,E?j:U,nt)},w=E?c:l,g=Math.round(w/4),S=w/g,P=n==="\u96C1\u7FD4\u6A13",I=n==="\u56DB\u7DAD\u6A13",O=n==="\u4FE1\u7FA9\u6A13",X=n==="\u6559\u8CC7\u9928",L=n==="\u79D1\u5BE6\u6A13",W=n==="\u5370\u67D3\u5927\u6A13",J=n==="\u6559\u8CC7\u4E2D\u5FC3";if(E?M<0?P:!f&&!P&&!I&&!J:M<0&&(I||J)){let Vt=function(U){let nt=new ti,vt=j/2-.19;nt.moveTo(-vt,0),nt.quadraticCurveTo(0,1.25,vt,0),nt.lineTo(vt,.67),nt.lineTo(-vt,.67);let kt=new be(new xi(nt,{depth:.23,bevelEnabled:!1}),new tn({color:k}));kt.position.set(E?a-l/2-1.03:a+U,T+2.78,E?o+U:o-c/2-.38),E&&(kt.rotation.y=Math.PI/2),kt.castShadow=kt.receiveShadow=!0,wn.add(kt)},k=P?14013385:I?13546913:J?11184547:L?9673892:13158847,z=L?5661038:I?5323584:14342346;A(0,1.85,.03,w,3.69,.06,I?15920867:k),A(0,3.49,.29,w,.38,.68,I?Ue:k);let it=Math.round(w/(I?6:4.25)),j=w/it;for(let U=0;U<it;U++){let nt=(U+.5)*j-w/2,vt=nt-j/2+.15;if(A(vt,1.85,P?.52:.31,.31,3.7,P?1.1:.67,k),J&&Math.abs(nt)<j*.6){for(let Mt=1;Mt<=3;Mt++)A(nt,Mt,.14,j,.065,.19,k);continue}if(X&&v===2){A(nt,1.83,.32,j-.18,3.2,.62,11316900);let Mt=new be(new pa(1.04,1.15,48),new tn({color:14803158}));Mt.rotation.y=Math.PI/2,Mt.position.set(a+l/2+.65,T+1.85,o+nt),wn.add(Mt);let le=new be(new ra(1.05,48),new tn({color:3752004}));le.rotation.copy(Mt.rotation),le.position.copy(Mt.position),wn.add(le);continue}let kt=j*(J?.65:I?.94:.84),yt=I&&v===2?1.05:P&&v>=3?1.23:1.9;A(nt,2,.1,kt,yt,.08,U%3===1?6517888:4478051);for(let Mt=0;Mt<=4;Mt++)A(nt+kt*(Mt/4-.5),2,.17,.058,yt,.07,z);if(A(nt,2+yt*.24,.18,kt,.067,.08,z),P&&(A(nt,.52,.55,j,1.04,1.12,k),(v===3||v===2&&nt<0)&&Vt(nt),v===1||v===2&&nt>0))for(let Mt=1;Mt<4;Mt++)A(vt+Mt*j/4,1.89,.54,.12,3.12,1.15,k);if(I&&v===1){A(nt,.06,1,j,.34,2.2,Ue),A(vt,1.85,1.9,.35,3.7,.42,k),A(nt,.72,1.96,j-.3,.85,.05,12240325);for(let Mt of[.26,1.12,1.31])A(nt,Mt,2,j,.065,.095,z);for(let Mt=0;Mt<5;Mt++)A(vt+Mt*j/5,.76,2,.06,1.12,.09,z);A(nt,3.15,1.74,j,.069,.069,10042162)}if(J&&v===0&&Math.abs(nt)>j*1.6&&Vt(nt),L)for(let Mt=1;Mt<=2;Mt++)A(vt+Mt*j/3,1.85,.46,.135,3.7,.56,z);if(J||P&&v>=3||I&&v===2||L&&U%3===1){let Mt=nt+kt*.27;A(Mt,1.18,.65,.92,.7,.66,Ue);for(let le=0;le<7;le++)A(Mt,.96+le*.073,1,.54,.044,.035,7633017)}}if(J&&v===1){let U=new pr,nt=[[-1.1,2.95],[1.1,2.95],[0,.93],[-1.1,2.95]].map(([yt,Mt])=>new N(a+yt,T+Mt,o-c/2-.39));for(let yt=1;yt<4;yt++)U.add(new dr(nt[yt-1],nt[yt]));let vt=new tn({color:14870254});wn.add(new be(new ga(U,60,.068,8,!0),vt));let kt=new be(new ei(.3,.053,8,24),vt);kt.position.set(a,T+2.46,o-c/2-.39),wn.add(kt)}if(J)for(let U of[-1,1])for(let nt=0;nt<11;nt++)A(U*(2.24+nt*.16),1.85,.67,.069,3.7,.28,6909590);if(W)for(let U=0;U<8;U++)A(0,.1+U*.11,.09,w,.012,.09,9606281);continue}if(f&&M===1&&!E){A(0,1.98,.06,w,1.45,.14,5792354),A(0,.55,.42,w,1.1,.95,Qe),A(0,3.52,.68,w,.33,1.65,ye);for(let k=0;k<w;k+=.94)A(k-w/2,2,.17,.065,1.6,.1,ye);for(let k=2;k<w;k+=6){A(k-w/2,1.28,.95,.91,.61,.53,Ue);for(let z=0;z<6;z++)A(k-w/2,1.09+.075*z,1.23,.6,.035,.04,7829367)}continue}let ut=n==="\u4EC1\u611B\u6A13";if(E?P&&M===1||ut&&M===-1:M===(f||L?-1:1)&&(f||L||I||X||O)){let k=f||L?12104874:P?14800827:O?13880501:14342089,z=P?1.32:ut?1.12:1.7,it=Math.round(w/(P?4.3:O?5.6:4.9)),j=w/it;A(0,1.85,.035,w,3.69,.07,k),A(0,3.52,z/2,w,.32,z+.25,k);for(let Vt=0;Vt<it;Vt++){let U=(Vt+.5)*j-w/2;if(O&&(Vt===3||Vt===10)){v||Re(a+U,o+c/2+z+.35,4,.42);let st=new ti;if(st.moveTo(-2,0),st.lineTo(2,0),st.lineTo(2,3.7),st.lineTo(-2,3.7),st.closePath(),v){let ee=new _s;ee.absarc(0,1.9,.42,0,2*Math.PI,!0),st.holes.push(ee);for(let ot=-3;ot<=3;ot++)A(U+ot*.1,1.9,z+.14,.022,.86,.025,6710103)}let Yt=new be(new xi(st,{depth:.32,bevelEnabled:!1}),new tn({color:14801094}));Yt.position.set(a+U,T,o+c/2+z+.2),Yt.castShadow=Yt.receiveShadow=!0,wn.add(Yt),A(U,1.85,.18,4.1,3.68,.11,3618866),A(U+2.95,1.85,.14,1.92,3.64,.1,2505529);for(let ee=0;ee<11;ee++)A(U+2.95,.15+ee*.17,1.58-ee*.13,1.82,.17,.16,8094590);for(let ee=0;ee<3;ee++)A(U+2.96,.78+ee*.16,1.85,1.92,.04,.04,12369333);v===3&&(A(U+3,5.05,-.88,4.6,3.1,3.9,k),A(U+3,6.63,-.88,5,.23,4.15,Ue),A(U,3.7,1.05,4.2,.26,2.55,k));continue}if(O){v||Re(a+U-j/2+.16,o+c/2+z-.09,.34,.51),A(U,1.66,.14,j-.1,3.25,.09,7827296);for(let st of[-1,1])A(U+st*(j/2-.63),1.48,.25,.91,2.82,.08,6638649),A(U+st*(j/2-.63),2.33,.31,.71,.58,.055,11709078);A(U,1.98,.28,j-2.3,1.83,.09,8622995);for(let st=0;st<14;st++)A(U+(st-6.5)*.21,1.87,.35,.09,1.46,.05,13221801);if(A(U,2.58,.36,j-2.3,.08,.06,Ue),A(U-j/2+.16,1.85,z-.09,.34,3.7,.51,k),v){A(U,.37,z,j,.74,.2,k);for(let st=0;st<3;st++)A(U,.78+st*.16,z,j,.039,.05,7829613);for(let st=0;st<6;st++)A(U+(st-2.5)*j/6,.93,z,.038,.37,.05,7829613);if(Vt%3===1){let st=U+j*.2;A(st,1.23,z+.19,.95,.65,.37,14278103),A(st,1.23,z+.39,.73,.46,.035,8489864);for(let Yt=-2;Yt<=2;Yt++)A(st+Yt*.18,1.24,z+.43,.025,.7,.025,12633278);for(let Yt of[.88,1.6])A(st,Yt,z+.43,1.02,.035,.035,12633278)}}if(v===3)for(let st of[-1,1])A(U+st*j/4,3.71,z,j/2,.8,.23,k),A(U+st*j/4,3.72,z+.12,j/2-.4,.51,.05,11182477),A(U+st*j/4,3.72,z+.16,j/2-.53,.4,.055,k);continue}if(ut){if(A(U,1.65,.12,j,3.24,.1,12433063),A(U,2.54,.31,j-1.35,.065,.074,Ue),A(U,1.27,.32,j-1.3,.092,.19,ye),A(U-j*.39,2.17,.37,.64,.73,.055,4675925),A(U-j*.39+.3,1.36,.37,.045,.2,.06,14011840),v)for(let st=0;st<5;st++)A(U+(st-2)*j/5,1.13,z,.043,.37,.06,je);A(U,2.05,.2,j-1.42,1.53,.09,4806996);for(let st=0;st<5;st++)A(U+(st-2)*.79,2.05,.27,.067,1.53,.08,Ue);if(A(U-j*.39,1.61,.28,.91,2.95,.13,7297092),A(U-j/2+.16,1.85,z,.35,3.7,.39,k),v){A(U,.49,z,j,.97,.2,k);for(let st=0;st<3;st++)A(U,1+st*.13,z,j,.04,.05,je)}if(A(U,3.5,z+.13,j,.39,.16,12236463),A(U,3.28,z+.14,j,.065,.17,7367785),v){A(U,.96,z+.12,j,.095,.13,Ue);for(let st=0;st<8;st++)A(U+(st-3.5)*j/8,.48,z+.105,.015,.89,.018,11578276)}if(v>=2){for(let st of[-.5,0])A(U+st*j,2.54,z+.36,.083,1.81,.12,Ue);for(let st=0;st<16;st++)A(U,1.74+st*.107,z+.22,j-.03,.078,.27,15657700);A(U,1.69,z+.22,j,.065,.35,Ue)}v===3&&(A(U,4.08,z,j,.8,.31,13091770),A(U,4.5,z,j,.09,.45,je),A(U-j/2,4.09,z+.16,.026,.78,.023,8683901));continue}let nt=P&&(Vt===0||Vt===it-1||Vt===Math.floor(it/2)),vt=P&&v===2||nt,kt=vt?z:.13;A(U,1.85,kt,j-.1,3.3,.12,vt?k:7565154);let yt=nt?1.7:j-.55,Mt=nt?3.22:vt?1.34:1.85;A(U,1.95,kt+.09,yt,Mt,.07,vt?6452611:3425866);let le=nt?2:vt?6:4;for(let st=0;st<=le;st++)A(U+yt*(st/le-.5),1.95,kt+.14,.065,Mt,.06,Ue);if(A(U,2.32,kt+.15,yt,.065,.06,Ue),A(U-j/2+.16,1.85,z-.09,.34,3.7,.51,k),!vt&&v){let st=P||O||X;st&&A(U,.46,z,j,.92,.19,k);for(let Yt=st?3:0;Yt<=4;Yt++)A(U,.14+Yt*.255,z,j,.052,.08,10790558);for(let Yt=0;Yt<4;Yt++)A(U+j*(Yt/4-.5),.61,z,.049,1.16,.055,8948869)}if(!v&&P){A(U,1.55,z,j-.3,2.93,.09,6774609);for(let st=0;st<13;st++)A(U,.17+st*.23,z+.07,j,.078,.12,k);for(let st=0;st<17;st++)A(U+j*(st/17-.5),1.55,z+.07,.068,2.91,.12,k)}}v||Re(a+(E?M*z/2:0),o+(E?0:M*z/2),E?z+.4:w,E?w:z+.4);continue}A(0,.55,.03,w,.95,.09,qh);for(let k=0;k<g;k++){let z=(k+.5)*S-w/2;A(z,2.05,.06,S-.48,1.97,.12,ls),A(z,2.05,.14,.08,2,.07,Ue),A(z,2.58,.14,S-.4,.065,.07,Ue),A(z-S/2,1.8,.18,.31,3.6,.38,Ds),A(z,1.05,.18,S-.35,.15,.4,Ue)}}}let u=t===235||t===463,d=t===242?12897460:t===234?9937562:u?10855324:12368561;if(x(t-1,e-1,i+1,s+1,.1,.3,d),b(t,e,i,s,u?.52:t===365?.43:.73),t===387&&p(453,66,466,82,2.1),t===235&&p(239,310,263,336,2.65),t===234&&p(239,155,260,170,2.55),t===242&&(x(341,66,364,149,.32,.13,6789515),x(344,80,354,91,.64,.55,13883588),x(344,98,354,108,.64,.55,13883588)),t===234&&x(236,290,282,302,.37,.22,7903370),t===365&&(p(388,96,399,122,2.55),p(526,97,536,127,2.35),x(366,101,385,137,.42,.35,10001301)),t===560&&p(565,130,598,148,2.65),t===562){p(567,155,588,173,2.6),p(566,274,593,292,2.75),x(561,294,600,302,.03,.42,ye);for(let v=1;v<=3;v++){x(562,294,600,301,v*3.7-h,.23,ye);for(let T of[562,599])for(let M of[.95,1.17])x(T,294,T+.24,301,v*3.7-h+M,.06,je)}}if(t===547){p(552,316,576,341,2.85),x(548,302,599,313,.45,.4,15066068),x(582,321,598,345,.34,.18,8489342),x(601,351,644,363,-h/2,h,12237228),x(600,351,645,364,.1,.3,8885622),b(601,351,644,363,.52),Re(Ve(622.5),Ke(357),43*Ge,12*Ge),x(601,302,619,351,.31,.09,8426855);for(let v=0;v<4;v++){x(601,362.9,644,363.3,2+3.7*v-h,1.67,ls),x(601,363,644,364,3.4+3.7*v-h,.23,ye);for(let T=601;T<644;T+=4)x(T,363,T+.34,363.7,2+3.7*v-h,1.85,Ue)}x(601,281,641,301,-h/2,h,11908782),x(600,280,642,301,.1,.3,d),b(601,281,641,301,.62),Re(Ve(621),Ke(291),40*Ge,20*Ge);for(let v=0;v<4;v++){mt(Ve(641),v*3.7+2,Ke(291),.14,1.85,6.4,ls);for(let T=0;T<8;T++)mt(Ve(641)+.1,v*3.7+2,Ke(291)+(T-3.5)*.9,.21,2,.09,Ue);mt(Ve(641),v*3.7+3.48,Ke(291),.85,.25,7.5,ye)}}let m={387:[[421,65,449,82,2,1],[488,65,536,84,3,1]],235:[[270,314,388,336,3,1]],463:[[469,320,526,338,1,2]],234:[[237,176,279,286,1,5]],242:[[246,76,337,124,4,3]],365:[[414,99,525,130,2,2]],560:[[564,83,619,126,4,1]],562:[[568,184,594,264,2,6]],601:[[603,157,643,197,1,1]],547:[[604,284,635,299,2,1],[619,306,636,360,1,2]]};for(let[v,T,M,E,w,g]of m[t]||[]){let S=u?1.55:t===234?.98:.5;for(let X=0;X<w;X++){let L=Ve(v+(X+.5)*(M-v)/w);for(let W of[-1,1]){let J=L+W*(M-v)*Ge/w*.38;mt(J,h+S+.02,Ke((E+T)/2),.13,.16,(E-T)*Ge-.55,je);for(let $=0;$<=g;$++)mt(J,h+.125+S/2,Ke(T+(E-T)*$/g)-.42*(2*$/g-1),.12,S-.25,.12,je)}}let A=(M-v)*Ge/w,P=(E-T)*Ge/g,I=Math.ceil(A/1.7),O=Math.ceil(P/2.2);for(let X=0;X<w;X++)for(let L=0;L<g;L++)for(let W=0;W<I;W++)for(let J=0;J<O;J++)mt(Ve(v)+(X+(W+.5)/I)*A,h+S+.19,Ke(T)+(L+(J+.5)/O)*P,(A-.48)/I-.035,.23,(P-.48)/O-.035,Sv)}}var Dd=[[288,151,351,161,3.45],[618,128,642,153,3.2],[361,86,388,95,10.9],[539,88,561,99,10.9],[603,199,616,268,3.32],[557,298,597,315,15.85]];for(let[n,t,e,i,s]of Dd){let r=(e-n)*Ge,a=(i-t)*Ge,o=Ve((n+e)/2),l=Ke((t+i)/2);mt(o,s,l,r,.23,a,s>10?14210505:12106408);for(let c of[-1,1]){if(mt(o,s-.16,l+c*a/2,r,.19,.13,je),s>10)continue;let h=Math.ceil(Math.max(r,a)/5);for(let f=0;f<=h;f++){let u=o+(r>a?f/h-.5:c*.43)*r,d=l+(r>a?c*.43:f/h-.5)*a;mt(u,s/2,d,.22,s,.22,Qe),Re(u,d,.22,.22)}}}function Us(n,t,e,i,s,r,a,o){mt(0,0,0,1,1,1,o),Gn.get(Ls).at(-1)[0].makeRotationZ(Math.atan2(i-e,t-n)).scale(new N(Math.hypot(t-n,i-e),r,a)).setPosition((n+t)/2,(e+i)/2,s)}var ec=Ve(364),Qh=Ve(440);Us(ec,Qh,2.76,3.55,-26.25,.24,2.32,ye);for(let n of[.18,.47,.77,1.05])Us(ec,Qh,2.76+n,3.55+n,-25.12,.052,.07,je);for(let n=0;n<=16;n++){let t=ec+(Qh-ec)*n/16,e=2.76+.79*n/16;mt(t,e+.55,-25.12,.058,1.09,.065,je),n%4===0&&(mt(t,e/2,-25.36,.25,e,.25,ye),Re(t,-25.36,.25,.25))}function Nd(n,t,e,i,s){for(let r=1;r<=s;r++){let a=3.7*r-.15;if(mt(n,a,t,e,.3,i,ye),r!==s)for(let o of[-1,1])mt(n,a+.57,t+o*i/2,e,.85,.15,Ds),mt(n,a+1.15,t+o*i/2,e,.055,.065,je)}for(let r of[-1,1])for(let a of[-1,1]){let o=n+r*(e/2-.16),l=t+a*(i/2-.16);mt(o,s*1.85,l,.31,s*3.7,.31,ye),Re(o,l,.31,.31)}}Nd(Ve(580),Ke(297.5),37*Ge,7*Ge,4);Nd(Ve(465),Ke(92),5.9,1.53,4);mt(Ve(465),14.96,Ke(92),6.35,.31,2.38,Qe);for(let n of[70.4,75.5]){mt(n,3.15,55.25,4.8,.18,9.7,11645867);for(let t=0;t<5;t++)mt(n,3.27,51.4+t*1.91,4.5,.085,1.75,9738389);for(let t of[-1,1])for(let e of[-1,1])mt(n+t*2,1.55,55.25+e*4.55,.17,3.1,.17,je),Re(n+t*2,55.25+e*4.55,.17,.17)}var sn=Ve(435);function Nt(n,t,e,i,s,r,a){mt(sn+n,t,e,i,s,r,a)}function Fs(n,t,e,i,s,r,a){let o=document.createElement("canvas");o.width=1024,o.height=256,n.length===1&&(o.width=256);let l=o.getContext("2d");l.fillStyle=a,l.font='bold 216px "Kaiti TC",serif',l.textAlign="center",Array.from(n).forEach((f,u)=>l.fillText(f,(u+.5)*o.width/n.length,206));let c=new Oe(o);c.colorSpace=Te;let h=new be(new dn(s,r),new Cn({map:c,transparent:!0}));h.position.set(sn+t,e,i),wn.add(h)}var ka=Ve(644),Er=Ke(363),Yh=5397350,Ud=14207923;function He(n,t,e,i,s,r,a){mt(ka+n,t,Er+e,i,s,r,a)}He(-7.9,7.68,.47,16.1,15.36,.76,10920859);for(let n of[-13.1,-3.1]){for(let t=0;t<4;t++){let e=3.7*t+2;He(n,e,.9,5.14,2.08,.14,5069664);for(let i=-3;i<=3;i++)He(n+i*.78,e,1.01,.048,2.08,.1,12499888);for(let i=0;i<3;i++)He(n,e-.93+i*.16,1.12,5.1,.035,.08,Yh);He(n,e+.57,1.04,5.1,.065,.1,ye)}for(let t=-2;t<=2;t++)He(n+t*1.28,7.42,1.08,.15,14.84,.52,Yh)}for(let n of[-15.72,-10.3,-6,-.38])He(n,7.72,1.04,.53,15.44,.85,9474188);He(-8.15,7.6,1.01,3.78,15.2,.41,Ud);He(-8,15.21,1.03,16.55,.59,1,10986910);for(let n=0;n<4;n++){let t=ka-8.15-sn,e=11.1-n*1.85;Fs("\u5BB6\u9F4A\u9AD8\u4E2D"[n],t+.045,e-.05,Er+1.25,1.42,1.42,"#60482a"),Fs("\u5BB6\u9F4A\u9AD8\u4E2D"[n],t,e,Er+1.27,1.42,1.42,"#d5ac55")}Fs("\u25BD",ka-8.15-sn,13.52,Er+1.26,1.66,1.55,"#886d32");Fs("Chia Chi",ka-8.15-sn,12.66,Er+1.28,1.87,.38,"#886d32");Re(ka-8,Er+.72,16,1.5);for(let n=0;n<4;n++){let t=2+3.7*n;He(.19,t,-1.98,.28,2.08,4.46,6583162),He(.28,t+.51,-1.98,.25,.064,4.52,ye),He(.17,t+1.49,-1.98,.36,.74,4.54,Ud);for(let e=0;e<3;e++)He(.46,t-.91+e*.15,-1.98,.065,.042,4.45,Yh)}for(let n=0;n<=5;n++)He(.44,7.56,.29-n*.905,.72,15.12,.17,7830912);He(.26,15.14,-1.8,1,.58,5.72,10986910);for(let n=0;n<4;n++)He(-8.15,11.1-n*1.85,1.223,3.62,.022,.016,11838087);for(let n of[-25,-22])He(n,8.77,-4.85,.48,17.54,.51,Qe),He(n,16.15,-8.3,.44,.46,7.4,Qe);for(let n=0;n<30;n++)He(-23.5,6+n*.36,-4.57,2.66,.13,.37,ye);He(-23.5,17.03,-4.87,3.45,.44,.52,Qe);for(let n=0;n<4;n++){let t=3.7*n;He(-30.4,t+3.36,-4.09,10.2,.47,1.42,Qe),He(-30.4,t+.54,-4.24,10.15,1.05,.49,11905944);for(let e of[-28,-32.5]){He(e,t+1.3,-3.82,1.08,.73,.55,Ue);for(let i=0;i<5;i++)He(e,t+1.05+i*.12,-3.52,.81,.045,.06,je)}He(-30.4,t+2,-4.28,10.1,1.65,.35,ls);for(let e=0;e<12;e++)He(-35+e*.84,t+2,-4.05,.064,1.7,.12,je)}Nt(-9,9.4,41,18,3.6,20,Qe);Nt(-6,14.8,40,12,7.2,17,Qe);Nt(-3,19,42,6,7,8,ye);for(let n=0;n<7;n++)Nt(-3,22.5+n*.12,42,5.8,.08,7.8,je);for(let n of[-12,-6,-1.25,10])Nt(n,4,50,.65,8,1,ye),Re(sn+n,50,.65,1);for(let n of[3.45,7.45])Nt(-6,n,40,12,.4,19,ye);Nt(-9,8.9,51.05,18,2.6,.15,4605001);for(let n=0;n<7;n++)Nt(-.3-n*2.88,8.9,51.2,.48,2.6,.38,Qe);for(let n of[7.65,8.48,9.31,10.1,11.62])Nt(-9,n,51.42,18.3,.18,1,ye);Nt(-9,10.87,51.3,18,1.38,.5,ye);Fs("\u5BB6\u9F4A\u9AD8\u4E2D",-7.6,10.86,51.63,8.3,1.31,"#342064");for(let n=0;n<17;n++)Nt(-10.1+n*.59,11.96,50.86,.18,.19,2.67,11836533);for(let n of[7.65,8.48,9.31,10.1])Nt(-9,n,51.84,18.35,.13,.42,13352356);for(let n of[-17.8,-12,-6,-.21])Nt(n,8.91,51.54,.21,2.56,.62,ye);for(let n=0;n<2;n++){Nt(-8.5+n*2.22,12.63,49.8,1.28,.78,.68,Ue);for(let t=0;t<6;t++)Nt(-8.5+n*2.22,12.38+t*.09,50.16,1.06,.037,.05,je)}for(let n=0;n<2;n++)Nt(-6,13+n*3.7,48.55,11.6,2.6,.15,5592145),Nt(-6,12+n*3.7,49,12,.95,1,Qe);for(let n of[3.4,7.1,10.8,14.5]){Nt(5,n,40,10,.35,17,8947593);for(let t=0;t<5;t++)Nt(5,n+.2+t*.19,48.6,10,.042,.08,11185854)}var Fd=3679863;for(let n=0;n<=12;n++){let t=n*.82;Nt(t,9.1,49,.095,11.55,.44,Fd);for(let e=1;e<=5&&n<12;e++)Nt(t+.136*e,9.1,48.94,.016,11.55,.054,5259387)}for(let n of[3.4,7.1,10.8,14.5]){Nt(4.93,n,49,9.92,.14,.46,Fd);for(let t=0;t<6;t++)Nt(4.93,n+.2+t*.16,49.11,9.85,.029,.065,5260678)}for(let n of[3.4,7.1,10.8])for(let t=0;t<4;t++){let e=sn+t*2.46;Us(e,e+1.23,n+1.85,n+3.7,48.68,.075,.09,8619926),Us(e+1.23,e+2.46,n+3.7,n+1.85,48.68,.075,.09,8619926)}Nt(10,8.8,49,.62,17.6,1.2,Qe);Nt(-7.8,10.45,32.6,8.4,20.9,4.8,Qe);Re(sn-7.8,32.6,8.4,4.8);Nt(-7.8,19.55,32.5,8.65,3.25,5.45,ye);for(let n=0;n<5;n++){let t=1.81+n*3.48;Nt(-3.57,t,32.54,.08,3.07,4.42,5656650);for(let e=0;e<12;e++)Nt(-3.49,t-1.46+e*.265,32.54,.16,.117,4.48,ye);for(let e=0;e<16;e++)Nt(-3.49,t,30.32+e*.296,.18,3,.125,ye);Nt(-3.46,t-1.65,32.54,.22,.39,4.6,Qe),Nt(-7.8,t,30.1,7.66,3.07,.16,5656650);for(let e=0;e<12;e++)Nt(-7.8,t-1.46+e*.265,29.96,7.77,.117,.23,ye);for(let e=0;e<26;e++)Nt(-11.56+e*.3,t,29.97,.125,3,.25,ye);Nt(-7.8,t-1.65,30,8.46,.39,.56,Qe)}for(let n of[-11.79,-3.81])Nt(n,8.9,29.94,.48,17.8,.65,ye);var Od=7632013;for(let n of[3.55,7.25,10.95,14.65]){Nt(3.3,n,31.2,14.1,.26,3.4,Od);for(let t=0;t<6;t++)Nt(3.3,n+t*.18,29.42,13.8,.032,.055,10855866)}for(let n=0;n<=16;n++)Nt(-3.5+n*.85,9.1,29.35,.092,11.6,.23,Od);for(let n=0;n<42;n++)Nt(3.3,3.65+n*.27,29.36,13.6,.019,.04,9210021);for(let n of[-3.4,10])Nt(n,7.45,29.55,.44,14.9,.56,Qe),Re(sn+n,29.55,.44,.56);for(let n=0;n<4;n++){Nt(4.6,3.15,33+n*4.5,10.7,.24,.38,ye);for(let t of[1,7])Nt(t,3.01,33+n*4.5,1.35,.06,.22,16775384)}Nt(-9,5.53,49.5,5.38,3.27,.2,4800834);Nt(-9,5.53,49.64,5.14,3.04,.1,2697011);Nt(-6,3.63,49.64,12,.69,.59,Qe);for(let n of[0,3.7]){Nt(-4.7,n+1.68,43,5.7,3.36,.23,9996668);for(let t of[-.44,.44])Nt(-5.4+t,n+1.23,43.18,.86,2.46,.13,2718326),Nt(-5.4+t,n+1.65,43.27,.56,.87,.05,4281946),Nt(-5.4+t*.32,n+1.05,43.33,.04,.34,.045,13684412);for(let t=0;t<14;t++)Nt(-2.2,n+.12+t*.235,43.36,3.44,.099,.18,12102560);for(let t=0;t<=14;t++)Nt(-3.86+t*.24,n+1.66,43.36,.099,3.31,.18,12102560);for(let t=0;t<13;t++)Nt(-3.74+t*.24,n+1.67,43.29,.15,3.16,.04,3617844)}Re(sn-4,43.2,7.26,.57);for(let n=0;n<4;n++){let t=36.5+3.6*n;Nt(-6,3.09,t,12,.36,.39,Qe);for(let e of[-1.28,9.83])Nt(e,1.65,t,.51,3.3,.53,ye),Nt(e,.17,t,.55,.34,.58,6841439),Re(sn+e,t,.55,.58)}Nt(8.93,1.54,39,1.32,3.08,.34,ye);Re(sn+8.93,39,1.32,.34);for(let n of[8.66,9.2])Nt(n,1.41,39.21,.46,1.19,.12,11905698),Nt(n,1.41,39.29,.37,.89,.06,11159616);Nt(0,.013,42.5,22,.014,15.4,12037024);for(let n=-13;n<=13;n++)Nt(.8*n,.022,42.5,.015,.004,15.38,8682870);for(let n=0;n<20;n++)Nt(0,.022,34.9+.8*n,22,.004,.015,8682870);Nt(0,.036,59.4,18,.024,2.18,9337192);for(let n=-9;n<9;n++){let t=59.4+(n%2?.43:-.43);Nt(n+.5,.054,t,1.16,.012,.17,Ue),Nt(n,.054,59.4,.16,.012,1,Ue),Nt(n+.5,.055,118.8-t,.54,.012,.44,5394249)}for(let n=0;n<21;n++)Nt(20+n*.86,9.2,51.4,.24,13.6,1.6,ye);for(let n of[-1,1]){let t=n*10;Nt(t,1.3,58,1.1,2.6,1.15,6512469),Re(sn+t,58,1.1,1.15),Nt(t,2.97,58,.34,.55,.34,Ue),Nt(t,3.3,58,.52,.15,.52,je),Nt(n*41,.42,58,61,.84,.55,Qe),Re(sn+n*41,58,61,.55);for(let e=0;e<128;e++)Nt(n*(10.7+e*.47),1.33,58,.2,1.3,.32,ye);Nt(n*13.9,1.57,58,6.3,2,.65,3692886),Nt(n*13.9,2.65,58,6.7,.15,1,je);for(let e=0;e<6;e++)Nt(n*(11.42+e),1.54,58.34,.83,1.35,.04,Ue);for(let e=0;e<40;e++){let i=1.8+1.15*Math.cos(e/39*Math.PI/2)**2;Nt(n*(2.2+e*.18),i/2,58,.048,i,.075,je),Nt(n*(2.2+e*.18),i,58,.19,.09,.12,je)}for(let e of[.2,.62,1.73])Nt(n*5.75,e,58,7.16,.065,.12,je);Re(sn+n*5.75,58,7.16,.12),Fs(n<0?"\u5BB6":"\u9F4A",n*3.4,1.3,58.11,1.43,1.25,"#f3d799")}mt(0,-.15,0,650,.15,650,12569264);mt(0,-.06,0,162,.11,124,13945785);for(let n=-80;n<81;n+=3)mt(n,.002,0,.018,.003,124,10985362);for(let n=-60;n<61;n+=3)mt(0,.002,n,162,.003,.018,10985362);Nt(0,.012,56,25,.014,12,12156521);for(let n=-25;n<=25;n++)Nt(n*.5,.022,56,.012,.005,12,ye);for(let n=0;n<24;n++)Nt(0,.023,50+n*.5,25,.005,.012,ye);mt(0,-.02,72,162,.04,20,5592404);for(let n=0;n<12;n++)Nt(12,.026,63+n*1.5,5,.01,.66,Ue);var Ei=document.createElement("canvas");Ei.width=2048;Ei.height=1024;var Wt=Ei.getContext("2d"),Ga=91,lc=42.6,Ns=-2,Na=7.2,Va=lc/2,Wi=Ga/2-Va,Ir=Ei.width/Ga,hi=Ei.height/lc,tu=6,eu=1.03,Bd=.11,ci=Bd+tu*eu+.38,Zh=-46,zd=41,Ar=1024+(Zh-Ns)*Ir,cc=1024+(zd-Ns)*Ir,nc=[932,1302,1660];function nu(n,t){let e=Va-t;n.beginPath(),n.moveTo(-Wi,-e),n.lineTo(Wi,-e),n.arc(Wi,0,e,-Math.PI/2,Math.PI/2),n.lineTo(-Wi,e),n.arc(-Wi,0,e,Math.PI/2,3*Math.PI/2),n.closePath()}function iu(n,t,e=!0){Wt.save(),Wt.translate(Ei.width/2,Ei.height/2),Wt.scale(Ir,hi),nu(Wt,n),Wt.fillStyle=Wt.strokeStyle=t,Wt.lineWidth=.105,e?Wt.fill():Wt.stroke(),Wt.restore()}function bv(n,t){return Math.hypot(Math.max(0,Math.abs(n-1024)/Ir-Wi),(t-512)/hi)}iu(0,"#b56152");iu(ci,"#ada990");Wt.fillStyle="#b56152";Wt.fillRect(Ar,1024-ci*hi,cc-Ar,ci*hi);var Ed=137;function Xi(){return(Ed=Ed*16807%2147483647)/2147483647}Wt.save();Wt.save();Wt.translate(Ei.width/2,Ei.height/2);Wt.scale(Ir,hi);nu(Wt,ci);Wt.restore();Wt.clip();for(let n=0;n<120;n++){let t=Xi()*2048,e=Xi()*1024,i=22+Xi()*65,s=Wt.createRadialGradient(t,e,0,t,e,i);s.addColorStop(0,"rgba(92,125,70,.25)"),s.addColorStop(1,"rgba(92,125,70,0)"),Wt.fillStyle=s,Wt.fillRect(t-i,e-i,i*2,i*2)}for(let n=0;n<42e3;n++){let t=Xi()*2048,e=Xi()*1024;Wt.fillStyle=n%2?"rgba(213,209,182,.35)":"rgba(87,116,69,.34)",Wt.fillRect(t,e,2+Xi()*3,1+Xi()*2)}Wt.restore();Wt.strokeStyle="#fbf3da";Wt.lineWidth=2;var kd=[];for(let n of nc){let t=n===nc[2];for(let e of[-1,1]){let a=function(c,h,f,u){Wt.beginPath(),Wt.arc(0,c,h,f,u),Wt.stroke()},i=t?512+e*43:528+e*314,s=t?e:-e;Wt.save(),Wt.translate(n,i),Wt.scale(t?.8:1,s);let r=t?180:314;Wt.fillStyle="#599672",Wt.fillRect(-184,-26,368,r+26),Wt.fillStyle="#be7160",Wt.fillRect(-56,0,112,131),Wt.strokeRect(-170,0,340,r),Wt.strokeRect(-56,0,112,131),a(131,41,0,Math.PI*2),a(36,150,0,Math.PI);for(let c of[-1,1])Wt.strokeRect(c*150,0,.5,36);t||(Wt.fillRect(-40,314,80,1),a(314,41,Math.PI,Math.PI*2)),Wt.restore();let o=Ns+(n-1024)*Ga/2048,l=Na+(i-512)*lc/1024;kd.push([o,l,s])}t||(Wt.fillStyle="#af5649",Wt.beginPath(),Wt.arc(n,528,40,0,Math.PI*2),Wt.fill(),Wt.beginPath(),Wt.moveTo(n-170,528),Wt.lineTo(n+170,528),Wt.stroke())}for(let n=0;n<95e3;n++){let t=Xi()*2048,e=Xi()*1024;(bv(t,e)<Va-.08||t>Ar&&t<cc&&e>1024-ci*hi)&&(Wt.fillStyle=n%2?"#ffffff0c":"#0000000b",Wt.fillRect(t,e,1,1))}var Vh=Va-ci+.18;Wt.save();Wt.translate(1024,512);Wt.scale(Ir,hi);Wt.fillStyle="#98948c";for(let n of[-1,1]){for(let t=-Wi+1;t<Wi;t+=3.1)Wt.fillRect(t-.29,n*Vh-.13,.58,.26);for(let t=0;t<15;t++){let e=(t+.5)*Math.PI/15-Math.PI/2;Wt.save(),Wt.translate(n*(Wi+Math.cos(e)*Vh),Math.sin(e)*Vh),Wt.rotate(n*e),Wt.fillRect(-.13,-.29,.26,.58),Wt.restore()}}Wt.restore();for(let n=0;n<=tu;n++){let t=Bd+n*eu;iu(t,"#fff2dc",!1),Wt.fillStyle="#fff2dc",Wt.fillRect(Ar,1024-(t+.0525)*hi,cc-Ar,.105*hi)}for(let n of[Ar+1,cc-4])Wt.fillRect(n,1024-(ci-.38)*hi,2.5,eu*tu*hi);var su=new Oe(Ei);su.colorSpace=Te;su.anisotropy=8;var Tv=new ei(.227,.023,8,30).rotateX(Math.PI/2),wv=new ei(.14,.006,6,24).rotateX(Math.PI/2),ru=new bn;qi.mats.set(ru,new tn({color:15200751,transparent:!0,opacity:.28,roughness:.3,metalness:.05,depthWrite:!1}));function Hh(n,t,e,i){let s=t.clone().sub(n);mt(0,0,0,1,1,1,i),Gn.get(Ls).at(-1)[0].compose(n.clone().lerp(t,.5),new Nn().setFromUnitVectors(new N(0,1,0),s.clone().normalize()),new N(e,s.length(),e))}for(let[n,t,e]of kd){let r=t-e*.66,a=t+e*1.18,o=t+e*1.51;mt(n,1.72,r,.16,3.44,.16,13093831),mt(n,.78,r,.35,1.56,.35,2384789),mt(n,3.36,t+e*.26,.1,.1,1.94,13093831),Hh(new N(n,2.45,r),new N(n,3.33,a),.07,13093831),Hh(new N(n,3.35,r),new N(n,2.93,a),.06,13093831),Re(n,r,.35,.35),mt(n,3.48,a,1.82,1.08,.035,15200751,ru);for(let l of[-.91,.91])mt(n+l,3.48,a,.055,1.13,.065,13093831);for(let l of[2.94,4.02])mt(n,l,a,1.86,.055,.065,13093831);for(let l of[3.06,3.51])mt(n,l,a+e*.04,.61,.04,.025,qh);for(let l of[-.29,.29])mt(n+l,3.285,a+e*.04,.04,.47,.025,qh);mt(n,3.05,o,1,1,1,13978916,Tv);for(let l=0;l<10;l++){let c=l*Math.PI*2/10;Hh(new N(n+Math.cos(c)*.22,3.04,o+Math.sin(c)*.22),new N(n+Math.cos(c)*.14,2.7,o+Math.sin(c)*.14),.012,13093831)}mt(n,2.7,o,1,1,1,13093831,wv)}var ic=document.createElement("canvas");ic.width=ic.height=256;var Gd=ic.getContext("2d"),Tr=Gd.createImageData(256,256),Wh=331;for(let n=0;n<Tr.data.length;n+=4){Wh=Wh*16807%2147483647;let t=112+Math.floor(Wh/2147483647*32);Tr.data[n]=Tr.data[n+1]=Tr.data[n+2]=t,Tr.data[n+3]=255}Gd.putImageData(Tr,0,0);var Fa=new Oe(ic);Fa.wrapS=Fa.wrapT=An;Fa.repeat.set(16,8);Fa.anisotropy=4;var hc=new be(new dn(Ga,lc),new tn({map:su,bumpMap:Fa,bumpScale:.003,roughness:.92,alphaTest:.5}));hc.rotation.x=-Math.PI/2;hc.position.set(Ns,.018,Na);hc.receiveShadow=!0;wn.add(hc);var Vd=[],hn=Ve(661/2),Je=Ke(150)+2.3,Hd=[[5.4,.1],[5,.2],[4.6,.3],[4.2,.4],[3.8,.5],[3.4,.6]];function Os(n,t,e,i,s,r){mt(n,s/2,t,e,s,i,r),Vd.push([n,t,e/2,i/2,s])}function Ev(n,t){let e=$d(n,t);for(let[i,s,r,a,o]of Vd)Math.abs(n-i)<=r&&Math.abs(t-s)<=a&&(e=Math.max(e,o));if(t>=Je)for(let[i,s]of Hd)Math.hypot(n-hn,t-Je)<=i&&(e=Math.max(e,s));for(let i of[-1,1]){let s=hn+i*12,r=hn+i*4.1,a=(n-s)/(r-s);a>=0&&a<=1&&Math.abs(t-(Je-.8))<=.725&&(e=Math.max(e,.5+3.05*a))}return e}var au=9212044,Oa=12829882;mt(hn,9.25,Je-.42,24.5,3.55,.12,14803673);for(let n of[-1,1]){mt(hn+n*7.1,9.25,Je-.32,5.1,1.05,.08,6517888);for(let t of[-1.68,0,1.68])mt(hn+n*7.1+t,9.25,Je-.25,.055,1.08,.05,Oa)}mt(hn,1.65,Je-.35,8.2,3.3,.35,au);mt(hn,1.35,Je-.14,5.5,2.5,.08,3160891);for(let n of[-2.65,-1.33,0,1.33,2.65])mt(hn+n,1.35,Je-.08,.06,2.5,.06,Oa);for(let n of[.12,2.58])mt(hn,n,Je-.08,5.4,.07,.06,Oa);mt(hn,3.14,Je-.11,8.15,.5,.12,au);Fs("\u56DB\u7DAD\u6A13",hn-sn,3.16,Je-.035,4.3,.45,"#c8a768");Re(hn,Je-.2,8.2,.4);for(let n of[-1,1]){let t=hn+n*4.1,e=hn+n*12,i=new ti;i.moveTo(e,0),i.lineTo(t,0),i.lineTo(t,3.55),i.lineTo(e,.5),i.closePath();let s=new be(new xi(i,{depth:1.45,bevelEnabled:!1}),new tn({color:au}));s.position.z=Je-1.525,s.castShadow=s.receiveShadow=!0,wn.add(s),Us(e,t,.5,3.55,Je-.8,.18,1.45,Oa),Us(e,t,1.53,4.58,Je-.05,.055,.06,7831163);for(let r=0;r<12;r++){let a=(r+.5)/12,o=e+(t-e)*a,l=.5+3.05*a;mt(o,l+.07,Je-.8,Math.abs(e-t)/12,.11,1.45,Oa)}for(let r=0;r<9;r++){let a=r/8,o=e+(t-e)*a,l=.5+3.05*a;mt(o,l+.53,Je-.05,.055,1.05,.06,7831163)}Re(t,Je-.8,.12,1.45)}var Av=new gi(1,1,1,40,1,!1,-Math.PI/2,Math.PI);for(let[n,t]of Hd)mt(hn,t/2,Je,n,t,n,11184545,Av);var uc=document.createElement("canvas");uc.width=512;uc.height=384;var We=uc.getContext("2d");We.fillStyle="#166b53";We.fillRect(0,0,512,384);We.strokeStyle="#d9ae61";We.lineWidth=23;for(let n=0;n<3;n++)We.beginPath(),We.moveTo(280,190+n*20),We.bezierCurveTo(370,130+n*15,425,80+n*20,512,65+n*33),We.stroke();We.fillStyle="#f4f0dc";We.beginPath();We.ellipse(223,189,82,74,-.38,0,Math.PI*2);We.fill();We.fillStyle="#cfa45d";We.beginPath();We.moveTo(198,173);We.quadraticCurveTo(254,112,330,125);We.quadraticCurveTo(290,196,217,210);We.closePath();We.fill();We.strokeStyle="#faf6de";We.lineWidth=18;We.beginPath();We.arc(222,185,94,.16,2.68);We.stroke();We.fillStyle="#f0e8d0";We.fillRect(0,360,512,24);var Wd=new Oe(uc);Wd.colorSpace=Te;var Xd=new be(new dn(4.1,3.05),new Cn({map:Wd}));Xd.position.set(hn,7.35,Je-.15);wn.add(Xd);for(let n=0;n<6;n++)mt(2,.15*(n+1)+.005,28.67+n*.32,23,.011,.045,13420735),mt(2,.15*(n+1)+.005,34.69-n*.32,17,.011,.045,13420735),Os(2,28.8+n*.32,23,.32,.15*(n+1),9538693),Os(2,34.56-n*.32,17,.32,.15*(n+1),9538693);Os(2,31.68,23,2.24,.9,11709346);for(let n=0;n<22;n++)mt(-9+n,.905,31.68,.012,.011,3.81,8748146);mt(-5.7,.58,29.16,7.6,1.16,1.08,10722969);mt(-5.7,1.38,29.16,7.6,.44,1.08,9522743);mt(-5.7,1.62,29.16,7.68,.065,1.15,12823444);Re(-5.7,29.16,7.6,1.08);for(let n=0;n<8;n++){let t=-9.025+n*.95;mt(t,.24,28.59,.81,.19,.065,5590860),mt(t,1.38,28.61,.012,.43,.022,7356463)}for(let n=0;n<6;n++){let t=.15*(n+1);for(let e=0;e<9;e++)mt(-1.85+e*1.7,t+.002,28.8+n*.32,.012,.004,.27,7368041)}var Ai=Math.SQRT1_2,Cr=43.25,Rr=-24.25,qd=[];function Yd(n,t){return[Cr+(n-t)*Ai,Rr+(n+t)*Ai]}function Ae(n,t,e,i,s,r,a,o=0){let[l,c]=Yd(n,e),h=qi.kind(a,i,s,r,Ls);mt(l,t,c,i,s,r,a,h);let f=Gn.get(h).at(-1);a===fc&&f[1].multiplyScalar(1.65);let u=f[0];u.makeRotationY(-Math.PI/4).multiply(new we().makeRotationX(o)),u.scale(new N(i,s,r)).setPosition(l,t,c)}function Zd(n,t,e,i){let[s,r]=Yd(n,t);oc.push([s,r,e/2+.34,i/2+.34,!0])}function Jd(n,t,e,i,s){Ae(0,i/2,n,t,i,e,s),qd.push([n,t/2,e/2,i])}function $d(n,t){let e=(n-Cr+t-Rr)*Ai,i=(t-Rr-n+Cr)*Ai,s=0;for(let[r,a,o,l]of qd)Math.abs(e)<=a&&Math.abs(i-r)<=o&&(s=Math.max(s,l));return s}var fc=16758037,Ba=14539471,Bs=9410196;Ae(0,7.4,-.25,12.6,14.8,.48,14342089);Zd(0,-.5,12.5,1.16);Ae(0,2.25,.09,5.1,2.45,.19,fc);Ae(0,2.03,.205,3.64,1.87,.065,ls);for(let n of[-1.8,-.9,0,.9,1.8])Ae(n,2.04,.262,.052,1.86,.06,Ba);for(let n of[1.2,2.66,2.94])Ae(0,n,.27,3.65,.05,.06,Ue);for(let n of[-1,1]){if(Ae(n*.11,1.98,.323,.038,.48,.06,je),Ae(n*2.53,2.28,.24,.16,2.49,.49,fc),n<0)Ae(n*3.54,2.07,.05,1.22,1.99,.11,5852486),Ae(n*3.54,2.38,.15,.98,.74,.07,ls);else{Ae(n*3.54,2.17,.12,1.22,1.55,.08,ls);for(let t of[2.96,3.54,4.12])Ae(t,2.17,.18,.055,1.58,.06,Ba);for(let t of[1.4,2.48,2.94])Ae(3.54,t,.18,1.22,.055,.06,Ba)}Ae(n*4.34,1.83,.17,.36,3.65,.47,Ds)}Ae(0,3.19,.245,5.18,.49,.26,fc);for(let n of[-1,1]){Ae(n*2.04,2.03,.215,.38,1.85,.085,5069664);for(let t=0;t<6;t++)Ae(n*2.04,1.45+t*.2,.27,.32,.025,.02,Ue);Ae(n*2.92,2.12,.17,.24,.42,.08,9120035),Ae(n*2.92,2.12,.22,.14,.065,.02,Ue)}for(let n=-2;n<=2;n++)Ae(n*1.83,3.31,1.06,.7,.055,.13,16776163);var dc=document.createElement("canvas");dc.width=1024;dc.height=128;var pc=dc.getContext("2d");pc.fillStyle="#fffce8";pc.font="600 82px Georgia,serif";pc.textAlign="center";pc.fillText("Y O U R   L I B R A R Y",512,92,982);var Kd=new Oe(dc);Kd.colorSpace=Te;var ou=new be(new dn(3.56,.43),new Cn({map:Kd,transparent:!0}));ou.rotation.y=-Math.PI/4;ou.position.set(Cr-.39*Ai,3.2,Rr+.39*Ai);wn.add(ou);for(let n=1;n<=4;n++){let t=n*3.7;Ae(0,t-.15,.84,11.8,.3,2.02,Ds),Ae(0,t-.36,1.7,11.85,.13,.22,Qe),Ae(0,t-.33,.42,9.4,.045,.06,7501423),Ae(0,t-.34,1.12,7.8,.035,.09,16117983);for(let e of[-3.8,3.8])Ae(e,t-.41,.85,.15,.21,1.75,Ds);if(n===4)break;Ae(0,t+1.93,.07,8,1.65,.14,ls);for(let e=-5;e<=5;e++)Ae(e*.79,t+1.93,.16,.06,1.68,.06,Ue);Ae(0,t+.44,1.75,10.52,.9,.19,14342089);for(let e=0;e<3;e++)Ae(0,t+.94+e*.14,1.76,10.5,.04,.052,Bs);for(let e=-6;e<=6;e++)Ae(e*.84,t+1.05,1.76,.046,.46,.06,je);for(let e of[-1,1])Ae(e*4.81,t+.47,1.7,.34,.96,.26,ye),Ae(e*4.33,t-.19,.88,.23,.49,1.82,ye);for(let e of[-3.8,3.8])Ae(e,t+1.84,.42,.28,3.68,.37,Ds)}var jd=.125,Ia=.33,lu=1.125;for(let n=0;n<9;n++){let t=(8.5-n)*Ia,e=(n+1)*jd;Os(8.7,-26.5+t,65.4,Ia+.001,e,12369334),Os(47-t,2.1,Ia+.001,48.2,e,12632248);let i=1.5+t,s=9.7-.82*i;Jd(i,s,Ia+.003,e+.004,12960956),Ae(0,e+.009,i+.128,s,.011,.044,14538440),mt(8.7,e+.005,-26.36+t,65.4,.012,.04,Ba),mt(46.86-t,e+.005,2.1,.04,.012,48.2,Ba)}Jd(.75,10.55,1.51,lu+.004,12960956);Os(10,-27.62,68,2.27,lu,Qe);Os(47.84,1,1.68,51,lu,Qe);for(let n of[-1.55,1.55]){for(let t=0;t<4;t++)Ae(n,1.57-t*.375,1.45+t*.99,.056,.98,.056,Bs);for(let t of[1.45,1.7,1.95])Ae(n,t-.54,2.93,.057,.057,3.35,Bs,Math.atan(jd/Ia));Zd(n,2.9,.06,3.1)}for(let n of[21,37.35]){for(let t=0;t<4;t++)mt(n,.51+t*.36,-23.61-t*.96,.057,.97,.057,Bs);for(let t of[.45,.72,.96])mt(n,0,0,1,1,1,Bs),Gn.get(Ls).at(-1)[0].makeRotationX(.355).scale(new N(.055,.055,3.25)).setPosition(n,t+.565,-25.07);Re(n,-25.07,.06,3.07)}for(let n of[-11,3,17]){for(let t=0;t<4;t++)mt(44.12+t*.96,.51+t*.36,n,.057,.97,.057,Bs);for(let t of[.45,.72,.96])Us(44.06,47.1,t,t+1.13,n,.054,.054,Bs);Re(45.58,n,3.08,.06)}var Jh=3879470;for(let n of[39.25,42.5]){mt(n,3.08,-12,.16,.18,8.4,Jh);for(let t of[-16,-12,-8])mt(n,1.52,t,.15,3.04,.15,Jh),Re(n,t,.17,.17),mt(n,.16,t,.27,.32,.27,14210507)}for(let n=0;n<21;n++)mt(40.88,3.22,-16.35+n*.435,3.66,.09,.08,Jh);for(let n of[-14,-10]){mt(42.12,.47,n,.57,.12,2.84,5010304);for(let t of[-1,1])mt(42.12,.21,n+t*1.1,.41,.42,.24,je);Re(42.12,n,.57,2.84)}for(let n of[-18,-4,16,29])mt(n,.55,-24.8,2.5,1.1,1.25,ye),mt(n,1.34,-24.8,2.35,.49,1.13,5472821),Re(n,-24.8,2.5,1.25);var sc=31;function cn(){return(sc=sc*16807%2147483647)/2147483647}var Cv=new gi(.69,.72,.065,24),Rv=new ei(.71,.047,6,28).rotateX(Math.PI/2);function cu(n,t){mt(n,.023,t,1,1,1,5785401,Cv),mt(n,.062,t,1,1,1,9932414,Rv);for(let e=0;e<5;e++){let i=1.257*e+n;Ti(new N(n+.54*Math.sin(i),.05,t+.54*Math.cos(i)),new N(n,.45,t),.2)}}var Qd=[];Gn.set(qi.sprig,Qd);var hu=[];Gn.set(qi.flower,hu);for(let n=0;n<12;n++)for(let t=0;t<3;t++){let e=n*3+t,i=39.45+t*1.34+Math.sin(e*2.7)*.18,s=-16.4+n*.79+Math.cos(e*1.9)*.16,r=new we().makeRotationFromEuler(new Fn(-1.18+t*.16,e*.71,Math.sin(e)*.15,"YXZ"));r.scale(new N(1.7+Math.sin(e*1.6)*.25,1.32,1)).setPosition(i,3.47+Math.sin(e*2.1)*.11,s),hu.push([r,new se(16777215)])}for(let n=0;n<9;n++){let t=n%2?39.22:42.51,e=-15.9+n*.93,i=new we().makeRotationY(n%2?Math.PI/2:-Math.PI/2);i.scale(new N(1.32,1.24,1)).setPosition(t,2.93+Math.sin(n*2.3)*.18,e),hu.push([i,new se(16777215)])}function za(n,t,e,i){for(let s=0;s<9;s++){let r=s*2.4+cn()*.68,a=cn()*1.8-.75,o=.62*i,l=i*(1.15+cn()*.66),c=new we().makeRotationFromEuler(new Fn(-a,r,cn()*3,"YXZ"));c.scale(new N(l,l*.85,1)),c.setPosition(n+Math.sin(r)*o,t+a*o*.84,e+Math.cos(r)*o),Qd.push([c,new se([7837264,9877856,5405516,7511113][s%4]).multiplyScalar(.9+a*.28)])}}function $h(n,t){let e=4.7+cn()*2.6;Re(n,t,.5,.5),cu(n,t);let i=new N(n+.26,e*.48,t-.14);Ti(new N(n,0,t),i,.56);for(let s=0;s<10;s++){let r=s*2.4,a=s<7?1.6+cn()*.82:cn()*1.12,o=new N(n+a*Math.cos(r),e+cn()*1.4-a*.57,t+a*Math.sin(r)),l=i.clone().lerp(o,.57);l.y-=.48,Ti(i,l,.23),Ti(l,o,.13),za(o.x,o.y,o.z,1.32+cn()*.75)}}for(let n=0;n<480;n++)cn();var Xh=new gi(.32,.5,1,8);function Ti(n,t,e){let i=t.clone().sub(n),s=new we().compose(n.clone().lerp(t,.5),new Nn().setFromUnitVectors(new N(0,1,0),i.clone().normalize()),new N(e,i.length(),e));Gn.has(Xh)||Gn.set(Xh,[]),Gn.get(Xh).push([s,new se(6837062)])}var Pv=sc;for(let[n,t]of[...[-3,5,12,19].map(e=>[43,e]),...[-29,-20,-12,0,9,18,26,32].map(e=>[e,-22])]){let e=9.6+cn()*2.55;Re(n,t,.62,.62),cu(n,t),Ti(new N(n,0,t),new N(n,6,t),.64);for(let i=0;i<6;i++){let s=i*2.4+n*.6,r=new N(n+Math.cos(s)*(2+cn()*2.1),e+cn()*1.45,t+Math.sin(s)*(2.1+cn()*1.3)),a=new N(n+(r.x-n)*.52,6.9+cn(),t+(r.z-t)*.53);Ti(new N(n,4+cn()*2,t),a,.31),Ti(a,r,.22);let o=r.clone().add(new N(1.7*Math.sin(s),-.9,-1.7*Math.cos(s)));Ti(a,o,.124),za(o.x,o.y,o.z,1.06),za(r.x,r.y,r.z,1.2+cn()*.38)}}cu(37.6,-13.85);Re(37.6,-13.85,.42,.42);Ti(new N(37.6,0,-13.85),new N(37.7,3.6,-13.85),.31);for(let n=0;n<8;n++){let t=37.7+1.42*Math.cos(n*2.4),e=-13.85+Math.sin(n*2.4)*1.3,i=4.4+cn()*1.55;Ti(new N(37.7,2.45,-13.85),new N(t,i,e),.11),za(t,i,e,1.23)}sc=Pv;for(let n=0;n<240;n++)cn();var tp=[[-4.35,8.7],[12.6,15.8]];for(let[n,t]of tp){if(Re(74,n,7,t),n>0)for(let e=0;e<3;e++)mt(77,8.16,n+(e-1)*5.6,6.2,.16,5.43,14869974);for(let e=0;e<=3;e++){let i=e*2.65;if(mt(74,i+.12,n,7.35,.24,t+.25,e===3?9017995:12434353),e!==3){for(let s of[70.6,77.4]){for(let r=-2;r<=2;r++)mt(s,i+1.4,n+r*(t-.26)/4,.22,2.65,.22,5794408);for(let r=0;r<5;r++)mt(s,i+.4+r*.19,n,.09,.06,t,12174269)}for(let s of[-1,1])mt(74,i+.68,n+s*t/2,7,.94,.16,11909295)}}}for(let n=-51;n<50;n+=9)n<-11&&n%3===0&&Math.abs(n+24)>5&&Math.abs(n-39)>5&&Math.abs(n-9)>5&&$h(73,n),Math.abs(n-5)>6&&$h(-76,n);for(let n=-60;n<65;n+=10)Math.abs(n)>15&&$h(n,55);for(let n of[-1,1])mt(n*90,-.026,0,18,.05,162,6579300),mt(n*90,.003,3,.1,.01,154,14993291),mt(n*81,1,0,.32,2,116,n===1?12365456:11183773),Re(n*81,0,.32,116);for(let n=-56;n<58;n+=4){mt(81.18,1,n,.1,2.1,.3,ye);for(let t of[.37,1.64])mt(81.19,t,n+2,.1,.11,3.42,ye);for(let t of[.3,3.7])mt(81.19,1,n+t,.1,1.34,.11,ye)}mt(0,-.025,-71,162,.045,18,6513506);mt(0,.002,-71,162,.009,.1,14993291);mt(-48,1,-59,65,2,.35,11183773);Re(-48,-59,65,.35);var Kh=[["\u64CD\u5834\u671D\u5317 \xB7 \u4FE1\u7FA9\u6A13",11,-6,0,.27],["\u64CD\u5834\u671D\u897F \xB7 \u96C1\u7FD4\u6A13",-18,6,Math.PI/2,.16],["\u64CD\u5834\u671D\u6771 \xB7 \u4EC1\u611B\u6A13",4,6,-Math.PI/2,.12],["\u64CD\u5834\u671D\u5357 \xB7 \u5FE0\u5B5D\u6A13\u8207\u53F8\u4EE4\u81FA",6,-4,Math.PI,.16],["\u6C38\u798F\u8DEF \xB7 \u96C1\u7FD4\u6A13",-95,5,-Math.PI/2,.31],["\u4E94\u5983\u8857 \xB7 \u56DB\u7DAD\u6A13",-46,-76,Math.PI,.21],["\u4E94\u5983\u8857 \xB7 \u6559\u8CC7\u4E2D\u5FC3",11,-76,Math.PI,.21],["\u5FE0\u7FA9\u8DEF \xB7 \u6771\u5317\u89D2",96,-27,Math.PI/2,.22],["\u5FE0\u7FA9\u8DEF \xB7 \u4EC1\u611B\u6A13",96,9,Math.PI/2,.16],["\u5FE0\u7FA9\u8DEF \xB7 \u79D1\u5BE6\u6A13",96,39,Math.PI/2,.2],["\u53F8\u4EE4\u81FA \xB7 \u6B63\u9762",7,17,Math.PI-.25,.32],["\u7A7F\u5802 \xB7 \u671D\u64CD\u5834",sn,44,0,.01],["\u4EC1\u611B\u6A13 \xB7 \u659C\u770B\u8D70\u5ECA",31,18,-.88,.19],["\u6821\u6176\u5F71\u7247 \xB7 \u9AD8\u8655\u4FEF\u770B",40,-21,Math.PI-.55,-.18,14],["\u6821\u9580\u5167 \xB7 \u7A7F\u5802\u5165\u53E3",-2.5,55.8,.02,.2],["\u8DD1\u9053 \xB7 \u53F8\u4EE4\u81FA\u5074\u9762",17,24,1.97,.085],["\u64CD\u5834 \xB7 \u4EC1\u611B\u6A13\u6B63\u9762",16,1,-Math.PI/2,.155],["\u7A7F\u5802 \xB7 \u56DE\u671B\u6821\u9580",5,36,Math.PI,.05],["\u53F8\u4EE4\u81FA \xB7 \u8DD1\u9053\u659C\u770B\u78DA\u5854",10,19,2.28,.19],["\u7A7F\u5802\u4E2D\u592E \xB7 \u671D\u64CD\u5834",sn+2,39,0,-.055],["\u4EC1\u611B\u6A13 \xB7 \u5168\u666F",-6,2,-Math.PI/2,.12,5],["\u5357\u5074\u8DD1\u9053 \xB7 \u4EC1\u611B\u6A13\u8207\u4FE1\u7FA9\u6A13",-10,26,-1.03,.105],["\u6771\u5357\u89D2 \xB7 \u5C4B\u9802\u7FA4",93,66,.78,-.62,52],["\u5FE0\u5B5D\u6A13 \xB7 \u5C4B\u9802\u8207\u5854\u6A13",-16,-5,Math.PI+.38,-.36,36],["\u4FE1\u7FA9\u6A13 \xB7 \u5C4B\u9802",-2,4,-.13,-.43,35],["\u4EC1\u611B\u6A13\u6771\u5074 \xB7 \u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",66,19,-.45,.15],["\u4E94\u5983\u8857\u4E0A\u7A7A \xB7 \u4FE1\u7FA9\u6A13\u8207\u5F8C\u68DF",-10,-78,-2.5,-.59,38],["\u4FE1\u7FA9\u6A13 \xB7 \u897F\u6BB5\u659C\u5ECA",-5.95,-9,0,.18],["\u6771\u5317\u89D2 \xB7 \u8F49\u89D2\u9023\u5ECA",28,-12,-.89,.04,6],["\u6771\u5357\u89D2 \xB7 \u6CBF\u8857\u68DA\u9802",93,73,.77,-.57,27],["\u5065\u5EB7\u8DEF\u53E3 \xB7 \u6771\u5357\u89D2\u6821\u540D",85,70,.65,.45],["\u5065\u5EB7\u8DEF \xB7 \u5FE0\u5B5D\u6A13\u683C\u67F5",10,68,.51,.46],["\u5716\u66F8\u9928 \xB7 \u9EC3\u8272\u5165\u53E3",34.76,-15.76,-Math.PI/4,.135],["\u5716\u66F8\u9928 \xB7 \u968E\u68AF\u5EE3\u5834",34.6,-21.9,-1.54,.04,3.55],["\u5716\u66F8\u9928 \xB7 \u82B1\u67B6\u4E0B",40.74,-9.3,-.15,.09],["\u5716\u66F8\u9928 \xB7 \u56DE\u671B\u64CD\u5834",42.58,-23.58,2.38,-.08],["\u64CD\u5834 \xB7 \u8DD1\u9053\u8207\u7403\u5834",-2,7.2,0,-Math.PI/2,62],["\u5357\u5074\u76F4\u9053 \xB7 \u671D\u897F",36,25,Math.PI/2,-.14,5.8],["\u6771\u5F4E \xB7 \u4FEF\u770B\u5206\u9053",12,-8,-2.32,-.86,28],["\u897F\u5F4E \xB7 \u4FEF\u770B\u5206\u9053",-14,-8,2.32,-.86,28],["\u6D3B\u52D5\u4E2D\u5FC3 \xB7 \u56DB\u7DAD\u6A13\u5165\u53E3",Ve(661/2),-5,0,.18]],La=document.querySelector("#view-picker");for(let n of[...Kh.keys()].sort((t,e)=>+(e>=32)-+(t>=32)))La.add(new Option(Kh[n][0],n));La.onchange=()=>{let[n,t,e,i,s,r]=Kh[+La.value];Ua=r||0,ai=t,oi=e,bi=i,Pr=s,Pn&&Wa(),La.selectedIndex=0,La.blur()};for(let n of[-18,-4,16,29])for(let t=-2;t<=2;t++)za(n+t*.46,1.53,-24.8,.47);qi.bakeContacts(oc);var ep;for(let[n,t]of Gn){let e=new xs(n,qi.mats.get(n)||new tn,t.length);n===qi.pane&&(ep=e),t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,s)}),e.castShadow=n!==ru,e.receiveShadow=!0,wn.add(e)}qi.capture(li,wn,ep);var np=document.querySelector("#mode"),pe=document.querySelector("#map").getContext("2d"),rc=document.querySelector("#building-entry");function Iv(n,t){return Math.abs(t-(Je-.8))<=.725&&[-1,1].some(e=>{let i=(n-(hn+e*12))/(-e*7.9);return i>=.82&&i<=1})?2:Math.abs(n-hn)<=2.5&&t>=Je+.3&&t<=Je+1.4?1:null}function Lv(n,t){let e=(n-Cr+t-Rr)*Ai,i=(t-Rr-n+Cr)*Ai;return Math.abs(e)<=1.8&&i>=.45&&i<=1.45&&$d(n,t)>=1}function ip(n,t){let e=Iv(n,t);return e!==null?{name:"\u56DB\u7DAD\u6A13",level:e,stair:e===2,label:"\u56DB\u7DAD\u6A13"+(e===1?"\u4E00":"\u4E8C")+"\u6A13"}:Lv(n,t)?{name:"\u6559\u8CC7\u9928",level:1,stair:!1,label:"\u5716\u66F8\u9928\u4E00\u6A13"}:null}function Ad(){let n=Pn?null:ip(ai,oi);rc.hidden=n===null,n!==null&&(rc.textContent="\u9032\u5165"+n.label+"\uFF08E\uFF09")}var wi=Td(jl,Ge),zs=document.querySelector("#building-picker"),Tn=document.querySelector("#floor-picker"),Yi=!1,Ql=document.querySelector("#floor-toggle"),Dv=document.querySelector("#floor-note");Ql.onclick=()=>{let n=document.body.classList.toggle("floor-collapsed");Ql.setAttribute("aria-expanded",String(!n)),Ql.textContent=n?"\u5C55\u958B":"\u6536\u5408",Ql.blur()};for(let[n,t]of wi.choices.entries())zs.add(new Option(t.name,n));function uu(){let n=wi.choices[+zs.value],t=n.floors,e=+Tn.value||1;Tn.replaceChildren();for(let r=n.basements||0;r>=1;r--){let a=(n.facilityUses||{})[-r],o=(n.historicalUses||{})[-r];Tn.add(new Option("B"+r+" \u5730\u4E0B\u6A13"+(a?"\uFF08"+a+"\u30FB\u5834\u9928\u8CC7\u6599\uFF09":o?"\uFF08"+o+"\u30FB\u820A\u5716\uFF09":(n.historicalBasements||[]).includes(r)?"\uFF08\u820A\u5716\uFF09":""),-r))}for(let r=1;r<=t;r++){let a=(n.facilityUses||{})[r],o=(n.historicalUses||{})[r];Tn.add(new Option(r+" \u6A13"+(a?"\uFF08"+a+"\u30FB\u5834\u9928\u8CC7\u6599\uFF09":o?"\uFF08"+o+"\u30FB\u820A\u5716\uFF09":n.historical?"\uFF08\u820A\u5716\uFF09":""),r))}for(let r of n.historicalFloors||[])Tn.add(new Option(r+" \u6A13\uFF08\u820A\u5716\uFF09",r));let i=Math.max(t,...n.historicalFloors||[]),s=e<0?e>=-(n.basements||0)?e:1:Math.min(e,i);Tn.value=String(s),Tn.value||(Tn.value="1")}function mc(){let n=wi.choices[+zs.value],t=+Tn.value,e=(n.historicalUses||{})[t],i=(n.facilityUses||{})[t],s=n.historical||(t<0?(n.historicalBasements||[]).includes(-t):(n.historicalFloors||[]).includes(t)),r=(n.uses115||{})[t];Dv.textContent="\u5BA4\u5167\u8207\u6A13\u68AF\u70BA\u793A\u610F\u3002"+(i?"\u5834\u9928\u8CC7\u6599\u6A19\u793A"+i+"\uFF1B\u73FE\u6CC1\u5F85\u6838\u5C0D\u3002":e?"\u820A\u5716\u6A19\u793A"+e+"\uFF1B\u73FE\u6CC1\u5F85\u6838\u5C0D\u3002":s?"\u6B64\u6A13\u5C64\u4F9D\u820A\u5716\uFF0C\u73FE\u6CC1\u5F85\u6838\u5C0D\u3002":"")+(r?"115 \u5B78\u5E74\u5EA6\u5716\u6A19\u793A"+r+"\uFF1B\u623F\u9593\u4F4D\u7F6E\u70BA\u793A\u610F\u3002":"")+" WASD \u6216\u65B9\u5411\u9375\u79FB\u52D5\uFF0C\u62D6\u66F3\u74B0\u9867\uFF1B\u8D70\u5ECA\u76E1\u982D\u53EF\u4E0A\u4E0B\u6A13\u3002"}function Ha(){wi.create(+zs.value,+Tn.value),mc(),li.shadowMap.needsUpdate=!0,Is=void 0}zs.onchange=()=>{uu(),Yi?Ha():mc(),zs.blur()};Tn.onchange=()=>{Yi?Ha():mc(),Tn.blur()};uu();mc();document.querySelector("#enter-floor").onclick=()=>{Pn&&Wa(),Yi=!0,document.body.classList.add("inside"),ln={},Ha(),document.querySelector("#enter-floor").blur()};document.querySelector("#exit-floor").onclick=()=>{Yi=!1,document.body.classList.remove("inside"),ln={},Is=void 0,document.querySelector("#exit-floor").blur()};function sp(){let n=ip(ai,oi);Yi||Pn||n===null||(zs.value=String(jl.findIndex(t=>t.name===n.name)),uu(),Tn.value=String(n.level),Yi=!0,document.body.classList.add("inside"),ln={},Ha(),n.stair&&wi.arrive(!0),rc.blur())}rc.onclick=sp;var Ua=0,ai=sn,oi=77,bi=0,Pr=.27,Pn=!1,ri,ln={},Ps=new Ms(-1,1,1,-1,.1,500),Cd=document.querySelector("#names"),Nv=[...jh.map(([n,t,e,i,s,r])=>[n,Ve((t+i)/2),r*3.7,Ke((e+s)/2)]),["\u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",74,8,7],["\u5716\u66F8\u9928\u5165\u53E3",30,1,-17]].map(([n,t,e,i])=>{let s=document.createElement("span");return s.textContent=n,s.className="tag",document.body.append(s),[s,new N(t,e,i)]});Cd.onclick=()=>{let n=document.body.classList.toggle("noNames");Cd.textContent=n?"\u986F\u793A\u6A13\u540D":"\u96B1\u85CF\u6A13\u540D"};var Rd=document.querySelector("#angle"),wr=!1;Rd.onclick=()=>{wr=!wr,Rd.textContent=wr?"\u5207\u63DB\u6B63\u4FEF\u8996":"\u5207\u63DB\u659C\u8996"};function Wa(){Pn=!Pn,document.body.classList.toggle("air",Pn),np.textContent=Pn?"\u56DE\u5230\u6B65\u884C":"\u9CE5\u77B0"}np.onclick=Wa;document.querySelectorAll("footer button:not(#mode):not(#exit-floor)").forEach((n,t)=>n.onclick=()=>{Ua=0,[ai,oi,bi,Pr]=[[sn,77,0,.27],[-2,26,0,.04],[0,-15,0,.25],[36,4,-Math.PI/2,.23]][t],Pn&&Wa()});onkeydown=n=>{n.target.matches("select,button")||(ln[n.code]=!0,n.code==="KeyM"&&!n.repeat&&!Yi&&Wa(),n.code==="KeyE"&&!n.repeat&&sp())};onkeyup=n=>ln[n.code]=!1;onblur=()=>{ln={},ri=null};for(let n of document.querySelectorAll("#pad button"))n.onpointerdown=t=>{n.setPointerCapture(t.pointerId),ln[n.dataset.k]=!0},n.onlostpointercapture=()=>ln[n.dataset.k]=!1;var ac=li.domElement;ac.onpointerdown=n=>{ac.setPointerCapture(n.pointerId),ri=[n.clientX,n.clientY]};ac.onlostpointercapture=()=>ri=null;ac.onpointermove=n=>{ri&&Yi?(wi.turn(n.clientX-ri[0],n.clientY-ri[1]),ri=[n.clientX,n.clientY],Is=void 0):ri&&!Pn&&(bi-=(n.clientX-ri[0])*.005,Pr=os.clamp(Pr-(n.clientY-ri[1])*.005,-1.3,1.3),ri=[n.clientX,n.clientY])};function Pd(n,t){return Math.abs(n)<98&&t>-79&&t<81&&!oc.some(([e,i,s,r,a])=>a?Math.abs((n-e+t-i)*Ai)<s&&Math.abs((t-i-n+e)*Ai)<r:Math.abs(n-e)<s&&Math.abs(t-i)<r)}var Id=performance.now(),Is;function tc(n){let t=Math.min(.075,(n-Id)/1e3);Id=n;let e=+!!(ln.KeyW||ln.ArrowUp)-+!!(ln.KeyS||ln.ArrowDown),i=+!!(ln.KeyD||ln.ArrowRight)-+!!(ln.KeyA||ln.ArrowLeft),s=t*(ln.ShiftLeft||ln.ShiftRight?10:4.8)/Math.max(1,Math.hypot(e,i)),r=s*(i*Math.cos(bi)-e*Math.sin(bi)),a=s*(-e*Math.cos(bi)-i*Math.sin(bi));if(Yi){if(e||i){let c=+Tn.value,h=wi.move(e,i,s);h!==void 0&&(Tn.value=String(h),Ha(),wi.arrive(h>c),ln={})}let l=[wi.state,innerWidth,innerHeight].join(",");l!==Is&&(Is=l,wi.render(li)),requestAnimationFrame(tc);return}let o=[ai,oi,bi,Pr,Ua,Pn,wr,innerWidth,innerHeight].join(",");if((Pn||!e&&!i)&&o===Is){requestAnimationFrame(tc);return}if(Is=o,Ad(),!Pn)Pd(ai+r,oi)&&(ai+=r),Pd(ai,oi+a)&&(oi+=a),Ad(),(e||i)&&(Ua=0),Da.position.set(ai,Ua||1.65+Ev(ai,oi),oi),Da.rotation.set(Pr,bi,0,"YXZ");else{let l=Math.max(178/innerWidth,150/Math.max(1,innerHeight-94)),c=innerWidth*l/2,h=innerHeight*l/2;Object.assign(Ps,{left:-c,right:c,top:h,bottom:-h}),Ps.position.set(0,160,wr?83:4),Ps.rotation.set(wr?-Math.atan2(160,79):-Math.PI/2,0,0),Ps.updateProjectionMatrix(),Ps.updateMatrixWorld();for(let[f,u]of Nv){let d=u.clone().project(Ps);f.style.left=(1+d.x)*50+"%",f.style.top=(1-d.y)*50+"%"}}pe.setTransform(.9,0,0,.9,104,80),pe.clearRect(-116,-90,232,180),pe.fillStyle="#93b89d";for(let[,l,c,h,f]of jh)pe.fillRect(Ve(l),Ke(c),(h-l)*Ge,(f-c)*Ge);for(let[l,c,h,f]of Dd)pe.fillRect(Ve(l),Ke(c),(h-l)*Ge,(f-c)*Ge);pe.fillRect(68,50.4,9.9,9.7),pe.fillRect(Ve(465)-3,Ke(90),6,1.6),pe.fillStyle="#ffc447",pe.beginPath(),pe.moveTo(39,-28.7),pe.lineTo(48,-28.7),pe.lineTo(48,-19.7),pe.fill(),pe.fillStyle="#93b89d",pe.fillRect(Ve(601),Ke(281),43*Ge,82*Ge);for(let[l,c]of tp)pe.fillRect(70.5,l-c/2,7,c);pe.strokeStyle="#eda482",pe.save(),pe.translate(Ns,Na),pe.fillStyle=pe.strokeStyle,pe.fillRect(Zh-Ns,Va-ci,zd-Zh,ci),pe.lineWidth=ci,nu(pe,ci/2),pe.stroke(),pe.restore(),pe.strokeStyle="#b7e6cc",pe.lineWidth=.7;for(let l of nc){let c=Ns+(l-1024)*Ga/2048;if(l===nc[2])for(let h of[-1,1])pe.strokeRect(c-6,Na+h*2,12,h*7.4);else pe.strokeRect(c-7.55,Na-12.4,15.1,26.1)}pe.fillStyle="white",pe.textAlign="center",pe.font="10px sans-serif";for(let[l,c,h]of[["\u64CD\u5834",-30,9],["\u6821\u9580",2,62],["\u4FE1\u7FA9\u6A13",4,-30],["\u4EC1\u611B\u6A13",55,5],["\u5716\u66F8\u9928",33,-16],["\u5317 \u2191",68,-54]])pe.fillText(l,c,h);pe.translate(ai,oi),pe.rotate(-bi),pe.beginPath(),pe.moveTo(0,-8),pe.lineTo(-5,5),pe.lineTo(5,5),pe.closePath(),pe.fillStyle="#ffda55",pe.fill(),li.render(wn,Pn?Ps:Da),li.shadowMap.autoUpdate&&(li.shadowMap.autoUpdate=!1),requestAnimationFrame(tc)}requestAnimationFrame(tc)});Uv();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
