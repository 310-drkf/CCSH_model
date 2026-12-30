(()=>{var hr=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var hm=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function um(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Md(){let n=va("canvas");return n.style.display="block",n}function cu(...n){let t="THREE."+n.shift();Cr?Cr("log",t,...n):console.log(t,...n)}function Sd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=Sd(n);let t="THREE."+n.shift();if(Cr)Cr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function le(...n){n=Sd(n);let t="THREE."+n.shift();if(Cr)Cr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ua(...n){let t=n.join(" ");t in hf||(hf[t]=!0,ie(...n))}function bd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function hu(n,t){return(n%t+t)%t}function dm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function pm(n,t,e){return n!==t?(e-n)/(t-n):0}function da(n,t,e){return(1-e)*n+e*t}function mm(n,t,e,i){return da(n,t,1-Math.exp(-e*i))}function gm(n,t=1){return t-Math.abs(hu(n,t*2)-t)}function xm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function _m(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function vm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ym(n,t){return n+Math.random()*(t-n)}function Mm(n){return n*(.5-Math.random())}function Sm(n){n!==void 0&&(uf=n);let t=uf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bm(n){return n*fa}function Tm(n){return n*Rr}function wm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Em(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function uu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Am(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),u=a((t-i)/2),d=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*x,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*x,o*c);break;case"ZYZ":n.set(l*x,l*d,o*h,o*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wd(n,t){if(t.constructor===Float32Array)return n;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ed(n,t){if(t.constructor===Float32Array)return n;let e=fu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Cm(){let n={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ve&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xa]:{primaries:t,whitePoint:i,transfer:_a,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:i,transfer:Ve,toXYZ:df,fromXYZ:pf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),n}function qi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ol.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}function hh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function _h(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Is.fromArray(n,r);let o=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=i.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Wm(n,t,e,i,s,r,a,o){let l;if(t.side===yn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ss,o),l===null)return null;Go.copy(o),Go.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Go);return c<e.near||c>e.far?null:{distance:c,point:Go.clone(),object:n}}function Vo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Oo),n.getVertexPosition(l,Bo),n.getVertexPosition(c,zo);let h=Wm(n,t,e,i,Oo,Bo,zo,wf);if(h){let f=new N;gs.getBarycoord(wf,Oo,Bo,zo,f),s&&(h.uv=gs.getInterpolatedAttribute(s,o,l,c,f,new Ut)),r&&(h.uv1=gs.getInterpolatedAttribute(r,o,l,c,f,new Ut)),a&&(h.normal=gs.getInterpolatedAttribute(a,o,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};gs.getNormal(Oo,Bo,zo,u.normal),h.face=u,h.barycoord=f}return h}function du(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}function If(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Ym(n,t){let e=1-n;return e*e*t}function Zm(n,t){return 2*(1-n)*n*t}function Jm(n,t){return n*n*t}function pa(n,t,e,i){return Ym(n,t)+Zm(n,e)+Jm(n,i)}function $m(n,t){let e=1-n;return e*e*e*t}function Km(n,t){let e=1-n;return 3*e*e*n*t}function jm(n,t){return 3*(1-n)*n*n*t}function Qm(n,t){return n*n*n*t}function ma(n,t,e,i,s){return $m(n,t)+Km(n,e)+jm(n,i)+Qm(n,s)}function t0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Cd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=r0(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=n[u],x=n[u+1];d<o&&(o=d),x<l&&(l=x),d>h&&(h=d),x>f&&(f=x)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Fa(r,a,e,o,l,c,0),a}function Cd(n,t,e,i,s){let r;if(s===g0(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Lf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Lf(a/i|0,n[a],n[a+1],r);return r&&Ur(r,r.next)&&(Ba(r),r=r.next),r}function Os(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ur(e,e.next)||en(e.prev,e,e.next)===0)){if(Ba(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Fa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&h0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?n0(n,i,s,r):e0(n)){t.push(l.i,n.i,c.i),Ba(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=i0(Os(n),t),Fa(n,t,e,i,s,r,2)):a===2&&s0(n,t,e,i,s,r):Fa(Os(n),t,e,i,s,r,1);break}}}function e0(n){let t=n.prev,e=n,i=n.next;if(en(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=d&&ha(s,o,r,l,a,c,x.x,x.y)&&en(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function n0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),x=Math.min(h,f,u),w=Math.max(o,l,c),m=Math.max(h,f,u),p=Lh(d,x,t,e,i),v=Lh(w,m,t,e,i),T=n.prevZ,y=n.nextZ;for(;T&&T.z>=p&&y&&y.z<=v;){if(T.x>=d&&T.x<=w&&T.y>=x&&T.y<=m&&T!==s&&T!==a&&ha(o,h,l,f,c,u,T.x,T.y)&&en(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=d&&y.x<=w&&y.y>=x&&y.y<=m&&y!==s&&y!==a&&ha(o,h,l,f,c,u,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=p;){if(T.x>=d&&T.x<=w&&T.y>=x&&T.y<=m&&T!==s&&T!==a&&ha(o,h,l,f,c,u,T.x,T.y)&&en(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=w&&y.y>=x&&y.y<=m&&y!==s&&y!==a&&ha(o,h,l,f,c,u,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function i0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ur(i,s)&&Pd(i,e,e.next,s)&&Oa(i,s)&&Oa(s,i)&&(t.push(i.i,e.i,s.i),Ba(e),Ba(e.next),e=n=s),e=e.next}while(e!==n);return Os(e)}function s0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&d0(a,o)){let l=Id(a,o);a=Os(a,a.next),l=Os(l,l.next),Fa(a,t,e,i,s,r,0),Fa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function r0(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Cd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(f0(c))}s.sort(a0);for(let r=0;r<s.length;r++)e=o0(s[r],e);return e}function a0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function o0(n,t){let e=l0(n,t);if(!e)return t;let i=Id(e,n);return Os(i,i.next),Os(e,e.next)}function l0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ur(n,e))return e;do{if(Ur(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Rd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Oa(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&c0(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function c0(n,t){return en(n.prev,n,t.prev)<0&&en(t.next,n,n.next)<0}function h0(n,t,e,i){let s=n;do s.z===0&&(s.z=Lh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,u0(s)}function u0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function Lh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function f0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Rd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function ha(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Rd(n,t,e,i,s,r,a,o)}function d0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!p0(n,t)&&(Oa(n,t)&&Oa(t,n)&&m0(n,t)&&(en(n.prev,n,t.prev)||en(n,t.prev,t))||Ur(n,t)&&en(n.prev,n,n.next)>0&&en(t.prev,t,t.next)>0)}function en(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ur(n,t){return n.x===t.x&&n.y===t.y}function Pd(n,t,e,i){let s=qo(en(n,t,e)),r=qo(en(n,t,i)),a=qo(en(e,i,n)),o=qo(en(e,i,t));return!!(s!==r&&a!==o||s===0&&Xo(n,e,t)||r===0&&Xo(n,i,t)||a===0&&Xo(e,n,i)||o===0&&Xo(e,t,i))}function Xo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qo(n){return n>0?1:n<0?-1:0}function p0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Pd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Oa(n,t){return en(n.prev,n,n.next)<0?en(n,t,n.next)>=0&&en(n,n.prev,t)>=0:en(n,t,n.prev)<0||en(n,n.next,t)<0}function m0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Id(n,t){let e=Dh(n.i,n.x,n.y),i=Dh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Lf(n,t,e,i){let s=Dh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ba(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Dh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g0(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function Df(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Nf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function _0(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Uf(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Uf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function An(n){let t={};for(let e=0;e<n.length;e++){let i=Zs(n[e]);for(let s in i)t[s]=i[s]}return t}function Uf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function v0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}function Sr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Yo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Dd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function S0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function b0(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Dd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=S0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Ff(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Of(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function xu(n,t,e,i){let s=L0(i);switch(e){case iu:return n*t;case Ol:return n*t/s.components*s.byteLength;case Bl:return n*t/s.components*s.byteLength;case bs:return n*t*2/s.components*s.byteLength;case zl:return n*t*2/s.components*s.byteLength;case su:return n*t*3/s.components*s.byteLength;case ui:return n*t*4/s.components*s.byteLength;case kl:return n*t*4/s.components*s.byteLength;case Ya:case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ja:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:case Wl:return Math.max(n,16)*Math.max(t,8)/4;case Gl:case Hl:return Math.max(n,8)*Math.max(t,8)/2;case Xl:case ql:case Zl:case Jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yl:case Ka:case $l:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case uc:case fc:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ja:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L0(n){switch(n){case Fn:case Qh:return{byteLength:1,components:1};case Gr:case tu:case hi:return{byteLength:2,components:1};case Ul:case Fl:return{byteLength:2,components:4};case ci:case Nl:case Qn:return{byteLength:4,components:1};case eu:case nu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Vf,zh,Hf,Vs,Wf,Br,Ss,yn,Yn,Hs,zr,kh,Gh,Vh,Xf,Ws,qf,Yf,Zf,Jf,$f,Kf,jf,Qf,Hh,Wh,td,ed,nd,id,sd,rd,ad,od,ld,jo,Qo,tl,Er,el,nl,il,sl,Pl,cd,hd,Ri,Xh,qh,Yh,Zh,Jh,$h,Kh,jh,Xs,kr,Il,Ll,Pn,Ti,rl,_n,ud,qa,In,Dl,Zn,Fn,Qh,tu,Gr,Nl,ci,Qn,hi,Ul,Fl,qs,eu,nu,iu,su,ui,Yi,ji,Ol,Bl,bs,zl,kl,Ya,Za,Ja,$a,Gl,Vl,Hl,Wl,Xl,ql,Yl,Zl,Jl,Ka,$l,Kl,jl,Ql,tc,ec,nc,ic,sc,rc,ac,oc,lc,cc,hc,uc,fc,dc,pc,mc,ja,gc,ga,al,$o,Ch,Rh,Ph,Ih,fd,Qa,dd,Qi,ve,xa,_a,Ve,Ko,pd,md,gd,xd,ru,_d,vd,au,ou,yd,lu,Kn,Ar,hf,Cr,Td,wi,Sn,uf,fa,Rr,Ts,Ut,Tn,N,rh,ff,fe,ah,df,pf,Pe,ur,ol,Rm,Pr,Pm,lh,Ln,Qe,ll,Hn,ya,cl,ye,fr,ni,Im,Lm,us,Ao,Gn,mf,gf,Wn,Ma,Dm,xf,dr,ki,Co,sa,Nm,Um,_f,vf,yf,Mf,Fm,pr,ch,wn,Xi,Om,Ir,Ad,fs,Ro,re,bn,Sa,Us,ii,Gi,uh,Vi,mr,gr,Sf,fh,dh,ph,mh,gh,xh,gs,Ei,Hi,si,Po,xr,_r,vr,ds,ps,Ps,ra,Io,Lo,Is,on,Do,Bm,ai,ba,Ta,Oe,zm,aa,vh,xs,km,$n,yh,yr,Vn,oa,gn,Dn,Mh,Gm,Vm,ri,Hm,Zi,Wi,Sh,No,Uo,hl,Nn,bf,Ls,Fo,Tf,Oo,Bo,zo,bh,ko,wf,Go,we,wa,Ea,Mr,Ef,Ho,Af,Xm,la,ca,Ji,Ds,qm,Wo,_s,Cf,ul,Aa,Be,$i,Ca,Ra,En,Pa,oi,Xn,Lr,fl,Rf,Pf,Th,wh,Eh,dl,Ia,pl,La,Dr,Da,Na,Ua,ml,Nr,Fs,Ai,Nh,Ns,Ki,x0,ln,za,ka,li,Ga,Ld,y0,M0,jn,gl,tn,Fr,xl,_l,vs,vl,yl,Ml,Sl,qn,ys,bl,Tl,wl,Va,Ms,El,Al,Nd,Cl,Bs,zs,Ah,Bf,zf,Ha,Zo,Jo,bi,Wa,ms,kf,Gf,xn,Uh,Or,ks,Fh,Gs,Xa,br,Tr,Ci,Rl,mu,T0,gu,w0,E0,A0,C0,R0,P0,I0,Oh,$e,jv,Bh,_u=hr(()=>{Vf=0,zh=1,Hf=2,Vs=1,Wf=2,Br=3,Ss=0,yn=1,Yn=2,Hs=0,zr=1,kh=2,Gh=3,Vh=4,Xf=5,Ws=100,qf=101,Yf=102,Zf=103,Jf=104,$f=200,Kf=201,jf=202,Qf=203,Hh=204,Wh=205,td=206,ed=207,nd=208,id=209,sd=210,rd=211,ad=212,od=213,ld=214,jo=0,Qo=1,tl=2,Er=3,el=4,nl=5,il=6,sl=7,Pl=0,cd=1,hd=2,Ri=0,Xh=1,qh=2,Yh=3,Zh=4,Jh=5,$h=6,Kh=7,jh=300,Xs=301,kr=302,Il=303,Ll=304,Pn=1e3,Ti=1001,rl=1002,_n=1003,ud=1004,qa=1005,In=1006,Dl=1007,Zn=1008,Fn=1009,Qh=1010,tu=1011,Gr=1012,Nl=1013,ci=1014,Qn=1015,hi=1016,Ul=1017,Fl=1018,qs=1020,eu=35902,nu=35899,iu=1021,su=1022,ui=1023,Yi=1026,ji=1027,Ol=1028,Bl=1029,bs=1030,zl=1031,kl=1033,Ya=33776,Za=33777,Ja=33778,$a=33779,Gl=35840,Vl=35841,Hl=35842,Wl=35843,Xl=36196,ql=37492,Yl=37496,Zl=37488,Jl=37489,Ka=37490,$l=37491,Kl=37808,jl=37809,Ql=37810,tc=37811,ec=37812,nc=37813,ic=37814,sc=37815,rc=37816,ac=37817,oc=37818,lc=37819,cc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,ja=36285,gc=36286,ga=2300,al=2301,$o=2302,Ch=2303,Rh=2400,Ph=2401,Ih=2402,fd=3200,Qa=0,dd=1,Qi="",ve="srgb",xa="srgb-linear",_a="linear",Ve="srgb",Ko=7680,pd=519,md=512,gd=513,xd=514,ru=515,_d=516,vd=517,au=518,ou=519,yd=35044,lu="300 es",Kn=2e3,Ar=2001;hf={},Cr=null;Td={[jo]:jo,[tl]:il,[el]:el,[Er]:nl,[Qo]:Qo,[il]:tl,[sl]:sl,[nl]:Er},wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,fa=Math.PI/180,Rr=180/Math.PI;Ts={DEG2RAD:fa,RAD2DEG:Rr,generateUUID:Ys,clamp:Ce,euclideanModulo:hu,mapLinear:dm,inverseLerp:pm,lerp:da,damp:mm,pingpong:gm,smoothstep:xm,smootherstep:_m,randInt:vm,randFloat:ym,randFloatSpread:Mm,seededRandom:Sm,degToRad:bm,radToDeg:Tm,isPowerOfTwo:wm,ceilPowerOfTwo:Em,floorPowerOfTwo:uu,setQuaternionFromProperEuler:Am,normalize:Ed,denormalize:wd},Ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],x=r[a+2],w=r[a+3];if(f!==w||l!==u||c!==d||h!==x){let m=l*u+c*d+h*x+f*w;m<0&&(u=-u,d=-d,x=-x,w=-w,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,l=l*p+u*o,c=c*p+d*o,h=h*p+x*o,f=f*p+w*o}else{l=l*p+u*o,c=c*p+d*o,h=h*p+x*o,f=f*p+w*o;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*f+l*d-c*u,t[e+1]=l*x+h*u+c*f-o*d,t[e+2]=c*x+h*d+o*u-l*f,t[e+3]=h*x-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ff.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ff.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new N,ff=new Tn,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],x=i[8],w=s[0],m=s[3],p=s[6],v=s[1],T=s[4],y=s[7],E=s[2],S=s[5],g=s[8];return r[0]=a*w+o*v+l*E,r[3]=a*m+o*T+l*S,r[6]=a*p+o*y+l*g,r[1]=c*w+h*v+f*E,r[4]=c*m+h*T+f*S,r[7]=c*p+h*y+f*g,r[2]=u*w+d*v+x*E,r[5]=u*m+d*T+x*S,r[8]=u*p+d*y+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,x=e*f+i*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return t[0]=f*w,t[1]=(s*c-h*i)*w,t[2]=(o*i-s*a)*w,t[3]=u*w,t[4]=(h*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=d*w,t[7]=(i*l-c*e)*w,t[8]=(a*e-i*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ua("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(t,e)),this}rotate(t){return ua("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-t)),this}translate(t,e){return ua("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ah=new fe,df=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Pe=Cm();ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ur===void 0&&(ur=va("canvas")),ur.width=t.width,ur.height=t.height;let s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ur}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=va("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qi(e[i]/255)*255):e[i]=qi(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Rm=0,Pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oh(s[a].image)):r.push(oh(s[a]))}else r=oh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Pm=0,lh=new N,Ln=class n extends wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=In,a=Zn,o=ui,l=Fn,c=n.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Ys(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pn:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pn:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=jh;Ln.DEFAULT_ANISOTROPY=1;Qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],x=l[9],w=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-w)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+w)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(d+1)/2,E=(p+1)/2,S=(h+u)/4,g=(f+w)/4,b=(x+m)/4;return T>y&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=S/i,r=g/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(f-w)*(f-w)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(f-w)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ce(this.x,t.x,e.x),this.y=Ce(this.y,t.y,e.y),this.z=Ce(this.z,t.z,e.z),this.w=Ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ce(this.x,t,e),this.y=Ce(this.y,t,e),this.z=Ce(this.z,t,e),this.w=Ce(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ce(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ll=class extends wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends ll{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ya=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},cl=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ye=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,h,f,u,d,x,w,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,u,d,x,w,m)}set(t,e,i,s,r,a,o,l,c,h,f,u,d,x,w,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=x,p[11]=w,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),a=1/fr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,x=o*h,w=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+x*c,e[5]=u-w*c,e[9]=-o*l,e[2]=w-u*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,x=c*h,w=c*f;e[0]=u+w*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=w+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,x=c*h,w=c*f;e[0]=u-w*o,e[4]=-a*f,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=w-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,x=o*h,w=o*f;e[0]=l*h,e[4]=x*c-d,e[8]=u*c+w,e[1]=l*f,e[5]=w*c+u,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,x=o*l,w=o*c;e[0]=l*h,e[4]=w-u*f,e[8]=x*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+x,e[10]=u-w*f}else if(t.order==="XZY"){let u=a*l,d=a*c,x=o*l,w=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+w,e[5]=a*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=o*h,e[10]=w*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Im,t,Lm)}lookAt(t,e,i){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),us.crossVectors(i,Gn),us.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),us.crossVectors(i,Gn)),us.normalize(),Ao.crossVectors(Gn,us),s[0]=us.x,s[4]=Ao.x,s[8]=Gn.x,s[1]=us.y,s[5]=Ao.y,s[9]=Gn.y,s[2]=us.z,s[6]=Ao.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],x=i[2],w=i[6],m=i[10],p=i[14],v=i[3],T=i[7],y=i[11],E=i[15],S=s[0],g=s[4],b=s[8],A=s[12],P=s[1],I=s[5],O=s[9],X=s[13],L=s[2],q=s[6],Y=s[10],Z=s[14],ft=s[3],k=s[7],z=s[11],st=s[15];return r[0]=a*S+o*P+l*L+c*ft,r[4]=a*g+o*I+l*q+c*k,r[8]=a*b+o*O+l*Y+c*z,r[12]=a*A+o*X+l*Z+c*st,r[1]=h*S+f*P+u*L+d*ft,r[5]=h*g+f*I+u*q+d*k,r[9]=h*b+f*O+u*Y+d*z,r[13]=h*A+f*X+u*Z+d*st,r[2]=x*S+w*P+m*L+p*ft,r[6]=x*g+w*I+m*q+p*k,r[10]=x*b+w*O+m*Y+p*z,r[14]=x*A+w*X+m*Z+p*st,r[3]=v*S+T*P+y*L+E*ft,r[7]=v*g+T*I+y*q+E*k,r[11]=v*b+T*O+y*Y+E*z,r[15]=v*A+T*X+y*Z+E*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],w=t[7],m=t[11],p=t[15],v=l*d-c*u,T=o*d-c*f,y=o*u-l*f,E=a*d-c*h,S=a*u-l*h,g=a*f-o*h;return e*(w*v-m*T+p*y)-i*(x*v-m*E+p*S)+s*(x*T-w*E+p*g)-r*(x*y-w*S+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],w=t[13],m=t[14],p=t[15],v=e*o-i*a,T=e*l-s*a,y=e*c-r*a,E=i*l-s*o,S=i*c-r*o,g=s*c-r*l,b=h*w-f*x,A=h*m-u*x,P=h*p-d*x,I=f*m-u*w,O=f*p-d*w,X=u*p-d*m,L=v*X-T*O+y*I+E*P-S*A+g*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/L;return t[0]=(o*X-l*O+c*I)*q,t[1]=(s*O-i*X-r*I)*q,t[2]=(w*g-m*S+p*E)*q,t[3]=(u*S-f*g-d*E)*q,t[4]=(l*P-a*X-c*A)*q,t[5]=(e*X-s*P+r*A)*q,t[6]=(m*y-x*g-p*T)*q,t[7]=(h*g-u*y+d*T)*q,t[8]=(a*O-o*P+c*b)*q,t[9]=(i*P-e*O-r*b)*q,t[10]=(x*S-w*y+p*v)*q,t[11]=(f*y-h*S-d*v)*q,t[12]=(o*A-a*I-l*b)*q,t[13]=(e*I-i*A+s*b)*q,t[14]=(w*T-x*E-m*v)*q,t[15]=(h*E-f*T+u*v)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,x=r*f,w=a*h,m=a*f,p=o*f,v=l*c,T=l*h,y=l*f,E=i.x,S=i.y,g=i.z;return s[0]=(1-(w+p))*E,s[1]=(d+y)*E,s[2]=(x-T)*E,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(x+T)*g,s[9]=(m-v)*g,s[10]=(1-(u+w))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=fr.set(s[0],s[1],s[2]).length(),o=fr.set(s[4],s[5],s[6]).length(),l=fr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,f=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=f,ni.elements[9]*=f,ni.elements[10]*=f,e.setFromRotationMatrix(ni),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Kn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),x,w;if(l)x=r/(a-r),w=a*r/(a-r);else if(o===Kn)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===Ar)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Kn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),x,w;if(l)x=1/(a-r),w=a/(a-r);else if(o===Kn)x=-2/(a-r),w=-(a+r)/(a-r);else if(o===Ar)x=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fr=new N,ni=new ye,Im=new N(0,0,0),Lm=new N(1,1,1),us=new N,Ao=new N,Gn=new N,mf=new ye,gf=new Tn,Wn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gf.setFromEuler(this),this.setFromQuaternion(gf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";Ma=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Dm=0,xf=new N,dr=new Tn,ki=new ye,Co=new N,sa=new N,Nm=new N,Um=new Tn,_f=new N(1,0,0),vf=new N(0,1,0),yf=new N(0,0,1),Mf={type:"added"},Fm={type:"removed"},pr={type:"childadded",child:null},ch={type:"childremoved",child:null},wn=class n extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Wn,i=new Tn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new fe}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(_f,t)}rotateY(t){return this.rotateOnAxis(vf,t)}rotateZ(t){return this.rotateOnAxis(yf,t)}translateOnAxis(t,e){return xf.copy(t).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_f,t)}translateY(t){return this.translateOnAxis(vf,t)}translateZ(t){return this.translateOnAxis(yf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Co.copy(t):Co.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(sa,Co,this.up):ki.lookAt(Co,sa,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(ki),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mf),pr.child=t,this.dispatchEvent(pr),pr.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fm),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mf),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,Nm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,Um,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wn.DEFAULT_UP=new N(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Xi=class extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Om={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let m=e.getJointPose(w,i),p=this._getHandJoint(c,w);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Ro={h:0,s:0,l:0};re=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Pe.workingColorSpace){if(t=hu(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=hh(a,r,t+1/3),this.g=hh(a,r,t),this.b=hh(a,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=ve){function i(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){let i=Ad[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Pe.workingToColorSpace(bn.copy(this),t),Math.round(Ce(bn.r*255,0,255))*65536+Math.round(Ce(bn.g*255,0,255))*256+Math.round(Ce(bn.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(bn.copy(this),e);let i=bn.r,s=bn.g,r=bn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=ve){Pe.workingToColorSpace(bn.copy(this),t);let e=bn.r,i=bn.g,s=bn.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(Ro);let i=da(fs.h,Ro.h,e),s=da(fs.s,Ro.s,e),r=da(fs.l,Ro.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new re;re.NAMES=Ad;Sa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Us=class extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ii=new N,Gi=new N,uh=new N,Vi=new N,mr=new N,gr=new N,Sf=new N,fh=new N,dh=new N,ph=new N,mh=new Qe,gh=new Qe,xh=new Qe,gs=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ii.subVectors(s,e),Gi.subVectors(i,e),uh.subVectors(t,e);let a=ii.dot(ii),o=ii.dot(Gi),l=ii.dot(uh),c=Gi.dot(Gi),h=Gi.dot(uh),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(a,Vi.y),l.addScaledVector(o,Vi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return mh.setScalar(0),gh.setScalar(0),xh.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,i),xh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mh,r.x),a.addScaledVector(gh,r.y),a.addScaledVector(xh,r.z),a}static isFrontFacing(t,e,i,s){return ii.subVectors(i,e),Gi.subVectors(t,e),ii.cross(Gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),ii.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;mr.subVectors(s,i),gr.subVectors(r,i),fh.subVectors(t,i);let l=mr.dot(fh),c=gr.dot(fh);if(l<=0&&c<=0)return e.copy(i);dh.subVectors(t,s);let h=mr.dot(dh),f=gr.dot(dh);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(mr,a);ph.subVectors(t,r);let d=mr.dot(ph),x=gr.dot(ph);if(x>=0&&d<=x)return e.copy(r);let w=d*c-l*x;if(w<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(gr,o);let m=h*x-d*f;if(m<=0&&f-h>=0&&d-x>=0)return Sf.subVectors(r,s),o=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(Sf,o);let p=1/(m+w+u);return a=w*p,o=u*p,e.copy(i).addScaledVector(mr,a).addScaledVector(gr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ei=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(t.matrixWorld),this.expandByPoint(si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Po.copy(i.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,si),si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ra),Io.subVectors(this.max,ra),xr.subVectors(t.a,ra),_r.subVectors(t.b,ra),vr.subVectors(t.c,ra),ds.subVectors(_r,xr),ps.subVectors(vr,_r),Ps.subVectors(xr,vr);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Ps.z,Ps.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Ps.z,0,-Ps.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Ps.y,Ps.x,0];return!_h(e,xr,_r,vr,Io)||(e=[1,0,0,0,1,0,0,0,1],!_h(e,xr,_r,vr,Io))?!1:(Lo.crossVectors(ds,ps),e=[Lo.x,Lo.y,Lo.z],_h(e,xr,_r,vr,Io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new N,new N,new N,new N,new N,new N,new N,new N],si=new N,Po=new Ei,xr=new N,_r=new N,vr=new N,ds=new N,ps=new N,Ps=new N,ra=new N,Io=new N,Lo=new N,Is=new N;on=new N,Do=new Ut,Bm=0,ai=class extends wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=yd,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?fu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ed(t,this.array)}},ba=class extends ai{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Ta=class extends ai{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Oe=class extends ai{constructor(t,e,i){super(new Float32Array(t),e,i)}},zm=new Ei,aa=new N,vh=new N,xs=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):zm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(aa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(vh)),this.expandByPoint(aa.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},km=0,$n=new ye,yh=new wn,yr=new N,Vn=new Ei,oa=new Ei,gn=new N,Dn=class n extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(um(t)?Ta:ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,i){return $n.makeTranslation(t,e,i),this.applyMatrix4($n),this}scale(t,e,i){return $n.makeScale(t,e,i),this.applyMatrix4($n),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(Vn.min,oa.min),Vn.expandByPoint(gn),gn.addVectors(Vn.max,oa.max),Vn.expandByPoint(gn)):(Vn.expandByPoint(oa.min),Vn.expandByPoint(oa.max))}Vn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gn.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(t,c),gn.add(yr)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ai(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new N,l[A]=new N;let h=new N,f=new N,u=new N,d=new Ut,x=new Ut,w=new Ut,m=new N,p=new N;function v(A,P,I){c[A]=c[P]=c[I]=1,h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,P),u.fromBufferAttribute(i,I),d.fromBufferAttribute(r,A),x.fromBufferAttribute(r,P),w.fromBufferAttribute(r,I),f.sub(h),u.sub(h),x.sub(d),w.sub(d);let O=1/(x.x*w.y-w.x*x.y);isFinite(O)&&(m.copy(f).multiplyScalar(w.y).addScaledVector(u,-x.y).multiplyScalar(O),p.copy(u).multiplyScalar(x.x).addScaledVector(f,-w.x).multiplyScalar(O),o[A].add(m),o[P].add(m),o[I].add(m),l[A].add(p),l[P].add(p),l[I].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let A=0,P=T.length;A<P;++A){let I=T[A],O=I.start,X=I.count;for(let L=O,q=O+X;L<q;L+=3)v(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new N,E=new N,S=new N,g=new N;function b(A){S.fromBufferAttribute(s,A),g.copy(S);let P=o[A];y.copy(P),y.sub(S.multiplyScalar(S.dot(P))).normalize(),E.crossVectors(g,P);let O=E.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,O)}for(let A=0,P=i.count;A<P;++A)c[A]&&b(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ai(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),w=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,x=0;for(let w=0,m=l.length;w<m;w++){o.isInterleavedBufferAttribute?d=l[w]*o.data.stride+o.offset:d=l[w]*h;for(let p=0;p<h;p++)u[x++]=c[d++]}return new ai(u,h,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mh=new N,Gm=new N,Vm=new fe,ri=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Mh.subVectors(i,e).cross(Gm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Mh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vm.getNormalMatrix(t),s=this.coplanarPoint(Mh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hm=0,Zi=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=zr,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Wh,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new re().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ri().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Wi=new N,Sh=new N,No=new N,Uo=new N,hl=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sh.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Uo.copy(this.origin).sub(Sh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(No),o=Uo.dot(this.direction),l=-Uo.dot(No),c=Uo.lengthSq(),h=Math.abs(1-a*a),f,u,d,x;if(h>0)if(f=a*l-o,u=a*o-l,x=r*h,f>=0)if(u>=-x)if(u<=x){let w=1/h;f*=w,u*=w,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-x?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Sh).addScaledVector(No,u),d}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let i=Wi.dot(this.direction),s=Wi.dot(Wi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,x=e.x-a.x,w=e.y-a.y,m=e.z-a.z,p=i.x-a.x,v=i.y-a.y,T=i.z-a.z,y=Math.abs(l),E=Math.abs(c),S=Math.abs(h),g,b,A,P,I,O,X,L,q,Y,Z,ft;if(y>=E&&y>=S?(A=l,O=f,q=x,ft=p,l>=0?(g=c,b=h,P=u,I=d,X=w,L=m,Y=v,Z=T):(g=h,b=c,P=d,I=u,X=m,L=w,Y=T,Z=v)):E>=S?(A=c,O=u,q=w,ft=v,c>=0?(g=h,b=l,P=d,I=f,X=m,L=x,Y=T,Z=p):(g=l,b=h,P=f,I=d,X=x,L=m,Y=p,Z=T)):(A=h,O=d,q=m,ft=T,h>=0?(g=l,b=c,P=f,I=u,X=x,L=w,Y=p,Z=v):(g=c,b=l,P=u,I=f,X=w,L=x,Y=v,Z=p)),A===0)return null;let k=g/A,z=b/A,st=1/A,j=P-k*O,Ht=I-z*O,U=X-k*q,nt=L-z*q,vt=Y-k*ft,Gt=Z-z*ft,yt=vt*nt-Gt*U,Mt=j*Gt-Ht*vt,ce=U*Ht-nt*j;if(s){if(yt<0||Mt<0||ce<0)return null}else if((yt<0||Mt<0||ce<0)&&(yt>0||Mt>0||ce>0))return null;let rt=yt+Mt+ce;if(rt===0)return null;let Jt=st*(yt*O+Mt*q+ce*ft);return(rt>0?Jt<0:Jt>0)?null:this.at(Jt/rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bf=new ye,Ls=new hl,Fo=new xs,Tf=new N,Oo=new N,Bo=new N,zo=new N,bh=new N,ko=new N,wf=new N,Go=new N,we=class extends wn{constructor(t=new Dn,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(bh.fromBufferAttribute(f,t),a?ko.addScaledVector(bh,h):ko.addScaledVector(bh.sub(e),h))}e.add(ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fo.copy(i.boundingSphere),Fo.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(Fo.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Fo,Tf)===null||Ls.origin.distanceToSquared(Tf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(bf),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,w=u.length;x<w;x++){let m=u[x],p=a[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=T;y<E;y+=3){let S=o.getX(y),g=o.getX(y+1),b=o.getX(y+2);s=Vo(this,p,t,i,c,h,f,S,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),w=Math.min(o.count,d.start+d.count);for(let m=x,p=w;m<p;m+=3){let v=o.getX(m),T=o.getX(m+1),y=o.getX(m+2);s=Vo(this,a,t,i,c,h,f,v,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,w=u.length;x<w;x++){let m=u[x],p=a[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=T;y<E;y+=3){let S=y,g=y+1,b=y+2;s=Vo(this,p,t,i,c,h,f,S,g,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),w=Math.min(l.count,d.start+d.count);for(let m=x,p=w;m<p;m+=3){let v=m,T=m+1,y=m+2;s=Vo(this,a,t,i,c,h,f,v,T,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};wa=class extends Ln{constructor(t=null,e=1,i=1,s,r,a,o,l,c=_n,h=_n,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ea=class extends ai{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new ye,Ef=new ye,Ho=[],Af=new Ei,Xm=new ye,la=new we,ca=new xs,Ji=class extends we{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ea(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mr),Af.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Af)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mr),ca.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),Ef.multiplyMatrices(i,Mr),la.matrixWorld=Ef,la.raycast(t,Ho);for(let a=0,o=Ho.length;a<o;a++){let l=Ho[a];l.instanceId=r,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new wa(new Float32Array(s*this.count),s,this.count,Ol,Qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new xs,qm=new Ut(.5,.5),Wo=new N,_s=class{constructor(t=new ri,e=new ri,i=new ri,s=new ri,r=new ri,a=new ri){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Kn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],w=r[9],m=r[10],p=r[11],v=r[12],T=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,p-x,E-v).normalize(),s[1].setComponents(c+a,d+h,p+x,E+v).normalize(),s[2].setComponents(c+o,d+f,p+w,E+T).normalize(),s[3].setComponents(c-o,d-f,p-w,E-T).normalize(),i)s[4].setComponents(l,u,m,y).normalize(),s[5].setComponents(c-l,d-u,p-m,E-y).normalize();else if(s[4].setComponents(c-l,d-u,p-m,E-y).normalize(),e===Kn)s[5].setComponents(c+l,d+u,p+m,E+y).normalize();else if(e===Ar)s[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=qm.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Wo.x=s.normal.x>0?t.max.x:t.min.x,Wo.y=s.normal.y>0?t.max.y:t.min.y,Wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cf=new ye,ul=class n{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new _s),i[s].setFromProjectionMatrix(Cf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _s),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Aa=class extends Ln{constructor(t=[],e=Xs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Be=class extends Ln{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$i=class extends Ln{constructor(t,e,i=ci,s,r,a,o=_n,l=_n,c,h=Yi,f=1){if(h!==Yi&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends $i{constructor(t,e=ci,i=Xs,s,r,a=_n,o=_n,l,c=Yi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ra=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class n extends Dn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(f,2));function x(w,m,p,v,T,y,E,S,g,b,A){let P=y/g,I=E/b,O=y/2,X=E/2,L=S/2,q=g+1,Y=b+1,Z=0,ft=0,k=new N;for(let z=0;z<Y;z++){let st=z*I-X;for(let j=0;j<q;j++){let Ht=j*P-O;k[w]=Ht*v,k[m]=st*T,k[p]=L,c.push(k.x,k.y,k.z),k[w]=0,k[m]=0,k[p]=S>0?1:-1,h.push(k.x,k.y,k.z),f.push(j/g),f.push(1-z/b),Z+=1}}for(let z=0;z<b;z++)for(let st=0;st<g;st++){let j=u+st+q*z,Ht=u+st+q*(z+1),U=u+(st+1)+q*(z+1),nt=u+(st+1)+q*z;l.push(j,Ht,nt),l.push(Ht,U,nt),ft+=6}o.addGroup(d,ft,A),d+=ft,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Pa=class n extends Dn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new Ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("normal",new Oe(o,3)),this.setAttribute("uv",new Oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oi=class n extends Dn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,w=[],m=i/2,p=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function v(){let y=new N,E=new N,S=0,g=(e-t)/i;for(let b=0;b<=r;b++){let A=[],P=b/r,I=P*(e-t)+t;for(let O=0;O<=s;O++){let X=O/s,L=X*l+o,q=Math.sin(L),Y=Math.cos(L);E.x=I*q,E.y=-P*i+m,E.z=I*Y,f.push(E.x,E.y,E.z),y.set(q,g,Y).normalize(),u.push(y.x,y.y,y.z),d.push(X,1-P),A.push(x++)}w.push(A)}for(let b=0;b<s;b++)for(let A=0;A<r;A++){let P=w[A][b],I=w[A+1][b],O=w[A+1][b+1],X=w[A][b+1];(t>0||A!==0)&&(h.push(P,I,X),S+=3),(e>0||A!==r-1)&&(h.push(I,O,X),S+=3)}c.addGroup(p,S,0),p+=S}function T(y){let E=x,S=new Ut,g=new N,b=0,A=y===!0?t:e,P=y===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*P,0),u.push(0,P,0),d.push(.5,.5),x++;let I=x;for(let O=0;O<=s;O++){let L=O/s*l+o,q=Math.cos(L),Y=Math.sin(L);g.x=A*Y,g.y=m*P,g.z=A*q,f.push(g.x,g.y,g.z),u.push(0,P,0),S.x=q*.5+.5,S.y=Y*.5*P+.5,d.push(S.x,S.y),x++}for(let O=0;O<s;O++){let X=E+O,L=I+O;y===!0?h.push(L,L+1,X):h.push(L+1,L,X),b+=3}c.addGroup(p,b,y===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ut:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new ye;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends Xn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fl=class extends Lr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Rf=new N,Pf=new N,Th=new du,wh=new du,Eh=new du,dl=class extends Xn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Pf.subVectors(s[0],s[1]).add(s[0]),c=Pf);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Rf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Rf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),w=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);w<1e-4&&(w=1),x<1e-4&&(x=w),m<1e-4&&(m=w),Th.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,x,w,m),wh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,x,w,m),Eh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,x,w,m)}else this.curveType==="catmullrom"&&(Th.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),wh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Eh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Th.calc(l),wh.calc(l),Eh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Ia=class extends Xn{constructor(t=new Ut,e=new Ut,i=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pl=class extends Xn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ma(t,s.x,r.x,a.x,o.x),ma(t,s.y,r.y,a.y,o.y),ma(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends Xn{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends Xn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends Xn{constructor(t=new Ut,e=new Ut,i=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends Xn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(pa(t,s.x,r.x,a.x),pa(t,s.y,r.y,a.y),pa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(If(o,l.x,c.x,h.x,f.x),If(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:fl,CatmullRomCurve3:dl,CubicBezierCurve:Ia,CubicBezierCurve3:pl,EllipseCurve:Lr,LineCurve:La,LineCurve3:Dr,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Na,SplineCurve:Ua}),Nr=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new ml[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fs=class extends Nr{constructor(t){super(),this.type="Path",this.currentPoint=new Ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new La(this.currentPoint.clone(),new Ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Da(this.currentPoint.clone(),new Ut(t,e),new Ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ia(this.currentPoint.clone(),new Ut(t,e),new Ut(i,s),new Ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ua(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Lr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ai=class extends Fs{constructor(t){super(t),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Fs().fromJSON(s))}return this}};Nh=class{static triangulate(t,e,i=2){return t0(t,e,i)}},Ns=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Df(t),Nf(i,t);let a=t.length;e.forEach(Df);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Nf(i,e[l]);let o=Nh.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Ki=class n extends Dn{constructor(t=new Ai([new Ut(.5,.5),new Ut(-.5,.5),new Ut(-.5,-.5),new Ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Oe(s,3)),this.setAttribute("uv",new Oe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:x0,T,y=!1,E,S,g,b;if(p){T=p.getSpacedPoints(h),y=!0,u=!1;let lt=p.isCatmullRomCurve3?p.closed:!1;E=p.computeFrenetFrames(h,lt),S=new N,g=new N,b=new N}u||(m=0,d=0,x=0,w=0);let A=o.extractPoints(c),P=A.shape,I=A.holes;if(!Ns.isClockWise(P)){P=P.reverse();for(let lt=0,Tt=I.length;lt<Tt;lt++){let dt=I[lt];Ns.isClockWise(dt)&&(I[lt]=dt.reverse())}}function X(lt){let dt=10000000000000001e-36,Vt=lt[0];for(let It=1;It<=lt.length;It++){let ee=It%lt.length,Xt=lt[ee],he=Xt.x-Vt.x,ge=Xt.y-Vt.y,Se=he*he+ge*ge,F=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(Vt.x),Math.abs(Vt.y)),De=dt*F*F;if(Se<=De){lt.splice(ee,1),It--;continue}Vt=Xt}}X(P),I.forEach(X);let L=I.length,q=P;for(let lt=0;lt<L;lt++){let Tt=I[lt];P=P.concat(Tt)}function Y(lt,Tt,dt){return Tt||le("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(Tt,dt)}let Z=P.length;function ft(lt,Tt,dt){let Vt,It,ee,Xt=lt.x-Tt.x,he=lt.y-Tt.y,ge=dt.x-lt.x,Se=dt.y-lt.y,F=Xt*Xt+he*he,De=Xt*Se-he*ge;if(Math.abs(De)>Number.EPSILON){let ue=Math.sqrt(F),Ue=Math.sqrt(ge*ge+Se*Se),St=Tt.x-he/ue,We=Tt.y+Xt/ue,Kt=dt.x-Se/Ue,te=dt.y+ge/Ue,C=((Kt-St)*Se-(te-We)*ge)/(Xt*Se-he*ge);Vt=St+Xt*C-lt.x,It=We+he*C-lt.y;let M=Vt*Vt+It*It;if(M<=2)return new Ut(Vt,It);ee=Math.sqrt(M/2)}else{let ue=!1;Xt>Number.EPSILON?ge>Number.EPSILON&&(ue=!0):Xt<-Number.EPSILON?ge<-Number.EPSILON&&(ue=!0):Math.sign(he)===Math.sign(Se)&&(ue=!0),ue?(Vt=-he,It=Xt,ee=Math.sqrt(F)):(Vt=Xt,It=he,ee=Math.sqrt(F/2))}return new Ut(Vt/ee,It/ee)}let k=[];for(let lt=0,Tt=q.length,dt=Tt-1,Vt=lt+1;lt<Tt;lt++,dt++,Vt++)dt===Tt&&(dt=0),Vt===Tt&&(Vt=0),k[lt]=ft(q[lt],q[dt],q[Vt]);let z=[],st,j=k.concat();for(let lt=0,Tt=L;lt<Tt;lt++){let dt=I[lt];st=[];for(let Vt=0,It=dt.length,ee=It-1,Xt=Vt+1;Vt<It;Vt++,ee++,Xt++)ee===It&&(ee=0),Xt===It&&(Xt=0),st[Vt]=ft(dt[Vt],dt[ee],dt[Xt]);z.push(st),j=j.concat(st)}let Ht;if(m===0)Ht=Ns.triangulateShape(q,I);else{let lt=[],Tt=[];for(let dt=0;dt<m;dt++){let Vt=dt/m,It=d*Math.cos(Vt*Math.PI/2),ee=x*Math.sin(Vt*Math.PI/2)+w;for(let Xt=0,he=q.length;Xt<he;Xt++){let ge=Y(q[Xt],k[Xt],ee);Mt(ge.x,ge.y,-It),Vt===0&&lt.push(ge)}for(let Xt=0,he=L;Xt<he;Xt++){let ge=I[Xt];st=z[Xt];let Se=[];for(let F=0,De=ge.length;F<De;F++){let ue=Y(ge[F],st[F],ee);Mt(ue.x,ue.y,-It),Vt===0&&Se.push(ue)}Vt===0&&Tt.push(Se)}}Ht=Ns.triangulateShape(lt,Tt)}let U=Ht.length,nt=x+w;for(let lt=0;lt<Z;lt++){let Tt=u?Y(P[lt],j[lt],nt):P[lt];y?(g.copy(E.normals[0]).multiplyScalar(Tt.x),S.copy(E.binormals[0]).multiplyScalar(Tt.y),b.copy(T[0]).add(g).add(S),Mt(b.x,b.y,b.z)):Mt(Tt.x,Tt.y,0)}for(let lt=1;lt<=h;lt++)for(let Tt=0;Tt<Z;Tt++){let dt=u?Y(P[Tt],j[Tt],nt):P[Tt];y?(g.copy(E.normals[lt]).multiplyScalar(dt.x),S.copy(E.binormals[lt]).multiplyScalar(dt.y),b.copy(T[lt]).add(g).add(S),Mt(b.x,b.y,b.z)):Mt(dt.x,dt.y,f/h*lt)}for(let lt=m-1;lt>=0;lt--){let Tt=lt/m,dt=d*Math.cos(Tt*Math.PI/2),Vt=x*Math.sin(Tt*Math.PI/2)+w;for(let It=0,ee=q.length;It<ee;It++){let Xt=Y(q[It],k[It],Vt);Mt(Xt.x,Xt.y,f+dt)}for(let It=0,ee=I.length;It<ee;It++){let Xt=I[It];st=z[It];for(let he=0,ge=Xt.length;he<ge;he++){let Se=Y(Xt[he],st[he],Vt);y?Mt(Se.x,Se.y+T[h-1].y,T[h-1].x+dt):Mt(Se.x,Se.y,f+dt)}}}vt(),Gt();function vt(){let lt=s.length/3;if(u){let Tt=0,dt=Z*Tt;for(let Vt=0;Vt<U;Vt++){let It=Ht[Vt];ce(It[2]+dt,It[1]+dt,It[0]+dt)}Tt=h+m*2,dt=Z*Tt;for(let Vt=0;Vt<U;Vt++){let It=Ht[Vt];ce(It[0]+dt,It[1]+dt,It[2]+dt)}}else{for(let Tt=0;Tt<U;Tt++){let dt=Ht[Tt];ce(dt[2],dt[1],dt[0])}for(let Tt=0;Tt<U;Tt++){let dt=Ht[Tt];ce(dt[0]+Z*h,dt[1]+Z*h,dt[2]+Z*h)}}i.addGroup(lt,s.length/3-lt,0)}function Gt(){let lt=s.length/3,Tt=0;yt(q,Tt),Tt+=q.length;for(let dt=0,Vt=I.length;dt<Vt;dt++){let It=I[dt];yt(It,Tt),Tt+=It.length}i.addGroup(lt,s.length/3-lt,1)}function yt(lt,Tt){let dt=lt.length;for(;--dt>=0;){let Vt=dt,It=dt-1;It<0&&(It=lt.length-1);for(let ee=0,Xt=h+m*2;ee<Xt;ee++){let he=Z*ee,ge=Z*(ee+1),Se=Tt+Vt+he,F=Tt+It+he,De=Tt+It+ge,ue=Tt+Vt+ge;rt(Se,F,De,ue)}}}function Mt(lt,Tt,dt){l.push(lt),l.push(Tt),l.push(dt)}function ce(lt,Tt,dt){Jt(lt),Jt(Tt),Jt(dt);let Vt=s.length/3,It=v.generateTopUV(i,s,Vt-3,Vt-2,Vt-1);ne(It[0]),ne(It[1]),ne(It[2])}function rt(lt,Tt,dt,Vt){Jt(lt),Jt(Tt),Jt(Vt),Jt(Tt),Jt(dt),Jt(Vt);let It=s.length/3,ee=v.generateSideWallUV(i,s,It-6,It-3,It-2,It-1);ne(ee[0]),ne(ee[1]),ne(ee[3]),ne(ee[1]),ne(ee[2]),ne(ee[3])}function Jt(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function ne(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return _0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ml[s.type]().fromJSON(s)),new n(i,t.options)}},x0={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Ut(r,a),new Ut(o,l),new Ut(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],x=t[s*3+2],w=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ut(a,1-l),new Ut(c,1-f),new Ut(u,1-x),new Ut(w,1-p)]:[new Ut(o,1-l),new Ut(h,1-f),new Ut(d,1-x),new Ut(m,1-p)]}};ln=class n extends Dn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],x=[],w=[],m=[];for(let p=0;p<h;p++){let v=p*u-a;for(let T=0;T<c;T++){let y=T*f-r;x.push(y,-v,0),w.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let T=v+c*p,y=v+c*(p+1),E=v+1+c*(p+1),S=v+1+c*p;d.push(T,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(w,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},za=class n extends Dn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new N,x=new Ut;for(let w=0;w<=s;w++){for(let m=0;m<=i;m++){let p=r+m/i*a;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}f+=u}for(let w=0;w<s;w++){let m=w*(i+1);for(let p=0;p<i;p++){let v=p+m,T=v,y=v+i+1,E=v+i+2,S=v+1;o.push(T,y,S),o.push(y,E,S)}}this.setIndex(o),this.setAttribute("position",new Oe(l,3)),this.setAttribute("normal",new Oe(c,3)),this.setAttribute("uv",new Oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ka=class n extends Dn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new N,u=new N,d=[],x=[],w=[],m=[];for(let p=0;p<=i;p++){let v=[],T=p/i,y=a+T*o,E=t*Math.cos(y),S=Math.sqrt(t*t-E*E),g=0;p===0&&a===0?g=.5/e:p===i&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let A=b/e,P=s+A*r;f.x=-S*Math.cos(P),f.y=E,f.z=S*Math.sin(P),x.push(f.x,f.y,f.z),u.copy(f).normalize(),w.push(u.x,u.y,u.z),m.push(A+g,1-T),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let T=h[p][v+1],y=h[p][v],E=h[p+1][v],S=h[p+1][v+1];(p!==0||a>0)&&d.push(T,y,S),(p!==i-1||l<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Oe(x,3)),this.setAttribute("normal",new Oe(w,3)),this.setAttribute("uv",new Oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},li=class n extends Dn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new N,d=new N,x=new N;for(let w=0;w<=i;w++){let m=a+w/i*o;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),x.subVectors(d,u).normalize(),h.push(x.x,x.y,x.z),f.push(p/s),f.push(w/i)}}for(let w=1;w<=i;w++)for(let m=1;m<=s;m++){let p=(s+1)*w+m-1,v=(s+1)*(w-1)+m-1,T=(s+1)*(w-1)+m,y=(s+1)*w+m;l.push(p,v,y),l.push(v,T,y)}this.setIndex(l),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ga=class n extends Dn{constructor(t=new Na(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new Ut,h=new N,f=[],u=[],d=[],x=[];w(),this.setIndex(x),this.setAttribute("position",new Oe(f,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(d,2));function w(){for(let T=0;T<e;T++)m(T);m(r===!1?e:0),v(),p()}function m(T){h=t.getPointAt(T/e,h);let y=a.normals[T],E=a.binormals[T];for(let S=0;S<=s;S++){let g=S/s*Math.PI*2,b=Math.sin(g),A=-Math.cos(g);l.x=A*y.x+b*E.x,l.y=A*y.y+b*E.y,l.z=A*y.z+b*E.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function p(){for(let T=1;T<=e;T++)for(let y=1;y<=s;y++){let E=(s+1)*(T-1)+(y-1),S=(s+1)*T+(y-1),g=(s+1)*T+y,b=(s+1)*(T-1)+y;x.push(E,S,b),x.push(S,g,b)}}function v(){for(let T=0;T<=e;T++)for(let y=0;y<=s;y++)c.x=T/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};Ld={clone:Zs,merge:An},y0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zs(t.uniforms),this.uniformsGroups=v0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},gl=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends Zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fr=class extends Zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},xl=class extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},vl=class extends vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,o=2*e-i;break;case Ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:a=t,l=2*i-e;break;case Ih:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),w=x*x,m=w*x,p=-u*m+2*u*w-u*x,v=(1+u)*m+(-1.5-2*u)*w+(-.5+u)*x+1,T=(-1-d)*m+(1.5+d)*w+.5*x,y=d*m-d*w;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+v*a[c+E]+T*a[l+E]+y*a[f+E];return r}},yl=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ml=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Sl=class extends vs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(i-e)/(s-e),w=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*w+a[l+m]*x;return r}let u=o*2,d=t-1;for(let x=0;x!==o;++x){let w=a[c+x],m=a[l+x],p=d*u+x*2,v=f[p],T=f[p+1],y=t*u+x*2,E=h[y],S=h[y+1],g=b0(i,e,v,E,s);r[x]=Dd(g,w,T,S,m)}return r}};qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Yo(t.settings)&&(i.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ga:e=this.InterpolantFactoryMethodDiscrete;break;case al:e=this.InterpolantFactoryMethodLinear;break;case $o:e=this.InterpolantFactoryMethodSmooth;break;case Ch:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return al;case this.InterpolantFactoryMethodSmooth:return $o;case this.InterpolantFactoryMethodBezier:return Ch}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Yo(this.settings)&&(Ff(this.settings.inTangents,t),Ff(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Yo(this.settings)&&(Of(this.settings.inTangents,t),Of(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){le("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&fm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$o,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let x=0;x!==i;++x){let w=e[f+x];if(w!==e[u+x]||w!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=al;ys=class extends qn{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=ga;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;bl=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};bl.prototype.ValueTypeName="color";Tl=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};Tl.prototype.ValueTypeName="number";wl=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Va=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion";Va.prototype.InterpolantFactoryMethodSmooth=void 0;Ms=class extends qn{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=ga;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;El=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="vector";Al=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nd=new Al,Cl=class{constructor(t){this.manager=t!==void 0?t:Nd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";Bs=class extends wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new re(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zs=class extends Bs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ah=new ye,Bf=new N,zf=new N,Ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bf),zf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zo=new N,Jo=new Tn,bi=new N,Wa=class extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zo,Jo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Zo,Jo,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zo,Jo,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new N,kf=new Ut,Gf=new Ut,xn=class extends Wa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ms.x,ms.y).multiplyScalar(-t/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-t/ms.z)}getViewSize(t,e){return this.getViewBounds(t,kf,Gf),e.subVectors(Gf,kf)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Uh=class extends Ha{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0}},Or=class extends Bs{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Uh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ks=class extends Wa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends Ha{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Xa=class extends Bs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},br=-90,Tr=1,Ci=class extends wn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(br,Tr,t,e);s.layers=this.layers,this.add(s);let r=new xn(br,Tr,t,e);r.layers=this.layers,this.add(r);let a=new xn(br,Tr,t,e);a.layers=this.layers,this.add(a);let o=new xn(br,Tr,t,e);o.layers=this.layers,this.add(o);let l=new xn(br,Tr,t,e);l.layers=this.layers,this.add(l);let c=new xn(br,Tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ar)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=w,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Rl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},mu="\\[\\]\\.:\\/",T0=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",w0="[^"+mu.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",gu),A0=/(WCOD+)?/.source.replace("WCOD",w0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),P0=new RegExp("^"+E0+A0+C0+R0+"$"),I0=["material","materials","bones","map"],Oh=class{constructor(t,e,i){let s=i||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},$e=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(t){let e=P0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);I0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Oh;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];jv=new Float32Array(1),Bh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function np(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function N0(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,x)=>d.start-x.start);let u=0;for(let d=1;d<f.length;d++){let x=f[u],w=f[d];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++u,f[u]=w)}f.length=u+1;for(let d=0,x=f.length;d<x;d++){let w=f[d];n.bufferSubData(c,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}function m_(n,t,e,i,s,r){let a=new re(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let y=v.backgroundBlurriness>0;T=t.get(T,y)}return T}function x(v){let T=!1,y=d(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),T=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(v,T){let y=d(T);y&&y.isCubeTexture?(c===void 0&&(c=new we(new En(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Zs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ip),c.material.toneMapped=Pe.getTransfer(y.colorSpace)!==Ve,(h!==y||f!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new we(new ln(2,2),new jn({name:"BackgroundMaterial",uniforms:Zs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(y.colorSpace)!==Ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,T){v.getRGB(xc,pu(n)),e.buffers.color.setClear(xc.r,xc.g,xc.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:x,addToRenderList:w,dispose:p}}function g_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(I,O,X,L,q){let Y=!1,Z=f(I,L,X,O);r!==Z&&(r=Z,c(r.object)),Y=d(I,L,X,q),Y&&x(I,L,X,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(I,O,X,L),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,O,X,L){let q=L.wireframe===!0,Y=i[O.id];Y===void 0&&(Y={},i[O.id]=Y);let Z=I.isInstancedMesh===!0?I.id:0,ft=Y[Z];ft===void 0&&(ft={},Y[Z]=ft);let k=ft[X.id];k===void 0&&(k={},ft[X.id]=k);let z=k[q];return z===void 0&&(z=u(l()),k[q]=z),z}function u(I){let O=[],X=[],L=[];for(let q=0;q<e;q++)O[q]=0,X[q]=0,L[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:L,object:I,attributes:{},index:null}}function d(I,O,X,L){let q=r.attributes,Y=O.attributes,Z=0,ft=X.getAttributes();for(let k in ft)if(ft[k].location>=0){let st=q[k],j=Y[k];if(j===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),st===void 0||st.attribute!==j||j&&st.data!==j.data)return!0;Z++}return r.attributesNum!==Z||r.index!==L}function x(I,O,X,L){let q={},Y=O.attributes,Z=0,ft=X.getAttributes();for(let k in ft)if(ft[k].location>=0){let st=Y[k];st===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(st=I.instanceColor));let j={};j.attribute=st,st&&st.data&&(j.data=st.data),q[k]=j,Z++}r.attributes=q,r.attributesNum=Z,r.index=L}function w(){let I=r.newAttributes;for(let O=0,X=I.length;O<X;O++)I[O]=0}function m(I){p(I,0)}function p(I,O){let X=r.newAttributes,L=r.enabledAttributes,q=r.attributeDivisors;X[I]=1,L[I]===0&&(n.enableVertexAttribArray(I),L[I]=1),q[I]!==O&&(n.vertexAttribDivisor(I,O),q[I]=O)}function v(){let I=r.newAttributes,O=r.enabledAttributes;for(let X=0,L=O.length;X<L;X++)O[X]!==I[X]&&(n.disableVertexAttribArray(X),O[X]=0)}function T(I,O,X,L,q,Y,Z){Z===!0?n.vertexAttribIPointer(I,O,X,q,Y):n.vertexAttribPointer(I,O,X,L,q,Y)}function y(I,O,X,L){w();let q=L.attributes,Y=X.getAttributes(),Z=O.defaultAttributeValues;for(let ft in Y){let k=Y[ft];if(k.location>=0){let z=q[ft];if(z===void 0&&(ft==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),ft==="instanceColor"&&I.instanceColor&&(z=I.instanceColor)),z!==void 0){let st=z.normalized,j=z.itemSize,Ht=t.get(z);if(Ht===void 0)continue;let U=Ht.buffer,nt=Ht.type,vt=Ht.bytesPerElement,Gt=nt===n.INT||nt===n.UNSIGNED_INT||z.gpuType===Nl;if(z.isInterleavedBufferAttribute){let yt=z.data,Mt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,ce=z.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)p(k.location+rt,yt.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt);n.bindBuffer(n.ARRAY_BUFFER,U);for(let rt=0;rt<k.locationSize;rt++)T(k.location+rt,j/k.locationSize,nt,st,Mt*vt,(ce+j/k.locationSize*rt)*vt,Gt)}else{if(z.isInstancedBufferAttribute){for(let yt=0;yt<k.locationSize;yt++)p(k.location+yt,z.meshPerAttribute);I.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let yt=0;yt<k.locationSize;yt++)m(k.location+yt);n.bindBuffer(n.ARRAY_BUFFER,U);for(let yt=0;yt<k.locationSize;yt++)T(k.location+yt,j/k.locationSize,nt,st,j*vt,j/k.locationSize*yt*vt,Gt)}}else if(Z!==void 0){let st=Z[ft];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(k.location,st);break;case 3:n.vertexAttrib3fv(k.location,st);break;case 4:n.vertexAttrib4fv(k.location,st);break;default:n.vertexAttrib1fv(k.location,st)}}}}v()}function E(){A();for(let I in i){let O=i[I];for(let X in O){let L=O[X];for(let q in L){let Y=L[q];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete L[q]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let O=i[I.id];for(let X in O){let L=O[X];for(let q in L){let Y=L[q];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete L[q]}}delete i[I.id]}function g(I){for(let O in i){let X=i[O];for(let L in X){let q=X[L];if(q[I.id]===void 0)continue;let Y=q[I.id];for(let Z in Y)h(Y[Z].object),delete Y[Z];delete q[I.id]}}}function b(I){for(let O in i){let X=i[O],L=I.isInstancedMesh===!0?I.id:0,q=X[L];if(q!==void 0){for(let Y in q){let Z=q[Y];for(let ft in Z)h(Z[ft].object),delete Z[ft];delete q[Y]}delete X[L],Object.keys(X).length===0&&delete i[O]}}}function A(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:w,enableAttribute:m,disableUnusedAttributes:v}}function x_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function __(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==ui&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Fn&&g!==Qn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:y,maxSamples:E,samples:S}}function v_(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ri,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,w=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,T=v*4,y=p.clippingState||null;l.value=y,y=h(x,u,T,d);for(let E=0;E!==T;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,x){let w=f!==null?f.length:0,m=null;if(w!==0){if(m=l.value,x!==!0||m===null){let p=d+w*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=d;T!==w;++T,y+=4)a.copy(f[T]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,m}}function Fd(n,t,e){return new ts(n,{minFilter:Zn,generateMipmaps:t,type:hi,colorSpace:xa,depthBuffer:e})}function no(n,t,e){return new jn({name:n,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:yn,blending:Hs,depthTest:!1,depthWrite:!1})}function w_(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sp}u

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
	`)}function E_(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rp}},`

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
	`)}function A_(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${M_}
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
	`)}function Od(){return no("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bd(){return no("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function C_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Il||d===Ll)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let w=new ts(x.height);return w.fromEquirectangularTexture(n,u),t.set(u,w),u.addEventListener("dispose",c),o(w.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===Il||d===Ll,w=d===Xs||d===kr;if(x||w){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new vc(n)),m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return x&&v&&v.height>0||w&&v&&l(v)?(i===null&&(i=new vc(n)),m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Il?u.mapping=Xs:d===Ll&&(u.mapping=kr),u}function l(u){let d=0,x=6;for(let w=0;w<x;w++)u[w]!==void 0&&d++;return d===x}function c(u){let d=u.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function R_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ua("WebGLRenderer: "+i+" extension not supported."),s}}}function P_(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let w=r.get(x);w&&(t.remove(w),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function h(x){let w=x.attributes;for(let m in w)t.update(w[m],n.ARRAY_BUFFER)}function f(x){let w=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let v=w!==null?w.array.length:m.array.length/3-1,T=m.count>=65535?Ta:ba,y=new T(Math.ceil(v/3)*6,1),E=y.array;if(w!==null){let g=w.array;p=w.version;for(let b=0,A=0;b<v;b+=3){let P=g[b+0],I=g[b+1],O=g[b+2];E[A++]=P,E[A++]=I,E[A++]=I,E[A++]=O,E[A++]=O,E[A++]=P}}else{p=m.version;for(let g=0,b=0;g<v;g+=3){let A=g+0,P=g+1,I=g+2;E[b++]=A,E[b++]=P,E[b++]=P,E[b++]=I,E[b++]=I,E[b++]=A}}y.version=p;let S=r.get(x);S&&t.remove(S),r.set(x,y)}function u(x){let w=r.get(x);if(w){let m=x.index;m!==null&&w.version<m.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let w=s[x].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function I_(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let w=0;for(let m=0;m<d;m++)w+=u[m];e.update(w,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function L_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function D_(n,t,e){let i=new WeakMap,s=new Qe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let A=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",A)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),w===!0&&(T=3);let y=o.attributes.position.count*T,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*E*4*f),g=new ya(S,y,E,f);g.type=Qn,g.needsUpdate=!0;let b=T*4;for(let P=0;P<f;P++){let I=m[P],O=p[P],X=v[P],L=y*E*4*P;for(let q=0;q<I.count;q++){let Y=q*b;d===!0&&(s.fromBufferAttribute(I,q),S[L+Y+0]=s.x,S[L+Y+1]=s.y,S[L+Y+2]=s.z,S[L+Y+3]=0),x===!0&&(s.fromBufferAttribute(O,q),S[L+Y+4]=s.x,S[L+Y+5]=s.y,S[L+Y+6]=s.z,S[L+Y+7]=0),w===!0&&(s.fromBufferAttribute(X,q),S[L+Y+8]=s.x,S[L+Y+9]=s.y,S[L+Y+10]=s.z,S[L+Y+11]=X.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new Ut(y,E)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let w=0;w<c.length;w++)d+=c[w];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function N_(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function F_(n,t,e,i,s,r){let a=new Hn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Dn;h.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let f=new gl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new we(h,f),d=new ks(-1,1,1,-1,0,1),x=null,w=null,m=!1,p,v=null,T=[],y=!1;this.setSize=function(E,S){a.setSize(E,S),o!==null&&o.setSize(E,S),l!==null&&l.setSize(E,S);for(let g=0;g<T.length;g++){let b=T[g];b.setSize&&b.setSize(E,S)}},this.setEffects=function(E){T=E,y=T.length>0&&T[0].isRenderPass===!0;let S=a.width,g=a.height;T.length>0&&o===null&&(o=new Hn(S,g,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(S,g,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(A=>A.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new $i(S,g),r===!0&&(c.format=ji,c.type=qs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let A=0;A<T.length;A++){let P=T[A];P.setSize&&P.setSize(S,g),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(E,S){if(m||E.toneMapping===Ri&&T.length===0)return!1;if(v=S,S!==null){let g=S.width,b=S.height;(a.width!==g||a.height!==b)&&this.setSize(g,b)}return y===!1&&E.setRenderTarget(a),p=E.toneMapping,E.toneMapping=Ri,!0},this.hasRenderPass=function(){return y},this.end=function(E,S){E.toneMapping=p,m=!0;let g=a,b=o;for(let A=0;A<T.length;A++){let P=T[A];P.enabled!==!1&&(P.render(E,b,g,S),P.needsSwap!==!1&&(g=b,b=b===o?l:o))}if(x!==E.outputColorSpace||w!==E.toneMapping){x=E.outputColorSpace,w=E.toneMapping,f.defines={},Pe.getTransfer(x)===Ve&&(f.defines.SRGB_TRANSFER="");let A=U_[w];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=g.texture,E.setRenderTarget(v),E.render(u,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}function Hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zd[s];if(r===void 0&&(r=new Float32Array(s),zd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Mc(n,t){let e=kd[t];e===void 0&&(e=new Int32Array(t),kd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function O_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function k_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function G_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;Hd.set(i),n.uniformMatrix2fv(this.addr,!1,Hd),hn(e,i)}}function V_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;Vd.set(i),n.uniformMatrix3fv(this.addr,!1,Vd),hn(e,i)}}function H_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(cn(e,i))return;Gd.set(i),n.uniformMatrix4fv(this.addr,!1,Gd),hn(e,i)}}function W_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function X_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function Z_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function J_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function $_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function Sc(n){return n.version===0&&(n.compareFunction=ou,n.needsUpdate=!0),n}function j_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Sc(op):r=ap,e.setTexture2D(t||r,s)}function Q_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||hp,s)}function t1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Sc(lp):r=up,e.setTextureCube(t||r,s)}function e1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cp,s)}function n1(n){switch(n){case 5126:return O_;case 35664:return B_;case 35665:return z_;case 35666:return k_;case 35674:return G_;case 35675:return V_;case 35676:return H_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return Y_;case 5125:return Z_;case 36294:return J_;case 36295:return $_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}function i1(n,t){n.uniform1fv(this.addr,t)}function s1(n,t){let e=Hr(t,this.size,2);n.uniform2fv(this.addr,e)}function r1(n,t){let e=Hr(t,this.size,3);n.uniform3fv(this.addr,e)}function a1(n,t){let e=Hr(t,this.size,4);n.uniform4fv(this.addr,e)}function o1(n,t){let e=Hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function l1(n,t){let e=Hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function c1(n,t){let e=Hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function h1(n,t){n.uniform1iv(this.addr,t)}function u1(n,t){n.uniform2iv(this.addr,t)}function f1(n,t){n.uniform3iv(this.addr,t)}function d1(n,t){n.uniform4iv(this.addr,t)}function p1(n,t){n.uniform1uiv(this.addr,t)}function m1(n,t){n.uniform2uiv(this.addr,t)}function g1(n,t){n.uniform3uiv(this.addr,t)}function x1(n,t){n.uniform4uiv(this.addr,t)}function _1(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Sc(op):a=ap;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function v1(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hp,r[a])}function y1(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Sc(lp):a=up;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function M1(n,t,e){let i=this.cache,s=t.length,r=Mc(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cp,r[a])}function S1(n){switch(n){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return a1;case 35674:return o1;case 35675:return l1;case 35676:return c1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return M1}}function Wd(n,t){n.seq.push(t),n.map[t.id]=t}function b1(n,t,e){let i=n.name,s=i.length;for(vu.lastIndex=0;;){let r=vu.exec(i),a=vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wd(e,c===void 0?new Mu(o,n,t):new Su(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new bu(o),Wd(e,f)),e=f}}}function Xd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function E1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function A1(n){Pe._getMatrix(qd,Pe.workingColorSpace,n);let t=`mat3( ${qd.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(n)){case _a:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+E1(n.getShaderSource(t),o)}else return r}function C1(n,t){let e=A1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function P1(n,t){let e=R1[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function I1(){Pe.getLuminanceCoefficients(_c);let n=_c.x.toFixed(4),t=_c.y.toFixed(4),e=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function D1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function N1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function eo(n){return n!==""}function Zd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Tu(n){return n.replace(U1,F1)}function F1(n,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Tu(e)}function $d(n){return n.replace(O1,B1)}function B1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function k1(n){return z1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function V1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":G1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function W1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":H1[n.combine]||"ENVMAP_BLENDING_NONE"}function X1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=k1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=V1(e),f=W1(e),u=L1(e),d=D1(r),x=s.createProgram(),w,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(eo).join(`
`),w.length>0&&(w+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(eo).join(`
`),m.length>0&&(m+=`
`)):(w=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),m=[Kd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ri?P1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,C1("linearToOutputTexel",e.outputColorSpace),I1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),a=Tu(a),a=Zd(a,e),a=Jd(a,e),o=Tu(o),o=Zd(o,e),o=Jd(o,e),a=$d(a),o=$d(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,m=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+w+a,T=p+m+o,y=Xd(s,s.VERTEX_SHADER,v),E=Xd(s,s.FRAGMENT_SHADER,T);s.attachShader(x,y),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(P){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(y)||"",X=s.getShaderInfoLog(E)||"",L=I.trim(),q=O.trim(),Y=X.trim(),Z=!0,ft=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,y,E);else{let k=Yd(s,y,"vertex"),z=Yd(s,E,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+k+`
`+z)}else L!==""?ie("WebGLProgram: Program Info Log:",L):(q===""||Y==="")&&(ft=!1);ft&&(P.diagnostics={runnable:Z,programLog:L,vertexShader:{log:q,prefix:w},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(y),s.deleteShader(E),g=new Vr(s,x),b=N1(s,x)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(x,T1)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=w1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=E,this}function Y1(n){return n===bs||n===Ka||n===ja}function Z1(n,t,e,i,s,r){let a=new Ma,o=new wu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,b,A,P,I,O){let X=P.fog,L=I.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?P.environment:null,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Z=t.get(g.envMap||q,Y),ft=u[g.type],k=i.precision;g.precision!==null&&(k=i.getMaxPrecision(g.precision),k!==g.precision&&ie("WebGLProgram.getParameters:",g.precision,"not supported, using",k,"instead."));let z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,st=z!==void 0?z.length:0,j=0;L.morphAttributes.position!==void 0&&(j=1),L.morphAttributes.normal!==void 0&&(j=2),L.morphAttributes.color!==void 0&&(j=3);let Ht,U,nt,vt;if(ft){let Ft=Ii[ft];Ht=Ft.vertexShader,U=Ft.fragmentShader}else{Ht=g.vertexShader,U=g.fragmentShader;let Ft=o.getVertexShaderStage(g),be=o.getFragmentShaderStage(g);o.update(g,Ft,be),nt=Ft.id,vt=be.id}let Gt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Mt=I.isInstancedMesh===!0,ce=I.isBatchedMesh===!0,rt=!!g.map,Jt=!!g.matcap,ne=!!Z,lt=ne&&Z.isPMREMTexture===!0,Tt=!!g.aoMap,dt=!!g.lightMap,Vt=!!g.bumpMap&&g.wireframe===!1,It=!!g.normalMap,ee=!!g.displacementMap,Xt=!!g.emissiveMap,he=!!g.metalnessMap,ge=!!g.roughnessMap,Se=g.anisotropy>0,F=g.clearcoat>0,De=g.diffuseRoughness>0,ue=g.dispersion>0,Ue=g.retroreflectivity>0,St=g.iridescence>0,We=g.sheen>0,Kt=g.transmission>0,te=Se&&!!g.anisotropyMap,C=F&&!!g.clearcoatMap,M=F&&!!g.clearcoatNormalMap,H=F&&!!g.clearcoatRoughnessMap,pt=De&&!!g.diffuseRoughnessMap,at=St&&!!g.iridescenceMap,xt=St&&!!g.iridescenceThicknessMap,Ct=We&&!!g.sheenColorMap,tt=We&&!!g.sheenRoughnessMap,Q=!!g.specularMap,Rt=!!g.specularColorMap,D=!!g.specularIntensityMap,et=Kt&&!!g.transmissionMap,K=Kt&&!!g.thicknessMap,wt=!!g.gradientMap,mt=!!g.alphaMap,At=g.alphaTest>0,Zt=!!g.alphaHash,se=!!g.extensions,gt=Ri;g.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let jt=lt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,ae={shaderID:ft,shaderType:g.type,shaderName:g.name,vertexShader:Ht,fragmentShader:U,defines:g.defines,customVertexShaderID:nt,customFragmentShaderID:vt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:k,batching:ce,batchingColor:ce&&I._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&I.instanceColor!==null,instancingMorph:Mt&&I.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:rt,matcap:Jt,envMap:ne,envMapMode:ne&&Z.mapping,envMapPMREM:lt,envMapMaxLod:lt?jt.length-1:null,envMapSize:lt?jt[0].width:null,aoMap:Tt,lightMap:dt,bumpMap:Vt,normalMap:It,displacementMap:ee,emissiveMap:Xt,normalMapObjectSpace:It&&g.normalMapType===dd,normalMapTangentSpace:It&&g.normalMapType===Qa,packedNormalMap:It&&g.normalMapType===Qa&&Y1(g.normalMap.format),metalnessMap:he,roughnessMap:ge,anisotropy:Se,anisotropyMap:te,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:De,diffuseRoughnessMap:pt,dispersion:ue,retroreflection:Ue,iridescence:St,iridescenceMap:at,iridescenceThicknessMap:xt,sheen:We,sheenColorMap:Ct,sheenRoughnessMap:tt,specularMap:Q,specularColorMap:Rt,specularIntensityMap:D,transmission:Kt,transmissionMap:et,thicknessMap:K,gradientMap:wt,opaque:g.transparent===!1&&g.blending===zr&&g.alphaToCoverage===!1,alphaMap:mt,alphaTest:At,alphaHash:Zt,combine:g.combine,mapUv:rt&&d(g.map.channel),aoMapUv:Tt&&d(g.aoMap.channel),lightMapUv:dt&&d(g.lightMap.channel),bumpMapUv:Vt&&d(g.bumpMap.channel),normalMapUv:It&&d(g.normalMap.channel),displacementMapUv:ee&&d(g.displacementMap.channel),emissiveMapUv:Xt&&d(g.emissiveMap.channel),metalnessMapUv:he&&d(g.metalnessMap.channel),roughnessMapUv:ge&&d(g.roughnessMap.channel),anisotropyMapUv:te&&d(g.anisotropyMap.channel),clearcoatMapUv:C&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(g.sheenRoughnessMap.channel),specularMapUv:Q&&d(g.specularMap.channel),specularColorMapUv:Rt&&d(g.specularColorMap.channel),specularIntensityMapUv:D&&d(g.specularIntensityMap.channel),transmissionMapUv:et&&d(g.transmissionMap.channel),thicknessMapUv:K&&d(g.thicknessMap.channel),alphaMapUv:mt&&d(g.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(It||Se),vertexNormals:!!L.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!L.attributes.uv&&(rt||mt),fog:!!X,useFog:g.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||L.attributes.normal===void 0&&It===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:j,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:O.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:rt&&g.map.isVideoTexture===!0&&Pe.getTransfer(g.map.colorSpace)===Ve,decodeVideoTextureEmissive:Xt&&g.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(g.emissiveMap.colorSpace)===Ve,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Yn,flipSided:g.side===yn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:se&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&g.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function w(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let A in g.defines)b.push(A),b.push(g.defines[A]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g),b.push(n.outputColorSpace)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbes),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function v(g){let b=u[g.type],A;if(b){let P=Ii[b];A=Ld.clone(P.uniforms)}else A=g.uniforms;return A}function T(g,b){let A=h.get(b);return A!==void 0?++A.usedTimes:(A=new X1(n,b,g,s),c.push(A),h.set(b,A)),A}function y(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){o.remove(g)}function S(){o.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:S}}function J1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function jd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Qd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,x,w,m,p){let v=n[t];return v===void 0?(v={id:u.id,object:u,geometry:d,material:x,materialVariant:a(u),groupOrder:w,renderOrder:u.renderOrder,z:m,group:p},n[t]=v):(v.id=u.id,v.object=u,v.geometry=d,v.material=x,v.materialVariant=a(u),v.groupOrder=w,v.renderOrder=u.renderOrder,v.z=m,v.group=p),t++,v}function l(u,d,x,w,m,p,v){v.reversedDepth===!0&&(m=-m);let T=o(u,d,x,w,m,p);x.transmission>0?i.push(T):x.transparent===!0?s.push(T):e.push(T)}function c(u,d,x,w,m,p){let v=o(u,d,x,w,m,p);x.transmission>0?i.unshift(v):x.transparent===!0?s.unshift(v):e.unshift(v)}function h(u,d){e.length>1&&e.sort(u||$1),i.length>1&&i.sort(d||jd),s.length>1&&s.sort(d||jd)}function f(){for(let u=t,d=n.length;u<d;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function K1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Qd,n.set(i,[a])):s>=r.length?(a=new Qd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function j1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new re};break;case"SpotLight":e={position:new N,direction:new N,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new re,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new re,groundColor:new re};break;case"RectAreaLight":e={color:new re,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function Q1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function ev(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function nv(n){let t=new j1,e=Q1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new ye,a=new ye;function o(c){let h=0,f=0,u=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let d=0,x=0,w=0,m=0,p=0,v=0,T=0,y=0,E=0,S=0,g=0,b=0,A=0,P=0;c.sort(ev);for(let O=0,X=c.length;O<X;O++){let L=c[O],q=L.color,Y=L.intensity,Z=L.distance,ft=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bs?ft=L.shadow.map.texture:ft=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=q.r*Y,f+=q.g*Y,u+=q.b*Y;else if(L.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(L.sh.coefficients[k],Y);P++}else if(L.isSunLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,st=e.get(L);st.shadowIntensity=z.intensity,st.shadowBias=z.bias,st.shadowNormalBias=z.normalBias,st.shadowRadius=z.radius,st.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[x]=st,i.sunShadowMap[x]=ft;let j=z.getViewportCount();for(let Ht=0;Ht<j;Ht++)i.sunShadowMatrix[w+Ht]=z.getMatrix(Ht),i.sunShadowCascade[w+Ht]=z._cascadeData[Ht];w+=j,x++}i.sun[d]=k,d++}else if(L.isDirectionalLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let z=L.shadow,st=e.get(L);st.shadowIntensity=z.intensity,st.shadowBias=z.bias,st.shadowNormalBias=z.normalBias,st.shadowRadius=z.radius,st.shadowMapSize=z.mapSize,i.directionalShadow[m]=st,i.directionalShadowMap[m]=ft,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=k,m++}else if(L.isSpotLight){let k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(q).multiplyScalar(Y),k.distance=Z,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,i.spot[v]=k;let z=L.shadow;if(L.map&&(i.spotLightMap[b]=L.map,b++,z.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[v]=z.matrix,L.castShadow){let st=e.get(L);st.shadowIntensity=z.intensity,st.shadowBias=z.bias,st.shadowNormalBias=z.normalBias,st.shadowRadius=z.radius,st.shadowMapSize=z.mapSize,i.spotShadow[v]=st,i.spotShadowMap[v]=ft,g++}v++}else if(L.isRectAreaLight){let k=t.get(L);k.color.copy(q).multiplyScalar(Y),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),i.rectArea[T]=k,T++}else if(L.isPointLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let z=L.shadow,st=e.get(L);st.shadowIntensity=z.intensity,st.shadowBias=z.bias,st.shadowNormalBias=z.normalBias,st.shadowRadius=z.radius,st.shadowMapSize=z.mapSize,st.shadowCameraNear=z.camera.near,st.shadowCameraFar=z.camera.far,i.pointShadow[p]=st,i.pointShadowMap[p]=ft,i.pointShadowMatrix[p]=L.shadow.matrix,S++}i.point[p]=k,p++}else if(L.isHemisphereLight){let k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(Y),k.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[y]=k,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==T||I.hemiLength!==y||I.numSunShadows!==x||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==g||I.numSpotMaps!==b||I.numLightProbes!==P)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=p,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-A,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,I.sunLength=d,I.directionalLength=m,I.pointLength=p,I.spotLength=v,I.rectAreaLength=T,I.hemiLength=y,I.numSunShadows=x,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=g,I.numSpotMaps=b,I.numLightProbes=P,i.version=tv++)}function l(c,h){let f=0,u=0,d=0,x=0,w=0,m=0,p=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let y=c[v];if(y.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(y.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),x++}else if(y.isRectAreaLight){let E=i.rectArea[w];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),w++}else if(y.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function tp(n){let t=new nv(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function iv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tp(n),t.set(s,[o])):r>=a.length?(o=new tp(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function lv(n,t,e){let i=new _s,s=new Ut,r=new Ut,a=new Qe,o=new xl,l=new _l,c={},h=e.maxTextureSize,f={[Ss]:yn,[yn]:Ss,[Yn]:Yn},u=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:sv,fragmentShader:rv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Dn;x.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new we(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let p=this.type;this.render=function(S,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Wf&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let A=n.getRenderTarget(),P=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Hs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=p!==this.type;X&&g.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(q=>q.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,q=S.length;L<q;L++){let Y=S[L],Z=Y.shadow;if(Z===void 0){ie("WebGLShadowMap:",Y,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ft=Z.getFrameExtents();s.multiply(ft),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,Z.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=k,Z.map===null||X===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Br){if(Y.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Hn(s.x,s.y,{format:bs,type:hi,minFilter:In,magFilter:In,generateMipmaps:!1}),Z.map.texture.name=Y.name+".shadowMap",Z.map.depthTexture=new $i(s.x,s.y,Qn),Z.map.depthTexture.name=Y.name+".shadowMapDepth",Z.map.depthTexture.format=Yi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=_n,Z.map.depthTexture.magFilter=_n}else Y.isPointLight?(Z.map=new ts(s.x),Z.map.depthTexture=new Ca(s.x,ci)):(Z.map=new Hn(s.x,s.y),Z.map.depthTexture=new $i(s.x,s.y,ci)),Z.map.depthTexture.name=Y.name+".shadowMap",Z.map.depthTexture.format=Yi,this.type===Vs?(Z.map.depthTexture.compareFunction=k?au:ru,Z.map.depthTexture.minFilter=In,Z.map.depthTexture.magFilter=In):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=_n,Z.map.depthTexture.magFilter=_n);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let z=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();Y.isPointLight!==!0&&Z.updateMatrices(Y,b);let st=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:b.layers;for(let j=0;j<z;j++){let Ht=Z.getCamera(j);if(Y.isPointLight){let U=Z.camera,nt=Z.matrix,vt=Y.distance||U.far;vt!==U.far&&(U.far=vt,U.updateProjectionMatrix()),to.setFromMatrixPosition(Y.matrixWorld),U.position.copy(to),yu.copy(U.position),yu.add(av[j]),U.up.copy(ov[j]),U.lookAt(yu),U.updateMatrixWorld(),nt.makeTranslation(-to.x,-to.y,-to.z),ep.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(ep,U.coordinateSystem,U.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,j),n.clear();else{j===0&&(n.setRenderTarget(Z.map),n.clear());let U=Z.getViewport(j);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),O.viewport(a)}i=Z.getFrustum(j),y(g,b,Ht,Y,st,this.type)}Z.isPointLightShadow!==!0&&this.type===Br&&v(Z,b),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(A,P,I)};function v(S,g){let b=t.update(w);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Hn(s.x,s.y,{format:bs,type:hi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(g,null,b,u,w,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(g,null,b,d,w,null)}function T(S,g,b,A){let P=null,I=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)P=I;else if(P=b.isPointLight===!0?l:o,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let O=P.uuid,X=g.uuid,L=c[O];L===void 0&&(L={},c[O]=L);let q=L[X];q===void 0&&(q=P.clone(),L[X]=q,g.addEventListener("dispose",E)),P=q}if(P.visible=g.visible,P.wireframe=g.wireframe,A===Br?P.side=g.shadowSide!==null?g.shadowSide:g.side:P.side=g.shadowSide!==null?g.shadowSide:f[g.side],P.alphaMap=g.alphaMap,P.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,P.map=g.map,P.clipShadows=g.clipShadows,P.clippingPlanes=g.clippingPlanes,P.clipIntersection=g.clipIntersection,P.displacementMap=g.displacementMap,P.displacementScale=g.displacementScale,P.displacementBias=g.displacementBias,P.wireframeLinewidth=g.wireframeLinewidth,P.linewidth=g.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=b}return P}function y(S,g,b,A,P,I){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&I===Br)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let L=t.update(S),q=S.material;if(Array.isArray(q)){let Y=L.groups;for(let Z=0,ft=Y.length;Z<ft;Z++){let k=Y[Z],z=q[k.materialIndex];if(z&&z.visible){let st=T(S,z,A,I);S.onBeforeShadow(n,S,g,b,L,st,k),n.renderBufferDirect(b,null,L,st,S,k),S.onAfterShadow(n,S,g,b,L,st,k)}}}else if(q.visible){let Y=T(S,q,A,I);S.onBeforeShadow(n,S,g,b,L,Y,null),n.renderBufferDirect(b,null,L,Y,S,null),S.onAfterShadow(n,S,g,b,L,Y,null)}}let X=S.children;for(let L=0,q=X.length;L<q;L++)y(X[L],g,b,A,P,I)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let A=c[b],P=S.target.uuid;P in A&&(A[P].dispose(),delete A[P])}}}function cv(n,t){function e(){let D=!1,et=new Qe,K=null,wt=new Qe(0,0,0,0);return{setMask:function(mt){K!==mt&&!D&&(n.colorMask(mt,mt,mt,mt),K=mt)},setLocked:function(mt){D=mt},setClear:function(mt,At,Zt,se,gt){gt===!0&&(mt*=se,At*=se,Zt*=se),et.set(mt,At,Zt,se),wt.equals(et)===!1&&(n.clearColor(mt,At,Zt,se),wt.copy(et))},reset:function(){D=!1,K=null,wt.set(-1,0,0,0)}}}function i(){let D=!1,et=!1,K=null,wt=null,mt=null;return{setReversed:function(At){if(et!==At){let Zt=t.get("EXT_clip_control");At?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),et=At;let se=mt;mt=null,this.setClear(se)}},getReversed:function(){return et},setTest:function(At){At?yt(n.DEPTH_TEST):Mt(n.DEPTH_TEST)},setMask:function(At){K!==At&&!D&&(n.depthMask(At),K=At)},setFunc:function(At){if(et&&(At=Td[At]),wt!==At){switch(At){case jo:n.depthFunc(n.NEVER);break;case Qo:n.depthFunc(n.ALWAYS);break;case tl:n.depthFunc(n.LESS);break;case Er:n.depthFunc(n.LEQUAL);break;case el:n.depthFunc(n.EQUAL);break;case nl:n.depthFunc(n.GEQUAL);break;case il:n.depthFunc(n.GREATER);break;case sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=At}},setLocked:function(At){D=At},setClear:function(At){mt!==At&&(mt=At,et&&(At=1-At),n.clearDepth(At))},reset:function(){D=!1,K=null,wt=null,mt=null,et=!1}}}function s(){let D=!1,et=null,K=null,wt=null,mt=null,At=null,Zt=null,se=null,gt=null;return{setTest:function(jt){D||(jt?yt(n.STENCIL_TEST):Mt(n.STENCIL_TEST))},setMask:function(jt){et!==jt&&!D&&(n.stencilMask(jt),et=jt)},setFunc:function(jt,ae,Ft){(K!==jt||wt!==ae||mt!==Ft)&&(n.stencilFunc(jt,ae,Ft),K=jt,wt=ae,mt=Ft)},setOp:function(jt,ae,Ft){(At!==jt||Zt!==ae||se!==Ft)&&(n.stencilOp(jt,ae,Ft),At=jt,Zt=ae,se=Ft)},setLocked:function(jt){D=jt},setClear:function(jt){gt!==jt&&(n.clearStencil(jt),gt=jt)},reset:function(){D=!1,et=null,K=null,wt=null,mt=null,At=null,Zt=null,se=null,gt=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,x=[],w=null,m=!1,p=null,v=null,T=null,y=null,E=null,S=null,g=null,b=new re(0,0,0),A=0,P=!1,I=null,O=null,X=null,L=null,q=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,ft=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(k)[1]),Z=ft>=1):k.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),Z=ft>=2);let z=null,st={},j=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),U=new Qe().fromArray(j),nt=new Qe().fromArray(Ht);function vt(D,et,K,wt){let mt=new Uint8Array(4),At=n.createTexture();n.bindTexture(D,At),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Zt=0;Zt<K;Zt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(et+Zt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return At}let Gt={};Gt[n.TEXTURE_2D]=vt(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(Er),Vt(!1),It(zh),yt(n.CULL_FACE),Tt(Hs);function yt(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Mt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function ce(D,et){return u[D]!==et?(n.bindFramebuffer(D,et),u[D]=et,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=et),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=et),!0):!1}function rt(D,et){let K=x,wt=!1;if(D){K=d.get(et),K===void 0&&(K=[],d.set(et,K));let mt=D.textures;if(K.length!==mt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let At=0,Zt=mt.length;At<Zt;At++)K[At]=n.COLOR_ATTACHMENT0+At;K.length=mt.length,wt=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,wt=!0);wt&&n.drawBuffers(K)}function Jt(D){return w!==D?(n.useProgram(D),w=D,!0):!1}let ne={[Ws]:n.FUNC_ADD,[qf]:n.FUNC_SUBTRACT,[Yf]:n.FUNC_REVERSE_SUBTRACT};ne[Zf]=n.MIN,ne[Jf]=n.MAX;let lt={[$f]:n.ZERO,[Kf]:n.ONE,[jf]:n.SRC_COLOR,[Hh]:n.SRC_ALPHA,[sd]:n.SRC_ALPHA_SATURATE,[nd]:n.DST_COLOR,[td]:n.DST_ALPHA,[Qf]:n.ONE_MINUS_SRC_COLOR,[Wh]:n.ONE_MINUS_SRC_ALPHA,[id]:n.ONE_MINUS_DST_COLOR,[ed]:n.ONE_MINUS_DST_ALPHA,[rd]:n.CONSTANT_COLOR,[ad]:n.ONE_MINUS_CONSTANT_COLOR,[od]:n.CONSTANT_ALPHA,[ld]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(D,et,K,wt,mt,At,Zt,se,gt,jt){if(D===Hs){m===!0&&(Mt(n.BLEND),m=!1);return}if(m===!1&&(yt(n.BLEND),m=!0),D!==Xf){if(D!==p||jt!==P){if((v!==Ws||E!==Ws)&&(n.blendEquation(n.FUNC_ADD),v=Ws,E=Ws),jt)switch(D){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFunc(n.ONE,n.ONE);break;case Gh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:le("WebGLState: Invalid blending: ",D);break}else switch(D){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gh:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vh:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",D);break}T=null,y=null,S=null,g=null,b.set(0,0,0),A=0,p=D,P=jt}return}mt=mt||et,At=At||K,Zt=Zt||wt,(et!==v||mt!==E)&&(n.blendEquationSeparate(ne[et],ne[mt]),v=et,E=mt),(K!==T||wt!==y||At!==S||Zt!==g)&&(n.blendFuncSeparate(lt[K],lt[wt],lt[At],lt[Zt]),T=K,y=wt,S=At,g=Zt),(se.equals(b)===!1||gt!==A)&&(n.blendColor(se.r,se.g,se.b,gt),b.copy(se),A=gt),p=D,P=!1}function dt(D,et){D.side===Yn?Mt(n.CULL_FACE):yt(n.CULL_FACE);let K=D.side===yn;et&&(K=!K),Vt(K),D.blending===zr&&D.transparent===!1?Tt(Hs):Tt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let wt=D.stencilWrite;o.setTest(wt),wt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Xt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):Mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){I!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),I=D)}function It(D){D!==Vf?(yt(n.CULL_FACE),D!==O&&(D===zh?n.cullFace(n.BACK):D===Hf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Mt(n.CULL_FACE),O=D}function ee(D){D!==X&&(Z&&n.lineWidth(D),X=D)}function Xt(D,et,K){D?(yt(n.POLYGON_OFFSET_FILL),(L!==et||q!==K)&&(L=et,q=K,a.getReversed()&&(et=-et,K=-K),n.polygonOffset(et,K))):Mt(n.POLYGON_OFFSET_FILL)}function he(D){D?yt(n.SCISSOR_TEST):Mt(n.SCISSOR_TEST)}function ge(D){D===void 0&&(D=n.TEXTURE0+Y-1),z!==D&&(n.activeTexture(D),z=D)}function Se(D,et,K){K===void 0&&(z===null?K=n.TEXTURE0+Y-1:K=z);let wt=st[K];wt===void 0&&(wt={type:void 0,texture:void 0},st[K]=wt),(wt.type!==D||wt.texture!==et)&&(z!==K&&(n.activeTexture(K),z=K),n.bindTexture(D,et||Gt[D]),wt.type=D,wt.texture=et)}function F(){let D=st[z];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function De(){try{n.compressedTexImage2D(...arguments)}catch(D){le("WebGLState:",D)}}function ue(){try{n.compressedTexImage3D(...arguments)}catch(D){le("WebGLState:",D)}}function Ue(){try{n.texSubImage2D(...arguments)}catch(D){le("WebGLState:",D)}}function St(){try{n.texSubImage3D(...arguments)}catch(D){le("WebGLState:",D)}}function We(){try{n.compressedTexSubImage2D(...arguments)}catch(D){le("WebGLState:",D)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){le("WebGLState:",D)}}function te(){try{n.texStorage2D(...arguments)}catch(D){le("WebGLState:",D)}}function C(){try{n.texStorage3D(...arguments)}catch(D){le("WebGLState:",D)}}function M(){try{n.texImage2D(...arguments)}catch(D){le("WebGLState:",D)}}function H(){try{n.texImage3D(...arguments)}catch(D){le("WebGLState:",D)}}function pt(D){return f[D]!==void 0?f[D]:n.getParameter(D)}function at(D,et){f[D]!==et&&(n.pixelStorei(D,et),f[D]=et)}function xt(D){U.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),U.copy(D))}function Ct(D){nt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),nt.copy(D))}function tt(D,et){let K=c.get(et);K===void 0&&(K=new WeakMap,c.set(et,K));let wt=K.get(D);wt===void 0&&(wt=n.getUniformBlockIndex(et,D.name),n.uniformBlockBinding(et,wt,wt),K.set(D,wt))}function Q(D,et,K){let mt=c.get(et).get(D);l[mt]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,K),l[mt]=K)}function Rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},z=null,st={},u={},l={},d=new WeakMap,x=[],w=null,m=!1,p=null,v=null,T=null,y=null,E=null,S=null,g=null,b=new re(0,0,0),A=0,P=!1,I=null,O=null,X=null,L=null,q=null,U.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Mt,bindFramebuffer:ce,drawBuffers:rt,useProgram:Jt,setBlending:Tt,setMaterial:dt,setFlipSided:Vt,setCullFace:It,setLineWidth:ee,setPolygonOffset:Xt,setScissorTest:he,activeTexture:ge,bindTexture:Se,unbindTexture:F,compressedTexImage2D:De,compressedTexImage3D:ue,texImage2D:M,texImage3D:H,pixelStorei:at,getParameter:pt,updateUBOMapping:tt,uniformBlockBinding:Q,texStorage2D:te,texStorage3D:C,texSubImage2D:Ue,texSubImage3D:St,compressedTexSubImage2D:We,compressedTexSubImage3D:Kt,scissor:xt,viewport:Ct,reset:Rt}}function hv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,f=new Set,u,d=new WeakMap,x=new Set,w=new FinalizationRegistry(C=>x.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return m?new OffscreenCanvas(C,M):va("canvas")}function v(C,M,H){let pt=1,at=te(C);if((at.width>H||at.height>H)&&(pt=H/Math.max(at.width,at.height)),pt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xt=Math.floor(pt*at.width),Ct=Math.floor(pt*at.height);u===void 0&&(u=p(xt,Ct));let tt=M?p(xt,Ct):u;return tt.width=xt,tt.height=Ct,tt.getContext("2d").drawImage(C,0,0,xt,Ct),ie("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+xt+"x"+Ct+")."),tt}else return"data"in C&&ie("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),C;return C}function T(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,M,H,pt,at,xt=!1){if(C!==null){if(n[C]!==void 0)return n[C];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ct;pt&&(Ct=t.get("EXT_texture_norm16"),Ct||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=M;if(M===n.RED&&(H===n.FLOAT&&(tt=n.R32F),H===n.HALF_FLOAT&&(tt=n.R16F),H===n.UNSIGNED_BYTE&&(tt=n.R8),H===n.UNSIGNED_SHORT&&Ct&&(tt=Ct.R16_EXT),H===n.SHORT&&Ct&&(tt=Ct.R16_SNORM_EXT)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.R8UI),H===n.UNSIGNED_SHORT&&(tt=n.R16UI),H===n.UNSIGNED_INT&&(tt=n.R32UI),H===n.BYTE&&(tt=n.R8I),H===n.SHORT&&(tt=n.R16I),H===n.INT&&(tt=n.R32I)),M===n.RG&&(H===n.FLOAT&&(tt=n.RG32F),H===n.HALF_FLOAT&&(tt=n.RG16F),H===n.UNSIGNED_BYTE&&(tt=n.RG8),H===n.UNSIGNED_SHORT&&Ct&&(tt=Ct.RG16_EXT),H===n.SHORT&&Ct&&(tt=Ct.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RG8UI),H===n.UNSIGNED_SHORT&&(tt=n.RG16UI),H===n.UNSIGNED_INT&&(tt=n.RG32UI),H===n.BYTE&&(tt=n.RG8I),H===n.SHORT&&(tt=n.RG16I),H===n.INT&&(tt=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),H===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),H===n.UNSIGNED_INT&&(tt=n.RGB32UI),H===n.BYTE&&(tt=n.RGB8I),H===n.SHORT&&(tt=n.RGB16I),H===n.INT&&(tt=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),H===n.UNSIGNED_INT&&(tt=n.RGBA32UI),H===n.BYTE&&(tt=n.RGBA8I),H===n.SHORT&&(tt=n.RGBA16I),H===n.INT&&(tt=n.RGBA32I)),M===n.RGB&&(H===n.UNSIGNED_SHORT&&Ct&&(tt=Ct.RGB16_EXT),H===n.SHORT&&Ct&&(tt=Ct.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),M===n.RGBA){let Q=xt?_a:Pe.getTransfer(at);H===n.FLOAT&&(tt=n.RGBA32F),H===n.HALF_FLOAT&&(tt=n.RGBA16F),H===n.UNSIGNED_BYTE&&(tt=Q===Ve?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&Ct&&(tt=Ct.RGBA16_EXT),H===n.SHORT&&Ct&&(tt=Ct.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function g(C,M){let H;return C?M===null||M===ci||M===qs?H=n.DEPTH24_STENCIL8:M===Qn?H=n.DEPTH32F_STENCIL8:M===Gr&&(H=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ci||M===qs?H=n.DEPTH_COMPONENT24:M===Qn?H=n.DEPTH_COMPONENT32F:M===Gr&&(H=n.DEPTH_COMPONENT16),H}function b(C,M){return T(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==In?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){let M=new WeakRef(C);i.get(C).__ref=M,x.add(M),w.register(C,M,M)}function P(C){let M=i.get(C).__ref;M!==void 0&&(x.delete(M),w.unregister(M))}function I(C){X(C.target)}function O(C){L(C.target)}function X(C){C.removeEventListener("dispose",I),P(C),Y(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function L(C){C.removeEventListener("dispose",O),P(C),ft(C)}function q(){for(let C of x){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):X(M))}x.clear(),f.clear()}function Y(C){let M=i.get(C);if(M.__webglInit===void 0)return;let H=C.source,pt=d.get(H);if(pt){let at=pt[M.__cacheKey];at.usedTimes--,at.usedTimes===0&&Z(C),Object.keys(pt).length===0&&d.delete(H)}i.remove(C)}function Z(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let H=C.source,pt=d.get(H);delete pt[M.__cacheKey],a.memory.textures--}function ft(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&X(H),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(M.__webglFramebuffer[at]))for(let xt=0;xt<M.__webglFramebuffer[at].length;xt++)n.deleteFramebuffer(M.__webglFramebuffer[at][xt]);else n.deleteFramebuffer(M.__webglFramebuffer[at]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[at])}else{if(Array.isArray(M.__webglFramebuffer))for(let at=0;at<M.__webglFramebuffer.length;at++)n.deleteFramebuffer(M.__webglFramebuffer[at]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let at=0;at<M.__webglColorRenderbuffer.length;at++)M.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[at]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let pt=C.textures;for(let at=0,xt=pt.length;at<xt;at++){let Ct=i.get(pt[at]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),a.memory.textures--),i.remove(pt[at])}i.remove(C)}let k=0;function z(){k=0}function st(){return k}function j(C){k=C}function Ht(){let C=k;return C>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,C}function U(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function nt(C,M){let H=i.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let pt=C.image;if(pt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function vt(C,M){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){dt(H,C,M);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function Gt(C,M){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){dt(H,C,M);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function yt(C,M){let H=i.get(C);if(C.version>0&&H.__version!==C.version){Vt(H,C,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}let Mt={[Pn]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},ce={[_n]:n.NEAREST,[ud]:n.NEAREST_MIPMAP_NEAREST,[qa]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[Dl]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},rt={[md]:n.NEVER,[ou]:n.ALWAYS,[gd]:n.LESS,[ru]:n.LEQUAL,[xd]:n.EQUAL,[au]:n.GEQUAL,[_d]:n.GREATER,[vd]:n.NOTEQUAL};function Jt(C,M){if(M.type===Qn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===In||M.magFilter===Dl||M.magFilter===qa||M.magFilter===Zn||M.minFilter===In||M.minFilter===Dl||M.minFilter===qa||M.minFilter===Zn)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Mt[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Mt[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Mt[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ce[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ce[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,rt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_n||M.minFilter!==qa&&M.minFilter!==Zn||M.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ne(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",I),A(M));let pt=M.source,at=d.get(pt);at===void 0&&(at={},d.set(pt,at));let xt=U(M);if(xt!==C.__cacheKey){at[xt]===void 0&&(at[xt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),at[xt].usedTimes++;let Ct=at[C.__cacheKey];Ct!==void 0&&(at[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&Z(M)),C.__cacheKey=xt,C.__webglTexture=at[xt].texture}return H}function lt(C,M,H){return Math.floor(Math.floor(C/H)/M)}function Tt(C,M,H,pt){let xt=C.updateRanges;if(xt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,H,pt,M.data);else{xt.sort((D,et)=>D.start-et.start);let Ct=0;for(let D=1;D<xt.length;D++){let et=xt[Ct],K=xt[D],wt=et.start+et.count,mt=lt(K.start,M.width,4),At=lt(et.start,M.width,4);K.start<=wt+1&&mt===At&&lt(K.start+K.count-1,M.width,4)===mt?et.count=Math.max(et.count,K.start+K.count-et.start):(++Ct,xt[Ct]=K)}xt.length=Ct+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),Rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let D=0,et=xt.length;D<et;D++){let K=xt[D],wt=Math.floor(K.start/4),mt=Math.ceil(K.count/4),At=wt%M.width,Zt=Math.floor(wt/M.width),se=mt,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(n.TEXTURE_2D,0,At,Zt,se,gt,H,pt,M.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function dt(C,M,H){let pt=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(pt=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(pt=n.TEXTURE_3D);let at=ne(C,M),xt=M.source;e.bindTexture(pt,C.__webglTexture,n.TEXTURE0+H);let Ct=i.get(xt);if(xt.version!==Ct.__version||at===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let gt=Pe.getPrimaries(Pe.workingColorSpace),jt=M.colorSpace===Qi?null:Pe.getPrimaries(M.colorSpace),ae=M.colorSpace===Qi||gt===jt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=v(M.image,!1,s.maxTextureSize);Q=Kt(M,Q);let Rt=r.convert(M.format,M.colorSpace),D=r.convert(M.type),et=S(M.internalFormat,Rt,D,M.normalized,M.colorSpace,M.isVideoTexture);Jt(pt,M);let K,wt=M.mipmaps,mt=M.isVideoTexture!==!0,At=Ct.__version===void 0||at===!0,Zt=xt.dataReady,se=b(M,Q);if(M.isDepthTexture)et=g(M.format===ji,M.type),At&&(mt?e.texStorage2D(n.TEXTURE_2D,1,et,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,Rt,D,null));else if(M.isDataTexture)if(wt.length>0){mt&&At&&e.texStorage2D(n.TEXTURE_2D,se,et,wt[0].width,wt[0].height);for(let gt=0,jt=wt.length;gt<jt;gt++)K=wt[gt],mt?Zt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,K.width,K.height,Rt,D,K.data):e.texImage2D(n.TEXTURE_2D,gt,et,K.width,K.height,0,Rt,D,K.data);M.generateMipmaps=!1}else mt?(At&&e.texStorage2D(n.TEXTURE_2D,se,et,Q.width,Q.height),Zt&&Tt(M,Q,Rt,D)):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,Rt,D,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){mt&&At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,et,wt[0].width,wt[0].height,Q.depth);for(let gt=0,jt=wt.length;gt<jt;gt++)if(K=wt[gt],M.format!==ui)if(Rt!==null)if(mt){if(Zt)if(M.layerUpdates.size>0){let ae=xu(K.width,K.height,M.format,M.type);for(let Ft of M.layerUpdates){let be=K.data.subarray(Ft*ae/K.data.BYTES_PER_ELEMENT,(Ft+1)*ae/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Ft,K.width,K.height,1,Rt,be)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,K.width,K.height,Q.depth,Rt,K.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,et,K.width,K.height,Q.depth,0,K.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Zt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,K.width,K.height,Q.depth,Rt,D,K.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,et,K.width,K.height,Q.depth,0,Rt,D,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{mt&&At&&e.texStorage2D(n.TEXTURE_2D,se,et,wt[0].width,wt[0].height);for(let gt=0,jt=wt.length;gt<jt;gt++)K=wt[gt],M.format!==ui?Rt!==null?mt?Zt&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,K.width,K.height,Rt,K.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,et,K.width,K.height,0,K.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Zt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,K.width,K.height,Rt,D,K.data):e.texImage2D(n.TEXTURE_2D,gt,et,K.width,K.height,0,Rt,D,K.data)}else if(M.isDataArrayTexture)if(mt){if(At&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,et,Q.width,Q.height,Q.depth),Zt)if(M.layerUpdates.size>0){let gt=xu(Q.width,Q.height,M.format,M.type);for(let jt of M.layerUpdates){let ae=Q.data.subarray(jt*gt/Q.data.BYTES_PER_ELEMENT,(jt+1)*gt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,jt,Q.width,Q.height,1,Rt,D,ae)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,Rt,D,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,Rt,D,Q.data);else if(M.isData3DTexture)mt?(At&&e.texStorage3D(n.TEXTURE_3D,se,et,Q.width,Q.height,Q.depth),Zt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,Rt,D,Q.data)):e.texImage3D(n.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,Rt,D,Q.data);else if(M.isFramebufferTexture){if(At)if(mt)e.texStorage2D(n.TEXTURE_2D,se,et,Q.width,Q.height);else{let gt=Q.width,jt=Q.height;for(let ae=0;ae<se;ae++)e.texImage2D(n.TEXTURE_2D,ae,et,gt,jt,0,Rt,D,null),gt>>=1,jt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let gt=n.canvas;if(gt.hasAttribute("layoutsubtree")||gt.setAttribute("layoutsubtree","true"),Q.parentNode!==gt){gt.appendChild(Q),f.add(M),gt.onpaint=jt=>{let ae=jt.changedElements;for(let Ft of f)ae.includes(Ft.image)&&(Ft.needsUpdate=!0)},gt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let ae=n.RGBA,Ft=n.RGBA,be=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ae,Ft,be,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(wt.length>0){if(mt&&At){let gt=te(wt[0]);e.texStorage2D(n.TEXTURE_2D,se,et,gt.width,gt.height)}for(let gt=0,jt=wt.length;gt<jt;gt++)K=wt[gt],mt?Zt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Rt,D,K):e.texImage2D(n.TEXTURE_2D,gt,et,Rt,D,K);M.generateMipmaps=!1}else if(mt){if(At){let gt=te(Q);e.texStorage2D(n.TEXTURE_2D,se,et,gt.width,gt.height)}Zt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Rt,D,Q)}else e.texImage2D(n.TEXTURE_2D,0,et,Rt,D,Q);T(M)&&M.mipmapsAutoUpdate===!0&&y(pt),Ct.__version=xt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Vt(C,M,H){if(M.image.length!==6)return;let pt=ne(C,M),at=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);let xt=i.get(at);if(at.version!==xt.__version||pt===!0){e.activeTexture(n.TEXTURE0+H);let Ct=Pe.getPrimaries(Pe.workingColorSpace),tt=M.colorSpace===Qi?null:Pe.getPrimaries(M.colorSpace),Q=M.colorSpace===Qi||Ct===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let Rt=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,et=[];for(let Ft=0;Ft<6;Ft++)!Rt&&!D?et[Ft]=v(M.image[Ft],!0,s.maxCubemapSize):et[Ft]=D?M.image[Ft].image:M.image[Ft],et[Ft]=Kt(M,et[Ft]);let K=et[0],wt=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),At=S(M.internalFormat,wt,mt,M.normalized,M.colorSpace),Zt=M.isVideoTexture!==!0,se=xt.__version===void 0||pt===!0,gt=at.dataReady,jt=b(M,K);Jt(n.TEXTURE_CUBE_MAP,M);let ae;if(M.isDepthTexture){if(At=g(M.format===ji,M.type),se)if(Zt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,At,K.width,K.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,At,K.width,K.height,0,wt,mt,null)}else if(Rt){Zt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,At,K.width,K.height);for(let Ft=0;Ft<6;Ft++){ae=et[Ft].mipmaps;for(let be=0;be<ae.length;be++){let Ke=ae[be];M.format!==ui?wt!==null?Zt?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,0,0,Ke.width,Ke.height,wt,Ke.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,At,Ke.width,Ke.height,0,Ke.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,0,0,Ke.width,Ke.height,wt,mt,Ke.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,At,Ke.width,Ke.height,0,wt,mt,Ke.data)}}}else{if(ae=M.mipmaps,Zt&&se){ae.length>0&&jt++;let Ft=te(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,jt,At,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(D){Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,et[Ft].width,et[Ft].height,wt,mt,et[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,At,et[Ft].width,et[Ft].height,0,wt,mt,et[Ft].data);for(let be=0;be<ae.length;be++){let zn=ae[be].image[Ft].image;Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,0,0,zn.width,zn.height,wt,mt,zn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,At,zn.width,zn.height,0,wt,mt,zn.data)}}else{Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,wt,mt,et[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,At,wt,mt,et[Ft]);for(let be=0;be<ae.length;be++){let Ke=ae[be];Zt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,0,0,wt,mt,Ke.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,At,wt,mt,Ke.image[Ft])}}}T(M)&&M.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),xt.__version=at.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function It(C,M,H,pt,at,xt){let Ct=r.convert(H.format,H.colorSpace),tt=r.convert(H.type),Q=S(H.internalFormat,Ct,tt,H.normalized,H.colorSpace),Rt=i.get(M),D=i.get(H);if(D.__renderTarget=M,!Rt.__hasExternalTextures){let et=Math.max(1,M.width>>xt),K=Math.max(1,M.height>>xt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,xt,Q,et,K,M.depth,0,Ct,tt,null):e.texImage2D(at,xt,Q,et,K,0,Ct,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),St(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,at,D.__webglTexture,0,Ue(M)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pt,at,D.__webglTexture,xt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(C,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let pt=M.depthTexture,at=pt&&pt.isDepthTexture?pt.type:null,xt=g(M.stencilBuffer,at),Ct=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;St(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue(M),xt,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue(M),xt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,xt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,C)}else{let pt=M.textures;for(let at=0;at<pt.length;at++){let xt=pt[at],Ct=r.convert(xt.format,xt.colorSpace),tt=r.convert(xt.type),Q=S(xt.internalFormat,Ct,tt,xt.normalized,xt.colorSpace);St(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ue(M),Q,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue(M),Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(C,M,H){let pt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(M.depthTexture);at.__renderTarget=M;let xt=pt?M.depthTexture.image[0]:M.depthTexture.image;(!at.__webglTexture||xt.width!==M.width||xt.height!==M.height)&&(xt.width=M.width,xt.height=M.height,M.depthTexture.needsUpdate=!0),pt?yt(M.depthTexture,0):nt(M.depthTexture,0);let Ct=at.__webglTexture,tt=Ue(M),Q=pt?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,Rt=M.depthTexture.format===ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===Yi)St(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,Q,Ct,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,Q,Ct,0);else if(M.depthTexture.format===ji)St(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,Q,Ct,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,Rt,Q,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(C){let M=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let pt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),pt){let at=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,pt.removeEventListener("dispose",at)};pt.addEventListener("dispose",at),M.__depthDisposeCallback=at}M.__boundDepthTexture=pt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let pt=0;pt<6;pt++)Xt(M.__webglFramebuffer[pt],C,pt);else C.texture.mipmaps.length>0?Xt(M.__webglFramebuffer[0],C,0):Xt(M.__webglFramebuffer,C,0);else if(H){M.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[pt]),M.__webglDepthbuffer[pt]===void 0)M.__webglDepthbuffer[pt]=n.createRenderbuffer(),ee(M.__webglDepthbuffer[pt],C,!1);else{let at=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer[pt];n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,xt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ee(M.__webglDepthbuffer,C,!1);else{let at=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,xt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(C,M,H){let pt=i.get(C);M!==void 0&&It(pt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&he(C)}function Se(C){let M=C.texture,H=i.get(C),pt=i.get(M);C.addEventListener("dispose",O),A(C);let at=C.textures,xt=C.isWebGLCubeRenderTarget===!0,Ct=at.length>1;if(Ct||(pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture()),pt.__version=M.version,a.memory.textures++),xt){H.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(M.mipmaps.length>0){H.__webglFramebuffer[tt]=[];for(let Q=0;Q<M.mipmaps.length;Q++)H.__webglFramebuffer[tt][Q]=n.createFramebuffer()}else H.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let tt=0;tt<M.mipmaps.length;tt++)H.__webglFramebuffer[tt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let tt=0,Q=at.length;tt<Q;tt++){let Rt=i.get(at[tt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&St(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let tt=0;tt<at.length;tt++){let Q=at[tt];H.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[tt]);let Rt=r.convert(Q.format,Q.colorSpace),D=r.convert(Q.type),et=S(Q.internalFormat,Rt,D,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),K=Ue(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,et,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,H.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xt){e.bindTexture(n.TEXTURE_CUBE_MAP,pt.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,M);for(let tt=0;tt<6;tt++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)It(H.__webglFramebuffer[tt][Q],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Q);else It(H.__webglFramebuffer[tt],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);T(M)?y(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let tt=0,Q=at.length;tt<Q;tt++){let Rt=at[tt],D=i.get(Rt),et=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,D.__webglTexture),Jt(et,Rt),It(H.__webglFramebuffer,C,Rt,n.COLOR_ATTACHMENT0+tt,et,0),T(Rt)&&y(et)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,pt.__webglTexture),Jt(tt,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)It(H.__webglFramebuffer[Q],C,M,n.COLOR_ATTACHMENT0,tt,Q);else It(H.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,tt,0);T(M)?y(tt):M.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&he(C)}function F(C){let M=C.textures;for(let H=0,pt=M.length;H<pt;H++){let at=M[H];if(T(at)&&at.mipmapsAutoUpdate===!0){let xt=E(C),Ct=i.get(at).__webglTexture;e.bindTexture(xt,Ct),y(xt),e.unbindTexture()}}}let De=[];function ue(C){if(C.samples>0){if(St(C)===!1){let M=C.textures,H=C.width,pt=C.height,at=n.COLOR_BUFFER_BIT,xt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(C),tt=M.length>1;if(tt)for(let Rt=0;Rt<M.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Rt=0;Rt<M.length;Rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let D=i.get(M[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,H,pt,0,0,H,pt,at,n.NEAREST),l===!0&&(De.length=0,De.push(n.COLOR_ATTACHMENT0+Rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&De.push(xt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let Rt=0;Rt<M.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Rt]);let D=i.get(M[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,D,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ue(C){return Math.min(s.maxSamples,C.samples)}function St(C){let M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function We(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Kt(C,M){let H=C.colorSpace,pt=C.format,at=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==xa&&H!==Qi&&(Pe.getTransfer(H)===Ve?(pt!==ui||at!==Fn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",H)),M}function te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ht,this.resetTextureUnits=z,this.getTextureUnits=st,this.setTextureUnits=j,this.setTexture2D=nt,this.setTexture2DArray=vt,this.setTexture3D=Gt,this.setTextureCube=yt,this.rebindTextures=ge,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=It,this.useMultisampledRTT=St,this.dispose=q}function uv(n,t){function e(i,s=Qi){let r,a=Pe.getTransfer(s);if(i===Fn)return n.UNSIGNED_BYTE;if(i===Ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Qh)return n.BYTE;if(i===tu)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===Nl)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===hi)return n.HALF_FLOAT;if(i===iu)return n.ALPHA;if(i===su)return n.RGB;if(i===ui)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===Ol)return n.RED;if(i===Bl)return n.RED_INTEGER;if(i===bs)return n.RG;if(i===zl)return n.RG_INTEGER;if(i===kl)return n.RGBA_INTEGER;if(i===Ya||i===Za||i===Ja||i===$a)if(a===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gl||i===Vl||i===Hl||i===Wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===Ka||i===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xl||i===ql)return a===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Zl)return r.COMPRESSED_R11_EAC;if(i===Jl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ka)return r.COMPRESSED_RG11_EAC;if(i===$l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===ac||i===oc||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Kl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ql)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ac)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===oc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hc)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===uc||i===fc||i===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===uc)return a===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pc||i===mc||i===ja||i===gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function mv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,pu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,T,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),w(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),T=v.envMap,y=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(pv.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fp),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function w(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function gv(n,t,e,i){let s={},r={};function a(v,T){let y=T.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,T){let y=s[v.id];y===void 0&&(x(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m));let E=T.program;i.updateUBOMapping(v,E);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let T=n.createBuffer(),y=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],y=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let S=0,g=y.length;S<g;S++){let b=y[S];if(Array.isArray(b))for(let A=0,P=b.length;A<P;A++)h(b[A],S,A,E);else h(b,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,T,y,E){if(u(v,T,y,E)===!0){let S=v.__offset,g=v.value;if(Array.isArray(g)){let b=0;for(let A=0;A<g.length;A++){let P=g[A],I=w(P,!0);f(P,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,v.__data)}}function f(v,T,y){typeof v=="number"||typeof v=="boolean"?T[y]=v:v.isMatrix3?(T[y]=v.elements[0],T[y+1]=v.elements[1],T[y+2]=v.elements[2],T[y+3]=0,T[y+4]=v.elements[3],T[y+5]=v.elements[4],T[y+6]=v.elements[5],T[y+7]=0,T[y+8]=v.elements[6],T[y+9]=v.elements[7],T[y+10]=v.elements[8],T[y+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-y),y):v.toArray(T,y)}function u(v,T,y,E){let S=v.value,g=T+"_"+y;if(Array.isArray(S)){E[g]===void 0&&(E[g]=[]);let b=E[g],A=!1;for(let P=0;P<S.length;P++)d(S[P],b,P)===!0&&(A=!0);return A}return d(S,E,g)}function d(v,T,y){if(T[y]===void 0)return typeof v=="number"||typeof v=="boolean"?T[y]=v:ArrayBuffer.isView(v)?T[y]=v.slice():T[y]=v.clone(),!0;{let E=T[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return T[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function x(v){let T=v.uniforms,y=0,E=16;for(let g=0,b=T.length;g<b;g++){let A=Array.isArray(T[g])?T[g]:[T[g]];for(let P=0,I=A.length;P<I;P++){let O=A[P],X=Array.isArray(O.value)?O.value:[O.value],L=Array.isArray(T[g])||Array.isArray(O.value),q=y;for(let Z=0,ft=X.length;Z<ft;Z++){let k=X[Z],z=w(k,L),st=y%E,j=st%z.boundary,Ht=st+j;y+=j,Ht!==0&&E-Ht<z.storage&&(y+=E-Ht),Z===0&&(q=y),y+=z.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((y-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let S=y%E;return S>0&&(y+=E-S),v.__size=y,v.__cache={},this}function w(v,T){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let T=v.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}function _v(){return Pi===null&&(Pi=new wa(xv,16,16,bs,hi),Pi.name="DFG_LUT",Pi.minFilter=In,Pi.magFilter=In,Pi.wrapS=Ti,Pi.wrapT=Ti,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var U0,F0,O0,B0,z0,k0,G0,V0,H0,W0,X0,q0,Y0,Z0,J0,$0,K0,j0,Q0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,_g,vg,yg,Mg,Sg,bg,Tg,wg,Eg,Ag,Cg,Rg,Pg,Ig,Lg,Dg,Ng,Ug,Fg,Og,Bg,zg,kg,Gg,Vg,Hg,Wg,Xg,qg,Yg,Zg,Jg,$g,Kg,jg,Qg,tx,ex,nx,ix,sx,rx,ax,ox,lx,cx,hx,ux,fx,dx,px,mx,gx,xx,_x,vx,yx,Mx,Sx,bx,Tx,wx,Ex,Ax,Cx,Rx,Px,Ix,Lx,Dx,Nx,Ux,Fx,Ox,Bx,zx,kx,Gx,Vx,Hx,Wx,Xx,qx,Yx,Zx,Jx,$x,Kx,jx,Qx,t_,e_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,f_,d_,Me,kt,Ii,xc,p_,ip,ts,Ud,y_,M_,sp,rp,S_,b_,T_,vc,U_,ap,op,lp,cp,hp,up,zd,kd,Gd,Vd,Hd,Mu,Su,bu,vu,Vr,T1,w1,qd,R1,_c,U1,O1,z1,G1,H1,q1,wu,Eu,tv,sv,rv,av,ov,ep,to,yu,fv,dv,Au,Cu,pv,fp,xv,Pi,yc,bc=hr(()=>{_u();_u();U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z0=`#ifdef USE_IRIDESCENCE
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
#endif`,J0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Lg=`uniform sampler2D dfgLUT;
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
}`,Dg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ix=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ax=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ex=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform float backgroundBlurriness;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Gx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Hx=`#define DISTANCE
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#include <common>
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,f_=`uniform float rotation;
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
}`,d_=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:U0,alphahash_pars_fragment:F0,alphamap_fragment:O0,alphamap_pars_fragment:B0,alphatest_fragment:z0,alphatest_pars_fragment:k0,aomap_fragment:G0,aomap_pars_fragment:V0,batching_pars_vertex:H0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:Z0,bumpmap_pars_fragment:J0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:j0,clipping_planes_vertex:Q0,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ng,color_vertex:ig,common:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:ag,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:dg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Eg,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:_g,fog_fragment:vg,fog_pars_fragment:yg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Sg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:Tg,lights_pars_begin:wg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Cg,lights_phong_fragment:Rg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Ug,lightprobes_pars_fragment:Fg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:kg,map_fragment:Gg,map_pars_fragment:Vg,map_particle_fragment:Hg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Yg,morphcolor_vertex:Zg,morphnormal_vertex:Jg,morphtarget_pars_vertex:$g,morphtarget_vertex:Kg,normal_fragment_begin:jg,normal_fragment_maps:Qg,normal_pars_fragment:tx,normal_pars_vertex:ex,normal_vertex:nx,normalmap_pars_fragment:ix,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:ax,iridescence_pars_fragment:ox,opaque_fragment:lx,packing:cx,premultiplied_alpha_fragment:hx,project_vertex:ux,dithering_fragment:fx,dithering_pars_fragment:dx,roughnessmap_fragment:px,roughnessmap_pars_fragment:mx,shadowmap_pars_fragment:gx,shadowmap_pars_vertex:xx,shadowmap_vertex:_x,shadowmask_pars_fragment:vx,skinbase_vertex:yx,skinning_pars_vertex:Mx,skinning_vertex:Sx,skinnormal_vertex:bx,specularmap_fragment:Tx,specularmap_pars_fragment:wx,tonemapping_fragment:Ex,tonemapping_pars_fragment:Ax,transmission_fragment:Cx,transmission_pars_fragment:Rx,uv_pars_fragment:Px,uv_pars_vertex:Ix,uv_vertex:Lx,worldpos_vertex:Dx,background_vert:Nx,background_frag:Ux,backgroundCube_vert:Fx,backgroundCube_frag:Ox,cube_vert:Bx,cube_frag:zx,depth_vert:kx,depth_frag:Gx,distance_vert:Vx,distance_frag:Hx,equirect_vert:Wx,equirect_frag:Xx,linedashed_vert:qx,linedashed_frag:Yx,meshbasic_vert:Zx,meshbasic_frag:Jx,meshlambert_vert:$x,meshlambert_frag:Kx,meshmatcap_vert:jx,meshmatcap_frag:Qx,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:f_,sprite_frag:d_},kt={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Ii={basic:{uniforms:An([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:An([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:An([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:An([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:An([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new re(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:An([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:An([kt.points,kt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:An([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:An([kt.common,kt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:An([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:An([kt.sprite,kt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:An([kt.common,kt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:An([kt.lights,kt.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Ii.physical={uniforms:An([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};xc={r:0,b:0,g:0},p_=new ye,ip=new fe;ip.set(-1,0,0,0,1,0,0,0,1);ts=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Aa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Hs});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Zn&&(e.minFilter=In),new Ci(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ud=256,y_=3,M_=20,sp=256,rp=16,S_=3,b_=new N,T_=new re,vc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ci(1,10,null),this._boxMesh=new we(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=b_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(T_));let m=new Ci(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=x,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ud,uu(t))}_fromTexture(t,e){t.mapping===Xs||t.mapping===kr?this._setSize(t.image.length===0?Ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Fd(t,!1,!1),i=Math.log2(t)-y_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Fd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Xs||t.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=w_(),this._integrationMaterial=E_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-S_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=A_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};U_={[Xh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Zh]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Kh]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};ap=new Ln,op=new $i(1,1),lp=new Ca(1),cp=new ya,hp=new cl,up=new Aa,zd=[],kd=[],Gd=new Float32Array(16),Vd=new Float32Array(9),Hd=new Float32Array(4);Mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=n1(e.type)}},Su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S1(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},vu=/(\w+)(\])?(\[|\.)?/g;Vr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);b1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};T1=37297,w1=0;qd=new fe;R1={[Xh]:"Linear",[qh]:"Reinhard",[Yh]:"Cineon",[Zh]:"ACESFilmic",[$h]:"AgX",[Kh]:"Neutral",[Jh]:"Custom"};_c=new N;U1=/^[ \t]*#include +<([\w\d./]+)>/gm;O1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;z1={[Vs]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};G1={[kr]:"ENVMAP_MODE_REFRACTION"};H1={[Pl]:"ENVMAP_BLENDING_MULTIPLY",[cd]:"ENVMAP_BLENDING_MIX",[hd]:"ENVMAP_BLENDING_ADD"};q1=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Eu(t),e.set(t,i)),i}},Eu=class{constructor(t){this.id=q1++,this.code=t,this.usedTimes=0}};tv=0;sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rv=`uniform sampler2D shadow_pass;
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
}`,av=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],ov=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ep=new ye,to=new N,yu=new N;fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ra(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new jn({vertexShader:fv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new ln(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,x=null,w=typeof XRWebGLBinding<"u",m=new Au,p={},v=e.getContextAttributes(),T=null,y=null,E=[],S=[],g=new Ut,b=null,A=null,P=new xn;P.viewport=new Qe;let I=new xn;I.viewport=new Qe;let O=[P,I],X=new Rl,L=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let nt=E[U];return nt===void 0&&(nt=new Ir,E[U]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(U){let nt=E[U];return nt===void 0&&(nt=new Ir,E[U]=nt),nt.getGripSpace()},this.getHand=function(U){let nt=E[U];return nt===void 0&&(nt=new Ir,E[U]=nt),nt.getHandSpace()};function Y(U){let nt=S.indexOf(U.inputSource);if(nt===-1)return;let vt=E[nt];vt!==void 0&&(vt.update(U.inputSource,U.frame,c||a),vt.dispatchEvent({type:U.type,data:U.inputSource}))}function Z(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",ft);for(let U=0;U<E.length;U++){let nt=S[U];nt!==null&&(S[U]=null,E[U].disconnect(nt))}L=null,q=null,m.reset();for(let U in p)delete p[U];if(t.setRenderTarget(T),d=null,u=null,f=null,s=null,y=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),A!==null){let U=A.camera;U.fov=A.fov,U.zoom=A.zoom,U.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){o=U,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",ft),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Gt=null,yt=null;v.depth&&(yt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=v.stencil?ji:Yi,Gt=v.stencil?qs:ci);let Mt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Hn(u.textureWidth,u.textureHeight,{format:ui,type:Fn,depthTexture:new $i(u.textureWidth,u.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Hn(d.framebufferWidth,d.framebufferHeight,{format:ui,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ft(U){for(let nt=0;nt<U.removed.length;nt++){let vt=U.removed[nt],Gt=S.indexOf(vt);Gt>=0&&(S[Gt]=null,E[Gt].disconnect(vt))}for(let nt=0;nt<U.added.length;nt++){let vt=U.added[nt],Gt=S.indexOf(vt);if(Gt===-1){for(let Mt=0;Mt<E.length;Mt++)if(Mt>=S.length){S.push(vt),Gt=Mt;break}else if(S[Mt]===null){S[Mt]=vt,Gt=Mt;break}if(Gt===-1)break}let yt=E[Gt];yt&&yt.connect(vt)}}function k(U,nt){nt===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(nt.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let nt=U.near,vt=U.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),X.near=I.near=P.near=nt,X.far=I.far=P.far=vt,(L!==X.near||q!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),L=X.near,q=X.far),X.layers.mask=U.layers.mask|6,P.layers.mask=X.layers.mask&-5,I.layers.mask=X.layers.mask&-3;let Gt=U.parent,yt=X.cameras;k(X,Gt);for(let Mt=0;Mt<yt.length;Mt++)k(yt[Mt],Gt);X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),A===null&&U.isPerspectiveCamera&&(A={camera:U,fov:U.fov,zoom:U.zoom}),z(U,X,Gt)};function z(U,nt,vt){vt===null?U.matrix.copy(nt.matrixWorld):(U.matrix.copy(vt.matrixWorld),U.matrix.invert(),U.matrix.multiply(nt.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(nt.projectionMatrix),U.projectionMatrixInverse.copy(nt.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Rr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(U){return p[U]};let st=null;function j(U,nt){if(h=nt.getViewerPose(c||a),x=nt,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Gt=!1;vt.length!==X.cameras.length&&(X.cameras.length=0,Gt=!0);for(let rt=0;rt<vt.length;rt++){let Jt=vt[rt],ne=null;if(d!==null)ne=d.getViewport(Jt);else{let Tt=f.getViewSubImage(u,Jt);ne=Tt.viewport,rt===0&&(t.setRenderTargetTextures(y,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(y))}let lt=O[rt];lt===void 0&&(lt=new xn,lt.layers.enable(rt),lt.viewport=new Qe,O[rt]=lt),lt.matrix.fromArray(Jt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Jt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(ne.x,ne.y,ne.width,ne.height),rt===0&&(X.matrix.copy(lt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Gt===!0&&X.cameras.push(lt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){f=i.getBinding();let rt=f.getDepthInformation(vt[0]);rt&&rt.isValid&&rt.texture&&m.init(rt,s.renderState)}if(yt&&yt.includes("camera-access")&&w){t.state.unbindTexture(),f=i.getBinding();for(let rt=0;rt<vt.length;rt++){let Jt=vt[rt].camera;if(Jt){let ne=p[Jt];ne||(ne=new Ra,p[Jt]=ne);let lt=f.getCameraImage(Jt);ne.sourceTexture=lt}}}}for(let vt=0;vt<E.length;vt++){let Gt=S[vt],yt=E[vt];Gt!==null&&yt!==void 0&&yt.update(Gt,nt,c||a)}st&&st(U,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),x=null}let Ht=new np;Ht.setAnimationLoop(j),this.setAnimationLoop=function(U){st=U},this.dispose=function(){}}},pv=new ye,fp=new fe;fp.set(-1,0,0,0,1,0,0,0,1);xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;yc=class{constructor(t={}){let{canvas:e=Md(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Fn}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let w=d,m=new Set([kl,zl,Bl]),p=new Set([Fn,ci,Gr,qs,Ul,Fl]),v=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,S=null,g=[],b=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,I=!1,O=null,X=null,L=null,q=null;this._outputColorSpace=ve;let Y=0,Z=0,ft=null,k=-1,z=null,st=new Qe,j=new Qe,Ht=null,U=new re(0),nt=0,vt=e.width,Gt=e.height,yt=1,Mt=null,ce=null,rt=new Qe(0,0,vt,Gt),Jt=new Qe(0,0,vt,Gt),ne=!1,lt=new _s,Tt=new ul,dt=!1,Vt=!1,It=new ye,ee=new N,Xt=new Qe,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Se(){return ft===null?yt:1}let F=i;function De(_,R){return e.getContext(_,R)}let ue,Ue,St,We,Kt,te,C,M,H,pt,at,xt,Ct,tt,Q,Rt,D,et,K,wt,mt,At,Zt;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),F===null){let R="webgl2";if(F=De(R,_),F===null)throw De(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(_){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),le("WebGLRenderer: "+_.message),_}function se(){ue=new R_(F),ue.init(),mt=new uv(F,ue),Ue=new __(F,ue,t,mt),St=new cv(F,ue),Ue.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),X=F.createFramebuffer(),L=F.createFramebuffer(),q=F.createFramebuffer(),We=new L_(F),Kt=new J1,te=new hv(F,ue,St,Kt,Ue,mt,We),C=new C_(P),M=new N0(F),At=new g_(F,M),H=new P_(F,M,We,At),pt=new N_(F,H,M,At,We),et=new D_(F,Ue,te),Q=new v_(Kt),at=new Z1(P,C,ue,Ue,At,Q),xt=new mv(P,Kt),Ct=new K1,tt=new iv(ue),D=new m_(P,C,St,pt,x,l),Rt=new lv(P,pt,Ue),Zt=new gv(F,We,Ue,St),K=new x_(F,ue,We),wt=new I_(F,ue,We),We.programs=at.programs,P.capabilities=Ue,P.extensions=ue,P.properties=Kt,P.renderLists=Ct,P.shadowMap=Rt,P.state=St,P.info=We}w!==Fn&&(A=new F_(w,e.width,e.height,o,s,r));let gt=new Cu(P,F);this.xr=gt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let _=ue.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=ue.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(_){_!==void 0&&(yt=_,this.setSize(vt,Gt,!1))},this.getSize=function(_){return _.set(vt,Gt)},this.setSize=function(_,R,W=!0){if(gt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=_,Gt=R,e.width=Math.floor(_*yt),e.height=Math.floor(R*yt),W===!0&&(e.style.width=_+"px",e.style.height=R+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,_,R)},this.getDrawingBufferSize=function(_){return _.set(vt*yt,Gt*yt).floor()},this.setDrawingBufferSize=function(_,R,W){vt=_,Gt=R,yt=W,e.width=Math.floor(_*W),e.height=Math.floor(R*W),this.setViewport(0,0,_,R)},this.setEffects=function(_){if(w===Fn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let R=0;R<_.length;R++)if(_[R].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(st)},this.getViewport=function(_){return _.copy(rt)},this.setViewport=function(_,R,W,G){_.isVector4?rt.set(_.x,_.y,_.z,_.w):rt.set(_,R,W,G),St.viewport(st.copy(rt).multiplyScalar(Se()).round())},this.getScissor=function(_){return _.copy(Jt)},this.setScissor=function(_,R,W,G){_.isVector4?Jt.set(_.x,_.y,_.z,_.w):Jt.set(_,R,W,G),St.scissor(j.copy(Jt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(_){St.setScissorTest(ne=_)},this.setOpaqueSort=function(_){Mt=_},this.setTransparentSort=function(_){ce=_},this.getClearColor=function(_){return _.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(_=!0,R=!0,W=!0){let G=0;if(_){let V=!1;if(ft!==null){let _t=ft.texture.format;V=m.has(_t)}if(V){let _t=ft.texture.type,Ot=p.has(_t),bt=D.getClearColor(),Dt=D.getClearAlpha(),B=bt.r,oe=bt.g,Te=bt.b;Ot?(v[0]=B,v[1]=oe,v[2]=Te,v[3]=Dt,F.clearBufferuiv(F.COLOR,0,v)):(T[0]=B,T[1]=oe,T[2]=Te,T[3]=Dt,F.clearBufferiv(F.COLOR,0,T))}else G|=F.COLOR_BUFFER_BIT}R&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),O=_},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),D.dispose(),Ct.dispose(),tt.dispose(),te.dispose(),Kt.dispose(),C.dispose(),pt.dispose(),H.dispose(),At.dispose(),Zt.dispose(),at.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",ar),gt.removeEventListener("sessionend",yo),Bi.stop()};function jt(_){_.preventDefault(),cu("WebGLRenderer: Context Lost."),I=!0}function ae(){cu("WebGLRenderer: Context Restored."),I=!1;let _=We.autoReset,R=Rt.enabled,W=Rt.autoUpdate,G=Rt.needsUpdate,V=Rt.type;se(),We.autoReset=_,Rt.enabled=R,Rt.autoUpdate=W,Rt.needsUpdate=G,Rt.type=V}function Ft(_){le("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function be(_){let R=_.target;R.removeEventListener("dispose",be),Ke(R)}function Ke(_){zn(_),Kt.remove(_)}function zn(_){let R=Kt.get(_).programs;R!==void 0&&(R.forEach(function(W){at.releaseProgram(W)}),_.isShaderMaterial&&at.releaseShaderCache(_))}this.renderBufferDirect=function(_,R,W,G,V,_t){R===null&&(R=he);let Ot=V.isMesh&&V.matrixWorld.determinantAffine()<0,bt=wo(_,R,W,G,V);St.setMaterial(G,Ot);let Dt=W.index,B=1;if(G.wireframe===!0){if(Dt=H.getWireframeAttribute(W),Dt===void 0)return;B=2}let oe=W.drawRange,Te=W.attributes.position,Yt=oe.start*B,Ae=(oe.start+oe.count)*B;_t!==null&&(Yt=Math.max(Yt,_t.start*B),Ae=Math.min(Ae,(_t.start+_t.count)*B)),Dt!==null?(Yt=Math.max(Yt,0),Ae=Math.min(Ae,Dt.count)):Te!=null&&(Yt=Math.max(Yt,0),Ae=Math.min(Ae,Te.count));let pe=Ae-Yt;if(pe<0||pe===1/0)return;At.setup(V,G,bt,W,Dt);let Fe,de=K;if(Dt!==null&&(Fe=M.get(Dt),de=wt,de.setIndex(Fe)),V.isMesh)G.wireframe===!0?(St.setLineWidth(G.wireframeLinewidth*Se()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(V.isLine){let Bt=G.linewidth;Bt===void 0&&(Bt=1),St.setLineWidth(Bt*Se()),V.isLineSegments?de.setMode(F.LINES):V.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else V.isPoints?de.setMode(F.POINTS):V.isSprite&&de.setMode(F.TRIANGLES);if(V.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))de.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Bt=V._multiDrawStarts,Lt=V._multiDrawCounts,an=V._multiDrawCount,Ie=Dt?M.get(Dt).bytesPerElement:1,Si=Kt.get(G).currentProgram.getUniforms();for(let je=0;je<an;je++)Si.setValue(F,"_gl_DrawID",je),de.render(Bt[je]/Ie,Lt[je])}else if(V.isInstancedMesh)de.renderInstances(Yt,pe,V.count);else if(W.isInstancedBufferGeometry){let Bt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Lt=Math.min(W.instanceCount,Bt);de.renderInstances(Yt,pe,Lt)}else de.render(Yt,pe)};function Cs(_,R,W,G){O!==null&&_.isNodeMaterial&&O.setObject(G,_),dt===!0&&Q.setState(_,W,!1),_.transparent===!0&&_.side===Yn&&_.forceSinglePass===!1?(_.side=yn,_.needsUpdate=!0,Rs(_,R,G),_.side=Ss,_.needsUpdate=!0,Rs(_,R,G),_.side=Yn):Rs(_,R,G)}this.compile=function(_,R,W=null){W===null&&(W=_),O!==null&&O.renderStart(_,R,W),S=tt.get(W),S.init(R),b.push(S),W.traverseVisible(function(V){V.isLight&&V.layers.test(R.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),_!==W&&_.traverseVisible(function(V){V.isLight&&V.layers.test(R.layers)&&(S.pushLight(V),V.castShadow&&S.pushShadow(V))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Vt=this.localClippingEnabled,dt=Q.init(this.clippingPlanes,Vt),dt===!0&&Q.setGlobalState(this.clippingPlanes,R),O!==null&&Rt.render(S.state.shadowsArray,W,R);let G=new Set;return _.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let _t=V.material;if(_t)if(Array.isArray(_t))for(let Ot=0;Ot<_t.length;Ot++){let bt=_t[Ot];Cs(bt,W,R,V),G.add(bt)}else Cs(_t,W,R,V),G.add(_t)}),S=b.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(_,R,W=null){let G=this.compile(_,R,W);return new Promise(V=>{function _t(){if(G.forEach(function(Ot){let Dt=Kt.get(Ot).currentProgram;(Dt===void 0||Dt.isReady())&&G.delete(Ot)}),G.size===0){V(_);return}setTimeout(_t,10)}ue.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Oi=null;function rr(_){Oi&&Oi(_)}function ar(){Bi.stop()}function yo(){Bi.start()}let Bi=new np;Bi.setAnimationLoop(rr),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(_){Oi=_,gt.setAnimationLoop(_),_===null?Bi.stop():Bi.start()},gt.addEventListener("sessionstart",ar),gt.addEventListener("sessionend",yo),this.render=function(_,R){if(R!==void 0&&R.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(_,R);let W=gt.enabled===!0&&gt.isPresenting===!0,G=A!==null&&(ft===null||W)&&A.begin(P,ft);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(R),R=gt.getCamera()),_.isScene===!0&&_.onBeforeRender(P,_,R,ft),S=tt.get(_,b.length),S.init(R),S.state.textureUnits=te.getTextureUnits(),b.push(S),It.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?Tt.setFromArrayCamera(R):lt.setFromProjectionMatrix(It,Kn,R.reversedDepth),Vt=this.localClippingEnabled,dt=Q.init(this.clippingPlanes,Vt),E=Ct.get(_,g.length),E.init(),g.push(E),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Ot=P.xr.getDepthSensingMesh();Ot!==null&&Un(Ot,R,-1/0,P.sortObjects)}Un(_,R,0,P.sortObjects),E.finish(),O!==null&&O.updateLights(S.state.lightsArray),P.sortObjects===!0&&E.sort(Mt,ce),ge=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,ge&&D.addToRenderList(E,_),this.info.autoReset===!0&&this.info.reset(),dt===!0&&Q.beginShadows();let V=S.state.shadowsArray;if(Rt.render(V,_,R),dt===!0&&Q.endShadows(),(G&&A.hasRenderPass())===!1){let Ot=E.opaque,bt=E.transmissive;if(S.setupLights(),R.isArrayCamera){let Dt=R.cameras;if(bt.length>0)for(let B=0,oe=Dt.length;B<oe;B++){let Te=Dt[B];zi(Ot,bt,_,Te)}ge&&D.render(_);for(let B=0,oe=Dt.length;B<oe;B++){let Te=Dt[B];Mo(E,_,Te,Te.viewport)}}else bt.length>0&&zi(Ot,bt,_,R),ge&&D.render(_),Mo(E,_,R)}ft!==null&&Z===0&&(te.updateMultisampleRenderTarget(ft),te.updateRenderTargetMipmap(ft)),G&&A.end(P),_.isScene===!0&&_.onAfterRender(P,_,R),At.resetDefaultState(),k=-1,z=null,b.pop(),b.length>0?(S=b[b.length-1],te.setTextureUnits(S.state.textureUnits),dt===!0&&Q.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,O!==null&&O.renderEnd()};function Un(_,R,W,G){if(_.visible===!1)return;if(_.layers.test(R.layers)){if(_.isGroup)W=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(R);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let Ot=R.isArrayCamera?Tt:lt;if(!_.frustumCulled||_.intersectsFrustum(Ot)){G&&Xt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(It);let bt=pt.update(_),Dt=_.material;Dt.visible&&E.push(_,bt,Dt,W,Xt.z,null,R)}}else if(_.isMesh||_.isLine||_.isPoints){let Ot=R.isArrayCamera?Tt:lt;if(!_.frustumCulled||_.intersectsFrustum(Ot)){let bt=pt.update(_),Dt=_.material;if(G&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Xt.copy(_.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Xt.copy(bt.boundingSphere.center)),Xt.applyMatrix4(_.matrixWorld).applyMatrix4(It)),Array.isArray(Dt)){let B=bt.groups;for(let oe=0,Te=B.length;oe<Te;oe++){let Yt=B[oe],Ae=Dt[Yt.materialIndex];Ae&&Ae.visible&&E.push(_,bt,Ae,W,Xt.z,Yt,R)}}else Dt.visible&&E.push(_,bt,Dt,W,Xt.z,null,R)}}}let _t=_.children;for(let Ot=0,bt=_t.length;Ot<bt;Ot++)Un(_t[Ot],R,W,G)}function Mo(_,R,W,G){let{opaque:V,transmissive:_t,transparent:Ot}=_;S.setupLightsView(W),dt===!0&&Q.setGlobalState(P.clippingPlanes,W),G&&St.viewport(st.copy(G)),V.length>0&&or(V,R,W),_t.length>0&&or(_t,R,W),Ot.length>0&&or(Ot,R,W),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function zi(_,R,W,G){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Yt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Hn(1,1,{generateMipmaps:!0,type:Yt?hi:Fn,minFilter:Zn,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let _t=S.state.transmissionRenderTarget[G.id],Ot=G.viewport||st;_t.setSize(Ot.z*P.transmissionResolutionScale,Ot.w*P.transmissionResolutionScale);let bt=P.getRenderTarget(),Dt=P.getActiveCubeFace(),B=P.getActiveMipmapLevel();P.setRenderTarget(_t),P.getClearColor(U),nt=P.getClearAlpha(),nt<1&&P.setClearColor(16777215,.5),P.clear(),ge&&D.render(W);let oe=P.toneMapping;P.toneMapping=Ri;let Te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),dt===!0&&Q.setGlobalState(P.clippingPlanes,G),or(_,W,G),te.updateMultisampleRenderTarget(_t),te.updateRenderTargetMipmap(_t),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ae=0,pe=R.length;Ae<pe;Ae++){let Fe=R[Ae],{object:de,geometry:Bt,material:Lt,group:an}=Fe;if(Lt.side===Yn&&de.layers.test(G.layers)){let Ie=Lt.side;Lt.side=yn,Lt.needsUpdate=!0,J(de,W,G,Bt,Lt,an),Lt.side=Ie,Lt.needsUpdate=!0,Yt=!0}}Yt===!0&&(te.updateMultisampleRenderTarget(_t),te.updateRenderTargetMipmap(_t))}P.setRenderTarget(bt,Dt,B),P.setClearColor(U,nt),Te!==void 0&&(G.viewport=Te),P.toneMapping=oe}function or(_,R,W){let G=R.isScene===!0?R.overrideMaterial:null;for(let V=0,_t=_.length;V<_t;V++){let Ot=_[V],{object:bt,geometry:Dt,group:B}=Ot,oe=Ot.material;oe.allowOverride===!0&&G!==null&&(oe=G),bt.layers.test(W.layers)&&J(bt,R,W,Dt,oe,B)}}function J(_,R,W,G,V,_t){O!==null&&V.isNodeMaterial&&O.setObject(_,V),_.onBeforeRender(P,R,W,G,V,_t),_.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),V.onBeforeRender(P,R,W,G,_,_t),V.transparent===!0&&V.side===Yn&&V.forceSinglePass===!1?(V.side=yn,V.needsUpdate=!0,P.renderBufferDirect(W,R,G,V,_,_t),V.side=Ss,V.needsUpdate=!0,P.renderBufferDirect(W,R,G,V,_,_t),V.side=Yn):P.renderBufferDirect(W,R,G,V,_,_t),_.onAfterRender(P,R,W,G,V,_t)}function Xe(_){let R=0;for(let W of _)W.texture!==null&&R++;return R}function Rs(_,R,W){R.isScene!==!0&&(R=he);let G=Kt.get(_),V=S.state.lights,_t=S.state.shadowsArray,Ot=V.state.version,bt=at.getParameters(_,V.state,_t,R,W,S.state.lightProbeGridArray),Dt=at.getProgramCacheKey(bt),B=G.programs;G.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,G.fog=R.fog;let oe=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;G.envMap=C.get(_.envMap||G.environment,oe),G.envMapRotation=G.environment!==null&&_.envMap===null?R.environmentRotation:_.envMapRotation,B===void 0&&(_.addEventListener("dispose",be),B=new Map,G.programs=B,G.programVariants=new Map);let Te=B.get(Dt);if(Te!==void 0){if(G.currentProgram===Te&&G.lightsStateVersion===Ot)return To(_,bt),Te}else bt.uniforms=at.getUniforms(_),O!==null&&_.isNodeMaterial&&O.build(_,W,bt),_.onBeforeCompile(bt,P),Te=at.acquireProgram(bt,Dt),B.set(Dt,Te),G.uniforms=bt.uniforms;let Yt=G.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Yt.clippingPlanes=Q.uniform),To(_,bt),G.needsLights=sh(_),G.lightsStateVersion=Ot,G.needsLights&&(Yt.ambientLightColor.value=V.state.ambient,Yt.lightProbe.value=V.state.probe,Yt.sunLights.value=V.state.sun,Yt.sunLightShadows.value=V.state.sunShadow,Yt.directionalLights.value=V.state.directional,Yt.directionalLightShadows.value=V.state.directionalShadow,Yt.spotLights.value=V.state.spot,Yt.spotLightShadows.value=V.state.spotShadow,Yt.rectAreaLights.value=V.state.rectArea,Yt.ltc_1.value=V.state.rectAreaLTC1,Yt.ltc_2.value=V.state.rectAreaLTC2,Yt.pointLights.value=V.state.point,Yt.pointLightShadows.value=V.state.pointShadow,Yt.hemisphereLights.value=V.state.hemi,Yt.sunShadowMatrix.value=V.state.sunShadowMatrix,Yt.sunShadowCascade.value=V.state.sunShadowCascade,Yt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Yt.spotLightMatrix.value=V.state.spotLightMatrix,Yt.spotLightMap.value=V.state.spotLightMap,Yt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.numLightProbeGrids=Xe(S.state.lightProbeGridArray),G.currentProgram=Te,G.uniformsList=null,Te}function So(_,R,W,G,V){let _t=Kt.get(_),Ot=_t.currentProgram.id+","+G+","+V,bt=_t.programVariants.get(Ot);return bt===void 0?(bt=Rs(_,R,W),_t.programVariants.set(Ot,bt)):(_t.currentProgram=bt,_t.uniformsList=null,_t.outputColorSpace=G,_t.toneMapping=V),bt}function bo(_){if(_.uniformsList===null){let R=_.currentProgram.getUniforms();_.uniformsList=Vr.seqWithValue(R.seq,_.uniforms)}return _.uniformsList}function To(_,R){let W=Kt.get(_);W.outputColorSpace=R.outputColorSpace,W.batching=R.batching,W.batchingColor=R.batchingColor,W.instancing=R.instancing,W.instancingColor=R.instancingColor,W.instancingMorph=R.instancingMorph,W.skinning=R.skinning,W.morphTargets=R.morphTargets,W.morphNormals=R.morphNormals,W.morphColors=R.morphColors,W.morphTargetsCount=R.morphTargetsCount,W.numClippingPlanes=R.numClippingPlanes,W.numIntersection=R.numClipIntersection,W.vertexAlphas=R.vertexAlphas,W.vertexTangents=R.vertexTangents,W.toneMapping=R.toneMapping}function wo(_,R,W,G,V){R.isScene!==!0&&(R=he),te.resetTextureUnits();let _t=R.fog,Ot=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?R.environment:null,bt=ft===null?P.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Pe.workingColorSpace,Dt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,B=C.get(G.envMap||Ot,Dt),oe=G.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Te=!!W.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Yt=!!W.morphAttributes.position,Ae=!!W.morphAttributes.normal,pe=!!W.morphAttributes.color,Fe=Ri;G.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Fe=P.toneMapping);let de=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Bt=de!==void 0?de.length:0,Lt=Kt.get(G),an=S.state.lights;if(dt===!0&&(Vt===!0||_!==z)){let Qt=_===z&&G.id===k;Q.setState(G,_,Qt)}let Ie=!1,Si=!1;G.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==an.state.version||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isBatchedMesh&&Lt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Lt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Lt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Lt.instancingMorph===!1&&V.morphTexture!==null||Lt.envMap!==B||G.fog===!0&&Lt.fog!==_t||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Q.numPlanes||Lt.numIntersection!==Q.numIntersection)||Lt.vertexAlphas!==oe||Lt.vertexTangents!==Te||Lt.morphTargets!==Yt||Lt.morphNormals!==Ae||Lt.morphColors!==pe||Lt.morphTargetsCount!==Bt||Lt.numLightProbeGrids!==Xe(S.state.lightProbeGridArray)?Ie=!0:(Lt.outputColorSpace!==bt||Lt.toneMapping!==Fe)&&(Si=!0):(Ie=!0,Lt.__version=G.version);let je=Lt.currentProgram;(Ie===!0||Si===!0)&&(je=Si===!0?So(G,R,V,bt,Fe):Rs(G,R,V),O&&G.isNodeMaterial&&O.onUpdateProgram(G,je,Lt));let lr=!1,ht=!1,ot=!1,ct=je.getUniforms(),zt=Lt.uniforms;if(St.useProgram(je.program)&&(lr=!0,ht=!0,ot=!0),G.id!==k&&(k=G.id,ht=!0),lr||z!==_){St.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ct.setValue(F,"projectionMatrix",_.projectionMatrix),ct.setValue(F,"viewMatrix",_.matrixWorldInverse);let it=ct.map.cameraPosition;it!==void 0&&it.setValue(F,ee.setFromMatrixPosition(_.matrixWorld)),Ue.logarithmicDepthBuffer&&ct.setValue(F,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ct.setValue(F,"isOrthographic",_.isOrthographicCamera===!0),z!==_&&(z=_,ht=!0,ot=!0)}if(Lt.needsLights&&(an.state.sunShadowMap.length>0&&ct.setValue(F,"sunShadowMap",an.state.sunShadowMap,te),an.state.directionalShadowMap.length>0&&ct.setValue(F,"directionalShadowMap",an.state.directionalShadowMap,te),an.state.spotShadowMap.length>0&&ct.setValue(F,"spotShadowMap",an.state.spotShadowMap,te),an.state.pointShadowMap.length>0&&ct.setValue(F,"pointShadowMap",an.state.pointShadowMap,te)),V.isSkinnedMesh){ct.setOptional(F,V,"bindMatrix"),ct.setOptional(F,V,"bindMatrixInverse");let Qt=V.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),ct.setValue(F,"boneTexture",Qt.boneTexture,te))}V.isBatchedMesh&&(ct.setOptional(F,V,"batchingTexture"),ct.setValue(F,"batchingTexture",V._matricesTexture,te),ct.setOptional(F,V,"batchingIdTexture"),ct.setValue(F,"batchingIdTexture",V._indirectTexture,te),ct.setOptional(F,V,"batchingColorTexture"),V._colorsTexture!==null&&ct.setValue(F,"batchingColorTexture",V._colorsTexture,te));let $t=W.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&et.update(V,W,je),(ht||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,ct.setValue(F,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&R.environment!==null&&(zt.envMapIntensity.value=R.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=_v()),ht){if(ct.setValue(F,"toneMappingExposure",P.toneMappingExposure),Lt.needsLights&&ih(zt,ot),_t&&G.fog===!0&&xt.refreshFogUniforms(zt,_t),xt.refreshMaterialUniforms(zt,G,yt,Gt,S.state.transmissionRenderTarget[_.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Qt=y,it=0;for(let Nt of S.state.lightProbeGridArray)Nt.texture!==null&&(Qt.textures[it]=Nt.texture,Qt.min[it]=Nt.boundingBox.min,Qt.max[it]=Nt.boundingBox.max,Qt.resolution[it]=Nt.resolution,it++);for(let Nt in Qt)Qt[Nt].length=it;zt.probesSH.value=Qt.textures,zt.probesMin.value=Qt.min,zt.probesMax.value=Qt.max,zt.probesResolution.value=Qt.resolution}Vr.upload(F,bo(Lt),zt,te)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Vr.upload(F,bo(Lt),zt,te),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ct.setValue(F,"center",V.center),ct.setValue(F,"modelViewMatrix",V.modelViewMatrix),ct.setValue(F,"normalMatrix",V.normalMatrix),ct.setValue(F,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Qt=G.uniformsGroups;for(let it=0,Nt=Qt.length;it<Nt;it++){let Pt=Qt[it];Zt.update(Pt,je),Zt.bind(Pt,je)}}return je}function ih(_,R){_.ambientLightColor.needsUpdate=R,_.lightProbe.needsUpdate=R,_.sunLights.needsUpdate=R,_.sunLightShadows.needsUpdate=R,_.directionalLights.needsUpdate=R,_.directionalLightShadows.needsUpdate=R,_.pointLights.needsUpdate=R,_.pointLightShadows.needsUpdate=R,_.spotLights.needsUpdate=R,_.spotLightShadows.needsUpdate=R,_.rectAreaLights.needsUpdate=R,_.hemisphereLights.needsUpdate=R}function sh(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(_,R,W){let G=Kt.get(_);G.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Kt.get(_.texture).__webglTexture=R,Kt.get(_.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:W,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,R){let W=Kt.get(_);W.__webglFramebuffer=R,W.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(_,R=0,W=0){ft=_,Y=R,Z=W;let G=null,V=!1,_t=!1;if(_){let bt=Kt.get(_);if(bt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(F.FRAMEBUFFER,bt.__webglFramebuffer),st.copy(_.viewport),j.copy(_.scissor),Ht=_.scissorTest,St.viewport(st),St.scissor(j),St.setScissorTest(Ht),k=-1;return}else if(bt.__webglFramebuffer===void 0)te.setupRenderTarget(_);else if(bt.__hasExternalTextures)te.rebindTextures(_,Kt.get(_.texture).__webglTexture,Kt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let oe=_.depthTexture;if(bt.__boundDepthTexture!==oe){if(oe!==null&&Kt.has(oe)&&(_.width!==oe.image.width||_.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(_)}}let Dt=_.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(_t=!0);let B=Kt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(B[R])?G=B[R][W]:G=B[R],V=!0):_.samples>0&&te.useMultisampledRTT(_)===!1?G=Kt.get(_).__webglMultisampledFramebuffer:Array.isArray(B)?G=B[W]:G=B,st.copy(_.viewport),j.copy(_.scissor),Ht=_.scissorTest}else st.copy(rt).multiplyScalar(yt).floor(),j.copy(Jt).multiplyScalar(yt).floor(),Ht=ne;if(W!==0&&(G=X),St.bindFramebuffer(F.FRAMEBUFFER,G)&&St.drawBuffers(_,G),St.viewport(st),St.scissor(j),St.setScissorTest(Ht),V){let bt=Kt.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+R,bt.__webglTexture,W)}else if(_t){let bt=R;for(let Dt=0;Dt<_.textures.length;Dt++){let B=Kt.get(_.textures[Dt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Dt,B.__webglTexture,W,bt)}}else if(_!==null&&W!==0){let bt=Kt.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bt.__webglTexture,W)}k=-1};function ut(_){let R=Kt.get(_);return(R.__readFormat!==_.format||R.__readType!==_.type)&&(R.__readFormat=_.format,R.__readType=_.type,R.__formatReadable=Ue.textureFormatReadable(_.format),R.__typeReadable=Ue.textureTypeReadable(_.type)),R}this.readRenderTargetPixels=function(_,R,W,G,V,_t,Ot,bt=0){if(!(_&&_.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Kt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ot!==void 0&&(Dt=Dt[Ot],Array.isArray(Dt)&&(Dt=Dt[0])),Dt){St.bindFramebuffer(F.FRAMEBUFFER,Dt);try{let B=_.textures[bt],oe=B.format,Te=B.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);let Yt=ut(B);if(Yt.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=_.width-G&&W>=0&&W<=_.height-V&&F.readPixels(R,W,G,V,mt.convert(oe),mt.convert(Te),_t)}finally{let B=ft!==null?Kt.get(ft).__webglFramebuffer:null;St.bindFramebuffer(F.FRAMEBUFFER,B)}}},this.readRenderTargetPixelsAsync=async function(_,R,W,G,V,_t,Ot,bt=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Kt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Ot!==void 0&&(Dt=Dt[Ot],Array.isArray(Dt)&&(Dt=Dt[0])),Dt)if(R>=0&&R<=_.width-G&&W>=0&&W<=_.height-V){St.bindFramebuffer(F.FRAMEBUFFER,Dt);let B=_.textures[bt],oe=B.format,Te=B.type;_.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+bt);let Yt=ut(B);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.bufferData(F.PIXEL_PACK_BUFFER,_t.byteLength,F.STREAM_READ),F.readPixels(R,W,G,V,mt.convert(oe),mt.convert(Te),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let pe=ft!==null?Kt.get(ft).__webglFramebuffer:null;St.bindFramebuffer(F.FRAMEBUFFER,pe);let Fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await bd(F,Fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_t),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ae),F.deleteSync(Fe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,R=null,W=0){let G=Math.pow(2,-W),V=Math.floor(_.image.width*G),_t=Math.floor(_.image.height*G),Ot=R!==null?R.x:0,bt=R!==null?R.y:0;te.setTexture2D(_,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,Ot,bt,V,_t),St.unbindTexture()},this.copyTextureToTexture=function(_,R,W=null,G=null,V=0,_t=0){let Ot,bt,Dt,B,oe,Te,Yt,Ae,pe,Fe=_.isCompressedTexture?_.mipmaps[_t]:_.image;if(W!==null)Ot=W.max.x-W.min.x,bt=W.max.y-W.min.y,Dt=W.isBox3?W.max.z-W.min.z:1,B=W.min.x,oe=W.min.y,Te=W.isBox3?W.min.z:0;else{let ct=Math.pow(2,-V);Ot=Math.floor(Fe.width*ct),bt=Math.floor(Fe.height*ct),_.isDataArrayTexture?Dt=Fe.depth:_.isData3DTexture?Dt=Math.floor(Fe.depth*ct):Dt=1,B=0,oe=0,Te=0}G!==null?(Yt=G.x,Ae=G.y,pe=G.z):(Yt=0,Ae=0,pe=0);let de=mt.convert(R.format),Bt=mt.convert(R.type),Lt;R.isData3DTexture?(te.setTexture3D(R,0),Lt=F.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(te.setTexture2DArray(R,0),Lt=F.TEXTURE_2D_ARRAY):(te.setTexture2D(R,0),Lt=F.TEXTURE_2D),St.activeTexture(F.TEXTURE0),St.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,R.flipY),St.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),St.pixelStorei(F.UNPACK_ALIGNMENT,R.unpackAlignment);let an=St.getParameter(F.UNPACK_ROW_LENGTH),Ie=St.getParameter(F.UNPACK_IMAGE_HEIGHT),Si=St.getParameter(F.UNPACK_SKIP_PIXELS),je=St.getParameter(F.UNPACK_SKIP_ROWS),lr=St.getParameter(F.UNPACK_SKIP_IMAGES);St.pixelStorei(F.UNPACK_ROW_LENGTH,Fe.width),St.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fe.height),St.pixelStorei(F.UNPACK_SKIP_PIXELS,B),St.pixelStorei(F.UNPACK_SKIP_ROWS,oe),St.pixelStorei(F.UNPACK_SKIP_IMAGES,Te);let ht=_.isDataArrayTexture||_.isData3DTexture,ot=R.isDataArrayTexture||R.isData3DTexture;if(_.isDepthTexture){let ct=Kt.get(_),zt=Kt.get(R),$t=Kt.get(ct.__renderTarget),Qt=Kt.get(zt.__renderTarget);St.bindFramebuffer(F.READ_FRAMEBUFFER,$t.__webglFramebuffer),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let it=0;it<Dt;it++)ht&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.get(_).__webglTexture,V,Te+it),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Kt.get(R).__webglTexture,_t,pe+it)),F.blitFramebuffer(B,oe,B+Ot,oe+bt,Yt,Ae,Yt+Ot,Ae+bt,F.DEPTH_BUFFER_BIT,F.NEAREST);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(V!==0||_.isRenderTargetTexture||Kt.has(_)){let ct=Kt.get(_),zt=Kt.get(R);St.bindFramebuffer(F.READ_FRAMEBUFFER,L),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let $t=0;$t<Dt;$t++)ht?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ct.__webglTexture,V,Te+$t):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ct.__webglTexture,V),ot?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,zt.__webglTexture,_t,pe+$t):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,zt.__webglTexture,_t),V!==0?F.blitFramebuffer(B,oe,B+Ot,oe+bt,Yt,Ae,Yt+Ot,Ae+bt,F.COLOR_BUFFER_BIT,F.NEAREST):ot?F.copyTexSubImage3D(Lt,_t,Yt,Ae,pe+$t,B,oe,Ot,bt):F.copyTexSubImage2D(Lt,_t,Yt,Ae,B,oe,Ot,bt);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ot?_.isDataTexture||_.isData3DTexture?F.texSubImage3D(Lt,_t,Yt,Ae,pe,Ot,bt,Dt,de,Bt,Fe.data):R.isCompressedArrayTexture?F.compressedTexSubImage3D(Lt,_t,Yt,Ae,pe,Ot,bt,Dt,de,Fe.data):F.texSubImage3D(Lt,_t,Yt,Ae,pe,Ot,bt,Dt,de,Bt,Fe):_.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_t,Yt,Ae,Ot,bt,de,Bt,Fe.data):_.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_t,Yt,Ae,Fe.width,Fe.height,de,Fe.data):F.texSubImage2D(F.TEXTURE_2D,_t,Yt,Ae,Ot,bt,de,Bt,Fe);St.pixelStorei(F.UNPACK_ROW_LENGTH,an),St.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ie),St.pixelStorei(F.UNPACK_SKIP_PIXELS,Si),St.pixelStorei(F.UNPACK_SKIP_ROWS,je),St.pixelStorei(F.UNPACK_SKIP_IMAGES,lr),_t===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&F.generateMipmap(Lt),St.unbindTexture()},this.initRenderTarget=function(_){Kt.get(_).__webglFramebuffer===void 0&&te.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?te.setTextureCube(_,0):_.isData3DTexture?te.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?te.setTexture2DArray(_,0):te.setTexture2D(_,0),St.unbindTexture()},this.resetState=function(){Y=0,Z=0,ft=null,St.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}}});function io(n){let t=document.createElement("canvas");return t.width=t.height=n,t.getContext("2d")}function mp(n){let t=new Be(n.canvas);return t.wrapS=t.wrapT=Pn,t.anisotropy=4,t}function gp(n,t){n.background=new re(9750765),n.fog=new Sa(14740210,.0025),n.add(new zs(14872575,15784382,1.47));let e=new Gs(16772561,2.45);e.position.set(68,107,61),n.add(e),t.shadowMap.enabled=!0,t.shadowMap.type=Vs,e.castShadow=!0;let i=e.shadow;Object.assign(i.camera,{left:-118,right:118,top:106,bottom:-106,near:2,far:285}),i.camera.updateProjectionMatrix();let s=innerWidth<720?2048:Math.min(4096,t.capabilities.maxTextureSize);i.mapSize.set(s,s),i.bias=-13e-5,i.normalBias=.042,i.radius=1.7;let r=new we(new ka(420,32,16),new jn({side:yn,depthWrite:!1,uniforms:{lightDir:{value:e.position.clone().normalize()}},vertexShader:`varying vec3 vDir;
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
 }`}));r.renderOrder=50,n.add(r)}function pp(n,t,e,i,s){let r=io(n),a=n/t,o=n/e;r.fillStyle="#909090",r.fillRect(0,0,n,n);for(let f=0;f<t;f++)for(let u=0;u<e;u++){let d=Math.floor(209+Li()*42),x=f*a,w=u*o;r.fillStyle="rgb("+d+","+d+","+(d-3)+")",r.fillRect(x+1,w+1,a-1,o-1),r.fillStyle="#ffffff38",r.fillRect(x+1,w+1,a-1,1),r.fillStyle="#00000021",r.fillRect(x+1,w+o-1,a-1,1)}let l=r.getImageData(0,0,n,n);for(let f=0;f<l.data.length;f+=4){let u=(Li()-.5)*23;for(let d=0;d<3;d++)l.data[f+d]+=u}r.putImageData(l,0,0);let c=mp(r),h=new tn({map:c,bumpMap:c,bumpScale:.009,roughness:s});return h.customProgramCacheKey=()=>"cladding"+i,h.onBeforeCompile=f=>{f.vertexShader=f.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vec2 plane=abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy);
   vMapUv=plane/${i.toFixed(3)};
   vBumpMapUv=vMapUv;`)},h}function vv(){let n=181,t=()=>(n=n*16807%2147483647)/2147483647,e=io(512);e.fillStyle="#bcbdb9",e.fillRect(0,0,512,512);for(let r=0;r<34e3;r++){let a=Math.floor(t()*512),o=Math.floor(t()*512),l=t()>.9?2:1;e.fillStyle=r%4===0?"rgba(45,48,46,.33)":r%3===0?"rgba(245,245,237,.5)":"rgba(85,87,83,.16)",e.fillRect(a,o,l,l)}let i=mp(e);i.colorSpace=ve;let s=new tn({map:i,bumpMap:i,bumpScale:.006,roughness:.94});return s.customProgramCacheKey=()=>"plaza-aggregate-world-uv",s.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
   vec2 plane=abs(normal.y)>.5?p.xz:(abs(normal.x)>.5?p.zy:p.xy);
   vMapUv=plane/3.2;vBumpMapUv=vMapUv;`)},s}function yv(){let n=io(256);for(let e=0;e<28;e++){let i=e*2.4,s=60+Li()*54,r=128+Math.cos(i)*s,a=128+Math.sin(i)*s;n.strokeStyle="#635834",n.lineWidth=1.8,n.beginPath(),n.moveTo(128,128),n.lineTo(r,a),n.stroke();for(let o=0;o<24;o++){let l=.14+Li()*.9,c=128+(r-128)*l+(Li()-.5)*27,h=128+(a-128)*l+(Li()-.5)*27,f=i+(o%2?1:-1)*(.2+Li()*.96);n.fillStyle=["#779558","#d8e995","#b4d588","#98b669","#f1f7b3"][Math.floor(Li()*5)],n.beginPath(),n.ellipse(c,h,6+Li()*7,2+Li()*3,f,0,Math.PI*2),n.fill()}}let t=new Be(n.canvas);return t.colorSpace=ve,t}function Mv(){let n=io(256),t=67,e=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<22;s++){let r=s*2.4,a=49+e()*58,o=128+Math.cos(r)*a,l=128+Math.sin(r)*a;n.strokeStyle="#493d32",n.lineWidth=2,n.beginPath(),n.moveTo(128,128),n.lineTo(o,l),n.stroke();for(let c=0;c<16;c++){let h=.17+e()*.82,f=128+(o-128)*h+(e()-.5)*29,u=128+(l-128)*h+(e()-.5)*29;if(n.fillStyle=["#4b733c","#71954b","#96ad62"][Math.floor(e()*3)],n.beginPath(),n.ellipse(f,u,6+e()*5,2+e()*2,r,0,Math.PI*2),n.fill(),c%4===0){let d=["#d56094","#ee8fb6","#b74d85"][Math.floor(e()*3)];n.fillStyle=d;for(let x=0;x<4;x++){let w=x*Math.PI/2;n.beginPath(),n.ellipse(f+Math.cos(w)*4,u+Math.sin(w)*4,4.4,2.5,w,0,Math.PI*2),n.fill()}}}}let i=new Be(n.canvas);return i.colorSpace=ve,i}function xp(){let n=new En,t=new En,e=new En,i=new En,s=new ln,r=new ln,a=new Set([4548212,6517888,4478051,5792354,4806996,6452611,3425866,5069664,6583162,5592145,4675925,8622995,9997689,4605001]),o=new Set([15194555,14209730,11774617,14207923,12104874,14800827,13880501,14342089,12433063,14801094,12236463,13091770,11905944,10920859,9673892,11184547,14013385,13546913,13158847]),l=new Set([13945785,12156521,12037024,11709346,9538693,9604741,9407105,12369334,12632248,12960956]);function c(p,v,T,y,E){return a.has(p)&&T>.45?i:p===8619393||p===11776683?e:l.has(p)?t:o.has(p)&&T>.25&&Math.max(v,y)>.28?n:E}let h=new Fr({map:yv(),alphaTest:.43,side:Yn}),f=new tn({roughness:.18,metalness:.23}),u=new ts(128,{generateMipmaps:!0,minFilter:Zn}),d=new Ci(.35,540,u);f.onBeforeCompile=p=>{p.uniforms.court={value:u.texture},p.vertexShader=`varying vec3 pointWS;
`+p.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
pointWS=(instanceMatrix*vec4(position,1.)).xyz;`),p.fragmentShader=`varying vec3 pointWS;uniform samplerCube court;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 eye=normalize(cameraPosition-pointWS);
  vec3 n=transformDirectionByInverseViewMatrix(normal,viewMatrix);
  vec3 ray=reflect(-eye,n);
  vec3 env=textureLod(court,ray,1.1).rgb;
  float f=pow(1.-clamp(dot(eye,n),0.,1.),3.);
  outgoingLight=outgoingLight*.61+env*vec3(.61,.79,.92)*(.39+.53*f);
  #include <opaque_fragment>`)};let x=new Map([[n,pp(512,8,16,1.6,.57)],[t,pp(512,8,8,3.2,.9)],[e,vv()],[i,f],[s,h]]);x.set(r,new Fr({map:Mv(),alphaTest:.43,side:Yn}));function w(p,v,T){T.visible=!1,d.position.set(1,5,4),p.shadowMap.autoUpdate=!1,p.shadowMap.needsUpdate=!0,d.update(p,v),T.visible=!0}function m(p){let v=io(1024);v.fillStyle="white",v.fillRect(0,0,1024,1024),v.translate(512,512),v.scale(5,-5);for(let[S,g,b,A]of p)for(let P=1;P<9;P++){let I=P*.135;v.fillStyle="rgba(0,0,0,"+(.095-P*.009)+")",v.fillRect(S-b+.35-I,g-A+.35-I,2*(b-.35+I),2*(A-.35+I))}let T=new Be(v.canvas),y=x.get(t),E=y.onBeforeCompile;y.onBeforeCompile=S=>{E(S),S.uniforms.contact={value:T},S.vertexShader=`varying vec2 aoPos;
`+S.vertexShader.replace("vBumpMapUv=vMapUv;","vBumpMapUv=vMapUv;aoPos=p.xz/204.8+.5;"),S.fragmentShader=`uniform sampler2D contact; varying vec2 aoPos;
`+S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=texture2D(contact,aoPos).r;`)}}return{kind:c,mats:x,sprig:s,flower:r,pane:i,capture:w,bakeContacts:m}}var dp,Li,_p=hr(()=>{bc();dp=117,Li=()=>(dp=dp*16807%2147483647)/2147483647});var yp,vp=hr(()=>{yp={metersPerPixel:.368,originPixel:[430,218],imageSize:[850,700]}});var Tc,Mp=hr(()=>{Tc=[{name:"\u6559\u8CC7\u4E2D\u5FC3",boundsPx:[387,62,549,90],floors:4,historicalUses:{"1":"\u5927\u6703\u8B70\u5BA4\uFF0F\u85DD\u6587\u7A7A\u9593","2":"K \u66F8\u6559\u5BA4\uFF0F\u591A\u5143\u5B78\u7FD2\u6559\u5BA4\uFF0F\u6821\u53F2\u5BA4","3":"K \u66F8\u6559\u5BA4","4":"\u8A9E\u8A00\u5B78\u7FD2\u4E2D\u5FC3\uFF0F\u8A9E\u8A00\u6559\u5BA4"}},{name:"\u5FE0\u5B5D\u6A13\xB7\u897F\u68DF",boundsPx:[235,304,402,355],floors:5,basements:2,historicalBasements:[2],historicalUses:{"-1":"\u6A5F\u8ECA\u505C\u653E","-2":"\u6C7D\u8ECA\u505C\u653E","2":"\u7E3D\u52D9\u8655\uFF0F\u4EBA\u4E8B\u5BA4\uFF0F\u6703\u8A08\u5BA4","3":"\u96FB\u8166\u6559\u5BA4\uFF0F\u5B78\u79D1\u8FA6\u516C\u5BA4","5":"\u7E2B\u7D09\u6559\u5BA4"},uses115:{"1":"\u91AB\u8B77\u5BA4\u8207\u50B3\u9054\u5BA4","4":"\u9AD8\u4E00\u3001\u9AD8\u4E8C\u53CA\u9AD8\u4E09 11 \u73ED\u6559\u5BA4"}},{name:"\u5FE0\u5B5D\u6A13\xB7\u6771\u68DF",boundsPx:[463,305,544,355],floors:5,basements:2,historicalBasements:[1,2],historicalUses:{"-1":"\u6A5F\u8ECA\u505C\u653E","-2":"\u6C7D\u8ECA\u505C\u653E","1":"\u5B78\u52D9\u8655\uFF0F\u623F\u52D9\u7BA1\u7406\u6559\u5BA4","2":"\u6821\u9577\u5BA4\uFF0F\u6559\u52D9\u8655\uFF0F\u5BE6\u7FD2\u8F14\u5C0E\u8655","3":"\u5B78\u79D1\u8FA6\u516C\u5BA4","4":"\u9910\u98F2\u670D\u52D9\uFF0F\u793A\u7BC4\u6559\u5BA4","5":"\u8A9E\u8A00\u6559\u5BA4\uFF0F\u7A7A\u4E2D\u9732\u53F0"}},{name:"\u96C1\u7FD4\u6A13",boundsPx:[234,151,296,303],floors:5,historicalFloors:[6]},{name:"\u56DB\u7DAD\u6A13",boundsPx:[242,65,365,150],floors:3,basements:1,facilityUses:{"-1":"\u821E\u8E48\uFF0F\u684C\u7403","2":"\u79AE\u5802\uFF0F\u7C43\u7403"},schematicUses:{"3":"\u4E0A\u5C64\u770B\u81FA"}},{name:"\u4FE1\u7FA9\u6A13",boundsPx:[365,94,560,140],floors:4,basements:1,historicalUses:{"-1":"\u5730\u4E0B\u505C\u8ECA"},uses115:{"1":"\u9AD8\u4E00 1 \u81F3 6 \u73ED\u6559\u5BA4","2":"\u9AD8\u4E00 7 \u81F3 10 \u73ED\u6559\u5BA4"}},{name:"\u6559\u8CC7\u9928",boundsPx:[560,80,622,150],floors:4,historicalUses:{"1":"\u5716\u66F8\u9928\u5340","2":"\u95B1\u89BD\u5BA4"}},{name:"\u4EC1\u611B\u6A13",boundsPx:[562,151,601,294],floors:4,uses115:{"1":"\u670D\u4E00\u53CA\u9910\u4E00\u5404 1 \u81F3 3 \u73ED\u6559\u5BA4"}},{name:"\u5370\u67D3\u5927\u6A13",boundsPx:[601,154,645,199],floors:4,historicalUses:{"2":"\u57FA\u790E\u7269\u7406\u5BE6\u9A57\u5BA4","3":"\u7248\u756B\u8A2D\u8A08\u6559\u5BA4","4":"\u5BB6\u653F\u6559\u5BA4"}},{name:"\u79D1\u5BE6\u6A13",boundsPx:[547,301,644,351],floors:4,basements:1,historicalUses:{"1":"\u4E2D\u9910\u6559\u5BA4","2":"\u8996\u807D\u6559\u5BA4\uFF0F\u897F\u9910\u70D8\u7119\u6559\u5BA4","3":"\u5316\u5B78\uFF0F\u7269\u7406\u5BE6\u9A57\u5BA4","4":"\u751F\u7269\uFF0F\u5730\u79D1\u5BE6\u9A57\u5BA4"}}]});function Sp(n,t){let e=new Us;e.background=new re(13164517),e.add(new zs(15398655,9275509,2.15));let i=new Gs(16773335,2);i.position.set(-15,25,10),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-65,right:65,top:65,bottom:-65,near:.5,far:130}),i.shadow.camera.updateProjectionMatrix(),i.shadow.mapSize.set(innerWidth<720?512:1024,innerWidth<720?512:1024),i.shadow.bias=-2e-4,i.shadow.normalBias=.035,e.add(i);let s=new xn(69,1,.06,300),r=[...n,{name:"\u5FE0\u5B5D\u6A13\xB7\u4E2D\u592E\u5854\u6A13",boundsPx:[0,0,17,22],floors:7,kind:"tower",historical:!0},{name:"\u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",boundsPx:[0,0,43,23],floors:3}],a,o,l,c,h,f=[],u=[],d,x,w=[],m,p,v=0,T=0,y=-Math.PI/2,E=0,S=ut=>new tn({color:ut,roughness:.86}),g=S(15196884),b=S(10726048),A=S(12959408),P=S(7113091),I=S(5663593),O=S(11108696),X=S(9091525),L=S(10726050),q=S(3362376),Y=document.createElement("canvas");Y.width=Y.height=128;let Z=Y.getContext("2d"),ft=Z.createRadialGradient(64,64,5,64,64,63);ft.addColorStop(0,"rgba(30,38,33,.32)"),ft.addColorStop(.55,"rgba(30,38,33,.17)"),ft.addColorStop(1,"rgba(30,38,33,0)"),Z.fillStyle=ft,Z.fillRect(0,0,128,128);let k=new Be(Y);k.colorSpace=ve;let z=new Nn({map:k,transparent:!0,depthWrite:!1}),st=S(12884585),j=S(11449776),Ht=S(6832963),U=S(11184543),nt=S(12171439),vt=S(9324870),Gt=S(10922661),yt=S(14269797),Mt=S(3423293),ce=S(10793390),rt=S(4415352),Jt=S(3159864),ne=S(7309451),lt=S(15262660),Tt=[11911356,7441811,10319729,9016458].map(S),dt=new tn({color:12832714,metalness:.12,roughness:.42}),Vt=S(4345424),It=[6060160,10187879,7176298,12756859,8088688,12959153].map(S),ee=new tn({color:15198432,emissive:15197401,emissiveIntensity:.16,roughness:.92}),Xt=S(13093056),he=new tn({color:16774365,emissive:16114882,emissiveIntensity:.55,roughness:.65}),ge=document.createElement("canvas");ge.width=ge.height=512;let Se=ge.getContext("2d");Se.fillStyle="#dedbd1",Se.fillRect(0,0,512,512);for(let ut=0;ut<8;ut++)for(let _=0;_<8;_++){let R=218+(ut*7+_*11)%10;Se.fillStyle=`rgb(${R},${R-2},${R-7})`,Se.fillRect(_*64+1,ut*64+1,62,62)}let F=73;function De(){return F=F*16807%2147483647,F/2147483647}for(let ut=0;ut<24e3;ut++){let _=Math.floor(De()*512),R=Math.floor(De()*512);Se.fillStyle=ut%2?"rgba(74,72,65,.08)":"rgba(255,255,250,.12)",Se.fillRect(_,R,1,1)}let ue=new Be(ge);ue.colorSpace=ve,ue.wrapS=ue.wrapT=Pn,ue.anisotropy=4,A.map=ue,A.color.set(16777215),U.map=ue;for(let ut of[A,U])ut.bumpMap=ue,ut.bumpScale=.006,ut.customProgramCacheKey=()=>"interior-floor-world-uv",ut.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
   #ifdef USE_MAP
    vMapUv=(modelMatrix*vec4(position,1.0)).xz/3.2;
    vBumpMapUv=vMapUv;
   #endif`)};let Ue=document.createElement("canvas");Ue.width=256,Ue.height=256;let St=Ue.getContext("2d");St.fillStyle="#d5bb98",St.fillRect(0,0,256,256);for(let ut=0;ut<350;ut++){let _=De()*256,R=De()*256;St.strokeStyle=ut%3?"rgba(95,64,37,.055)":"rgba(255,245,221,.13)",St.lineWidth=.5+De(),St.beginPath(),St.moveTo(R,_),St.bezierCurveTo(R+24,_-1+De()*2,R+55,_-1+De()*2,R+100,_),St.stroke()}let We=new Be(Ue);We.colorSpace=ve,We.anisotropy=4,O.map=We,O.bumpMap=We,O.bumpScale=.003;let Kt=document.createElement("canvas");Kt.width=512,Kt.height=256;let te=Kt.getContext("2d");te.fillStyle="#344f49",te.fillRect(0,0,512,256);for(let ut=0;ut<70;ut++){let _=De()*512,R=De()*256;te.strokeStyle="rgba(222,228,210,.025)",te.lineWidth=4+De()*12,te.beginPath(),te.moveTo(_,R),te.bezierCurveTo(_+22,R-8,_+50,R+8,_+85,R-2),te.stroke()}let C=new Be(Kt);C.colorSpace=ve,C.anisotropy=4,q.map=C,q.color.set(16777215);let M=document.createElement("canvas");M.width=M.height=256;let H=M.getContext("2d");H.fillStyle="#f3f3f1",H.fillRect(0,0,256,256);for(let ut=0;ut<2200;ut++){let _=Math.floor(De()*256),R=De()*256;H.fillStyle=ut%2?"rgba(71,76,75,.045)":"rgba(255,255,255,.16)",H.fillRect(R,_,12+De()*85,1)}let pt=new Be(M);pt.colorSpace=ve,pt.anisotropy=4,dt.map=pt,dt.bumpMap=pt,dt.bumpScale=.002;let at=document.createElement("canvas");at.width=512,at.height=256;let xt=at.getContext("2d"),Ct=xt.createLinearGradient(0,0,0,256);Ct.addColorStop(0,"#9ac5d3"),Ct.addColorStop(.7,"#dbe6dc"),Ct.addColorStop(1,"#9eb99a"),xt.fillStyle=Ct,xt.fillRect(0,0,512,256);let tt=41;function Q(){return tt=tt*16807%2147483647,tt/2147483647}xt.filter="blur(2px)";for(let ut=0;ut<8;ut++){let _=ut*76-15+Q()*30,R=239-Q()*22,W=25+Q()*16;for(let G=0;G<48;G++){let V=Q()*Math.PI*2,_t=Math.sqrt(Q())*W;xt.fillStyle=["#779887","#8da997","#a3b9a5","#b2c3ad"][Math.floor(Q()*4)],xt.beginPath(),xt.ellipse(_+Math.cos(V)*_t,R+Math.sin(V)*_t*.65,5+Q()*8,4+Q()*6,0,0,Math.PI*2),xt.fill()}}xt.filter="none";let Rt=new Be(at);Rt.colorSpace=ve,X.map=Rt,X.color.set(16777215),X.roughness=.45;let D=document.createElement("canvas");D.width=D.height=128;let et=D.getContext("2d");et.fillStyle="#efede5",et.fillRect(0,0,128,128);for(let ut=0;ut<900;ut++){let _=ut*47%128,R=(ut*71+Math.floor(ut/128)*17)%128;et.fillStyle=ut%3?"rgba(115,112,100,.035)":"rgba(255,255,255,.12)",et.fillRect(_,R,1,1)}let K=new Be(D);K.colorSpace=ve,K.wrapS=K.wrapT=Pn,K.repeat.set(2,2),g.map=K;let wt=document.createElement("canvas");wt.width=128,wt.height=256;let mt=wt.getContext("2d");mt.fillStyle="#f0eee7",mt.fillRect(0,0,128,256),mt.fillStyle="rgba(30,30,25,.14)",mt.fillRect(0,0,7,256),mt.fillRect(119,0,9,256);for(let ut of[35,43,187,195])mt.fillStyle="rgba(255,255,245,.48)",mt.fillRect(15,ut,98,3);for(let ut=0;ut<5;ut++)mt.fillStyle="rgba(245,240,220,.35)",mt.fillRect(25,70+ut*8,78-ut%2*20,2);let At=new Be(wt);At.colorSpace=ve;for(let ut of It)ut.map=At;let Zt=document.createElement("canvas");Zt.width=Zt.height=512;let se=Zt.getContext("2d");se.fillStyle="#d0cfc7",se.fillRect(0,0,512,512);for(let ut=0;ut<8;ut++)for(let _=0;_<8;_++){let R=205+(ut*3+_*5)%5;se.fillStyle=`rgb(${R},${R},${R-7})`,se.fillRect(_*64+1,ut*64+1,63,63)}se.fillStyle="rgba(88,88,81,.18)";for(let ut=0;ut<8;ut++)se.fillRect(ut*64,0,1,512),se.fillRect(0,ut*64,512,1);let gt=103;function jt(){return gt=gt*16807%2147483647,gt/2147483647}for(let ut=0;ut<16e3;ut++){let _=Math.floor(jt()*512),R=Math.floor(jt()*512);se.fillStyle=ut%2?"rgba(75,78,72,.1)":"rgba(255,255,245,.2)",se.fillRect(_,R,1,1)}let ae=new Be(Zt);ae.colorSpace=ve,ae.wrapS=ae.wrapT=Pn,ae.anisotropy=4,nt.map=ae,nt.bumpMap=ae,nt.bumpScale=.004,nt.color.set(16777215),nt.customProgramCacheKey=()=>"hall-floor-world-uv",nt.onBeforeCompile=ut=>{ut.vertexShader=ut.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  #ifdef USE_MAP
   vMapUv=(modelMatrix*vec4(position,1.0)).xz/4.0;
   vBumpMapUv=vMapUv;
  #endif`)};let Ft=document.createElement("canvas");Ft.width=Ft.height=512;let be=Ft.getContext("2d");be.fillStyle="#cca97c",be.fillRect(0,0,512,512);for(let ut=0;ut<16;ut++){let _=ut*32;be.fillStyle=ut%2?"#d5b58b":"#cda87b",be.fillRect(0,_,512,31),be.fillStyle="rgba(80,52,30,.16)",be.fillRect(0,_,512,1);for(let R=0;R<3;R++)be.fillRect((R*190+ut*83)%512,_,1,31);for(let R=0;R<10;R++){let W=_+3+R*7%25;be.fillStyle="rgba(92,62,39,.055)",be.fillRect((R*91+ut*43)%512,W,75,1)}}let Ke=new Be(Ft);Ke.colorSpace=ve,Ke.wrapS=Ke.wrapT=Pn,Ke.repeat.set(8,4),st.map=Ke,st.color.set(16777215);let zn=document.createElement("canvas");zn.width=zn.height=256;let Cs=zn.getContext("2d");Cs.fillStyle="#bcbdb6",Cs.fillRect(0,0,256,256);for(let ut=0;ut<8;ut++)for(let _=0;_<8;_++){let R=233+(ut*3+_*5)%10;Cs.fillStyle=`rgb(${R},${R},${R-4})`,Cs.fillRect(_*32+1,ut*32+1,31,31)}let Oi=new Be(zn);Oi.colorSpace=ve,Oi.wrapS=Oi.wrapT=Pn;let rr=new tn({map:Oi,bumpMap:Oi,bumpScale:.003,roughness:.85});rr.customProgramCacheKey=()=>"kitchen-wall-world-uv",rr.onBeforeCompile=ut=>{ut.vertexShader=ut.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  #ifdef USE_MAP
   vec3 kitchenPosition=(modelMatrix*vec4(position,1.0)).xyz;
   vec3 kitchenNormal=normalize(mat3(modelMatrix)*normal);
   vec2 kitchenUV=abs(kitchenNormal.y)>.5?kitchenPosition.xz:(abs(kitchenNormal.x)>.5?kitchenPosition.zy:kitchenPosition.xy);
   vMapUv=kitchenUV/2.4;
   vBumpMapUv=vMapUv;
  #endif`)};let ar=new En,yo=new oi(.5,.7,1,4).rotateY(Math.PI/4),Bi=new oi(.31,.31,.18,12).rotateZ(Math.PI/2),Un=new Ai;Un.moveTo(-2,.38),Un.lineTo(-1.92,.78),Un.lineTo(-1.18,.91),Un.lineTo(-.68,1.34),Un.lineTo(.72,1.34),Un.lineTo(1.25,.91),Un.lineTo(1.92,.77),Un.lineTo(2,.38),Un.closePath();let Mo=new Ki(Un,{depth:1.7,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:1}).rotateY(Math.PI/2),zi=new Ai;zi.moveTo(-.99,.92),zi.lineTo(-.63,1.27),zi.lineTo(.66,1.27),zi.lineTo(1.02,.92),zi.closePath();let or=new Ki(zi,{depth:.025,bevelEnabled:!1}).rotateY(Math.PI/2);function J(ut,_,R,W,G,V,_t){let Ot=new we(ar,_t);return Ot.position.set(ut,_,R),Ot.scale.set(W,G,V),Ot.receiveShadow=!0,Ot.castShadow=_t===O&&_<=1.1||_t===I&&_<=1.2&&G<1||_t===j,a.add(Ot),Ot}function Xe(ut,_,R,W){f.push([ut,_,R/2+.27,W/2+.27])}function Rs(ut,_){if(a){e.remove(a),a.traverse(ht=>{ht.isInstancedMesh&&ht.dispose()}),a.clear(),o&&o.dispose(),l&&l.dispose(),c&&c.dispose();for(let ht of u)ht.dispose();u=[],x&&x.dispose(),x=d=null,ce.envMap=null,ce.needsUpdate=!0,w=[]}a=new Xi,e.add(a),f=[];let R=r[ut],[W,G,V,_t]=R.boundsPx,Ot=document.createElement("canvas");Ot.width=1024,Ot.height=192;let bt=Ot.getContext("2d");bt.fillStyle="#315b55",bt.fillRect(0,0,1024,192),bt.fillStyle="#f5f2db",bt.font="bold 76px sans-serif",bt.fillText(R.name+"  \xB7  "+(_<0?"B"+-_:_+" \u6A13"),38,102),bt.font="38px sans-serif",bt.fillText("\u793A\u610F\u5C0E\u89BD",40,160),o=new Be(Ot),o.colorSpace=ve,l=new Nn({map:o}),c=new ln(2.7,.5);function Dt(ht,ot){let ct=new we(c,l);ct.position.set(ht,2.35,ot),ct.rotation.y=Math.PI,a.add(ct)}let B=R.kind==="tower"?7:Ts.clamp(Math.max(V-W,_t-G)*t,18,75),oe=R.name==="\u56DB\u7DAD\u6A13"&&_===2,Te=R.name==="\u6559\u8CC7\u9928"&&(_===1||_===2),Yt=R.name==="\u79D1\u5BE6\u6A13"&&_===1,Ae=R.name==="\u56DB\u7DAD\u6A13"&&_===-1,pe=R.kind==="tower"?8:Ts.clamp(Math.min(V-W,_t-G)*t,oe?20:9,oe?32:Te?23:17),Fe=Math.max(2,Math.round(B/7)),de=B/Fe,Bt=pe-3.2,Lt=-3.2/2-Bt/2;h={length:B,depth:pe};let an=Math.max(B+20,pe+10)/2;Object.assign(i.shadow.camera,{left:-an,right:an,top:an,bottom:-an}),i.shadow.camera.updateProjectionMatrix();let Ie=[...Array.from({length:R.basements||0},(ht,ot)=>-(R.basements-ot)),...Array.from({length:R.floors},(ht,ot)=>ot+1),...R.historicalFloors||[]],Si=Ie.indexOf(_);p=Ie[Si-1],m=Ie[Si+1];function je(ht){J(-B/2,1.8,-Bt/2,.16,3.6,pe,ht),Xe(-B/2,-Bt/2,.16,pe),J(B/2,1.8,Lt,.16,3.6,Bt,ht),Xe(B/2,Lt,.16,Bt)}function lr(){let ht=B/2+2,ot=6.4,ct=20;J(B/2+1,-.1,0,2,.2,3.2,A);let zt=B/2+4.25;for(let $t of[-1,1])J(zt,1.8,$t*1.65,8.5,11,.15,g);J(zt,7.25,0,8.5,.15,3.45,ee),J(B/2+8.5,1.8,0,.15,11,3.4,g);for(let $t=0;$t<3;$t++)J(B/2+1.4+$t*2.5,7.14,0,1.15,.04,.34,he);for(let[$t,Qt,it]of[[-1,-.8,p],[1,.8,m]]){let Nt=document.createElement("canvas");Nt.width=512,Nt.height=128;let Pt=Nt.getContext("2d");Pt.fillStyle="#315b55",Pt.fillRect(0,0,512,128),Pt.fillStyle="#fff8e5",Pt.font="bold 50px sans-serif",Pt.textAlign="center";let _e=it!==void 0&&(R.historical||(it<0?(R.historicalBasements||[]).includes(-it):(R.historicalFloors||[]).includes(it)));Pt.fillText(it===void 0?$t>0?"\u9802\u5C64":"\u5E95\u5C64":($t>0?"\u4E0A\u6A13 \u2192 ":"\u4E0B\u6A13 \u2192 ")+(it<0?"B"+-it:it+" \u6A13")+(_e?" \u820A\u5716":""),256,83);let Ge=new Be(Nt);Ge.colorSpace=ve;let Je=new Nn({map:Ge}),mn=new ln(1.3,.33);u.push(Ge,Je,mn);let Rn=new we(mn,Je);if(Rn.rotation.y=-Math.PI/2,Rn.position.set(ht-.06,2.65,Qt),a.add(Rn),it===void 0){J(ht,.9,Qt,.15,1.8,1.42,b);continue}for(let kn=0;kn<ct;kn++){let cr=ht+(kn+.5)*ot/ct,Eo=$t*3.7*(kn+1)/ct;if(J(cr,Eo-.05,Qt,ot/ct+.005,.1,1.42,A),J(cr-ot/ct/2,Eo-$t*3.7/(ct*2),Qt,.035,3.7/ct,1.42,b),J(cr+ot/ct/2-.035,Eo+.006,Qt,.035,.015,1.38,b),kn%5===0)for(let cm of[-1,1])J(cr,Eo+.48,Qt+cm*.69,.045,.95,.045,I)}for(let kn of[-1,1]){let cr=J(ht+ot/2,$t*3.7/2+.94,Qt+kn*.69,Math.hypot(ot,3.7),.06,.06,I);cr.rotation.z=$t*Math.atan2(3.7,ot)}}}if(lr(),R.kind==="tower"){J(0,-.1,-Bt/2,B,.2,pe,A),J(0,3.65,-Bt/2,B,.2,pe,ee),je(g);for(let ht of[1.6,-1.6-Bt])J(0,1.8,ht,B,3.6,.16,g),Xe(0,ht,B,.16);J(0,1.45,-1.5-Bt,2.1,2.5,.09,b),J(0,1.45,-1.43-Bt,.05,2.4,.04,I),Dt(0,1.49),v=-B/2+1.2,T=0,y=-Math.PI/2,E=0;return}if(Ae){let Qt=function(it,Nt){let Pt=document.createElement("canvas");Pt.width=512,Pt.height=128;let _e=Pt.getContext("2d");_e.fillStyle="#315b55",_e.fillRect(0,0,512,128),_e.fillStyle="#f5f2db",_e.font="bold 56px sans-serif",_e.textAlign="center",_e.fillText(it,256,86);let Ge=new Be(Pt);Ge.colorSpace=ve;let Je=new Nn({map:Ge}),mn=new ln(1.65,.4);u.push(Ge,Je,mn);let Rn=new we(mn,Je);Rn.position.set(Nt,2.92,-1.48),a.add(Rn)};J(0,-.1,-Bt/2,B,.2,pe,nt),J(0,3.65,-Bt/2,B,.2,pe,ee),je(g);for(let it of[1.6,-1.6-Bt])J(0,1.8,it,B,3.6,.16,g),Xe(0,it,B,.16);J(0,1.8,Lt,.16,3.6,Bt,g),Xe(0,Lt,.16,Bt);let ht=-B/4,ot=B/2-.25,ct=-1.6-Bt+.1;J(ht,.015,Lt,ot,.03,Bt,Mt);let zt=-B/2+3,$t=3.2;for(let[it,Nt]of[[-B/2,zt-$t/2],[zt+$t/2,0]])if(Nt>it){J((it+Nt)/2,1.45,-1.6,Nt-it,2.9,.14,O),Xe((it+Nt)/2,-1.6,Nt-it,.14);for(let Pt=it+1;Pt<Nt;Pt+=1)J(Pt,1.45,-1.51,.025,2.85,.035,I)}J(zt,3.25,-1.6,$t,.7,.14,g),Qt("\u821E\u8E48\u6559\u5BA4",zt),Qt("\u684C\u7403\u5834",B/4),J(B/4,3.3,-1.48,.05,.45,.05,I),J(ht,.45,ct,ot,.9,.08,O),w.push(J(ht,2.02,ct+.06,ot,2.15,.05,ce)),x=new ts(128,{generateMipmaps:!0,minFilter:Zn}),ce.envMap=x.texture,ce.color.set(16777215),ce.metalness=.9,ce.roughness=.08,ce.envMapIntensity=1.15,ce.needsUpdate=!0,d=new Ci(.1,90,x),d.position.set(ht,1.7,Lt);for(let it=-B/2+1;it<0;it+=2.5)J(it,2.02,ct+.1,.055,2.16,.04,I);for(let it of[1.05,1.28])J(ht,it,ct+.4,ot,.045,.05,dt);for(let it=-B/2+1;it<0;it+=3)J(it,.63,ct+.4,.05,1.24,.05,dt);for(let it=1;it<6;it++)J(ht,.035,-1.6-Bt*it/6,ot,.008,.025,Xt);for(let it=4;it<B/2-2;it+=5){let Nt=Lt;J(it,.76,Nt,1.53,.08,2.74,rt),J(it,.82,Nt,1.5,.025,.025,g);for(let Pt of[-1,1])J(it+Pt*.75,.805,Nt,.02,.01,2.74,g),J(it,.805,Nt+Pt*1.35,1.53,.01,.02,g);J(it,.9,Nt,1.5,.16,.025,I),J(it,.98,Nt,1.5,.025,.035,g);for(let Pt of[-1,1])for(let _e of[-1,1])J(it+Pt*.58,.36,Nt+_e*1.05,.06,.72,.06,I);J(it,.009,Nt,1.65,.008,2.85,z),Xe(it,Nt,1.53,2.74)}for(let it=-B/2+3;it<B/2;it+=5)for(let Nt of[-2.4,Lt,-Bt])J(it,3.53,Nt,1,.04,.32,he);for(let it=-B/2+2;it<B/2;it+=2.4)J(it,3.535,-Bt/2,.025,.01,pe,Xt);for(let it=-1.6-Bt+2;it<1.6;it+=2.4)J(0,3.535,it,B,.01,.025,Xt);for(let it=-B/2+5;it<B/2;it+=14)Dt(it,1.49);v=-B/2+1.2,T=0,y=-Math.PI/2,E=0;return}if(oe){J(0,-.1,-Bt/2,B,.2,pe,nt),J(0,5.6,-Bt/2,B,.2,pe,ee),je(g);for(let Pt of[-1,1])J(Pt*B/2,4.6,-Bt/2,.16,2,pe,g);for(let Pt of[1.6,-1.6-Bt])J(0,2.8,Pt,B,5.6,.16,g),Xe(0,Pt,B,.16);let ht=2.5,ot=Lt,ct=Math.min(28,B-12),zt=Math.min(15,Bt-3);for(let Pt of[-1,1]){J(ht,.012,ot+Pt*zt/2,ct,.012,.055,g),J(ht+Pt*ct/2,.012,ot,.055,.012,zt,g);let _e=ht+Pt*(ct/2-.5);J(_e,3.48,ot,.08,1.05,1.8,g);let Ge=_e+Pt*.85;J(Ge,1.7,ot,.12,3.4,.12,I),J((Ge+_e)/2,3.3,ot,.85,.1,.1,I),Xe(Ge,ot,.12,.12);let Je=new we(new li(.227,.02,8,24).rotateX(Math.PI/2),vt);Je.position.set(_e-Pt*.45,3.05,ot),a.add(Je),u.push(Je.geometry)}let $t=new we(new li(1.8,.025,6,48).rotateX(Math.PI/2),g);$t.position.set(ht,.022,ot),a.add($t),u.push($t.geometry),J(ht,.012,ot,.055,.012,zt,g);for(let Pt=-B/2+3;Pt<B/2-2;Pt+=5){J(Pt,4.75,-1.6-Bt+.1,3.6,1,.05,X);for(let _e of[-1.75,0,1.75])J(Pt+_e,4.75,-1.6-Bt+.16,.05,1.04,.06,b)}J(-B/2+4,.04,Lt,7,.08,Math.min(10,Bt-1),st),J(-B/2+.12,2.7,Lt,.12,5.4,Math.min(10,Bt),Ht),J(-B/2+.22,3.1,Lt,.07,2.2,4.6,g);let Qt=Math.min(9,Math.floor((Bt-4)/2)),it=[];for(let Pt=0;Pt<Qt;Pt++){let _e=-3.2-Pt*2,Ge=-B/2+9,Je=B/2-2;for(let mn=Ge;mn<Je;mn+=1.1){J(mn,.42,_e,.78,.12,.64,j),J(mn,.77,_e-.29,.78,.64,.1,j);for(let Rn of[-1,1]){for(let kn of[-.62,.62])it.push(new ye().compose(new N(mn+Rn*.32,.27,_e),new Tn().setFromAxisAngle(new N(1,0,0),kn),new N(.035,.65,.035)));it.push(new ye().makeScale(.035,.51,.035).setPosition(mn+Rn*.32,.7,_e-.29))}}Xe((Ge+Je)/2,_e,Je-Ge,.75)}let Nt=new Ji(ar,b,it.length);it.forEach((Pt,_e)=>Nt.setMatrixAt(_e,Pt)),Nt.instanceMatrix.needsUpdate=!0,Nt.receiveShadow=!0,a.add(Nt),J(1,3.55,-1.6-Bt+.65,B-2,.16,1.3,st),J(1,4.45,-1.6-Bt+1.25,B-2,.06,.06,vt);for(let Pt=-B/2+1;Pt<B/2;Pt+=2.4)J(Pt,4,-1.6-Bt+1.25,.06,.9,.06,vt);for(let Pt=-B/2+4;Pt<B/2;Pt+=5)for(let _e of[-3.5,-Bt/2-1.6,-Bt])J(Pt,5.48,_e,1,.045,.35,he);for(let Pt=-B/2+2;Pt<B/2;Pt+=2.4)J(Pt,5.49,-Bt/2,.025,.01,pe,Xt);for(let Pt=-1.6-Bt+2;Pt<1.6;Pt+=2.4)J(0,5.49,Pt,B,.01,.025,Xt);for(let Pt=-B/2+5;Pt<B/2;Pt+=14)Dt(Pt,1.49);v=-B/2+1.2,T=0,y=-Math.PI/2,E=0;return}if(Te){J(0,-.1,-Bt/2,B,.2,pe,U),J(0,3.65,-Bt/2,B,.2,pe,ee),je(g);for(let ot of[1.6,-1.6-Bt])J(0,1.8,ot,B,3.6,.16,g),Xe(0,ot,B,.16);for(let ot=-B/2+3;ot<B/2;ot+=5)for(let ct of[-2.4,-Bt/2-1.6,-Bt])J(ot,3.53,ct,1.2,.04,.36,he);for(let ot=-B/2+2;ot<B/2;ot+=2.4)J(ot,3.535,-Bt/2,.025,.01,pe,Xt);for(let ot=-1.6-Bt+2;ot<1.6;ot+=2.4)J(0,3.535,ot,B,.01,.025,Xt);for(let ot=-B/2+5;ot<B/2-2;ot+=8)for(let ct of[-5,-Bt+2]){J(ot,3.39,ct,.12,.28,.12,I);for(let zt=0;zt<4;zt++){let $t=zt*Math.PI/2,Qt=J(ot+Math.cos($t)*.44,3.23,ct+Math.sin($t)*.44,.78,.025,.11,I);Qt.rotation.y=-$t}}if(_===1){J(0,.53,-2.75,3.6,1.06,.8,O),J(0,1.1,-2.75,3.75,.08,.9,dt),Xe(0,-2.75,3.6,.8);let ot=document.createElement("canvas");ot.width=512,ot.height=128;let ct=ot.getContext("2d");ct.fillStyle="#315b55",ct.fillRect(0,0,512,128),ct.fillStyle="#f5f2db",ct.font="bold 52px sans-serif",ct.textAlign="center",ct.fillText("\u5716\u66F8\u9928\u30FB\u793A\u610F",256,84);let zt=new Be(ot);zt.colorSpace=ve;let $t=new Nn({map:zt}),Qt=new ln(1.6,.4);u.push(zt,$t,Qt);let it=new we(Qt,$t);it.position.set(0,.62,-2.32),a.add(it)}let ht=It.map(()=>[]);for(let ot=0;ot<3;ot++)for(let ct=0;ct<2;ct++){let zt=-B/2+4+ot*(B-8)/2,$t=-5.2-ct*5;J(zt,.009,$t,2.45,.008,.8,z),J(zt,1.1,$t-.24,2.25,2.2,.05,O);for(let Qt of[-1,1])J(zt+Qt*1.15,1.1,$t,.07,2.2,.5,O);for(let Qt=0;Qt<5;Qt++)if(J(zt,.08+Qt*.51,$t,2.35,.07,.5,O),Qt!==4)for(let it=0;it<17;it++)ht[(it+Qt+ot*2+ct)%It.length].push(new ye().makeScale(.09,.3,.3).setPosition(zt-1.02+it*.125,.28+Qt*.51,$t));Xe(zt,$t,2.35,.5)}for(let ot=0;ot<ht.length;ot++){let ct=new Ji(ar,It[ot],ht[ot].length);ht[ot].forEach((zt,$t)=>ct.setMatrixAt($t,zt)),ct.instanceMatrix.needsUpdate=!0,a.add(ct)}for(let ot=0;ot<3;ot++){let ct=-B/2+4+ot*(B-8)/2,zt=-Bt+1.1;J(ct,.74,zt,2.1,.1,1,O),J(ct,.009,zt,2.15,.008,1.05,z);for(let $t of[-1,1])for(let Qt of[-1,1])J(ct+$t*.85,.35,zt+Qt*.35,.06,.7,.06,I);Xe(ct,zt,2.1,1)}for(let ot=-B/2+5;ot<B/2;ot+=14)Dt(ot,1.49);v=-B/2+1.2,T=0,y=-Math.PI/2,E=0;return}if(Yt){J(0,-.1,-Bt/2,B,.2,pe,A),J(0,3.65,-Bt/2,B,.2,pe,ee),je(rr);for(let ht of[1.6,-1.6-Bt])J(0,1.8,ht,B,3.6,.16,rr),Xe(0,ht,B,.16);for(let ht=-B/2+3;ht<B/2;ht+=5)for(let ot of[-2.2,-6.2,-10.5])J(ht,3.53,ot,1.15,.04,.35,he);a.add(new Xa(16774887,.45));for(let ht of[-5,-10])J(0,3.35,ht,B-2,.35,.75,dt);for(let ht=-B/2+4;ht<B/2-2;ht+=7)for(let ot of[-2.8,-7.5]){J(ht,3.34,ot,.16,.25,.16,I);for(let ct=0;ct<4;ct++){let zt=ct*Math.PI/2,$t=J(ht+Math.cos(zt)*.48,3.22,ot+Math.sin(zt)*.48,.85,.025,.12,I);$t.rotation.y=-zt}}for(let ht=-B/2+6;ht<B/2-2;ht+=6)for(let ot of[-5,-10]){J(ht,.43,ot,3.8,.86,1.35,dt),J(ht,.89,ot,3.9,.07,1.45,dt);for(let zt of[-1.38,-.46,.46,1.38])J(ht+zt,.43,ot+.68,.025,.74,.02,Vt);J(ht,.91,ot+.58,3.7,.015,.025,g),J(ht-.95,.94,ot,1.3,.025,.82,Vt);for(let zt of[-1.25,-.7])J(ht+zt,.96,ot,.38,.035,.38,I),J(ht+zt,.98,ot,.24,.02,.24,dt);J(ht+1,.94,ot,1,.025,.72,Vt),J(ht+1,.965,ot,.8,.025,.53,dt),J(ht+1.3,1.13,ot-.48,.05,.35,.05,dt),J(ht+1.12,1.3,ot-.48,.4,.05,.05,dt);let ct=new we(yo,dt);ct.position.set(ht,2.75,ot),ct.scale.set(3.9,.45,1.55),ct.receiveShadow=!0,a.add(ct),J(ht,3.3,ot,1.15,.75,.75,dt),J(ht,.009,ot,4,.008,1.55,z),Xe(ht,ot,3.9,1.45)}for(let ht=-B/2+5;ht<B/2;ht+=14)Dt(ht,1.49);v=-B/2+1.2,T=0,y=-Math.PI/2,E=0;return}if(ut===r.length-1||_<0&&(R.name==="\u4FE1\u7FA9\u6A13"||R.name.startsWith("\u5FE0\u5B5D\u6A13"))){for(let ct=-B/2+5;ct<B/2;ct+=14)Dt(ct,1.48);let ht=_<0;J(0,-.1,-Bt/2,B,.2,pe,ht?Gt:A),J(0,3.65,-Bt/2,B,.2,pe,ee),je(b);for(let ct of[1.6,-1.6-Bt]){J(0,ht?1.8:.6,ct,B,ht?3.6:1.2,.14,ht?g:b),Xe(0,ct,B,.14);for(let zt=0;zt<=Fe;zt++){let $t=-B/2+zt*de;J($t,1.8,ct,.25,3.6,.25,I),ht&&J($t,.45,ct,.28,.12,.28,yt)}}if(ht){for(let ct=-B/2+3;ct<B/2;ct+=5)J(ct,3.52,0,1,.04,.3,he);J(0,3.4,Lt,B-1,.2,.4,dt)}let ot=ht?Math.max(2,Math.floor(B/(_===-2?2.7:1.1))):Fe*2;for(let ct=0;ct<ot;ct++){let zt=-B/2+(ct+.5)*B/ot;J(zt,.015,Lt,.05,.025,Bt-.7,g)}if(ht){let ct=function(it,Nt,Pt=1){let _e=new we(Bi,Jt);_e.position.set(it,.31*Pt,Nt),_e.scale.setScalar(Pt),_e.castShadow=!0,a.add(_e)},zt=function(it,Nt,Pt){let _e=new we(Mo,Tt[Pt%Tt.length]);_e.position.set(it-.85,0,Nt),_e.receiveShadow=!0,a.add(_e);for(let Ge of[-.88,.855]){let Je=new we(or,ne);Je.position.set(it+Ge,0,Nt),a.add(Je)}J(it,.71,Nt+1.94,1.4,.12,.08,lt),J(it,.71,Nt-1.94,1.4,.1,.08,Ht),J(it,.009,Nt,1.9,.008,4.2,z);for(let Ge of[-.84,.84])for(let Je of[-1.28,1.28])ct(it+Ge,Nt+Je);Xe(it,Nt,1.85,4.15)},$t=function(it,Nt,Pt){for(let _e of[-.65,.65])ct(it,Nt+_e,.72);J(it,.58,Nt,.48,.38,1.22,Tt[Pt%Tt.length]),J(it,.88,Nt+.06,.4,.12,.58,I),J(it,.94,Nt-.58,.08,.8,.08,dt),J(it,1.31,Nt-.58,.63,.06,.06,I),J(it,.01,Nt,.65,.008,1.65,z),Xe(it,Nt,.6,1.65)},Qt=Math.min(5,Math.max(1,Math.floor((B-8)/10)));for(let it=0;it<Qt;it++){let Nt=-B/2+(it+1)*B/(Qt+1);_===-2?zt(Nt,Lt,it):$t(Nt,Lt,it)}}v=-B/2+1.2,T=0,y=-Math.PI/2,E=0;return}J(0,-.1,-Bt/2,B,.2,pe,A),J(0,3.65,-Bt/2,B,.2,pe,ee),J(0,.04,0,B,.035,3.2,b);for(let ht=-B/2+2;ht<B/2;ht+=2)J(ht,.06,0,.025,.012,3.1,L);for(let ht=-B/2+5;ht<B/2;ht+=14)Dt(ht,1.49);for(let ht=-B/2+3;ht<B/2;ht+=5)J(ht,3.53,0,1,.035,.38,he);J(0,1.8,1.6,B,3.6,.16,g),Xe(0,1.6,B,.16),je(g);for(let ht=0;ht<Fe;ht++){let ot=-B/2+de*(ht+.5),ct=Math.min(1.6,de*.28),zt=ot-de*.28,$t=ot-de/2,Qt=ot+de/2;for(let[Nt,Pt]of[[$t,zt-ct/2],[zt+ct/2,Qt]])Pt>Nt&&(J((Nt+Pt)/2,1.8,-1.6,Pt-Nt,3.6,.14,g),J((Nt+Pt)/2,.11,-1.68,Pt-Nt,.22,.05,b),Xe((Nt+Pt)/2,-1.6,Pt-Nt,.14));if(J(zt,2.95,-1.6,ct,1.3,.14,g),_>0&&J(zt,2.75,-1.68,ct-.15,.38,.04,X),J(zt-ct/2,1.15,-1.59,.08,2.3,.2,O),J(zt+ct/2,1.15,-1.59,.08,2.3,.2,O),ht){let Nt=$t;J(Nt,1.8,Lt,.14,3.6,Bt,g),Xe(Nt,Lt,.14,Bt)}let it=-1.6-Bt;if(_<0)J(ot,1.8,it,de,3.6,.16,g);else{J(ot,.55,it,de,1.1,.16,g),J(ot,3.18,it,de,.84,.16,g);for(let Nt of[-.5,0,.5])J(ot+Nt*de,2.1,it,.12,2.05,.2,b);for(let Nt of[-.25,.25])J(ot+Nt*de,2.1,it,de*.48,1.9,.05,X);J(ot,2.05,it,de,.08,.2,b)}if(J(ot,3.53,Lt,1.1,.045,.32,he),_>0){let Nt=Math.min(2.7,de*.48);J(ot,1.93,-1.68,Nt,1.2,.04,q);for(let Pt of[1.31,2.55])J(ot,Pt,-1.7,Nt+.12,.06,.09,b);for(let Pt of[-1,1])J(ot+Pt*Nt/2,1.93,-1.7,.06,1.25,.09,b);J(ot,1.93,-1.713,.025,1.18,.025,I),J(ot,1.27,-1.76,Nt+.12,.045,.16,b);for(let Pt of[-.24,.24])for(let _e of[-.25,.25]){let Ge=ot+Pt*de,Je=Lt+_e*Bt;J(Ge,.73,Je,1.1,.09,.55,O),J(Ge,.008,Je,1.15,.008,.62,z);for(let Rn of[-1,1])for(let kn of[-1,1])J(Ge+Rn*.42,.35,Je+kn*.2,.045,.7,.045,I);for(let Rn of[-1,1])J(Ge,.15,Je+Rn*.2,.88,.035,.035,I);let mn=Je-.68;J(Ge,.46,mn,.5,.06,.45,O),J(Ge,.74,mn-.21,.5,.5,.06,O);for(let Rn of[-1,1])for(let kn of[-1,1])J(Ge+Rn*.2,.22,mn+kn*.17,.035,.44,.035,I);J(Ge,.009,mn,.55,.008,.5,z),Xe(Ge,Je,1.1,.55),Xe(Ge,mn,.5,.45)}}}if(J(0,.12,1.48,B,.22,.09,b),J(0,.95,1.48,B,.13,.09,P),_>0)for(let ht=0;ht<Fe;ht++)J(-B/2+de*(ht+.5),2.8,1.47,Math.min(1.4,de*.4),.5,.06,X);v=-B/2+1.2,T=0,y=-Math.PI/2,E=0}function So(ut,_){let R=h.length/2,W=R+2;return ut>R-.3?!(ut>W+6.4+.3||Math.abs(_)>1.3||ut>W-.25&&(Math.abs(_)<.3||(_>0?m:p)===void 0)):ut>-R+.3&&_<1.3&&_>-(h.depth-1.6)+.3&&!f.some(([G,V,_t,Ot])=>Math.abs(ut-G)<_t&&Math.abs(_-V)<Ot)}function bo(ut,_,R){let W=R*(_*Math.cos(y)-ut*Math.sin(y)),G=R*(-ut*Math.cos(y)-_*Math.sin(y));if(So(v+W,T)&&(v+=W),So(v,T+G)&&(T+=G),v>h.length/2+8.25)return T>0?m:p}function To(ut){v=h.length/2+1,T=ut?-.8:.8,y=Math.PI/2,E=0}function wo(){let ut=Ts.clamp((v-h.length/2-2)/6.4,0,1);return Math.floor(ut*20)*3.7/20*(T>0?1:-1)}function ih(ut,_){y-=ut*.005,E=Ts.clamp(E-_*.005,-1.3,1.3)}function sh(ut,_=1.5,R=0){if(d){for(let W of w)W.visible=!1;d.update(ut,e);for(let W of w)W.visible=!0;d=null}s.aspect=innerWidth/innerHeight,s.updateProjectionMatrix(),s.position.set(v,_+wo()+R,T),s.rotation.set(E,y,0,"YXZ"),ut.render(e,s)}return{choices:r,create:Rs,move:bo,arrive:To,turn:ih,render:sh,get elevation(){return wo()},get cameraHeight(){return s.position.y},get state(){return[v,T,y,E].join(",")}}}var bp=hr(()=>{bc()});var $v=hm(()=>{bc();_p();vp();Mp();bp();var dn=new Us,ro=new xn(69,1,.06,600),pi=new yc({antialias:!0});document.body.append(pi.domElement);function Ip(){pi.setPixelRatio(Math.min(1.6,devicePixelRatio)),pi.setSize(innerWidth,innerHeight),ro.aspect=innerWidth/innerHeight,ro.updateProjectionMatrix()}onresize=Ip;Ip();gp(dn,pi);var os=xp(),Cn=new Map,Bc=[],_i=new En;function $(n,t,e,i,s,r,a,o=_i){o===_i&&(o=os.kind(a,i,s,r,_i)),Cn.has(o)||Cn.set(o,[]),Cn.get(o).push([new ye().makeScale(i,s,r).setPosition(n,t,e),new re(a)])}function xe(n,t,e,i){Bc.push([n,t,e/2+.34,i/2+.34])}function Tv(n,t,e,i,s){let r=document.createElement("canvas");r.width=1024,r.height=128;let a=r.getContext("2d");a.fillStyle="#254741",a.fillRect(0,0,1024,128),a.fillStyle="#fff5cd",a.font="bold 83px sans-serif",a.textAlign="center",a.fillText(n,512,94,985);let o=new Be(r);o.colorSpace=ve;let l=new we(new ln(s,s/8),new Nn({map:o}));l.position.set(t,e,i),dn.add(l)}var{metersPerPixel:He,originPixel:[wv,Ev]}=yp,Le=n=>(n-wv)*He,Ne=n=>(n-Ev)*He,sn=11774617,Ee=14209730,rn=7828323,Hu=Tc.map(({name:n,boundsPx:t,floors:e})=>[n,...t,e]),di=15194555,ze=16183519,Fu=11032899,ws=4548212,Av=2570054,Wt=Le(661/2),nn=Ne(150)+2.3,Ye=Ne(150),vn=Ne(78),ls=11.8,ke=3.55,Xr=.6,ir=(Ye+vn)/2,Wu=[],vi=Wt-6.5,Qs=Ye-2,ta=Ye-11.6,Es=-3.7,Lp=[],Jn=!1,ti=!1,ei=!1;for(let[n,t,e,i,s,r]of Hu){let x=function(v,T,y,E,S,g,b){$(Le((v+y)/2),h+S,Ne((T+E)/2),(y-v)*He,g,(E-T)*He,b)},w=function(v,T,y,E,S){let g=Le((v+y)/2),b=Ne((T+E)/2),A=(y-v)*He,P=(E-T)*He;for(let I of[-1,1])for(let O of[!1,!0]){let X=O?.31:.19,L=h+.24+(O?S:S/2),q=O?.085:S,Y=O?15065038:13025711;$(g+I*A/2,L,b,X,q,P+X,Y),$(g,L,b+I*P/2,A,q,X,Y)}},m=function(v,T,y,E,S){x(v,T,y,E,.25+S/2,S,13683899),x(v-.7,T-.7,y+.7,E+.7,S+.18,.15,9539204),x(v-1,T-1,y+1,E+1,S+.34,.18,ze);let g=Le((v+y)/2),b=Ne(E)+.04;$(g,h+1.31,b,1.18,2.12,.09,6450025);for(let A=0;A<5;A++)$(g,h+1.68+A*.08,b+.06,.91,.044,.08,10396827)},a=Le((t+i)/2),o=Ne((e+s)/2),l=(i-t)*He,c=(s-e)*He,h=r*3.7,f=n.startsWith("\u5FE0\u5B5D\u6A13");if(n!=="\u56DB\u7DAD\u6A13"&&n!=="\u6559\u8CC7\u9928"&&(xe(a,o,l,c),$(a,h/2,o,l,h,c,f?sn:di)),n==="\u6559\u8CC7\u9928"){let v=Le(t),T=Le(i),y=Ne(e),E=Ne(s),S=E-5.4;for(let g of[v,T])g===v?($(g,h/2,(y+S)/2,.22,h,S-y,di),$(g,(h+3.1)/2,(S+E)/2,.22,h-3.1,E-S,di)):$(g,h/2,o,.22,h,c,di);for(let g of[y,E])$(a,h/2,g,l,h,.22,di);xe(v,(y+S)/2,.22,S-y),xe(T,o,.22,c),xe(a,y,l,.22),xe(a,E,l,.22)}for(let v=0;v<r;v++){let T=v*3.7;n!=="\u56DB\u7DAD\u6A13"?$(a,T+3.55,o,l+.9,.32,c+.9,ze):v===0?$(a,3.45,o,l+.9,.2,c+.9,12960956):v===2&&$(a,T+3.55,o,l+.9,.32,c+.9,ze);for(let y of[-1,1])for(let E of[!0,!1]){let A=function(k,z,st,j,Ht,U,nt){let vt=y*((E?l:c)/2+st);$(a+(E?vt:k),T+z,o+(E?k:vt),E?U:j,Ht,E?j:U,nt)},S=E?c:l,g=Math.round(S/4),b=S/g,P=n==="\u96C1\u7FD4\u6A13",I=n==="\u56DB\u7DAD\u6A13",O=n==="\u4FE1\u7FA9\u6A13",X=n==="\u6559\u8CC7\u9928",L=n==="\u79D1\u5BE6\u6A13",q=n==="\u5370\u67D3\u5927\u6A13",Y=n==="\u6559\u8CC7\u4E2D\u5FC3";if(I&&(v===0||v===1)&&!E&&y===1)continue;if(E?y<0?P:!f&&!P&&!I&&!Y:y<0&&(I||Y)){let Ht=function(U){let nt=new Ai,vt=j/2-.19;nt.moveTo(-vt,0),nt.quadraticCurveTo(0,1.25,vt,0),nt.lineTo(vt,.67),nt.lineTo(-vt,.67);let Gt=new we(new Ki(nt,{depth:.23,bevelEnabled:!1}),new tn({color:k}));Gt.position.set(E?a-l/2-1.03:a+U,T+2.78,E?o+U:o-c/2-.38),E&&(Gt.rotation.y=Math.PI/2),Gt.castShadow=Gt.receiveShadow=!0,dn.add(Gt)},k=P?14013385:I?13546913:Y?11184547:L?9673892:13158847,z=L?5661038:I?5323584:14342346;A(0,1.85,.03,S,3.69,.06,I?15920867:k),A(0,3.49,.29,S,.38,.68,I?ze:k);let st=Math.round(S/(I?6:4.25)),j=S/st;for(let U=0;U<st;U++){let nt=(U+.5)*j-S/2,vt=nt-j/2+.15;if(A(vt,1.85,P?.52:.31,.31,3.7,P?1.1:.67,k),Y&&Math.abs(nt)<j*.6){for(let Mt=1;Mt<=3;Mt++)A(nt,Mt,.14,j,.065,.19,k);continue}if(X&&v===2){A(nt,1.83,.32,j-.18,3.2,.62,11316900);let Mt=new we(new za(1.04,1.15,48),new tn({color:14803158}));Mt.rotation.y=Math.PI/2,Mt.position.set(a+l/2+.65,T+1.85,o+nt),dn.add(Mt);let ce=new we(new Pa(1.05,48),new tn({color:3752004}));ce.rotation.copy(Mt.rotation),ce.position.copy(Mt.position),dn.add(ce);continue}let Gt=j*(Y?.65:I?.94:.84),yt=I&&v===2?1.05:P&&v>=3?1.23:1.9;A(nt,2,.1,Gt,yt,.08,U%3===1?6517888:4478051);for(let Mt=0;Mt<=4;Mt++)A(nt+Gt*(Mt/4-.5),2,.17,.058,yt,.07,z);if(A(nt,2+yt*.24,.18,Gt,.067,.08,z),P&&(A(nt,.52,.55,j,1.04,1.12,k),(v===3||v===2&&nt<0)&&Ht(nt),v===1||v===2&&nt>0))for(let Mt=1;Mt<4;Mt++)A(vt+Mt*j/4,1.89,.54,.12,3.12,1.15,k);if(I&&v===1){A(nt,.06,1,j,.34,2.2,ze),A(vt,1.85,1.9,.35,3.7,.42,k),A(nt,.72,1.96,j-.3,.85,.05,12240325);for(let Mt of[.26,1.12,1.31])A(nt,Mt,2,j,.065,.095,z);for(let Mt=0;Mt<5;Mt++)A(vt+Mt*j/5,.76,2,.06,1.12,.09,z);A(nt,3.15,1.74,j,.069,.069,10042162)}if(Y&&v===0&&Math.abs(nt)>j*1.6&&Ht(nt),L)for(let Mt=1;Mt<=2;Mt++)A(vt+Mt*j/3,1.85,.46,.135,3.7,.56,z);if(Y||P&&v>=3||I&&v===2||L&&U%3===1){let Mt=nt+Gt*.27;A(Mt,1.18,.65,.92,.7,.66,ze);for(let ce=0;ce<7;ce++)A(Mt,.96+ce*.073,1,.54,.044,.035,7633017)}}if(Y&&v===1){let U=new Nr,nt=[[-1.1,2.95],[1.1,2.95],[0,.93],[-1.1,2.95]].map(([yt,Mt])=>new N(a+yt,T+Mt,o-c/2-.39));for(let yt=1;yt<4;yt++)U.add(new Dr(nt[yt-1],nt[yt]));let vt=new tn({color:14870254});dn.add(new we(new Ga(U,60,.068,8,!0),vt));let Gt=new we(new li(.3,.053,8,24),vt);Gt.position.set(a,T+2.46,o-c/2-.39),dn.add(Gt)}if(Y)for(let U of[-1,1])for(let nt=0;nt<11;nt++)A(U*(2.24+nt*.16),1.85,.67,.069,3.7,.28,6909590);if(q)for(let U=0;U<8;U++)A(0,.1+U*.11,.09,S,.012,.09,9606281);continue}if(f&&y===1&&!E){A(0,1.98,.06,S,1.45,.14,5792354),A(0,.55,.42,S,1.1,.95,sn),A(0,3.52,.68,S,.33,1.65,Ee);for(let k=0;k<S;k+=.94)A(k-S/2,2,.17,.065,1.6,.1,Ee);for(let k=2;k<S;k+=6){A(k-S/2,1.28,.95,.91,.61,.53,ze);for(let z=0;z<6;z++)A(k-S/2,1.09+.075*z,1.23,.6,.035,.04,7829367)}continue}let ft=n==="\u4EC1\u611B\u6A13";if(E?P&&y===1||ft&&y===-1:y===(f||L?-1:1)&&(f||L||I||X||O)){let k=f||L?12104874:P?14800827:O?13880501:14342089,z=P?1.32:ft?1.12:1.7,st=Math.round(S/(P?4.3:O?5.6:4.9)),j=S/st;A(0,1.85,.035,S,3.69,.07,k),A(0,3.52,z/2,S,.32,z+.25,k);for(let Ht=0;Ht<st;Ht++){let U=(Ht+.5)*j-S/2;if(O&&(Ht===3||Ht===10)){v||xe(a+U,o+c/2+z+.35,4,.42);let rt=new Ai;if(rt.moveTo(-2,0),rt.lineTo(2,0),rt.lineTo(2,3.7),rt.lineTo(-2,3.7),rt.closePath(),v){let ne=new Fs;ne.absarc(0,1.9,.42,0,2*Math.PI,!0),rt.holes.push(ne);for(let lt=-3;lt<=3;lt++)A(U+lt*.1,1.9,z+.14,.022,.86,.025,6710103)}let Jt=new we(new Ki(rt,{depth:.32,bevelEnabled:!1}),new tn({color:14801094}));Jt.position.set(a+U,T,o+c/2+z+.2),Jt.castShadow=Jt.receiveShadow=!0,dn.add(Jt),A(U,1.85,.18,4.1,3.68,.11,3618866),A(U+2.95,1.85,.14,1.92,3.64,.1,2505529);for(let ne=0;ne<11;ne++)A(U+2.95,.15+ne*.17,1.58-ne*.13,1.82,.17,.16,8094590);for(let ne=0;ne<3;ne++)A(U+2.96,.78+ne*.16,1.85,1.92,.04,.04,12369333);v===3&&(A(U+3,5.05,-.88,4.6,3.1,3.9,k),A(U+3,6.63,-.88,5,.23,4.15,ze),A(U,3.7,1.05,4.2,.26,2.55,k));continue}if(O){v||xe(a+U-j/2+.16,o+c/2+z-.09,.34,.51),A(U,1.66,.14,j-.1,3.25,.09,7827296);for(let rt of[-1,1])A(U+rt*(j/2-.63),1.48,.25,.91,2.82,.08,6638649),A(U+rt*(j/2-.63),2.33,.31,.71,.58,.055,11709078);A(U,1.98,.28,j-2.3,1.83,.09,8622995);for(let rt=0;rt<14;rt++)A(U+(rt-6.5)*.21,1.87,.35,.09,1.46,.05,13221801);if(A(U,2.58,.36,j-2.3,.08,.06,ze),A(U-j/2+.16,1.85,z-.09,.34,3.7,.51,k),v){A(U,.37,z,j,.74,.2,k);for(let rt=0;rt<3;rt++)A(U,.78+rt*.16,z,j,.039,.05,7829613);for(let rt=0;rt<6;rt++)A(U+(rt-2.5)*j/6,.93,z,.038,.37,.05,7829613);if(Ht%3===1){let rt=U+j*.2;A(rt,1.23,z+.19,.95,.65,.37,14278103),A(rt,1.23,z+.39,.73,.46,.035,8489864);for(let Jt=-2;Jt<=2;Jt++)A(rt+Jt*.18,1.24,z+.43,.025,.7,.025,12633278);for(let Jt of[.88,1.6])A(rt,Jt,z+.43,1.02,.035,.035,12633278)}}if(v===3)for(let rt of[-1,1])A(U+rt*j/4,3.71,z,j/2,.8,.23,k),A(U+rt*j/4,3.72,z+.12,j/2-.4,.51,.05,11182477),A(U+rt*j/4,3.72,z+.16,j/2-.53,.4,.055,k);continue}if(ft){if(A(U,1.65,.12,j,3.24,.1,12433063),A(U,2.54,.31,j-1.35,.065,.074,ze),A(U,1.27,.32,j-1.3,.092,.19,Ee),A(U-j*.39,2.17,.37,.64,.73,.055,4675925),A(U-j*.39+.3,1.36,.37,.045,.2,.06,14011840),v)for(let rt=0;rt<5;rt++)A(U+(rt-2)*j/5,1.13,z,.043,.37,.06,rn);A(U,2.05,.2,j-1.42,1.53,.09,4806996);for(let rt=0;rt<5;rt++)A(U+(rt-2)*.79,2.05,.27,.067,1.53,.08,ze);if(A(U-j*.39,1.61,.28,.91,2.95,.13,7297092),A(U-j/2+.16,1.85,z,.35,3.7,.39,k),v){A(U,.49,z,j,.97,.2,k);for(let rt=0;rt<3;rt++)A(U,1+rt*.13,z,j,.04,.05,rn)}if(A(U,3.5,z+.13,j,.39,.16,12236463),A(U,3.28,z+.14,j,.065,.17,7367785),v){A(U,.96,z+.12,j,.095,.13,ze);for(let rt=0;rt<8;rt++)A(U+(rt-3.5)*j/8,.48,z+.105,.015,.89,.018,11578276)}if(v>=2){for(let rt of[-.5,0])A(U+rt*j,2.54,z+.36,.083,1.81,.12,ze);for(let rt=0;rt<16;rt++)A(U,1.74+rt*.107,z+.22,j-.03,.078,.27,15657700);A(U,1.69,z+.22,j,.065,.35,ze)}v===3&&(A(U,4.08,z,j,.8,.31,13091770),A(U,4.5,z,j,.09,.45,rn),A(U-j/2,4.09,z+.16,.026,.78,.023,8683901));continue}let nt=P&&(Ht===0||Ht===st-1||Ht===Math.floor(st/2)),vt=P&&v===2||nt,Gt=vt?z:.13;A(U,1.85,Gt,j-.1,3.3,.12,vt?k:7565154);let yt=nt?1.7:j-.55,Mt=nt?3.22:vt?1.34:1.85;A(U,1.95,Gt+.09,yt,Mt,.07,vt?6452611:3425866);let ce=nt?2:vt?6:4;for(let rt=0;rt<=ce;rt++)A(U+yt*(rt/ce-.5),1.95,Gt+.14,.065,Mt,.06,ze);if(A(U,2.32,Gt+.15,yt,.065,.06,ze),A(U-j/2+.16,1.85,z-.09,.34,3.7,.51,k),!vt&&v){let rt=P||O||X;rt&&A(U,.46,z,j,.92,.19,k);for(let Jt=rt?3:0;Jt<=4;Jt++)A(U,.14+Jt*.255,z,j,.052,.08,10790558);for(let Jt=0;Jt<4;Jt++)A(U+j*(Jt/4-.5),.61,z,.049,1.16,.055,8948869)}if(!v&&P){A(U,1.55,z,j-.3,2.93,.09,6774609);for(let rt=0;rt<13;rt++)A(U,.17+rt*.23,z+.07,j,.078,.12,k);for(let rt=0;rt<17;rt++)A(U+j*(rt/17-.5),1.55,z+.07,.068,2.91,.12,k)}}!v&&!I&&!X&&xe(a+(E?y*z/2:0),o+(E?0:y*z/2),E?z+.4:S,E?S:z+.4);continue}A(0,.55,.03,S,.95,.09,Fu);for(let k=0;k<g;k++){let z=(k+.5)*b-S/2;X&&v===0&&E&&y===-1&&z>S/2-4.5||(A(z,2.05,.06,b-.48,1.97,.12,ws),A(z,2.05,.14,.08,2,.07,ze),A(z,2.58,.14,b-.4,.065,.07,ze),A(z-b/2,1.8,.18,.31,3.6,.38,di),A(z,1.05,.18,b-.35,.15,.4,ze))}}}let u=t===235||t===463,d=t===242?12897460:t===234?9937562:u?10855324:12368561;if(x(t-1,e-1,i+1,s+1,.1,.3,d),w(t,e,i,s,u?.52:t===365?.43:.73),t===387&&m(453,66,466,82,2.1),t===235&&m(239,310,263,336,2.65),t===234&&m(239,155,260,170,2.55),t===242&&(x(341,66,364,149,.32,.13,6789515),x(344,80,354,91,.64,.55,13883588),x(344,98,354,108,.64,.55,13883588)),t===234&&x(236,290,282,302,.37,.22,7903370),t===365&&(m(388,96,399,122,2.55),m(526,97,536,127,2.35),x(366,101,385,137,.42,.35,10001301)),t===560&&m(565,130,598,148,2.65),t===562){m(567,155,588,173,2.6),m(566,274,593,292,2.75),x(561,294,600,302,.03,.42,Ee);for(let v=1;v<=3;v++){x(562,294,600,301,v*3.7-h,.23,Ee);for(let T of[562,599])for(let y of[.95,1.17])x(T,294,T+.24,301,v*3.7-h+y,.06,rn)}}if(t===547){m(552,316,576,341,2.85),x(548,302,599,313,.45,.4,15066068),x(582,321,598,345,.34,.18,8489342),x(601,351,644,363,-h/2,h,12237228),x(600,351,645,364,.1,.3,8885622),w(601,351,644,363,.52),xe(Le(622.5),Ne(357),43*He,12*He),x(601,302,619,351,.31,.09,8426855);for(let v=0;v<4;v++){x(601,362.9,644,363.3,2+3.7*v-h,1.67,ws),x(601,363,644,364,3.4+3.7*v-h,.23,Ee);for(let T=601;T<644;T+=4)x(T,363,T+.34,363.7,2+3.7*v-h,1.85,ze)}x(601,281,641,301,-h/2,h,11908782),x(600,280,642,301,.1,.3,d),w(601,281,641,301,.62),xe(Le(621),Ne(291),40*He,20*He);for(let v=0;v<4;v++){$(Le(641),v*3.7+2,Ne(291),.14,1.85,6.4,ws);for(let T=0;T<8;T++)$(Le(641)+.1,v*3.7+2,Ne(291)+(T-3.5)*.9,.21,2,.09,ze);$(Le(641),v*3.7+3.48,Ne(291),.85,.25,7.5,Ee)}}let p={387:[[421,65,449,82,2,1],[488,65,536,84,3,1]],235:[[270,314,388,336,3,1]],463:[[469,320,526,338,1,2]],234:[[237,176,279,286,1,5]],242:[[246,76,337,124,4,3]],365:[[414,99,525,130,2,2]],560:[[564,83,619,126,4,1]],562:[[568,184,594,264,2,6]],601:[[603,157,643,197,1,1]],547:[[604,284,635,299,2,1],[619,306,636,360,1,2]]};for(let[v,T,y,E,S,g]of p[t]||[]){let b=u?1.55:t===234?.98:.5;for(let X=0;X<S;X++){let L=Le(v+(X+.5)*(y-v)/S);for(let q of[-1,1]){let Y=L+q*(y-v)*He/S*.38;$(Y,h+b+.02,Ne((E+T)/2),.13,.16,(E-T)*He-.55,rn);for(let Z=0;Z<=g;Z++)$(Y,h+.125+b/2,Ne(T+(E-T)*Z/g)-.42*(2*Z/g-1),.12,b-.25,.12,rn)}}let A=(y-v)*He/S,P=(E-T)*He/g,I=Math.ceil(A/1.7),O=Math.ceil(P/2.2);for(let X=0;X<S;X++)for(let L=0;L<g;L++)for(let q=0;q<I;q++)for(let Y=0;Y<O;Y++)$(Le(v)+(X+(q+.5)/I)*A,h+b+.19,Ne(T)+(L+(Y+.5)/O)*P,(A-.48)/I-.035,.23,(P-.48)/O-.035,Av)}}var Dp=[[618,128,642,153,3.2],[361,86,388,95,10.9],[539,88,561,99,10.9],[603,199,616,268,3.32],[557,298,597,315,15.85]];for(let[n,t,e,i,s]of Dp){let r=(e-n)*He,a=(i-t)*He,o=Le((n+e)/2),l=Ne((t+i)/2);$(o,s,l,r,.23,a,s>10?14210505:12106408);for(let c of[-1,1]){if($(o,s-.16,l+c*a/2,r,.19,.13,rn),s>10)continue;let h=Math.ceil(Math.max(r,a)/5);for(let f=0;f<=h;f++){let u=o+(r>a?f/h-.5:c*.43)*r,d=l+(r>a?c*.43:f/h-.5)*a;$(u,s/2,d,.22,s,.22,sn),xe(u,d,.22,.22)}}}function Yr(n,t,e,i,s,r,a,o){$(0,0,0,1,1,1,o),Cn.get(_i).at(-1)[0].makeRotationZ(Math.atan2(i-e,t-n)).scale(new N(Math.hypot(t-n,i-e),r,a)).setPosition((n+t)/2,(e+i)/2,s)}var Ac=Le(364),Xu=Le(440);Yr(Ac,Xu,2.76,3.55,-26.25,.24,2.32,Ee);for(let n of[.18,.47,.77,1.05])Yr(Ac,Xu,2.76+n,3.55+n,-25.12,.052,.07,rn);for(let n=0;n<=16;n++){let t=Ac+(Xu-Ac)*n/16,e=2.76+.79*n/16;$(t,e+.55,-25.12,.058,1.09,.065,rn),n%4===0&&($(t,e/2,-25.36,.25,e,.25,Ee),xe(t,-25.36,.25,.25))}function Np(n,t,e,i,s){for(let r=1;r<=s;r++){let a=3.7*r-.15;if($(n,a,t,e,.3,i,Ee),r!==s)for(let o of[-1,1])$(n,a+.57,t+o*i/2,e,.85,.15,di),$(n,a+1.15,t+o*i/2,e,.055,.065,rn)}for(let r of[-1,1])for(let a of[-1,1]){let o=n+r*(e/2-.16),l=t+a*(i/2-.16);$(o,s*1.85,l,.31,s*3.7,.31,Ee),xe(o,l,.31,.31)}}Np(Le(580),Ne(297.5),37*He,7*He,4);Np(Le(465),Ne(92),5.9,1.53,4);$(Le(465),14.96,Ne(92),6.35,.31,2.38,sn);for(let n of[70.4,75.5]){$(n,3.15,55.25,4.8,.18,9.7,11645867);for(let t=0;t<5;t++)$(n,3.27,51.4+t*1.91,4.5,.085,1.75,9738389);for(let t of[-1,1])for(let e of[-1,1])$(n+t*2,1.55,55.25+e*4.55,.17,3.1,.17,rn),xe(n+t*2,55.25+e*4.55,.17,.17)}var pn=Le(435);function Et(n,t,e,i,s,r,a){$(pn+n,t,e,i,s,r,a)}function tr(n,t,e,i,s,r,a){let o=document.createElement("canvas");o.width=1024,o.height=256,n.length===1&&(o.width=256);let l=o.getContext("2d");l.fillStyle=a,l.font='bold 216px "Kaiti TC",serif',l.textAlign="center",Array.from(n).forEach((f,u)=>l.fillText(f,(u+.5)*o.width/n.length,206));let c=new Be(o);c.colorSpace=ve;let h=new we(new ln(s,r),new Nn({map:c,transparent:!0}));h.position.set(pn+t,e,i),dn.add(h)}var fo=Le(644),Zr=Ne(363),Ou=5397350,Up=14207923;function qe(n,t,e,i,s,r,a){$(fo+n,t,Zr+e,i,s,r,a)}qe(-7.9,7.68,.47,16.1,15.36,.76,10920859);for(let n of[-13.1,-3.1]){for(let t=0;t<4;t++){let e=3.7*t+2;qe(n,e,.9,5.14,2.08,.14,5069664);for(let i=-3;i<=3;i++)qe(n+i*.78,e,1.01,.048,2.08,.1,12499888);for(let i=0;i<3;i++)qe(n,e-.93+i*.16,1.12,5.1,.035,.08,Ou);qe(n,e+.57,1.04,5.1,.065,.1,Ee)}for(let t=-2;t<=2;t++)qe(n+t*1.28,7.42,1.08,.15,14.84,.52,Ou)}for(let n of[-15.72,-10.3,-6,-.38])qe(n,7.72,1.04,.53,15.44,.85,9474188);qe(-8.15,7.6,1.01,3.78,15.2,.41,Up);qe(-8,15.21,1.03,16.55,.59,1,10986910);for(let n=0;n<4;n++){let t=fo-8.15-pn,e=11.1-n*1.85;tr("\u5BB6\u9F4A\u9AD8\u4E2D"[n],t+.045,e-.05,Zr+1.25,1.42,1.42,"#60482a"),tr("\u5BB6\u9F4A\u9AD8\u4E2D"[n],t,e,Zr+1.27,1.42,1.42,"#d5ac55")}tr("\u25BD",fo-8.15-pn,13.52,Zr+1.26,1.66,1.55,"#886d32");tr("Chia Chi",fo-8.15-pn,12.66,Zr+1.28,1.87,.38,"#886d32");xe(fo-8,Zr+.72,16,1.5);for(let n=0;n<4;n++){let t=2+3.7*n;qe(.19,t,-1.98,.28,2.08,4.46,6583162),qe(.28,t+.51,-1.98,.25,.064,4.52,Ee),qe(.17,t+1.49,-1.98,.36,.74,4.54,Up);for(let e=0;e<3;e++)qe(.46,t-.91+e*.15,-1.98,.065,.042,4.45,Ou)}for(let n=0;n<=5;n++)qe(.44,7.56,.29-n*.905,.72,15.12,.17,7830912);qe(.26,15.14,-1.8,1,.58,5.72,10986910);for(let n=0;n<4;n++)qe(-8.15,11.1-n*1.85,1.223,3.62,.022,.016,11838087);for(let n of[-25,-22])qe(n,8.77,-4.85,.48,17.54,.51,sn),qe(n,16.15,-8.3,.44,.46,7.4,sn);for(let n=0;n<30;n++)qe(-23.5,6+n*.36,-4.57,2.66,.13,.37,Ee);qe(-23.5,17.03,-4.87,3.45,.44,.52,sn);for(let n=0;n<4;n++){let t=3.7*n;qe(-30.4,t+3.36,-4.09,10.2,.47,1.42,sn),qe(-30.4,t+.54,-4.24,10.15,1.05,.49,11905944);for(let e of[-28,-32.5]){qe(e,t+1.3,-3.82,1.08,.73,.55,ze);for(let i=0;i<5;i++)qe(e,t+1.05+i*.12,-3.52,.81,.045,.06,rn)}qe(-30.4,t+2,-4.28,10.1,1.65,.35,ws);for(let e=0;e<12;e++)qe(-35+e*.84,t+2,-4.05,.064,1.7,.12,rn)}Et(-9,9.4,41,18,3.6,20,sn);Et(-6,14.8,40,12,7.2,17,sn);Et(-3,19,42,6,7,8,Ee);for(let n=0;n<7;n++)Et(-3,22.5+n*.12,42,5.8,.08,7.8,rn);for(let n of[-12,-6,-1.25,10])Et(n,4,50,.65,8,1,Ee),xe(pn+n,50,.65,1);for(let n of[3.45,7.45])Et(-6,n,40,12,.4,19,Ee);Et(-9,8.9,51.05,18,2.6,.15,4605001);for(let n=0;n<7;n++)Et(-.3-n*2.88,8.9,51.2,.48,2.6,.38,sn);for(let n of[7.65,8.48,9.31,10.1,11.62])Et(-9,n,51.42,18.3,.18,1,Ee);Et(-9,10.87,51.3,18,1.38,.5,Ee);tr("\u5BB6\u9F4A\u9AD8\u4E2D",-7.6,10.86,51.63,8.3,1.31,"#342064");for(let n=0;n<17;n++)Et(-10.1+n*.59,11.96,50.86,.18,.19,2.67,11836533);for(let n of[7.65,8.48,9.31,10.1])Et(-9,n,51.84,18.35,.13,.42,13352356);for(let n of[-17.8,-12,-6,-.21])Et(n,8.91,51.54,.21,2.56,.62,Ee);for(let n=0;n<2;n++){Et(-8.5+n*2.22,12.63,49.8,1.28,.78,.68,ze);for(let t=0;t<6;t++)Et(-8.5+n*2.22,12.38+t*.09,50.16,1.06,.037,.05,rn)}for(let n=0;n<2;n++)Et(-6,13+n*3.7,48.55,11.6,2.6,.15,5592145),Et(-6,12+n*3.7,49,12,.95,1,sn);for(let n of[3.4,7.1,10.8,14.5]){Et(5,n,40,10,.35,17,8947593);for(let t=0;t<5;t++)Et(5,n+.2+t*.19,48.6,10,.042,.08,11185854)}var Fp=3679863;for(let n=0;n<=12;n++){let t=n*.82;Et(t,9.1,49,.095,11.55,.44,Fp);for(let e=1;e<=5&&n<12;e++)Et(t+.136*e,9.1,48.94,.016,11.55,.054,5259387)}for(let n of[3.4,7.1,10.8,14.5]){Et(4.93,n,49,9.92,.14,.46,Fp);for(let t=0;t<6;t++)Et(4.93,n+.2+t*.16,49.11,9.85,.029,.065,5260678)}for(let n of[3.4,7.1,10.8])for(let t=0;t<4;t++){let e=pn+t*2.46;Yr(e,e+1.23,n+1.85,n+3.7,48.68,.075,.09,8619926),Yr(e+1.23,e+2.46,n+3.7,n+1.85,48.68,.075,.09,8619926)}Et(10,8.8,49,.62,17.6,1.2,sn);Et(-7.8,10.45,32.6,8.4,20.9,4.8,sn);xe(pn-7.8,32.6,8.4,4.8);Et(-7.8,19.55,32.5,8.65,3.25,5.45,Ee);for(let n=0;n<5;n++){let t=1.81+n*3.48;Et(-3.57,t,32.54,.08,3.07,4.42,5656650);for(let e=0;e<18;e++)Et(-3.49,t-1.44+e*.16,32.54,.16,.075,4.48,Ee);for(let e=0;e<22;e++)Et(-3.49,t,30.32+e*.205,.18,3,.085,Ee);Et(-3.46,t-1.65,32.54,.22,.39,4.6,sn),Et(-7.8,t,30.1,7.66,3.07,.16,5656650);for(let e=0;e<18;e++)Et(-7.8,t-1.44+e*.16,29.96,7.77,.075,.23,Ee);for(let e=0;e<36;e++)Et(-11.56+e*.215,t,29.97,.085,3,.25,Ee);Et(-7.8,t-1.65,30,8.46,.39,.56,sn)}for(let n of[-11.79,-3.81])Et(n,8.9,29.94,.48,17.8,.65,Ee);for(let n of[18.65,20.15])for(let t of[-10.5,-9,-7.5])Et(t,n,29.74,.22,.82,.055,8030087),Et(t,n,29.71,.055,.82,.02,12697784);for(let n=0;n<=6;n++)Et(-12.05+n*1.42,21.63,29.83,.055,.9,.06,7830904);for(let n of[21.31,21.53,21.75,21.97])Et(-7.8,n,29.83,8.55,.045,.06,7830904);$(Le(282),9.1,Ne(304)-1.92,.11,18.2,.11,9791581);for(let n=1;n<18;n+=3.7)$(Le(282),n,Ne(304)-1.92,.22,.055,.2,6712680);var Op=7632013;for(let n of[3.55,7.25,10.95,14.65]){Et(3.3,n,31.2,14.1,.26,3.4,Op);for(let t=0;t<6;t++)Et(3.3,n+t*.18,29.42,13.8,.032,.055,10855866)}for(let n=0;n<=16;n++)Et(-3.5+n*.85,9.1,29.35,.092,11.6,.23,Op);for(let n=0;n<42;n++)Et(3.3,3.65+n*.27,29.36,13.6,.019,.04,9210021);for(let n of[-3.4,10])Et(n,7.45,29.55,.44,14.9,.56,sn),xe(pn+n,29.55,.44,.56);for(let n=0;n<4;n++){Et(4.6,3.15,33+n*4.5,10.7,.24,.38,Ee);for(let t of[1,7])Et(t,3.01,33+n*4.5,1.35,.06,.22,16775384)}Et(-9,5.53,49.5,5.38,3.27,.2,4800834);Et(-9,5.53,49.64,5.14,3.04,.1,2697011);Et(-6,3.63,49.64,12,.69,.59,sn);for(let n of[0,3.7]){Et(-4.7,n+1.68,43,5.7,3.36,.23,9996668);for(let t of[-.44,.44])Et(-5.4+t,n+1.23,43.18,.86,2.46,.13,2718326),Et(-5.4+t,n+1.65,43.27,.56,.87,.05,4281946),Et(-5.4+t*.32,n+1.05,43.33,.04,.34,.045,13684412);for(let t=0;t<14;t++)Et(-2.2,n+.12+t*.235,43.36,3.44,.099,.18,12102560);for(let t=0;t<=14;t++)Et(-3.86+t*.24,n+1.66,43.36,.099,3.31,.18,12102560);for(let t=0;t<13;t++)Et(-3.74+t*.24,n+1.67,43.29,.15,3.16,.04,3617844)}xe(pn-4,43.2,7.26,.57);for(let n=0;n<4;n++){let t=36.5+3.6*n;Et(-6,3.09,t,12,.36,.39,sn);for(let e of[-1.28,9.83])Et(e,1.65,t,.51,3.3,.53,Ee),Et(e,.17,t,.55,.34,.58,6841439),xe(pn+e,t,.55,.58)}Et(8.93,1.54,39,1.32,3.08,.34,Ee);xe(pn+8.93,39,1.32,.34);for(let n of[8.66,9.2])Et(n,1.41,39.21,.46,1.19,.12,11905698),Et(n,1.41,39.29,.37,.89,.06,11159616);Et(0,.013,39.5,22,.014,21.4,12369334);for(let n=-13;n<=13;n++)Et(.8*n,.022,39.5,.015,.004,21.38,8682870);for(let n=0;n<27;n++)Et(0,.022,28.9+.8*n,22,.004,.015,8682870);Et(4.4,3.14,40,7.2,.13,16,3682640);for(let n of[1,3.2,5.4,7.8])Et(n,3.02,40,.15,.16,16,4735069);for(let n=0;n<=20;n++)Et(4.4,3.04,32+n*.8,7.2,.12,.09,5064288);var As=pn+4.5,ns=37.8,qu=7.2;$(As,.12,ns,.78,.24,qu,3157808);for(let n of[ns-3.4,ns-1.7,ns,ns+1.7,ns+3.4])$(As,1.65,n,.12,3.05,.12,5326712),$(As,.27,n,.48,.06,.5,13809011);for(let n of[.75,2.22])$(As,n,ns,.12,.1,qu-.2,5326712);for(let n=0;n<8;n++){let t=ns-3.05+n*.87;$(As-.09,1.49,t,.07,1.25,.81,[2382923,4147558,6910593,10317139][n%4]),$(As-.14,1.49,t,.03,.88,.54,[14015698,13809308,13029579,14013126][n%4]);for(let e=0;e<3;e++)$(As-.16,1.71-e*.13,t,.02,.012,.35,8358274)}xe(As,ns,.78,qu);var zc=pn+7.4,kc=45.2,Cv=new oi(1,1,1,24);$(zc,.75,kc,.66,.07,.66,5202523,Cv);$(zc,.36,kc,.07,.72,.07,5399645);xe(zc,kc,1.32,1.32);for(let n=0;n<5;n++){let t=n*Math.PI*2/5,e=zc+Math.sin(t)*1.18,i=kc+Math.cos(t)*1.18;$(e,.45,i,.48,.06,.46,11315612),$(e,.74,i,.48,.52,.055,10986647),Cn.get(_i).at(-1)[0].makeRotationY(t).scale(new N(.48,.52,.055)).setPosition(e+Math.sin(t)*.2,.74,i+Math.cos(t)*.2);for(let r of[-.18,.18])for(let a of[-.16,.16])$(e+r,.22,i+a,.035,.44,.035,5661789);xe(e,i,.48,.46)}Et(0,.036,59.4,18,.024,2.18,9337192);for(let n=-9;n<9;n++){let t=59.4+(n%2?.43:-.43);Et(n+.5,.054,t,1.16,.012,.17,ze),Et(n,.054,59.4,.16,.012,1,ze),Et(n+.5,.055,118.8-t,.54,.012,.44,5394249)}for(let n=0;n<21;n++)Et(20+n*.86,9.2,51.4,.24,13.6,1.6,Ee);for(let n of[-1,1]){let t=n*10;Et(t,1.3,58,1.1,2.6,1.15,6512469),xe(pn+t,58,1.1,1.15),Et(t,2.97,58,.34,.55,.34,ze),Et(t,3.3,58,.52,.15,.52,rn),Et(n*41,.42,58,61,.84,.55,sn),xe(pn+n*41,58,61,.55);for(let e=0;e<128;e++)Et(n*(10.7+e*.47),1.33,58,.2,1.3,.32,Ee);Et(n*13.9,1.57,58,6.3,2,.65,3692886),Et(n*13.9,2.65,58,6.7,.15,1,rn);for(let e=0;e<6;e++)Et(n*(11.42+e),1.54,58.34,.83,1.35,.04,ze);for(let e=0;e<40;e++){let i=1.8+1.15*Math.cos(e/39*Math.PI/2)**2;Et(n*(2.2+e*.18),i/2,58,.048,i,.075,rn),Et(n*(2.2+e*.18),i,58,.19,.09,.12,rn)}for(let e of[.2,.62,1.73])Et(n*5.75,e,58,7.16,.065,.12,rn);xe(pn+n*5.75,58,7.16,.12),tr(n<0?"\u5BB6":"\u9F4A",n*3.4,1.3,58.11,1.43,1.25,"#f3d799")}function Bp(n,t,e,i,s){let r=vi-.85,a=vi+.85,o=Qs,l=ta,c=(h,f,u,d)=>{u>h&&d>f&&$((h+u)/2,e,(f+d)/2,u-h,i,d-f,s)};c(-n/2,-t/2,r,t/2),c(a,-t/2,n/2,t/2),c(r,-t/2,a,l),c(r,o,a,t/2)}Bp(650,650,-.15,.15,12569264);Bp(162,124,-.06,.11,13945785);for(let n=-80;n<81;n+=3)$(n,.002,0,.018,.003,124,10985362);for(let n=-60;n<61;n+=3)$(0,.002,n,162,.003,.018,10985362);Et(0,.012,56,25,.014,12,12156521);for(let n=-25;n<=25;n++)Et(n*.5,.022,56,.012,.005,12,Ee);for(let n=0;n<24;n++)Et(0,.023,50+n*.5,25,.005,.012,Ee);$(0,-.02,72,162,.04,20,5592404);for(let n=0;n<12;n++)Et(12,.026,63+n*1.5,5,.01,.66,ze);var Ui=document.createElement("canvas");Ui.width=2048;Ui.height=1024;var qt=Ui.getContext("2d"),po=91,Gc=42.6,js=-2,ao=7.2,mo=Gc/2,is=po/2-mo,ea=Ui.width/po,yi=Ui.height/Gc,Yu=6,Zu=1.03,zp=.11,mi=zp+Yu*Zu+.38,Bu=-46,kp=41,Jr=1024+(Bu-js)*ea,Vc=1024+(kp-js)*ea,Cc=[932,1302,1660];function Ju(n,t){let e=mo-t;n.beginPath(),n.moveTo(-is,-e),n.lineTo(is,-e),n.arc(is,0,e,-Math.PI/2,Math.PI/2),n.lineTo(-is,e),n.arc(-is,0,e,Math.PI/2,3*Math.PI/2),n.closePath()}function $u(n,t,e=!0){qt.save(),qt.translate(Ui.width/2,Ui.height/2),qt.scale(ea,yi),Ju(qt,n),qt.fillStyle=qt.strokeStyle=t,qt.lineWidth=.105,e?qt.fill():qt.stroke(),qt.restore()}function Rv(n,t){return Math.hypot(Math.max(0,Math.abs(n-1024)/ea-is),(t-512)/yi)}$u(0,"#b56152");$u(mi,"#ada990");qt.fillStyle="#b56152";qt.fillRect(Jr,1024-mi*yi,Vc-Jr,mi*yi);var Tp=137;function ss(){return(Tp=Tp*16807%2147483647)/2147483647}qt.save();qt.save();qt.translate(Ui.width/2,Ui.height/2);qt.scale(ea,yi);Ju(qt,mi);qt.restore();qt.clip();for(let n=0;n<120;n++){let t=ss()*2048,e=ss()*1024,i=22+ss()*65,s=qt.createRadialGradient(t,e,0,t,e,i);s.addColorStop(0,"rgba(92,125,70,.25)"),s.addColorStop(1,"rgba(92,125,70,0)"),qt.fillStyle=s,qt.fillRect(t-i,e-i,i*2,i*2)}for(let n=0;n<42e3;n++){let t=ss()*2048,e=ss()*1024;qt.fillStyle=n%2?"rgba(213,209,182,.35)":"rgba(87,116,69,.34)",qt.fillRect(t,e,2+ss()*3,1+ss()*2)}qt.restore();qt.strokeStyle="#fbf3da";qt.lineWidth=2;var Gp=[];for(let n of Cc){let t=n===Cc[2];for(let e of[-1,1]){let a=function(c,h,f,u){qt.beginPath(),qt.arc(0,c,h,f,u),qt.stroke()},i=t?512+e*43:528+e*314,s=t?e:-e;qt.save(),qt.translate(n,i),qt.scale(t?.8:1,s);let r=t?180:314;qt.fillStyle="#599672",qt.fillRect(-184,-26,368,r+26),qt.fillStyle="#be7160",qt.fillRect(-56,0,112,131),qt.strokeRect(-170,0,340,r),qt.strokeRect(-56,0,112,131),a(131,41,0,Math.PI*2),a(36,150,0,Math.PI);for(let c of[-1,1])qt.strokeRect(c*150,0,.5,36);t||(qt.fillRect(-40,314,80,1),a(314,41,Math.PI,Math.PI*2)),qt.restore();let o=js+(n-1024)*po/2048,l=ao+(i-512)*Gc/1024;Gp.push([o,l,s])}t||(qt.fillStyle="#af5649",qt.beginPath(),qt.arc(n,528,40,0,Math.PI*2),qt.fill(),qt.beginPath(),qt.moveTo(n-170,528),qt.lineTo(n+170,528),qt.stroke())}for(let n=0;n<95e3;n++){let t=ss()*2048,e=ss()*1024;(Rv(t,e)<mo-.08||t>Jr&&t<Vc&&e>1024-mi*yi)&&(qt.fillStyle=n%2?"#ffffff0c":"#0000000b",qt.fillRect(t,e,1,1))}var Pu=mo-mi+.18;qt.save();qt.translate(1024,512);qt.scale(ea,yi);qt.fillStyle="#98948c";for(let n of[-1,1]){for(let t=-is+1;t<is;t+=3.1)qt.fillRect(t-.29,n*Pu-.13,.58,.26);for(let t=0;t<15;t++){let e=(t+.5)*Math.PI/15-Math.PI/2;qt.save(),qt.translate(n*(is+Math.cos(e)*Pu),Math.sin(e)*Pu),qt.rotate(n*e),qt.fillRect(-.13,-.29,.26,.58),qt.restore()}}qt.restore();for(let n=0;n<=Yu;n++){let t=zp+n*Zu;$u(t,"#fff2dc",!1),qt.fillStyle="#fff2dc",qt.fillRect(Jr,1024-(t+.0525)*yi,Vc-Jr,.105*yi)}for(let n of[Jr+1,Vc-4])qt.fillRect(n,1024-(mi-.38)*yi,2.5,Zu*Yu*yi);var Ku=new Be(Ui);Ku.colorSpace=ve;Ku.anisotropy=8;var Pv=new li(.227,.023,8,30).rotateX(Math.PI/2),Iv=new li(.14,.006,6,24).rotateX(Math.PI/2),ju=new En;os.mats.set(ju,new tn({color:15200751,transparent:!0,opacity:.28,roughness:.3,metalness:.05,depthWrite:!1}));function Iu(n,t,e,i){let s=t.clone().sub(n);$(0,0,0,1,1,1,i),Cn.get(_i).at(-1)[0].compose(n.clone().lerp(t,.5),new Tn().setFromUnitVectors(new N(0,1,0),s.clone().normalize()),new N(e,s.length(),e))}for(let[n,t,e]of Gp){let r=t-e*.66,a=t+e*1.18,o=t+e*1.51;$(n,1.72,r,.16,3.44,.16,13093831),$(n,.78,r,.35,1.56,.35,2384789),$(n,3.36,t+e*.26,.1,.1,1.94,13093831),Iu(new N(n,2.45,r),new N(n,3.33,a),.07,13093831),Iu(new N(n,3.35,r),new N(n,2.93,a),.06,13093831),xe(n,r,.35,.35),$(n,3.48,a,1.82,1.08,.035,15200751,ju);for(let l of[-.91,.91])$(n+l,3.48,a,.055,1.13,.065,13093831);for(let l of[2.94,4.02])$(n,l,a,1.86,.055,.065,13093831);for(let l of[3.06,3.51])$(n,l,a+e*.04,.61,.04,.025,Fu);for(let l of[-.29,.29])$(n+l,3.285,a+e*.04,.04,.47,.025,Fu);$(n,3.05,o,1,1,1,13978916,Pv);for(let l=0;l<10;l++){let c=l*Math.PI*2/10;Iu(new N(n+Math.cos(c)*.22,3.04,o+Math.sin(c)*.22),new N(n+Math.cos(c)*.14,2.7,o+Math.sin(c)*.14),.012,13093831)}$(n,2.7,o,1,1,1,13093831,Iv)}var Rc=document.createElement("canvas");Rc.width=Rc.height=256;var Vp=Rc.getContext("2d"),Wr=Vp.createImageData(256,256),Lu=331;for(let n=0;n<Wr.data.length;n+=4){Lu=Lu*16807%2147483647;let t=112+Math.floor(Lu/2147483647*32);Wr.data[n]=Wr.data[n+1]=Wr.data[n+2]=t,Wr.data[n+3]=255}Vp.putImageData(Wr,0,0);var lo=new Be(Rc);lo.wrapS=lo.wrapT=Pn;lo.repeat.set(16,8);lo.anisotropy=4;var Hc=new we(new ln(po,Gc),new tn({map:Ku,bumpMap:lo,bumpScale:.003,roughness:.92,alphaTest:.5}));Hc.rotation.x=-Math.PI/2;Hc.position.set(js,.018,ao);Hc.receiveShadow=!0;dn.add(Hc);var Hp=[],Wp=[[5.4,.1],[5,.2],[4.6,.3],[4.2,.4],[3.8,.5],[3.4,.6]];function Pc(n,t,e,i,s,r){$(n,s/2,t,e,s,i,r),Hp.push([n,t,e/2,i/2,s])}function Lv(n,t){if(!Jn){let s=Oc(n,t);if(s!==null)return Xr-Math.min(24,Math.floor(s*24)+1)*(Xr-Es)/24;if(ei&&Vu(n,t))return Es}let e=kv(n,t);zv(n,t)&&(e=Math.max(e,1.129));for(let[s,r,a,o,l]of Hp)Math.abs(n-s)<=a&&Math.abs(t-r)<=o&&(e=Math.max(e,l));if(t>=nn)for(let[s,r]of Wp)Math.hypot(n-Wt,t-nn)<=s&&(e=Math.max(e,r));for(let s of[-1,1]){let r=Wt+s*12,a=Wt+s*4.1,o=(n-r)/(a-r);o>=0&&o<=1&&Math.abs(t-(nn-.8))<=.725&&(e=Math.max(e,Math.min(20,Math.floor(o*20)+1)*ke/20))}Jn&&Math.abs(n-Wt)<=ls&&t>=vn&&t<=nn-.1&&(e=Math.max(e,ke)),!Jn&&!ei&&lm(n,t)&&(e=Math.max(e,Xr));let i=Fc(n,t);return Jn&&i!==null&&(e=Math.max(e,ke+Math.min(20,Math.floor(i*20)+1)*3.7/20)),ti&&Gu(n,t)&&(e=Math.max(e,ke+3.7)),e}var Xp=9212044,Wc=12829882;$(Wt,9.25,nn-.42,24.5,3.55,.12,14803673);for(let n of[-1,1]){$(Wt+n*7.1,9.25,nn-.32,5.1,1.05,.08,6517888);for(let t of[-1.68,0,1.68])$(Wt+n*7.1+t,9.25,nn-.25,.055,1.08,.05,Wc)}for(let n of[-1,1]){$(Wt+n*2.7,1.65,nn-.35,2.8,3.3,.35,Xp),$(Wt+n*2.65,1.65,nn-.14,2.2,2.2,.08,3160891);for(let t of[-1,0,1])$(Wt+n*2.65+t,1.65,nn-.08,.06,2.2,.06,Wc)}$(Wt,3.14,nn-.11,8.15,.5,.12,Xp);tr("\u56DB\u7DAD\u6A13",Wt-pn,3.16,nn-.035,4.3,.45,"#c8a768");for(let n of[-1,1]){let t=Wt+n*4.1,e=Wt+n*12;Yr(e,t,.95,4.5,nn-.05,.055,.06,7831163);for(let i=0;i<20;i++){let s=(i+.5)/20,r=e+(t-e)*s,a=ke*(i+1)/20;$(r,a/2,nn-.8,Math.abs(e-t)/20+.002,a,1.45,Wc)}for(let i=0;i<9;i++){let s=i/8,r=e+(t-e)*s,a=ke*s;$(r,a+.53,nn-.05,.055,1.05,.06,7831163)}}var na=nn+.15,sr=Ye-12,Dv=na-sr,Nv=Wt-9,Uv=Wt+9,Qu=vi-.85,tf=vi+.85;function Xc(n,t,e,i){t>n&&e>i&&$((n+t)/2,Xr-.1,(e+i)/2,t-n,.2,e-i,12960956)}Xc(Nv,Qu,na,sr);Xc(tf,Uv,na,sr);Xc(Qu,tf,na,Qs);Xc(Qu,tf,ta,sr);for(let n of[-1,1])$(Wt+n*9,2.05,(na+sr)/2,.16,2.9,Dv,14342089),$(Wt+n*5.5,2.05,Ye+.05,7,2.9,.16,14342089);$(Wt,2.05,sr,18,2.9,.16,14342089);$(Wt,3.12,Ye+.05,4,.75,.16,14342089);for(let n=0;n<24;n++){let t=Xr-(n+1)*(Xr-Es)/24,e=Qs-(n+.5)*(Qs-ta)/24;$(vi,t-.06,e,1.6,.12,.405,12960956),$(vi,t+.09,e+.195,1.6,.18,.035,10264217)}Tv("B1 \u821E\u8E48\u30FB\u684C\u7403\uFF08\u793A\u610F\uFF09",vi,2.5,Qs+.15,3.2);var Mi=vn+.5,go=ta+.35,qc=(Mi+go)/2,Yc=go-Mi;$(Wt,Es-.1,qc,21,.2,Yc,12369334);$(Wt-5.2,Es+.045,qc,10.1,.05,Yc-.4,3423293);for(let n of[-1,1])$(Wt+n*10.5,-2,qc,.16,3.4,Yc,14342089);$(Wt,-2,Mi,21,3.4,.16,14342089);$(Wt,-.33,qc,21,.12,Yc,14934747);var Fv=vi-1,Ov=vi+1;for(let[n,t]of[[Wt-10.5,Fv],[Ov,Wt+10.5]])$((n+t)/2,-2,go,t-n,3.4,.16,14342089);$(vi,-.8,go,2,1,.16,14342089);$(Wt-5.2,-2.55,Mi+.15,10.1,2.2,.08,9411481);for(let n=Wt-10;n<Wt;n+=2)$(n,-2.55,Mi+.22,.045,2.2,.06,7040619);for(let n of[-2.65,-2.4])$(Wt-5.2,n,Mi+.5,10,.045,.05,12832714);for(let n of[Wt+2.7,Wt+7])for(let t of[Mi+3.8,Mi+9]){$(n,Es+.76,t,1.53,.08,2.74,4415352),$(n,Es+.9,t,1.5,.16,.025,5663593);for(let e of[-1,1])for(let i of[-1,1])$(n+e*.58,Es+.36,t+i*1.05,.06,.72,.06,5663593);Lp.push([n,t,.765,1.37])}for(let n of[-5,5])for(let t of[Mi+4,Mi+10]){let e=new Or(16774628,2,8,2);e.position.set(Wt+n,-1.9,t),dn.add(e)}$(Wt,ke-.1,nn-1.45,8.4,.2,2.9,Wc);var Di=7.3,Ic=2.25,qp=Ye+.05,Lc=document.createElement("canvas");Lc.width=Lc.height=512;var Dc=Lc.getContext("2d");Dc.fillStyle="#aaa9a3";Dc.fillRect(0,0,512,512);var Du=271;function wp(){return Du=Du*16807%2147483647,Du/2147483647}for(let n=0;n<3e4;n++){let t=wp()*512,e=wp()*512;Dc.fillStyle=n%2?"rgba(73,74,71,.12)":"rgba(245,244,233,.18)",Dc.fillRect(t,e,1,1)}var er=new Be(Lc);er.colorSpace=ve;er.wrapS=er.wrapT=Pn;er.repeat.set(ls*2/4,(Ye-vn)/4);er.anisotropy=4;var Zc=new we(new ln(ls*2,Ye-vn),new tn({map:er,bumpMap:er,bumpScale:.004,roughness:.95}));Zc.rotation.x=-Math.PI/2;Zc.position.set(Wt,ke+.006,ir);Zc.receiveShadow=!0;dn.add(Zc);for(let n of[-1,1]){let t=ls-Ic;$(Wt+n*(Ic+t/2),ke+Di/2,qp,t,Di,.18,14342089),n>0&&$(Wt+n*ls,ke+Di/2,ir,.18,Di,Ye-vn,14342089)}$(Wt,ke+(Di+2.9)/2,qp,Ic*2,Di-2.9,.18,14342089);$(Wt,ke+Di/2,vn,ls*2,Di,.18,14342089);$(Wt,ke+Di,ir,ls*2,.16,Ye-vn,14934747);var xo=Wt-ls,Jc=Ye-vn;$(xo,ke+2,ir,.18,4,Jc,14342089);$(xo,ke+6.75,ir,.18,1.1,Jc,14342089);$(xo,ke+5.25,ir,.08,1.95,Jc-.6,6517888);for(let n=vn+1;n<Ye;n+=2.1)$(xo+.07,ke+5.25,n,.08,2,.07,14209730);$(xo+.07,ke+5.25,ir,.08,.08,Jc-.6,14209730);var _o=Wt-10.35,$r=vn+.4,Kr=Ye-11.8;$(_o,ke+3.6,($r+Kr)/2,2.5,.2,Kr-$r,12095077);$(Wt-9.1,ke+4.55,($r+Kr)/2,.07,.07,Kr-$r,9324870);for(let n=$r+.4;n<Kr;n+=2)$(Wt-9.1,ke+4.08,n,.06,.95,.06,9324870);for(let n=0;n<20;n++){let t=(n+1)*3.7/20,e=Ye-4-(n+.5)*8/20;$(_o,ke+t/2,e,1.5,t,.405,12960956)}var Yp=vn+2.7;$(Wt,ke+.2,Yp,13,.4,5.4,12095077);$(Wt,ke+2.75,vn+.18,13,5.4,.16,7226690);$(Wt,ke+2.7,vn+.29,9.8,3.8,.08,2369575);for(let n of[-1,1])$(Wt+n*5.35,ke+2.7,vn+.35,.75,4.8,.14,7950655);Wu.push([Wt,Yp,6.6,2.7]);for(let n=0;n<11;n++){let t=vn+8+n*1.25;for(let e=-8;e<=8;e++){if(e===0)continue;let i=Wt+e*1.05;$(i,ke+.43,t,.72,.1,.6,11449776),$(i,ke+.77,t+.27,.72,.62,.08,11449776);for(let s of[-1,1])for(let r of[-.6,.6]){$(i+s*.28,ke+.25,t,.035,.61,.035,9410194);let a=Cn.get(_i)?.at(-1);a&&a[0].compose(new N(i+s*.28,ke+.25,t),new Tn().setFromAxisAngle(new N(1,0,0),r),new N(.035,.61,.035))}Wu.push([i,t,.5,.45])}}var ef=[];for(let n=Wt-9;n<=Wt+9;n+=4.5)for(let t=vn+5;t<Ye-2;t+=5)ef.push(new ye().makeScale(1.2,.05,.35).setPosition(n,ke+Di-.13,t));var nf=new Ji(_i,new tn({color:16775141,emissive:16773077,emissiveIntensity:.6}),ef.length);ef.forEach((n,t)=>nf.setMatrixAt(t,n));nf.instanceMatrix.needsUpdate=!0;dn.add(nf);for(let n of[-6,6])for(let t of[Ye-7,Ye-19]){let e=new Or(16774889,6,12,2);e.position.set(Wt+n,ke+4,t),dn.add(e)}var Bv=new oi(1,1,1,40,1,!1,-Math.PI/2,Math.PI);for(let[n,t]of Wp)$(Wt,t/2,nn,n,t,n,11184545,Bv);var $c=document.createElement("canvas");$c.width=512;$c.height=384;var Ze=$c.getContext("2d");Ze.fillStyle="#166b53";Ze.fillRect(0,0,512,384);Ze.strokeStyle="#d9ae61";Ze.lineWidth=23;for(let n=0;n<3;n++)Ze.beginPath(),Ze.moveTo(280,190+n*20),Ze.bezierCurveTo(370,130+n*15,425,80+n*20,512,65+n*33),Ze.stroke();Ze.fillStyle="#f4f0dc";Ze.beginPath();Ze.ellipse(223,189,82,74,-.38,0,Math.PI*2);Ze.fill();Ze.fillStyle="#cfa45d";Ze.beginPath();Ze.moveTo(198,173);Ze.quadraticCurveTo(254,112,330,125);Ze.quadraticCurveTo(290,196,217,210);Ze.closePath();Ze.fill();Ze.strokeStyle="#faf6de";Ze.lineWidth=18;Ze.beginPath();Ze.arc(222,185,94,.16,2.68);Ze.stroke();Ze.fillStyle="#f0e8d0";Ze.fillRect(0,360,512,24);var Zp=new Be($c);Zp.colorSpace=ve;var Jp=new we(new ln(4.1,3.05),new Nn({map:Zp}));Jp.position.set(Wt,7.35,nn-.15);dn.add(Jp);var Fi=Math.SQRT1_2,jr=43.25,Qr=-24.25,$p=[];function Kp(n,t){return[jr+(n-t)*Fi,Qr+(n+t)*Fi]}function zv(n,t){let e=(n-jr+t-Qr)*Fi,i=(t-Qr-n+jr)*Fi;return Math.abs(e)<4&&i>-6.8&&i<1.5||n>Le(560)&&n<Le(622)&&t>Ne(80)&&t<Ne(150)}function Re(n,t,e,i,s,r,a,o=0){let[l,c]=Kp(n,e),h=os.kind(a,i,s,r,_i);$(l,t,c,i,s,r,a,h);let f=Cn.get(h).at(-1);a===Kc&&f[1].multiplyScalar(1.65);let u=f[0];u.makeRotationY(-Math.PI/4).multiply(new ye().makeRotationX(o)),u.scale(new N(i,s,r)).setPosition(l,t,c)}function jp(n,t,e,i){let[s,r]=Kp(n,t);Bc.push([s,r,e/2+.34,i/2+.34,!0])}function Qp(n,t,e,i,s){Re(0,i/2,n,t,i,e,s),$p.push([n,t/2,e/2,i])}function kv(n,t){let e=(n-jr+t-Qr)*Fi,i=(t-Qr-n+jr)*Fi,s=0;for(let[r,a,o,l]of $p)Math.abs(e)<=a&&Math.abs(i-r)<=o&&(s=Math.max(s,l));return s}var Kc=16758037,co=14539471,nr=9410196;Re(0,8.95,-.25,12.6,11.7,.48,14342089);for(let n of[-1,1]){Re(n*4.15,1.55,-.25,4.3,3.1,.48,14342089),jp(n*4.15,-.5,4.3,1.16),Re(n*1.55,2.03,.205,1.15,1.87,.065,ws);for(let t of[1,1.55,2.1])Re(n*t,2.04,.262,.052,1.86,.06,co)}Re(0,3.29,.09,5.1,.18,.19,Kc);Re(0,2.94,.27,3.65,.05,.06,ze);for(let n of[-1,1]){if(Re(n*2.53,2.28,.24,.16,2.49,.49,Kc),n<0)Re(n*3.54,2.07,.05,1.22,1.99,.11,5852486),Re(n*3.54,2.38,.15,.98,.74,.07,ws);else{Re(n*3.54,2.17,.12,1.22,1.55,.08,ws);for(let t of[2.96,3.54,4.12])Re(t,2.17,.18,.055,1.58,.06,co);for(let t of[1.4,2.48,2.94])Re(3.54,t,.18,1.22,.055,.06,co)}Re(n*4.34,1.83,.17,.36,3.65,.47,di)}Re(0,3.19,.245,5.18,.49,.26,Kc);for(let n of[-1,1]){Re(n*2.04,2.03,.215,.38,1.85,.085,5069664);for(let t=0;t<6;t++)Re(n*2.04,1.45+t*.2,.27,.32,.025,.02,ze);Re(n*2.92,2.12,.17,.24,.42,.08,9120035),Re(n*2.92,2.12,.22,.14,.065,.02,ze)}for(let n=-2;n<=2;n++)Re(n*1.83,3.31,1.06,.7,.055,.13,16776163);var jc=document.createElement("canvas");jc.width=1024;jc.height=128;var Qc=jc.getContext("2d");Qc.fillStyle="#fffce8";Qc.font="600 82px Georgia,serif";Qc.textAlign="center";Qc.fillText("Y O U R   L I B R A R Y",512,92,982);var tm=new Be(jc);tm.colorSpace=ve;var sf=new we(new ln(3.56,.43),new Nn({map:tm,transparent:!0}));sf.rotation.y=-Math.PI/4;sf.position.set(jr-.39*Fi,3.2,Qr+.39*Fi);dn.add(sf);for(let n=1;n<=4;n++){let t=n*3.7;Re(0,t-.15,.84,11.8,.3,2.02,di),Re(0,t-.36,1.7,11.85,.13,.22,sn),Re(0,t-.33,.42,9.4,.045,.06,7501423),Re(0,t-.34,1.12,7.8,.035,.09,16117983);for(let e of[-3.8,3.8])Re(e,t-.41,.85,.15,.21,1.75,di);if(n===4)break;Re(0,t+1.93,.07,8,1.65,.14,ws);for(let e=-5;e<=5;e++)Re(e*.79,t+1.93,.16,.06,1.68,.06,ze);Re(0,t+.44,1.75,10.52,.9,.19,14342089);for(let e=0;e<3;e++)Re(0,t+.94+e*.14,1.76,10.5,.04,.052,nr);for(let e=-6;e<=6;e++)Re(e*.84,t+1.05,1.76,.046,.46,.06,rn);for(let e of[-1,1])Re(e*4.81,t+.47,1.7,.34,.96,.26,Ee),Re(e*4.33,t-.19,.88,.23,.49,1.82,Ee);for(let e of[-3.8,3.8])Re(e,t+1.84,.42,.28,3.68,.37,di)}var em=.125,so=.33,rf=1.125;$(33.9,.011,-19.8,21.8,.014,10.2,11776683);$((Le(560)+Le(622))/2,1.029,(Ne(80)+Ne(150))/2,62*He-.22,.2,70*He-.22,12960956);Re(0,1.029,-3.25,8,.2,6.5,12960956);for(let n of[51,56,61,66])for(let t of[-46,-40,-34,-28])$(n,3.35,t,1.15,.035,.28,16775398);for(let n of[54,59,64]){$(n,2.13,-38,.08,2,10,9993827),xe(n,-38,.65,10);for(let e of[-1,1])$(n,2.13,-38+e*4.95,.75,2,.08,9993827);for(let e=0;e<5;e++){$(n,1.38+e*.39,-38,.75,.06,10,12757646);for(let i=0;i<20;i++)for(let s of[-1,1])$(n+s*.19,1.57+e*.39,-38-4.7+i*.48,.28,.29,.37,[7571844,9072485,11836800,9016992][(i+e)%4])}}$(53,1.52,-29.9,2.4,.78,.9,10782569);xe(53,-29.9,2.4,.9);for(let n=0;n<9;n++){let t=(8.5-n)*so,e=(n+1)*em;Pc(8.7,-26.5+t,65.4,so+.001,e,8619393),Pc(47-t,2.1,so+.001,48.2,e,8619393);let i=1.5+t,s=9.7-.82*i;Qp(i,s,so+.003,e+.004,8619393),Re(0,e+.009,i+.128,s,.011,.044,14538440),$(8.7,e+.005,-26.36+t,65.4,.012,.04,co),$(46.86-t,e+.005,2.1,.04,.012,48.2,co)}Qp(.75,10.55,1.51,rf+.004,12960956);Pc(10,-27.62,68,2.27,rf,sn);Pc(47.84,1,1.68,51,rf,sn);for(let n of[-1.55,1.55]){for(let t=0;t<4;t++)Re(n,1.57-t*.375,1.45+t*.99,.056,.98,.056,nr);for(let t of[1.45,1.7,1.95])Re(n,t-.54,2.93,.057,.057,3.35,nr,Math.atan(em/so));jp(n,2.9,.06,3.1)}for(let n of[21,37.35]){for(let t=0;t<4;t++)$(n,.51+t*.36,-23.61-t*.96,.057,.97,.057,nr);for(let t of[.45,.72,.96])$(n,0,0,1,1,1,nr),Cn.get(_i).at(-1)[0].makeRotationX(.355).scale(new N(.055,.055,3.25)).setPosition(n,t+.565,-25.07);xe(n,-25.07,.06,3.07)}for(let n of[-11,3,17]){for(let t=0;t<4;t++)$(44.12+t*.96,.51+t*.36,n,.057,.97,.057,nr);for(let t of[.45,.72,.96])Yr(44.06,47.1,t,t+1.13,n,.054,.054,nr);xe(45.58,n,3.08,.06)}var zu=3879470;for(let n of[39.25,42.5]){$(n,3.08,-12,.16,.18,8.4,zu);for(let t of[-16,-12,-8])$(n,1.52,t,.15,3.04,.15,zu),xe(n,t,.17,.17),$(n,.16,t,.27,.32,.27,14210507)}var Nu=[[24,-16.4],[28,-16.7],[32,-16.5],[36,-16],[39,-15.2],[41,-14.75]];for(let n=1;n<Nu.length;n++){let[t,e]=Nu[n-1],[i,s]=Nu[n],r=i-t,a=s-e;$((t+i)/2,.027,(e+s)/2,Math.hypot(r,a),.012,.13,11960181),Cn.get(_i).at(-1)[0].makeRotationY(-Math.atan2(a,r)).scale(new N(Math.hypot(r,a),.012,.13)).setPosition((t+i)/2,.027,(e+s)/2)}for(let n=0;n<21;n++)$(40.88,3.22,-16.35+n*.435,3.66,.09,.08,zu);for(let n of[-14,-10]){$(42.12,.47,n,.57,.12,2.84,5010304);for(let t of[-1,1])$(42.12,.21,n+t*1.1,.41,.42,.24,rn);xe(42.12,n,.57,2.84)}for(let n of[-18,-4,16,29])$(n,.55,-24.8,2.5,1.1,1.25,Ee),$(n,1.34,-24.8,2.35,.49,1.13,5472821),xe(n,-24.8,2.5,1.25);var Nc=31;function fn(){return(Nc=Nc*16807%2147483647)/2147483647}var Gv=new oi(.69,.72,.065,24),Vv=new li(.71,.047,6,28).rotateX(Math.PI/2);function af(n,t,e=9932414){$(n,.023,t,1,1,1,5785401,Gv),$(n,.062,t,1,1,1,e,Vv);for(let i=0;i<5;i++){let s=1.257*i+n;Ni(new N(n+.54*Math.sin(s),.05,t+.54*Math.cos(s)),new N(n,.45,t),.2)}}var nm=[];Cn.set(os.sprig,nm);var of=[];Cn.set(os.flower,of);for(let n=0;n<12;n++)for(let t=0;t<3;t++){let e=n*3+t,i=39.45+t*1.34+Math.sin(e*2.7)*.18,s=-16.4+n*.79+Math.cos(e*1.9)*.16,r=new ye().makeRotationFromEuler(new Wn(-1.18+t*.16,e*.71,Math.sin(e)*.15,"YXZ"));r.scale(new N(1.7+Math.sin(e*1.6)*.25,1.32,1)).setPosition(i,3.47+Math.sin(e*2.1)*.11,s),of.push([r,new re(16777215)])}for(let n=0;n<9;n++){let t=n%2?39.22:42.51,e=-15.9+n*.93,i=new ye().makeRotationY(n%2?Math.PI/2:-Math.PI/2);i.scale(new N(1.32,1.24,1)).setPosition(t,2.93+Math.sin(n*2.3)*.18,e),of.push([i,new re(16777215)])}function ho(n,t,e,i){for(let s=0;s<9;s++){let r=s*2.4+fn()*.68,a=fn()*1.8-.75,o=.62*i,l=i*(1.15+fn()*.66),c=new ye().makeRotationFromEuler(new Wn(-a,r,fn()*3,"YXZ"));c.scale(new N(l,l*.85,1)),c.setPosition(n+Math.sin(r)*o,t+a*o*.84,e+Math.cos(r)*o),nm.push([c,new re([7837264,9877856,5405516,7511113][s%4]).multiplyScalar(.9+a*.28)])}}function ku(n,t){let e=4.7+fn()*2.6;xe(n,t,.5,.5),af(n,t);let i=new N(n+.26,e*.48,t-.14);Ni(new N(n,0,t),i,.56);for(let s=0;s<10;s++){let r=s*2.4,a=s<7?1.6+fn()*.82:fn()*1.12,o=new N(n+a*Math.cos(r),e+fn()*1.4-a*.57,t+a*Math.sin(r)),l=i.clone().lerp(o,.57);l.y-=.48,Ni(i,l,.23),Ni(l,o,.13),ho(o.x,o.y,o.z,1.32+fn()*.75)}}for(let n=0;n<480;n++)fn();var Uu=new oi(.32,.5,1,8);function Ni(n,t,e){let i=t.clone().sub(n),s=new ye().compose(n.clone().lerp(t,.5),new Tn().setFromUnitVectors(new N(0,1,0),i.clone().normalize()),new N(e,i.length(),e));Cn.has(Uu)||Cn.set(Uu,[]),Cn.get(Uu).push([s,new re(6837062)])}var Hv=Nc;for(let[n,t]of[...[-3,5,12,19].map(e=>[43,e]),...[-29,-20,-12,0,9,18,26,32].map(e=>[e,-22])]){let e=9.6+fn()*2.55;xe(n,t,.62,.62),af(n,t),Ni(new N(n,0,t),new N(n,6,t),.64);for(let i=0;i<6;i++){let s=i*2.4+n*.6,r=new N(n+Math.cos(s)*(2+fn()*2.1),e+fn()*1.45,t+Math.sin(s)*(2.1+fn()*1.3)),a=new N(n+(r.x-n)*.52,6.9+fn(),t+(r.z-t)*.53);Ni(new N(n,4+fn()*2,t),a,.31),Ni(a,r,.22);let o=r.clone().add(new N(1.7*Math.sin(s),-.9,-1.7*Math.cos(s)));Ni(a,o,.124),ho(o.x,o.y,o.z,1.06),ho(r.x,r.y,r.z,1.2+fn()*.38)}}af(37.6,-13.85,11960181);xe(37.6,-13.85,.42,.42);Ni(new N(37.6,0,-13.85),new N(37.7,3.6,-13.85),.31);for(let n=0;n<8;n++){let t=37.7+1.42*Math.cos(n*2.4),e=-13.85+Math.sin(n*2.4)*1.3,i=4.4+fn()*1.55;Ni(new N(37.7,2.45,-13.85),new N(t,i,e),.11),ho(t,i,e,1.23)}Nc=Hv;for(let n=0;n<240;n++)fn();var im=[[-4.35,8.7],[12.6,15.8]];for(let[n,t]of im){if(xe(74,n,7,t),n>0)for(let e=0;e<3;e++)$(77,8.16,n+(e-1)*5.6,6.2,.16,5.43,14869974);for(let e=0;e<=3;e++){let i=e*2.65;if($(74,i+.12,n,7.35,.24,t+.25,e===3?9017995:12434353),e!==3){for(let s of[70.6,77.4]){for(let r=-2;r<=2;r++)$(s,i+1.4,n+r*(t-.26)/4,.22,2.65,.22,5794408);for(let r=0;r<5;r++)$(s,i+.4+r*.19,n,.09,.06,t,12174269)}for(let s of[-1,1])$(74,i+.68,n+s*t/2,7,.94,.16,11909295)}}}for(let n=-51;n<50;n+=9)n<-11&&n%3===0&&Math.abs(n+24)>5&&Math.abs(n-39)>5&&Math.abs(n-9)>5&&ku(73,n),Math.abs(n-5)>6&&ku(-76,n);for(let n=-60;n<65;n+=10)Math.abs(n)>15&&ku(n,55);for(let n of[-1,1])$(n*90,-.026,0,18,.05,162,6579300),$(n*90,.003,3,.1,.01,154,14993291),$(n*81,1,0,.32,2,116,n===1?12365456:11183773),xe(n*81,0,.32,116);for(let n=-56;n<58;n+=4){$(81.18,1,n,.1,2.1,.3,Ee);for(let t of[.37,1.64])$(81.19,t,n+2,.1,.11,3.42,Ee);for(let t of[.3,3.7])$(81.19,1,n+t,.1,1.34,.11,Ee)}$(0,-.025,-71,162,.045,18,6513506);$(0,.002,-71,162,.009,.1,14993291);$(-48,1,-59,65,2,.35,11183773);xe(-48,-59,65,.35);for(let n of[-18,-4,16,29])for(let t=-2;t<=2;t++)ho(n+t*.46,1.53,-24.8,.47);os.bakeContacts(Bc);var sm;for(let[n,t]of Cn){let e=new Ji(n,os.mats.get(n)||new tn,t.length);n===os.pane&&(sm=e),t.forEach(([i,s],r)=>{e.setMatrixAt(r,i),e.setColorAt(r,s)}),e.castShadow=n!==ju,e.receiveShadow=!0,dn.add(e)}os.capture(pi,dn,sm);var rm=document.querySelector("#mode"),me=document.querySelector("#map").getContext("2d"),gi=Sp(Tc,He),cs=document.querySelector("#building-picker"),Mn=document.querySelector("#floor-picker"),hs=!1,wc=document.querySelector("#floor-toggle"),Wv=document.querySelector("#floor-note");wc.onclick=()=>{let n=document.body.classList.toggle("floor-collapsed");wc.setAttribute("aria-expanded",String(!n)),wc.textContent=n?"\u5C55\u958B":"\u6536\u5408",wc.blur()};for(let[n,t]of gi.choices.entries())cs.add(new Option(t.name,n));function lf(){let n=gi.choices[+cs.value],t=n.floors,e=+Mn.value||1;Mn.replaceChildren();for(let r=n.basements||0;r>=1;r--){let a=(n.facilityUses||{})[-r],o=(n.historicalUses||{})[-r];Mn.add(new Option("B"+r+" \u5730\u4E0B\u6A13"+(a?"\uFF08"+a+"\u30FB\u5834\u9928\u8CC7\u6599\uFF09":o?"\uFF08"+o+"\u30FB\u820A\u5716\uFF09":(n.historicalBasements||[]).includes(r)?"\uFF08\u820A\u5716\uFF09":""),-r))}for(let r=1;r<=t;r++){let a=(n.facilityUses||{})[r],o=(n.historicalUses||{})[r],l=(n.schematicUses||{})[r];Mn.add(new Option(r+" \u6A13"+(a?"\uFF08"+a+"\u30FB\u5834\u9928\u8CC7\u6599\uFF09":o?"\uFF08"+o+"\u30FB\u820A\u5716\uFF09":l?"\uFF08"+l+"\u793A\u610F\uFF09":n.historical?"\uFF08\u820A\u5716\uFF09":""),r))}for(let r of n.historicalFloors||[])Mn.add(new Option(r+" \u6A13\uFF08\u820A\u5716\uFF09",r));let i=Math.max(t,...n.historicalFloors||[]),s=e<0?e>=-(n.basements||0)?e:1:Math.min(e,i);Mn.value=String(s),Mn.value||(Mn.value="1")}function ia(){let n=gi.choices[+cs.value],t=+Mn.value,e=(n.historicalUses||{})[t],i=(n.facilityUses||{})[t],s=n.historical||(t<0?(n.historicalBasements||[]).includes(-t):(n.historicalFloors||[]).includes(t)),r=(n.uses115||{})[t],a=(n.schematicUses||{})[t],o=n.name==="\u56DB\u7DAD\u6A13";Wv.textContent="\u5BA4\u5167\u8207\u6A13\u68AF\u70BA\u793A\u610F\u3002"+(i?"\u5834\u9928\u8CC7\u6599\u6A19\u793A"+i+"\uFF1B\u73FE\u6CC1\u5F85\u6838\u5C0D\u3002":e?"\u820A\u5716\u6A19\u793A"+e+"\uFF1B\u73FE\u6CC1\u5F85\u6838\u5C0D\u3002":s?"\u6B64\u6A13\u5C64\u4F9D\u820A\u5716\uFF0C\u73FE\u6CC1\u5F85\u6838\u5C0D\u3002":"")+(a?a+"\u4F4D\u7F6E\u53CA\u6A13\u5C64\u70BA\u793A\u610F\uFF0C\u73FE\u6CC1\u5F85\u6838\u5C0D\u3002":"")+(r?"115 \u5B78\u5E74\u5EA6\u5716\u6A19\u793A"+r+"\uFF1B\u623F\u9593\u4F4D\u7F6E\u70BA\u793A\u610F\u3002":"")+(o?" WASD \u6216\u65B9\u5411\u9375\u79FB\u52D5\uFF0C\u7A7A\u767D\u9375\u8DF3\u8E8D\uFF1B\u6CBF\u5BA4\u5167\u5916\u6A13\u68AF\u6B65\u884C\u4E0A\u4E0B\u3002":" WASD \u6216\u65B9\u5411\u9375\u79FB\u52D5\uFF0C\u7A7A\u767D\u9375\u8DF3\u8E8D\uFF1B\u8D70\u5ECA\u76E1\u982D\u53EF\u4E0A\u4E0B\u6A13\u3002")}function th(){vo(),gi.create(+cs.value,+Mn.value),ia(),pi.shadowMap.needsUpdate=!0,as=void 0}function eh(){return gi.choices[+cs.value].name==="\u56DB\u7DAD\u6A13"}function nh(){let n=+Mn.value;hs=!1,document.body.classList.remove("inside"),Jn=n>=2,ti=n===3,ei=n<0,On=ti?_o:ei?Wt+2:Wt,Bn=ti?Ye-13:ei?ta-2:Ye-1,es=0,uo=0,oo=0,vo(),un={},as=void 0,ia()}cs.onchange=()=>{lf(),hs?eh()?nh():th():ia(),cs.blur()};Mn.onchange=()=>{hs?eh()?nh():th():ia(),Mn.blur()};lf();ia();document.querySelector("#enter-floor").onclick=()=>{xi&&cf(),eh()?nh():(hs=!0,document.body.classList.add("inside"),un={},th()),document.querySelector("#enter-floor").blur()};document.querySelector("#exit-floor").onclick=()=>{hs=!1,document.body.classList.remove("inside"),vo(),un={},as=void 0,document.querySelector("#exit-floor").blur()};var oo=0,On=pn,Bn=77,es=0,uo=.27,xi=!1,fi,un={},Ep=1.5,Xv=14,qv=4,rs=0,Ks=0;function vo(){rs=0,Ks=0}function am(){xi||!hs&&oo||rs>0||Ks||(Ks=qv,as=void 0)}function Yv(n){!Ks&&!rs||(rs+=Ks*n,Ks-=Xv*n,rs<=0&&Ks<0&&vo())}var Js=new ks(-1,1,1,-1,.1,500);document.querySelector("#hint").textContent+="\u3000\xB7\u3000\u7A7A\u767D\u9375\u8DF3\u8E8D";var Ap=document.querySelector("#names"),Zv=[...Hu.map(([n,t,e,i,s,r])=>[n,Le((t+i)/2),r*3.7,Ne((e+s)/2)]),["\u6A5F\u8E0F\u8ECA\u505C\u8ECA\u68DA",74,8,7],["\u5716\u66F8\u9928\u5165\u53E3",30,1,-17]].map(([n,t,e,i])=>{let s=document.createElement("span");return s.textContent=n,s.className="tag",document.body.append(s),[s,new N(t,e,i)]});Ap.onclick=()=>{let n=document.body.classList.toggle("noNames");Ap.textContent=n?"\u986F\u793A\u6A13\u540D":"\u96B1\u85CF\u6A13\u540D"};var Cp=document.querySelector("#angle"),qr=!1;Cp.onclick=()=>{qr=!qr,Cp.textContent=qr?"\u5207\u63DB\u6B63\u4FEF\u8996":"\u5207\u63DB\u659C\u8996"};function cf(){vo(),xi=!xi,document.body.classList.toggle("air",xi),rm.textContent=xi?"\u56DE\u5230\u6B65\u884C":"\u9CE5\u77B0"}rm.onclick=cf;onkeydown=n=>{if(!n.target.matches("select,button")){if(n.code==="Space"){n.preventDefault(),n.repeat||am();return}un[n.code]=!0,n.code==="KeyM"&&!n.repeat&&!hs&&cf()}};onkeyup=n=>un[n.code]=!1;onblur=()=>{un={},fi=null};for(let n of document.querySelectorAll("#pad button"))n.onpointerdown=t=>{n.setPointerCapture(t.pointerId),un[n.dataset.k]=!0},n.onlostpointercapture=()=>un[n.dataset.k]=!1;document.querySelector("#jump").onpointerdown=n=>{n.preventDefault(),am()};var Uc=pi.domElement;Uc.onpointerdown=n=>{Uc.setPointerCapture(n.pointerId),fi=[n.clientX,n.clientY]};Uc.onlostpointercapture=()=>fi=null;Uc.onpointermove=n=>{fi&&hs?(gi.turn(n.clientX-fi[0],n.clientY-fi[1]),fi=[n.clientX,n.clientY],as=void 0):fi&&!xi&&(es-=(n.clientX-fi[0])*.005,uo=Ts.clamp(uo-(n.clientY-fi[1])*.005,-1.3,1.3),fi=[n.clientX,n.clientY])};function om(n,t){if(Math.abs(t-(nn-.8))>.725)return null;for(let e of[-1,1]){let i=(n-(Wt+e*12))/(-e*7.9);if(i>=0&&i<=1)return i}return null}function Fc(n,t){if(Math.abs(n-_o)>.7)return null;let e=(Ye-4-t)/8;return e>=0&&e<=1?e:null}function Gu(n,t){return Math.abs(n-_o)<.95&&t>$r+.25&&t<Kr+.2}function Oc(n,t){if(Math.abs(n-vi)>.7)return null;let e=(Qs-t)/(Qs-ta);return e>=0&&e<=1?e:null}function lm(n,t){return Math.abs(n-Wt)<8.7&&t>sr+.2&&t<na}function Vu(n,t){return Math.abs(n-Wt)<10.2&&t>Mi+.3&&t<go+.1}function $s(n){cs.value=String(Tc.findIndex(t=>t.name==="\u56DB\u7DAD\u6A13")),lf(),Mn.value=String(n),ia()}function Jv(){!Jn&&!ei&&Math.abs(On-Wt)<1&&Math.abs(Bn-(nn-.35))<.3&&(gi.choices[+cs.value].name!=="\u56DB\u7DAD\u6A13"||+Mn.value!=1)&&$s(1);let n=om(On,Bn);n!==null&&(!Jn&&n>=.96?(Jn=!0,$s(2)):Jn&&n<.85&&(Jn=!1,ti=!1,$s(1)));let t=Fc(On,Bn);Jn&&t!==null&&(!ti&&t>=.96?(ti=!0,$s(3)):ti&&t<.85&&(ti=!1,$s(2)));let e=Oc(On,Bn);!Jn&&e!==null&&(!ei&&e>=.96?(ei=!0,$s(-1)):ei&&e<.85&&(ei=!1,$s(1)))}function Rp(n,t){if(Math.abs(n)>=98||t<=-79||t>=81)return!1;if(Jn){let e=Fc(On,Bn),i=Fc(n,t),s=Math.abs(n-Wt)<ls-.3&&t>vn+.3&&t<Ye+.4,r=Math.abs(n-Wt)<4.3&&t>Ye-.8&&t<nn-.15;if(!s&&!r&&om(n,t)===null||ti&&!Gu(n,t)&&i===null||e!==null&&e>.04&&i===null&&!Gu(n,t)||!ti&&e===null&&i!==null&&i>.1||Math.abs(t-Ye)<.32&&Math.abs(n-Wt)>Ic-.3||!ti&&Wu.some(([a,o,l,c])=>Math.abs(n-a)<l+.27&&Math.abs(t-o)<c+.27))return!1}else{let e=Oc(On,Bn),i=Oc(n,t);if(ei){if(!Vu(n,t)&&i===null||Lp.some(([s,r,a,o])=>Math.abs(n-s)<a+.27&&Math.abs(t-r)<o+.27))return!1}else if(n>Le(242)&&n<Le(365)&&t>Ne(65)&&t<Ye&&!lm(n,t)&&i===null||Math.abs(t-(nn-.35))<.32&&Math.abs(n-Wt)>1.03&&Math.abs(n-Wt)<4.45||Math.abs(t-Ye)<.32&&Math.abs(n-Wt)>1.7&&Math.abs(n-Wt)<9.3)return!1;if(e!==null&&e>.04&&i===null&&!Vu(n,t)||!ei&&e===null&&i!==null&&i>.1)return!1}return!Bc.some(([e,i,s,r,a])=>a?Math.abs((n-e+t-i)*Fi)<s&&Math.abs((t-i-n+e)*Fi)<r:Math.abs(n-e)<s&&Math.abs(t-i)<r)}var Pp=performance.now(),as;function Ec(n){let t=Math.min(.075,(n-Pp)/1e3);Pp=n,Yv(Math.max(0,t));let e=+!!(un.KeyW||un.ArrowUp)-+!!(un.KeyS||un.ArrowDown),i=+!!(un.KeyD||un.ArrowRight)-+!!(un.KeyA||un.ArrowLeft),s=t*(un.ShiftLeft||un.ShiftRight?10:4.8)/Math.max(1,Math.hypot(e,i)),r=s*(i*Math.cos(es)-e*Math.sin(es)),a=s*(-e*Math.cos(es)-i*Math.sin(es));if(hs){if(e||i){let c=+Mn.value,h=gi.move(e,i,s);h!==void 0&&(Mn.value=String(h),eh()?nh():(th(),gi.arrive(h>c),un={}))}let l=[gi.state,rs,innerWidth,innerHeight].join(",");l!==as&&(as=l,gi.render(pi,Ep,rs)),requestAnimationFrame(Ec);return}let o=[On,Bn,es,uo,oo,xi,qr,rs,innerWidth,innerHeight].join(",");if((xi||!e&&!i)&&o===as){requestAnimationFrame(Ec);return}if(as=o,!xi)Rp(On+r,Bn)&&(On+=r),Rp(On,Bn+a)&&(Bn+=a),Jv(),(e||i)&&(oo=0),ro.position.set(On,oo||Ep+Lv(On,Bn)+rs,Bn),ro.rotation.set(uo,es,0,"YXZ");else{let l=Math.max(178/innerWidth,150/Math.max(1,innerHeight-94)),c=innerWidth*l/2,h=innerHeight*l/2;Object.assign(Js,{left:-c,right:c,top:h,bottom:-h}),Js.position.set(0,160,qr?83:4),Js.rotation.set(qr?-Math.atan2(160,79):-Math.PI/2,0,0),Js.updateProjectionMatrix(),Js.updateMatrixWorld();for(let[f,u]of Zv){let d=u.clone().project(Js);f.style.left=(1+d.x)*50+"%",f.style.top=(1-d.y)*50+"%"}}me.setTransform(.9,0,0,.9,104,80),me.clearRect(-116,-90,232,180),me.fillStyle="#93b89d";for(let[,l,c,h,f]of Hu)me.fillRect(Le(l),Ne(c),(h-l)*He,(f-c)*He);for(let[l,c,h,f]of Dp)me.fillRect(Le(l),Ne(c),(h-l)*He,(f-c)*He);me.fillRect(68,50.4,9.9,9.7),me.fillRect(Le(465)-3,Ne(90),6,1.6),me.fillStyle="#ffc447",me.beginPath(),me.moveTo(39,-28.7),me.lineTo(48,-28.7),me.lineTo(48,-19.7),me.fill(),me.fillStyle="#93b89d",me.fillRect(Le(601),Ne(281),43*He,82*He);for(let[l,c]of im)me.fillRect(70.5,l-c/2,7,c);me.strokeStyle="#eda482",me.save(),me.translate(js,ao),me.fillStyle=me.strokeStyle,me.fillRect(Bu-js,mo-mi,kp-Bu,mi),me.lineWidth=mi,Ju(me,mi/2),me.stroke(),me.restore(),me.strokeStyle="#b7e6cc",me.lineWidth=.7;for(let l of Cc){let c=js+(l-1024)*po/2048;if(l===Cc[2])for(let h of[-1,1])me.strokeRect(c-6,ao+h*2,12,h*7.4);else me.strokeRect(c-7.55,ao-12.4,15.1,26.1)}me.fillStyle="white",me.textAlign="center",me.font="10px sans-serif";for(let[l,c,h]of[["\u64CD\u5834",-30,9],["\u6821\u9580",2,62],["\u4FE1\u7FA9\u6A13",4,-30],["\u4EC1\u611B\u6A13",55,5],["\u5716\u66F8\u9928",33,-16],["\u5317 \u2191",68,-54]])me.fillText(l,c,h);me.translate(On,Bn),me.rotate(-es),me.beginPath(),me.moveTo(0,-8),me.lineTo(-5,5),me.lineTo(5,5),me.closePath(),me.fillStyle="#ffda55",me.fill(),pi.render(dn,xi?Js:ro),pi.shadowMap.autoUpdate&&(pi.shadowMap.autoUpdate=!1),requestAnimationFrame(Ec)}requestAnimationFrame(Ec)});$v();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
