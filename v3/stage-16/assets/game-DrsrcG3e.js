const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./opening-Dr0Dg1_W.js","./opening-Czcpmocz.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const Xf=""+new URL("JB-CTPu6--1.glb",import.meta.url).href,Dl=""+new URL("MikeMatch-BrWFRKZH.glb",import.meta.url).href,qf=""+new URL("Pint-BUICrCBr.glb",import.meta.url).href,jf="modulepreload",Yf=function(i,e){return new URL(i,e).href},Nl={},Kf=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let o=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));s=o(t.map(u=>{if(u=Yf(u,n),u in Nl)return;Nl[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const g=a[_];if(g.href===u&&(!h||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":jf,h||(p.as="script"),p.crossOrigin="",p.href=u,l&&p.setAttribute("nonce",l),document.head.appendChild(p),h)return new Promise((_,g)=>{p.addEventListener("load",_),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Zf="3.16";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qc="180",Ls={ROTATE:0,DOLLY:1,PAN:2},As={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},$f=0,Ul=1,Jf=2,el=1,Qf=2,ni=3,Xn=0,Vt=1,Zt=2,Ai=0,Ds=1,ec=2,Fl=3,Ol=4,ed=5,Xi=100,td=101,nd=102,id=103,sd=104,rd=200,od=201,ad=202,cd=203,tc=204,nc=205,ld=206,hd=207,ud=208,fd=209,dd=210,pd=211,md=212,gd=213,_d=214,ic=0,sc=1,rc=2,Fs=3,oc=4,ac=5,cc=6,lc=7,tl=0,xd=1,vd=2,Ri=0,yd=1,Md=2,bd=3,Sd=4,wd=5,Ed=6,Td=7,Bl="attached",Ad="detached",Au=300,Os=301,Bs=302,hc=303,uc=304,Xo=306,ci=1e3,wi=1001,Ro=1002,$t=1003,Ru=1004,cr=1005,tn=1006,vo=1007,Vn=1008,qn=1009,Cu=1010,Pu=1011,vr=1012,nl=1013,Zi=1014,In=1015,Pr=1016,il=1017,sl=1018,yr=1020,Iu=35902,Lu=35899,Du=1021,Nu=1022,Mn=1023,Mr=1026,br=1027,Ir=1028,rl=1029,Uu=1030,ol=1031,al=1033,yo=33776,Mo=33777,bo=33778,So=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,_c=37492,xc=37496,vc=37808,yc=37809,Mc=37810,bc=37811,Sc=37812,wc=37813,Ec=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Ic=37820,Lc=37821,Dc=36492,Nc=36494,Uc=36495,Fc=36283,Oc=36284,Bc=36285,kc=36286,Rd=2200,Cd=2201,Pd=2202,Sr=2300,wr=2301,na=2302,Rs=2400,Cs=2401,Co=2402,cl=2500,Id=2501,Ld=0,Fu=1,zc=2,Dd=3200,Nd=3201,qo=0,Ud=1,Si="",ut="srgb",Jt="srgb-linear",Po="linear",mt="srgb",ss=7680,kl=519,Fd=512,Od=513,Bd=514,Ou=515,kd=516,zd=517,Hd=518,Vd=519,Hc=35044,Gd=35048,zl="300 es",Gn=2e3,Io=2001;class Pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hl=1234567;const ur=Math.PI/180,ks=180/Math.PI;function Dn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zt[i&255]+zt[i>>8&255]+zt[i>>16&255]+zt[i>>24&255]+"-"+zt[e&255]+zt[e>>8&255]+"-"+zt[e>>16&15|64]+zt[e>>24&255]+"-"+zt[t&63|128]+zt[t>>8&255]+"-"+zt[t>>16&255]+zt[t>>24&255]+zt[n&255]+zt[n>>8&255]+zt[n>>16&255]+zt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function ll(i,e){return(i%e+e)%e}function Wd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xd(i,e,t){return i!==e?(t-i)/(e-i):0}function fr(i,e,t){return(1-t)*i+t*e}function qd(i,e,t,n){return fr(i,e,1-Math.exp(-t*n))}function jd(i,e=1){return e-Math.abs(ll(i,e*2)-e)}function Yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function $d(i,e){return i+Math.random()*(e-i)}function Jd(i){return i*(.5-Math.random())}function Qd(i){i!==void 0&&(Hl=i);let e=Hl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ep(i){return i*ur}function tp(i){return i*ks}function np(i){return(i&i-1)===0&&i!==0}function ip(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rp(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ze={DEG2RAD:ur,RAD2DEG:ks,generateUUID:Dn,clamp:Ze,euclideanModulo:ll,mapLinear:Wd,inverseLerp:Xd,lerp:fr,damp:qd,pingpong:jd,smoothstep:Yd,smootherstep:Kd,randInt:Zd,randFloat:$d,randFloatSpread:Jd,seededRandom:Qd,degToRad:ep,radToDeg:tp,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:sp,setQuaternionFromProperEuler:rp,normalize:dt,denormalize:Cn};class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(h!==_||c!==f||l!==d||u!==p){let g=1-a;const m=c*f+l*d+u*p+h*_,x=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const w=Math.sqrt(M),y=Math.atan2(w,m*x);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w}const v=a*x;if(c=c*g+f*v,l=l*g+d*v,u=u*g+p*v,h=h*g+_*v,g===1-a){const w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ia.copy(this).projectOnVector(e),this.sub(ia)}reflect(e){return this.sub(ia.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new L,Vl=new Ot;class Je{constructor(e,t,n,s,r,o,a,c,l){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],x=s[1],M=s[4],v=s[7],w=s[2],y=s[5],E=s[8];return r[0]=o*_+a*x+c*w,r[3]=o*g+a*M+c*y,r[6]=o*m+a*v+c*E,r[1]=l*_+u*x+h*w,r[4]=l*g+u*M+h*y,r[7]=l*m+u*v+h*E,r[2]=f*_+d*x+p*w,r[5]=f*g+d*M+p*y,r[8]=f*m+d*v+p*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sa.makeScale(e,t)),this}rotate(e){return this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new Je;function Bu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function op(){const i=Er("canvas");return i.style.display="block",i}const Gl={};function Tr(i){i in Gl||(Gl[i]=!0,console.warn(i))}function ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Wl=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xl=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){const i={enabled:!0,workingColorSpace:Jt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Jt]:{primaries:e,whitePoint:n,transfer:Po,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ut},outputColorSpaceConfig:{drawingBufferColorSpace:ut}},[ut]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Wl,fromXYZ:Xl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ut}}}),i}const it=cp();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let rs;class lp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rs===void 0&&(rs=Er("canvas")),rs.width=e.width,rs.height=e.height;const s=rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Er("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hp=0;class hl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ra(s[o].image)):r.push(ra(s[o]))}else r=ra(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let up=0;const oa=new L;class Lt extends Pi{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,n=wi,s=wi,r=tn,o=Vn,a=Mn,c=qn,l=Lt.DEFAULT_ANISOTROPY,u=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Dn(),this.name="",this.source=new hl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oa).x}get height(){return this.source.getSize(oa).y}get depth(){return this.source.getSize(oa).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Ro:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Ro:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Au;Lt.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,s=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,v=(d+1)/2,w=(m+1)/2,y=(u+f)/4,E=(h+_)/4,A=(p+g)/4;return M>v&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=y/n,r=E/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=y/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=E/r,s=A/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fp extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const s={width:e,height:t,depth:n.depth},r=new Lt(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new hl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends fp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ku extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends Lt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class li{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(e.matrixWorld),this.union(Br)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(js),kr.subVectors(this.max,js),os.subVectors(e.a,js),as.subVectors(e.b,js),cs.subVectors(e.c,js),di.subVectors(as,os),pi.subVectors(cs,as),Ni.subVectors(os,cs);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ni.z,Ni.y,di.z,0,-di.x,pi.z,0,-pi.x,Ni.z,0,-Ni.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ni.y,Ni.x,0];return!aa(t,os,as,cs,kr)||(t=[1,0,0,0,1,0,0,0,1],!aa(t,os,as,cs,kr))?!1:(zr.crossVectors(di,pi),t=[zr.x,zr.y,zr.z],aa(t,os,as,cs,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Kn=[new L,new L,new L,new L,new L,new L,new L,new L],wn=new L,Br=new li,os=new L,as=new L,cs=new L,di=new L,pi=new L,Ni=new L,js=new L,kr=new L,zr=new L,Ui=new L;function aa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ui.fromArray(i,r);const a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=e.dot(Ui),l=t.dot(Ui),u=n.dot(Ui);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const pp=new li,Ys=new L,ca=new L;class Nn{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):pp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);const t=Ys.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ca.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(ca)),this.expandByPoint(Ys.copy(e.center).sub(ca))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Zn=new L,la=new L,Hr=new L,mi=new L,ha=new L,Vr=new L,ua=new L;class Lr{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){la.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(la);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Hr),a=mi.dot(this.direction),c=-mi.dot(Hr),l=mi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(la).addScaledVector(Hr,f),d}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){ha.subVectors(t,e),Vr.subVectors(n,e),ua.crossVectors(ha,Vr);let o=this.direction.dot(ua),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,e);const c=a*this.direction.dot(Vr.crossVectors(mi,Vr));if(c<0)return null;const l=a*this.direction.dot(ha.cross(mi));if(l<0||c+l>o)return null;const u=-a*mi.dot(ua);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,p,_,g){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,_,g)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),o=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,p=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,p=l*u,_=l*h;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,p=l*u,_=l*h;t[0]=f-_*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*h,p=a*u,_=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mp,e,gp)}lookAt(e,t,n){const s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),gi.crossVectors(n,on),gi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),gi.crossVectors(n,on)),gi.normalize(),Gr.crossVectors(on,gi),s[0]=gi.x,s[4]=Gr.x,s[8]=on.x,s[1]=gi.y,s[5]=Gr.y,s[9]=on.y,s[2]=gi.z,s[6]=Gr.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],x=n[3],M=n[7],v=n[11],w=n[15],y=s[0],E=s[4],A=s[8],b=s[12],S=s[1],R=s[5],D=s[9],F=s[13],X=s[2],B=s[6],U=s[10],K=s[14],I=s[3],ee=s[7],j=s[11],oe=s[15];return r[0]=o*y+a*S+c*X+l*I,r[4]=o*E+a*R+c*B+l*ee,r[8]=o*A+a*D+c*U+l*j,r[12]=o*b+a*F+c*K+l*oe,r[1]=u*y+h*S+f*X+d*I,r[5]=u*E+h*R+f*B+d*ee,r[9]=u*A+h*D+f*U+d*j,r[13]=u*b+h*F+f*K+d*oe,r[2]=p*y+_*S+g*X+m*I,r[6]=p*E+_*R+g*B+m*ee,r[10]=p*A+_*D+g*U+m*j,r[14]=p*b+_*F+g*K+m*oe,r[3]=x*y+M*S+v*X+w*I,r[7]=x*E+M*R+v*B+w*ee,r[11]=x*A+M*D+v*U+w*j,r[15]=x*b+M*F+v*K+w*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+m*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],x=h*g*l-_*f*l+_*c*d-a*g*d-h*c*m+a*f*m,M=p*f*l-u*g*l-p*c*d+o*g*d+u*c*m-o*f*m,v=u*_*l-p*h*l+p*a*d-o*_*d-u*a*m+o*h*m,w=p*h*c-u*_*c-p*a*f+o*_*f+u*a*g-o*h*g,y=t*x+n*M+s*v+r*w;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/y;return e[0]=x*E,e[1]=(_*f*r-h*g*r-_*s*d+n*g*d+h*s*m-n*f*m)*E,e[2]=(a*g*r-_*c*r+_*s*l-n*g*l-a*s*m+n*c*m)*E,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*E,e[4]=M*E,e[5]=(u*g*r-p*f*r+p*s*d-t*g*d-u*s*m+t*f*m)*E,e[6]=(p*c*r-o*g*r-p*s*l+t*g*l+o*s*m-t*c*m)*E,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*d+t*c*d)*E,e[8]=v*E,e[9]=(p*h*r-u*_*r-p*n*d+t*_*d+u*n*m-t*h*m)*E,e[10]=(o*_*r-p*a*r+p*n*l-t*_*l-o*n*m+t*a*m)*E,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*E,e[12]=w*E,e[13]=(u*_*s-p*h*s+p*n*f-t*_*f-u*n*g+t*h*g)*E,e[14]=(p*a*s-o*_*s-p*n*c+t*_*c+o*n*g-t*a*g)*E,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*E,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,_=o*u,g=o*h,m=a*h,x=c*l,M=c*u,v=c*h,w=n.x,y=n.y,E=n.z;return s[0]=(1-(_+m))*w,s[1]=(d+v)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-v)*y,s[5]=(1-(f+m))*y,s[6]=(g+x)*y,s[7]=0,s[8]=(p+M)*E,s[9]=(g-x)*E,s[10]=(1-(f+_))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ls.set(s[0],s[1],s[2]).length();const o=ls.set(s[4],s[5],s[6]).length(),a=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],En.copy(this);const l=1/r,u=1/o,h=1/a;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=h,En.elements[9]*=h,En.elements[10]*=h,t.setFromRotationMatrix(En),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Gn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===Gn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Io)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Gn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s);let p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===Gn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Io)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ls=new L,En=new Xe,mp=new L(0,0,0),gp=new L(1,1,1),gi=new L,Gr=new L,on=new L,ql=new Xe,jl=new Ot;class bn{constructor(e=0,t=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jl.setFromEuler(this),this.setFromQuaternion(jl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class zu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _p=0;const Yl=new L,hs=new Ot,$n=new Xe,Wr=new L,Ks=new L,xp=new L,vp=new Ot,Kl=new L(1,0,0),Zl=new L(0,1,0),$l=new L(0,0,1),Jl={type:"added"},yp={type:"removed"},us={type:"childadded",child:null},fa={type:"childremoved",child:null};class rt extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rt.DEFAULT_UP.clone();const e=new L,t=new bn,n=new Ot,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Je}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(Kl,e)}rotateY(e){return this.rotateOnAxis(Zl,e)}rotateZ(e){return this.rotateOnAxis($l,e)}translateOnAxis(e,t){return Yl.copy(e).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kl,e)}translateY(e){return this.translateOnAxis(Zl,e)}translateZ(e){return this.translateOnAxis($l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Ks,Wr,this.up):$n.lookAt(Wr,Ks,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),hs.setFromRotationMatrix($n),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jl),us.child=e,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp),fa.child=e,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jl),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,xp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}rt.DEFAULT_UP=new L(0,1,0);rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new L,Jn=new L,da=new L,Qn=new L,fs=new L,ds=new L,Ql=new L,pa=new L,ma=new L,ga=new L,_a=new ct,xa=new ct,va=new ct;class yn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),Jn.subVectors(n,t),da.subVectors(e,t);const o=Tn.dot(Tn),a=Tn.dot(Jn),c=Tn.dot(da),l=Jn.dot(Jn),u=Jn.dot(da),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(o,Qn.y),c.addScaledVector(a,Qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return _a.setScalar(0),xa.setScalar(0),va.setScalar(0),_a.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,n),va.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(_a,r.x),o.addScaledVector(xa,r.y),o.addScaledVector(va,r.z),o}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),Jn.subVectors(e,t),Tn.cross(Jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Tn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;fs.subVectors(s,n),ds.subVectors(r,n),pa.subVectors(e,n);const c=fs.dot(pa),l=ds.dot(pa);if(c<=0&&l<=0)return t.copy(n);ma.subVectors(e,s);const u=fs.dot(ma),h=ds.dot(ma);if(u>=0&&h<=u)return t.copy(s);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(fs,o);ga.subVectors(e,r);const d=fs.dot(ga),p=ds.dot(ga);if(p>=0&&d<=p)return t.copy(r);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(ds,a);const g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Ql.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(Ql,a);const m=1/(g+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(fs,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function ya(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ce{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=ll(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ya(o,r,e+1/3),this.g=ya(o,r,e),this.b=ya(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ut){const n=Hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ut){return it.workingToColorSpace(Ht.copy(this),e),Math.round(Ze(Ht.r*255,0,255))*65536+Math.round(Ze(Ht.g*255,0,255))*256+Math.round(Ze(Ht.b*255,0,255))}getHexString(e=ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Ht.copy(this),t);const n=Ht.r,s=Ht.g,r=Ht.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=ut){it.workingToColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,s=Ht.b;return e!==ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(Xr);const n=fr(_i.h,Xr.h,t),s=fr(_i.s,Xr.s,t),r=fr(_i.l,Xr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Ce;Ce.NAMES=Hu;let Mp=0;class fn extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=Ds,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==nc&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class kt extends fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new L,qr=new Me;let bp=0;class Tt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hc&&(e.usage=this.usage),e}}class Vu extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gu extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ke extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Sp=0;const gn=new Xe,Ma=new rt,ps=new L,an=new li,Zs=new li,Ut=new L;class wt extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bu(e)?Gu:Vu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return Ma.lookAt(e),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(an.min,Zs.min),an.expandByPoint(Ut),Ut.addVectors(an.max,Zs.max),an.expandByPoint(Ut)):(an.expandByPoint(Zs.min),an.expandByPoint(Zs.max))}an.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ut.fromBufferAttribute(a,l),c&&(ps.fromBufferAttribute(e,l),Ut.add(ps)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new L,c[A]=new L;const l=new L,u=new L,h=new L,f=new Me,d=new Me,p=new Me,_=new L,g=new L;function m(A,b,S){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),p.sub(f);const R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(_.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(R),a[A].add(_),a[b].add(_),a[S].add(_),c[A].add(g),c[b].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,b=x.length;A<b;++A){const S=x[A],R=S.start,D=S.count;for(let F=R,X=R+D;F<X;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const M=new L,v=new L,w=new L,y=new L;function E(A){w.fromBufferAttribute(s,A),y.copy(w);const b=a[A];M.copy(b),M.sub(w.multiplyScalar(w.dot(b))).normalize(),v.crossVectors(y,b);const R=v.dot(c[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,R)}for(let A=0,b=x.length;A<b;++A){const S=x[A],R=S.start,D=S.count;for(let F=R,X=R+D;F<X;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new Tt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const eh=new Xe,Fi=new Lr,jr=new Nn,th=new L,Yr=new L,Kr=new L,Zr=new L,ba=new L,$r=new L,nh=new L,Jr=new L;class He extends rt{constructor(e=new wt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){$r.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(ba.fromBufferAttribute(h,e),o?$r.addScaledVector(ba,u):$r.addScaledVector(ba.sub(t),u))}t.add($r)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(jr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(jr,th)===null||Fi.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(eh),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,w=M;v<w;v+=3){const y=a.getX(v),E=a.getX(v+1),A=a.getX(v+2);s=Qr(this,m,e,n,l,u,h,y,E,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const x=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=Qr(this,o,e,n,l,u,h,x,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,w=M;v<w;v+=3){const y=v,E=v+1,A=v+2;s=Qr(this,m,e,n,l,u,h,y,E,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const x=g,M=g+1,v=g+2;s=Qr(this,o,e,n,l,u,h,x,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function wp(i,e,t,n,s,r,o,a){let c;if(e.side===Vt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Xn,a),c===null)return null;Jr.copy(a),Jr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:i}}function Qr(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Yr),i.getVertexPosition(c,Kr),i.getVertexPosition(l,Zr);const u=wp(i,e,t,n,Yr,Kr,Zr,nh);if(u){const h=new L;yn.getBarycoord(nh,Yr,Kr,Zr,h),s&&(u.uv=yn.getInterpolatedAttribute(s,a,c,l,h,new Me)),r&&(u.uv1=yn.getInterpolatedAttribute(r,a,c,l,h,new Me)),o&&(u.normal=yn.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};yn.getNormal(Yr,Kr,Zr,f.normal),u.face=f,u.barycoord=h}return u}class Mt extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function p(_,g,m,x,M,v,w,y,E,A,b){const S=v/E,R=w/A,D=v/2,F=w/2,X=y/2,B=E+1,U=A+1;let K=0,I=0;const ee=new L;for(let j=0;j<U;j++){const oe=j*R-F;for(let W=0;W<B;W++){const ue=W*S-D;ee[_]=ue*x,ee[g]=oe*M,ee[m]=X,l.push(ee.x,ee.y,ee.z),ee[_]=0,ee[g]=0,ee[m]=y>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(W/E),h.push(1-j/A),K+=1}}for(let j=0;j<A;j++)for(let oe=0;oe<E;oe++){const W=f+oe+B*j,ue=f+oe+B*(j+1),Ae=f+(oe+1)+B*(j+1),be=f+(oe+1)+B*j;c.push(W,ue,be),c.push(ue,Ae,be),I+=6}a.addGroup(d,I,b),d+=I,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function zs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=zs(i[t]);for(const s in n)e[s]=n[s]}return e}function Ep(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Tp={clone:zs,merge:qt};var Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Xu extends rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const xi=new L,ih=new Me,sh=new Me;class Kt extends Xu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,ih,sh),t.subVectors(sh,ih)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ur*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ms=-90,gs=1;class Cp extends rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Kt(ms,gs,e,t);s.layers=this.layers,this.add(s);const r=new Kt(ms,gs,e,t);r.layers=this.layers,this.add(r);const o=new Kt(ms,gs,e,t);o.layers=this.layers,this.add(o);const a=new Kt(ms,gs,e,t);a.layers=this.layers,this.add(a);const c=new Kt(ms,gs,e,t);c.layers=this.layers,this.add(c);const l=new Kt(ms,gs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class qu extends Lt{constructor(e=[],t=Os,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pp extends $i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mt(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Ai});r.uniforms.tEquirect.value=t;const o=new He(s,r),a=t.minFilter;return t.minFilter===Vn&&(t.minFilter=tn),new Cp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class $e extends rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ip={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class ul{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new ul(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Lp extends rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ju{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wt=new L;class Ar{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ar(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class fl extends fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let _s;const $s=new L,xs=new L,vs=new L,ys=new Me,Js=new Me,Yu=new Xe,eo=new L,Qs=new L,to=new L,rh=new Me,wa=new Me,oh=new Me;class Ku extends rt{constructor(e=new fl){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new wt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ju(t,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new Ar(n,3,0,!1)),_s.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=_s,this.material=e,this.center=new Me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),Yu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-vs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;no(eo.set(-.5,-.5,0),vs,o,xs,s,r),no(Qs.set(.5,-.5,0),vs,o,xs,s,r),no(to.set(.5,.5,0),vs,o,xs,s,r),rh.set(0,0),wa.set(1,0),oh.set(1,1);let a=e.ray.intersectTriangle(eo,Qs,to,!1,$s);if(a===null&&(no(Qs.set(-.5,.5,0),vs,o,xs,s,r),wa.set(0,1),a=e.ray.intersectTriangle(eo,to,Qs,!1,$s),a===null))return;const c=e.ray.origin.distanceTo($s);c<e.near||c>e.far||t.push({distance:c,point:$s.clone(),uv:yn.getInterpolation($s,eo,Qs,to,rh,wa,oh,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function no(i,e,t,n,s,r){ys.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Js.x=r*ys.x-s*ys.y,Js.y=s*ys.x+r*ys.y):Js.copy(ys),i.copy(e),i.x+=Js.x,i.y+=Js.y,i.applyMatrix4(Yu)}const ah=new L,ch=new ct,lh=new ct,Dp=new L,hh=new Xe,io=new L,Ea=new Nn,uh=new Xe,Ta=new Lr;class Np extends He{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bl,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new li),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingBox.expandByPoint(io)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,io),this.boundingSphere.expandByPoint(io)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ea.copy(this.boundingSphere),Ea.applyMatrix4(s),e.ray.intersectsSphere(Ea)!==!1&&(uh.copy(s).invert(),Ta.copy(e.ray).applyMatrix4(uh),!(this.boundingBox!==null&&Ta.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ta)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;ch.fromBufferAttribute(s.attributes.skinIndex,e),lh.fromBufferAttribute(s.attributes.skinWeight,e),ah.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=lh.getComponent(r);if(o!==0){const a=ch.getComponent(r);hh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Dp.copy(ah).applyMatrix4(hh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Zu extends rt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class jo extends Lt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=$t,u=$t,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const fh=new Xe,Up=new Xe;class dl{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Up;fh.multiplyMatrices(a,t[r]),fh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new dl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new jo(t,e,e,Mn,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Zu),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Rr extends Tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ms=new Xe,dh=new Xe,so=[],ph=new li,Fp=new Xe,er=new He,tr=new Nn;class dn extends He{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),ph.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(ph)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),tr.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),e.ray.intersectsSphere(tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),dh.multiplyMatrices(n,Ms),er.matrixWorld=dh,er.raycast(e,so);for(let o=0,a=so.length;o<a;o++){const c=so[o];c.instanceId=r,c.object=this,t.push(c)}so.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jo(new Float32Array(s*this.count),s,this.count,Ir,In));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Aa=new L,Op=new L,Bp=new Je;class bi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Aa.subVectors(n,t).cross(Op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Bp.getNormalMatrix(e),s=this.coplanarPoint(Aa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new Nn,kp=new Me(.5,.5),ro=new L;class Yo{constructor(e=new bi,t=new bi,n=new bi,s=new bi,r=new bi,o=new bi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){const s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],x=r[12],M=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-o,d-u,m-p,w-x).normalize(),s[1].setComponents(l+o,d+u,m+p,w+x).normalize(),s[2].setComponents(l+a,d+h,m+_,w+M).normalize(),s[3].setComponents(l-a,d-h,m-_,w-M).normalize(),n)s[4].setComponents(c,f,g,v).normalize(),s[5].setComponents(l-c,d-f,m-g,w-v).normalize();else if(s[4].setComponents(l-c,d-f,m-g,w-v).normalize(),t===Gn)s[5].setComponents(l+c,d+f,m+g,w+v).normalize();else if(t===Io)s[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);const t=kp.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ro.x=s.normal.x>0?e.max.x:e.min.x,ro.y=s.normal.y>0?e.max.y:e.min.y,ro.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $u extends fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Lo=new L,Do=new L,mh=new Xe,nr=new Lr,oo=new Nn,Ra=new L,gh=new L;class pl extends rt{constructor(e=new wt,t=new $u){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Lo.fromBufferAttribute(t,s-1),Do.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Lo.distanceTo(Do);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(s),oo.radius+=r,e.ray.intersectsSphere(oo)===!1)return;mh.copy(s).invert(),nr.copy(e.ray).applyMatrix4(mh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=l){const m=u.getX(_),x=u.getX(_+1),M=ao(this,e,nr,c,m,x,_);M&&t.push(M)}if(this.isLineLoop){const _=u.getX(p-1),g=u.getX(d),m=ao(this,e,nr,c,_,g,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=l){const m=ao(this,e,nr,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=ao(this,e,nr,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ao(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if(Lo.fromBufferAttribute(a,s),Do.fromBufferAttribute(a,r),t.distanceSqToSegment(Lo,Do,Ra,gh)>n)return;Ra.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ra);if(!(l<e.near||l>e.far))return{distance:l,point:gh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const _h=new L,xh=new L;class Ju extends pl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)_h.fromBufferAttribute(t,s),xh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_h.distanceTo(xh);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zp extends pl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Qu extends fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vh=new Xe,Vc=new Lr,co=new Nn,lo=new L;class Hp extends rt{constructor(e=new wt,t=new Qu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,e.ray.intersectsSphere(co)===!1)return;vh.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(vh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const g=l.getX(p);lo.fromBufferAttribute(h,g),yh(lo,g,c,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,_=d;p<_;p++)lo.fromBufferAttribute(h,p),yh(lo,p,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yh(i,e,t,n,s,r,o){const a=Vc.distanceSqToPoint(i);if(a<t){const c=new L;Vc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Bt extends Lt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ef extends Lt{constructor(e,t,n=Zi,s,r,o,a=$t,c=$t,l,u=Mr,h=1){if(u!==Mr&&u!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class tf extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Dr extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new L,u=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const d=n+h/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class At extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],d=[];let p=0;const _=[],g=n/2;let m=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function x(){const v=new L,w=new L;let y=0;const E=(t-e)/n;for(let A=0;A<=r;A++){const b=[],S=A/r,R=S*(t-e)+e;for(let D=0;D<=s;D++){const F=D/s,X=F*c+a,B=Math.sin(X),U=Math.cos(X);w.x=R*B,w.y=-S*n+g,w.z=R*U,h.push(w.x,w.y,w.z),v.set(B,E,U).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-S),b.push(p++)}_.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){const S=_[b][A],R=_[b+1][A],D=_[b+1][A+1],F=_[b][A+1];(e>0||b!==0)&&(u.push(S,R,F),y+=3),(t>0||b!==r-1)&&(u.push(R,D,F),y+=3)}l.addGroup(m,y,0),m+=y}function M(v){const w=p,y=new Me,E=new L;let A=0;const b=v===!0?e:t,S=v===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),p++;const R=p;for(let D=0;D<=s;D++){const X=D/s*c+a,B=Math.cos(X),U=Math.sin(X);E.x=b*U,E.y=g*S,E.z=b*B,h.push(E.x,E.y,E.z),f.push(0,S,0),y.x=B*.5+.5,y.y=U*.5*S+.5,d.push(y.x,y.y),p++}for(let D=0;D<s;D++){const F=w+D,X=R+D;v===!0?u.push(X,X+1,F):u.push(X+1,X,F),A+=3}l.addGroup(m,A,v===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nf extends At{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new nf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ml extends wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new L,v=new L,w=new L;for(let y=0;y<t.length;y+=3)d(t[y+0],M),d(t[y+1],v),d(t[y+2],w),c(M,v,w,x)}function c(x,M,v,w){const y=w+1,E=[];for(let A=0;A<=y;A++){E[A]=[];const b=x.clone().lerp(v,A/y),S=M.clone().lerp(v,A/y),R=y-A;for(let D=0;D<=R;D++)D===0&&A===y?E[A][D]=b:E[A][D]=b.clone().lerp(S,D/R)}for(let A=0;A<y;A++)for(let b=0;b<2*(y-A)-1;b++){const S=Math.floor(b/2);b%2===0?(f(E[A][S+1]),f(E[A+1][S]),f(E[A][S])):(f(E[A][S+1]),f(E[A+1][S+1]),f(E[A+1][S]))}}function l(x){const M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){const x=new L;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=g(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;o.push(v,1-w)}p(),h()}function h(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],w=o[x+4],y=Math.max(M,v,w),E=Math.min(M,v,w);y>.9&&E<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,M){const v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function p(){const x=new L,M=new L,v=new L,w=new L,y=new Me,E=new Me,A=new Me;for(let b=0,S=0;b<r.length;b+=9,S+=6){x.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),y.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),w.copy(x).add(M).add(v).divideScalar(3);const R=g(w);_(y,S+0,x,R),_(E,S+2,M,R),_(A,S+4,v,R)}}function _(x,M,v,w){w<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ml(e.vertices,e.indices,e.radius,e.details)}}class hi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Me:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,s=[],r=[],o=[],a=new L,c=new Xe;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ze(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ze(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class sf extends hi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Vp extends sf{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function gl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const ho=new L,Ca=new gl,Pa=new gl,Ia=new gl;class Ko extends hi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ho.subVectors(s[0],s[1]).add(s[0]),l=ho);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ho),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Ca.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,_,g),Pa.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,_,g),Ia.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(Ca.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Pa.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ia.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Ca.calc(c),Pa.calc(c),Ia.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Mh(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Gp(i,e){const t=1-i;return t*t*e}function Wp(i,e){return 2*(1-i)*i*e}function Xp(i,e){return i*i*e}function dr(i,e,t,n){return Gp(i,e)+Wp(i,t)+Xp(i,n)}function qp(i,e){const t=1-i;return t*t*t*e}function jp(i,e){const t=1-i;return 3*t*t*i*e}function Yp(i,e){return 3*(1-i)*i*i*e}function Kp(i,e){return i*i*i*e}function pr(i,e,t,n,s){return qp(i,e)+jp(i,t)+Yp(i,n)+Kp(i,s)}class Zp extends hi{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(e,s.x,r.x,o.x,a.x),pr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $p extends hi{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(pr(e,s.x,r.x,o.x,a.x),pr(e,s.y,r.y,o.y,a.y),pr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Jp extends hi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Qp extends hi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class e0 extends hi{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rf extends hi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(dr(e,s.x,r.x,o.x),dr(e,s.y,r.y,o.y),dr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class t0 extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Mh(a,c.x,l.x,u.x,h.x),Mh(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Me().fromArray(s))}return this}}var n0=Object.freeze({__proto__:null,ArcCurve:Vp,CatmullRomCurve3:Ko,CubicBezierCurve:Zp,CubicBezierCurve3:$p,EllipseCurve:sf,LineCurve:Jp,LineCurve3:Qp,QuadraticBezierCurve:e0,QuadraticBezierCurve3:rf,SplineCurve:t0});class Zo extends ml{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Zo(e.radius,e.detail)}}class ns extends wt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,f=new Me,d=new L,p=new L,_=new L;let g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let x=0;x<=t;x++){const M=n+x*u*s,v=Math.sin(M),w=Math.cos(M);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*v,h.y=e[y].y,h.z=e[y].x*w,o.push(h.x,h.y,h.z),f.x=x/t,f.y=y/(e.length-1),a.push(f.x,f.y);const E=c[3*y+0]*v,A=c[3*y+1],b=c[3*y+0]*w;l.push(E,A,b)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const v=M+x*e.length,w=v,y=v+e.length,E=v+e.length+1,A=v+1;r.push(w,y,A),r.push(E,A,y)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ns(e.points,e.segments,e.phiStart,e.phiLength)}}class Rt extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){const x=m*f-o;for(let M=0;M<l;M++){const v=M*h-r;p.push(v,-x,0),_.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const M=x+l*m,v=x+l*(m+1),w=x+1+l*(m+1),y=x+1+l*m;d.push(M,v,y),d.push(v,w,y)}this.setIndex(d),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.width,e.height,e.widthSegments,e.heightSegments)}}class nn extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new L,f=new L,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const x=[],M=m/n;let v=0;m===0&&o===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const y=w/t;h.x=-e*Math.cos(s+y*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+y*r)*Math.sin(o+M*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(y+v,1-M),x.push(l++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const M=u[m][x+1],v=u[m][x],w=u[m+1][x],y=u[m+1][x+1];(m!==0||o>0)&&d.push(M,v,y),(m!==n-1||c<Math.PI)&&d.push(v,w,y)}this.setIndex(d),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ui extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,x=(s+1)*d+p;o.push(_,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Nr extends wt{constructor(e=new rf(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new Me;let u=new L;const h=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function _(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),x(),m()}function g(M){u=e.getPointAt(M/t,u);const v=o.normals[M],w=o.binormals[M];for(let y=0;y<=s;y++){const E=y/s*Math.PI*2,A=Math.sin(E),b=-Math.cos(E);c.x=b*v.x+A*w.x,c.y=b*v.y+A*w.y,c.z=b*v.z+A*w.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){const w=(s+1)*(M-1)+(v-1),y=(s+1)*M+(v-1),E=(s+1)*M+v,A=(s+1)*(M-1)+v;p.push(w,y,A),p.push(y,E,A)}}function x(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)l.x=M/t,l.y=v/s,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Nr(new n0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class et extends fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jn extends et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class i0 extends fn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ce(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class No extends fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class s0 extends fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class r0 extends fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function uo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function o0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function a0(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function bh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function of(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class Ur{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class c0 extends Ur{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rs,endingEnd:Rs}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cs:r=e,a=2*t-n;break;case Co:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cs:o=e,c=2*n-t;break;case Co:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let w=0;w!==a;++w)r[w]=m*o[u+w]+x*o[l+w]+M*o[c+w]+v*o[h+w];return r}}class af extends Ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}}class l0 extends Ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Un{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=uo(t,this.TimeBufferType),this.values=uo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:uo(e.times,Array),values:uo(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new l0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new af(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new c0(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case wr:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return wr;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&o0(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{const h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){const _=t[h+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=wr;class Vs extends Un{constructor(e,t,n){super(e,t,n)}}Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Sr;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;class cf extends Un{constructor(e,t,n,s){super(e,t,n,s)}}cf.prototype.ValueTypeName="color";class Hs extends Un{constructor(e,t,n,s){super(e,t,n,s)}}Hs.prototype.ValueTypeName="number";class h0 extends Ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Ot.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Ji extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new h0(this.times,this.values,this.getValueSize(),e)}}Ji.prototype.ValueTypeName="quaternion";Ji.prototype.InterpolantFactoryMethodSmooth=void 0;class Gs extends Un{constructor(e,t,n){super(e,t,n)}}Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Sr;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;class Qi extends Un{constructor(e,t,n,s){super(e,t,n,s)}}Qi.prototype.ValueTypeName="vector";class Uo{constructor(e="",t=-1,n=[],s=cl){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(f0(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Un.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=a0(c);c=bh(c,1,u),l=bh(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Hs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=s[h];f||(s[h]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,p,_){if(d.length!==0){const g=[],m=[];of(d,g,m,p),g.length!==0&&_.push(new h(f,g,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let _=0;_<f[p].morphTargets.length;_++)d[f[p].morphTargets[_]]=-1;for(const _ in d){const g=[],m=[];for(let x=0;x!==f[p].morphTargets.length;++x){const M=f[p];g.push(M.time),m.push(M.morphTarget===_?1:0)}s.push(new Hs(".morphTargetInfluence["+_+"]",g,m))}c=d.length*o}else{const d=".bones["+t[h].name+"]";n(Qi,d+".position",f,"pos",s),n(Ji,d+".quaternion",f,"rot",s),n(Qi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function u0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Hs;case"vector":case"vector2":case"vector3":case"vector4":return Qi;case"color":return cf;case"quaternion":return Ji;case"bool":case"boolean":return Vs;case"string":return Gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function f0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=u0(i.type);if(i.times===void 0){const t=[],n=[];of(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ri={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class d0{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const p0=new d0;class Ws{constructor(e){this.manager=e!==void 0?e:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";const ei={};class m0 extends Error{constructor(e,t){super(e),this.response=t}}class lf extends Ws{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ri.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ei[e]!==void 0){ei[e].push({onLoad:t,onProgress:n,onError:s});return}ei[e]=[],ei[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=ei[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const g=new ReadableStream({start(m){x();function x(){h.read().then(({done:M,value:v})=>{if(M)m.close();else{_+=v.byteLength;const w=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let y=0,E=u.length;y<E;y++){const A=u[y];A.onProgress&&A.onProgress(w)}m.enqueue(v),x()}},M=>{m.error(M)})}}});return new Response(g)}else throw new m0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{ri.add(`file:${e}`,l);const u=ei[e];delete ei[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=ei[e];if(u===void 0)throw this.manager.itemError(e),l;delete ei[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const bs=new WeakMap;class g0 extends Ws{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ri.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=bs.get(o);h===void 0&&(h=[],bs.set(o,h)),h.push({onLoad:t,onError:s})}return o}const a=Er("img");function c(){u(),t&&t(this);const h=bs.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}bs.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),ri.remove(`image:${e}`);const f=bs.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(h)}bs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ri.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class _0 extends Ws{constructor(e){super(e)}load(e,t,n,s){const r=new Lt,o=new g0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class $o extends rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class x0 extends $o{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const La=new Xe,Sh=new L,wh=new L;class _l{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yo,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),La.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(La)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class v0 extends _l{constructor(){super(new Kt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class y0 extends $o{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new v0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Eh=new Xe,ir=new L,Da=new L;class M0 extends _l{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ir.setFromMatrixPosition(e.matrixWorld),n.position.copy(ir),Da.copy(n.position),Da.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Da),n.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),Eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh,n.coordinateSystem,n.reversedDepth)}}class hf extends $o{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new M0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class xl extends Xu{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class b0 extends _l{constructor(){super(new xl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gc extends $o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.shadow=new b0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class mr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Na=new WeakMap;class S0 extends Ws{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ri.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Na.has(o)===!0)s&&s(Na.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ri.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Na.set(c,l),ri.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ri.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class w0 extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class E0{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Ot.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const o=this._workIndex*r;Ot.multiplyQuaternionsFlat(e,o,e,t,e,n),Ot.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){const o=1-s;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*s}}}const vl="\\[\\]\\.:\\/",T0=new RegExp("["+vl+"]","g"),yl="[^"+vl+"]",A0="[^"+vl.replace("\\.","")+"]",R0=/((?:WC+[\/:])*)/.source.replace("WC",yl),C0=/(WCOD+)?/.source.replace("WCOD",A0),P0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yl),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yl),L0=new RegExp("^"+R0+C0+P0+I0+"$"),D0=["material","materials","bones","map"];class N0{constructor(e,t,n){const s=n||ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ht{constructor(e,t,n){this.path=t,this.parsedPath=n||ht.parseTrackName(t),this.node=ht.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ht.Composite(e,t,n):new ht(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(e){const t=L0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);D0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ht.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ht.Composite=N0;ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray];ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class U0{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:Rs,endingEnd:Rs};for(let l=0;l!==o;++l){const u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Cd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Id:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case cl:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const o=n===Pd;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Rd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){const a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=Cs,s.endingEnd=Cs):(e?s.endingStart=this.zeroSlopeAtStart?Cs:Rs:s.endingStart=Co,t?s.endingEnd=this.zeroSlopeAtEnd?Cs:Rs:s.endingEnd=Co)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const F0=new Float32Array(1);class O0 extends Pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const f=s[h],d=f.name;let p=u[d];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}const _=t&&t._propertyBindings[h].binding.parsedPath;p=new E0(ht.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new af(new Float32Array(2),new Float32Array(2),1,F0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let o=typeof e=="string"?Uo.findByName(s,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=cl),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const u=new U0(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Uo.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class Th{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class B0 extends Pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Ah(i,e,t,n){const s=k0(n);switch(t){case Du:return i*e;case Ir:return i*e/s.components*s.byteLength;case rl:return i*e/s.components*s.byteLength;case Uu:return i*e*2/s.components*s.byteLength;case ol:return i*e*2/s.components*s.byteLength;case Nu:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case al:return i*e*4/s.components*s.byteLength;case yo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dc:case mc:return Math.max(i,16)*Math.max(e,8)/4;case fc:case pc:return Math.max(i,8)*Math.max(e,8)/2;case gc:case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dc:case Nc:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Bc:case kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k0(i){switch(i){case qn:case Cu:return{byteLength:1,components:1};case vr:case Pu:case Pr:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Zi:case nl:case In:return{byteLength:4,components:1};case Iu:case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function z0(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],_=h[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V0=`#ifdef USE_ALPHAHASH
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
#endif`,G0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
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
#endif`,Y0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K0=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,tm=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,hm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,km=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,$m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ng=`#ifdef USE_MORPHTARGETS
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
#endif`,ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Eg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,jg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Kg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,s1=`#define MATCAP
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
}`,r1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,a1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,c1=`#define PHONG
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
}`,l1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,h1=`#define STANDARD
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
}`,u1=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,f1=`#define TOON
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
}`,d1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,p1=`uniform float size;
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#include <common>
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
}`,_1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,x1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:H0,alphahash_pars_fragment:V0,alphamap_fragment:G0,alphamap_pars_fragment:W0,alphatest_fragment:X0,alphatest_pars_fragment:q0,aomap_fragment:j0,aomap_pars_fragment:Y0,batching_pars_vertex:K0,batching_vertex:Z0,begin_vertex:$0,beginnormal_vertex:J0,bsdfs:Q0,iridescence_fragment:em,bumpmap_pars_fragment:tm,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:cm,color_vertex:lm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:fm,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:_m,colorspace_pars_fragment:xm,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Mm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Dm,envmap_vertex:Sm,fog_vertex:wm,fog_pars_vertex:Em,fog_fragment:Tm,fog_pars_fragment:Am,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Cm,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Im,lights_pars_begin:Lm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Um,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:km,lights_fragment_begin:zm,lights_fragment_maps:Hm,lights_fragment_end:Vm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:jm,map_pars_fragment:Ym,map_particle_fragment:Km,map_particle_pars_fragment:Zm,metalnessmap_fragment:$m,metalnessmap_pars_fragment:Jm,morphinstance_vertex:Qm,morphcolor_vertex:eg,morphnormal_vertex:tg,morphtarget_pars_vertex:ng,morphtarget_vertex:ig,normal_fragment_begin:sg,normal_fragment_maps:rg,normal_pars_fragment:og,normal_pars_vertex:ag,normal_vertex:cg,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:fg,iridescence_pars_fragment:dg,opaque_fragment:pg,packing:mg,premultiplied_alpha_fragment:gg,project_vertex:_g,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Sg,shadowmap_vertex:wg,shadowmask_pars_fragment:Eg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Rg,skinnormal_vertex:Cg,specularmap_fragment:Pg,specularmap_pars_fragment:Ig,tonemapping_fragment:Lg,tonemapping_pars_fragment:Dg,transmission_fragment:Ng,transmission_pars_fragment:Ug,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:Bg,worldpos_vertex:kg,background_vert:zg,background_frag:Hg,backgroundCube_vert:Vg,backgroundCube_frag:Gg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:jg,distanceRGBA_vert:Yg,distanceRGBA_frag:Kg,equirect_vert:Zg,equirect_frag:$g,linedashed_vert:Jg,linedashed_frag:Qg,meshbasic_vert:e1,meshbasic_frag:t1,meshlambert_vert:n1,meshlambert_frag:i1,meshmatcap_vert:s1,meshmatcap_frag:r1,meshnormal_vert:o1,meshnormal_frag:a1,meshphong_vert:c1,meshphong_frag:l1,meshphysical_vert:h1,meshphysical_frag:u1,meshtoon_vert:f1,meshtoon_frag:d1,points_vert:p1,points_frag:m1,shadow_vert:g1,shadow_frag:_1,sprite_vert:x1,sprite_frag:v1},Ie={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Hn={basic:{uniforms:qt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:qt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:qt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:qt([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:qt([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:qt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:qt([Ie.points,Ie.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:qt([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:qt([Ie.common,Ie.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:qt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:qt([Ie.sprite,Ie.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:qt([Ie.common,Ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:qt([Ie.lights,Ie.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Hn.physical={uniforms:qt([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const fo={r:0,b:0,g:0},Bi=new bn,y1=new Xe;function M1(i,e,t,n,s,r,o){const a=new Ce(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function p(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1;const w=p(M);w===null?m(a,c):w&&w.isColor&&(m(w,1),v=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){const w=p(v);w&&(w.isCubeTexture||w.mapping===Xo)?(u===void 0&&(u=new He(new Mt(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:zs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Bi.copy(v.backgroundRotation),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(y1.makeRotationFromEuler(Bi)),u.material.toneMapped=it.getTransfer(w.colorSpace)!==mt,(h!==w||f!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new He(new Rt(2,2),new Sn({name:"BackgroundMaterial",uniforms:zs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=it.getTransfer(w.colorSpace)!==mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,v){M.getRGB(fo,Wu(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:_,addToRenderList:g,dispose:x}}function b1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(S,R,D,F,X){let B=!1;const U=h(F,D,R);r!==U&&(r=U,l(r.object)),B=d(S,F,D,X),B&&p(S,F,D,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(S,R,D,F),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,R,D){const F=D.wireframe===!0;let X=n[S.id];X===void 0&&(X={},n[S.id]=X);let B=X[R.id];B===void 0&&(B={},X[R.id]=B);let U=B[F];return U===void 0&&(U=f(c()),B[F]=U),U}function f(S){const R=[],D=[],F=[];for(let X=0;X<t;X++)R[X]=0,D[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,R,D,F){const X=r.attributes,B=R.attributes;let U=0;const K=D.getAttributes();for(const I in K)if(K[I].location>=0){const j=X[I];let oe=B[I];if(oe===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(oe=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(oe=S.instanceColor)),j===void 0||j.attribute!==oe||oe&&j.data!==oe.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function p(S,R,D,F){const X={},B=R.attributes;let U=0;const K=D.getAttributes();for(const I in K)if(K[I].location>=0){let j=B[I];j===void 0&&(I==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),I==="instanceColor"&&S.instanceColor&&(j=S.instanceColor));const oe={};oe.attribute=j,j&&j.data&&(oe.data=j.data),X[I]=oe,U++}r.attributes=X,r.attributesNum=U,r.index=F}function _(){const S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function g(S){m(S,0)}function m(S,R){const D=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;D[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),X[S]!==R&&(i.vertexAttribDivisor(S,R),X[S]=R)}function x(){const S=r.newAttributes,R=r.enabledAttributes;for(let D=0,F=R.length;D<F;D++)R[D]!==S[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function M(S,R,D,F,X,B,U){U===!0?i.vertexAttribIPointer(S,R,D,X,B):i.vertexAttribPointer(S,R,D,F,X,B)}function v(S,R,D,F){_();const X=F.attributes,B=D.getAttributes(),U=R.defaultAttributeValues;for(const K in B){const I=B[K];if(I.location>=0){let ee=X[K];if(ee===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),ee!==void 0){const j=ee.normalized,oe=ee.itemSize,W=e.get(ee);if(W===void 0)continue;const ue=W.buffer,Ae=W.type,be=W.bytesPerElement,J=Ae===i.INT||Ae===i.UNSIGNED_INT||ee.gpuType===nl;if(ee.isInterleavedBufferAttribute){const V=ee.data,we=V.stride,Ee=ee.offset;if(V.isInstancedInterleavedBuffer){for(let Q=0;Q<I.locationSize;Q++)m(I.location+Q,V.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Q=0;Q<I.locationSize;Q++)g(I.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let Q=0;Q<I.locationSize;Q++)M(I.location+Q,oe/I.locationSize,Ae,j,we*be,(Ee+oe/I.locationSize*Q)*be,J)}else{if(ee.isInstancedBufferAttribute){for(let V=0;V<I.locationSize;V++)m(I.location+V,ee.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let V=0;V<I.locationSize;V++)g(I.location+V);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let V=0;V<I.locationSize;V++)M(I.location+V,oe/I.locationSize,Ae,j,oe*be,oe/I.locationSize*V*be,J)}}else if(U!==void 0){const j=U[K];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(I.location,j);break;case 3:i.vertexAttrib3fv(I.location,j);break;case 4:i.vertexAttrib4fv(I.location,j);break;default:i.vertexAttrib1fv(I.location,j)}}}}x()}function w(){A();for(const S in n){const R=n[S];for(const D in R){const F=R[D];for(const X in F)u(F[X].object),delete F[X];delete R[D]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const D in R){const F=R[D];for(const X in F)u(F[X].object),delete F[X];delete R[D]}delete n[S.id]}function E(S){for(const R in n){const D=n[R];if(D[S.id]===void 0)continue;const F=D[S.id];for(const X in F)u(F[X].object),delete F[X];delete D[S.id]}}function A(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function S1(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_]*f[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function w1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===Pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==In&&!A)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:w,maxSamples:y}}function E1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new bi,a=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?u(null):l();else{const x=r?0:n,M=x*4;let v=m.clippingState||null;c.value=v,v=u(p,f,M,d);for(let w=0;w!==M;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const m=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function T1(i){let e=new WeakMap;function t(o,a){return a===hc?o.mapping=Os:a===uc&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===hc||a===uc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Pp(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ps=4,Rh=[.125,.215,.35,.446,.526,.582],qi=20,Ua=new xl,Ch=new Ce;let Fa=null,Oa=0,Ba=0,ka=!1;const Gi=(1+Math.sqrt(5))/2,Ss=1/Gi,Ph=[new L(-Gi,Ss,0),new L(Gi,Ss,0),new L(-Ss,0,Gi),new L(Ss,0,Gi),new L(0,Gi,-Ss),new L(0,Gi,Ss),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],A1=new L;class Ih{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=A1}=r;Fa=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fa,Oa,Ba),this._renderer.xr.enabled=ka,e.scissorTest=!1,po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Os||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fa=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),Ba=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Pr,format:Mn,colorSpace:Jt,depthBuffer:!1},s=Lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R1(r)),this._blurMaterial=C1(r,e,t)}return s}_compileMaterial(e){const t=new He(this._lodPlanes[0],e);this._renderer.compile(t,Ua)}_sceneToCubeUV(e,t,n,s,r){const c=new Kt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Ch),h.toneMapping=Ri,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));const _=new kt({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),g=new He(new Mt,_);let m=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,m=!0):(_.color.copy(Ch),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));const w=this._cubeSize;po(s,v*w,M>2?w:0,w,w),h.setRenderTarget(s),m&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Os||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;po(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ua)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ph[(s-r-1)%Ph.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new He(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qi-1),_=r/p,g=isFinite(r)?1+Math.floor(u*_):qi;g>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qi}`);const m=[];let x=0;for(let E=0;E<qi;++E){const A=E/_,b=Math.exp(-A*A/2);m.push(b),E===0?x+=b:E<g&&(x+=2*b)}for(let E=0;E<m.length;E++)m[E]=m[E]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;const v=this._sizeLods[s],w=3*v*(s>M-Ps?s-M+Ps:0),y=4*(this._cubeSize-v);po(t,w,y,3*v,2*v),c.setRenderTarget(t),c.render(h,Ua)}}function R1(i){const e=[],t=[],n=[];let s=i;const r=i-Ps+1+Rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ps?c=Rh[o-i+Ps-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,_=3,g=2,m=1,x=new Float32Array(_*p*d),M=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let y=0;y<d;y++){const E=y%3*2/3-1,A=y>2?0:-1,b=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];x.set(b,_*p*y),M.set(f,g*p*y);const S=[y,y,y,y,y,y];v.set(S,m*p*y)}const w=new wt;w.setAttribute("position",new Tt(x,_)),w.setAttribute("uv",new Tt(M,g)),w.setAttribute("faceIndex",new Tt(v,m)),e.push(w),s>Ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lh(i,e,t){const n=new $i(i,e,t);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function C1(i,e,t){const n=new Float32Array(qi),s=new L(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Dh(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Nh(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function Ml(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function P1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===hc||c===uc,u=c===Os||c===Bs;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ih(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Ih(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function I1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function L1(i,e,t,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,p=h.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let M=0,v=x.length;M<v;M+=3){const w=x[M+0],y=x[M+1],E=x[M+2];f.push(w,y,y,E,E,w)}}else if(p!==void 0){const x=p.array;_=p.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const w=M+0,y=M+1,E=M+2;f.push(w,y,y,E,E,w)}}else return;const g=new(Bu(f)?Gu:Vu)(f,1);g.version=_;const m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function D1(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function h(f,d,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*_[x];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function N1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function U1(i,e,t){const n=new WeakMap,s=new ct;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const y=new Float32Array(v*w*4*h),E=new ku(y,v,w,h);E.type=In,E.needsUpdate=!0;const A=M*4;for(let S=0;S<h;S++){const R=g[S],D=m[S],F=x[S],X=v*w*4*S;for(let B=0;B<R.count;B++){const U=B*A;d===!0&&(s.fromBufferAttribute(R,B),y[X+U+0]=s.x,y[X+U+1]=s.y,y[X+U+2]=s.z,y[X+U+3]=0),p===!0&&(s.fromBufferAttribute(D,B),y[X+U+4]=s.x,y[X+U+5]=s.y,y[X+U+6]=s.z,y[X+U+7]=0),_===!0&&(s.fromBufferAttribute(F,B),y[X+U+8]=s.x,y[X+U+9]=s.y,y[X+U+10]=s.z,y[X+U+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new Me(v,w)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function F1(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const ff=new Lt,Uh=new ef(1,1),df=new ku,pf=new dp,mf=new qu,Fh=[],Oh=[],Bh=new Float32Array(16),kh=new Float32Array(9),zh=new Float32Array(4);function Xs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Dt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Nt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jo(i,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function O1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function B1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2fv(this.addr,e),Nt(t,e)}}function k1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;i.uniform3fv(this.addr,e),Nt(t,e)}}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4fv(this.addr,e),Nt(t,e)}}function H1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Nt(t,n)}}function V1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),Nt(t,n)}}function G1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Dt(t,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),Nt(t,n)}}function W1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2iv(this.addr,e),Nt(t,e)}}function q1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3iv(this.addr,e),Nt(t,e)}}function j1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4iv(this.addr,e),Nt(t,e)}}function Y1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function K1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;i.uniform2uiv(this.addr,e),Nt(t,e)}}function Z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;i.uniform3uiv(this.addr,e),Nt(t,e)}}function $1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;i.uniform4uiv(this.addr,e),Nt(t,e)}}function J1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uh.compareFunction=Ou,r=Uh):r=ff,t.setTexture2D(e||r,s)}function Q1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pf,s)}function e_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mf,s)}function t_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||df,s)}function n_(i){switch(i){case 5126:return O1;case 35664:return B1;case 35665:return k1;case 35666:return z1;case 35674:return H1;case 35675:return V1;case 35676:return G1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return j1;case 5125:return Y1;case 36294:return K1;case 36295:return Z1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return Q1;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(i,e){i.uniform1fv(this.addr,e)}function s_(i,e){const t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function r_(i,e){const t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function o_(i,e){const t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function a_(i,e){const t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function c_(i,e){const t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l_(i,e){const t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function h_(i,e){i.uniform1iv(this.addr,e)}function u_(i,e){i.uniform2iv(this.addr,e)}function f_(i,e){i.uniform3iv(this.addr,e)}function d_(i,e){i.uniform4iv(this.addr,e)}function p_(i,e){i.uniform1uiv(this.addr,e)}function m_(i,e){i.uniform2uiv(this.addr,e)}function g_(i,e){i.uniform3uiv(this.addr,e)}function __(i,e){i.uniform4uiv(this.addr,e)}function x_(i,e,t){const n=this.cache,s=e.length,r=Jo(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||ff,r[o])}function v_(i,e,t){const n=this.cache,s=e.length,r=Jo(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pf,r[o])}function y_(i,e,t){const n=this.cache,s=e.length,r=Jo(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||mf,r[o])}function M_(i,e,t){const n=this.cache,s=e.length,r=Jo(t,s);Dt(n,r)||(i.uniform1iv(this.addr,r),Nt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||df,r[o])}function b_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return o_;case 35674:return a_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return f_;case 35669:case 35673:return d_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return M_}}class S_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n_(t.type)}}class w_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b_(t.type)}}class E_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const za=/(\w+)(\])?(\[|\.)?/g;function Hh(i,e){i.seq.push(e),i.map[e.id]=e}function T_(i,e,t){const n=i.name,s=n.length;for(za.lastIndex=0;;){const r=za.exec(n),o=za.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hh(t,l===void 0?new S_(a,i,e):new w_(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new E_(a),Hh(t,h)),t=h}}}class wo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);T_(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Vh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const A_=37297;let R_=0;function C_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Gh=new Je;function P_(i){it._getMatrix(Gh,it.workingColorSpace,i);const e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Po:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+C_(i.getShaderSource(e),a)}else return r}function I_(i,e){const t=P_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function L_(i,e){let t;switch(e){case yd:t="Linear";break;case Md:t="Reinhard";break;case bd:t="Cineon";break;case Sd:t="ACESFilmic";break;case Ed:t="AgX";break;case Td:t="Neutral";break;case wd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mo=new L;function D_(){it.getLuminanceCoefficients(mo);const i=mo.x.toFixed(4),e=mo.y.toFixed(4),t=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function U_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function F_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function lr(i){return i!==""}function Xh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(i){return i.replace(O_,k_)}const B_=new Map;function k_(i,e){let t=Qe[e];if(t===void 0){const n=B_.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wc(t)}const z_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(i){return i.replace(z_,H_)}function H_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function V_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===el?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(e="SHADOWMAP_TYPE_VSM"),e}function G_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Os:case Bs:e="ENVMAP_TYPE_CUBE";break;case Xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function X_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tl:e="ENVMAP_BLENDING_MULTIPLY";break;case xd:e="ENVMAP_BLENDING_MIX";break;case vd:e="ENVMAP_BLENDING_ADD";break}return e}function q_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function j_(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=V_(t),l=G_(t),u=W_(t),h=X_(t),f=q_(t),d=N_(t),p=U_(r),_=s.createProgram();let g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lr).join(`
`),m.length>0&&(m+=`
`)):(g=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),m=[Yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ri?L_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),D_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lr).join(`
`)),o=Wc(o),o=Xh(o,t),o=qh(o,t),a=Wc(a),a=Xh(a,t),a=qh(a,t),o=jh(o),a=jh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=x+g+o,v=x+m+a,w=Vh(s,s.VERTEX_SHADER,M),y=Vh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,y),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(w)||"",X=s.getShaderInfoLog(y)||"",B=D.trim(),U=F.trim(),K=X.trim();let I=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,y);else{const j=Wh(s,w,"vertex"),oe=Wh(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+j+`
`+oe)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||K==="")&&(ee=!1);ee&&(R.diagnostics={runnable:I,programLog:B,vertexShader:{log:U,prefix:g},fragmentShader:{log:K,prefix:m}})}s.deleteShader(w),s.deleteShader(y),A=new wo(s,_),b=F_(s,_)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,A_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=y,this}let Y_=0;class K_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Z_(e),t.set(e,n)),n}}class Z_{constructor(e){this.id=Y_++,this.code=e,this.usedTimes=0}}function $_(i,e,t,n,s,r,o){const a=new zu,c=new K_,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,R,D,F){const X=D.fog,B=F.geometry,U=b.isMeshStandardMaterial?D.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),I=K&&K.mapping===Xo?K.image.height:null,ee=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const j=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,oe=j!==void 0?j.length:0;let W=0;B.morphAttributes.position!==void 0&&(W=1),B.morphAttributes.normal!==void 0&&(W=2),B.morphAttributes.color!==void 0&&(W=3);let ue,Ae,be,J;if(ee){const lt=Hn[ee];ue=lt.vertexShader,Ae=lt.fragmentShader}else ue=b.vertexShader,Ae=b.fragmentShader,c.update(b),be=c.getVertexShaderID(b),J=c.getFragmentShaderID(b);const V=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Ee=F.isInstancedMesh===!0,Q=F.isBatchedMesh===!0,pe=!!b.map,Le=!!b.matcap,N=!!K,O=!!b.aoMap,Z=!!b.lightMap,$=!!b.bumpMap,le=!!b.normalMap,Te=!!b.displacementMap,H=!!b.emissiveMap,k=!!b.metalnessMap,ie=!!b.roughnessMap,de=b.anisotropy>0,P=b.clearcoat>0,T=b.dispersion>0,G=b.iridescence>0,te=b.sheen>0,ae=b.transmission>0,ne=de&&!!b.anisotropyMap,De=P&&!!b.clearcoatMap,me=P&&!!b.clearcoatNormalMap,Pe=P&&!!b.clearcoatRoughnessMap,ce=G&&!!b.iridescenceMap,he=G&&!!b.iridescenceThicknessMap,Re=te&&!!b.sheenColorMap,ke=te&&!!b.sheenRoughnessMap,ve=!!b.specularMap,Se=!!b.specularColorMap,je=!!b.specularIntensityMap,z=ae&&!!b.transmissionMap,ge=ae&&!!b.thicknessMap,ye=!!b.gradientMap,Ue=!!b.alphaMap,_e=b.alphaTest>0,fe=!!b.alphaHash,Be=!!b.extensions;let Ye=Ri;b.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ye=i.toneMapping);const xt={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:ue,fragmentShader:Ae,defines:b.defines,customVertexShaderID:be,customFragmentShaderID:J,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Q,batchingColor:Q&&F._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&F.instanceColor!==null,instancingMorph:Ee&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Jt,alphaToCoverage:!!b.alphaToCoverage,map:pe,matcap:Le,envMap:N,envMapMode:N&&K.mapping,envMapCubeUVHeight:I,aoMap:O,lightMap:Z,bumpMap:$,normalMap:le,displacementMap:f&&Te,emissiveMap:H,normalMapObjectSpace:le&&b.normalMapType===Ud,normalMapTangentSpace:le&&b.normalMapType===qo,metalnessMap:k,roughnessMap:ie,anisotropy:de,anisotropyMap:ne,clearcoat:P,clearcoatMap:De,clearcoatNormalMap:me,clearcoatRoughnessMap:Pe,dispersion:T,iridescence:G,iridescenceMap:ce,iridescenceThicknessMap:he,sheen:te,sheenColorMap:Re,sheenRoughnessMap:ke,specularMap:ve,specularColorMap:Se,specularIntensityMap:je,transmission:ae,transmissionMap:z,thicknessMap:ge,gradientMap:ye,opaque:b.transparent===!1&&b.blending===Ds&&b.alphaToCoverage===!1,alphaMap:Ue,alphaTest:_e,alphaHash:fe,combine:b.combine,mapUv:pe&&_(b.map.channel),aoMapUv:O&&_(b.aoMap.channel),lightMapUv:Z&&_(b.lightMap.channel),bumpMapUv:$&&_(b.bumpMap.channel),normalMapUv:le&&_(b.normalMap.channel),displacementMapUv:Te&&_(b.displacementMap.channel),emissiveMapUv:H&&_(b.emissiveMap.channel),metalnessMapUv:k&&_(b.metalnessMap.channel),roughnessMapUv:ie&&_(b.roughnessMap.channel),anisotropyMapUv:ne&&_(b.anisotropyMap.channel),clearcoatMapUv:De&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:me&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(b.sheenRoughnessMap.channel),specularMapUv:ve&&_(b.specularMap.channel),specularColorMapUv:Se&&_(b.specularColorMap.channel),specularIntensityMapUv:je&&_(b.specularIntensityMap.channel),transmissionMapUv:z&&_(b.transmissionMap.channel),thicknessMapUv:ge&&_(b.thicknessMap.channel),alphaMapUv:Ue&&_(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(le||de),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(pe||Ue),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:W,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:pe&&b.map.isVideoTexture===!0&&it.getTransfer(b.map.colorSpace)===mt,decodeVideoTextureEmissive:H&&b.emissiveMap.isVideoTexture===!0&&it.getTransfer(b.emissiveMap.colorSpace)===mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Zt,flipSided:b.side===Vt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function m(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(x(S,b),M(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function x(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const S=p[b.type];let R;if(S){const D=Hn[S];R=Tp.clone(D.uniforms)}else R=b.uniforms;return R}function w(b,S){let R;for(let D=0,F=u.length;D<F;D++){const X=u[D];if(X.cacheKey===S){R=X,++R.usedTimes;break}}return R===void 0&&(R=new j_(i,S,b,r),u.push(R)),R}function y(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function E(b){c.remove(b)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:u,dispose:A}}function J_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,p,_,g){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:_,group:g},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=_,m.group=g),e++,m}function a(h,f,d,p,_,g){const m=o(h,f,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function c(h,f,d,p,_,g){const m=o(h,f,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||Q_),n.length>1&&n.sort(f||Kh),s.length>1&&s.sort(f||Kh)}function u(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function ex(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Zh,i.set(n,[o])):s>=r.length?(o=new Zh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ce};break;case"SpotLight":t={position:new L,direction:new L,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function nx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let ix=0;function sx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rx(i){const e=new tx,t=nx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new Xe,o=new Xe;function a(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,x=0,M=0,v=0,w=0,y=0,E=0;l.sort(sx);for(let b=0,S=l.length;b<S;b++){const R=l[b],D=R.color,F=R.intensity,X=R.distance,B=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*F,h+=D.g*F,f+=D.b*F;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],F);E++}else if(R.isDirectionalLight){const U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const K=R.shadow,I=t.get(R);I.shadowIntensity=K.intensity,I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,n.directionalShadow[d]=I,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=R.shadow.matrix,x++}n.directional[d]=U,d++}else if(R.isSpotLight){const U=e.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(D).multiplyScalar(F),U.distance=X,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[_]=U;const K=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,K.updateMatrices(R),R.castShadow&&y++),n.spotLightMatrix[_]=K.matrix,R.castShadow){const I=t.get(R);I.shadowIntensity=K.intensity,I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,n.spotShadow[_]=I,n.spotShadowMap[_]=B,v++}_++}else if(R.isRectAreaLight){const U=e.get(R);U.color.copy(D).multiplyScalar(F),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=U,g++}else if(R.isPointLight){const U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const K=R.shadow,I=t.get(R);I.shadowIntensity=K.intensity,I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,I.shadowCameraNear=K.camera.near,I.shadowCameraFar=K.camera.far,n.pointShadow[p]=I,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=R.shadow.matrix,M++}n.point[p]=U,p++}else if(R.isHemisphereLight){const U=e.get(R);U.skyColor.copy(R.color).multiplyScalar(F),U.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[m]=U,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==x||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==w||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+w-y,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,A.directionalLength=d,A.pointLength=p,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=x,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=w,A.numLightProbes=E,n.version=ix++)}function c(l,u){let h=0,f=0,d=0,p=0,_=0;const g=u.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const M=l[m];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(M.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function $h(i){const e=new rx(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ox(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new $h(i),e.set(s,[a])):r>=o.length?(a=new $h(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const ax=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function lx(i,e,t){let n=new Yo;const s=new Me,r=new Me,o=new ct,a=new s0({depthPacking:Nd}),c=new r0,l={},u=t.maxTextureSize,h={[Xn]:Vt,[Vt]:Xn,[Zt]:Zt},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:ax,fragmentShader:cx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new wt;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new He(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=el;let m=this.type;this.render=function(y,E,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const b=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ai),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=m!==ni&&this.type===ni,X=m===ni&&this.type!==ni;for(let B=0,U=y.length;B<U;B++){const K=y[B],I=K.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const ee=I.getFrameExtents();if(s.multiply(ee),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,I.mapSize.y=r.y)),I.map===null||F===!0||X===!0){const oe=this.type!==ni?{minFilter:$t,magFilter:$t}:{};I.map!==null&&I.map.dispose(),I.map=new $i(s.x,s.y,oe),I.map.texture.name=K.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const j=I.getViewportCount();for(let oe=0;oe<j;oe++){const W=I.getViewport(oe);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),D.viewport(o),I.updateMatrices(K,oe),n=I.getFrustum(),v(E,A,I.camera,K,this.type)}I.isPointLightShadow!==!0&&this.type===ni&&x(I,A),I.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(b,S,R)};function x(y,E){const A=e.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new $i(s.x,s.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(E,null,A,d,_,null)}function M(y,E,A,b){let S=null;const R=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)S=R;else if(S=A.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const D=S.uuid,F=E.uuid;let X=l[D];X===void 0&&(X={},l[D]=X);let B=X[F];B===void 0&&(B=S.clone(),X[F]=B,E.addEventListener("dispose",w)),S=B}if(S.visible=E.visible,S.wireframe=E.wireframe,b===ni?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=i.properties.get(S);D.light=A}return S}function v(y,E,A,b,S){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===ni)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);const F=e.update(y),X=y.material;if(Array.isArray(X)){const B=F.groups;for(let U=0,K=B.length;U<K;U++){const I=B[U],ee=X[I.materialIndex];if(ee&&ee.visible){const j=M(y,ee,b,S);y.onBeforeShadow(i,y,E,A,F,j,I),i.renderBufferDirect(A,null,F,j,y,I),y.onAfterShadow(i,y,E,A,F,j,I)}}}else if(X.visible){const B=M(y,X,b,S);y.onBeforeShadow(i,y,E,A,F,B,null),i.renderBufferDirect(A,null,F,B,y,null),y.onAfterShadow(i,y,E,A,F,B,null)}}const D=y.children;for(let F=0,X=D.length;F<X;F++)v(D[F],E,A,b,S)}function w(y){y.target.removeEventListener("dispose",w);for(const A in l){const b=l[A],S=y.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const hx={[ic]:sc,[rc]:cc,[oc]:lc,[Fs]:ac,[sc]:ic,[cc]:rc,[lc]:oc,[ac]:Fs};function ux(i,e){function t(){let z=!1;const ge=new ct;let ye=null;const Ue=new ct(0,0,0,0);return{setMask:function(_e){ye!==_e&&!z&&(i.colorMask(_e,_e,_e,_e),ye=_e)},setLocked:function(_e){z=_e},setClear:function(_e,fe,Be,Ye,xt){xt===!0&&(_e*=Ye,fe*=Ye,Be*=Ye),ge.set(_e,fe,Be,Ye),Ue.equals(ge)===!1&&(i.clearColor(_e,fe,Be,Ye),Ue.copy(ge))},reset:function(){z=!1,ye=null,Ue.set(-1,0,0,0)}}}function n(){let z=!1,ge=!1,ye=null,Ue=null,_e=null;return{setReversed:function(fe){if(ge!==fe){const Be=e.get("EXT_clip_control");fe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ge=fe;const Ye=_e;_e=null,this.setClear(Ye)}},getReversed:function(){return ge},setTest:function(fe){fe?V(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(fe){ye!==fe&&!z&&(i.depthMask(fe),ye=fe)},setFunc:function(fe){if(ge&&(fe=hx[fe]),Ue!==fe){switch(fe){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case oc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case cc:i.depthFunc(i.GREATER);break;case lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=fe}},setLocked:function(fe){z=fe},setClear:function(fe){_e!==fe&&(ge&&(fe=1-fe),i.clearDepth(fe),_e=fe)},reset:function(){z=!1,ye=null,Ue=null,_e=null,ge=!1}}}function s(){let z=!1,ge=null,ye=null,Ue=null,_e=null,fe=null,Be=null,Ye=null,xt=null;return{setTest:function(lt){z||(lt?V(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(lt){ge!==lt&&!z&&(i.stencilMask(lt),ge=lt)},setFunc:function(lt,Yn,Fn){(ye!==lt||Ue!==Yn||_e!==Fn)&&(i.stencilFunc(lt,Yn,Fn),ye=lt,Ue=Yn,_e=Fn)},setOp:function(lt,Yn,Fn){(fe!==lt||Be!==Yn||Ye!==Fn)&&(i.stencilOp(lt,Yn,Fn),fe=lt,Be=Yn,Ye=Fn)},setLocked:function(lt){z=lt},setClear:function(lt){xt!==lt&&(i.clearStencil(lt),xt=lt)},reset:function(){z=!1,ge=null,ye=null,Ue=null,_e=null,fe=null,Be=null,Ye=null,xt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,x=null,M=null,v=null,w=null,y=null,E=new Ce(0,0,0),A=0,b=!1,S=null,R=null,D=null,F=null,X=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,K=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(I)[1]),U=K>=1):I.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),U=K>=2);let ee=null,j={};const oe=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),ue=new ct().fromArray(oe),Ae=new ct().fromArray(W);function be(z,ge,ye,Ue){const _e=new Uint8Array(4),fe=i.createTexture();i.bindTexture(z,fe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ye;Be++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ge+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return fe}const J={};J[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Fs),$(!1),le(Ul),V(i.CULL_FACE),O(Ai);function V(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function we(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Ee(z,ge){return h[z]!==ge?(i.bindFramebuffer(z,ge),h[z]=ge,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ge),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Q(z,ge){let ye=d,Ue=!1;if(z){ye=f.get(ge),ye===void 0&&(ye=[],f.set(ge,ye));const _e=z.textures;if(ye.length!==_e.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Be=_e.length;fe<Be;fe++)ye[fe]=i.COLOR_ATTACHMENT0+fe;ye.length=_e.length,Ue=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(ye)}function pe(z){return p!==z?(i.useProgram(z),p=z,!0):!1}const Le={[Xi]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};Le[id]=i.MIN,Le[sd]=i.MAX;const N={[rd]:i.ZERO,[od]:i.ONE,[ad]:i.SRC_COLOR,[tc]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[ld]:i.DST_ALPHA,[cd]:i.ONE_MINUS_SRC_COLOR,[nc]:i.ONE_MINUS_SRC_ALPHA,[fd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function O(z,ge,ye,Ue,_e,fe,Be,Ye,xt,lt){if(z===Ai){_===!0&&(we(i.BLEND),_=!1);return}if(_===!1&&(V(i.BLEND),_=!0),z!==ed){if(z!==g||lt!==b){if((m!==Xi||v!==Xi)&&(i.blendEquation(i.FUNC_ADD),m=Xi,v=Xi),lt)switch(z){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ec:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ol:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,M=null,w=null,y=null,E.set(0,0,0),A=0,g=z,b=lt}return}_e=_e||ge,fe=fe||ye,Be=Be||Ue,(ge!==m||_e!==v)&&(i.blendEquationSeparate(Le[ge],Le[_e]),m=ge,v=_e),(ye!==x||Ue!==M||fe!==w||Be!==y)&&(i.blendFuncSeparate(N[ye],N[Ue],N[fe],N[Be]),x=ye,M=Ue,w=fe,y=Be),(Ye.equals(E)===!1||xt!==A)&&(i.blendColor(Ye.r,Ye.g,Ye.b,xt),E.copy(Ye),A=xt),g=z,b=!1}function Z(z,ge){z.side===Zt?we(i.CULL_FACE):V(i.CULL_FACE);let ye=z.side===Vt;ge&&(ye=!ye),$(ye),z.blending===Ds&&z.transparent===!1?O(Ai):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const Ue=z.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),H(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(z){S!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),S=z)}function le(z){z!==$f?(V(i.CULL_FACE),z!==R&&(z===Ul?i.cullFace(i.BACK):z===Jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),R=z}function Te(z){z!==D&&(U&&i.lineWidth(z),D=z)}function H(z,ge,ye){z?(V(i.POLYGON_OFFSET_FILL),(F!==ge||X!==ye)&&(i.polygonOffset(ge,ye),F=ge,X=ye)):we(i.POLYGON_OFFSET_FILL)}function k(z){z?V(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function ie(z){z===void 0&&(z=i.TEXTURE0+B-1),ee!==z&&(i.activeTexture(z),ee=z)}function de(z,ge,ye){ye===void 0&&(ee===null?ye=i.TEXTURE0+B-1:ye=ee);let Ue=j[ye];Ue===void 0&&(Ue={type:void 0,texture:void 0},j[ye]=Ue),(Ue.type!==z||Ue.texture!==ge)&&(ee!==ye&&(i.activeTexture(ye),ee=ye),i.bindTexture(z,ge||J[z]),Ue.type=z,Ue.texture=ge)}function P(){const z=j[ee];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(z){ue.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ue.copy(z))}function ke(z){Ae.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ae.copy(z))}function ve(z,ge){let ye=l.get(ge);ye===void 0&&(ye=new WeakMap,l.set(ge,ye));let Ue=ye.get(z);Ue===void 0&&(Ue=i.getUniformBlockIndex(ge,z.name),ye.set(z,Ue))}function Se(z,ge){const Ue=l.get(ge).get(z);c.get(ge)!==Ue&&(i.uniformBlockBinding(ge,Ue,z.__bindingPointIndex),c.set(ge,Ue))}function je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ee=null,j={},h={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,x=null,M=null,v=null,w=null,y=null,E=new Ce(0,0,0),A=0,b=!1,S=null,R=null,D=null,F=null,X=null,ue.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:we,bindFramebuffer:Ee,drawBuffers:Q,useProgram:pe,setBlending:O,setMaterial:Z,setFlipSided:$,setCullFace:le,setLineWidth:Te,setPolygonOffset:H,setScissorTest:k,activeTexture:ie,bindTexture:de,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:ce,texImage3D:he,updateUBOMapping:ve,uniformBlockBinding:Se,texStorage2D:me,texStorage3D:Pe,texSubImage2D:te,texSubImage3D:ae,compressedTexSubImage2D:ne,compressedTexSubImage3D:De,scissor:Re,viewport:ke,reset:je}}function fx(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return d?new OffscreenCanvas(P,T):Er("canvas")}function _(P,T,G){let te=1;const ae=de(P);if((ae.width>G||ae.height>G)&&(te=G/Math.max(ae.width,ae.height)),te<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ne=Math.floor(te*ae.width),De=Math.floor(te*ae.height);h===void 0&&(h=p(ne,De));const me=T?p(ne,De):h;return me.width=ne,me.height=De,me.getContext("2d").drawImage(P,0,0,ne,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+ne+"x"+De+")."),me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,G,te,ae=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ne=T;if(T===i.RED&&(G===i.FLOAT&&(ne=i.R32F),G===i.HALF_FLOAT&&(ne=i.R16F),G===i.UNSIGNED_BYTE&&(ne=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.R8UI),G===i.UNSIGNED_SHORT&&(ne=i.R16UI),G===i.UNSIGNED_INT&&(ne=i.R32UI),G===i.BYTE&&(ne=i.R8I),G===i.SHORT&&(ne=i.R16I),G===i.INT&&(ne=i.R32I)),T===i.RG&&(G===i.FLOAT&&(ne=i.RG32F),G===i.HALF_FLOAT&&(ne=i.RG16F),G===i.UNSIGNED_BYTE&&(ne=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RG8UI),G===i.UNSIGNED_SHORT&&(ne=i.RG16UI),G===i.UNSIGNED_INT&&(ne=i.RG32UI),G===i.BYTE&&(ne=i.RG8I),G===i.SHORT&&(ne=i.RG16I),G===i.INT&&(ne=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),G===i.UNSIGNED_INT&&(ne=i.RGB32UI),G===i.BYTE&&(ne=i.RGB8I),G===i.SHORT&&(ne=i.RGB16I),G===i.INT&&(ne=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),G===i.UNSIGNED_INT&&(ne=i.RGBA32UI),G===i.BYTE&&(ne=i.RGBA8I),G===i.SHORT&&(ne=i.RGBA16I),G===i.INT&&(ne=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),T===i.RGBA){const De=ae?Po:it.getTransfer(te);G===i.FLOAT&&(ne=i.RGBA32F),G===i.HALF_FLOAT&&(ne=i.RGBA16F),G===i.UNSIGNED_BYTE&&(ne=De===mt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(P,T){let G;return P?T===null||T===Zi||T===yr?G=i.DEPTH24_STENCIL8:T===In?G=i.DEPTH32F_STENCIL8:T===vr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===yr?G=i.DEPTH_COMPONENT24:T===In?G=i.DEPTH_COMPONENT32F:T===vr&&(G=i.DEPTH_COMPONENT16),G}function w(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==$t&&P.minFilter!==tn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function y(P){const T=P.target;T.removeEventListener("dispose",y),A(T),T.isVideoTexture&&u.delete(T)}function E(P){const T=P.target;T.removeEventListener("dispose",E),S(T)}function A(P){const T=n.get(P);if(T.__webglInit===void 0)return;const G=P.source,te=f.get(G);if(te){const ae=te[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&b(P),Object.keys(te).length===0&&f.delete(G)}n.remove(P)}function b(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const G=P.source,te=f.get(G);delete te[T.__cacheKey],o.memory.textures--}function S(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(T.__webglFramebuffer[te]))for(let ae=0;ae<T.__webglFramebuffer[te].length;ae++)i.deleteFramebuffer(T.__webglFramebuffer[te][ae]);else i.deleteFramebuffer(T.__webglFramebuffer[te]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[te])}else{if(Array.isArray(T.__webglFramebuffer))for(let te=0;te<T.__webglFramebuffer.length;te++)i.deleteFramebuffer(T.__webglFramebuffer[te]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let te=0;te<T.__webglColorRenderbuffer.length;te++)T.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[te]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=P.textures;for(let te=0,ae=G.length;te<ae;te++){const ne=n.get(G[te]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(G[te])}n.remove(P)}let R=0;function D(){R=0}function F(){const P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function X(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function B(P,T){const G=n.get(P);if(P.isVideoTexture&&k(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const te=P.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,P,T);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function U(P,T){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){J(G,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function K(P,T){const G=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){J(G,P,T);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function I(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){V(G,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}const ee={[ci]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Ro]:i.MIRRORED_REPEAT},j={[$t]:i.NEAREST,[Ru]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[vo]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},oe={[Fd]:i.NEVER,[Vd]:i.ALWAYS,[Od]:i.LESS,[Ou]:i.LEQUAL,[Bd]:i.EQUAL,[Hd]:i.GEQUAL,[kd]:i.GREATER,[zd]:i.NOTEQUAL};function W(P,T){if(T.type===In&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===tn||T.magFilter===vo||T.magFilter===cr||T.magFilter===Vn||T.minFilter===tn||T.minFilter===vo||T.minFilter===cr||T.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ee[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ee[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ee[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,j[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,j[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$t||T.minFilter!==cr&&T.minFilter!==Vn||T.type===In&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ue(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",y));const te=T.source;let ae=f.get(te);ae===void 0&&(ae={},f.set(te,ae));const ne=X(T);if(ne!==P.__cacheKey){ae[ne]===void 0&&(ae[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ae[ne].usedTimes++;const De=ae[P.__cacheKey];De!==void 0&&(ae[P.__cacheKey].usedTimes--,De.usedTimes===0&&b(T)),P.__cacheKey=ne,P.__webglTexture=ae[ne].texture}return G}function Ae(P,T,G){return Math.floor(Math.floor(P/G)/T)}function be(P,T,G,te){const ne=P.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,te,T.data);else{ne.sort((he,Re)=>he.start-Re.start);let De=0;for(let he=1;he<ne.length;he++){const Re=ne[De],ke=ne[he],ve=Re.start+Re.count,Se=Ae(ke.start,T.width,4),je=Ae(Re.start,T.width,4);ke.start<=ve+1&&Se===je&&Ae(ke.start+ke.count-1,T.width,4)===Se?Re.count=Math.max(Re.count,ke.start+ke.count-Re.start):(++De,ne[De]=ke)}ne.length=De+1;const me=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let he=0,Re=ne.length;he<Re;he++){const ke=ne[he],ve=Math.floor(ke.start/4),Se=Math.ceil(ke.count/4),je=ve%T.width,z=Math.floor(ve/T.width),ge=Se,ye=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,je),i.pixelStorei(i.UNPACK_SKIP_ROWS,z),t.texSubImage2D(i.TEXTURE_2D,0,je,z,ge,ye,G,te,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function J(P,T,G){let te=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(te=i.TEXTURE_3D);const ae=ue(P,T),ne=T.source;t.bindTexture(te,P.__webglTexture,i.TEXTURE0+G);const De=n.get(ne);if(ne.version!==De.__version||ae===!0){t.activeTexture(i.TEXTURE0+G);const me=it.getPrimaries(it.workingColorSpace),Pe=T.colorSpace===Si?null:it.getPrimaries(T.colorSpace),ce=T.colorSpace===Si||me===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let he=_(T.image,!1,s.maxTextureSize);he=ie(T,he);const Re=r.convert(T.format,T.colorSpace),ke=r.convert(T.type);let ve=M(T.internalFormat,Re,ke,T.colorSpace,T.isVideoTexture);W(te,T);let Se;const je=T.mipmaps,z=T.isVideoTexture!==!0,ge=De.__version===void 0||ae===!0,ye=ne.dataReady,Ue=w(T,he);if(T.isDepthTexture)ve=v(T.format===br,T.type),ge&&(z?t.texStorage2D(i.TEXTURE_2D,1,ve,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ve,he.width,he.height,0,Re,ke,null));else if(T.isDataTexture)if(je.length>0){z&&ge&&t.texStorage2D(i.TEXTURE_2D,Ue,ve,je[0].width,je[0].height);for(let _e=0,fe=je.length;_e<fe;_e++)Se=je[_e],z?ye&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Se.width,Se.height,Re,ke,Se.data):t.texImage2D(i.TEXTURE_2D,_e,ve,Se.width,Se.height,0,Re,ke,Se.data);T.generateMipmaps=!1}else z?(ge&&t.texStorage2D(i.TEXTURE_2D,Ue,ve,he.width,he.height),ye&&be(T,he,Re,ke)):t.texImage2D(i.TEXTURE_2D,0,ve,he.width,he.height,0,Re,ke,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ve,je[0].width,je[0].height,he.depth);for(let _e=0,fe=je.length;_e<fe;_e++)if(Se=je[_e],T.format!==Mn)if(Re!==null)if(z){if(ye)if(T.layerUpdates.size>0){const Be=Ah(Se.width,Se.height,T.format,T.type);for(const Ye of T.layerUpdates){const xt=Se.data.subarray(Ye*Be/Se.data.BYTES_PER_ELEMENT,(Ye+1)*Be/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Ye,Se.width,Se.height,1,Re,xt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Se.width,Se.height,he.depth,Re,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,ve,Se.width,Se.height,he.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Se.width,Se.height,he.depth,Re,ke,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,ve,Se.width,Se.height,he.depth,0,Re,ke,Se.data)}else{z&&ge&&t.texStorage2D(i.TEXTURE_2D,Ue,ve,je[0].width,je[0].height);for(let _e=0,fe=je.length;_e<fe;_e++)Se=je[_e],T.format!==Mn?Re!==null?z?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Se.width,Se.height,Re,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,ve,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ye&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Se.width,Se.height,Re,ke,Se.data):t.texImage2D(i.TEXTURE_2D,_e,ve,Se.width,Se.height,0,Re,ke,Se.data)}else if(T.isDataArrayTexture)if(z){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ve,he.width,he.height,he.depth),ye)if(T.layerUpdates.size>0){const _e=Ah(he.width,he.height,T.format,T.type);for(const fe of T.layerUpdates){const Be=he.data.subarray(fe*_e/he.data.BYTES_PER_ELEMENT,(fe+1)*_e/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,he.width,he.height,1,Re,ke,Be)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Re,ke,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,he.width,he.height,he.depth,0,Re,ke,he.data);else if(T.isData3DTexture)z?(ge&&t.texStorage3D(i.TEXTURE_3D,Ue,ve,he.width,he.height,he.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Re,ke,he.data)):t.texImage3D(i.TEXTURE_3D,0,ve,he.width,he.height,he.depth,0,Re,ke,he.data);else if(T.isFramebufferTexture){if(ge)if(z)t.texStorage2D(i.TEXTURE_2D,Ue,ve,he.width,he.height);else{let _e=he.width,fe=he.height;for(let Be=0;Be<Ue;Be++)t.texImage2D(i.TEXTURE_2D,Be,ve,_e,fe,0,Re,ke,null),_e>>=1,fe>>=1}}else if(je.length>0){if(z&&ge){const _e=de(je[0]);t.texStorage2D(i.TEXTURE_2D,Ue,ve,_e.width,_e.height)}for(let _e=0,fe=je.length;_e<fe;_e++)Se=je[_e],z?ye&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Re,ke,Se):t.texImage2D(i.TEXTURE_2D,_e,ve,Re,ke,Se);T.generateMipmaps=!1}else if(z){if(ge){const _e=de(he);t.texStorage2D(i.TEXTURE_2D,Ue,ve,_e.width,_e.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,ke,he)}else t.texImage2D(i.TEXTURE_2D,0,ve,Re,ke,he);g(T)&&m(te),De.__version=ne.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function V(P,T,G){if(T.image.length!==6)return;const te=ue(P,T),ae=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const ne=n.get(ae);if(ae.version!==ne.__version||te===!0){t.activeTexture(i.TEXTURE0+G);const De=it.getPrimaries(it.workingColorSpace),me=T.colorSpace===Si?null:it.getPrimaries(T.colorSpace),Pe=T.colorSpace===Si||De===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const ce=T.isCompressedTexture||T.image[0].isCompressedTexture,he=T.image[0]&&T.image[0].isDataTexture,Re=[];for(let fe=0;fe<6;fe++)!ce&&!he?Re[fe]=_(T.image[fe],!0,s.maxCubemapSize):Re[fe]=he?T.image[fe].image:T.image[fe],Re[fe]=ie(T,Re[fe]);const ke=Re[0],ve=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),je=M(T.internalFormat,ve,Se,T.colorSpace),z=T.isVideoTexture!==!0,ge=ne.__version===void 0||te===!0,ye=ae.dataReady;let Ue=w(T,ke);W(i.TEXTURE_CUBE_MAP,T);let _e;if(ce){z&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,je,ke.width,ke.height);for(let fe=0;fe<6;fe++){_e=Re[fe].mipmaps;for(let Be=0;Be<_e.length;Be++){const Ye=_e[Be];T.format!==Mn?ve!==null?z?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,0,0,Ye.width,Ye.height,ve,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,je,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,0,0,Ye.width,Ye.height,ve,Se,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be,je,Ye.width,Ye.height,0,ve,Se,Ye.data)}}}else{if(_e=T.mipmaps,z&&ge){_e.length>0&&Ue++;const fe=de(Re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,je,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(he){z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Re[fe].width,Re[fe].height,ve,Se,Re[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,je,Re[fe].width,Re[fe].height,0,ve,Se,Re[fe].data);for(let Be=0;Be<_e.length;Be++){const xt=_e[Be].image[fe].image;z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,0,0,xt.width,xt.height,ve,Se,xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,je,xt.width,xt.height,0,ve,Se,xt.data)}}else{z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ve,Se,Re[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,je,ve,Se,Re[fe]);for(let Be=0;Be<_e.length;Be++){const Ye=_e[Be];z?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,0,0,ve,Se,Ye.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Be+1,je,ve,Se,Ye.image[fe])}}}g(T)&&m(i.TEXTURE_CUBE_MAP),ne.__version=ae.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function we(P,T,G,te,ae,ne){const De=r.convert(G.format,G.colorSpace),me=r.convert(G.type),Pe=M(G.internalFormat,De,me,G.colorSpace),ce=n.get(T),he=n.get(G);if(he.__renderTarget=T,!ce.__hasExternalTextures){const Re=Math.max(1,T.width>>ne),ke=Math.max(1,T.height>>ne);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,ne,Pe,Re,ke,T.depth,0,De,me,null):t.texImage2D(ae,ne,Pe,Re,ke,0,De,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),H(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ae,he.__webglTexture,0,Te(T)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ae,he.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(P,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const te=T.depthTexture,ae=te&&te.isDepthTexture?te.type:null,ne=v(T.stencilBuffer,ae),De=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=Te(T);H(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ne,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ne,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ne,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,P)}else{const te=T.textures;for(let ae=0;ae<te.length;ae++){const ne=te[ae],De=r.convert(ne.format,ne.colorSpace),me=r.convert(ne.type),Pe=M(ne.internalFormat,De,me,ne.colorSpace),ce=Te(T);G&&H(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Pe,T.width,T.height):H(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,Pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const te=n.get(T.depthTexture);te.__renderTarget=T,(!te.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const ae=te.__webglTexture,ne=Te(T);if(T.depthTexture.format===Mr)H(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(T.depthTexture.format===br)H(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function pe(P){const T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const te=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),te){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,te.removeEventListener("dispose",ae)};te.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=te}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");const te=P.texture.mipmaps;te&&te.length>0?Q(T.__webglFramebuffer[0],P):Q(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[te]),T.__webglDepthbuffer[te]===void 0)T.__webglDepthbuffer[te]=i.createRenderbuffer(),Ee(T.__webglDepthbuffer[te],P,!1);else{const ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ne)}}else{const te=P.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ee(T.__webglDepthbuffer,P,!1);else{const ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(P,T,G){const te=n.get(P);T!==void 0&&we(te.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&pe(P)}function N(P){const T=P.texture,G=n.get(P),te=n.get(T);P.addEventListener("dispose",E);const ae=P.textures,ne=P.isWebGLCubeRenderTarget===!0,De=ae.length>1;if(De||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=T.version,o.memory.textures++),ne){G.__webglFramebuffer=[];for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[me]=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)G.__webglFramebuffer[me][Pe]=i.createFramebuffer()}else G.__webglFramebuffer[me]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let me=0;me<T.mipmaps.length;me++)G.__webglFramebuffer[me]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(De)for(let me=0,Pe=ae.length;me<Pe;me++){const ce=n.get(ae[me]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&H(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let me=0;me<ae.length;me++){const Pe=ae[me];G.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[me]);const ce=r.convert(Pe.format,Pe.colorSpace),he=r.convert(Pe.type),Re=M(Pe.internalFormat,ce,he,Pe.colorSpace,P.isXRRenderTarget===!0),ke=Te(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Re,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,G.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),W(i.TEXTURE_CUBE_MAP,T);for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)we(G.__webglFramebuffer[me][Pe],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Pe);else we(G.__webglFramebuffer[me],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(T)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let me=0,Pe=ae.length;me<Pe;me++){const ce=ae[me],he=n.get(ce);let Re=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Re=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,he.__webglTexture),W(Re,ce),we(G.__webglFramebuffer,P,ce,i.COLOR_ATTACHMENT0+me,Re,0),g(ce)&&m(Re)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),W(me,T),T.mipmaps&&T.mipmaps.length>0)for(let Pe=0;Pe<T.mipmaps.length;Pe++)we(G.__webglFramebuffer[Pe],P,T,i.COLOR_ATTACHMENT0,me,Pe);else we(G.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,me,0);g(T)&&m(me),t.unbindTexture()}P.depthBuffer&&pe(P)}function O(P){const T=P.textures;for(let G=0,te=T.length;G<te;G++){const ae=T[G];if(g(ae)){const ne=x(P),De=n.get(ae).__webglTexture;t.bindTexture(ne,De),m(ne),t.unbindTexture()}}}const Z=[],$=[];function le(P){if(P.samples>0){if(H(P)===!1){const T=P.textures,G=P.width,te=P.height;let ae=i.COLOR_BUFFER_BIT;const ne=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(P),me=T.length>1;if(me)for(let ce=0;ce<T.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);const Pe=P.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let ce=0;ce<T.length;ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[ce]);const he=n.get(T[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,G,te,0,0,G,te,ae,i.NEAREST),c===!0&&(Z.length=0,$.length=0,Z.push(i.COLOR_ATTACHMENT0+ce),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Z.push(ne),$.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let ce=0;ce<T.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,De.__webglColorRenderbuffer[ce]);const he=n.get(T[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Te(P){return Math.min(s.maxSamples,P.samples)}function H(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function k(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function ie(P,T){const G=P.colorSpace,te=P.format,ae=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Jt&&G!==Si&&(it.getTransfer(G)===mt?(te!==Mn||ae!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function de(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=U,this.setTexture3D=K,this.setTextureCube=I,this.rebindTextures=Le,this.setupRenderTarget=N,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=we,this.useMultisampledRTT=H}function dx(i,e){function t(n,s=Si){let r;const o=it.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cu)return i.BYTE;if(n===Pu)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Pr)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===Nu)return i.RGB;if(n===Mn)return i.RGBA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===Ir)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===Uu)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===yo||n===Mo||n===bo||n===So)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gc||n===_c||n===xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gc||n===_c)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vc||n===yc||n===Mc||n===bc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ac)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Nc||n===Uc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dc)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===Bc||n===kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`;class gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new tf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Sn({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _x extends Pi{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new gx,m={},x=t.getContextAttributes();let M=null,v=null;const w=[],y=[],E=new Me;let A=null;const b=new Kt;b.viewport=new ct;const S=new Kt;S.viewport=new ct;const R=[b,S],D=new w0;let F=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let V=w[J];return V===void 0&&(V=new Sa,w[J]=V),V.getTargetRaySpace()},this.getControllerGrip=function(J){let V=w[J];return V===void 0&&(V=new Sa,w[J]=V),V.getGripSpace()},this.getHand=function(J){let V=w[J];return V===void 0&&(V=new Sa,w[J]=V),V.getHandSpace()};function B(J){const V=y.indexOf(J.inputSource);if(V===-1)return;const we=w[V];we!==void 0&&(we.update(J.inputSource,J.frame,l||o),we.dispatchEvent({type:J.type,data:J.inputSource}))}function U(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",K);for(let J=0;J<w.length;J++){const V=y[J];V!==null&&(y[J]=null,w[J].disconnect(V))}F=null,X=null,g.reset();for(const J in m)delete m[J];e.setRenderTarget(M),d=null,f=null,h=null,s=null,v=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",U),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ee=null,Q=null;x.depth&&(Q=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=x.stencil?br:Mr,Ee=x.stencil?yr:Zi);const pe={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new $i(f.textureWidth,f.textureHeight,{format:Mn,type:qn,depthTexture:new ef(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const we={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new $i(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(J){for(let V=0;V<J.removed.length;V++){const we=J.removed[V],Ee=y.indexOf(we);Ee>=0&&(y[Ee]=null,w[Ee].disconnect(we))}for(let V=0;V<J.added.length;V++){const we=J.added[V];let Ee=y.indexOf(we);if(Ee===-1){for(let pe=0;pe<w.length;pe++)if(pe>=y.length){y.push(we),Ee=pe;break}else if(y[pe]===null){y[pe]=we,Ee=pe;break}if(Ee===-1)break}const Q=w[Ee];Q&&Q.connect(we)}}const I=new L,ee=new L;function j(J,V,we){I.setFromMatrixPosition(V.matrixWorld),ee.setFromMatrixPosition(we.matrixWorld);const Ee=I.distanceTo(ee),Q=V.projectionMatrix.elements,pe=we.projectionMatrix.elements,Le=Q[14]/(Q[10]-1),N=Q[14]/(Q[10]+1),O=(Q[9]+1)/Q[5],Z=(Q[9]-1)/Q[5],$=(Q[8]-1)/Q[0],le=(pe[8]+1)/pe[0],Te=Le*$,H=Le*le,k=Ee/(-$+le),ie=k*-$;if(V.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ie),J.translateZ(k),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Q[10]===-1)J.projectionMatrix.copy(V.projectionMatrix),J.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const de=Le+k,P=N+k,T=Te-ie,G=H+(Ee-ie),te=O*N/P*de,ae=Z*N/P*de;J.projectionMatrix.makePerspective(T,G,te,ae,de,P),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function oe(J,V){V===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(V.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let V=J.near,we=J.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(we=g.depthFar)),D.near=S.near=b.near=V,D.far=S.far=b.far=we,(F!==D.near||X!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,X=D.far),D.layers.mask=J.layers.mask|6,b.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;const Ee=J.parent,Q=D.cameras;oe(D,Ee);for(let pe=0;pe<Q.length;pe++)oe(Q[pe],Ee);Q.length===2?j(D,b,S):D.projectionMatrix.copy(b.projectionMatrix),W(J,D,Ee)};function W(J,V,we){we===null?J.matrix.copy(V.matrixWorld):(J.matrix.copy(we.matrixWorld),J.matrix.invert(),J.matrix.multiply(V.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(V.projectionMatrix),J.projectionMatrixInverse.copy(V.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ks*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(J){return m[J]};let ue=null;function Ae(J,V){if(u=V.getViewerPose(l||o),p=V,u!==null){const we=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Ee=!1;we.length!==D.cameras.length&&(D.cameras.length=0,Ee=!0);for(let N=0;N<we.length;N++){const O=we[N];let Z=null;if(d!==null)Z=d.getViewport(O);else{const le=h.getViewSubImage(f,O);Z=le.viewport,N===0&&(e.setRenderTargetTextures(v,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(v))}let $=R[N];$===void 0&&($=new Kt,$.layers.enable(N),$.viewport=new ct,R[N]=$),$.matrix.fromArray(O.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(O.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Z.x,Z.y,Z.width,Z.height),N===0&&(D.matrix.copy($.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ee===!0&&D.cameras.push($)}const Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const N=h.getDepthInformation(we[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(Q&&Q.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let N=0;N<we.length;N++){const O=we[N].camera;if(O){let Z=m[O];Z||(Z=new tf,m[O]=Z);const $=h.getCameraImage(O);Z.sourceTexture=$}}}}for(let we=0;we<w.length;we++){const Ee=y[we],Q=w[we];Ee!==null&&Q!==void 0&&Q.update(Ee,V,l||o)}ue&&ue(J,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),p=null}const be=new uf;be.setAnimationLoop(Ae),this.setAnimationLoop=function(J){ue=J},this.dispose=function(){}}}const ki=new bn,xx=new Xe;function vx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Wu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,x,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Vt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Vt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=e.get(m),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,ki.copy(v),ki.x*=-1,ki.y*=-1,ki.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),g.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(ki)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yx(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=s[x.id];v===void 0&&(p(x),v=u(x),s[x.id]=v,x.addEventListener("dispose",g));const w=M.program;n.updateUBOMapping(x,w);const y=e.render.frame;r[x.id]!==y&&(f(x),r[x.id]=y)}function u(x){const M=h();x.__bindingPointIndex=M;const v=i.createBuffer(),w=x.__size,y=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=s[x.id],v=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,E=v.length;y<E;y++){const A=Array.isArray(v[y])?v[y]:[v[y]];for(let b=0,S=A.length;b<S;b++){const R=A[b];if(d(R,y,b,w)===!0){const D=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let B=0;B<F.length;B++){const U=F[B],K=_(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+X,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,X),X+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,v,w){const y=x.value,E=M+"_"+v;if(w[E]===void 0)return typeof y=="number"||typeof y=="boolean"?w[E]=y:w[E]=y.clone(),!0;{const A=w[E];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return w[E]=y,!0}else if(A.equals(y)===!1)return A.copy(y),!0}return!1}function p(x){const M=x.uniforms;let v=0;const w=16;for(let E=0,A=M.length;E<A;E++){const b=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,R=b.length;S<R;S++){const D=b[S],F=Array.isArray(D.value)?D.value:[D.value];for(let X=0,B=F.length;X<B;X++){const U=F[X],K=_(U),I=v%w,ee=I%K.boundary,j=I+ee;v+=ee,j!==0&&w-j<K.storage&&(v+=w-j),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=K.storage}}}const y=v%w;return y>0&&(v+=w-y),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class Mx{constructor(e={}){const{canvas:t=op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let w=!1;this._outputColorSpace=ut;let y=0,E=0,A=null,b=-1,S=null;const R=new ct,D=new ct;let F=null;const X=new Ce(0);let B=0,U=t.width,K=t.height,I=1,ee=null,j=null;const oe=new ct(0,0,U,K),W=new ct(0,0,U,K);let ue=!1;const Ae=new Yo;let be=!1,J=!1;const V=new Xe,we=new L,Ee=new ct,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function Le(){return A===null?I:1}let N=n;function O(C,q){return t.getContext(C,q)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qc}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){const q="webgl2";if(N=O(q,C),N===null)throw O(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Z,$,le,Te,H,k,ie,de,P,T,G,te,ae,ne,De,me,Pe,ce,he,Re,ke,ve,Se,je;function z(){Z=new I1(N),Z.init(),ve=new dx(N,Z),$=new w1(N,Z,e,ve),le=new ux(N,Z),$.reversedDepthBuffer&&f&&le.buffers.depth.setReversed(!0),Te=new N1(N),H=new J_,k=new fx(N,Z,le,H,$,ve,Te),ie=new T1(v),de=new P1(v),P=new z0(N),Se=new b1(N,P),T=new L1(N,P,Te,Se),G=new F1(N,T,P,Te),he=new U1(N,$,k),me=new E1(H),te=new $_(v,ie,de,Z,$,Se,me),ae=new vx(v,H),ne=new ex,De=new ox(Z),ce=new M1(v,ie,de,le,G,d,c),Pe=new lx(v,G,$),je=new yx(N,Te,$,le),Re=new S1(N,Z,Te),ke=new D1(N,Z,Te),Te.programs=te.programs,v.capabilities=$,v.extensions=Z,v.properties=H,v.renderLists=ne,v.shadowMap=Pe,v.state=le,v.info=Te}z();const ge=new _x(v,N);this.xr=ge,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=Z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(C){C!==void 0&&(I=C,this.setSize(U,K,!1))},this.getSize=function(C){return C.set(U,K)},this.setSize=function(C,q,se=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,K=q,t.width=Math.floor(C*I),t.height=Math.floor(q*I),se===!0&&(t.style.width=C+"px",t.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(U*I,K*I).floor()},this.setDrawingBufferSize=function(C,q,se){U=C,K=q,I=se,t.width=Math.floor(C*se),t.height=Math.floor(q*se),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(oe)},this.setViewport=function(C,q,se,re){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,q,se,re),le.viewport(R.copy(oe).multiplyScalar(I).round())},this.getScissor=function(C){return C.copy(W)},this.setScissor=function(C,q,se,re){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,q,se,re),le.scissor(D.copy(W).multiplyScalar(I).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(C){le.setScissorTest(ue=C)},this.setOpaqueSort=function(C){ee=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(C=!0,q=!0,se=!0){let re=0;if(C){let Y=!1;if(A!==null){const xe=A.texture.format;Y=xe===al||xe===ol||xe===rl}if(Y){const xe=A.texture.type,Ne=xe===qn||xe===Zi||xe===vr||xe===yr||xe===il||xe===sl,Oe=ce.getClearColor(),Fe=ce.getClearAlpha(),We=Oe.r,qe=Oe.g,Ve=Oe.b;Ne?(p[0]=We,p[1]=qe,p[2]=Ve,p[3]=Fe,N.clearBufferuiv(N.COLOR,0,p)):(_[0]=We,_[1]=qe,_[2]=Ve,_[3]=Fe,N.clearBufferiv(N.COLOR,0,_))}else re|=N.COLOR_BUFFER_BIT}q&&(re|=N.DEPTH_BUFFER_BIT),se&&(re|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ce.dispose(),ne.dispose(),De.dispose(),H.dispose(),ie.dispose(),de.dispose(),G.dispose(),Se.dispose(),je.dispose(),te.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Fn),ge.removeEventListener("sessionend",Al),Li.stop()};function ye(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const C=Te.autoReset,q=Pe.enabled,se=Pe.autoUpdate,re=Pe.needsUpdate,Y=Pe.type;z(),Te.autoReset=C,Pe.enabled=q,Pe.autoUpdate=se,Pe.needsUpdate=re,Pe.type=Y}function _e(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function fe(C){const q=C.target;q.removeEventListener("dispose",fe),Be(q)}function Be(C){Ye(C),H.remove(C)}function Ye(C){const q=H.get(C).programs;q!==void 0&&(q.forEach(function(se){te.releaseProgram(se)}),C.isShaderMaterial&&te.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,se,re,Y,xe){q===null&&(q=Q);const Ne=Y.isMesh&&Y.matrixWorld.determinant()<0,Oe=kf(C,q,se,re,Y);le.setMaterial(re,Ne);let Fe=se.index,We=1;if(re.wireframe===!0){if(Fe=T.getWireframeAttribute(se),Fe===void 0)return;We=2}const qe=se.drawRange,Ve=se.attributes.position;let nt=qe.start*We,pt=(qe.start+qe.count)*We;xe!==null&&(nt=Math.max(nt,xe.start*We),pt=Math.min(pt,(xe.start+xe.count)*We)),Fe!==null?(nt=Math.max(nt,0),pt=Math.min(pt,Fe.count)):Ve!=null&&(nt=Math.max(nt,0),pt=Math.min(pt,Ve.count));const Et=pt-nt;if(Et<0||Et===1/0)return;Se.setup(Y,re,Oe,se,Fe);let vt,_t=Re;if(Fe!==null&&(vt=P.get(Fe),_t=ke,_t.setIndex(vt)),Y.isMesh)re.wireframe===!0?(le.setLineWidth(re.wireframeLinewidth*Le()),_t.setMode(N.LINES)):_t.setMode(N.TRIANGLES);else if(Y.isLine){let Ge=re.linewidth;Ge===void 0&&(Ge=1),le.setLineWidth(Ge*Le()),Y.isLineSegments?_t.setMode(N.LINES):Y.isLineLoop?_t.setMode(N.LINE_LOOP):_t.setMode(N.LINE_STRIP)}else Y.isPoints?_t.setMode(N.POINTS):Y.isSprite&&_t.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))_t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ge=Y._multiDrawStarts,bt=Y._multiDrawCounts,ot=Y._multiDrawCount,sn=Fe?P.get(Fe).bytesPerElement:1,is=H.get(re).currentProgram.getUniforms();for(let rn=0;rn<ot;rn++)is.setValue(N,"_gl_DrawID",rn),_t.render(Ge[rn]/sn,bt[rn])}else if(Y.isInstancedMesh)_t.renderInstances(nt,Et,Y.count);else if(se.isInstancedBufferGeometry){const Ge=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,bt=Math.min(se.instanceCount,Ge);_t.renderInstances(nt,Et,bt)}else _t.render(nt,Et)};function xt(C,q,se){C.transparent===!0&&C.side===Zt&&C.forceSinglePass===!1?(C.side=Vt,C.needsUpdate=!0,Or(C,q,se),C.side=Xn,C.needsUpdate=!0,Or(C,q,se),C.side=Zt):Or(C,q,se)}this.compile=function(C,q,se=null){se===null&&(se=C),m=De.get(se),m.init(q),M.push(m),se.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),C!==se&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const re=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const xe=Y.material;if(xe)if(Array.isArray(xe))for(let Ne=0;Ne<xe.length;Ne++){const Oe=xe[Ne];xt(Oe,se,Y),re.add(Oe)}else xt(xe,se,Y),re.add(xe)}),m=M.pop(),re},this.compileAsync=function(C,q,se=null){const re=this.compile(C,q,se);return new Promise(Y=>{function xe(){if(re.forEach(function(Ne){H.get(Ne).currentProgram.isReady()&&re.delete(Ne)}),re.size===0){Y(C);return}setTimeout(xe,10)}Z.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let lt=null;function Yn(C){lt&&lt(C)}function Fn(){Li.stop()}function Al(){Li.start()}const Li=new uf;Li.setAnimationLoop(Yn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(C){lt=C,ge.setAnimationLoop(C),C===null?Li.stop():Li.start()},ge.addEventListener("sessionstart",Fn),ge.addEventListener("sessionend",Al),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(q),q=ge.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,q,A),m=De.get(C,M.length),m.init(q),M.push(m),V.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),Ae.setFromProjectionMatrix(V,Gn,q.reversedDepth),J=this.localClippingEnabled,be=me.init(this.clippingPlanes,J),g=ne.get(C,x.length),g.init(),x.push(g),ge.enabled===!0&&ge.isPresenting===!0){const xe=v.xr.getDepthSensingMesh();xe!==null&&ea(xe,q,-1/0,v.sortObjects)}ea(C,q,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ee,j),pe=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,pe&&ce.addToRenderList(g,C),this.info.render.frame++,be===!0&&me.beginShadows();const se=m.state.shadowsArray;Pe.render(se,C,q),be===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=g.opaque,Y=g.transmissive;if(m.setupLights(),q.isArrayCamera){const xe=q.cameras;if(Y.length>0)for(let Ne=0,Oe=xe.length;Ne<Oe;Ne++){const Fe=xe[Ne];Cl(re,Y,C,Fe)}pe&&ce.render(C);for(let Ne=0,Oe=xe.length;Ne<Oe;Ne++){const Fe=xe[Ne];Rl(g,C,Fe,Fe.viewport)}}else Y.length>0&&Cl(re,Y,C,q),pe&&ce.render(C),Rl(g,C,q);A!==null&&E===0&&(k.updateMultisampleRenderTarget(A),k.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,q),Se.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],be===!0&&me.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function ea(C,q,se,re){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Ae.intersectsSprite(C)){re&&Ee.setFromMatrixPosition(C.matrixWorld).applyMatrix4(V);const Ne=G.update(C),Oe=C.material;Oe.visible&&g.push(C,Ne,Oe,se,Ee.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Ae.intersectsObject(C))){const Ne=G.update(C),Oe=C.material;if(re&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ee.copy(C.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Ee.copy(Ne.boundingSphere.center)),Ee.applyMatrix4(C.matrixWorld).applyMatrix4(V)),Array.isArray(Oe)){const Fe=Ne.groups;for(let We=0,qe=Fe.length;We<qe;We++){const Ve=Fe[We],nt=Oe[Ve.materialIndex];nt&&nt.visible&&g.push(C,Ne,nt,se,Ee.z,Ve)}}else Oe.visible&&g.push(C,Ne,Oe,se,Ee.z,null)}}const xe=C.children;for(let Ne=0,Oe=xe.length;Ne<Oe;Ne++)ea(xe[Ne],q,se,re)}function Rl(C,q,se,re){const Y=C.opaque,xe=C.transmissive,Ne=C.transparent;m.setupLightsView(se),be===!0&&me.setGlobalState(v.clippingPlanes,se),re&&le.viewport(R.copy(re)),Y.length>0&&Fr(Y,q,se),xe.length>0&&Fr(xe,q,se),Ne.length>0&&Fr(Ne,q,se),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Cl(C,q,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[re.id]===void 0&&(m.state.transmissionRenderTarget[re.id]=new $i(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Pr:qn,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const xe=m.state.transmissionRenderTarget[re.id],Ne=re.viewport||R;xe.setSize(Ne.z*v.transmissionResolutionScale,Ne.w*v.transmissionResolutionScale);const Oe=v.getRenderTarget(),Fe=v.getActiveCubeFace(),We=v.getActiveMipmapLevel();v.setRenderTarget(xe),v.getClearColor(X),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),pe&&ce.render(se);const qe=v.toneMapping;v.toneMapping=Ri;const Ve=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),m.setupLightsView(re),be===!0&&me.setGlobalState(v.clippingPlanes,re),Fr(C,se,re),k.updateMultisampleRenderTarget(xe),k.updateRenderTargetMipmap(xe),Z.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let pt=0,Et=q.length;pt<Et;pt++){const vt=q[pt],_t=vt.object,Ge=vt.geometry,bt=vt.material,ot=vt.group;if(bt.side===Zt&&_t.layers.test(re.layers)){const sn=bt.side;bt.side=Vt,bt.needsUpdate=!0,Pl(_t,se,re,Ge,bt,ot),bt.side=sn,bt.needsUpdate=!0,nt=!0}}nt===!0&&(k.updateMultisampleRenderTarget(xe),k.updateRenderTargetMipmap(xe))}v.setRenderTarget(Oe,Fe,We),v.setClearColor(X,B),Ve!==void 0&&(re.viewport=Ve),v.toneMapping=qe}function Fr(C,q,se){const re=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,xe=C.length;Y<xe;Y++){const Ne=C[Y],Oe=Ne.object,Fe=Ne.geometry,We=Ne.group;let qe=Ne.material;qe.allowOverride===!0&&re!==null&&(qe=re),Oe.layers.test(se.layers)&&Pl(Oe,q,se,Fe,qe,We)}}function Pl(C,q,se,re,Y,xe){C.onBeforeRender(v,q,se,re,Y,xe),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(v,q,se,re,C,xe),Y.transparent===!0&&Y.side===Zt&&Y.forceSinglePass===!1?(Y.side=Vt,Y.needsUpdate=!0,v.renderBufferDirect(se,q,re,Y,C,xe),Y.side=Xn,Y.needsUpdate=!0,v.renderBufferDirect(se,q,re,Y,C,xe),Y.side=Zt):v.renderBufferDirect(se,q,re,Y,C,xe),C.onAfterRender(v,q,se,re,Y,xe)}function Or(C,q,se){q.isScene!==!0&&(q=Q);const re=H.get(C),Y=m.state.lights,xe=m.state.shadowsArray,Ne=Y.state.version,Oe=te.getParameters(C,Y.state,xe,q,se),Fe=te.getProgramCacheKey(Oe);let We=re.programs;re.environment=C.isMeshStandardMaterial?q.environment:null,re.fog=q.fog,re.envMap=(C.isMeshStandardMaterial?de:ie).get(C.envMap||re.environment),re.envMapRotation=re.environment!==null&&C.envMap===null?q.environmentRotation:C.envMapRotation,We===void 0&&(C.addEventListener("dispose",fe),We=new Map,re.programs=We);let qe=We.get(Fe);if(qe!==void 0){if(re.currentProgram===qe&&re.lightsStateVersion===Ne)return Ll(C,Oe),qe}else Oe.uniforms=te.getUniforms(C),C.onBeforeCompile(Oe,v),qe=te.acquireProgram(Oe,Fe),We.set(Fe,qe),re.uniforms=Oe.uniforms;const Ve=re.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ve.clippingPlanes=me.uniform),Ll(C,Oe),re.needsLights=Hf(C),re.lightsStateVersion=Ne,re.needsLights&&(Ve.ambientLightColor.value=Y.state.ambient,Ve.lightProbe.value=Y.state.probe,Ve.directionalLights.value=Y.state.directional,Ve.directionalLightShadows.value=Y.state.directionalShadow,Ve.spotLights.value=Y.state.spot,Ve.spotLightShadows.value=Y.state.spotShadow,Ve.rectAreaLights.value=Y.state.rectArea,Ve.ltc_1.value=Y.state.rectAreaLTC1,Ve.ltc_2.value=Y.state.rectAreaLTC2,Ve.pointLights.value=Y.state.point,Ve.pointLightShadows.value=Y.state.pointShadow,Ve.hemisphereLights.value=Y.state.hemi,Ve.directionalShadowMap.value=Y.state.directionalShadowMap,Ve.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ve.spotShadowMap.value=Y.state.spotShadowMap,Ve.spotLightMatrix.value=Y.state.spotLightMatrix,Ve.spotLightMap.value=Y.state.spotLightMap,Ve.pointShadowMap.value=Y.state.pointShadowMap,Ve.pointShadowMatrix.value=Y.state.pointShadowMatrix),re.currentProgram=qe,re.uniformsList=null,qe}function Il(C){if(C.uniformsList===null){const q=C.currentProgram.getUniforms();C.uniformsList=wo.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function Ll(C,q){const se=H.get(C);se.outputColorSpace=q.outputColorSpace,se.batching=q.batching,se.batchingColor=q.batchingColor,se.instancing=q.instancing,se.instancingColor=q.instancingColor,se.instancingMorph=q.instancingMorph,se.skinning=q.skinning,se.morphTargets=q.morphTargets,se.morphNormals=q.morphNormals,se.morphColors=q.morphColors,se.morphTargetsCount=q.morphTargetsCount,se.numClippingPlanes=q.numClippingPlanes,se.numIntersection=q.numClipIntersection,se.vertexAlphas=q.vertexAlphas,se.vertexTangents=q.vertexTangents,se.toneMapping=q.toneMapping}function kf(C,q,se,re,Y){q.isScene!==!0&&(q=Q),k.resetTextureUnits();const xe=q.fog,Ne=re.isMeshStandardMaterial?q.environment:null,Oe=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Jt,Fe=(re.isMeshStandardMaterial?de:ie).get(re.envMap||Ne),We=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,qe=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ve=!!se.morphAttributes.position,nt=!!se.morphAttributes.normal,pt=!!se.morphAttributes.color;let Et=Ri;re.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Et=v.toneMapping);const vt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,_t=vt!==void 0?vt.length:0,Ge=H.get(re),bt=m.state.lights;if(be===!0&&(J===!0||C!==S)){const Gt=C===S&&re.id===b;me.setState(re,C,Gt)}let ot=!1;re.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==bt.state.version||Ge.outputColorSpace!==Oe||Y.isBatchedMesh&&Ge.batching===!1||!Y.isBatchedMesh&&Ge.batching===!0||Y.isBatchedMesh&&Ge.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ge.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ge.instancing===!1||!Y.isInstancedMesh&&Ge.instancing===!0||Y.isSkinnedMesh&&Ge.skinning===!1||!Y.isSkinnedMesh&&Ge.skinning===!0||Y.isInstancedMesh&&Ge.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ge.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ge.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ge.instancingMorph===!1&&Y.morphTexture!==null||Ge.envMap!==Fe||re.fog===!0&&Ge.fog!==xe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==me.numPlanes||Ge.numIntersection!==me.numIntersection)||Ge.vertexAlphas!==We||Ge.vertexTangents!==qe||Ge.morphTargets!==Ve||Ge.morphNormals!==nt||Ge.morphColors!==pt||Ge.toneMapping!==Et||Ge.morphTargetsCount!==_t)&&(ot=!0):(ot=!0,Ge.__version=re.version);let sn=Ge.currentProgram;ot===!0&&(sn=Or(re,q,Y));let is=!1,rn=!1,qs=!1;const St=sn.getUniforms(),pn=Ge.uniforms;if(le.useProgram(sn.program)&&(is=!0,rn=!0,qs=!0),re.id!==b&&(b=re.id,rn=!0),is||S!==C){le.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),St.setValue(N,"projectionMatrix",C.projectionMatrix),St.setValue(N,"viewMatrix",C.matrixWorldInverse);const Qt=St.map.cameraPosition;Qt!==void 0&&Qt.setValue(N,we.setFromMatrixPosition(C.matrixWorld)),$.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&St.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,rn=!0,qs=!0)}if(Y.isSkinnedMesh){St.setOptional(N,Y,"bindMatrix"),St.setOptional(N,Y,"bindMatrixInverse");const Gt=Y.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),St.setValue(N,"boneTexture",Gt.boneTexture,k))}Y.isBatchedMesh&&(St.setOptional(N,Y,"batchingTexture"),St.setValue(N,"batchingTexture",Y._matricesTexture,k),St.setOptional(N,Y,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",Y._indirectTexture,k),St.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",Y._colorsTexture,k));const mn=se.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&he.update(Y,se,sn),(rn||Ge.receiveShadow!==Y.receiveShadow)&&(Ge.receiveShadow=Y.receiveShadow,St.setValue(N,"receiveShadow",Y.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(pn.envMap.value=Fe,pn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&q.environment!==null&&(pn.envMapIntensity.value=q.environmentIntensity),rn&&(St.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ge.needsLights&&zf(pn,qs),xe&&re.fog===!0&&ae.refreshFogUniforms(pn,xe),ae.refreshMaterialUniforms(pn,re,I,K,m.state.transmissionRenderTarget[C.id]),wo.upload(N,Il(Ge),pn,k)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(wo.upload(N,Il(Ge),pn,k),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&St.setValue(N,"center",Y.center),St.setValue(N,"modelViewMatrix",Y.modelViewMatrix),St.setValue(N,"normalMatrix",Y.normalMatrix),St.setValue(N,"modelMatrix",Y.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const Gt=re.uniformsGroups;for(let Qt=0,ta=Gt.length;Qt<ta;Qt++){const Di=Gt[Qt];je.update(Di,sn),je.bind(Di,sn)}}return sn}function zf(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Hf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,q,se){const re=H.get(C);re.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),H.get(C.texture).__webglTexture=q,H.get(C.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:se,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,q){const se=H.get(C);se.__webglFramebuffer=q,se.__useDefaultFramebuffer=q===void 0};const Vf=N.createFramebuffer();this.setRenderTarget=function(C,q=0,se=0){A=C,y=q,E=se;let re=!0,Y=null,xe=!1,Ne=!1;if(C){const Fe=H.get(C);if(Fe.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(N.FRAMEBUFFER,null),re=!1;else if(Fe.__webglFramebuffer===void 0)k.setupRenderTarget(C);else if(Fe.__hasExternalTextures)k.rebindTextures(C,H.get(C.texture).__webglTexture,H.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ve=C.depthTexture;if(Fe.__boundDepthTexture!==Ve){if(Ve!==null&&H.has(Ve)&&(C.width!==Ve.image.width||C.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(C)}}const We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ne=!0);const qe=H.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[q])?Y=qe[q][se]:Y=qe[q],xe=!0):C.samples>0&&k.useMultisampledRTT(C)===!1?Y=H.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?Y=qe[se]:Y=qe,R.copy(C.viewport),D.copy(C.scissor),F=C.scissorTest}else R.copy(oe).multiplyScalar(I).floor(),D.copy(W).multiplyScalar(I).floor(),F=ue;if(se!==0&&(Y=Vf),le.bindFramebuffer(N.FRAMEBUFFER,Y)&&re&&le.drawBuffers(C,Y),le.viewport(R),le.scissor(D),le.setScissorTest(F),xe){const Fe=H.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+q,Fe.__webglTexture,se)}else if(Ne){const Fe=q;for(let We=0;We<C.textures.length;We++){const qe=H.get(C.textures[We]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+We,qe.__webglTexture,se,Fe)}}else if(C!==null&&se!==0){const Fe=H.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,se)}b=-1},this.readRenderTargetPixels=function(C,q,se,re,Y,xe,Ne,Oe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=H.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Fe=Fe[Ne]),Fe){le.bindFramebuffer(N.FRAMEBUFFER,Fe);try{const We=C.textures[Oe],qe=We.format,Ve=We.type;if(!$.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-re&&se>=0&&se<=C.height-Y&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Oe),N.readPixels(q,se,re,Y,ve.convert(qe),ve.convert(Ve),xe))}finally{const We=A!==null?H.get(A).__webglFramebuffer:null;le.bindFramebuffer(N.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(C,q,se,re,Y,xe,Ne,Oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=H.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Fe=Fe[Ne]),Fe)if(q>=0&&q<=C.width-re&&se>=0&&se<=C.height-Y){le.bindFramebuffer(N.FRAMEBUFFER,Fe);const We=C.textures[Oe],qe=We.format,Ve=We.type;if(!$.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.bufferData(N.PIXEL_PACK_BUFFER,xe.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Oe),N.readPixels(q,se,re,Y,ve.convert(qe),ve.convert(Ve),0);const pt=A!==null?H.get(A).__webglFramebuffer:null;le.bindFramebuffer(N.FRAMEBUFFER,pt);const Et=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ap(N,Et,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xe),N.deleteBuffer(nt),N.deleteSync(Et),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,q=null,se=0){const re=Math.pow(2,-se),Y=Math.floor(C.image.width*re),xe=Math.floor(C.image.height*re),Ne=q!==null?q.x:0,Oe=q!==null?q.y:0;k.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,se,0,0,Ne,Oe,Y,xe),le.unbindTexture()};const Gf=N.createFramebuffer(),Wf=N.createFramebuffer();this.copyTextureToTexture=function(C,q,se=null,re=null,Y=0,xe=null){xe===null&&(Y!==0?(Tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=Y,Y=0):xe=0);let Ne,Oe,Fe,We,qe,Ve,nt,pt,Et;const vt=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(se!==null)Ne=se.max.x-se.min.x,Oe=se.max.y-se.min.y,Fe=se.isBox3?se.max.z-se.min.z:1,We=se.min.x,qe=se.min.y,Ve=se.isBox3?se.min.z:0;else{const mn=Math.pow(2,-Y);Ne=Math.floor(vt.width*mn),Oe=Math.floor(vt.height*mn),C.isDataArrayTexture?Fe=vt.depth:C.isData3DTexture?Fe=Math.floor(vt.depth*mn):Fe=1,We=0,qe=0,Ve=0}re!==null?(nt=re.x,pt=re.y,Et=re.z):(nt=0,pt=0,Et=0);const _t=ve.convert(q.format),Ge=ve.convert(q.type);let bt;q.isData3DTexture?(k.setTexture3D(q,0),bt=N.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(k.setTexture2DArray(q,0),bt=N.TEXTURE_2D_ARRAY):(k.setTexture2D(q,0),bt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,q.unpackAlignment);const ot=N.getParameter(N.UNPACK_ROW_LENGTH),sn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),is=N.getParameter(N.UNPACK_SKIP_PIXELS),rn=N.getParameter(N.UNPACK_SKIP_ROWS),qs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,vt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,We),N.pixelStorei(N.UNPACK_SKIP_ROWS,qe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ve);const St=C.isDataArrayTexture||C.isData3DTexture,pn=q.isDataArrayTexture||q.isData3DTexture;if(C.isDepthTexture){const mn=H.get(C),Gt=H.get(q),Qt=H.get(mn.__renderTarget),ta=H.get(Gt.__renderTarget);le.bindFramebuffer(N.READ_FRAMEBUFFER,Qt.__webglFramebuffer),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,ta.__webglFramebuffer);for(let Di=0;Di<Fe;Di++)St&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,H.get(C).__webglTexture,Y,Ve+Di),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,H.get(q).__webglTexture,xe,Et+Di)),N.blitFramebuffer(We,qe,Ne,Oe,nt,pt,Ne,Oe,N.DEPTH_BUFFER_BIT,N.NEAREST);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||H.has(C)){const mn=H.get(C),Gt=H.get(q);le.bindFramebuffer(N.READ_FRAMEBUFFER,Gf),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,Wf);for(let Qt=0;Qt<Fe;Qt++)St?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,mn.__webglTexture,Y,Ve+Qt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,mn.__webglTexture,Y),pn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gt.__webglTexture,xe,Et+Qt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gt.__webglTexture,xe),Y!==0?N.blitFramebuffer(We,qe,Ne,Oe,nt,pt,Ne,Oe,N.COLOR_BUFFER_BIT,N.NEAREST):pn?N.copyTexSubImage3D(bt,xe,nt,pt,Et+Qt,We,qe,Ne,Oe):N.copyTexSubImage2D(bt,xe,nt,pt,We,qe,Ne,Oe);le.bindFramebuffer(N.READ_FRAMEBUFFER,null),le.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else pn?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(bt,xe,nt,pt,Et,Ne,Oe,Fe,_t,Ge,vt.data):q.isCompressedArrayTexture?N.compressedTexSubImage3D(bt,xe,nt,pt,Et,Ne,Oe,Fe,_t,vt.data):N.texSubImage3D(bt,xe,nt,pt,Et,Ne,Oe,Fe,_t,Ge,vt):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xe,nt,pt,Ne,Oe,_t,Ge,vt.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xe,nt,pt,vt.width,vt.height,_t,vt.data):N.texSubImage2D(N.TEXTURE_2D,xe,nt,pt,Ne,Oe,_t,Ge,vt);N.pixelStorei(N.UNPACK_ROW_LENGTH,ot),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,sn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,is),N.pixelStorei(N.UNPACK_SKIP_ROWS,rn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qs),xe===0&&q.generateMipmaps&&N.generateMipmap(bt),le.unbindTexture()},this.initRenderTarget=function(C){H.get(C).__webglFramebuffer===void 0&&k.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?k.setTextureCube(C,0):C.isData3DTexture?k.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?k.setTexture2DArray(C,0):k.setTexture2D(C,0),le.unbindTexture()},this.resetState=function(){y=0,E=0,A=null,le.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}function yt(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new wt;let l=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Jh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);const p=Jh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Jh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new Tt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){const _=u.getComponent(f,p);a.setComponent(f+h,p,_)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Qh(i,e){if(e===Ld)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===zc||e===Fu){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===zc)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}const bx={skin:`
  float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
  outgoingLight+=vec3(.125,.049,.027)*rim;
  outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.01,1.04,1.095)+vec3(.055,.023,.013),.78);
 `,hair:`
  float flow=localPos.x*1.3+localPos.y*.32+.055*sin(localPos.z*8.+localPos.y*5.);
  float strand=sin(flow*240.)*.5+sin(flow*127.)*.5;
  float edge=1.-abs(dot(normal,normalize(vViewPosition)));
  outgoingLight*=1.+strand*.12*(1.-smoothstep(.006,.029,fwidth(flow)));
  outgoingLight+=vec3(.085,.07,.055)*edge*edge;
 `,linen:`
  vec2 weave=vec2(localPos.x+localPos.z,localPos.y)*290.;
  float thread=sin(weave.x)*cos(weave.y);
  outgoingLight*=1.+.072*thread*(1.-smoothstep(1.,3.,max(fwidth(weave.x),fwidth(weave.y))));
  outgoingLight+=vec3(.052,.047,.034)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
 `,straw:`
  float plait=localPos.y*270.+length(localPos.xz)*260.+sin(localPos.x*173.)*1.8;
  outgoingLight*=.95+.14*sin(plait)*(1.-smoothstep(1.,3.5,fwidth(plait)));
 `,leather:`
  float edge=1.-abs(dot(normal,normalize(vViewPosition)));
  outgoingLight+=vec3(.045,.064,.093)*edge*edge+.009;
 `,lens:`
  vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float horizon=smoothstep(-.09,.08,reflected.y);
  vec3 tint=mix(vec3(.008,.026,.016),vec3(.034,.09,.14),horizon);
  float streak=1.-smoothstep(.008,.033,abs(reflected.y-.17+.18*reflected.x));
  outgoingLight=outgoingLight*.32+tint+vec3(.14,.17,.19)*streak;
 `,toast:`
  vec3 grain=floor(localPos*57.);
  float crumb=fract(sin(dot(grain,vec3(41.,73.,13.)))*1361.);
  float brown=smoothstep(.55,1.,crumb);
  outgoingLight*=mix(vec3(1.04,1.,.96),vec3(.89,.69,.51),brown*.65);
  outgoingLight+=vec3(.07,.041,.009)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
 `},Sx={skin:"skin",ear:"skin",nose:"skin",hair:"hair",curl:"hair",hairMike:"hair",hat:"straw",edge:"straw",leather:"leather",linen:"linen",denim:"linen",olive:"linen"};function Ha(i,e,t=Sx[i.material.name]){const n=i.material;!n.isMeshStandardMaterial||!t||n.userData.finished||(n.userData.finished=!0,n.customProgramCacheKey=()=>"stage3-"+t,n.onBeforeCompile=s=>{s.uniforms.latest=e,s.vertexShader=`varying vec3 localPos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),s.fragmentShader=`varying vec3 localPos; uniform float latest;
`+s.fragmentShader.replace("#include <opaque_fragment>","if(latest>.5){"+bx[t]+`}
#include <opaque_fragment>`)})}const wx=[[.107,0],[.127,.011],[.132,.055],[.15,.389],[.169,.415],[.175,.445],[.173,.46],[.155,.49],[.161,.61],[.16,.62],[.149,.62],[.148,.608]],Ex=new ns(wx.map(([i,e])=>new Me(i,e)),32),Tx=new Sn({transparent:!0,depthWrite:!1,side:Zt,forceSinglePass:!0,vertexShader:`
 varying vec3 n,eye;varying float h;
 void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  n=normalMatrix*normal;eye=-p.xyz;h=position.y;
  gl_Position=projectionMatrix*p;
 }`,fragmentShader:`
 varying vec3 n,eye;varying float h;
 void main(){
  vec3 normal=normalize(n),dir=normalize(eye);
  float edge=pow(1.-abs(dot(normal,dir)),3.);
  float glint=pow(max(0.,dot(normal,normalize(vec3(-.52,.08,1.)))),55.);
  float band=smoothstep(.603,.616,h)+1.-smoothstep(.01,.044,h);
  gl_FragColor=vec4(.82,.96,1.,min(.82,.045+edge*.65+glint*.64+band*.46));
  #include <colorspace_fragment>
 }`}),Ax=new At(1,1,1,32,14);function eu(i,e){return new Sn({uniforms:{seconds:i,level:e},vertexShader:`
   uniform float seconds,level;
   varying vec3 local,n,eye;
   varying float froth;
   void main(){
    float u=position.y+.5;
    vec2 radial=position.xz;
    float cap=.065+.50*level;
    vec3 up=normalize(vec3(modelMatrix[0].y,modelMatrix[1].y,modelMatrix[2].y));
    float slope=-dot(up.xz,radial)*.134/max(.44,up.y);
    float ripple=sin(4.*seconds+radial.x*3.+radial.y*2.)*.006;
    float height=clamp(cap+slope+ripple,.064,.611);
    float y=mix(.042,height,u);
    float r=.113+.035*smoothstep(.04,.58,y)+.021*smoothstep(.378,.435,y)*(1.-smoothstep(.454,.494,y));
    local=vec3(radial.x*r,y,radial.y*r);
    froth=height-y;
    vec4 p=modelViewMatrix*vec4(local,1.);
    eye=-p.xyz;n=normalMatrix*normal;
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   uniform float seconds;
   varying vec3 local,n,eye;varying float froth;
   float hash(vec2 p){return fract(sin(dot(p,vec2(12.73,59.17)))*3917.);}
   void main(){
    float facing=abs(dot(normalize(n),normalize(eye)));
    float a=atan(local.z,local.x);
    float z=local.y;
    vec2 coord=vec2(a*6.,(z-.09*seconds)*21.);
    float seed=hash(floor(coord));
    float bubbles=(1.-smoothstep(.035,.13,length(fract(coord)-vec2(.2+.6*seed,.5))))*step(.61,seed);
    vec3 ale=mix(vec3(.47,.098,.005),vec3(1.,.48,.018),.32+.66*facing);
    ale*=.78+.25*cos(z*9.-1.);
    ale+=vec3(.55,.49,.17)*bubbles;
    float head=1.-smoothstep(.036,.045,froth+.003*sin(17.*a));
    float lace=hash(floor(local.xz*210.+local.y*175.));
    vec3 foam=mix(vec3(.83,.66,.39),vec3(1.,.98,.84),.58+.42*lace);
    gl_FragColor=vec4(mix(ale,foam,head),1.);
    #include <colorspace_fragment>
   }`})}function Rx(i){const e=eu(i,{value:.98}),t=[];return{fit(n,s){const r=[];n.traverse(c=>{c.isMesh&&c.material.name!=="skin"&&!c.userData.outline&&r.push(c)});const o=new $e,a={value:1};o.add(new He(Ax,s?eu(i,a):e),new He(Ex,Tx)),o.children[0].castShadow=!0,s?o.position.y=-.299:n.userData.pint==="counter"?o.scale.setScalar(.49):o.scale.setScalar(1.06),n.add(o),t.push({group:o,old:r,actor:s,level:a})},apply(n){for(const{group:s,old:r,actor:o,level:a}of t){s.visible=n;for(const c of r)c.visible=!n;o&&(a.value=o.pintLevel??.88)}}}}function Cx(i){const e=[],t=[];function n(r,o){r=r.toNonIndexed();const a=new Ce(o);for(let c=0;c<r.attributes.position.count;c++)t.push(a.r,a.g,a.b);e.push(r)}if(i==="burger"){for(let r=0;r<18;r++){const o=r*2.4;n(new nn(.054,7,4).scale(1.32,.31,1).rotateZ(.38*Math.sin(o)).translate(.266*Math.cos(o),-.069,.266*Math.sin(o)),r%2?6593326:10140990)}for(let r=0;r<19;r++){const o=r*2.4,a=.216*Math.sqrt((r+1)/20);n(new nn(.014,6,4).scale(1.45,.45,.74).rotateY(o).translate(a*Math.cos(o),.122+.109*Math.sqrt(1-a*a/.09),a*Math.sin(o)),16770730)}}else if(i==="sausage-roll"){for(let r=-2;r<=2;r++)n(new Mt(.235,.013,.025).rotateY(.38).translate(0,.145,r*.109),9913113);for(const r of[-1,1])for(let o=0;o<16;o++){const a=o*2.4,c=.076*Math.sqrt((o+1)/16);n(new nn(.016,5,3).translate(c*Math.cos(a),c*Math.sin(a),r*.356),o%2?13203786:10374185)}}else if(i==="chips")for(const r of[-1,1]){n(new At(.096,.096,.012,24).rotateX(Math.PI/2).translate(0,0,.165*r),16039498),n(new At(.078,.078,.014,24).rotateX(Math.PI/2).translate(0,0,.172*r),10430752);for(let o=-1;o<=1;o++)n(new Mt(.022,.087,.009).rotateZ(o*.18).translate(o*.029,.005,.18*r),16768374)}else return;const s=yt(e);return s.setAttribute("color",new Ke(t,3)),new He(s,new et({vertexColors:!0,roughness:.81}))}function Px(i,e,t){var l;const n={value:0},s={value:0},r=Rx(n),o=[],a=[],c=new Map;for(const u of e)u.root.traverse(h=>{if(h.isMesh)if(h.material.name==="paint"){let f=!1;h.traverseAncestors(d=>{d===u.rig.sunFrames&&(f=!0)}),Ha(h,s,f?"lens":"skin")}else Ha(h,s)}),r.fit(u.cup,u);i.traverse(u=>{(u.userData.pint||u.userData.snack)&&o.push(u)});for(const u of o){if(u.userData.pint){r.fit(u);continue}const h=u.userData.snack;u.traverse(d=>{d.isMesh&&Ha(d,s,"toast")}),c.has(h)||c.set(h,Cx(h));const f=(l=c.get(h))==null?void 0:l.clone();f&&(u.add(f),a.push(f))}return{time:n,apply(u){s.value=Number(u),t.surface.select(u),t.venues.select(u),t.selectAction(u);for(const h of t.players)h.selectKit(u);t.crowdDetail(u),r.apply(u);for(const h of a)h.visible=u}}}function gf(){let i=1892;return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function Ix(){const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d"),t=gf();e.fillStyle="#aaa",e.fillRect(0,0,256,256);for(let s=0;s<480;s++){const r=t()*256,o=t()*256,a=3+t()*6,c=175+Math.floor(t()*81);e.fillStyle="rgb("+c+","+c+","+c+")";for(let l=0;l<4;l++){const u=t()*Math.PI*2,h=r+a*Math.sin(u),f=o+a*Math.cos(u);for(const d of[0,h<128?256:-256])for(const p of[0,f<128?256:-256])e.beginPath(),e.ellipse(h+d,f+p,a*.71,a*.48,u,0,Math.PI*2),e.fill()}}const n=new Bt(i);return n.wrapS=n.wrapT=ci,n}function _f(i,e,t){return i.customProgramCacheKey=()=>t?"riverside-cloth":"riverside-crown",i.onBeforeCompile=n=>{n.uniforms.breezeTime=e.seconds,n.uniforms.squall=e.storm,n.vertexShader=`uniform float breezeTime, squall;
`+n.vertexShader.replace("#include <begin_vertex>",`
   vec3 transformed=position;
   vec3 anchor=instanceMatrix[3].xyz;
   float across=anchor.x+.365*anchor.z;
   float gust=sin(across*.31+breezeTime*1.65)+.4*sin(across*.6+breezeTime*3.1);
   float strength=.65+.55*squall;
   ${t?`
    float edge=uv.x;
    float phase=7.6*edge-5.8*breezeTime+across*.41+.8*uv.y;
    transformed.z+=edge*strength*(.19*sin(phase)+.065*sin(phase*2.1)+.07*gust);
    transformed.y+=edge*(strength*.065*cos(phase)-.115+.06*gust);
    transformed.x-=edge*.043*(1.-cos(phase));
   `:`
    float tip=smoothstep(-.6,.85,position.y);
    transformed.xz-=vec2(1.,.365)*strength*tip*(.047*gust+.026);
   `}`)},i}function Xc(i,e,t,n){if(!n.length)return;const s=new dn(e,t,n.length),r=new rt,o=new Ce;n.forEach(([a,c,l,u,h,f,d,p=0,_=0],g)=>{r.position.set(c,l,u),r.rotation.set(0,p,_,"YXZ"),r.scale.set(h,f,d),r.updateMatrix(),s.setMatrixAt(g,r.matrix),s.setColorAt(g,o.set(a))}),s.computeBoundingSphere(),s.boundingSphere.radius+=1,i.add(s)}function Lx(i,e){const t=new Rt(1,1,20,5).translate(.5,0,0),n=[];for(let a=0;a<t.attributes.uv.count;a++){const c=t.attributes.uv.getX(a),l=c>.76&&c<.89;n.push(l?.52:1,l?.55:1,1)}t.setAttribute("color",new Ke(n,3));const s=_f(new No({side:Zt,vertexColors:!0}),e,!0),r=[],o=Math.PI-Math.atan(.365);for(let a=-16;a<=16;a+=4)r.push([a%8?16763977:15288616,a,8.4,-10,1.32,.73,1,o]);r.push([15021863,0,16.83,71,3,1.38,1.75,o]),Xc(i,t,s,r)}function Dx(i){const e=[],t=[],n=[];for(let r=0;r<4;r++)for(let o=0;o<=128;o++){const a=o*Math.PI/64,c=[55,74,92,115][r],l=3.6*Math.sin(5*a+.6*r)+2.3*Math.sin(9*a)+1.7*Math.cos(13*a),u=r===0?-1:7+r*3.45+l;e.push(c*Math.sin(a),u,34+c*Math.cos(a));const h=new Ce([3762507,8296783,5799521,5666424][r]);n.push(h.r,h.g,h.b);const f=r*129+o;o&&r&&t.push(f-130,f-1,f,f-130,f,f-129)}const s=new wt;s.setAttribute("position",new Ke(e,3)),s.setAttribute("color",new Ke(n,3)),s.setIndex(t),s.computeVertexNormals(),i.add(new He(s,new No({vertexColors:!0,side:Zt})))}function Nx(i,e){const t=new $e,n=new $e;i.add(t),t.add(n);const s=gf(),r=new No,o=_f(new No({vertexColors:!0,map:Ix()}),e,!1),a=new At(.57,1,1,6),c=new Zo(1,1),l=c.attributes.position,u=[];for(let d=0;d<l.count;d++){const p=l.getX(d),_=l.getY(d),g=l.getZ(d),m=1+.105*Math.sin(p*12+_*6)*Math.cos(g*14+p*5);l.setXYZ(d,p*m,_*m,g*m);const x=.91+_*.39+.065*Math.sin(p*14+g*18);u.push(x,x,.92*x)}c.setAttribute("color",new Ke(u,3));const h=[0,1].map(()=>({wood:[],leaf:[]})),f=[5407286,7443771,4355671,6262852,3500357,7836471];for(const[d,p]of[[46,68],[56,76],[66,83]])for(let _=0;_<p;_++){const g=(_+.45*s())*Math.PI*2/p,m=d+s()*3+(Math.cos(g)<-.78?7:0),x=Math.sin(g)*m,M=34+Math.cos(g)*m;if(M>65&&M<77&&Math.abs(x)<23)continue;const{wood:v,leaf:w}=h[+(x>23)],y=s()<.19,E=5+s()*4+(d-46)*.19+1.35*Math.sin(g*7),A=y?1.4+s()*.6:2.55+s()*1.51,b=new Ce(f[Math.floor(s()*f.length)]);if(v.push([6834738,x,E*.48,M,.34,E,.34]),d===46){w.push([3959617,x,1.28,M,3.9,2.45,3.7,g]);for(const D of[-1,1])v.push([6374450,x+D*.66,E*.64,M,.16,E*.53,.16,0,-D*.48])}const S=y?5:A*.96;w.push([b.clone().multiplyScalar(.7),x,E,M,A,S,A,g]);const R=d===46?7:4;for(let D=0;D<R;D++){const F=D*2.4+g,X=A*(.51+.24*s()),B=(D/R-.26)*S,U=b.clone().multiplyScalar(.84+s()*.29+D*.045);w.push([U,x+.7*A*Math.cos(F),E+B,M+.7*A*Math.sin(F),X,y?X*1.87:X*.92,X,F])}}return h.forEach(({wood:d,leaf:p},_)=>{Xc(_?n:t,a,r,d),Xc(_?n:t,c,o,p)}),Dx(t),Lx(t,e),{select(d){t.visible=d},set eastVisible(d){n.visible=d}}}function Ux(){const i=document.createElement("canvas");i.width=576,i.height=1024;const e=i.getContext("2d");function t(o,a,c,l,u){e.fillStyle=o,e.fillRect(a,c,l,u)}t("#f7f4df",0,0,576,1024);for(let o=0;o<2;o++){e.save(),o&&(e.translate(576,0),e.scale(-1,1)),t("#126574",0,0,92,1024),t("#20899a",13,0,65,1024),t("#7ac4bd",92,0,26,1024),t("#165966",123,0,5,1024),t("#daac55",132,0,4,1024);for(let a=0;a<1024;a+=12)t("#e3f6dcaa",8,a,2,6);e.restore()}for(let o=0;o<=1024;o+=256){const a=e.createLinearGradient(0,o-13,0,o+13);a.addColorStop(0,"#12353300"),a.addColorStop(.44,"#12353350"),a.addColorStop(.52,"#ffffffa8"),a.addColorStop(1,"#ffffff00"),t(a,0,o-13,576,26);for(let c=0;c<576;c+=9)t("#12353366",c,o+4,5,1.5)}e.save(),e.translate(288,383);for(const[o,a]of[[129,"#114749"],[122,"#efbf63"],[117,"#114749"]])e.fillStyle=a,e.beginPath(),e.ellipse(0,0,o,o*.68,0,0,2*Math.PI),e.fill();e.fillStyle="#fff6d9",e.textAlign="center",e.font="italic bold 46px Georgia",e.fillText("HOWZAT!",0,12,219),e.font="bold 19px Georgia",e.fillStyle="#ffce7b",e.fillText("R I V E R S I D E",0,-31),e.fillText("•  1892  •",0,45),e.restore();let n=1892;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;for(let o=0;o<1700;o++){const a=s()*576,c=s()*1024,l=.45+s()**3*2.6;e.beginPath(),e.arc(a,c,l,0,2*Math.PI),e.fillStyle="#133e4a38",e.fill(),e.beginPath(),e.arc(a-l*.25,c-l*.4,l*.59,0,2*Math.PI),e.fillStyle="#ffffffc4",e.fill()}const r=new Bt(i);return r.colorSpace=ut,r.anisotropy=4,r}const xf=i=>1.27-.103*i*i;function Fx(){const i=new Rt(4.4,8,32,64),e=i.attributes.position;for(let t=0;t<e.count;t++){const n=e.getX(t),s=-e.getY(t),r=Math.sin(s*Math.PI/2)**2,o=.012*Math.sin(n*15+s*4)*Math.abs(n)/2.2;e.setXYZ(t,n,xf(n)+.03+(o-.042)*r,s)}return i.computeVertexNormals(),i}function Ox(i){const e=[],t=[];function n(h,f){const d=h.toNonIndexed(),p=new Ce(f);for(let _=0;_<d.attributes.position.count;_++)t.push(p.r,p.g,p.b);e.push(d)}const s=1199184,r=12833743,o=15578713,a=(h,f,d,p,_,g,m)=>n(new Mt(p,_,g).translate(h,f,d),m);for(const h of[-1,1]){for(let f=0;f<16;f++){const d=(f-7.5)*.275,p=Math.atan(-.206*d);n(new Mt(.275/Math.cos(p)+.012,.098,.086).rotateZ(p).translate(d,xf(d),h*3.955),s)}a(h*2.2,.7,0,.09,.22,8,s),a(h*2.26,.79,0,.085,.055,8,r);for(const f of[-3.4,0,3.4]){a(h*2.2,.45,f,.1,.5,.115,r),a(h*2.254,.67,f,.048,.18,.32,o);for(const[d,p,_,g]of[[0,.21,.14,1517875],[.07,.133,.026,r],[.094,.072,.04,s],[.12,.035,.025,o]])n(new At(p,p,_,16).rotateZ(Math.PI/2).translate(h*(2.24+d),.21,f),g)}for(const f of[-3,-1,1,3])a(h*2.26,.71,f,.052,.135,.125,r),a(h*2.294,.71,f,.025,.072,.069,s)}const c=yt(e);c.setAttribute("color",new Ke(t,3));const l=new $e;function u(h,f){const d=new dn(h,f,3);for(let p=0;p<3;p++)d.setMatrixAt(p,new Xe().makeTranslation(0,0,24+8*p));d.receiveShadow=!0,l.add(d)}return u(c,new et({vertexColors:!0,roughness:.53})),u(Fx(),new et({map:Ux(),side:Zt,roughness:.32})),l.visible=!1,i.add(l),l}function Bx(){const e=new Uint8Array(65536);let t=241;const n=new Float32Array(256*256);for(let r=4;r<=128;r*=2){const o=new Float32Array(r*r);for(let l=0;l<o.length;l++)o[l]=(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5;const a=(l,u)=>o[u%r*r+l%r],c=l=>l*l*(3-2*l);for(let l=0;l<256;l++)for(let u=0;u<256;u++){const h=u*r/256,f=l*r/256,d=Math.floor(h),p=Math.floor(f),_=c(h-d),g=c(f-p);n[l*256+u]+=((a(d,p)*(1-_)+a(d+1,p)*_)*(1-g)+(a(d,p+1)*(1-_)+a(d+1,p+1)*_)*g)*Math.pow(4/r,.83)}}for(let r=0;r<e.length;r++)e[r]=Math.max(0,Math.min(255,Math.round(126+n[r]*200)));const s=new jo(e,256,256,Ir);return s.wrapS=s.wrapT=ci,s.magFilter=tn,s.minFilter=Vn,s.generateMipmaps=!0,s.needsUpdate=!0,s}function kx(i){const e={cloudMap:{value:Bx()},wind:{value:new Me},sunDir:{value:new L},gold:{value:0},night:{value:0},storm:{value:0},wet:{value:0},shower:{value:0},seconds:{value:0},stageTwo:{value:0}},t=new Sn({side:Vt,depthWrite:!1,uniforms:e,vertexShader:`
   varying vec3 ray;
   void main(){
    ray=position;
    vec4 clip=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);
    gl_Position=clip.xyww;
   }`,fragmentShader:`
   varying vec3 ray;
   uniform sampler2D cloudMap;
   uniform vec2 wind;
   uniform vec3 sunDir;
   uniform float gold,night,storm;
   void main(){
    vec3 rd=normalize(ray);
    float h=clamp(rd.y,0.,1.);
    vec3 low=mix(vec3(.74,.91,1.),vec3(1.,.43,.14),gold);
    vec3 high=mix(vec3(.044,.32,.77),vec3(.27,.17,.48),gold);
    low=mix(low,vec3(.22,.115,.25),night);
    high=mix(high,vec3(.012,.022,.092),night);
    vec3 sky=mix(low,high,smoothstep(0.,.75,pow(h,.68)));
    vec2 p=(cameraPosition.xz+rd.xz*(32.-min(cameraPosition.y,25.))/max(.055,h))/148.+wind;
    float cloud=texture2D(cloudMap,p).r;
    float fringe=texture2D(cloudMap,p*3.15-wind*.7).r;
    float billow=cloud+.22*(fringe-.5);
    float density=smoothstep(.425-.35*storm,.61-.26*storm,billow)*smoothstep(.015,.18,h);
    float light=clamp(dot(rd,sunDir),0.,1.);
    sky+=vec3(1.,.69,.34)*(pow(light,14.)*.5+pow(light,180.)*.75+smoothstep(.99947,.99964,light)*3.)*(1.-night);
    vec3 lining=mix(vec3(1.,.99,.94),vec3(1.,.57,.29),gold);
    vec3 base=mix(vec3(.45,.60,.77),vec3(.26,.19,.35),gold);
    vec3 cloudColour=mix(lining,base,smoothstep(.54,.89,billow))*(1.-.75*night);
    cloudColour+=lining*pow(light,24.)*(1.-night)*.6;
    sky=mix(sky,vec3(.21,.31,.39)*(.85-.45*h)*(1.-.64*night),storm);
    cloudColour=mix(cloudColour,vec3(.28,.36,.43)*(.95-.53*billow)*(1.-.65*night),storm);
    gl_FragColor=vec4(mix(sky,cloudColour,density),1.);
    #include <colorspace_fragment>
   }`}),n=new He(new nn(110,32,16),t);return n.frustumCulled=!1,n.renderOrder=50,i.add(n),{dome:n,uniforms:e}}function zx(i,e){const t=[],n=[];let s=203;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;for(let l=0;l<5300;l++){const u=r()*110-55,h=r()*18,f=r()*105-23,d=r();t.push(u,h,f,u,h,f),n.push(d,0,d,1)}const o=new wt;o.setAttribute("position",new Ke(t,3)),o.setAttribute("drop",new Ke(n,2));const a=new Sn({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec2 drop;
   varying float opacity;
   uniform float seconds,stageTwo;
   void main(){
    vec3 p=position;
    float f=drop.x;
    float speed=mix(12.,10.+f*8.,stageTwo);
    p.y=mod(p.y-seconds*speed,18.);
    p.x=mod(p.x+55.+seconds*(3.+stageTwo*1.8),110.)-55.;
    p+=drop.y*mix(vec3(-.11,.28+.21*f,.04),vec3(-.08-.09*f,.23+.32*f,.06),stageTwo);
    float dist=length(p-cameraPosition);
    opacity=mix(.63,(.22+.46*f)*smoothstep(.9,5.,dist)*(1.-smoothstep(28.,74.,dist)),stageTwo);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   varying float opacity;
   void main(){
    gl_FragColor=vec4(.60,.82,1.,opacity);
    #include <colorspace_fragment>
   }`}),c=new Ju(o,a);return c.frustumCulled=!1,i.add(c),c}const zi=ze.smoothstep,go=3,tu={day:0,afternoon:182,rain:146,clearing:156,sunset:326,night:398};function Hx(i){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);for(const[o,a]of[[0,1],[.18,.62],[.42,.21],[.7,.055],[1,0]])n.addColorStop(o,"rgba(255,255,255,"+a+")");t.fillStyle=n,t.fillRect(0,0,128,128);const s=new fl({map:new Bt(e),color:16774351,blending:ec,transparent:!0,depthWrite:!1}),r=new $e;for(let o=8;o<96;o+=8){const a=o*Math.PI/48;if(Math.cos(a)<-.88)continue;const c=new Ku(s);c.position.set(Math.sin(a)*40.38,13.14,34+Math.cos(a)*40.38),c.scale.set(10,5.6,1),r.add(c)}return i.add(r),{group:r,mat:s}}function Vx(i,e,t,n,s){const r=new x0(16775403,16766910,1.85),o=[0,1].map(()=>{const B=new Gc(16772308,2.25);return B.castShadow=!0,Object.assign(B.shadow.camera,{left:-21,right:21,bottom:-21,top:21,near:.2,far:84}),B.shadow.normalBias=.018,i.add(B,B.target),B}),a=[-1,1].map(B=>{const U=new Gc(14871807,0);return U.position.set(32*B,16,47),U.target.position.set(0,0,32),i.add(U,U.target),U}),c=new hf(16759918,0,18);c.position.set(-6,5,-6),i.add(c,r);const l=Hx(i),{dome:u,uniforms:h}=kx(i),f=Nx(i,h),d=zx(i,h),p=Ox(i);e.surface.weather(h);const _=document.createElement("canvas");_.width=2,_.height=256;const g=new Bt(_);g.colorSpace=ut,i.background=g,i.fog=new ul(12971519,105,193);let m,x=0,M=0,v=0,w=!1,y=0,E=0;const A=new Ce,b=new Ce,S=new L(-.65,.68,.34);if(s){t.replaceChildren();for(const[B,U]of Object.entries({day:"Daylight",afternoon:"Afternoon",rain:"Rain",clearing:"Clearing",sunset:"Sunset",night:"Floodlights"}))t.add(new Option(U,B));Object.hasOwn(tu,n.get("weather"))&&(t.value=n.get("weather"))}function R(B){var U;for(const K of o)K.shadow.mapSize.x!==B&&((U=K.shadow.map)==null||U.dispose(),K.shadow.map=null,K.shadow.mapSize.set(B,B))}function D(B,U){const{s:K,pending:I,g:ee}=B;x=K.minute,w=!!K.rain&&!I,w?B.dryAt=x+K.rain.left+go:B.dryAt>x+go+.001&&delete B.dryAt;const j=(B.dryAt??-1)-x;M=w?.25+.75*zi(K.rain.total-K.rain.left,0,2):.48*zi(j,0,go);const oe=ee.ballsToRain,W=oe!=null&&oe<=3?(4-oe)*.24:0,ue=w?1:Math.max(W,.38*zi(j,1,go));v=ze.damp(v,ue,2.4,U),y+=U}function F(B,U,K,I){s&&(x=tu[t.value],w=t.value==="rain",M=w?1:t.value==="clearing"?.24:0,v=w?1:t.value==="clearing"?.22:0,y=B);const ee=x>=330;if(m!==ee){m=ee;const Ae=_.getContext("2d"),be=Ae.createLinearGradient(0,0,0,256);be.addColorStop(0,ee?"#504e96":"#69b9ee"),be.addColorStop(.42,ee?"#ffad76":"#d3f1fb"),be.addColorStop(1,ee?"#e78965":"#98d8f5"),Ae.fillStyle=be,Ae.fillRect(0,0,2,256),g.needsUpdate=!0}u.position.copy(I.position);const j=zi(x,209,328),oe=zi(x,329,392),W=-.88+1.17*zi(x,0,365),ue=.76+.49*Math.sin(Math.PI*x/340)-.55*j;h.sunDir.value.set(Math.sin(W)*Math.cos(ue),Math.sin(ue),-Math.cos(W)*Math.cos(ue)).normalize(),h.wind.value.set(y*.0052,y*.0019+.16),f.eastVisible=I.position.x<40;for(const Ae of l.group.children)Ae.visible=Ae.position.x<=23||I.position.x<40;h.gold.value=j,h.night.value=oe,h.storm.value=v,h.wet.value=M,h.shower.value=Number(w),h.seconds.value=y,d.visible=w,E++;for(const[Ae,be]of o.entries()){const J=be.target.position.z!==U;be.target.position.z=U,Ae?(be.position.copy(h.sunDir.value).lerp(S,oe).normalize().multiplyScalar(36).add(be.target.position),be.color.set(16773078).lerp(A.set(16753235),j).lerp(b.set(16773850),oe),be.intensity=(2.42-.63*j)*(1-.32*oe)*(1-.89*v)):(be.position.set(-15,ee?7:24,U+14),be.color.set(ee?16754004:16772308)),(J||!be.shadow.map||E%(K===0?2:4)===0)&&(be.shadow.needsUpdate=!0)}}function X(B,U){const K=m,I=h.gold.value,ee=h.night.value,j=B?zi(x,292,355):Number(K);h.stageTwo.value=Number(B),u.visible=B,e.selectBackdrop(B),f.select(B),l.group.visible=B&&j>0,l.mat.opacity=j*.63,p.visible=B&&w&&(s||e.players.every(ue=>!ue.g.visible)),s&&(e.square.visible=!p.visible),d.geometry.setDrawRange(0,B?10600:4e3),o[0].visible=!B,o[1].visible=B;const oe=o[Number(B)].shadow;U.shadowMap.needsUpdate=oe.needsUpdate,oe.needsUpdate=!1;for(const ue of a)ue.intensity=j*(B?1.22:.86);e.lights(j),c.intensity=j*70;const W=i.fog;if(!B){r.color.set(K?10136570:16775403),r.intensity=K?1.26:1.85,r.groundColor.set(16766910),W.color.set(K?16756086:12971519),W.near=105,W.far=193;return}r.color.set(15202047).lerp(A.set(16766134),I).lerp(b.set(9808877),ee).lerp(b.set(12834797),v),r.groundColor.set(16179140).lerp(A.set(14133652),I).lerp(b.set(10267596),v),r.intensity=1.81-.45*I-.21*ee+.04*v,W.color.set(13626106).lerp(A.set(16756342),I).lerp(b.set(6771576),ee).lerp(b.set(9019313),v),W.near=57-43*v,W.far=164-61*v}return{match:D,resize:R,update:F,apply:X,get raining(){return s?t.value==="rain":w}}}function Gx(i,e,t,n,s){let r,o;const a=s?"v3":n.get("compare");let c=a==="pair",l=c||a==="split"?.5:a==="v2"?1:0;function u(f){r=f;const d=document.createElement("div");d.className="surfaceComparison",d.innerHTML='<div class="surfaceBar" role="group" aria-label="Visual comparison"><button type="button" aria-label="Show v2">V2</button><button type="button" aria-label="Compare versions">Split</button><button type="button" aria-label="Show v3">V3</button><button type="button" aria-label="Side by side">Pair</button></div><div class="seam"><span role="slider" tabindex="0" aria-label="Move comparison divider" aria-valuemin="5" aria-valuemax="95">‹ ›</span></div>';const p=d.querySelectorAll("button"),_=d.querySelector(".seam"),g=_.firstChild;function m(M,v=!1){c=v,d.classList.toggle("paired",v),t.toggleAttribute("data-paired",v),l=M,_.hidden=l===0||l===1,_.style.left=l*100+"%",g.setAttribute("aria-valuenow",Math.round(l*100));const w=v?3:l===1?0:l===0?2:1;p.forEach((y,E)=>y.setAttribute("aria-pressed",String(E===w)))}p.forEach((M,v)=>M.onclick=()=>m(v===3?.5:1-v*.5,v===3));const x=M=>Math.max(.05,Math.min(.95,M));g.onpointerdown=M=>g.setPointerCapture(M.pointerId),g.onpointermove=M=>{g.hasPointerCapture(M.pointerId)&&m(x(M.clientX/t.clientWidth))},g.onkeydown=M=>{["ArrowLeft","ArrowRight"].includes(M.key)&&(M.preventDefault(),m(x(l+(M.key==="ArrowLeft"?-.05:.05))))},m(l,c),f.append(d)}function h(f,d,p){const _=t.clientWidth,g=t.clientHeight,m=r==null?void 0:r.classList.contains("toss");m&&c&&(o??(o=p.clone()),o.copy(p),o.clearViewOffset(),o.aspect=_/g,o.zoom=Math.min(1,_/(1.92*g)),o.updateProjectionMatrix(),p=o);const x=v=>{e.apply(v),i.apply(v,f),f.render(d,p)};if(!r||!m&&r.classList.contains("arrival"))return x(!0);if(l===0||l===1)return x(l===0);const M=Math.round(_*l);f.setScissorTest(!0);try{c&&f.setViewport(-_/4,0,_,g),f.setScissor(0,0,M,g),x(!1),c&&f.setViewport(_/4,0,_,g),f.setScissor(M,0,_-M,g),x(!0)}finally{f.setScissorTest(!1),f.setViewport(0,0,_,g)}}return{mount:u,render:h}}const Fo=typeof matchMedia=="function"?matchMedia("(max-width:600px) and (orientation:portrait), (max-height:520px) and (max-width:1050px) and (orientation:landscape)"):{matches:!1},nu=typeof matchMedia=="function"?matchMedia("(max-width:600px) and (orientation:portrait)"):{matches:!1},fi={Pints:["#ffb738","Head to The Twelfth Man for drinks",'<path fill="#d4fbff" d="M5 3h22l-3 26H8z"/><path fill="#f69717" d="M7 8h18l-2 18H9Z"/><path fill="#ffd444" stroke="none" d="M9 9h8v16h-6Z"/><path fill="#fffee3" d="M5 10Q1 6 6 4Q9 0 13 3Q17-1 21 3Q30 2 27 10H15v4a2 2 0 0 1-4 0v-4Z"/><path stroke="white" d="M11 17l.5 5M20 13v1m-2 4v1"/>'],"Beefy’s":["#ff8651","Get food at Beefy’s Burgers",'<rect x="3" y="17" width="26" height="11" rx="5" fill="#ffb53b"/><rect x="2" y="14" width="28" height="9" rx="4" fill="#954022"/><path fill="#ffcf32" d="M3 16h26l-9 6-5-4z"/><rect x="3" y="11" width="26" height="6" rx="3" fill="#ff5338"/><path fill="#91e24d" d="M2 11h28v4l-5-1-4 2-6-2-4 2-5-2-4 1Z"/><path fill="#ffa82b" d="M2 12C2-1 30-1 30 12z"/><path stroke="#fff3ab" stroke-width="2" d="M9 8l1-1m5-1h1m5 1 1 1"/>'],Toilets:["#44d3fc","Go to Fine Leg Toilets",'<rect x="2" y="2" width="28" height="28" rx="7" fill="#287be8"/><path d="M16 6v20" stroke="#8cecff"/><g fill="#fff9e8" stroke="none"><circle cx="9.5" cy="9" r="2.6"/><circle cx="22.5" cy="9" r="2.6"/><path d="M7 12h5l2 9h-3v5H8v-5H5zM19 12h7v8h-1.6v6h-4v-6H19z"/></g>'],Save:["#75edcf","Save this match on this device",'<path fill="#49d2bd" d="M3 3h21l5 5v21H3z"/><path fill="#174360" d="M8 3h14v10H8z"/><path fill="#c2e9fc" d="M16 4h4v7h-4z"/><path fill="#fff6db" d="M7 29V17h18v12z"/><path stroke="#fa8050" d="M11 21h10m-10 4h7"/>'],Settings:["#cc96ff","Graphics, lighting and sound",'<path fill="#bd92ff" d="M12 2h8l1 4 3 1 4-1 3 6-4 3v3l3 3-4 6-4-2-2 1-1 4h-7l-1-4-3-2-4 1-3-6 4-3v-3l-2-3 4-5 3 2z"/><circle cx="16" cy="16" r="8" fill="#8764d3"/><circle cx="16" cy="16" r="5" fill="#fff1b4"/>'],Pause:["#ffcf56","Pause play · P",'<rect x="5" y="4" width="9" height="24" rx="3" fill="#ffc332"/><rect x="18" y="4" width="9" height="24" rx="3" fill="#ffc332"/><path d="M8 8v13M21 8v13" stroke="#fff6b5"/>'],Resume:["#62e6a3","Resume play · P",'<path fill="#52e699" d="M6 5q0-4 4-2l18 11q3 2 0 4L10 29q-4 2-4-2Z"/><path stroke="#cdffb5" d="M10 8v14"/>'],speed:["#fc924d","Change match speed",'<path fill="#ff8045" d="M15 5l16 11-16 11Z"/><path fill="#ffdc50" d="M2 5l16 11L2 27Z"/>'],"Find seats":["#a2ed70","Skip the walk to Row A",'<rect fill="#52c392" x="5" y="4" width="22" height="17" rx="5"/><path stroke="#d8fd98" d="M10 9h12m-12 4h12"/><path stroke="#eee4cc" stroke-width="4" d="M7 21v7m18-7v7"/><rect fill="#98df60" x="2" y="17" width="28" height="7" rx="3"/>']};fi.Quit=["#ff9985","Return to the title screen",'<path fill="#ffad83" d="M4 4h15v5h-3V7H7v18h9v-2h3v5H4z"/><path fill="#ffefb7" d="M21 9l8 7-8 7v-5H11v-4h10z"/>'];fi.Water=["#4bd9ff","Water",'<path fill="#72dbff" d="M16 2Q4 16 5 20a11 11 0 0 0 22 0Q27 15 16 2Z"/><path fill="none" stroke="#f2fdff" stroke-width="3" d="M10 19q-1 5 4 6"/>'];fi.Chips=["#ff8757","Chips",'<path fill="#ffc937" d="M4 16V5h5v10V2h5v12l2-9 5 1-1 8 4-11 5 2-5 15z"/><path fill="#f24c34" d="M2 12q14 7 28 0l-4 17H6Z"/><circle fill="#ffdb65" cx="16" cy="22" r="4"/>'];fi.Sausage=["#ffb052","Sausage roll",'<g transform="rotate(-28 16 16)"><rect x="2" y="8" width="28" height="16" rx="7" fill="#ffbd56"/><ellipse cx="25" cy="16" rx="5" ry="7" fill="#ffda7a"/><ellipse cx="25" cy="16" rx="3" ry="5" fill="#b75236"/><path stroke="#bc602b" d="M8 13l3-4m2 4 3-4"/></g>'];fi.Leave=["#ff9283","Leave",'<path fill="#fe8351" d="M3 15 15 4v7h12v9H15v7z"/>'];fi.Bet=["#d185ff","Accept bet and walk to Silly Mid Odds",'<rect x="3" y="5" width="26" height="22" rx="4" fill="#eeeaff"/><path stroke="#6862cb" d="M7 10h16M7 15h10m-10 5h7"/><circle cx="23" cy="21" r="8" fill="#ffcf51"/><path fill="none" d="M26 18q-4-4-5 0l1 5h-2 6m-6-3h4"/>'];const Wx={One:"Pints",Two:"Pints",Water:"Water",Burger:"Beefy’s",Chips:"Chips",Sausage:"Sausage",Leave:"Leave",Later:"Leave"},vf='<path fill="#66defb" d="M2 11h6l9-8v26l-9-8H2Z"/><path d="M8 11v10" stroke="#2963a9"/>';fi.Mute=["#75dbff","Mute all sound",vf+'<path fill="none" stroke="#84ffff" stroke-width="3" d="M21 11q5 5 0 10m4-15q10 10 0 20"/>'];fi["Sound on"]=["#ff726d","Turn sound back on",vf+'<path stroke="#ff7b68" stroke-width="4" d="M21 12l8 8m0-8-8 8"/>'];function yf(i,e){const t=document.createElement("span");t.role="tooltip",t.className="matchTip",t.textContent=e,i.append(t);const n=()=>{var a;const s=i.getBoundingClientRect(),r=t.offsetWidth/2;if(((a=i.parentElement)==null?void 0:a.id)==="strip"){t.style.left=s.right+10+"px",t.style.top=s.top+s.height/2+"px";return}const o=s.left+s.width/2;t.style.left=s.width/2+Math.max(r+6-o,Math.min(0,innerWidth-6-r-o))+"px"};i.addEventListener("pointerenter",n),i.addEventListener("focus",n),i.addEventListener("keydown",s=>{s.key==="Escape"&&(t.hidden=!0)});for(const s of["blur","pointerleave"])i.addEventListener(s,()=>t.hidden=!1)}function Fy(i,e){var c;const t=e.endsWith("×"),n=Wx[e.split(" ")[0]],s=fi[t?"speed":n||e];if(!s)return;const[r,o,a]=s;if(i.setAttribute("aria-label",e),i.style.setProperty("--accent",r),i.classList.add("symbol"),i.innerHTML='<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" stroke="#102938" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5">'+a+"</svg>",t&&(i.classList.add("speed"),i.append(e)),n){const l=e.startsWith("One")?"1×":e.startsWith("Two")?"2×":"";if(l==="2×"){const h=i.querySelector("svg"),f=document.createElement("div");f.className="pintPair",i.prepend(f),f.append(h,h.cloneNode(!0))}const u=(c=e.match(/£[\d.]+/))==null?void 0:c[0];if(l||u){i.classList.add("priced");const h=document.createElement("small");if(h.textContent=u||"",i.append(h),l){const f=document.createElement("span");f.className="qty",f.textContent=l,i.append(f)}}}yf(i,n?e:t?o+" · "+e:o)}const Mf=(i,e,t)=>Fo.matches?0:i<=e&&t?-24:Math.min(44,e*.05);function Oy({camera:i,renderer:e,view:t,el:n}){const s=e.domElement,r=["Match","Follow","Pitch","Seat","Overhead","Crease","Bowler","Stand","The Twelfth Man","Beefy’s","Silly Mid Odds","Fine Leg","Ground"],o=document.createElement("div");o.id="matchCamera",o.innerHTML='<select aria-label="Camera view"></select><button aria-label="Zoom out">−</button><button aria-label="Reset view">↺ 100%</button><button aria-label="Zoom in">+</button>';const[a,c,l,u]=o.children;for(const W of[c,l,u])yf(W,W.getAttribute("aria-label"));for(const W of r)a.add(new Option(W,W));let h=1,f=.5,d=.5;const p=n("matchLog"),_=[p,n("comment")],g=new Map;let m,x,M,v,w=.5,y=.5,E=1,A=!1;function b(){m=s.clientWidth,x=s.clientHeight,M=m-(p.open&&p.classList.contains("expanded")&&m>x&&!Fo.matches?p.offsetWidth+16:0),v=Mf(m,x,p.open),i.zoom=["Pitch","Ground"].includes(a.value)?Math.min(1,M/(1.4*x)):1,Fo.matches&&m<x&&(i.zoom=Math.min(i.zoom,.83)),S()}function S(){i.setViewOffset(M,x,(w-E/2)*M,(y-E/2)*x-v*E,m*E,x*E)}function R(){const W=.5/h,ue=be=>Math.min(1.22-W,Math.max(W-.22,be));f=ue(f),d=ue(d);const Ae="↺ "+Math.round(h*100)+"%";l.firstChild.textContent!==Ae&&(l.firstChild.textContent=Ae),c.disabled!==(h===1)&&(c.disabled=h===1),u.disabled!==(h===4)&&(u.disabled=h===4),A=!0}function D(W,ue=.5,Ae=.5){const be=h;h=Math.min(4,Math.max(1,h*W)),f+=(ue-.5)*(1/be-1/h),d+=(Ae-.5)*(1/be-1/h),R()}function F(){h=E=1,f=d=w=y=.5,R(),b()}a.onchange=F,l.onclick=()=>{a.value="Match",F()},c.onclick=()=>D(.7),u.onclick=()=>D(1.4);const X=new AbortController,B=(W,ue,Ae)=>W.addEventListener(ue,Ae,{signal:X.signal,passive:!1});B(s,"resize",b),B(p,"toggle",b),B(p.querySelector("button"),"click",b);const U=W=>s.hasAttribute("data-paired")?(W+(W<m/2?m/4:-m/4))/M:W/M;B(s,"wheel",W=>{W.preventDefault();const ue=W.deltaMode===1?20:W.deltaMode===2?x:1;if(!W.ctrlKey&&(W.shiftKey||W.altKey||Math.abs(W.deltaX)>Math.abs(W.deltaY))){W.altKey?d+=W.deltaY*ue/(x*h):f+=(W.deltaX||W.deltaY)*ue/(M*h),R();return}D(Math.exp(-W.deltaY*ue*.0035),U(W.clientX),(W.clientY-v)/x)});let K=!1,I=!1;function ee(){if(!K)return;K=!1,I=!0;const[W,ue]=g.values(),Ae=ue?(W.x-W.px+ue.x-ue.px)/2:W.x-W.px,be=ue?(W.y-W.py+ue.y-ue.py)/2:W.y-W.py;if(f-=Ae/(M*h),d-=be/(x*h),ue){const J=Math.max(1,Math.hypot(W.x-ue.x,W.y-ue.y)),V=Math.max(1,Math.hypot(W.px-ue.px,W.py-ue.py));D(J/V,U((W.x+ue.x)/2),((W.y+ue.y)/2-v)/x)}else R();for(const J of g.values())J.px=J.x,J.py=J.y}B(s,"pointerdown",W=>{g.size>=2||W.pointerType==="mouse"&&W.button>1||(W.preventDefault(),ee(),s.style.cursor="grabbing",s.setPointerCapture(W.pointerId),g.set(W.pointerId,{x:W.clientX,y:W.clientY,px:W.clientX,py:W.clientY}))}),B(s,"pointermove",W=>{const ue=g.get(W.pointerId);ue&&(ue.x=W.clientX,ue.y=W.clientY,K=!0)});for(const W of["pointerup","pointercancel","lostpointercapture"])B(s,W,ue=>{g.has(ue.pointerId)&&(ee(),g.delete(ue.pointerId),g.size||(s.style.cursor="grab"))});function j(W){if(ee(),!A)return;const ue=1/h,Ae=I||Math.max(Math.abs(ue-E),Math.abs(f-w),Math.abs(d-y))<1e-4,be=Ae?1:1-Math.exp(-24*W);w+=(f-w)*be,y+=(d-y)*be,E+=(ue-E)*be,A=!Ae,I=!1,S()}function oe(){a.selectedIndex=(a.selectedIndex+1)%r.length,F()}return B(window,"keydown",W=>{document.querySelector("dialog[open]")||W.ctrlKey||W.metaKey||W.altKey||((W.key==="+"||W.key==="=")&&u.click(),W.key==="-"&&c.click(),W.key==="0"&&l.click())}),s.style.cursor="grab",F(),{next:oe,update:j,get aspect(){return i.aspect},clearBall(W){for(const ue of _){const Ae=W&&ue.getBoundingClientRect(),be=Ae&&W.x>Ae.left-20&&W.x<Ae.right+20&&W.y>Ae.top-20&&W.y<Ae.bottom+20;ue.classList.toggle("makeRoom",!!be)}},get automatic(){return a.value==="Match"&&h===1&&!p.classList.contains("expanded")},render(W,ue){if(o.isConnected||n("cameraBay").append(o),a.value==="Match")ue();else if(a.value==="Follow")W();else if(a.selectedIndex<8||a.value==="Ground")t(a.value);else{const Ae=-12+(a.selectedIndex-8)*8;i.position.set(Ae-.6,5.1,2.9),i.lookAt(Ae,4.45,-7.65)}},dispose(){X.abort(),o.remove(),i.zoom=1,i.clearViewOffset(),s.style.cursor=""}}}const Yi=[{gents:0,ladies:3},{gents:5,ladies:4},{gents:8,ladies:7},{gents:15,ladies:10},{gents:19,ladies:23},{gents:24,ladies:27}].flatMap(i=>Object.entries(i).map(([e,t])=>({door:e,profile:t}))),Oo=new WeakMap,Xx={patrons:["fan-1","fan-2"],serving:[]};function bl(i){let e=Oo.get(i);e||(e={ids:new Map,next:0},Oo.set(i,e));const{ids:t}=e,n=[...(i.serving||[]).map(r=>r.patron),...i.patrons];for(const r of t.keys())n.includes(r)||t.delete(r);const s=new Set(t.values());for(const r of n)if(!(!r.startsWith("fan-")||t.has(r))){if(s.size===Yi.length)throw Error("Fine Leg crowd exceeds queue capacity");for(;s.has(e.next);)e.next=(e.next+1)%Yi.length;t.set(r,e.next),s.add(e.next),e.next=(e.next+1)%Yi.length}return t}function By(i){return{ids:[...bl(i)],next:Oo.get(i).next}}function ky(i,e){const t=s=>Number.isInteger(s)&&s>=0&&s<Yi.length;if(!t(e==null?void 0:e.next)||!Array.isArray(e.ids)||e.ids.length>Yi.length)return;const n=new Map;for(const s of e.ids){if(!Array.isArray(s)||typeof s[0]!="string"||!s[0].startsWith("fan-")||!t(s[1]))return;n.set(s[0],s[1])}new Set(n.values()).size===n.size&&Oo.set(i,{ids:n,next:e.next})}function qc(i){var e;return((e=Yi[i])==null?void 0:e.door)??"gents"}function bf(i,e="gents"){const t=e==="gents"?-1:1;return i>=6?[t*2.94,3.14-(i-6)]:[t*(i%2?1.94:.84),1.19+Math.floor(i/2)*.99]}function qx(i,e="mike"){const t=bl(i);let n=0;for(const s of i.patrons){if(s===e)break;qc(t.get(s))==="gents"&&n++}return n}function jx(i,e){const t=bl(i);for(const r of i.serving||[]){const o=r.patron,a=t.get(o),c=qc(a)==="gents"?-1:1,l=[.84,1.94].map(f=>c*f),u=l.find(f=>!e.some(d=>d.x===f)),h=l.find(f=>!e.some(d=>d.x===f&&d.dz<0));e.push({id:o,slot:a,x:u??h,dz:u==null?-1:0,activity:r})}const n={gents:0,ladies:0},s=i.patrons.map(r=>{const o=t.get(r),a=qc(o),[c,l]=bf(n[a]++,a);return{id:r,slot:o,x:c,dz:l}});return{serving:e,waiting:s}}function Sf(i){if(i>=12)return[i%2?2.91:-2.91,3.14];const e=Math.floor(i/4);return[((e%2?3-i%4:i%4)-1.5)*1.15,1.25+e*.99]}function wf(i,e){return e==="toilet"?i==="mike"?-1.94:-.84:i==="mike"?-.62:.62}function Yx(i,e){var r;const t=i==null?void 0:i.queues[e],n=[];for(const o of["mike","jb"]){const a=i==null?void 0:i[o];(a==null?void 0:a.place)===e&&!a.travelling&&["ordering","service"].includes((r=a.activity)==null?void 0:r.kind)&&n.push({id:o,x:wf(o,e),activity:a.activity,order:a.barChoice})}if(e==="toilet")return jx(t||Xx,n);for(const o of(t==null?void 0:t.serving)||[]){const a=o.patron,c=[-1.86,1.86,-.62,.62];n.some(u=>u.x<0)&&!n.some(u=>u.x>0)&&c.reverse();const l=c.find(u=>!n.some(h=>Math.abs(h.x-u)<1));l!=null&&n.push({id:a,x:l,activity:o})}const s=((t==null?void 0:t.patrons)||["fan-1","fan-2"]).map((o,a)=>{const[c,l]=Sf(a);return{id:o,x:c,dz:l}});return{serving:n,waiting:s}}const ws={seats:0,bar:-12,food:-4,bookies:4,toilet:12},Ef=i=>[-12.6+1.8*i,2.02,-3.05],Tf=i=>[(i-.5)*1.14,.015,3.12];function Kx(i,e,t){const n=Ef(i),s=Tf(i),r=-4.56,o=3.98,a=r-n[0],c=o-n[2],l=s[0]-r,u=a+c+l,h=Math.min(u,e*2.64),f=e-u/2.64,d=Math.min(1,Math.max(0,f/.33)),p=Math.min(1,Math.max(0,(f-.33)/.91));let _;if(h<a)_=[n[0]+h,n[1],n[2],Math.PI/2];else if(h<a+c){const g=n[2]+h-a,m=.015+2.005*Math.max(0,1-(g-n[2])/6.1);_=[r,m,g,0]}else{const g=o+(s[2]+.98*t-o)*d;_=[r+h-a-c,s[1],g,Math.PI/2*(1-d)]}return f>=.33&&(_=[...s,0]),{pos:_,walking:f<.33,sit:p}}function Zx(i,e,t,n,s){var A;const r=Tf(e),o=b=>b==="seats"?r:[ws[b]+wf(e?"jb":"mike",b),2.025,b==="bar"||b==="food"?-6.64:-6.86],a=i.travelling;if(!a&&t<1)return Kx(e,t*9,.49).pos;if(!a)return[...o(i.place),i.place==="seats"?0:Math.PI];const{from:c,to:l}=a,u=(ws[c]||ws[l])<0?-4.56:4.56,h=c==="seats"?l:c,f=b=>[ws[b]+(b==="toilet"?-2.72:e?2.72:-2.72),2.02,-3.05],d=Math.max(0,Math.min(1,1-(a.left-s*.28)/a.total)),p=l!=="seats";if(p&&d>=.8){const[b,S]=l==="toilet"?bf(qx(n[l],null)):Sf(((A=n[l])==null?void 0:A.patrons.length)||0),R=f(l),D=(d-.8)*5,F=ws[l]+b,X=-6.86+S,B=Math.min(1,D/.5),U=Math.max(0,2*D-1);return[R[0]+(F-R[0])*B,2.025,R[2]+(X-R[2])*U,D<.5?Math.sign(F-R[0])*Math.PI/2:Math.PI]}const _=a.redirectedFrom,g=_&&Zx({...i,travelling:_},e,1,n,0).slice(0,3);if(a.spilled&&a.left>a.total)return[...g,.16];const m=g?[g,...g[2]>-3.05?[[ws[c]<0?-4.56:4.56,2.02,-3.05]]:[],f(l)]:c!=="seats"&&l!=="seats"?[o(c),f(c),f(l)]:[r,[r[0],.02,3.94],[u,.02,3.94],[u,2.02,-3.05],f(h)];l==="seats"&&(m.push(o(h)),m.reverse());const x=m.slice(1).map((b,S)=>Math.hypot(b[0]-m[S][0],b[2]-m[S][2]));let M=Math.min(1,p?d/.8:d)*x.reduce((b,S)=>b+S,0),v=0;for(;v<x.length-1&&M>x[v];)M-=x[v++];const w=m[v],y=m[v+1],E=x[v]?Math.min(1,M/x[v]):1;return[...w.map((b,S)=>b+(y[S]-b)*E),Math.atan2(y[0]-w[0],y[2]-w[2])]}function zy({camera:i,world:e,pose:t,el:n},s){e.players.forEach(o=>o.g.visible=!1),e.clock(0),n("caption").textContent="Riverside  •  England v "+s.s.opponent;let r=0;return o=>{r+=Math.min(o,1/30),e.update(0,"waiting",r),Af(i,r);for(let a=0;a<2;a++)t(a,"Idle",r,...Ef(a),Math.PI/2);return r>=3.2}}const iu=new L,$x=new L(-9,5.38,4.25),Jx=new L(-11.25,3.12,-2.5);function Af(i,e,t=innerWidth,n=innerHeight){const s=-Math.PI*.24*(1-ze.smoothstep(e,0,2.1)),r=ze.smoothstep(e,.55,3.2),o=(1-.2**r)/.8;i.setViewOffset(t,n,0,-Mf(t,n,!0)*r,t,n),i.position.set(36*Math.sin(s),23+5*Math.sin(s/2),34+36*Math.cos(s)).lerp($x,o),iu.set(0,2,34).lerp(Jx,o),i.lookAt(iu)}const sr=new L;function _n(i,e,t,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;sr.copy(e),sr[n]=0,sr.normalize();const l=.5*o/(o+a),u=1-sr.angleTo(i)/c;return Math.sign(sr[t])===1?u*l:a/(o+a)+l+l*(1-u)}class Ii extends Mt{constructor(e=1,t=1,n=1,s=2,r=.1){const o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,_=new L,g=.5/o;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[x+0]=_n(_,l,"z","y",r,n),d[x+1]=1-_n(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[x+0]=1-_n(_,l,"z","y",r,n),d[x+1]=1-_n(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[x+0]=1-_n(_,l,"x","z",r,e),d[x+1]=_n(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[x+0]=1-_n(_,l,"x","z",r,e),d[x+1]=1-_n(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[x+0]=1-_n(_,l,"x","y",r,e),d[x+1]=1-_n(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[x+0]=_n(_,l,"x","y",r,e),d[x+1]=1-_n(_,l,"y","x",r,t);break}}static fromJSON(e){return new Ii(e.width,e.height,e.depth,e.segments,e.radius)}}const hn=L,su=new hn(0,-1,0),Rn=(i,e,t)=>ze.smootherstep(i,e,t),un=new Ii(1,1,1,2,.09),jc=16773583,Eo=15182921,Va=1197369;function ji(i,e,t){const n=i["arm"+e],s=i["fore"+e],r=t.clone().sub(n.position),o=Math.min(1.23,r.length());r.normalize();const a=new hn(e*.74,-1,-.35);a.addScaledVector(r,-a.dot(r)).normalize();const c=r.clone().multiplyScalar(o/2).addScaledVector(a,Math.sqrt(.619**2-(o/2)**2));n.quaternion.setFromUnitVectors(su,c.clone().normalize()),s.quaternion.copy(n.quaternion).invert().multiply(new Ot().setFromUnitVectors(su,r.multiplyScalar(o).sub(c).normalize())),i["fist"+e].visible=!0;for(let l=0;l<4;l++)i["digit"+e+"_"+l].rotation.z=e*.58}function Bo(i,e,t){const n=i.localToWorld(e.position.clone());n.z-t>=-7.44||(n.z=-7.44+t,i.worldToLocal(n),e.position.copy(n))}function ru(i,e,t,n){const s=new $e;e.add(s),s.position.set(t,0,n),s.userData.pint="carry";const r=[[0,0],[.124,0],[.13,.04],[.15,.39],[.171,.415],[.174,.461],[.153,.493],[.157,.566],[0,.566]],o=new ns(r.map(([c,l])=>new Me(c,l)),24);i(s,14910483,0,.045,0,1,1,1,o);const a=new At(1,1,1,24);for(const[c,l,u,h]of[[.056,.132,.03,16765814],[.515,.164,.014,16756775],[.61,.16,.083,jc],[.656,.166,.014,16776433]])i(s,h,0,c,0,l,u,l,a);i(s,16768650,-.066,.29,.126,.025,.329,.017,un).rotation.x=.05;for(let c=0;c<4;c++)i(s,16765291,.05+.028*Math.sin(c*4),.14+c*.078,.132,.019,.025,.019);return s}function Qx(i,e){const t=new $e,n=i.rig;n.body.add(t),e(t,Va,0,0,0,1.21,.09,1.02,un);for(const o of[-1,1])e(t,Va,0,.09,o*.49,1.22,.16,.06,un),e(t,Eo,0,.18,o*.49,1.23,.028,.067,un),e(t,Va,.583*o,.084,0,.063,.15,.96,un),e(t,Eo,.62*o,.087,0,.14,.068,.56,un);const s=[];for(const o of[-.263,.263])for(const a of[-.221,.221])e(t,Eo,o,.063,a,1,1,1,new ui(.177,.024,8,24)).rotation.x=Math.PI/2,s.push(ru(e,t,o,a));const r=[-1,1].map(o=>ru(e,n.body,.53*o,.82));return t.visible=!1,r.forEach(o=>o.visible=!1),(o,a,c)=>{const l=o.travelling,u=(l==null?void 0:l.from)==="bar"&&l.to==="seats"?o.carriedPints+o.heldPints:0,h=(l==null?void 0:l.spilled)&&l.left>l.total;if(t.visible=h||u>=3,r.forEach((d,p)=>d.visible=u===2||u===1&&p===0),h){const d=Math.max(0,1.5-(l.left-l.total)/.28+c),p=Math.min(1,d/.5)**2,_=Math.max(0,1-Math.abs(d-.59)/.09);t.position.set(0,.4-2.41*p+.16*_,.91+.55*p),t.rotation.set(.65*Math.sin(p*Math.PI),.32*p,.21*Math.sin(p*Math.PI)),s.forEach((g,m)=>{g.visible=!0;const x=Rn(d,.18+m*.028,.66+m*.035);g.rotation.set(x*1.52,0,(m<2?1:-1)*x*.38),g.position.set((m<2?-1:1)*(.263+.21*x),.14*x+.24*Math.sin(x*Math.PI),(m%2?1:-1)*(.221+.26*x)+.37*x)}),n.head.rotation.set(.46*Rn(d,0,.46),.19*Math.sin(d*13)*Rn(d,.46,.65),0);for(const g of[-1,1])ji(n,g,new hn(g*(.65+.27*Rn(d,.14,.7)),.4+.19*Math.sin(d*3),.83-.48*Rn(d,.12,.65)));return}if(!u)return;i.cup.visible=!1;const f=1-Rn((l.total-l.left)/.28+c,.16,.58);if(t.visible){s.forEach((d,p)=>{d.visible=p<u,d.position.set(p<2?-.263:.263,0,p%2?.221:-.221),d.rotation.set(0,0,0)}),t.position.set(0,.4+.48*f+.016*Math.sin(a*9),.91),Bo(n.body,t,.43),t.rotation.set(-.02,.012*Math.sin(a*4),.021*Math.sin(a*6));for(const d of[-1,1])ji(n,d,new hn(.655*d,.065,-.08).applyQuaternion(t.quaternion).add(t.position))}else for(const[d,p]of r.entries()){if(!p.visible)continue;p.position.z=.82,p.position.x=d?.53:-.53,p.position.y=.29+.53*f+.033*Math.sin(a*6+d*Math.PI),Bo(n.body,p,.11);const _=d?1:-1;ji(n,_,p.position.clone().add(new hn(_*.146,.26,-.074)))}}}function ev(i,e){const t=i.rig,n=new $e,s={};t.body.add(n);for(const h of["burger","chips","sausage-roll"]){const f=new $e;n.add(f),s[h]=f,f.userData.snack=h}const r=s.burger;for(const[h,f,d,p]of[[-.155,.122,.6,14981698],[-.085,.085,.64,7908676],[-.025,.115,.63,7812886],[.045,.065,.63,14956321],[.123,.216,.6,15838024]])e(r,p,0,h,0,d,f,d);e(r,16762155,0,.022,0,.5,.037,.5,un).rotation.y=.28;for(let h=0;h<10;h++)e(r,jc,.178*Math.cos(h*2.4),.215,.15*Math.sin(h*2.4),.038,.016,.021);const o=s["sausage-roll"];e(o,14719549,0,0,0,.318,.292,.698,new Ii(1,1,1,4,.24));for(const h of[-1,1])e(o,9782825,0,0,h*.34,.21,.188,.044);for(let h=-2;h<=2;h++)e(o,10967325,0,.136,h*.109,.176,.014,.021,un).rotation.y=.38;const a=s.chips;e(a,12661286,0,0,0,.48,.42,.31,un);for(let h=-2;h<=2;h+=2)e(a,jc,h*.08,0,.156,.058,.38,.009,un);e(a,Eo,0,.19,0,.49,.044,.32,un);const c=[];for(let h=0;h<8;h++){const f=e(a,h%2?16764237:16756523,(h%4-1.5)*.094,.272+.046*Math.sin(2*h),h<4?.072:-.06,.076,.34,.076,un);f.rotation.z=(1.5-h%4)*.16,c.push(f)}const l=e(t.body,16760893,0,0,0,.075,.075,.36,un);l.userData.snack="chip",n.visible=l.visible=!1;function u(h,f){if(n.visible=(h==null?void 0:h.kind)==="eating",l.visible=!1,!n.visible)return;const d=h.purchase,p=ze.clamp(1-(h.left-f)/h.total,0,.99999);for(const E in s)s[E].visible=E===d;const _=d==="chips",g=d==="burger",m=p*(_?8:g?5:4),x=m%1,M=Math.floor(m)+(x>.49?1:0),v=Rn(x,.09,.36)*(1-Rn(x,.49,.79));i.cup.visible=!1,t.body.rotation.set(.035,0,0),t.head.rotation.set(-.044+.025*v,-.016,.006),t.head.updateMatrix();const w=new hn(.012,i.mike?-.236:-.259,.512).applyMatrix4(t.head.matrix),y=Rn(x,.24,.35)*(1-Rn(x,.43,.52));for(const E of i.mouths)E.morphTargetInfluences[0]=y+.24*Math.sin(6*Math.PI*x)**2*(1-y);if(n.rotation.set(0,0,0),n.scale.setScalar(1),_){n.position.set(-.39,.675,.797),Bo(t.body,n,.21),ji(t,-1,n.position.clone().add(new hn(-.222,-.065,-.053)));const E=Math.floor(m);c.forEach((S,R)=>S.visible=R>E||R===E&&x<.09);const A=c[E].position.clone().add(n.position),b=w.clone().add(new hn(.144,-.018,.106));l.position.copy(A).lerp(b,v),l.position.z+=.18*Math.sin(Math.PI*v),l.rotation.set(-Math.PI/2*(1-v),1.03*v,0,"YXZ"),l.visible=x>=.09&&x<.48,l.scale.z=.36*(1-.9*Rn(x,.36,.48)),ji(t,1,l.position.clone().add(new hn(.079+.117*v,-.09,.077)))}else{const E=1-M*(g?.13:.19);n.visible=M<(g?5:4)||x<.5,n.scale.set(g?.6+.4*E:1,g?.7+.3*E:1,E);const A=new hn(g?0:-.41,.69,.83);if(n.position.copy(A).lerp(w.add(new hn(0,-.06,(g?.245:.32)*E)),v),n.position.z+=.13*Math.sin(Math.PI*v),Bo(t.body,n,.21),g)for(const b of[-1,1])ji(t,b,n.position.clone().add(new hn(b*.293*n.scale.x,-.1,-.045)));else n.rotation.x=.23,ji(t,-1,n.position.clone().add(new hn(-.124,-.085,.064)))}}return{meals:s,eat:u}}const tv=[{skin:"e9a16d",hair:"512919",shirt:"c43c35",trim:"fff2c9",accent:"1f4273",trouser:"293957",shoe:"f4efe2",hairStyle:"quiff",hat:"none",acc:["squareSpecs","stubble"],expr:"laugh",outfit:"supporter",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"905132",hair:"231b21",shirt:"f3a529",trim:"0c5747",accent:"fff3d1",trouser:"2f394a",shoe:"eee8da",hairStyle:"coils",hat:"none",acc:["hoops"],expr:"smile",outfit:"polo",build:"slim",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"f4c18d",hair:"c6b9a1",shirt:"1f3b61",trim:"f5e8cc",accent:"9b2d3b",trouser:"91836f",shoe:"543c2c",hairStyle:"swept",hat:"none",acc:["moustache","ageLines","halfMoon"],expr:"grin",outfit:"blazer",build:"broad",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"b66a43",hair:"322022",shirt:"1e8b82",trim:"ffeac2",accent:"e9724c",trouser:"3b4858",shoe:"ede6d8",hairStyle:"bob",hat:"none",acc:["shades","studs"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"button",prop:"phone",personality:"chatter"},{skin:"ffd09f",hair:"af5125",shirt:"fff3da",trim:"bd4437",accent:"254979",trouser:"394558",shoe:"dcd4c4",hairStyle:"bun",hat:"none",acc:["hoops","freckles"],expr:"smile",outfit:"sweater",build:"slim",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"73402c",hair:"201921",shirt:"2d5f9e",trim:"9ce0f0",accent:"f6be58",trouser:"2e3540",shoe:"2c2528",hairStyle:"crop",hat:"none",acc:["beard"],expr:"grin",outfit:"supporter",build:"broad",age:"mid",nose:"wide",prop:"pint",personality:"cheerful"},{skin:"d28a58",hair:"30232b",shirt:"8f2e42",trim:"f6bd5a",accent:"1d3654",trouser:"3a3c45",shoe:"4f3829",hairStyle:"crop",hat:"flatcap",acc:["specs","ageLines","moustache"],expr:"smile",outfit:"blazer",build:"stout",age:"senior",nose:"wide",prop:"paper",personality:"relaxed"},{skin:"f0b37d",hair:"d49046",shirt:"4d7a47",trim:"ffe58a",accent:"f7f1de",trouser:"4b463d",shoe:"ece4d5",hairStyle:"ponytail",hat:"visor",acc:["freckles","aviators"],expr:"laugh",outfit:"polo",build:"slim",age:"young",nose:"straight",prop:"none",personality:"keen"},{skin:"ad6642",hair:"241c20",shirt:"f7e4c0",trim:"294674",accent:"bd4437",trouser:"5e5444",shoe:"5e422e",hairStyle:"curly",hat:"none",acc:["beard","stubble"],expr:"smile",outfit:"linen",build:"avg",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f9c899",hair:"8a5841",shirt:"2f7f99",trim:"f5d593",accent:"1a485e",trouser:"3a4856",shoe:"e5dfd1",hairStyle:"part",hat:"bucket",acc:["shades","stubble"],expr:"grin",outfit:"supporter",build:"avg",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"80472e",hair:"24151c",shirt:"e3a73b",trim:"8c2b3b",accent:"fff1cf",trouser:"3c3340",shoe:"ece5d6",hairStyle:"bob",hat:"none",acc:["specs","hoops"],expr:"smile",outfit:"floral",build:"avg",age:"mid",nose:"button",prop:"phone",personality:"chatter"},{skin:"e69b69",hair:"d9cfb9",shirt:"1f634c",trim:"f8eed1",accent:"d99d3b",trouser:"8d826e",shoe:"463326",hairStyle:"receding",hat:"none",acc:["handlebar","ageLines","halfMoon"],expr:"laugh",outfit:"blazer",build:"stout",age:"senior",nose:"roman",prop:"paper",personality:"sleepy"},{skin:"edb685",hair:"472519",shirt:"f4d8ba",trim:"483b75",accent:"c44b3b",trouser:"354259",shoe:"ebe5d9",hairStyle:"curly",hat:"cricketcap",acc:["freckles","facePaint"],expr:"grin",outfit:"supporter",build:"avg",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"ab6241",hair:"302025",shirt:"dd6648",trim:"fff0a3",accent:"1f6c78",trouser:"2c3947",shoe:"e8e0cf",hairStyle:"coils",hat:"none",acc:["shades","studs"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"wide",prop:"none",personality:"chatter"},{skin:"f9c08b",hair:"e1ae54",shirt:"7e5386",trim:"f7d9ba",accent:"294674",trouser:"3d3a4f",shoe:"efe8dc",hairStyle:"ponytail",hat:"none",acc:["hoops"],expr:"smile",outfit:"polo",build:"slim",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"955438",hair:"211921",shirt:"23385f",trim:"e47735",accent:"fff1cf",trouser:"343942",shoe:"2e282a",hairStyle:"quiff",hat:"none",acc:["beard","squareSpecs"],expr:"grin",outfit:"sweater",build:"broad",age:"mid",nose:"wide",prop:"binoculars",personality:"keen"},{skin:"ecad81",hair:"755038",shirt:"c9443a",trim:"f5b94a",accent:"254979",trouser:"4c4e46",shoe:"4a3527",hairStyle:"waves",hat:"none",acc:["handlebar","ageLines"],expr:"smile",outfit:"blazer",build:"broad",age:"senior",nose:"roman",prop:"none",personality:"stoic"},{skin:"c58252",hair:"312028",shirt:"358c82",trim:"ffc890",accent:"f6f0e0",trouser:"394754",shoe:"e6dfd1",hairStyle:"bob",hat:"none",acc:["specs","studs"],expr:"grin",outfit:"sweater",build:"avg",age:"mid",nose:"button",prop:"phone",personality:"relaxed"},{skin:"f3bf8f",hair:"b6632d",shirt:"485e99",trim:"fff1cf",accent:"e08b36",trouser:"615a4d",shoe:"e6dece",hairStyle:"curly",hat:"none",acc:["freckles","stubble"],expr:"laugh",outfit:"supporter",build:"slim",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"714130",hair:"181623",shirt:"ebb84d",trim:"2f6b57",accent:"7e2f30",trouser:"2f3542",shoe:"2c2629",hairStyle:"crop",hat:"cricketcap",acc:["beard"],expr:"smile",outfit:"polo",build:"stout",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"fbcb9f",hair:"8c8280",shirt:"b54b5c",trim:"f3ddc1",accent:"2a4569",trouser:"4f494f",shoe:"513b2c",hairStyle:"waves",hat:"none",acc:["halfMoon","ageLines","studs"],expr:"laugh",outfit:"floral",build:"avg",age:"senior",nose:"button",prop:"none",personality:"chatter"},{skin:"ce8855",hair:"393433",shirt:"35604a",trim:"f4b133",accent:"e84c3d",trouser:"4d483b",shoe:"e8e1d2",hairStyle:"crop",hat:"none",acc:["aviators","stubble"],expr:"grin",outfit:"linen",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"relaxed"},{skin:"f4ad76",hair:"5d3322",shirt:"fff6db",trim:"2e6c84",accent:"c43e35",trouser:"354961",shoe:"dfd8c9",hairStyle:"quiff",hat:"none",acc:["moustache"],expr:"smile",outfit:"sweater",build:"slim",age:"young",nose:"roman",prop:"paper",personality:"relaxed"},{skin:"9a5e3f",hair:"291a18",shirt:"c44038",trim:"f7dea6",accent:"1f4a45",trouser:"313847",shoe:"eae3d5",hairStyle:"braids",hat:"none",acc:["hoops"],expr:"laugh",outfit:"supporter",build:"slim",age:"young",nose:"wide",prop:"none",personality:"keen"},{skin:"f6c89d",hair:"c2bdb2",shirt:"f4efe2",trim:"164f42",accent:"b83636",trouser:"58544c",shoe:"463428",hairStyle:"receding",hat:"flatcap",acc:["ageLines","goatee","specs"],expr:"smirk",outfit:"sweater",build:"stout",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"a8613c",hair:"281d22",shirt:"237b59",trim:"ffd85c",accent:"f5f1e4",trouser:"2b3545",shoe:"e8e1d2",hairStyle:"braids",hat:"none",acc:["shades","facePaint"],expr:"laugh",outfit:"supporter",build:"avg",age:"young",nose:"wide",prop:"none",personality:"keen"},{skin:"eab083",hair:"8c5838",shirt:"2589a6",trim:"ffdf6b",accent:"ef5d4a",trouser:"706554",shoe:"543d2d",hairStyle:"part",hat:"none",acc:["aviators","stubble"],expr:"grin",outfit:"floral",build:"broad",age:"mid",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"f8cfa6",hair:"e3d8c4",shirt:"4a2c40",trim:"f2c15a",accent:"fff1cf",trouser:"69645b",shoe:"3f3127",hairStyle:"bun",hat:"none",acc:["ageLines","halfMoon","studs"],expr:"smile",outfit:"blazer",build:"slim",age:"senior",nose:"straight",prop:"paper",personality:"sleepy"},{skin:"6d3c28",hair:"18141c",shirt:"f7efe0",trim:"1f5e48",accent:"e09c34",trouser:"2c3645",shoe:"ebe5d8",hairStyle:"coils",hat:"none",acc:["squareSpecs","beard"],expr:"grin",outfit:"linen",build:"broad",age:"mid",nose:"wide",prop:"phone",personality:"relaxed"},{skin:"e69f70",hair:"b9a692",shirt:"274775",trim:"e6aa42",accent:"b83636",trouser:"8d8272",shoe:"4d3829",hairStyle:"receding",hat:"none",acc:["handlebar","ageLines"],expr:"laugh",outfit:"blazer",build:"stout",age:"senior",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f2be90",hair:"6c3923",shirt:"e55b6b",trim:"fff3d4",accent:"1f6070",trouser:"3b4859",shoe:"ece5d7",hairStyle:"bob",hat:"headband",acc:["freckles","specs"],expr:"grin",outfit:"polo",build:"slim",age:"young",nose:"button",prop:"none",personality:"chatter"},{skin:"c88352",hair:"291d22",shirt:"264b5c",trim:"f0b649",accent:"c43e35",trouser:"3d3a3a",shoe:"463428",hairStyle:"coils",hat:"none",acc:["goatee","shades"],expr:"smirk",outfit:"sweater",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"relaxed"},{skin:"fbd0a5",hair:"b08d58",shirt:"f5c842",trim:"1b4b75",accent:"d13838",trouser:"1f3c68",shoe:"eee8dc",hairStyle:"swept",hat:"none",acc:["facePaint","aviators"],expr:"laugh",outfit:"fancy",build:"avg",age:"young",nose:"button",prop:"pint",personality:"cheerful"},{skin:"854c33",hair:"22181d",shirt:"336b58",trim:"f5e8cc",accent:"e5923c",trouser:"4a433d",shoe:"e9e2d4",hairStyle:"braids",hat:"none",acc:["hoops","specs"],expr:"smile",outfit:"linen",build:"avg",age:"mid",nose:"wide",prop:"none",personality:"keen"},{skin:"ebaa7a",hair:"594c48",shirt:"d94c38",trim:"fff0c2",accent:"1e426e",trouser:"2f394a",shoe:"4d3a2c",hairStyle:"receding",hat:"cricketcap",acc:["stubble","ageLines","moustache"],expr:"serious",outfit:"supporter",build:"stout",age:"senior",nose:"roman",prop:"paper",personality:"stoic"},{skin:"f4c295",hair:"c9763c",shirt:"46827c",trim:"f9e0a6",accent:"bf4437",trouser:"424d59",shoe:"ece5d7",hairStyle:"ponytail",hat:"none",acc:["freckles","shades"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"button",prop:"none",personality:"chatter"},{skin:"be7a4e",hair:"2b1e23",shirt:"1e497a",trim:"f4c14e",accent:"c73838",trouser:"f0e8d4",shoe:"4f3829",hairStyle:"quiff",hat:"none",acc:["facePaint","stubble"],expr:"laugh",outfit:"fancy",build:"broad",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"f7cc9e",hair:"d9d1c2",shirt:"7d3a3a",trim:"f3e4c4",accent:"1c5448",trouser:"484440",shoe:"3f2f26",hairStyle:"receding",hat:"none",acc:["beard","halfMoon","ageLines"],expr:"smile",outfit:"sweater",build:"avg",age:"senior",nose:"wide",prop:"none",personality:"sleepy"},{skin:"9c5b3b",hair:"23191d",shirt:"e98934",trim:"1e3b5c",accent:"fff1cf",trouser:"343942",shoe:"e9e2d4",hairStyle:"waves",hat:"none",acc:["goatee","specs"],expr:"grin",outfit:"polo",build:"broad",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f0ba8c",hair:"4a2e22",shirt:"588f4c",trim:"ffe9a8",accent:"c43e35",trouser:"3d4754",shoe:"ece5d7",hairStyle:"bun",hat:"none",acc:["studs","aviators"],expr:"grin",outfit:"linen",build:"slim",age:"young",nose:"straight",prop:"phone",personality:"chatter"},{skin:"d79161",hair:"7b6c63",shirt:"872d3c",trim:"f3cf7a",accent:"1c4260",trouser:"2d3642",shoe:"2f2421",hairStyle:"swept",hat:"none",acc:["handlebar","ageLines","shades"],expr:"smirk",outfit:"fancy",build:"broad",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"f3b888",hair:"a84826",shirt:"26758f",trim:"ffedbd",accent:"d9533f",trouser:"3a4352",shoe:"eee7d9",hairStyle:"curly",hat:"none",acc:["freckles","stubble"],expr:"laugh",outfit:"supporter",build:"avg",age:"young",nose:"button",prop:"pint",personality:"cheerful"}],ai=tv.map((i,e)=>({index:e,...i,skin:parseInt(i.skin,16),hair:parseInt(i.hair,16),shirt:parseInt(i.shirt,16),trim:parseInt(i.trim,16),accent:parseInt(i.accent,16),trouser:parseInt(i.trouser,16),shoe:parseInt(i.shoe,16)}));function ou(i){const e=i>>16&255,t=i>>8&255,n=i&255,s=Math.max(e,t,n),r=Math.min(e,t,n);return s-r<32?s>180?"cream":s<75?"dark":"grey":e>=t&&e>=n?t>145?"gold":n>130?"pink":"red":t>=e&&t>=n?n>135?"teal":"green":e>125?"purple":"blue"}const nv=ai.filter(i=>i.outfit==="fancy").map(i=>i.index),iv=ai.filter(i=>i.outfit!=="fancy").map(i=>i.index);function sv(i){const e=[];return i.forEach(([s,r,o,a],c)=>{const l=[];for(let A=e.length-1;A>=0&&A>=e.length-96;A--){const b=e[A],S=(s-b.x)**2+(o-b.z)**2;S<18&&l.push({m:b,d2:S})}const u=new Set(l.map(A=>A.m.id)),h=new Set,f=new Set,d=new Set;let p=0;for(const{m:A,d2:b}of l){const S=ai[A.id];S.outfit==="fancy"&&p++,b<3.2&&(h.add(ou(S.shirt)),S.hat!=="none"&&f.add(S.hat),d.add(S.outfit))}const _=Math.imul(c+73,2654435761)>>>0,m=(_&15)===0&&p===0?nv:iv;let x=m[(_>>>12)%m.length],M=1/0;const v=(_>>>8)%m.length;for(let A=0;A<m.length;A++){const b=m[(v+A*5)%m.length],S=ai[b];let R=0;if(u.has(b)&&(R+=100),h.has(ou(S.shirt))&&(R+=22),S.hat!=="none"&&f.has(S.hat)&&(R+=16),d.has(S.outfit)&&(R+=16),R+=(_+b*31&7)*.05,R<M&&(M=R,x=b,R<1))break}const w=ai[x],E=(w.age==="senior"?.92:w.build==="broad"?.97:w.build==="stout"?.96:.91)+.11*(.5+.5*Math.sin(c*2.37+x*.7));e.push({x:s,y:r,z:o,angle:a,id:x,phase:c*3.174+_%17*.41,scale:E,personality:w.personality,prop:w.prop,handed:(_>>>4)%7===0?-1:1})}),e}const au={slim:{torsoX:.9,torsoZ:.88,belly:0,shoulderX:.232,neck:.172,leg:.195,arm:.178},avg:{torsoX:1,torsoZ:1,belly:.015,shoulderX:.252,neck:.19,leg:.215,arm:.196},broad:{torsoX:1.09,torsoZ:1.04,belly:.025,shoulderX:.27,neck:.206,leg:.228,arm:.214},stout:{torsoX:1.11,torsoZ:1.13,belly:.068,shoulderX:.264,neck:.208,leg:.236,arm:.208}},ti=2365988,Xt=16775398,An=15777369,cu=7055048,rv=new L(0,1,0),Ga=new Map;function lu(i){return Ga.has(i)||Ga.set(i,new nn(.5,i,Math.max(4,i*.65|0))),Ga.get(i)}function xn(i,e){return new Ce(i).multiplyScalar(e)}function ko(i,e,t=!1,n=!1,s=null,r={}){const o=ai[i%ai.length];let a=s?s.skin:o.skin,c=o.hair,l=s?s.cap:n?16183522:o.shirt,u=s?Xt:n?1201220:o.trim,h=n?An:o.accent,f=n?2503230:o.trouser,d=n?2761765:o.shoe,p=s?"crop":o.hairStyle,_=s?"none":n?"cricketcap":o.hat,g=s||n?"smile":o.expr,m=n?"staff":o.outfit,x=n?au.avg:au[o.build],M=t||n||s?"none":r.prop??o.prop,v=r.handed??1,w=s?o.acc.filter(H=>["beard","moustache","handlebar","goatee","freckles","stubble"].includes(H)):n?o.acc.filter(H=>["specs","hoops","studs","moustache","freckles"].includes(H)):o.acc;const y=e===0,E=e===2,A=y?14:E?5:8,b={head:[],body:[],left:[],right:[]};let S=b.head,R=!1,D=!1;const F=new Ce(a).lerp(new Ce(13193787),.28),X=new Ce(a).lerp(new Ce(12077622),.34),B=new Ce(a).lerp(new Ce(10107445),.48),U=new Ce(a).multiplyScalar(.76);function K(H,k,ie=null){H.deleteAttribute("uv");const de=H.attributes.position,P=de.count,T=new Ce(k),G=new Float32Array(P*3);if(ie)for(let ae=0;ae<P;ae++){const ne=ie(de.getX(ae),de.getY(ae),de.getZ(ae));G[ae*3]=Math.min(1,T.r*ne),G[ae*3+1]=Math.min(1,T.g*ne),G[ae*3+2]=Math.min(1,T.b*ne)}else for(let ae=0;ae<G.length;ae+=3)T.toArray(G,ae);H.setAttribute("color",new Tt(G,3));const te=new Float32Array(P);R&&te.fill(1),D&&te.fill(-1),H.setAttribute("eyelid",new Tt(te,1)),S.push(H)}function I(H,k,ie,de,P,T,G,te=0,ae=A,ne=0,De=0,me=null){const Pe=lu(ae).clone().scale(P,T,G);ne&&Pe.rotateX(ne),De&&Pe.rotateY(De),te&&Pe.rotateZ(te),K(Pe.translate(k,ie,de),H,me)}function ee(H,k,ie,de,P,T,G,te=0,ae=0,ne=0,De=null){const me=new Mt(P,T,G);te&&me.rotateX(te),ae&&me.rotateY(ae),ne&&me.rotateZ(ne),K(me.translate(k,ie,de),H,De)}function j(H,k,ie,de,P,T,G,te=y?12:7,ae=0,ne=0,De=0,me=null){const Pe=new At(k,ie,de,te);ae&&Pe.rotateX(ae),ne&&Pe.rotateY(ne),De&&Pe.rotateZ(De),K(Pe.translate(P,T,G),H,me)}function oe(H,k,ie,de=y?6:4){const P=new Ko(k.map(T=>new L(...T)));K(new Nr(P,y?10:5,ie,de,!1),H)}function W(H,k,ie,de,P=de){const T=new L(...k),G=new L(...ie),te=G.clone().sub(T),ae=te.length();if(ae<.001)return;const ne=new Ot().setFromUnitVectors(rv,te.normalize()),De=lu(A).clone().scale(de,ae+de*.52,P).applyQuaternion(ne);T.lerp(G,.5),K(De.translate(T.x,T.y,T.z),H)}function ue(H,k,ie,de,P,T,G,te=0,ae=0,ne=y?20:10){const De=new ui(P,G,5,ne).scale(1,T/P,1);te&&De.rotateX(te),ae&&De.rotateY(ae),K(De.translate(k,ie,de),H)}function Ae(H,k,ie,de=y?24:E?8:14,P=1,T=null){const G=new ns(k.map(([te,ae])=>new Me(ae,te)),de);K(G.scale(P,1,ie),H,T)}const J=[.178,.205,.162,.194,.168,.212][i%6]+(o.build==="stout"?.015:o.build==="slim"?-.008:0),V=(s?1:[1,.975,1.025,.96,1.015][i%5])*(o.build==="broad"?1.03:o.build==="stout"?1.05:o.build==="slim"?.96:1),we=y?(H,k,ie)=>{const de=ze.smoothstep(-k,.16,.3)*.14,P=ze.smoothstep(-ie,.05,.25)*.08;return 1.04-de-P}:null;if(Ae(a,[[-.301,.001],[-.295,.088],[-.265,J*.82],[-.212,J],[-.128,.233],[-.044,.26],[.042,.26],[.135,.249],[.212,.22],[.27,.168],[.307,.072],[.315,.001]],.94,y?26:E?8:14,V,we),E){for(const H of[-1,1])I(ti,H*.094,.017,.226,.058,.078,.036);I(ti,0,-.141,.213,.136,.044,.03)}else{const H=w.includes("specs"),k=w.includes("squareSpecs"),ie=w.includes("halfMoon"),de=w.includes("shades"),P=w.includes("aviators"),T=H||k||ie||de||P,G=[7224612,3893365,4943936,5399155,8079910],te=G[i%G.length];for(const ce of[-1,1]){I(a,ce*(.252*V),-.04,-.014,.112,.162,.104,.15*ce),y&&I(X,ce*(.266*V),-.044,.025,.058,.095,.036,.14*ce),w.includes("hoops")&&ue(An,ce*(.272*V),-.126,.038,.032,.044,.008),w.includes("studs")&&I(An,ce*(.268*V),-.102,.028,.022,.022,.02,0,6),y&&(I(F,ce*(.148*V),-.072,.188,.102,.068,.042,0,8),w.includes("facePaint")&&(ee(ce<0?14234156:1985174,ce*(.148*V),-.075,.214,.075,.019,.014,.08,-ce*.42,ce*.12),ee(Xt,ce*(.148*V),-.097,.211,.072,.017,.014,.08,-ce*.42,ce*.12))),R=y;const he=ce*.098;I(Xt,he,.016,.219,.138,.158,.072,-ce*.08),I(ti,he-ce*.01,.016,.252,.076,.098,.024),I(te,he-ce*.01,.014,.259,.064,.086,.022),I(ti,he-ce*.01,.019,.269,.044,.065,.016),I(16777215,he-ce*.01-.01,.036,.278,.018,.022,.008,0,7),y&&I(16777215,he-ce*.01+.014,.001,.277,.009,.011,.005,0,6),R=!1;const Re=o.age==="senior"?.008:.015*(i%3),ke=o.build==="broad"||o.age==="senior"?.017:.013;if(oe(xn(c,.72),[[ce*.033,.118+Re*.4,.222],[ce*.1,.144+Re,.208],[ce*.178,.116+Re*.3,.165]],ke),y){if(oe(ti,[[ce*.036,.058,.24],[ce*.098,.097,.224],[ce*.168,.05,.212]],.005),w.includes("freckles"))for(let ve=0;ve<4;ve++)I(11425849,ce*(.118+ve*.016),-.068+.008*Math.sin(5*ve),.212-ve*.011,.008,.008,.007,0,6);w.includes("ageLines")&&(oe(U,[[ce*.165,.005,.205],[ce*.195,-.008,.184]],.003,4),oe(U,[[ce*.115,-.088,.22],[ce*.145,-.125,.198],[ce*.132,-.165,.196]],.004,4))}if(T){const ve=ie?-.016:.018,Se=P?An:k?1972254:ie?7227180:ti;k?(ee(Se,ce*.105,ve+.054,.285,.178,.018,.018),ee(Se,ce*.105,ve-.05,.285,.178,.014,.016),ee(Se,ce*.02,ve+.002,.285,.016,.118,.016),ee(Se,ce*.19,ve+.002,.285,.016,.118,.016)):ie?(oe(Se,[[ce*.024,ve+.014,.286],[ce*.105,ve+.018,.292],[ce*.186,ve+.012,.282]],.008,4),oe(Se,[[ce*.024,ve+.014,.286],[ce*.068,ve-.045,.287],[ce*.145,ve-.045,.284],[ce*.186,ve+.012,.282]],.007,4)):ue(Se,ce*.106,ve,.286,P?.094:.09,P?.078:.072,P?.007:.009),(de||P)&&(I(P?1716283:1451061,ce*.106,ve,.284,P?.184:.178,P?.152:.14,.028),oe(cu,[[ce*.06,ve+.042,.3],[ce*.104,ve+.056,.297],[ce*.136,ve+.044,.299]],.005,4)),oe(Se,[[ce*.194,ve+.015,.284],[ce*.246*V,ve+.012,.15],[ce*.262*V,ve+.01,-.05]],.007,4)}}if(T){const ce=P?An:ie?7227180:ti,he=ie?-.016:.018;oe(ce,[[-.022,he+.018,.286],[0,he+.026,.29],[.022,he+.018,.286]],.007,4),P&&oe(ce,[[-.026,he+.052,.286],[0,he+.058,.288],[.026,he+.052,.286]],.006,4)}y&&w.includes("ageLines")&&oe(U,[[-.088,.195,.214],[0,.204,.222],[.088,.195,.214]],.003,4);const ae=s?["straight","roman","wide","button"][i%4]:o.nose;if(ae==="roman"?(I(a,0,-.016,.246,.068,.172,.106,0,A,.22),I(F,0,-.078,.278,.095,.074,.095)):ae==="wide"?(I(a,0,-.028,.236,.088,.142,.088),I(F,0,-.066,.264,.142,.086,.094)):ae==="button"?(I(a,0,-.026,.228,.064,.118,.072),I(F,0,-.058,.258,.098,.078,.082)):(I(a,0,-.024,.234,.074,.154,.088),I(F,0,-.066,.266,.108,.084,.092)),y)for(const ce of[-1,1])I(X,ce*.028,-.092,.274,.022,.011,.015,0,6);D=!0;const ne=g==="smile"?.026:g==="grin"?.058:g==="laugh"?.092:g==="smirk"?.018:.012,De=g==="smirk"?.024:.008,me=g==="serious"?-.01:.032,Pe=[];for(let ce=0;ce<=14;ce++){const he=ce/7-1;Pe.push([he*.118,-.148+me*he*he+De*he,.22-.042*he*he])}if(g==="serious"||g==="smirk")oe(B,[Pe[0],Pe[7],Pe[14]],.007,4);else{for(const[ce,he,Re]of[[5382186,1,0],[Xt,.44,.003]]){const ke=[],ve=[];Pe.forEach(([je,z,ge],ye)=>{const Ue=ne*(1-((ye-7)/7)**2)*he;ke.push(je,z,ge+Re,je,z-Ue,ge+Re-.022*Ue/ne),ye&&ve.push(2*ye-2,2*ye-1,2*ye,2*ye,2*ye-1,2*ye+1)});const Se=new wt;Se.setAttribute("position",new Ke(ke,3)),Se.setIndex(ve),Se.computeVertexNormals(),K(Se,ce)}oe(B,[Pe[0],Pe[7],Pe[14]],.005,4)}if(D=!1,w.includes("moustache")||w.includes("beard")||w.includes("handlebar")){for(const ce of[-1,1])I(c,.052*ce,-.12,.226,.124,.042,.038,.12*ce),w.includes("handlebar")&&oe(c,[[ce*.085,-.124,.222],[ce*.132,-.118,.206],[ce*.158,-.092,.188]],.015,5);w.includes("beard")&&Ae(c,[[-.32,.001],[-.308,.095],[-.274,J*.87],[-.214,J+.01],[-.194,J+.012]],.96,y?20:12,V)}if(w.includes("goatee")&&!w.includes("beard")&&I(c,0,-.232,.202,.105,.126,.068,0,y?10:6),y&&w.includes("stubble")&&!w.includes("beard")){const ce=xn(c,.78);for(let he=0;he<14;he++){const Re=(he/13-.5)*1.9,ke=-.188-he*7%4*.028,ve=J*.92+(ke+.21)*.42;I(ce,Math.sin(Re)*ve*V,ke,Math.cos(Re)*ve*.95,.011,.013,.008,0,5)}}}if(p==="receding"){I(c,0,.035,-.145,.545*V,.34,.355);for(const H of[-1,1])I(c,H*.225*V,.05,-.025,.105,.195,.28)}else I(c,0,.104,-.084,.558*V,.502,.457),I(c,0,.234,.004,.535*V,.248,.501);if(p==="swept"||p==="waves"){const H=i%2?-1:1,k=p==="waves";for(let ie=0;ie<(E?3:6);ie++){const de=ie/(E?2:5),P=Math.sin(Math.PI*de),T=xn(c,1+.18*P);I(T,H*(de-.5)*.39*V,.21+.085*P,.136-.064*Math.abs(2*de-1),k?.155:.185,.163+(k?.03*Math.cos(ie*3):0),.184,H*(k?.42:-.58),E?5:9)}for(const ie of[-1,1])I(c,ie*.231*V,.103,-.024,.091,.212,.254,ie*.12)}else if(p==="bob"){I(c,0,-.082,-.172,.568*V,.585,.292);for(const H of[-1,1])I(c,H*.236*V,.018,.052,.102,.39,.165,H*.095)}else if(p==="bun")I(c,0,-.045,-.165,.54*V,.48,.28),I(c,.012,.345,-.145,.29,.28,.29);else if(p==="ponytail")I(c,0,-.02,-.255,.22,.38,.21,0,A,.32),I(h,0,.135,-.228,.138,.052,.12,0,8);else if(p==="braids")for(const H of[-1,1])oe(c,[[H*.21*V,.06,-.04],[H*.245*V,-.12,-.02],[H*.235*V,-.29,.03]],.048,y?6:4),I(h,H*.235*V,-.26,.025,.068,.038,.068,0,6);else if(p==="coils"){const H=y?11:E?5:7;for(let k=0;k<H;k++){const ie=2*Math.PI*k/H;I(c,.228*V*Math.sin(ie),.218+.038*Math.cos(3*ie),.206*Math.cos(ie),.184,.194,.186,0,y?10:5)}I(c,0,.304,0,.44*V,.26,.42)}else if(p==="curly"){const H=E?3:7;for(let k=0;k<H;k++){const ie=k/Math.max(1,H-1)-.5;I(k%2?c:xn(c,1.15),ie*.4*V,.24+.03*Math.cos(k*2),.145-.05*Math.abs(ie),.15,.14,.14,ie*.3,y?8:5)}}else if((p==="quiff"||p==="part")&&_==="none"){const H=E?2:5;for(let k=0;k<H;k++){const ie=k/H;I(k%2?c:xn(c,1.16),(-.19+.38*ie)*V,.21+(p==="quiff"?.075:.045)*Math.sin(ie*3),.148-.04*Math.abs(.5-ie),.158,.208,.136,-.72+.28*ie)}}if(s){if(s.hat==="umpire")I(Xt,0,.283,0,.619,.354,.571),I(ti,0,.233,0,.634,.128,.598),I(Xt,0,.192,0,.948,.061,.92);else if(I(l,0,.231,0,.617,.369,.588),I(l,0,.171,.241,.524,.046,.381),I(An,0,.267,.292,.083,.096,.022),s.hat==="helmet"){for(const H of[-1,1])I(l,H*.272,.025,-.012,.152,.442,.339),I(ti,H*.345,.011,.005,.013,.075,.082),oe(3424596,[[H*.31,-.022,.082],[H*.263,-.164,.231],[H*.144,-.248,.291]],.013);for(let H=0;H<3;H++){const k=-.044-H*.082;oe(3753556,[[-.307,k,.055],[-.234,k-.026,.249],[0,k-.047,.356],[.234,k-.026,.249],[.307,k,.055]],.011)}}return yt(b.head)}const Ee=y?(H,k,ie)=>k<0?.86:1.03:null;if(_==="cricketcap")I(n?1201220:l,0,.235,0,.595*V,.332,.556),I(u,0,.18,.232,.515*V,.044,.435),E||(I(An,0,.285,.268,.076,.076,.022,0,7),I(u,0,.402,0,.062,.036,.062,0,6));else if(_==="visor")I(l,0,.205,0,.588*V,.115,.552),I(u,0,.175,.234,.518*V,.044,.425);else if(_==="bucket")j(l,.24*V,.29*V,.18,0,.285,0,y?16:9),j(u,.286*V,.296*V,.048,0,.225,0,y?16:9),j(l,.3*V,.36*V,.075,0,.172,0,y?18:10,0,0,0,Ee);else if(_==="flatcap"){const H=xn(l,.78).lerp(new Ce(7233609),.55);I(H,0,.262,-.028,.61*V,.215,.635,0,A,.09),I(H,0,.185,.242,.485*V,.05,.365,0,A,.14),E||I(xn(H,.75),0,.355,.06,.055,.025,.055,0,6)}else _==="headband"&&ue(u,0,.185,0,.28*V,.262,.028,Math.PI/2,0,y?18:10);S=b.body;const Q=x.torsoX,pe=x.torsoZ*.75,Le=x.belly,N=x.shoulderX,O=y?(H,k,ie)=>.9+.14*ze.smoothstep(k,.02,.56):null;if(I(a,0,.622,0,x.neck,.222,x.neck*.95),Ae(l,[[-.054,.184],[.028,.244+Le*.7],[.22,.246+Le],[.42,.258+Le*.2],[.515,.239],[.566,.16],[.592,.098]],pe,y?22:E?8:12,Q,O),E)if(t)for(const H of[-1,1])W(f,[H*.109*Q,0,0],[H*.14*Q,-.94,0],x.leg),I(d,H*.14*Q,-.94,.054,.196,.156,.336);else for(const H of[-1,1])W(f,[H*.108*Q,0,.012],[H*.124*Q,-.019,.422],x.leg),W(f,[H*.124*Q,-.019,.422],[H*.14*Q,-.435,.465],x.leg*.77),I(d,H*.14*Q,-.425,.506,.184,.144,.316);else{if(m==="blazer"){const k=pe/.75;j(Xt,.106*Q,.118*Q,.044,0,.556,0,y?12:8),j(Xt,.072*Q,.024*Q,.25,0,.425,.158*k+Le*.48,4,0,Math.PI/4,0),I(h,0,.512,.194*k+Le*.48,.044,.04,.026,0,6),ee(h,0,.395,.196*k+Le*.5,.04,.21,.014),y&&ee(An,0,.402,.205*k+Le*.5,.044,.012,.006,0,0,0);for(const ie of[-1,1])ee(xn(l,.86),ie*.078*Q,.448,.184*k+Le*.48,.068,.255,.032,-.06,ie*.24,-ie*.28);for(let ie=0;ie<2;ie++)I(An,.046,.245-ie*.072,.222*k+Le*.9,.024,.024,.014,0,6);ee(xn(l,.78),-.135*Q,.415,.178*k,.074,.016,.018),ee(Xt,-.135*Q,.434,.178*k,.048,.032,.012,0,0,.18)}else if(m==="sweater"){j(Xt,.105*Q,.118*Q,.052,0,.562,0,y?14:8);for(const k of[-1,1])oe(u,[[k*.098*Q,.558,.08],[k*.066*Q,.495,.168*pe/.75],[0,.415,.194*pe/.75+Le*.3]],.02,4),oe(h,[[k*.078*Q,.556,.086],[k*.048*Q,.502,.172*pe/.75],[0,.435,.198*pe/.75+Le*.3]],.01,4);Ae(u,[[.032,.246+Le*.7],[.062,.252+Le*.75]],pe*1.01,y?18:10,Q),Ae(h,[[.068,.253+Le*.75],[.086,.254+Le*.75]],pe*1.01,y?18:10,Q)}else if(m==="supporter")j(u,.108*Q,.118*Q,.04,0,.562,0,y?14:8),Ae(u,[[.255,.252+Le*.9],[.335,.258+Le*.6]],pe*1.01,y?18:10,Q),Ae(h,[[.338,.258+Le*.6],[.368,.26+Le*.5]],pe*1.01,y?18:10,Q),I(h,-.122*Q,.425,.186*pe/.75+Le*.3,.066,.078,.022,0,7),I(Xt,-.122*Q,.425,.196*pe/.75+Le*.3,.034,.04,.012,0,6);else if(m==="linen"){for(const k of[-1,1])ee(u,k*.082*Q,.545,.118*pe/.75,.095,.036,.095,.35,k*.32,-k*.25);ee(xn(l,.88),0,.3,.192*pe/.75+Le*.85,.038,.42,.018);for(let k=0;k<4;k++)I(9333578,0,.455-k*.095,.203*pe/.75+Le*(.4+k*.15),.016,.016,.01,0,6);ee(xn(l,.9),-.13*Q,.395,.182*pe/.75+Le*.4,.088,.098,.018)}else if(m==="floral"){j(u,.11*Q,.12*Q,.036,0,.558,0,y?14:8);const k=y?10:7;for(let ie=0;ie<k;ie++){const de=ie*2.39996%(Math.PI*2),P=.09+ie*.087%.4,T=Math.sin(de)*.245*Q,G=Math.cos(de)*.245*pe;I(ie%2?u:h,T,P,G+Le*.35,.062,.062,.028,0,6,0,de)}}else if(m==="fancy"){for(const k of[-.14,-.07,.07,.14])ee(k>0?h:u,k*Q,.29,.185*pe/.75+Le*.65,.036,.44,.038);j(Xt,.108*Q,.118*Q,.044,0,.562,0,y?14:8),I(h,0,.515,.188*pe/.75,.038,.036,.026,0,6);for(const k of[-1,1])I(h,k*.048,.515,.186*pe/.75,.064,.048,.022,k*.2,6)}else if(m==="staff"){j(u,.108*Q,.118*Q,.04,0,.56,0,y?14:8),ee(u,0,.195,.184,.375,.425,.046),ee(An,-.11,.345,.212,.088,.032,.012);for(const k of[-1,1])oe(u,[[k*.14,.39,.18],[k*.1,.55,.08]],.016,4)}else{j(u,.112*Q,.125*Q,.048,0,.562,0,y?14:8);for(const k of[-1,1])ee(u,k*.082*Q,.538,.116*pe/.75,.088,.034,.072,.38,k*.35,-k*.32);ee(u,0,.44,.188*pe/.75+Le*.3,.04,.17,.018);for(let k=0;k<3;k++)I(Xt,0,.492-k*.046,.198*pe/.75+Le*.3,.018,.018,.01,0,6);I(h,-.125*Q,.418,.18*pe/.75+Le*.3,.056,.068,.018,0,7)}if(!n&&M==="binoculars"){oe(2629924,[[-.095*Q,.545,.05],[-.115*Q,.415,.195*pe/.75],[-.05,.315,.228*pe/.75+Le*.8]],.008,4),oe(2629924,[[.095*Q,.545,.05],[.115*Q,.415,.195*pe/.75],[.05,.315,.228*pe/.75+Le*.8]],.008,4);for(const k of[-1,1])j(2303274,.036,.044,.135,k*.044,.285,.232*pe/.75+Le*.85,8,Math.PI/2-.18),j(An,.046,.046,.016,k*.044,.274,.292*pe/.75+Le*.85,8,Math.PI/2-.18),I(cu,k*.044,.272,.3*pe/.75+Le*.85,.068,.068,.014,0,7);ee(2303274,0,.285,.236*pe/.75+Le*.85,.045,.028,.055)}else if(!n&&m==="supporter"&&i%3===0){ue(h,0,.545,.01,.148*Q,.148*pe/.75,.038,Math.PI/2,0,y?14:9),ee(h,.088*Q,.375,.194*pe/.75+Le*.6,.072,.29,.026,-.06,0,.06);for(let k=0;k<2;k++)ee(u,.088*Q,.31+k*.095,.205*pe/.75+Le*.6,.074,.028,.012,-.06,0,.06)}const H=2827818;for(const k of[-1,1])if(t)W(f,[k*.109*Q,.024,0],[k*.129*Q,-.48,.022],x.leg),W(f,[k*.129*Q,-.46,.022],[k*.14*Q,-.941,0],x.leg*.82),I(d,k*.14*Q,-.94,.054,.196,.156,.336),I(H,k*.14*Q,-1.004,.058,.194,.044,.326);else if(S=b.thighs??(b.thighs=[]),W(f,[k*.108*Q,0,.012],[k*.124*Q,-.019,.422],x.leg),S=b.feet??(b.feet=[]),W(f,[k*.124*Q,-.019,.422],[k*.14*Q,-.435,.465],x.leg*.77),I(d,k*.14*Q,-.425,.506,.184,.144,.316),I(H,k*.14*Q,-.482,.51,.176,.038,.3),y&&d>10526880)for(let ie=0;ie<3;ie++)I(h,k*.14*Q,-.365-ie*.008,.52+ie*.028,.088,.014,.018,0,6)}const Z=m==="blazer"||m==="sweater",$=!t&&!E;$&&(S=b.upper=[],I(l,0,0,0,x.arm,1.24,x.arm,0,9),j(Z?u:l,x.arm*.46,x.arm*.45,.14,0,.33,0,8),S=b.lower=[],I(Z?l:a,0,0,0,x.arm*.72,1.19,x.arm*.72,0,9),I(Z?l:a,0,-.49,0,.13,.42,.13,0,8),Z&&j(u,.064,.066,.105,0,.36,0,8));for(const H of[-1,1])if(S=H<0?b.left:b.right,$||W(l,[0,0,0],[H*.032,-.229,.065],x.arm),E)W(Z?l:a,[H*.034,-.22,.06],[-H*.056,-.352,.31],x.arm*.74);else{if($||(I(Z?l:a,H*.03,-.229,.065,.138,.142,.142),I(Z?m==="sweater"?u:xn(l,.85):u,H*.03,-.21,.057,x.arm*.94,.048,x.arm*.9),W(Z?l:a,[H*.034,-.227,.071],[-H*.056,-.352,.293],x.arm*.68)),I(a,-H*.064,-.35,.316,.136,.12,.14),y){I(a,-H*.122,-.342,.335,.044,.078,.048,-H*.42,7);for(let k=0;k<4;k++)I(a,-H*(.032+k*.021),-.358,.362,.03,.082,.044,.15*H,6)}if(!t&&!n&&H===v){const k=-H*.105,ie=-.32,de=.348;if(M==="pint")j(15374882,.075,.054,.224,k,ie+.015,de,y?12:8),j(Xt,.079,.075,.048,k,ie+.138,de,y?12:8),y&&(I(16776693,k,ie+.162,de,.152,.026,.152,0,8),j(16774877,.068,.062,.028,k,ie+.098,de,10));else if(M==="paper")for(const P of[-1,1]){const T=-H*.256+P*.108,G=P*.26;if(ee(13880507,T,ie,de,.222,.255,.012,0,G),y)for(let te=0;te<7;te++)for(const ae of[-1,1]){const ne=ae*.048;ee(te===0?3683374:9670276,T+ne,ie+.095-te*.031,de+.008-Math.sin(G)*ne,.082,te===0?.022:.009,.004,0,G)}}else M==="phone"?(ee(2171947,k,ie+.05,de+.02,.095,.165,.018,-.52,H*.22),ee(10935295,k,ie+.043,de+.006,.08,.135,.008,-.52,H*.22)):M==="pie"&&(j(13140540,.082,.068,.085,k,ie+.025,de,y?10:7),j(Xt,.072,.06,.06,k,ie-.002,de,y?10:7))}}const le=yt(b.left),Te=yt(b.right);return $&&(le.translate(-.064,.35,-.316),Te.translate(.064,.35,-.316)),{head:yt(b.head),body:yt(b.body),left:le,right:Te,thighs:$?yt(b.thighs).translate(0,.019,-.422):null,feet:$?yt(b.feet):null,upper:$?yt(b.upper):null,lower:$?yt(b.lower):null,shoulderX:N,prop:M,hat:_}}const{smoothstep:Yc,lerp:_o}=ze;function On(i,e,t,n,s){return Yc(i,e,t)*(1-Yc(i,n,s))}function ov(i){const e=i.filter(p=>p.angle===0).sort((p,_)=>Math.abs(p.x)-Math.abs(_.x)),t=e.filter(p=>p.prop==="paper"&&p.personality!=="sleepy"),n=e.filter(p=>p.personality==="sleepy"),s=e.filter(p=>p.personality==="keen"&&p.prop==="none"),r=e.filter(p=>p.partner&&p.talkDir===1&&p.prop==="none"&&p.partner.prop!=="paper"),o=i.filter(p=>p.prop==="pint");let a=0,c=null,l=null,u=null,h=null;function f(p,_){const g=Math.floor(_/16),m=t[g%t.length],x=n[Math.floor(_/23)%n.length];if(a!==p.serial){if(a=p.serial,l=null,c=null,u=null,h=null,p.kind==="six"){l=x;let M=1/0;for(const v of o){const w=(v.x-p.ballX)**2+(v.z-p.ballZ)**2;w<M&&(M=w,c=v)}}p.kind==="run"&&a%3!==0&&p.runs===1&&(u=s[a%s.length]),p.kind==="dot"&&a%2===0&&(h=r[a%r.length])}p.reader=m,p.snoozer=x}function d(p,_,g,m){if(p.gag="",p.amount=0,p.closed=p.activity==="sleep"?p.env:0,g.rain)return;const x=g.age;if(_===l&&x<3.2){const M=1-Yc(x,1.48,1.68),v=On(x,1.48,1.71,1.89,2.25);p.gag="late",p.amount=On(x,1.48,1.7,2.6,3.2),p.stand=p.cheer=p.clap=p.dismay=0,p.headRx=.48*M-.32*v,p.headRz=.25*M,p.headRy=.65*Math.sin((x-1.65)*6)*p.amount,p.bodyRx=.15*M-.18*v,p.closed=M}else if(_===c&&x<2.15)p.gag="save",p.amount=On(x,0,.23,1.24,2.15),p.stand=p.cheer=p.dismay=0,p.bodyRx+=.28*p.amount,p.bodyRz+=.16*p.amount,p.headRx=_o(p.headRx,x<.88?-.27:.53,p.amount);else if(_===u&&x<2.62)p.gag="encore",p.amount=On(x,.12,.46,1.31,1.7),p.cheer=p.stand=p.amount,p.headRy+=.84*Math.sin((x-1.25)*5)*On(x,1.15,1.44,2.25,2.62);else if(h&&(_===h||_===h.partner)&&x<3.1){p.gag="appeal";const M=_===h;p.amount=M?On(x,.1,.39,1.21,1.62):On(x,1.14,1.5,2.55,3);const v=On(x,.36,.87,2.4,3.1);p.headRy=_o(p.headRy,_.talkDir*.69,v)+(M?0:.34*Math.sin(12*x)*p.amount),p.bodyRy+=_.talkDir*.31*v,p.headRx+=(M?-.16:.11)*p.amount}else if(_===g.snoozer&&_!==l){const M=On(m%23,0,1.3,20,23);p.closed=M,p.headRx=_o(p.headRx,.47+.04*Math.sin(m*3),M),p.headRz=.25*M,p.bodyRx=_o(p.bodyRx,.15,M)}else _===g.reader&&x>1.85&&(p.gag="gust",p.amount=On(m%16,1.2,1.66,3.02,3.84),p.headRx+=.22*p.amount,p.headRz+=.16*Math.sin(m*11)*p.amount,p.bodyRx-=.17*p.amount)}return{prepare:f,perform:d}}const{smoothstep:Hi,lerp:av}=ze;function cv(i,e,t){const n=new L,s=new L,r=new L,o=new L(0,1,0),a=new L,c=new L,l=new L,u=new L,h=new L;function f(_){i.updateMatrix(),_.setMatrixAt(_.count++,t.multiplyMatrices(e.matrix,i.matrix))}function d(_,g,m){i.position.lerpVectors(g,m,.5),h.subVectors(m,g),i.scale.set(1,h.length(),1),i.quaternion.setFromUnitVectors(o,h.normalize()),f(_)}function p(_,g,m,x){r.lerp(l.set(_,g,m),x)}return function(g,m,x,M,v,w){const y=m.prop==="none"||m.prop==="binoculars",E=v===g._handed&&!y,A=E&&m.prop==="pint",b=x.env*x.blend,S=x.u*m.cycleLen,R=x.cheer,D=m.phase;n.set(v*g._shoulderX,.483,0),r.set(v*.204,E?.229:.16,.324);let F=0;switch(x.activity){case"talk":E||p(v*.21,.36+.062*Math.sin(M*5+D),.42,b*x.speaking);break;case"eat":case"sip":if(E){const I=Hi(S,.6,1.45)*(1-Hi(S,2.35,3.24))*x.blend;F=(A?-.76:-.28)*I,u.set(.016*v,-.164,.239).applyQuaternion(w),u.y+=.866,h.set(-.041*v,A?.192:.093,A?-.039:-.036),h.applyAxisAngle(a.set(1,0,0),F),r.lerp(u.sub(h),I)}break;case"phone":E&&p(v*.11,.48+.012*Math.sin(M*4+D),.416,b);break;case"applaud":{const I=Math.abs(Math.sin((S-.75)*(7.8+.6*Math.sin(D)))),ee=Hi(S,.18,.69)*(1-Hi(S,2.28,2.86))*x.blend;p(v*(.061+.148*I),.414+.017*I,.36,ee);break}case"adjustHat":case"adjustShades":if(v===-g._handed){const I=Hi(S,.35,1.12)*(1-Hi(S,1.52,2.15))*x.blend;p(.246*v,x.activity==="adjustHat"?1.008:.884,.194,I)}break;case"stretch":E||p(.406*v,.963,.122,b);break;case"leanForward":E||p(.153*v,.173,.433,b);break}const X=!E&&(v===1||m.energy>.72),B=.036*Math.sin(M*9+D);if(y&&m.energy<.85){const I=Math.abs(Math.sin(M*8.6+D));p(v*(.061+.14*I),.42+.023*I,.36,Hi(R,0,.29))}else p(v*(X?.403:.236),(X?.972:A?.573:.409)+B,X?.114:.369,R);if(x.clap){const I=Math.abs(Math.sin(M*9+D));y?p(v*(.061+.14*I),.43,.36,x.clap):E||p(-v*.048,.33+.075*I,.35,x.clap)}if(E||(p(v*.225,.96,.235,x.dismay),!m.open&&v===-g._handed&&p(v*.19,1.018,.272,x.shield),m.shelter===v&&p(v*.332,.553,.16,m.open)),F*=1-Math.max(R,x.clap,x.dismay,x.shield),m.prop==="paper"){const I=x.activity==="read"?b*(1-Math.max(R,x.dismay,x.shield)):0;p(v*.194,.142+.26*I,.365+.044*I,1),E&&(F=-1.45+.92*I)}let U=0;if(x.gag==="gust"){const I=x.amount,ee=Math.sin(M*17)*.08;p(v*.194,.755+ee+v*.064*Math.sin(M*11),.355,I),E&&(F=av(F,-.13+ee*3,I),U=.33*Math.sin(M*11)*I)}else x.gag==="save"?E?(p(v*.132,.307,.34,x.amount),F*=1-x.amount):p(-v*.065,.545,.339,x.amount):x.gag==="appeal"&&!E?m.talkDir===1?p(v*.39,.94,.14,x.amount):p(v*.29+.095*Math.sin(M*16),.63,.386,x.amount):x.gag==="late"&&!E&&m.prop!=="paper"&&p(v*.28,.88,.22,x.amount);a.subVectors(r,n);const K=Math.min(.617,a.length());a.normalize(),r.copy(n).addScaledVector(a,K),c.set(v*.55,-1,-.34),c.addScaledVector(a,-a.dot(c)).normalize(),s.lerpVectors(n,r,.5).addScaledVector(c,Math.sqrt(.31**2-K**2/4)),d(g.upper,n,s),d(g.lower,s,r),i.position.copy(r),i.scale.setScalar(1),i.rotation.set(F,0,U),f(v<0?g.left:g.right)}}const lv=i=>i<0?0:i>1?1:i,ln=(i,e,t)=>{const n=lv((t-i)/(e-i));return n*n*(3-2*n)};function hu(i,e=.22,t=.76){return ln(0,e,i)*(1-ln(t,1,i))}function ii(i,e){let t=Math.imul(i|0,668265261)^Math.imul(e|0,374761393);return t=Math.imul(t^t>>>15,2246822507),t=(t^t>>>13)>>>0,(t&1048575)/1048576}function hv(i){for(let e=0;e<i.length;e++){const t=i[e];t.talkDir=0,t.cos=Math.cos(t.angle),t.sin=Math.sin(t.angle),t.home=ii(e,91)<.64,t.shelter=ii(e,7)<.24&&(t.angle!==0||Math.abs(t.x)>2.8)?t.id%7===3?1:-1:0,t.open=0,t.cycleLen=6.8+ii(e+11,7)*5.8,t.timeOffset=ii(e+29,13)*19.3,t.delay=.045+.42*ii(e,53),t.energy=(t.personality==="keen"?1:t.personality==="stoic"?.48:.79)*(.54+.58*ii(e,31))}for(let e=0;e<i.length;e++){const t=i[e];if(t.talkDir)continue;const n=Math.cos(t.angle),s=Math.sin(t.angle);let r=1.45,o=null,a=0;for(let l=e+1;l<i.length;l++){const u=i[l];if(u.talkDir||Math.abs(u.y-t.y)>.13)continue;const h=u.x-t.x,f=u.z-t.z,d=h*n-f*s;Math.abs(h*s+f*n)>.26||Math.abs(d)<.45||Math.abs(d)>=r||(r=Math.abs(d),o=u,a=Math.sign(d))}if(!o)continue;t.talkDir=a,o.talkDir=-a,a===1?t.partner=o:o.partner=t;const c=[t,o].some(l=>l.personality==="chatter");t.period=o.period=(c?18:32)+ii(e,47)*13,t.offset=o.offset=ii(e,18)*t.period}}function uv(i,e){const t=e-i.delay;return t<0||t>2.4?0:Math.min(1,i.energy)*ln(0,.27,t)*(1-ln(.51+i.energy*.56,1.85,t))}const uu=["watch","leanForward","distracted","stretch","watch","watch"];function fv(i,e,t){const n=ii(i.id*37+Math.round(i.x*13),t),s=i.prop,r=e.hat!=="none",o=e.acc.some(c=>c==="specs"||c==="squareSpecs"||c==="halfMoon"||c==="shades"||c==="aviators"),a=i.personality;if(n<.24)return"watch";if(n<.49){if(s==="pint")return"sip";if(s==="pie")return"eat";if(s==="phone")return"phone";if(s==="paper")return"read"}if(n<.59){if(a==="sleepy")return"sleep";if(a==="keen")return"leanForward";if(a==="gourmand"&&s==="pint")return"sip";if(a==="gourmand"&&s==="pie")return"eat";if(a==="stoic"&&s==="paper")return"read";if(a==="relaxed")return"stretch"}return n<.67&&r?"adjustHat":n<.74&&o?"adjustShades":n<.81&&(e.age==="senior"||a==="relaxed")?"sleep":n<.83&&s==="none"?"applaud":n<.94?"leanForward":uu[t%uu.length]}function dv(){return{bodyY:0,bodyRx:0,bodyRy:0,bodyRz:0,headRx:0,headRy:0,headRz:0,activity:"watch",env:0}}function pv(i,e,t,n,s,r=1,o=!0){const a=e.phase,c=n+e.timeOffset,l=Math.floor(c/e.cycleLen),u=c%e.cycleLen/e.cycleLen,h=e.talkDir?(n+e.offset)%e.period:1/0,f=fv(e,t,l),d=h<4.8?"talk":f,p=d==="talk"?hu(h/4.8,.14,.84):hu(u,.2,.78),_=d==="talk"?ln(1.8,2.55,h):0,g=e.talkDir===1?1-_:_;i.speaking=g,i.u=u,i.blend=d==="talk"?1:e.talkDir?ln(4.8,5.3,h)*ln(0,.5,e.period-h):1;const m=Math.sin(n*1.45+a),x=.028*Math.sin(n*1.15+a),M=.16*Math.sin(n*.58+a*.7);i.activity=d,i.env=p,i.bodyY=.008*m,i.bodyRx=.022*m,i.bodyRy=x*.8,i.bodyRz=x;const v=d==="sleep"?1-.85*p*i.blend:1,w=s*v;if(i.cheer=w,i.bodyY+=.045*w,i.bodyRx+=.04*w,!o)return d==="leanForward"?i.bodyRx+=.11*p*(1-w):d==="talk"?i.bodyRy+=.14*e.talkDir*p*(1-w):d==="sleep"?i.bodyRx+=.08*p*(1-w):d==="stretch"&&(i.bodyRx-=.06*p*(1-w)),i;let y=.032*Math.sin(n*1.9+a),E=M,A=x*1.3;const b=p*(1-w)*i.blend;switch(d){case"talk":{const S=e.talkDir||1,R=Math.sin(h*5.1+a)*(.098-.07*g);i.bodyRy+=.15*S*b,i.bodyRz-=.05*S*b,E=.52*S*b+M*(1-b),y+=R*b;break}case"sip":case"eat":{const S=d==="sip",R=u*e.cycleLen,D=ln(.6,1.45,R)*(1-ln(2.35,3.24,R));y+=(S?-.13:.07)*D*i.blend*(1-w),S||(y+=.036*Math.sin(10*R)*b);break}case"phone":case"read":y+=.32*b,E=.1*Math.sin(n*1.9)*b;break;case"adjustHat":case"adjustShades":y+=.06*b;break;case"sleep":{const S=ln(.08,.45,u)*(1-ln(.79,.85,u))*(1-w)*i.blend,R=ln(.79,.84,u)*(1-ln(.88,.98,u))*(1-w)*i.blend,D=Math.sin(n*.9+a)*.04*S;i.bodyRx+=.09*S,y+=.36*S+D-.16*R,A+=.24*Math.sign(Math.cos(a))*S,E=R*Math.sin(n*9+a)*.22+M*(1-S-R);break}case"applaud":i.bodyRx+=.055*b;break;case"stretch":i.bodyRx-=.09*b,y-=.12*b;break;case"leanForward":i.bodyRx+=.14*b,y-=.1*b;break;case"distracted":E=Math.sign(Math.sin(a*1.7))*.62*b+M*(1-b);break}return i.headRx=y*(1-w)-.12*w,i.headRy=E*(1-w),i.headRz=A,i}const{smoothstep:gr,clamp:fu,lerp:du}=ze;function mv(){let i,e,t=0;const n={kind:"waiting",serial:0,quiet:0,onset:-1/0,rain:!1,weatherAt:-1/0};return(s,r,o)=>{var h;const a=!!(o!=null&&o.rain);a!==n.rain&&(n.rain=a,n.weatherAt=s,a&&(n.onset=-1/0));const c=o==null?void 0:o.result,l=(c==null?void 0:c.deliveryId)??(c==null?void 0:c.id),u=!o&&r>0&&!t;return t=r,!a&&(u||l!=null&&l!==i)&&(i=l,e!==(c==null?void 0:c.innings)&&(n.quiet=0),e=c==null?void 0:c.innings,n.kind=(c==null?void 0:c.kind)??"four",n.runs=(c==null?void 0:c.runs)??(n.kind==="run"?1:0),n.dismissal=c==null?void 0:c.dismissal,n.home=(((h=c==null?void 0:c.before)==null?void 0:h.team)??"England")==="England",n.serial++,n.onset=s,n.quiet=n.kind==="dot"?n.quiet+1:0),n.age=s-n.onset,n.track=o!=null&&o.visible&&!a?gr(o.u,1.9,2.6)*(1-gr(o.u,5.85,6.5)):0,n.ballX=(o==null?void 0:o.ballX)??0,n.ballZ=(o==null?void 0:o.ballZ)??32,n.ballY=(o==null?void 0:o.ballY)??0,n}}function gv(i,e,t,n,s){const{kind:r,age:o,quiet:a,rain:c}=t,l=uv(e,o),u=e.home===t.home,h=r==="wicket",f=r==="four"||r==="six",d=h?!u:u;if(i.stand=0,i.cheer=0,i.clap=0,i.dismay=0,i.shield=0,i.brolly=0,c){const p=gr(n-t.weatherAt-e.delay*2,0,.72),_=.5+.5*Math.sin(n*1.6+e.phase);i.bodyRx+=p*(.06+.13*_),s&&(i.headRx+=p*(.38*_-.2)),i.shield=p*(e.open?.2:.45+.5*_);return}if(t.track&&s&&i.activity!=="sleep"){const p=t.ballX-e.x,_=t.ballZ-e.z,g=Math.atan2(p*e.cos-_*e.sin,p*e.sin+_*e.cos),m=Math.atan2(e.y+.86-t.ballY,Math.hypot(p,_)),x=t.track*(i.activity==="watch"||e.personality==="keen"?.92:.48);i.headRy=du(i.headRy,fu(g,-.85,.85),x),i.headRx=du(i.headRx,fu(m,-.58,.32),x)}if(r==="dot"&&(i.bodyRx+=.22*l,s&&(i.headRx-=.13*l),a>=3&&e.energy<.65)){const p=gr(o,.7,1.65)*Math.min(1,a/6);i.bodyRx+=p*.12,s&&(i.headRx+=p*.28,i.headRy+=p*.32*Math.sin(e.phase+n*.9))}!l||!(h||f)||(d?(r==="four"?i.cheer=.39*l:(i.cheer=Math.min(1,l*1.42),s&&e.energy>.61&&(i.stand=gr(l,.08,.56)),i.bodyRy+=.12*l*Math.sin(n*7+e.phase)),i.bodyY+=.035*l,s&&(i.headRx-=.16*l)):(i.dismay=Math.min(1,l*(h?1.65:.48)),i.bodyRx+=.19*i.dismay,s&&(i.headRx+=.32*i.dismay,i.headRy+=.28*Math.sin(10*n+e.phase)*i.dismay)))}function _v(){const i=[],e=[],t=new Ce(16772555),n=new Ce(16777215);for(let o=0;o<10;o++){let c=function(l,u){const h=(o+l/4)*Math.PI/5,f=u/4,d=.24*(1-f*f)-.046*f*f*Math.sin(l*Math.PI/4);i.push(.53*f*Math.cos(h),d,.53*f*Math.sin(h)),e.push(a.r,a.g,a.b)};const a=o%2?t:n;for(let l=0;l<4;l++)for(let u=0;u<4;u++)c(l,u),c(l,u+1),c(l+1,u+1),c(l,u),c(l+1,u+1),c(l+1,u)}const s=new wt;s.setAttribute("position",new Ke(i,3)),s.setAttribute("color",new Ke(e,3)),s.computeVertexNormals();const r=new At(.012,.012,1.25,6).translate(0,-.32,0).toNonIndexed();return r.deleteAttribute("uv"),r.setAttribute("color",new Ke(new Float32Array(r.attributes.position.count*3).fill(.26),3)),yt([s,r])}function xv(i,e){const t=e.filter(a=>a.shelter),n=new rt,s=new Ce,r=[2387059,13060931,14064434,3696033,6633827];let o;return(a,c)=>{if(!(!o&&!c.rain)){o||(o=new dn(_v(),new et({side:Zt,vertexColors:!0}),t.length),o.frustumCulled=!1,i.add(o)),o.count=0;for(const l of t){const u=a-c.weatherAt-l.delay*3,h=ze.smoothstep(u,0,.54),f=c.rain?h:1-h;if(l.open=f,f<=0)continue;const d=l.shelter*.335*l.scale;n.position.set(l.x+l.cos*d+l.sin*.16,l.y+(1.13+.27*f)*l.scale,l.z-l.sin*d+l.cos*.16),n.rotation.set(0,l.angle,.05*Math.sin(a*2+l.phase)),n.scale.set(f*l.scale,Math.sqrt(f)*l.scale,f*l.scale),n.updateMatrix(),o.setMatrixAt(o.count,n.matrix),o.setColorAt(o.count++,s.set(r[l.id%r.length]))}o.visible=o.count>0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}}}const es=new et({vertexColors:!0,roughness:.72}),Rf={value:0};es.onBeforeCompile=i=>{i.uniforms.seconds=Rf,i.vertexShader=`attribute float eyelid; uniform float seconds;
`+i.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  if(eyelid>0.5){
   #ifdef USE_INSTANCING
    vec3 origin=instanceMatrix[3].xyz;
   #else
    vec3 origin=modelMatrix[3].xyz;
   #endif
   float phase=mod(seconds+dot(origin,vec3(1.59,0.,2.37)),4.32);
   transformed.y=mix(.014, transformed.y, smoothstep(0.,.098,abs(phase-.12)));
  }
 `)};const Cf={value:0};function vv(i){Cf.value=Number(i)}const Sl=es.clone();Sl.customProgramCacheKey=()=>"crowdFaces";Sl.onBeforeCompile=i=>{es.onBeforeCompile(i),i.uniforms.follow=Cf,i.vertexShader=`attribute vec2 gaze; uniform float follow; attribute vec2 expression;
`+i.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  if (eyelid < -.5) {
   float edge=position.x/.118;
   transformed.y=mix(position.y,-.157-.028*edge*edge+.23*(position.y+.15),expression.x);
  }
  if (eyelid > .5) transformed.y=mix(transformed.y,.014,expression.y);
  vec2 look=gaze*follow;
  float c=cos(look.x),s=sin(look.x);
  transformed.xz=mat2(c,-s,s,c)*transformed.xz;
  c=cos(look.y);s=sin(look.y);
  transformed.yz=mat2(c,s,-s,c)*transformed.yz;
 `)};function yv(i,e,t,n){return new He(ko(i,0,!1,!1,{skin:e,cap:t,hat:n}),es)}function Pf(i,e){const t=yt([i.body,i.head.translate(0,.87,0),i.left.translate(-e,.483,0),i.right.translate(e,.483,0)]);for(const n of["head","body","left","right"])i[n].dispose();return t}const Wa=new Map;function Mv(i,e,t){const n=e?[6,19,12][i%3]:t??(i*11+3)%ai.length,s=e?"staff"+n:n;if(Wa.has(s))return Wa.get(s).clone();const r=new $e,o=ko(n,0,!0,e),a=o.shoulderX??.254;for(const l of["head","body","left","right"]){const u=o[l],h=new He(u,es);h.name=l,h.castShadow=!0,l==="head"&&(h.position.y=.866),(l==="left"||l==="right")&&(h.position.set(l==="left"?-a:a,.483,0),h.rotation.x=e?-.68:-.08),r.add(h)}const c=new $e;return c.add(r,new He(Pf(ko(n,2,!0,e),a),es)),Wa.set(s,c),c.clone()}function bv(i,e,t){const n=new Yo,s=new Xe,r=new Nn(new L,1.56),o=new rt,a=new rt,c=new Xe,l=new Map,u=sv(e);hv(u);const h=ov(u),f=dv(),d=cv(a,o,c),p=new Ot,_=mv(),g=xv(i,u);function m(v,w){const y=v%7===3?-1:1,E=ko(v,w,!1,!1,null,{handed:y}),A=E.shoulderX??.254,b=E.prop,S={};w===2?S.body=Pf(E,A):(S.feet=E.feet,S.thighs=E.thighs,S.upper=E.upper,S.lower=E.lower,S.head=E.head,S.body=E.body,S.left=E.left,S.right=E.right);const R={_shoulderX:A,_prop:b,_handed:y},D=u.filter(F=>F.id===v).length;for(const[F,X]of Object.entries(S)){F==="head"&&X.setAttribute("gaze",new Rr(new Float32Array(D*2),2)),F==="head"&&X.setAttribute("expression",new Rr(new Float32Array(D*2),2));const B=new dn(X,F==="head"?Sl:es,F==="upper"||F==="lower"?2*D:D);B.instanceMatrix.setUsage(Gd),B.castShadow=w===0,B.receiveShadow=w!==2,B.frustumCulled=!1,B.count=0,i.add(B),R[F]=B}return R}function x(v,w,y,E,A,b,S,R=1){a.position.set(w,y,E),a.rotation.set(A,b,S),a.scale.set(R,R,R),a.updateMatrix(),v.setMatrixAt(v.count++,c.multiplyMatrices(o.matrix,a.matrix))}for(const v of new Set(u.map(w=>w.id)))l.set(v*3+2,m(v,2));let M=0;return(v,w,y,E=0)=>{var X;const A=Math.min(.1,Math.max(0,v-M));M=v;let b=1;const S=(X=t.view)!=null&&X.enabled?t.view.fullHeight/t.view.height:1,R=Math.min(22,[10.5,6,4][E]*S),D=Math.min(68,[29,15,10][E]*S);Rf.value=v;const F=_(v,w,y);g(v,F),h.prepare(F,v),t.updateMatrixWorld(),n.setFromProjectionMatrix(s.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const B of l.values())for(const[U,K]of Object.entries(B))U[0]!=="_"&&(K.count=0);for(let B=0;B<u.length;B++){const U=u[B],{x:K,y:I,z:ee,angle:j,id:oe,phase:W,scale:ue}=U;if(r.center.set(K,I+.46,ee),!n.intersectsSphere(r))continue;const Ae=t.position.distanceToSquared(r.center);let be=Ae<R*R?0:Ae<D*D?1:2;const J=oe*3+be;for(!l.has(J)&&b>0&&(l.set(J,m(oe,be)),b--);!l.has(oe*3+be);)be++;const V=l.get(oe*3+be);if(pv(f,U,ai[oe],v,0,V._handed,be<2),gv(f,U,F,v,be<2),be<2&&h.perform(f,U,F,v),o.position.set(K,I,ee),o.scale.setScalar(ue),o.rotation.set(0,j,0),be<2){o.updateMatrix();const Z=f.stand*1.32;x(V.feet,0,0,0,0,0,0),x(V.thighs,0,-.019,.422,Z,0,0);const $=.41*(1-Math.cos(Z))*ue;o.position.x+=U.sin*$,o.position.z+=U.cos*$,o.position.y+=.41*Math.sin(Z)*ue}if(o.position.y+=f.bodyY,o.rotation.set(f.bodyRx,j+f.bodyRy,f.bodyRz),o.scale.set(ue,ue,ue),o.updateMatrix(),V.body.setMatrixAt(V.body.count++,o.matrix),be===2)continue;const we=f.activity==="watch"||f.activity==="leanForward",Ee=we&&y.visible&&y.u>2,Q=y.ballX-K,pe=y.ballZ-ee,Le=1-Math.exp(-A*(4+oe%6)),N=Ee?Math.atan2(Q*U.cos-pe*U.sin,Q*U.sin+pe*U.cos):.095*Math.tanh(3*Math.sin(v*(.32+.017*(oe%7))+W)),O=Ee?-Math.atan2(y.ballY-1-I,Math.hypot(Q,pe)):.044*Math.sin(W+v*(1.18+.054*(oe%5)));U.yaw=ze.lerp(U.yaw||0,we?ze.clamp(N,-.55,.55):0,Le),U.nod=ze.lerp(U.nod||0,we?ze.clamp(O,-.32,.2):0,Le),V.head.geometry.attributes.gaze.setXY(V.head.count,U.yaw,U.nod),V.head.geometry.attributes.expression.setXY(V.head.count,f.dismay,f.closed),x(V.head,0,.866,0,f.headRx,f.headRy,f.headRz,1+.04*Math.sin(oe*7)),p.copy(a.quaternion),d(V,U,f,v,-1,p),d(V,U,f,v,1,p)}for(const B of l.values())for(const[U,K]of Object.entries(B))U[0]!=="_"&&(K.visible=!!K.count,K.visible&&(K.instanceMatrix.needsUpdate=!0),K.visible&&U==="head"&&(K.geometry.attributes.expression.needsUpdate=!0,K.geometry.attributes.gaze.needsUpdate=!0))}}const To=.66,pu=i=>ze.smootherstep(i,To,.94);function Sv(i,e){const t=new nn(.5,12,8),n=new Mt;function s(_,g,m,x,M,v,w,y,E=t){const A=new He(E,new et({color:g}));return A.position.set(m,x,M),A.scale.set(v,w,y),A.castShadow=!0,_.add(A),A}const r=[],o=16772555;function a(_,g,m,x,M,v){const w=Mv(x,M,v);return i.add(w),w.position.set(_,g+1.03,m),M||(w.rotation.y=Math.PI),r.push({g:w,staff:M,head:w.getObjectByName("head"),hand:w.getObjectByName("right")}),w}const c={},l={};for(const[_,g]of["bar","food","bookies","toilet"].entries()){const m=-12+8*_;_!==3&&(l[g]=[-1,1].map((x,M)=>a(m+x,g==="bar"?2.33:2.18,-8.75,(_+M)%3,!0))),c[g]=Array.from({length:12},(x,M)=>a(m+M*.72,2.025,-6.94+M*.64,4*_+M,!1,g==="toilet"?Yi[M].profile:void 0))}const u=new Map(e.map(_=>[_,Qx(_,s)])),h=new Map(e.map(_=>[_,ev(_,s)])),f={};for(const[_,g]of Object.entries(l))for(const[m,x]of g.entries()){const M=new $e;i.add(M);const v={};for(const[w,y]of Object.entries(h.get(e[0]).meals))v[w]=y.clone(),v[w].scale.setScalar(.52),v[w].position.y=.106,M.add(v[w]);for(const w of["water","beer","ticket"]){const y=v[w]=new $e;M.add(y),w==="ticket"?(s(y,16773068,0,0,0,.31,.21,.02,n),s(y,12923682,0,.06,.013,.28,.035,.01,n)):(s(y,w==="water"?9293050:15306516,0,.143,0,1,1,1,new At(.079,.064,.286,16)),s(y,o,0,.286,0,1,1,1,new At(.08,.079,.028,16)),s(y,16768650,-.064,.14,.029,.009,.184,.01,n))}if(v.beer.userData.pint="counter",_==="bar")for(const w of[2,4]){const y=v["pint-"+w]=new $e;M.add(y),s(y,1197369,0,-.02,0,.49,.04,w===4?.415:.25,n);for(let E=0;E<w;E++){const A=v.beer.clone();A.position.set(E%2?.114:-.114,0,w===2?0:E<2?-.093:.093),y.add(A)}}f[_+m]={server:x,item:M,options:v}}function d(_,g,m,x,M,v){const w=f[_+M];if(!w)return;const{server:y,item:E,options:A}=w,b=m==null?void 0:m.activity,S=b!=null&&b.total?ze.clamp(1-(b.left-v)/b.total,0,1):0,R=((m==null?void 0:m.id)==="mike"||(m==null?void 0:m.id)==="jb")&&(_==="bar"||_==="food"),D=(m==null?void 0:m.x)??(M?1:-1),F=Math.min(.15,Math.max(0,x-(w.last??x)));w.last=x;const X=(j,oe)=>ze.damp(j,oe,7,F),B=w.reach=X(w.reach??0,ze.smootherstep(S,.17,.75)),U=y.getObjectByName("head"),K=y.getObjectByName("left");y.position.x=X(y.position.x,g+D-(R?.09:.18)),y.rotation.y=X(y.rotation.y,R?-.23:m?.12:Math.sin(x)*.22),U.rotation.x=X(U.rotation.x,m?.25*(1-B):0),U.rotation.y=X(U.rotation.y,R?-.12:m?.08:Math.sin(x)*.35);const I=y.getObjectByName("right");if(I.scale.setScalar(1),K.scale.setScalar(1),I.rotation.set(X(I.rotation.x,R?-.38-.49*B:-.34-.83*B),0,0),K.rotation.y=K.rotation.z=0,K.rotation.x=X(K.rotation.x,-.22-.38*Math.sin(S*Math.PI)),y.position.z=w.z=X(w.z??-8.75,-8.75+(R?.56:.35)*B),E.visible=!!(b!=null&&b.total),!E.visible)return;const ee=_==="bar"&&b.purchase==="jb-round"?m.order||"beer":_==="bookies"?"ticket":_==="food"?b.purchase||"burger":A[b.purchase]?b.purchase:"beer";for(const j in A)A[j].visible=j===ee;if(_==="bar"||_==="food"){const j=ze.smootherstep(S,0,.22),oe=ze.smootherstep(S,.22,R?To:.75),W=R?pu(S):ze.smootherstep(S,.75,1),ue=Math.sign(D),Ae=R?ue*.41:D,be=R?3.43:4.19,J=R?_==="bar"?3.34:3.24:3.4,V=ze.lerp(R?3.39:3.52,be,j);if(E.position.set(g+ze.lerp(Ae,D,W),ze.lerp(V,J,W),-8.51+1.31*oe),R){const we=j*(1-ze.smootherstep(S,To,.87));y.position.z+=.19*we;const Ee=y.worldToLocal(E.position.clone());for(const Q of[-1,1]){const pe=Q===1?I:K,Le=new L(-Q*.064,-.35,.316),N=Ee.clone().sub(pe.position);N.x+=Q*(_==="bar"?.17:.085),N.y-=.07,pe.scale.setScalar(ze.lerp(1,Math.min(1.36,N.length()/Le.length()),we)),pe.quaternion.slerp(new Ot().setFromUnitVectors(Le.normalize(),N.normalize()),we)}}}else{const j=ze.smootherstep(S,.13,.92),oe=ze.smootherstep(S,.06,.38)*(1-ze.smootherstep(S,.39,.8));E.position.set(ze.lerp(y.position.x+.15,g+D,j),3.32+.07*oe,-8.13+.55*j)}E.scale.setScalar(.64+.36*ze.smoothstep(S,0,.14))}function p(_,g,m,x=0,M=0){r.forEach(({g:v,staff:w,head:y,hand:E},A)=>{w||(v.rotation.y=Math.PI+Math.sin(A+g*2)*.1,y.rotation.y=Math.sin(g*1.1+A)*.3,y.rotation.x=.065*Math.cos(g*3+A),E.rotation.x=-.08)});for(const[v,w]of Object.entries(c)){const y={bar:-12,food:-4,bookies:4,toilet:12}[v],{serving:E,waiting:A}=(m==null?void 0:m[v])||Yx(_,v),b=[...E,...A].filter(R=>R.id.startsWith("fan-"));for(const R of[0,1]){const D=E.filter(F=>+(F.x>0)===R);d(v,y,D.find(F=>F.id==="mike"||F.id==="jb")||D.find(F=>F.activity.total)||D[0],g,R,x)}const S=new Set(b.map(R=>R.id));for(const R of w)S.has(R.name)||(R.visible=!1,R.name="");for(const R of b){const D=R.slot!=null?w[R.slot]:w.find(F=>F.name===R.id)||w.find(F=>!F.name);D&&(D.name=R.id,D.visible=!0,D.position.x=y+R.x,D.position.z=-6.86+(R.dz||0),R.activity&&(D.getObjectByName("right").rotation.x=-.19-.86*ze.smootherstep(1-(R.activity.left-x)/R.activity.total,.15,.9)))}}if(_)for(const[v,w]of[_.mike,_.jb].entries()){const y=w.activity,E=(w.place==="bar"||w.place==="food")&&((y==null?void 0:y.kind)==="ordering"||(y==null?void 0:y.kind)==="service");if(E){const A=y.total?ze.smootherstep(1-(y.left-x)/y.total,.48,.9):0;e[v].rig.head.rotation.set(-.14+.23*A,.31-.18*A,.012*Math.sin(g*2))}if((y==null?void 0:y.kind)==="service"&&y.facility!=="toilet"){const A=1-(y.left-x)/y.total,b=ze.smootherstep(A,.24,E?To:.78),S=E?ze.lerp(1.18,w.place==="bar"?.97:.81,pu(A)):1.02;if(w.place==="bar"&&y.purchase!=="water"){const R=ze.smootherstep(A,.32,.68);e[v].rig.arm1.rotation.set(-S*R,0,.16),e[v].rig.fore1.rotation.set(-.23-.47*R,-.13,-.096)}e[v].rig["arm-1"].rotation.set(-S*b,0,-.16),e[v].rig["fore-1"].rotation.set(-.23-(E?.47:.6)*b,.13,.096)}u.get(e[v])(w,g,M),h.get(e[v]).eat(y,x)}}return p.detail=_=>{var x;const m=22*((x=_.view)!=null&&x.enabled?_.view.fullHeight/_.view.height:1);for(const{g:M}of r){if(!M.visible)continue;const[v,w]=M.children;v.visible=_.position.distanceToSquared(M.position)<m*m,w.visible=!v.visible}},p}const mu={type:"change"},wl={type:"start"},If={type:"end"},xo=new Lr,gu=new bi,wv=Math.cos(70*ze.DEG2RAD),It=new L,en=2*Math.PI,gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xa=1e-6;class Ev extends B0{constructor(e,t=null){super(e,t),this.state=gt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ls.ROTATE,MIDDLE:Ls.DOLLY,RIGHT:Ls.PAN},this.touches={ONE:As.ROTATE,TWO:As.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Ot,this._lastTargetPosition=new L,this._quat=new Ot().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Th,this._sphericalDelta=new Th,this._scale=1,this._panOffset=new L,this._rotateStart=new Me,this._rotateEnd=new Me,this._rotateDelta=new Me,this._panStart=new Me,this._panEnd=new Me,this._panDelta=new Me,this._dollyStart=new Me,this._dollyEnd=new Me,this._dollyDelta=new Me,this._dollyDirection=new L,this._mouse=new Me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Av.bind(this),this._onPointerDown=Tv.bind(this),this._onPointerUp=Rv.bind(this),this._onContextMenu=Uv.bind(this),this._onMouseWheel=Iv.bind(this),this._onKeyDown=Lv.bind(this),this._onTouchStart=Dv.bind(this),this._onTouchMove=Nv.bind(this),this._onMouseDown=Cv.bind(this),this._onMouseMove=Pv.bind(this),this._interceptControlDown=Fv.bind(this),this._interceptControlUp=Ov.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mu),this.update(),this.state=gt.NONE}update(e=null){const t=this.object.position;It.copy(t).sub(this.target),It.applyQuaternion(this._quat),this._spherical.setFromVector3(It),this.autoRotate&&this.state===gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=en:n>Math.PI&&(n-=en),s<-Math.PI?s+=en:s>Math.PI&&(s-=en),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(It.setFromSpherical(this._spherical),It.applyQuaternion(this._quatInverse),t.copy(this.target).add(It),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=It.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=It.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(xo.origin.copy(this.object.position),xo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(xo.direction))<wv?this.object.lookAt(this.target):(gu.setFromNormalAndCoplanarPoint(this.object.up,this.target),xo.intersectPlane(gu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xa||this._lastTargetPosition.distanceToSquared(this.target)>Xa?(this.dispatchEvent(mu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?en/60*this.autoRotateSpeed*e:en/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){It.setFromMatrixColumn(t,0),It.multiplyScalar(-e),this._panOffset.add(It)}_panUp(e,t){this.screenSpacePanning===!0?It.setFromMatrixColumn(t,1):(It.setFromMatrixColumn(t,0),It.crossVectors(this.object.up,It)),It.multiplyScalar(e),this._panOffset.add(It)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;It.copy(s).sub(this.target);let r=It.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(en*this._rotateDelta.x/t.clientHeight),this._rotateUp(en*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-en*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(en*this._rotateDelta.x/t.clientHeight),this._rotateUp(en*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Tv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Av(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Rv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(If),this.state=gt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Cv(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=gt.DOLLY;break;case Ls.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}break;case Ls.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=gt.PAN}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(wl)}function Pv(i){switch(this.state){case gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Iv(i){this.enabled===!1||this.enableZoom===!1||this.state!==gt.NONE||(i.preventDefault(),this.dispatchEvent(wl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(If))}function Lv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Dv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case As.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=gt.TOUCH_ROTATE;break;case As.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=gt.TOUCH_PAN;break;default:this.state=gt.NONE}break;case 2:switch(this.touches.TWO){case As.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=gt.TOUCH_DOLLY_PAN;break;case As.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=gt.TOUCH_DOLLY_ROTATE;break;default:this.state=gt.NONE}break;default:this.state=gt.NONE}this.state!==gt.NONE&&this.dispatchEvent(wl)}function Nv(i){switch(this._trackPointer(i),this.state){case gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=gt.NONE}}function Uv(i){this.enabled!==!1&&i.preventDefault()}function Fv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ov(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Lf extends Ws{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vv(t)}),this.register(function(t){return new Gv(t)}),this.register(function(t){return new Jv(t)}),this.register(function(t){return new Qv(t)}),this.register(function(t){return new e2(t)}),this.register(function(t){return new Xv(t)}),this.register(function(t){return new qv(t)}),this.register(function(t){return new jv(t)}),this.register(function(t){return new Yv(t)}),this.register(function(t){return new Hv(t)}),this.register(function(t){return new Kv(t)}),this.register(function(t){return new Wv(t)}),this.register(function(t){return new $v(t)}),this.register(function(t){return new Zv(t)}),this.register(function(t){return new kv(t)}),this.register(function(t){return new t2(t)}),this.register(function(t){return new n2(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=mr.extractUrlBase(e);o=mr.resolveURL(l,this.path)}else o=mr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new lf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Df){try{o[tt.KHR_BINARY_GLTF]=new i2(e)}catch(h){s&&s(h);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new g2(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case tt.KHR_MATERIALS_UNLIT:o[h]=new zv;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[h]=new s2(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[h]=new r2;break;case tt.KHR_MESH_QUANTIZATION:o[h]=new o2;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Bv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class kv{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Ce(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Jt);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new hf(u),l.distance=h;break;case"spot":l=new y0(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),kn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class zv{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){const s=[];e.color=new Ce(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ut))}return Promise.all(s)}}class Hv{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Vv{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}}class Gv{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Wv{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Xv{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class qv{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class jv{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(a[0],a[1],a[2],Jt),Promise.all(r)}}class Yv{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Kv{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(a[0],a[1],a[2],Jt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ut)),Promise.all(r)}}class Zv{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class $v{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:jn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Jv{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Qv{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class e2{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class t2{constructor(e){this.name=tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}}class n2{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==vn.TRIANGLES&&l.mode!==vn.TRIANGLE_STRIP&&l.mode!==vn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const p of h){const _=new Xe,g=new L,m=new Ot,x=new L(1,1,1),M=new dn(p.geometry,p.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,v),c.SCALE&&x.fromBufferAttribute(c.SCALE,v),M.setMatrixAt(v,_.compose(g,m,x));for(const v in c)if(v==="_COLOR_0"){const w=c[v];M.instanceColor=new Rr(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,c[v]);rt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Df="glTF",rr=12,_u={JSON:1313821514,BIN:5130562};class i2{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,rr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Df)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-rr,r=new DataView(e,rr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===_u.JSON){const l=new Uint8Array(e,rr+o,a);this.content=n.decode(l)}else if(c===_u.BIN){const l=rr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class s2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=Kc[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=Kc[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=Us[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(const p in d.attributes){const _=d.attributes[p],g=c[p];g!==void 0&&(_.normalized=g)}h(d)},a,l,Jt,f)})})}}class r2{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class o2{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}}class Nf extends Ur{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*l,_=p-l,g=-2*d+3*f,m=d-f,x=1-g,M=m-f+h;for(let v=0;v!==a;v++){const w=o[_+v+a],y=o[_+v+c]*u,E=o[p+v+a],A=o[p+v]*u;r[v]=x*w+M*y+g*E+m*A}return r}}const a2=new Ot;class c2 extends Nf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return a2.fromArray(r).normalize().toArray(r),r}}const vn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},xu={9728:$t,9729:tn,9984:Ru,9985:vo,9986:cr,9987:Vn},vu={33071:wi,33648:Ro,10497:ci},qa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},l2={CUBICSPLINE:void 0,LINEAR:wr,STEP:Sr},ja={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function h2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new et({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xn})),i.DefaultMaterial}function Vi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function kn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function u2(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function f2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function d2(i){let e;const t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ya(t.attributes):e=i.indices+":"+Ya(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ya(i.targets[n]);return e}function Ya(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function p2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const m2=new Xe;class g2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Bv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new _0(this.options.manager):this.textureLoader=new S0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Vi(r,a,s),kn(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(mr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=qa[s.type],a=Us[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Tt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=qa[s.type],l=Us[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,g;if(d&&d!==h){const m=Math.floor(f/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let M=t.cache.get(x);M||(_=new l(a,m*d,s.count*d/u),M=new ju(_,d/u),t.cache.add(x,M)),g=new Ar(M,c,f%d/u,p)}else a===null?_=new l(s.count*c):_=new l(a,f,s.count*c),g=new Tt(_,c,p);if(s.sparse!==void 0){const m=qa.SCALAR,x=Us[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new x(o[1],M,s.sparse.count*m),y=new l(o[2],v,s.sparse.count*c);a!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,A=w.length;E<A;E++){const b=w[E];if(g.setX(b,y[E*c]),c>=2&&g.setY(b,y[E*c+1]),c>=3&&g.setZ(b,y[E*c+2]),c>=4&&g.setW(b,y[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=xu[f.magFilter]||tn,u.minFilter=xu[f.minFilter]||Vn,u.wrapS=vu[f.wrapS]||ci,u.wrapT=vu[f.wrapT]||ci,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$t&&u.minFilter!==tn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(_){const g=new Lt(_);g.needsUpdate=!0,f(g)}),t.load(mr.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),kn(h,o),h.userData.mimeType=o.mimeType||p2(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Qu,fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new $u,fn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return et}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[tt.KHR_MATERIALS_UNLIT]){const h=s[tt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Jt),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,ut)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Zt);const u=r.alphaMode||ja.OPAQUE;if(u===ja.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ja.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==kt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==kt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==kt){const h=r.emissiveFactor;a.emissive=new Ce().setRGB(h[0],h[1],h[2],Jt)}return r.emissiveTexture!==void 0&&o!==kt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ut)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),kn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Vi(s,h,r),h})}createUniqueName(e){const t=ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return yu(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=d2(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=yu(new wt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?h2(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){const _=u[d],g=o[d];let m;const x=l[d];if(g.mode===vn.TRIANGLES||g.mode===vn.TRIANGLE_STRIP||g.mode===vn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Np(_,x):new He(_,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===vn.TRIANGLE_STRIP?m.geometry=Qh(m.geometry,Fu):g.mode===vn.TRIANGLE_FAN&&(m.geometry=Qh(m.geometry,zc));else if(g.mode===vn.LINES)m=new Ju(_,x);else if(g.mode===vn.LINE_STRIP)m=new pl(_,x);else if(g.mode===vn.LINE_LOOP)m=new zp(_,x);else if(g.mode===vn.POINTS)m=new Hp(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&f2(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),kn(m,r),g.extensions&&Vi(s,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Vi(s,h[0],r),h[0];const f=new $e;r.extensions&&Vi(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Kt(ze.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new xl(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),kn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const f=new Xe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new dl(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){const d=s.channels[h],p=s.samplers[d.sampler],_=d.target,g=_.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],p=h[2],_=h[3],g=h[4],m=[];for(let M=0,v=f.length;M<v;M++){const w=f[M],y=d[M],E=p[M],A=_[M],b=g[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();const S=n._createAnimationTracks(w,y,E,A,b);if(S)for(let R=0;R<S.length;R++)m.push(S[R])}const x=new Uo(r,void 0,m);return kn(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,m2)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Zu:l.length>1?u=new $e:l.length===1?u=l[0]:u=new rt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),kn(u,r),r.extensions&&Vi(n,u,r),r.matrix!==void 0){const h=new Xe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new $e;n.name&&(r.name=s.createUniqueName(n.name)),kn(r,n),n.extensions&&Vi(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[f,d]of s.associations)(f instanceof fn||f instanceof Lt)&&h.set(f,d);return u.traverse(f=>{const d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];vi[r.path]===vi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(vi[r.path]){case vi.weights:l=Hs;break;case vi.rotation:l=Ji;break;case vi.translation:case vi.scale:l=Qi;break;default:switch(n.itemSize){case 1:l=Hs;break;case 2:case 3:default:l=Qi;break}break}const u=s.interpolation!==void 0?l2[s.interpolation]:wr,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+vi[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Zc(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Ji?c2:Nf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function _2(i,e,t){const n=e.attributes,s=new li;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){const u=Zc(Us[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new L,c=new L;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=Zc(Us[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Nn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function yu(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=Kc[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return it.workingColorSpace!==Jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),kn(i,e),_2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?u2(i,e.targets,t):i})}const zo=document.createElement("canvas");zo.width=zo.height=128;const El=zo.getContext("2d"),Qo=El.createRadialGradient(64,64,0,64,64,64);Qo.addColorStop(0,"#fff");Qo.addColorStop(.45,"#ffffff80");Qo.addColorStop(1,"#ffffff00");El.fillStyle=Qo;El.fillRect(0,0,128,128);const x2=new Bt(zo);function Ka(i,e,t){const n=new He(new Rt(e,t),new kt({color:2824471,map:x2,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,i.add(n),n}const Uf=new jo(new Uint8Array([58,85,175,175,240,255]),6,1,Ir);Uf.needsUpdate=!0;const v2=new kt({side:Vt,color:2364714});function y2(i,e,t,{jb:n,mikeModel:s,pint:r}){const o=new $e,a=(t?s:n).scene.clone();t&&o.scale.setScalar(.944),i.add(o),o.add(a);const c={};a.traverse(_=>{c[_.name]=_}),c["fist-1"].visible=!1;const l=r.scene.clone();c.body.add(l);const u=[];a.traverse(_=>{_.isMesh&&u.push(_)});for(const _ of u){const g=_.material;if(t&&g.name==="skin"&&_.parent.parent===c.head){const m=_.geometry.attributes.position,x=[];for(let M=0;M<m.count;M++){const v=Math.abs(m.getX(M)),w=m.getY(M),y=m.getZ(M),E=(R,D,F,X)=>Math.exp(-(((v-R)/F)**2+((w-D)/X)**2))*ze.smoothstep(y,.03,.27),A=E(.284,-.113,.147,.109),b=E(.34,-.225,.092,.084),S=ze.smoothstep(-w,.295,.504)*.14;x.push(1+.08*A-.19*b-S,1-.074*A-.25*b-S*.53,1-.13*A-.22*b)}_.geometry.setAttribute("color",new Ke(x,3))}if(e){const m=g.color.clone().offsetHSL(0,.09,0);if(_.material=new i0({color:m,gradientMap:Uf}),!_.morphTargetInfluences&&!["ink","black","beard","shadow","white","iris","lip","fold","trim","lace","grey","ash"].includes(g.name)){const x=_.geometry.clone(),{position:M,normal:v}=x.attributes,w=["hair","curl","linen","olive","skin","shoe","hat","edge"].includes(g.name)?.011:.005;for(let E=0;E<M.count;E++)M.setXYZ(E,M.getX(E)+v.getX(E)*w,M.getY(E)+v.getY(E)*w,M.getZ(E)+v.getZ(E)*w);const y=new He(x,v2);y.userData.outline=!0,_.add(y)}}else _.material=g.clone(),_.material.roughness=["black","iris","white","shade"].includes(g.name)?.27:g.name==="leather"?.47:.74;_.material.vertexColors=!!_.geometry.attributes.color}c.head.scale.setScalar(e?1:1.19),t?c.head.scale.x*=.965:c.head.scale.multiplyScalar(.92),c.body.scale.set(e?.94:1.04,e?1.02:.95,1),Ka(o,2.25,1.66).material.opacity=.23;const h=[Ka(o,.56,1.12),Ka(o,.56,1.12)],f=M2();o.add(f);const d=u.filter(_=>_.morphTargetInfluences),p=new O0(o);return{group:o,rig:c,comic:e,feet:h,mike:t,splash:!!c.tousled,cup:l,chair:f,mouths:d,mixer:p,clips:new Map,root:t?c.Mike:c.JB}}function M2(){const i=new $e,e=new et({color:1271635}),t=new et({color:14000213}),n=new et({color:1653568});function s(r,o,a,c,l,u,h){const f=new He(new Ii(l,u,h,3,.035),r);f.position.set(o,a,c),i.add(f)}s(e,0,.81,0,1.14,.14,.93);for(const r of[-1,1])s(n,.472*r,.42,.33,.068,.84,.068),s(n,.472*r,1.05,-.39,.068,2.1,.068),s(t,.472*r,2.11,-.39,.082,.082,.082);for(let r=0;r<4;r++)s(e,0,1.31+r*.212,-.416,1.04,.18,.097);return i}const Cr={Idle:5,Walking:11.76,Laughing:3.6,Drinking:5.88,Cheering:3.2,Sitting:6,Talking:5,Eating:3,"Tipsy walk":6},{sin:at,cos:Ft,PI:_r}=Math,Is=_r*2,Mu=i=>ze.smoothstep(i,0,1),Pt=(i,e,t,n,s)=>Mu((i-e)/(t-e))*Mu((s-i)/(s-n)),Wi=L,bu=new Wi(0,-1,0);function b2({rig:i,cup:e,mike:t},n,s,r,o=!1){const a=i["arm-1"],c=i["fore-1"],l=new Wi(-.55,.58+.044*at(n*2-.6),.726+.055*Ft(n)),u=new Wi(t?.015:.02,t?-.236:-.259,t?.504:.516);i.head.updateMatrix(),u.applyMatrix4(i.head.matrix),e.rotation.set(.023*at(2*n)*(1-s)-.26*s-.86*r,0,.031*Ft(n)*(1-s));const h=o?u.clone().add(new Wi(0,-.13,-.03)):u.sub(new Wi(0,.32,-.171).applyQuaternion(e.quaternion));e.position.copy(l).lerp(h,s),e.position.z+=.155*at(_r*s);const d=new Wi(-.166,-.075,-.164).applyQuaternion(e.quaternion).add(e.position).sub(a.position),p=Math.min(1.225,d.length()),_=d.normalize(),g=new Wi(-.64,-1,-.29);g.addScaledVector(_,-g.dot(_)).normalize();const m=_.clone().multiplyScalar(p/2).addScaledVector(g,Math.sqrt(.619**2-(p/2)**2));a.quaternion.setFromUnitVectors(bu,m.normalize());const x=_.multiplyScalar(p).addScaledVector(m,-.619);c.quaternion.copy(a.quaternion).invert().multiply(new Ot().setFromUnitVectors(bu,x.normalize()))}function Ff(i,e){return i?Pt(e,.01,.055,.38,.46):Pt(e,.47,.52,.89,.98)}function S2(i,e,t){const{rig:n,mike:s,comic:r,root:o,feet:a,cup:c}=i,l=t/Cr[e],u=Is*l,h=(r?1.16:1)*(s?.85:1),f=e==="Walking",d=e==="Tipsy walk",p=f||d,_=p?Is*(l*(d?5:s?13:12)+(s?.33:0)):u,g=at(_*2-.73),m=i.seated?1:e==="Sitting"?Pt(l,.02,.22,.78,.98):0,x=e==="Cheering"?Pt(l,.12,.28,.74,.94):0,M=e==="Cheering"?Pt(l,.01,.085,.12,.22):0,v=e==="Cheering"?Pt(l,.2,.285,.306,.403)*.29:0,w=e==="Laughing"?Pt(l,.04,.18,.77,.97):0,y=at(u*6+(s?0:1.4))*w,E=e==="Talking"?Ff(s,l):0,A=(t+(s?0:2.94))%5.88,b=e==="Eating"?Pt(l,.08,.27,.47,.66):e==="Drinking"?Pt(A,.54,1.33,2.53,3.34):0,S=e==="Drinking"?Pt(A,1.34,1.93,2.1,2.52):0,R=e==="Talking"?Pt(l,.03,.13,.89,.995)*(.88-.17*E):e==="Drinking"?Pt(A,3.52,4.11,5.21,5.74):Pt(l,.09,.23,.39,.57)*.56,D=d?.142*at(u*3)+.068*at(_):0,F=(p?2.062+.038*g*h:2.106+.009*at(u*2))-.93*m-.17*M+v-.045*d,X=e==="Sitting"?.98*(1-m):0;o.position.set((p?.03*at(_+.14):.021*at(u))+D,F,X);const B=at(_r*m);n.body.rotation.set(.028+.011*at(u*2)+.23*B+.15*M-.09*w+.076*y+.065*E*at(u*3)+.078*d,(p?.096*Ft(_-.18)*h:0)+(s?1:-1)*(.14*R+.065*E*Ft(u*2)),(p?.041*at(_+.16)*h:.012*at(u))-.94*D),n.head.rotation.set((i.splash?-.174:s?-.088:-.051)+(p?.031*at(2*_-1.41):.028*at(u*2))-.213*S-.2*x-.166*w+.09*y+.08*E*at(u*4)+.09*d,(p?-.103*Ft(_-.26):0)+(s?.58:-.51)*R-.091*b+.133*d*at(u*2),.036*Ft(_+.5)+(s?.075:-.093)*R-.47*D+.08*w),s||n.panama.rotation.set(-.035+.03*at(2*_-2)+.034*y+.053*v,0,.056+.024*at(_-.82)-.42*D);for(const U of[-1,1]){const K=(_/Is+(U<0?.5:0))%1,I=K*Is,ee=Math.max(0,(K-.5)*2),j=p?at(_r*ee):0,oe=d?.96:s?1.18*12/(13*.944):1.18,W=p?oe*(.5-2*K+2*ee*ee*(3-2*ee)):m?.98*m:.083*U,ue=p?.23*Math.max(0,Ft(I))**9-.9*Math.max(0,at(_r*ee*1.4))**2-.18*Math.max(0,-Ft(I))**10:0,Ae=.196*Ft(ue)+(ue>0?.15:-.42)*at(ue)+.047*j+v,be=F-Ae,J=Math.acos(Math.min(.999999,Math.hypot(be,W)/1.96)),V=-Math.atan2(W,be)-J;n["thigh"+U].rotation.set(V,0,d?.078*U*j:0),n["shin"+U].rotation.x=2*J,n["foot"+U].rotation.set(-ue-V-2*J,U*.074,0),a[(U+1)/2].position.set(o.position.x+U*.219,.001,W+.123+X);const Ee=E*(U===(s?1:-1)?.5+.5*Ft(u*3):.33),Q=x*(.972+.028*Ft(u*5+U));n["arm"+U].rotation.set((p?.4*h*Ft(I-.16)+.157:.054*at(u+U))-.93*Ee-.46*m-.42*w-.16*M,-.19*U*Ee,U*(.16+.036*Ft(I)+((s?U<0:U>0)?.5:.023)*d+.082*d*at(2*_+U)+2.71*Q+.17*Ee+.12*m+.13*w)),n["fore"+U].rotation.set(-.23+(p?.17*Ft(I-.61)*h:0)-1.22*Ee-1.28*w-.67*Q-.1*m,-U*.13,-U*(.096+.37*w+.1*Ee));for(let pe=0;pe<4;pe++)n["digit"+U+"_"+pe].rotation.z=U*(.4*Q+.37*Ee+.2*d)}e==="Drinking"||e==="Eating"||i.carrying?b2(i,u,b,S,e==="Eating"):(c.position.set(0,0,0),c.quaternion.identity())}function w2(i,e){const{rig:t,root:n,cup:s,feet:r,mike:o}=i,a=[n,t.body,t.head,s,...r];o||a.push(t.panama);for(const d of[-1,1]){for(const p of["arm","fore","thigh","shin","foot"])a.push(t[p+d]);for(let p=0;p<4;p++)a.push(t["digit"+d+"_"+p])}const c=Cr[e],l=Math.ceil(c*36),u=[],h=a.map(()=>({p:[],q:[]}));for(let d=0;d<=l;d++){const p=d/l*c;S2(i,e,p),u.push(p),a.forEach((_,g)=>{h[g].p.push(..._.position.toArray()),h[g].q.push(..._.quaternion.toArray())})}const f=a.flatMap((d,p)=>[new Qi(d.uuid+".position",u,h[p].p),new Ji(d.uuid+".quaternion",u,h[p].q)]);return new Uo(e,c,f)}function E2(i,e,t,n){const{mixer:s,mike:r,rig:o,cup:a,chair:c,feet:l,clips:u}=i,h=i.seated?"seat-"+e:i.carrying?"carry-"+e:e;h!==i.current&&(s.stopAllAction(),u.has(h)||u.set(h,w2(i,e)),s.clipAction(u.get(h)).reset().play(),i.current=h,a.visible=e==="Drinking"||!!i.carrying,o["fist-1"].visible=!a.visible,c.visible=i.seated||e==="Sitting"),s.setTime(t);for(const R of l)R.material.opacity=.37;const f=t/Cr[e],d=Is*f,p=e==="Laughing"?Pt(f,.04,.18,.77,.97):0,_=e==="Talking"?Ff(r,f):0,g=e==="Drinking"?Pt((t+(r?0:2.94))%5.88,.94,1.29,2.57,2.98):0,m=.5+.5*at(d*9),x={Relaxed:[1,0,0,0],Grinning:[0,0,0,0],Delighted:[0,0,0,1],Surprised:[0,1,0,0],Disappointed:[0,0,1,0],Suspicious:[.78,0,.2,0]},v={Laughing:[0,0,0,Pt(f,.04,.18,.77,.97)*(.63+.37*at(6*d+(r?0:1.4)))],Talking:[.25*(1-_)+_*(1-m),_*m*(.5+.5*Ft(d*3)),0,0],Cheering:[0,0,0,Pt(f,.11,.25,.78,.95)],Idle:[.19+.14*at(d),0,0,0],Drinking:[g,0,0,0],Eating:[Pt(f,.15,.3,.45,.56)+.25*Pt(f,.6,.7,.9,.98)*(1+at(f*30)),0,0,0],Sitting:[.14,0,0,0]},w=i.splash&&["Idle","Walking","Sitting"].includes(e),y=w&&o.headMesh&&!x[n]?Pt(f,.32,.43,.51,.67):0,E=x[n]||(w?[.52*(1-y),0,0,.18*y]:v[e])||x.Grinning;for(const R of i.mouths)E.forEach((D,F)=>R.morphTargetInfluences[F]=D);const A=n==="Suspicious"?.45:n==="Delighted"?.28:.32*p,b=n==="Surprised"?1:0,S=Math.pow(Math.max(0,Ft(Is*Math.round(Cr[e]/2.7)*f+(r?1:2.25))),118);for(const R of[-1,1]){o["eye"+R].scale.y=(i.splash?.91:r?.84:1)*(1-A+.08*b)*(1-.98*S),o["look"+R].position.x=(i.splash?R*.015:-R*.015)-.063*o.head.rotation.y+.008*at(d*2),o["look"+R].position.y=.013*Ft(d*2)+.019*b;const D=(n==="Suspicious"?R*.045:0)+(R===-1?.041*y:0)+.054*b+.018*_*at(d*4+R);o["brows"+R].position.y=(i.splash?.229:r?.293:.325)+D+.014*Ft(d+R),o["brows"+R].rotation.z=R*(n==="Disappointed"?-.36:n==="Suspicious"?.18:-.066)}}const T2="howzat.cast.1";function A2(){try{return JSON.parse(localStorage.getItem(T2)||"null")}catch{return null}}function R2(i,e,t){const n=(i.comic?1:1.19)*(i.mike?1:.92)*e/100,s=i.rig.head;s.scale.y!==n&&(s.scale.set(n*(i.mike?.965:1),n,n),i.mixer.stopAllAction(),i.mixer.uncacheRoot(i.group),i.clips.clear(),i.current=null),i.mike&&(i.rig.sunFrames.visible=t==="sun",i.rig.clearFrames.visible=!i.rig.sunFrames.visible)}const C2=""+new URL("terrace-CAz7GjFA.glb",import.meta.url).href,P2=[{x:-12,y:-.602,z:4.04,w:5.96,h:.755,text:"THE TWELFTH MAN",sub:"RIVERSIDE   •   REAL ALE   •   EST. 1892",kind:"title",bg:"#063632",fg:"#fff1cd"},{x:-12,y:.805,z:2.225,w:1.79,h:1.51,text:"ON TAP",sub:"Duck Ale   £6.20|Yorker   £6.20|The Googly   £6.20",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:-12,y:-.472,z:.634,w:.401,h:.293,text:"XII",sub:"",kind:"badge",bg:"#063632",fg:"#ffcf66"},{x:-4,y:-.602,z:4.04,w:5.96,h:.755,text:"BEEFY’S BURGERS",sub:"HOT OFF THE GRILL   •   SINCE 1977",kind:"title",bg:"#79201c",fg:"#fff1cd"},{x:-4,y:-.472,z:.634,w:.401,h:.293,text:"B",sub:"",kind:"badge",bg:"#79201c",fg:"#ffcf66"},{x:-4,y:.81,z:2.85,w:5.25,h:.41,text:"BURGERS    •    CHIPS    •    SAUSAGE ROLLS",sub:"",kind:"label",bg:"#79201c",fg:"#fff1cd"},{x:-5.79,y:.73,z:2,w:1.49,h:1.07,text:"THE XI",sub:"Burger   £7.50|Chips   £3.50|Roll   £5.00",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:-2.21,y:.73,z:2,w:1.49,h:1.07,text:"TEA BREAK",sub:"Extra sauce|No appeals|Mind the gulls",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:4,y:-.602,z:4.04,w:5.96,h:.755,text:"SILLY MID ODDS",sub:"THE TURF ACCOUNTANTS   •   EST. 1901",kind:"title",bg:"#132949",fg:"#fff1cd"},{x:.6200000000000001,y:-.68,z:4.04,w:.41,h:.31,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:7.38,y:-.68,z:4.04,w:.41,h:.31,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:4,y:-.472,z:.634,w:.401,h:.293,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:2.2199999999999998,y:.73,z:2.75,w:1.56,h:.49,text:"FOUR",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:2.2199999999999998,y:.73,z:2.06,w:1.55,h:.78,text:"5 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:2.2199999999999998,y:-.22,z:2.95,w:1.32,h:.19,text:"PLACE BETS",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:4,y:.73,z:2.75,w:1.56,h:.49,text:"SIX",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:4,y:.73,z:2.06,w:1.55,h:.78,text:"9 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:4,y:-.22,z:2.95,w:1.32,h:.19,text:"PAY HERE",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:5.78,y:.73,z:2.75,w:1.56,h:.49,text:"OUT",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:5.78,y:.73,z:2.06,w:1.55,h:.78,text:"3 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:5.78,y:-.22,z:2.95,w:1.32,h:.19,text:"COLLECT",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:12,y:-.602,z:4.04,w:5.96,h:.755,text:"FINE LEG TOILETS",sub:"RELIEF AT BOTH ENDS   •   EST. 1892",kind:"title",bg:"#124151",fg:"#fff1cd"},{x:8.620000000000001,y:-.68,z:4.04,w:.41,h:.31,text:"WC",sub:"",kind:"badge",bg:"#124151",fg:"#ffcf66"},{x:15.379999999999999,y:-.68,z:4.04,w:.41,h:.31,text:"WC",sub:"",kind:"badge",bg:"#124151",fg:"#ffcf66"},{x:10.61,y:-.302,z:2.695,w:1.8,h:.31,text:"GENTS",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"},{x:13.39,y:-.302,z:2.695,w:1.8,h:.31,text:"LADIES",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"},{x:12,y:-.33,z:1.87,w:.49,h:.37,text:"WC",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"}];async function I2(i){const{scene:e}=await new Lf().loadAsync(C2);e.position.set(0,2.02,-8),e.traverse(t=>{if(!t.isMesh)return;t.geometry.computeVertexNormals(),t.castShadow=t.receiveShadow=!0;const n=t.material.color;n.r>.95&&n.g>.65&&n.b>.24&&n.b<.49&&t.material.emissive.copy(n).multiplyScalar(.45)}),P2.forEach(t=>L2(e,t)),i.add(e)}function L2(i,{x:e,y:t,z:n,w:s,h:r,text:o,sub:a,kind:c,bg:l,fg:u}){const h=document.createElement("canvas");h.width=s<1?192:s<3?512:1536,h.height=Math.round(h.width*r/s);const f=h.getContext("2d"),d=h.height*1536/h.width;f.scale(h.width/1536,h.width/1536),f.fillStyle=l,f.fillRect(0,0,1536,d),f.textAlign="center",f.textBaseline="middle";function p(m,x,M,v,w="Georgia"){f.fillStyle=v,f.font="bold "+d*M+"px "+w,f.fillText(m,768,d*x,1490)}if(c==="title"){p(o,.38,.68,u),p(a,.826,.179,"#f9c25d","system-ui"),f.fillStyle="#cf9e49";for(const m of[67,1118])f.fillRect(m,d*.815,350,2)}else c==="menu"?(p(o,.17,.16,"#ffd379"),a.split("|").forEach((m,x)=>p(m,.41+x*.19,.108,u)),f.fillStyle="#deb065",f.fillRect(280,.283*d,976,6)):p(o,.53,.72,u);const _=new Bt(h);_.colorSpace=ut,_.anisotropy=8;const g=new He(new Rt(s,r),new kt({map:_}));g.position.set(e,n,-t),i.add(g)}function D2(){const i=document.createElement("canvas");i.width=i.height=512;const e=i.getContext("2d");e.translate(256,256);function t(o,a,c,l){e.fillStyle=l,e.beginPath(),e.arc(o,a,c,0,Math.PI*2),e.fill()}const n=e.createLinearGradient(-145,-180,145,180);for(const[o,a]of[[0,"#ffe596"],[.28,"#db9130"],[.55,"#fff2ad"],[1,"#e79a28"]])n.addColorStop(o,a);const s="#0b453e";t(0,0,256,n),t(0,0,232,"#945715"),t(0,0,227,s),t(0,0,155,n),t(0,0,148,s),e.textAlign="center",e.textBaseline="middle",e.font="bold 51px Georgia";for(const[o,a]of[..."RIVERSIDE"].entries())e.save(),e.rotate((o-4)*.284),e.fillStyle=n,e.fillText(a,0,-189),e.restore();e.fillText("1892",0,189);for(const o of[-1,1])t(190*o,0,10,n),t(147*o,116,6,n);e.beginPath(),e.moveTo(-121,-15),e.lineTo(0,-109),e.lineTo(121,-15),e.fill(),t(0,-53,29,s),e.fillStyle=n,e.fillRect(-3,-74,6,24),e.fillRect(0,-55,16,6);for(let o=-84;o<=84;o+=42)e.fillRect(o,-4,18,65);e.fillRect(-108,70,216,13),e.fillRect(-83,91,166,9);const r=new Bt(i);return r.colorSpace=ut,r.anisotropy=4,r}function N2(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"#281905"),t.addColorStop(.58,"#281905b0"),t.addColorStop(1,"#28190500"),e.fillStyle=t,e.fillRect(0,0,64,64);const n=new He(new Rt(.36,.36),new kt({map:new Bt(i),transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,n}function U2(i){const e=new $e,t=new $e,n=N2(),s=new He(new At(.115,.115,.025,24),new et({color:16760113,metalness:.32}));s.castShadow=!0;const r=new et({color:16763223,metalness:.36,roughness:.31}),o=new He(new At(.114,.114,.022,64),r);t.add(o);const a=new et({map:D2(),roughness:.46,metalness:.09}),c=new Dr(.111,64),l=new ui(.1115,.0035,6,64);for(const f of[-1,1]){const d=new He(c,a);d.rotation.x=-f*Math.PI/2,d.rotateZ(-f*Math.PI/2),d.position.y=f*.0112;const p=new He(l,r);p.rotation.x=Math.PI/2,p.position.y=f*.009,t.add(d,p)}const u=new dn(new Mt(.004,.015,.003),r,72),h=new Xe;for(let f=0;f<u.count;f++){const d=f*Math.PI*2/u.count;u.setMatrixAt(f,h.makeRotationY(d).setPosition(.1135*Math.sin(d),0,.1135*Math.cos(d)))}return t.add(u),e.add(s,t),e.visible=n.visible=!1,i.add(e,n),{root:e,select(f){if(s.visible=!f,t.visible=f,n.visible=f&&e.visible,!n.visible)return;const{x:d,y:p,z:_}=e.position,g=Math.max(0,p-.0405);n.position.set(d,.03,_),n.scale.setScalar(1+g*.82),n.material.opacity=.66/(1+g*4)}}}function F2(i){const e=document.createElement("canvas");e.width=2560,e.height=435;const t=e.getContext("2d");let n=1892;const s=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296;function r(d,p,_,g,m){t.fillStyle=d,t.fillRect(p,_,g,m)}function o(d,p,_,g,m){r(m,d+1,p+1,_-1,g-1),r("#fff7cf64",d+1,p+1,_-2,1),r("#47352440",d+1,p+g-1,_-1,1)}r("#887763",0,0,2560,435);const a=["#cebea5","#c3b095","#d0bda0","#c9b99e","#bfad95","#d4c5aa"];for(let d=0;d<12;d++)for(let p=d%2?-32:0;p<2560;p+=64)o(p,d*38,64,38,a[Math.floor(s()*a.length)]);for(const d of[135,405])for(let p=0;p<2560;p+=12)o(p,d,12,24,s()<.5?"#ad6648":"#964e36");for(let d=256;d<=2304;d+=512){r("#99836a",d-10,159,20,246),r("#505449",d-7,159,14,246);for(let p=163;p<404;p+=6)r("#242d2b",d-5,p,10,3)}["#175c4c","#93372d","#223f60","#276375"].forEach((d,p)=>{const _=512+p*512;r("#675945",_-218,150,436,99),r(d,_-216,152,432,95),r("#e7bb6d",_-212,156,424,87),r(d,_-210,158,420,83);for(let m=-7;m<=7;m++)t.save(),t.translate(_+m*27,226),t.rotate(Math.PI/4),r("#efdaaa",-8,-8,16,16),r(d,-4,-4,8,8),t.restore();for(let m=-13;m<=13;m++)r("#0003",_+m*16,159,1,56);for(let m=166;m<216;m+=16)r("#0003",_-210,m,420,1);const g=t.createRadialGradient(_,182,16,_,182,172);g.addColorStop(0,"#edd5a844"),g.addColorStop(1,"#edd5a800"),r(g,_-180,154,360,92)});const l=t.createLinearGradient(0,143,0,200);l.addColorStop(0,"#27180e99"),l.addColorStop(1,"#27180e00"),r(l,0,0,2560,200);for(let d=0;d<5e4;d++)r(s()<.5?"#fffbe524":"#392c2024",s()*2560,s()*435,1+s()*2,1);const u=new Bt(e);u.colorSpace=ut,u.anisotropy=4;const h=new et({map:u,roughness:.88,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),f=new He(new Rt(40,6.8),h);return f.rotation.x=-Math.PI/2,f.position.set(0,2.021,-6),f.receiveShadow=!0,i.add(f),f}function O2(i){const e=new $e;e.position.set(0,6.64,65.75),e.rotation.y=Math.PI,i.add(e);const t=document.createElement("canvas");t.width=1280,t.height=480;const n=t.getContext("2d"),s=new Bt(t);s.colorSpace=ut,s.anisotropy=4,e.add(new He(new Rt(10.72,4.02),new kt({map:s})));const r=[];for(const g of[-1,1])r.push([1195058,0,g*2.05,-.21,11,.13,.58],[1394748,g*5.42,0,-.21,.16,4.05,.58]),r.push([14593622,0,g*2.03,.086,10.93,.035,.03],[14593622,g*5.39,0,.086,.035,4.05,.03]);const o=new dn(new Mt,new et({roughness:.66}),r.length),a=new Xe,c=new Ce;r.forEach(([g,m,x,M,v,w,y],E)=>{o.setMatrixAt(E,a.makeScale(v,w,y).setPosition(m,x,M)),o.setColorAt(E,c.setHex(g))}),e.add(o);const l="#fff8d9",u="#edc574";function h(g,m,x,M,v){n.fillStyle=g,n.fillRect(m,x,M,v)}function f(g,m,x,M,v,w=l,y="Georgia"){n.fillStyle=w,n.font="bold "+M+"px "+y,n.textAlign="center",n.textBaseline="middle",n.fillText(g,m,x,v)}function d(g,m,x,M){f(g,x,137,43,320,u);const v=String(m).padStart(M," "),w=M*112,y=w/v.length;for(let E=0;E<v.length;E++){const A=x-w/2+E*y;h("#021a18",A,173,y-3,192),h("#555950",A+3,176,y-9,185),h("#172120",A+5,179,y-13,178),h("#0e1718",A+5,267,y-13,90),f(v[E],A+y/2-2,277,160,y-20,l,"Arial"),h("#0007",A+4,266,y-11,3);for(const b of[4,y-15])h("#b8a06c",A+b,261,8,13)}}let p;function _(g,m=""){const x=g?[g.team,g.runs,g.wickets,g.balls,g.target,m].join("|"):"";if(p!==x){p=x,h("#0e4035",0,0,1280,480);for(let M=0;M<480;M+=30)h("#ffffff05",0,M,1280,14),h("#0000001c",0,M,1280,2);h("#072b25",0,0,1280,100),h("#072b25",0,384,1280,96);for(const M of[99,382])h(u,18,M,1244,3);for(const M of[35,1245])for(const v of[48,432])n.beginPath(),n.arc(M,v,8,0,2*Math.PI),n.fillStyle=u,n.fill();if(g){f(g.team.toUpperCase(),640,56,81,1120),d("RUNS",g.runs,225,3),d("WKTS",g.wickets,596,2),d("OVERS",Math.floor(g.balls/6)+"."+g.balls%6,998,4);const M=g.target==null?"FIRST INNINGS":"",v=m||(g.target==null?"":"TARGET "+g.target);f([M,v.toUpperCase()].filter(Boolean).join("    •    "),640,436,61,1130,u)}else f("SCOREBOARD",640,55,69,950,u),f("HOWZAT!",640,258,225,1120),f("JB & MIKE AT THE CRICKET",640,437,52,1110,u);s.needsUpdate=!0}}return _(),{score:_,select(g){e.visible=g}}}function B2(){const i=[];function s(a,c,l,u,h){const f=new Ce(c),d=a.attributes.position.count,p=new Float32Array(3*d);for(let _=0;_<d;_++)f.toArray(p,3*_);a.setAttribute("color",new Tt(p,3)),i.push(a.translate(l,u,h))}const r=(a,c,l,u,h,f,d)=>s(new Mt(h,f,d),a,c,l,u);function o(a,c,l,u,h=0){const f=new Mt(.966,c,.076,8),d=f.attributes.position;for(let p=0;p<d.count;p++){const _=1-(d.getX(p)/.483)**2;d.setXYZ(p,d.getX(p),d.getY(p)+u*_,d.getZ(p)-.062*_)}f.computeVertexNormals(),s(f,l,0,a,-.298+h)}o(.643,.142,1139535,0),o(.814,.152,1668956,.015),o(.989,.154,2131044,.05),o(1.039,.016,16767619,.05,.009);for(let a=-2;a<=2;a++)r(a%2?1139535:1537113,0,.473,a*.151,.946,.094,.142);r(1521474,0,.393,0,.89,.065,.635),r(15251797,0,.46,.376,.88,.018,.008);for(const a of[-1,1]){const c=.37*a;r(1521474,c,.218,0,.075,.436,.126),r(1521474,c,.038,0,.113,.076,.53),r(1521474,c,.704,-.387,.061,.63,.062),r(15251797,c,.116,0,.084,.045,.134);for(const l of[.65,.827,1.004])s(new nn(.026,6,4),15251797,c,l,-.28)}return yt(i)}function k2(i,e,t){const n=new $e;i.add(n);const s=new dn(B2(),new et({vertexColors:!0,roughness:.62}),e.length),r=new Xe;e.forEach(([l,u,h],f)=>s.setMatrixAt(f,r.makeTranslation(l,u,h))),s.receiveShadow=!0,n.add(s);const o=[];for(const[l,u,h]of t){const f=h+.625;for(let d=0;d<2;d++)for(let p=0;p<27;p++){const _=-19.5+1.5*p-.75*((l+d)%2),g=Math.max(-19.5,_),m=Math.min(19.5,_+1.5);if(m<=g)continue;const x=[12363910,13219734,13747113,12562071][(p*7+d+l)%4];o.push([x,(g+m)/2,u-.13-d*.19,f+.009,m-g-.018,.179,.026])}o.push([15720639,0,u-.028,f,39,.06,.094])}for(const l of[-4.56,4.56])for(let u=0;u<15;u++){const h=.1335+u*.134,f=3.31-u*.414;o.push([4609875,l,h+.003,f,1.04,.006,.398]);for(const d of[-1,1])o.push([15451777,l+d*.49,h+.008,f,.034,.004,.39]);o.push([16767617,l,h+.008,f+.156,1.01,.004,.054])}const a=new dn(new Mt,new et({roughness:.94}),o.length),c=new Ce;return o.forEach(([l,u,h,f,d,p,_],g)=>{a.setMatrixAt(g,r.makeScale(d,p,_).setPosition(u,h,f)),a.setColorAt(g,c.setHex(l))}),a.receiveShadow=!0,n.add(a),n}const Es=2375497,or=6652298,z2=15117386;function H2(){const i=[],e=[];function t(r,o){const a=new Ce(o),c=new Float32Array(r.attributes.position.count*3);for(let l=0;l<c.length;l+=3)a.toArray(c,l);r.setAttribute("color",new Tt(c,3)),i.push(r)}function n(r,o,a,c,l,u,h,f=0){t(new Mt(l,u,h).rotateZ(f).translate(o,a,c),r)}const s=r=>.86-.045*r;for(const r of[-1,1]){for(const o of[-.32,.32])n(Es,r*s(6),6,o,.14,12,.13,r*Math.atan(.045));for(let o=0;o<8;o++){const a=1.5*o+.75,c=2*s(a);n(or,0,a,r*.32,.078,Math.hypot(c,1.5),.079,(o%2?1:-1)*Math.atan(c/1.5)),n(Es,r*s(a),a,0,.086,1.52,.084,r*.045),n(or,r*s(a+.75),a+.75,0,.14,.09,.74)}n(Es,r*1.14,11.13,0,.14,2.27,.19,-r*.85)}n(Es,0,11.93,0,5.65,.16,.98),n(z2,0,11.96,-.505,5.65,.064,.046);for(let r=-3;r<=3;r++)n(or,r*.88,12.49,.45,.065,1.16,.067);for(const r of[12.51,13.04])n(or,0,r,.45,5.37,.066,.066);for(let r=-1;r<=1;r++){const o=13.14+r*.74;n(Es,0,o,.03,5.45,.17,.22);for(let a=-3;a<=3;a++){const c=a*.775;n(Es,c,o,-.165,.731,.69,.385),n(or,c,o+.34,-.245,.752,.058,.625),t(new At(.315,.294,.108,20).rotateX(-Math.PI/2).translate(c,o,-.39),9545386),t(new ui(.283,.027,6,20).translate(c,o,-.451),1519160),e.push(new Dr(.264,20).rotateY(Math.PI).translate(c,o,-.457))}}return[yt(i),yt(e)]}function V2(){const i=document.createElement("canvas");i.width=i.height=512;const e=i.getContext("2d");e.translate(256,256);function t(o,a){e.beginPath(),e.arc(0,0,o,0,2*Math.PI),e.fillStyle=a,e.fill()}t(256,"#122f36"),t(249,"#d39a3b"),t(241,"#143334"),t(231,"#ffedbc"),e.fillStyle="#102e34";for(let o=0;o<60;o++){const a=o%5===0;e.fillRect(a?-4:-2,-224,a?8:4,a?19:11),e.rotate(Math.PI/30)}e.font="bold 56px Georgia",e.textAlign="center",e.textBaseline="middle";for(let o=1;o<=12;o++){const a=o*Math.PI/6;e.fillText(String(o),169*Math.sin(a),-169*Math.cos(a)+3)}e.font="bold 24px Georgia",e.fillText("RIVERSIDE",0,-78),e.font="bold 21px Georgia",e.fillText("1892",0,83),t(21,"#b77729");const n=new Bt(i);n.colorSpace=ut,n.anisotropy=4;const s=new et({map:n,emissiveMap:n,emissive:16767638,roughness:.65}),r=new He(new Dr(1.055,80),s);return r.rotation.y=Math.PI,r.position.set(0,12.67,69.105),r}function G2(i,e,t){const n=new $e,s=new $e,r=V2();n.add(s,r),i.add(n);const o=H2(),a=new et({vertexColors:!0,roughness:.57,metalness:.22}),c=t.filter(_=>_!==0),l=document.createElement("canvas");l.width=l.height=128;const u=l.getContext("2d"),h=u.createRadialGradient(64,64,0,64,64,64);for(const[_,g]of[[0,"#ffffff"],[.24,"#ffefbc"],[.29,"#7b878e"],[.58,"#c4d4d8"],[.86,"#edf9ff"],[1,"#71899c"]])h.addColorStop(_,g);u.fillStyle=h,u.fillRect(0,0,128,128),u.strokeStyle="rgba(33,57,70,.2)",u.translate(64,64);for(let _=0;_<20;_++)u.beginPath(),u.moveTo(0,19),u.lineTo(0,64),u.stroke(),u.rotate(Math.PI/10);const f=new Bt(l);f.colorSpace=ut;const d=new et({map:f,emissiveMap:f,emissive:16774616,roughness:.29}),p=new rt;for(const _ of[n,s]){const g=c.filter(m=>41*Math.sin(m)>23==(_===s));for(const[m,x]of[a,d].entries()){const M=new dn(o[m],x,g.length);g.forEach((v,w)=>{p.position.set(41*Math.sin(v),0,34+41*Math.cos(v)),p.rotation.y=v,p.updateMatrix(),M.setMatrixAt(w,p.matrix)}),_.add(M)}}return{select(_){n.visible=_,s.visible=e.position.x<40},lights(_){d.emissiveIntensity=.08+_*1.85,r.material.emissiveIntensity=.09+_*.68}}}const Ei="#fff0c8",ts="#ffc35a",Ki="#102d31",hr=1024,si=192,Ho=[["THE TWELFTH MAN","REAL ALE    •    SINCE 1892","#114d40","pint"],["BEEFY’S","BURGERS    •    CHIPS    •    SAUSAGE ROLLS","#952f25","burger"],["SILLY MID ODDS","THE THINKING FAN’S BOOKIE","#213d68","pound"],["RIVERSIDE","CRICKET CLUB    •    EST. 1892","#125550","ball"],["MIND THE GULLS","KEEP YOUR CHIPS COVERED","#22536c","gull"]];function Tl(i){const e=document.createElement("canvas");e.width=hr,e.height=si*i;const t=new Bt(e);return t.colorSpace=ut,t.anisotropy=4,{ctx:e.getContext("2d"),map:t}}function $c(i,e){const t=i.createLinearGradient(0,0,0,si);t.addColorStop(0,Ki),t.addColorStop(.12,e),t.addColorStop(.82,e),t.addColorStop(1,Ki),i.fillStyle=t,i.fillRect(0,0,hr,si);for(let n=0;n<hr;n+=64)i.fillStyle="rgba(0,0,0,.12)",i.fillRect(n,0,2,si),i.fillStyle="rgba(255,245,208,.08)",i.fillRect(n+2,0,2,si);i.strokeStyle=ts,i.lineWidth=4,i.strokeRect(10,10,hr-20,si-20),i.lineWidth=1,i.strokeRect(17,17,hr-34,si-34),i.textAlign="center",i.textBaseline="middle"}function W2(i,e){const t=(n,s)=>{i.fillStyle=s,i.beginPath(),i.arc(0,0,n,0,2*Math.PI),i.fill()};if(t(68,ts),t(63,Ki),t(56,"#f8e0a8"),i.fillStyle=Ki,e==="pound")i.font="bold 98px Georgia",i.fillText("£",0,6);else if(e==="pint")i.rotate(-.17),i.beginPath(),i.moveTo(-28,-38),i.lineTo(-19,40),i.lineTo(19,40),i.lineTo(28,-38),i.fill(),i.fillStyle="#e7851a",i.fillRect(-15,-16,30,50),i.fillStyle="#fff9e5",i.fillRect(-23,-33,46,15),i.fillRect(-12,-14,4,41);else if(e==="burger"){i.fillStyle="#c36423",i.beginPath(),i.ellipse(0,-10,39,26,0,Math.PI,Math.PI*2),i.fill(),i.fillRect(-36,19,72,12);for(const[n,s]of[[-8,"#1d7042"],[0,"#63291d"],[9,"#df4226"]])i.fillStyle=s,i.fillRect(-40,n,80,8)}else if(e==="gull")i.strokeStyle=Ki,i.lineWidth=9,i.lineCap="round",i.beginPath(),i.moveTo(-41,-6),i.quadraticCurveTo(-16,-13,0,15),i.quadraticCurveTo(12,-17,40,-23),i.stroke();else{t(41,"#ad3020"),i.rotate(.57),i.strokeStyle=Ei,i.lineWidth=3,i.setLineDash([5,3]);for(const n of[-4,4])i.beginPath(),i.moveTo(n,-40),i.lineTo(n,40),i.stroke()}}function X2(){const{ctx:i,map:e}=Tl(Ho.length);return Ho.forEach(([t,n,s,r],o)=>{i.save(),i.translate(0,o*si),$c(i,s),i.save(),i.translate(101,96),W2(i,r),i.restore(),i.font=(o===1?"italic ":"")+"900 104px Georgia",i.fillStyle=Ki,i.fillText(t,590,88,785),i.fillStyle=Ei,i.fillText(t,588,83,785),i.font="bold 29px system-ui",i.fillStyle=ts,i.fillText(n,588,146,715),i.restore()}),e}const q2={"New Zealand":"NZ","South Africa":"SA","West Indies":"WI","Sri Lanka":"SL",Bangladesh:"BAN"};function j2(){const{ctx:i,map:e}=Tl(1);let t="";function n(s){if(!s){$c(i,"#134337"),i.font="italic bold 118px Georgia",i.fillStyle=Ei,i.fillText("HOWZAT!",512,103);return}const r=q2[s.team]||s.team.slice(0,3).toUpperCase(),o=s.runs+"/"+s.wickets,a=Math.floor(s.balls/6)+"."+s.balls%6,c=[r,o,a].join("|");if(t===c)return;t=c,$c(i,"#134337"),i.font="bold 86px Georgia",i.fillStyle=Ei,i.fillText(r,132,102,187),i.font="bold 98px monospace";const l=o.padStart(6," ");for(let u=0;u<6;u++){const h=285+u*75;i.fillStyle="#071d1c",i.fillRect(h-35,33,70,126),i.fillStyle=l[u]==="/"?ts:Ei,i.fillText(l[u],h,101),i.fillStyle="rgba(0,0,0,.33)",i.fillRect(h-35,94,70,3)}i.fillStyle=ts,i.font="bold 34px system-ui",i.fillText("OVERS",861,54),i.fillStyle=Ei,i.font="bold 82px monospace",i.fillText(a,861,124,215),e.needsUpdate=!0}return n(),{score:n,map:e}}function Su(i,e,t,n){const s=new Rt(1,1,16,1),{position:r,uv:o}=s.attributes;for(let a=0;a<r.count;a++){const c=ze.lerp(e,i,o.getX(a));r.setXYZ(a,36.42*Math.sin(c),1.04+1.695*r.getY(a),34+36.42*Math.cos(c)),o.setY(a,1-(t+.99-.98*o.getY(a))/n)}return s.computeVertexNormals(),s}function Y2(){const{ctx:i,map:e}=Tl(8);for(let t=0;t<8;t++){i.save(),i.translate(512,t*si+96);for(const n of[-1,1]){i.save(),i.scale(n,1);for(let s=0;s<3;s++)i.fillStyle=s===0?Ei:ts,i.fillRect(94-s*6,-18+s*16,222-s*58,6);i.restore()}i.beginPath(),i.arc(0,0,82,0,Math.PI*2),i.fillStyle=Ki,i.fill(),i.strokeStyle=ts,i.lineWidth=7,i.stroke(),i.textAlign="center",i.textBaseline="middle",i.font="bold 113px Georgia",i.fillStyle=Ei,i.fillText("ABCDEFGH"[t],0,7),i.restore()}return new kt({map:e,alphaTest:.4,side:Xn})}function K2(i,e,t,n,s){const r=[],o=[];for(let a=12;a<=36;a++){const c=i*a*Math.PI/48,l=new Rt(2.38,1.58);if(l.rotateY(c+Math.PI).translate(41.25*Math.sin(c),5.34,34+41.25*Math.cos(c)),o.push(l),t(15983542,c,41.19,5.72,2.4,.065,.06),t(14866615,c,41.18,5.34,.061,1.59,.058),a%3!==1)continue;const u=c+i*Math.PI/96,h=new Rt(4.45,.85);h.rotateY(u+Math.PI).translate(36.1*Math.sin(u),6.76,34+36.1*Math.cos(u));const f=h.attributes.uv,d=(a-13)/3,p=i>0?7-d:d;for(let _=0;_<f.count;_++)f.setY(_,(7-p+f.getY(_))/8);r.push(h);for(const _ of[-.028,.028])t(1650481,u+_,36.14,7.39,.047,1.26,.048)}e.add(new He(yt(r),n),new He(yt(o),s))}function Z2(i,e,t){const n=new $e;i.add(n);const s=new et({roughness:.72}),r=new Mt,o=j2(),a=X2(),c=new $e,l=Y2(),u=new et({color:3428192,roughness:.32,emissive:16758121});for(const h of[-1,1]){let _=function(v,w,y,E,A,b,S){f.push([v,w,y,E,A,b,S])};const f=[],d=[],p=[];for(let v=0;v<6;v++){const w=.966+v*.262,y=w+.262,E=h*(w+y)/2;if(v===2)p.push(Su(E-.129,E+.129,0,1));else{const A=v<2?v:v-1,b=h===1?A:Ho.length-1-A;d.push(Su(E-.129,E+.129,b,Ho.length))}for(let A=0;A<4;A++){const b=h*(w+(A+.5)*.0655);_(5848105,b,36.53,.119,2.42,.17,.33),_(15053926,b,36.52,1.95,2.42,.11,.39),_(1654067,b,36.54,1.844,2.42,.084,.28)}for(const A of v===0?[w,y]:[y])_(1654067,A*h,36.38,1,.184,2,.24),_(16372110,A*h,36.38,1.985,.246,.13,.32)}for(const[v,w,y]of t){if(v*h<=0)continue;const E=Math.hypot(v,y-34),A=Math.atan2(v,y-34);if(Math.abs(A)<.64||Math.abs(A)>2.54)continue;const b=E>39.5?3174757:1200194;for(let S=0;S<3;S++)_(S===2?4424818:b,A,E+.32,w+.07+.137*S,.745,.112,.067);for(const S of[-1,1])_(1586233,A+S*.008,E+.37,w+.128,.042,.54,.065);_(13017195,A,E-.493,w-.076,.76,.068,.056)}const g=h===1?c:new $e;K2(h,g,_,l,u);const m=new dn(r,s,f.length),x=new rt,M=new Ce;f.forEach(([v,w,y,E,A,b,S],R)=>{x.position.set(y*Math.sin(w),E,34+y*Math.cos(w)),x.rotation.y=w,x.scale.set(A,b,S),x.updateMatrix(),m.setMatrixAt(R,x.matrix),m.setColorAt(R,M.setHex(v))}),n.add(g),g.add(m);for(const[v,w]of[[d,a],[p,o.map]]){const y=new et({map:w,roughness:.66,emissiveMap:w,emissive:6710886});g.add(new He(yt(v),y))}}return{select(h){n.visible=h,c.visible=e.position.x<40},lights(h){u.emissiveIntensity=.42*h},score:o.score}}const Yt=15052375,yi=16772553,Pn=1390392,$2=2638928;function J2(i,e,t){const n=t.position.y,s=new $e;i.add(s);const r=new Mt,o=new nn(.5,10,6),a=new et({roughness:.71}),c=new et({emissive:16756046,roughness:.34}),l=new rt,u=new Ce;function h(d){const p=new $e,_=[[],[],[]];s.add(p);function g(m,x,M,v,w,y,E,A=0,b=0,S=0,R=0){l.position.set(x,M,v),l.rotation.set(A,b,S,"YXZ"),l.scale.set(w,y,E),l.updateMatrix(),_[R].push([l.matrix.clone(),m])}return d(g),_.forEach((m,x)=>{if(!m.length)return;const M=new dn(x===1?o:r,x?c:a,m.length);m.forEach(([v,w],y)=>{M.setMatrixAt(y,v),M.setColorAt(y,u.setHex(w))}),M.receiveShadow=!0,p.add(M)}),p}h(Q2),h(ey),h(d=>wu(d,-1));const f=h(d=>wu(d,1));return{select(d){s.visible=d,t.position.y=n+(d?.48:0),f.visible=e.position.x<40},lights(d){c.emissiveIntensity=.05+d*1.18}}}function Q2(i){const e=[614480,11874336,1721189,2125429];for(const[t,n]of e.entries()){const s=t*8-12,r=t===0||t===3?1.22:.43;for(const o of[-1,1]){const a=o*Math.atan(r/2.16),c=Math.hypot(r,2.16);i($2,s,6.82+r/2,-9.35+o*1.08,7.98,.1,c,a);for(let l=-5;l<=5;l++)i(5469051,s+l*.74,6.88+r/2,-9.35+o*1.08,.055,.055,c,a)}i(Yt,s,6.89+r,-9.35,8,.12,.2),i(Pn,s,6.8,-7.15,8,.19,.18),i(Yt,s,6.86,-7.04,8,.045,.08);for(let o=-9;o<=9;o++)i(Pn,s+o*.409,6.65,-7.16,.11,.13,.12),i(16772524,s+o*.409,6.59,-7.115,.098,.115,.098,0,0,0,1);for(const o of[-1,1]){const a=s+o*3.86;i(n,a,4.4,-7.26,.19,4.38,.18),i(Yt,a,4.4,-7.15,.046,4.3,.06);for(const c of[2.36,5.44,5.61,6.49])i(Yt,a,c,-7.21,.26,.077,.27);i(Yt,s,6.06+o*.407,-7.33,6.07,.049,.06),i(Yt,s+o*3.024,6.06,-7.33,.046,.83,.06),i(Pn,s+3.38*o,5.08,-7.07,.065,.8,.065,.82),i(Yt,s+3.38*o,5.34,-6.96,.092,.07,.66)}if(r>1)for(const o of[-2.16,2.16]){const a=s+o;i(n,a,7.25,-7.99,1.29,.8,1.14);for(let c=0;c<4;c++)i(Pn,a,7.04+.154*c,-7.39,1,.089,.12,.27);for(const c of[-1,1])i(yi,a+c*.61,7.27,-7.38,.085,.78,.11),i(Pn,a+c*.36,7.81,-7.9,.87,.13,1.36,0,0,-c*.5),i(Yt,a+c*.36,7.81,-7.19,.87,.071,.07,0,0,-c*.5)}}}function ey(i){for(const e of[-1,1]){for(let t=0;t<3;t++){const n=e*(7+2*t);i(Pn,n,6.66,67.53,1.69,4.42,.18);for(const s of[-1,1])i(t%2?2643045:4286835,n+s*.369,6.77,67.411,.666,3.84,.075,0,0,0,2),i(yi,n+s*.786,6.69,67.31,.118,4.48,.18);for(const s of[4.76,6.95,8.05,8.73])i(yi,n,s,67.32,1.59,.1,.17);i(Yt,n,8.93,67.26,1.86,.125,.28)}for(let t=-2;t<=2;t++){const n=e*16+t*1.57;i(3496557,n,6.8,68.384,1.24,2.64,.033,0,0,0,2),i(yi,n,8.17,68.18,1.54,.15,.42),i(yi,n,5.47,68.18,1.54,.15,.42)}for(let t=0;t<5;t++)i(7810601,e*16,9.8+t*.29,68.16+t*.44,9.82-t*1.39,.1,.18);for(const t of[e*9.72,e*18.85]){i(9388081,t,10.62,71,.87,2.74,.93);for(const n of[11.58,11.94])i(16766109,t,n,71,1.12,.13,1.14);for(const n of[-1,1])i(7812138,t+n*.23,12.19,71,.31,.43,.43)}for(let t=0;t<4;t++){const n=e*(12.4+2.4*t);i(Pn,n,9.15,67.27,.22,1.14,.22),i(Yt,n,9.68,67.27,.34,.12,.36)}for(let t=0;t<21;t++){const n=e*16+(t-10)*.434;i(t%2?yi:1336403,n,8.53,67.46,.435,.094,1.81,-.34),i(t%2?yi:1336403,n,8.12,66.61,.435,.235,.09)}for(let t=0;t<6;t++){const n=e*(1+t*1.9);i(Pn,n,4.03,66.24,.23,.24,.58),i(Yt,n,3.65,66.62,.144,1.1,.14,-.82)}}for(const e of[-1,1]){i(10369321,0,10.93,71+e*1.78,23.81,.15,3.82,e*.35);for(let t=-11;t<=11;t++)i(12672576,t,11.02,71+e*1.78,.073,.085,3.8,e*.35)}i(6826790,0,11.64,71,23.9,.2,.34);for(let e=-10;e<=10;e++){const t=e*1.9;i(6302243,t,3.94,67.34,1.89,.13,.25),i(yi,t,3.74,67.27,.27,.34,.26);for(const n of[-1,1])i(2245196,t+n*.33,3.32,67.453,.54,.61,.04,0,0,0,2)}for(let e=-28;e<=28;e++)i(Pn,e*.38,4.69,65.96,.048,.86,.073,0,0,e%2?.42:-.42);for(const e of[4.28,5.14])i(Yt,0,e,65.93,23.57,.076,.17);for(let e=0;e<60;e++){const t=e*Math.PI/30;i(Yt,1.12*Math.sin(t),12.67+1.12*Math.cos(t),69.19,.126,.085,.075,0,0,-t)}for(const e of[-2.26,2.26])i(Pn,e,12.69,69.3,.24,2.64,.28),i(Yt,e,13.86,69.29,.38,.19,.4)}function wu(i,e){for(let t=12;t<=36;t++){let o=function(a,c,l,u,h,f,d=0,p=0,_=0){i(a,s*c+r*p,l,34+r*c-s*p,u,h,f,d,n,_)};const n=e*t*Math.PI/48,s=Math.sin(n),r=Math.cos(n);o(5343096,39.7,7.577,.085,.105,7.47,.14),o(Pn,36,7.25,2.44,.11,.15);for(const a of[-1,1])o(Yt,35.86,7.645,.09,.62,.109,0,a*.64,a*.86)}}function ty(i,e,t,n){for(let c=0;c<96;c++){const l=c*Math.PI/48,u=Math.sin(l),h=Math.cos(l),f=(d,p,_,g,m,x)=>{const M=i(d,u*p,_,34+h*p,g,m,x);return M.rotation.order="YXZ",M.rotation.y=l,M};if(Math.abs(h)<.72&&(f(1201478,39.7,7.35,2.87,.24,7.45).rotation.x=.14,f(c%3===0?3376244:1201478,39.7,7.48,2.87,.1,7.45).rotation.x=.14,f(16772555,36,7.68,2.43,.56,.21),f(13801278,35.95,7.97,2.43,.12,.36),f(1201478,35.85,7.5,2.41,.11,.11),f(13801278,36.74,2.05,2.52,.1,.23),f(16772555,41.6,4.26,2.9,4.72,.23),f(2374727,41.38,5.34,2.43,1.62,.18),c%3===0)){f(16772555,36.6,4.7,.15,5.8,.15),f(1201478,36.6,6.98,.37,.41,.34),f(13801278,36.6,7.22,.57,.11,.51);for(const d of[-1,1]){const p=f(16772555,36.5,6.83,.11,1.72,.12);p.rotation.z=d*.86,p.position.x+=d*.66*h,p.position.z-=d*.66*u}}for(let d=0;d<3;d++){const p=l+d*.028,_=(h<-.78?59:50)+d*8+3*Math.sin(c*17);n([4352827,6589254,3497798][(c+d)%3],Math.sin(p)*_,3+d*1.8,34+Math.cos(p)*_,10,9+5*Math.sin(c*11+d),10,t)}}for(let c=0;c<7;c++)n(13089183,0,2.021,-3-c*.94,40,.005,.024);for(let c=-19;c<=19;c++)n(12431002,c,2.021,-6,.012,.005,6.7);for(const c of[-18,18])i(1201478,c,2.56,-7,1.75,1.05,1.57),i(13801278,c,3.07,-7,1.86,.12,1.68),i(4220983,c,3.74,-7,1.87,1.86,1.79,t),i(6326079,c,4.58,-7,1.28,1.45,1.24,t);for(let c=-16;c<=16;c+=4)i(1201478,c,6.1,-10,.09,5.5,.09),i(13801278,c,8.85,-10,.22,.22,.22,t),n(c%8?15052100:11876900,c+.61,8.37,-10,1.23,.77,.064);e("RIVERSIDE   •   MEMBERS’ END",0,7.63,-9.73,13,1.17);for(const c of[-16,16]){for(const l of[4.5,8.3,8.56,9.2])i(l===8.56?13801278:1201478,c,l,68.07,9.54,.13,1.04);for(let l=-11;l<=11;l++)i(16772555,c+l*.39,4.99,66.82,.077,1.13,.1);i(13801278,c,5.57,66.82,9.35,.1,.15);for(const l of[-4.28,4.28])i(16772555,c+l,6.76,66.96,.24,4.78,.26),i(1201478,c+l,9.01,66.96,.46,.28,.54)}for(const c of[11.54,13.91,14.28])i(13801278,0,c,69.48,4.63,.12,.52);for(const c of[-1.75,1.75])i(1201478,c,12.71,69.39,.19,2.35,.28);i(13801278,0,12.67,69.32,2.23,2.23,.19,t),i(13801278,0,16,71,.15,1.27,.15),i(13801278,0,16.66,71,.41,.41,.41,t)}function Za(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e;let s=9301;const r=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296;t(n.getContext("2d"),r);const o=new Bt(n);return o.wrapS=o.wrapT=ci,o.anisotropy=4,o}function ny(i,e){i.fillStyle="#888",i.fillRect(0,0,512,512);for(let n=0;n<41e3;n++){const s=e()*512,r=e()*512,o=e()*4-2,a=2+e()*8,c=40+Math.floor(174*e());i.fillStyle="rgb("+c+","+c+","+c+")";for(const l of[s,s<3?s+512:s-512])if(!(l<-3||l>515))for(const u of r<a?[r,r+512]:[r])i.beginPath(),i.moveTo(l-1,u),i.lineTo(l+o,u-a),i.lineTo(l+1,u),i.fill(),i.fillStyle="rgba(255,255,255,.25)",i.fillRect(l,u-2,.75,2)}}function iy(i,e){i.fillStyle="#800000",i.fillRect(0,0,2048,320);for(let t=0;t<48e3;t++)i.fillStyle=e()<.5?"#ff00005c":"#00000068",i.fillRect(e()*2048,e()*320,1+e()*6,.5+e()*1.8);i.globalCompositeOperation="lighter";for(let t=0;t<2;t++){i.save(),t&&(i.translate(2048,320),i.rotate(Math.PI));for(let n=0;n<150;n++){const s=226+(e()+e()-1)*147,r=160+(e()+e()-1)*114;i.save(),i.translate(s,r),i.rotate((e()-.5)*2.4),i.fillStyle="#002500";for(let o=0;o<7;o++)i.fillRect(o*3-10,-4+e(),2,7+e()*3);i.restore()}for(let n=0;n<5500;n++){const s=215+(e()+e()-1)*161,r=160+(e()+e()-1)*141;i.fillStyle="#003000",i.fillRect(s,r,1+e()*9,1+e()*3)}for(let n=0;n<32;n++){let s=45+e()*950,r=12+e()*296;i.strokeStyle="#0000db",i.lineWidth=.6+e()*1.3,i.beginPath(),i.moveTo(s,r);for(let o=0;o<10;o++)s+=e()*8,r+=e()*14-7,i.lineTo(s,r),e()<.15&&(i.lineTo(s-3,r+8),i.moveTo(s,r));i.stroke()}i.restore()}}const sy=`
 uniform float wear, stageTwo, storm, wet, shower, seconds, night;
 uniform vec3 sunDir;
 uniform vec2 wind;
 uniform sampler2D cloudMap;
 float band(float d,float radius,float aa){
  return 1.-smoothstep(radius-aa,radius+aa,abs(d));
 }
`,ry=`
 vec2 p=(vMapUv-.5)*vec2(96.,-96.);
 vec2 d=p-vec2(0.,2.);
 float grain=texture2D(map,p*.72).r-.48;
 float shade=texture2D(map,p*.048).r-.48;
 float thatch=texture2D(map,p*vec2(.145,.093)).r-.48;
 float broad=sin(p.x*.47+sin(p.y*.3))*cos(p.y*.54);
 // Two diagonal passes, laid in opposite directions. Filter the transitions
 // in screen space so distant bands stay quiet under a moving camera.
 vec2 aa=max(fwidth(p),vec2(.004));
 vec2 q=abs(p);
 vec2 lane=vec2(p.x+p.y,p.x-p.y)*.707107;
 vec2 cut=cos(lane*.61);
 vec2 blend=max(fwidth(cut),vec2(.085));
 vec2 lay=smoothstep(-blend,blend,cut);
 float mow=dot(lay,vec2(.61,.39));
 // Turn the mower around the oval, concentric with the existing rope.
 float edge=length(d/vec2(32.,30.));
 float border=(1.-edge)*31.;
 float feather=max(.065,fwidth(border));
 float outsidePass=mix(.24,.68,smoothstep(1.7-feather,1.7+feather,border));
 mow=mix(outsidePass,mow,smoothstep(3.4-feather,3.4+feather,border));
 vec3 turf=mix(vec3(.047,.198,.045),vec3(.144,.375,.066),mow);
 turf*=1.+.68*grain+.38*thatch+.36*shade+.046*broad;
 // A clipped green surround, a previously played strip and a greener
 // reserve. The only white crease marks belong to the live wicket.
 float square=band(q.x,6.45,aa.x)*band(q.y,12.45,aa.y);
 float inner=band(q.x,6.09,aa.x)*band(q.y,12.09,aa.y);
 float wicket=band(q.x-3.76,1.69,aa.x)*band(q.y,11.49,aa.y);
 float oldEnds=band(q.x-3.76+.29*sin(p.y),.74,.66)*band(q.y-9.15,1.02,.82);
 oldEnds*=clamp(.57+1.6*thatch+.85*grain+1.4*shade,0.,1.);
 vec3 used=mix(vec3(.425,.325,.145),vec3(.275,.184,.072),oldEnds);
 vec3 reserve=mix(vec3(.191,.309,.076),vec3(.297,.332,.11),.5+.5*broad);
 vec3 apron=mix(vec3(.101,.233,.058),vec3(.204,.324,.093),inner);
 apron=mix(apron,p.x<0.?used:reserve,wicket);
 apron*=1.+grain*.55+thatch*.48+shade*.39+.043*sin(p.x*8.)+.043*broad;
 turf=mix(turf,apron,square);
 // Match the animated bowler's approach and the keeper's patch behind
 // the far stumps. Use completed-ball wear, never wall-clock time.
 float approach=band(p.x-.54,.37,.32)*band(p.y-14.1,2.55,1.);
 float keeper=band(p.x,.51,.37)*band(p.y+11.94,.51,.43);
 float scuff=clamp(.59+1.8*thatch+1.6*shade+.62*grain,0.,1.);
 turf=mix(turf,vec3(.39,.277,.102),wear*scuff*(.72*approach+.56*keeper));
 // Straight sides and two semicircular ends around the stumps.
 float ring=length(vec2(p.x,max(q.y-10.,0.)))-14.;
 float perimeter=q.y<10.?q.y:10.+14.*atan(q.y-10.,max(q.x,.001));
 float chalk=band(ring,.06,max(.008,fwidth(ring)))*smoothstep(.26,.52,cos(perimeter*3.98));
 float line=band(edge-.993,.0017,max(.0002,fwidth(edge)));
 turf*=1.-.20*smoothstep(.999,1.002,edge);
 diffuseColor.rgb=mix(turf,vec3(.94,.925,.765),max(chalk,line)*.94);
`,oy=`
 vec2 p=(vMapUv-.5)*vec2(23.,3.6);
 vec2 q=abs(p),aa=max(fwidth(p),vec2(.002));
 vec3 soil=texture2D(map,vMapUv).rgb;
 float foot=length(vec2((q.x-9.13)*.75,q.y));
 float boots=1.-smoothstep(.2,1.48,foot);
 float track=band(q.y-.73,.21,.19)*(1.-smoothstep(7.,9.9,q.x));
 float bounce=1.-smoothstep(.1,1.85,length(vec2((q.x-4.25)*.54,q.y*1.7)));
 float damage=boots*(.06+.26*wear)+soil.g*(.48+1.18*wear)+soil.b*(.18+.83*wear)+wear*(track*.19+bounce*.18);
 vec3 loam=mix(vec3(.72,.513,.25),vec3(.36,.20,.078),clamp(damage,0.,1.));
 loam*=1.+(soil.r-.5)*.5+.032*sin(10.*p.y)+.029*cos(4.*p.x-3.*p.y);
 float popping=band(q.x-8.78,.034,aa.x);
 float bowling=band(q.x-10.,.031,aa.x)*band(q.y,1.32,aa.y);
 float returns=band(q.y-1.32,.03,aa.y)*smoothstep(8.74-aa.x,8.74+aa.x,q.x);
 float chalk=max(popping,max(bowling,returns));
 diffuseColor.rgb=mix(loam,vec3(.99,.963,.844),chalk*(1.-min(.65,soil.g*wear)));
`;function ay(i){const e={value:0},t={};function n(c,l){c.map=l?Za(2048,320,iy):Za(512,512,ny),c.customProgramCacheKey=()=>l?"clay-v3":"grass-v3",c.onBeforeCompile=u=>{Object.assign(u.uniforms,t,{wear:e}),u.fragmentShader=sy+u.fragmentShader.replace("#include <map_fragment>",`{
      ${l?oy:ry}
      if(stageTwo>.5){
       vec2 field=${l?"vec2(-p.y,-p.x)":"p"}+vec2(0.,32.);
       vec2 uvCloud=(field+sunDir.xz*32./max(.15,sunDir.y))/148.+wind;
       float shadeMask=smoothstep(.43,.71,texture2D(cloudMap,uvCloud).r);
       diffuseColor.rgb*=1.-.27*shadeMask*(1.-storm)*(1.-night);
       vec2 poolUV=field/20.;
       float pools=smoothstep(.56,.78,texture2D(cloudMap,poolUV).r);
       float damp=${l?"0.0":"wet"}*(.53+.47*pools);
       diffuseColor.rgb*=1.-damp*vec3(.43,.32,.19);
       float glint=pow(1.-abs(dot(normalize(vViewPosition),normalize(vNormal))),3.);
       diffuseColor.rgb+=vec3(.085,.155,.20)*damp*(.15+glint)*pools;
       if(shower>.5){
        vec2 cell=field*2.4;
        float cycle=fract(seconds*2.3+dot(floor(cell),vec2(.329,.743)));
        float ripple=band(length(fract(cell)-.5)-.42*cycle,.019,.018);
        diffuseColor.rgb+=.14*ripple*pools*(1.-cycle)*(1.-smoothstep(5.,23.,length(vViewPosition)));
       }
      }
     }`).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      ${l?"":"if(stageTwo>.5)roughnessFactor=mix(roughnessFactor,.39,wet);"}`)}}const s=[];for(let c=0;c<96;c++){const l=c*Math.PI/48;s.push(new L(32*Math.sin(l),.065,34+30*Math.cos(l)))}const r=new Nr(new Ko(s,!0),576,.072,8,!0),o=Za(256,64,c=>{c.fillStyle="#fffbea",c.fillRect(0,0,256,64),c.fillStyle="#156453",c.fillRect(0,0,22,64),c.fillRect(29,0,6,64),c.strokeStyle="#492d1640",c.lineWidth=2;for(let l=-48;l<256;l+=8)c.beginPath(),c.moveTo(l,0),c.lineTo(l+48,64),c.stroke()});o.colorSpace=ut,o.repeat.x=96;const a=new He(r,new et({color:16775130,roughness:.91,map:o}));return a.receiveShadow=!0,i.add(a),{enhance:n,weather:c=>Object.assign(t,c),setWear(c){e.value=Math.min(1,Math.sqrt(c/600))}}}function cy(i){let e=1892;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function n(r,o,a,c,l,u){const h=document.createElement("canvas");h.width=r,h.height=o;const f=h.getContext("2d");u(f);const d=f.getImageData(0,0,r,o);for(let g=0;g<d.data.length;g+=4){const m=24*(t()-.5);for(let x=0;x<3;x++)d.data[g+x]+=m}f.putImageData(d,0,0);const p=new Bt(h);p.colorSpace=ut,p.anisotropy=8;const _=new He(new Rt(a,c),new et({map:p,roughness:.97}));_.rotation.x=-Math.PI/2,a!==c&&_.rotateOnWorldAxis(new L(0,1,0),Math.PI/2),_.position.set(0,l,32),_.receiveShadow=!0,i.add(_)}const s=new He(new Rt(420,420),new et({color:5539138}));s.rotation.x=-Math.PI/2,s.position.y=-.11,i.add(s),n(1536,1536,96,96,-.009,r=>{r.fillStyle="#579745",r.fillRect(0,0,1536,1536);for(let o=0;o<24;o++)r.fillStyle="#d0eb7336",r.fillRect(o*128+32,0,64,1536),r.fillStyle="#fff79813",r.fillRect(0,o*128,1536,64);for(let o=0;o<5e4;o++)r.fillStyle=o%2?"#b1cb662b":"#144e2824",r.fillRect(t()*1536,t()*1536,.7,1+t()*3);for(let o=0;o<7;o++)r.beginPath(),r.ellipse(768,800,497-o*10,465-o*10,0,0,2*Math.PI),r.lineWidth=o===0?4:10,r.strokeStyle=o===0?"#fbf3cb":"#163f2226",r.stroke();r.save(),r.translate(768,768),r.rotate(-Math.PI/2),r.translate(-768,-768),r.fillStyle="#c4ab5266",r.fillRect(566,680,404,176);for(const o of[685,799])r.fillStyle="#ffe8a634",r.fillRect(583,o,370,52);r.beginPath(),r.ellipse(768,768,383,273,0,0,2*Math.PI),r.setLineDash([4,19]),r.lineWidth=2,r.strokeStyle="#fffbe8d9",r.stroke(),r.restore()}),n(2048,320,23,3.6,.028,r=>{r.fillStyle="#ddb678",r.fillRect(0,0,2048,320);for(let o=0;o<18e3;o++)r.fillStyle=o%2?"#8c59341c":"#fff4b834",r.fillRect(t()*2048,t()*320,t()*10,t()*2);for(const o of[0,1]){r.save(),o&&(r.translate(2048,320),r.rotate(Math.PI));for(let a=0;a<1100;a++){const c=199+(t()+t()-1)*158,l=160+(t()+t()-1)*143;r.fillStyle=a%3?"#89553221":"#fff3bb1e",r.beginPath(),r.ellipse(c,l,2+t()*11,t()*4,t()-.5,0,7),r.fill()}r.fillStyle="#fffbee",r.fillRect(229,0,7,320),r.fillRect(131,43,6,234);for(const a of[43,271])r.fillRect(0,a,235,5);for(let a=0;a<13;a++){let c=t()*780,l=t()*320;r.strokeStyle="#77512c77",r.lineWidth=.9,r.beginPath(),r.moveTo(c,l);for(let u=0;u<7;u++)r.lineTo(c+=t()*9,l+=t()*15-7);r.stroke()}r.restore()}})}function ly(){const i=new $e,e=[];cy(i);for(let n=0;n<96;n++){const s=n*Math.PI/48;e.push(new Mt(2.13,.1,.1).rotateY(s).translate(32*Math.sin(s),.06,34+30*Math.cos(s)))}const t=new He(yt(e),new et({color:16773068,roughness:.78}));return t.receiveShadow=t.castShadow=!0,i.add(t),i}function hy(i){const e=new $e;i.add(e);let t;const n=ay(e),s=new He(new Rt(420,420),new et({color:5539138}));s.rotation.x=-Math.PI/2,s.position.y=-.11,e.add(s);for(const[r,o,a,c]of[[96,96,-.009,!1],[23,3.6,.028,!0]]){const l=new et({roughness:.97});n.enhance(l,c);const u=new He(new Rt(r,o),l);u.rotation.x=-Math.PI/2,c&&u.rotateOnWorldAxis(new L(0,1,0),Math.PI/2),u.position.set(0,a,32),u.receiveShadow=!0,e.add(u)}return{...n,select(r){!r&&!t&&(t=ly(),i.add(t)),t&&(t.visible=!r),e.visible=r}}}function uy(i,e,t,n,s,r){for(const y of[-4.56,4.56]){for(let E=0;E<15;E++)e(E%3===0?15191703:13483173,y,.065+E*.134,3.31-E*.414,1.15,.137,.415);for(let E=0;E<6;E++)e(2111819,y+.54,.48+E*.399,3.32-1.24*E,.048,.89,.048);e(1461312,y+.54,1.884,.22,.068,.067,6.55).rotation.x=.312}for(const y of[-1,1]){const E=y*16;e(16773068,E,5,71,9,8,5),e(11553335,E,9.5,71,10,.57,6);for(let A=-2;A<=2;A++)e(2111819,E+A*1.57,6.8,68.44,1.27,2.69,.11),e(16773068,E+A*1.57,6.8,68.35,.073,2.69,.1),e(16773068,E+A*1.57,7,68.34,1.28,.073,.13)}e(16773068,0,5,71,23,9,6),e(11553335,0,9.9,71,24,.77,7),e(1461312,0,10.9,71,6,1.33,5),e(16773068,0,12.65,71,4,2.54,3),e(11553335,0,14.1,71,4.62,.43,3.61);for(let y=-11;y<=11;y+=2)e(1461312,y,6.43,67.82,1.61,4.8,.23),e(16773068,y-.83,6.4,67.41,.22,5.4,.34);e(16773068,0,4.2,67,23.5,.35,2.47),e(1461312,0,5.12,66.05,23.5,.08,.11);for(let y=-30;y<=30;y++)e(16773068,y*.38,4.69,66.05,.11,.85,.11);for(let y=-10;y<=10;y++){const E=y*1.9;e(y%2?9518893:10570550,E,2.03,67.79,1.9,4.03,.4),e(1461312,E,2.32,67.53,1.28,2.87,.12),e(16773068,E,3.77,67.41,1.54,.13,.24),e(16773068,E,2.32,67.43,.084,2.87,.09),e(16773068,E,2.91,67.43,1.3,.08,.09),e(16773068,E+.91,2.26,67.49,.17,3.64,.24)}for(const y of[-1,1]){for(let E=0;E<5;E++)e(E%2?11553335:9778979,y*16,9.93+E*.29,71,9.7-E*1.39,.32,5.6-E*.88);for(let E=0;E<3;E++)e(16773068,y*(6.95+E*1.93),6.63,67.59,.074,4.12,.13);e(1461312,y*15.95,4.24,67.6,9.25,.26,1.92)}for(let y=0;y<5;y++)e(11553335,0,14.4+y*.27,71,4.6-y*.8,.31,3.65-y*.61);e(2111819,0,12.67,69.39,2.34,2.34,.24,r),e(16773068,0,12.67,69.25,2.06,2.06,.16,r);for(let y=0;y<12;y++){const E=y*Math.PI/6;e(2111819,.86*Math.sin(E),12.67+.86*Math.cos(E),69.14,.071,.164,.054).rotation.z=-E}const u=n(i,0,12.67,69.075),h=n(i,0,12.67,69.006);s(u,2111819,0,.27,0,.134,.64,.045),s(h,2111819,0,.38,0,.085,.88,.046),s(h,11553335,0,0,-.04,.2,.2,.085,r);function f(y){const E=660+y;u.rotation.z=E*Math.PI/360,h.rotation.z=E*Math.PI/30}f(-2);const d=t("RIVERSIDE   •   1892",0,9.35,67.36,15,1.14);d.rotation.y=Math.PI;for(const[y,E]of["SILLY MID ODDS","MIND THE GULLS","BEEFY’S","THE TWELFTH MAN","HOWZAT!","FINE LEG"].entries()){const A=(y-2.5)*.32,b=t(E,36.4*Math.sin(A),1.15,34+36.4*Math.cos(A),10.8,1.56,["#983933","#204b66","#166057"][y%3]);b.rotation.y=A+Math.PI}const p=document.createElement("canvas");p.width=1024,p.height=384;const _=new Bt(p);_.colorSpace=ut,_.anisotropy=4;const g=new He(new Rt(11,4.125),new kt({map:_}));g.position.set(0,6.69,66.66),g.rotation.y=Math.PI,i.add(g);const m=p.getContext("2d");let x="";function M(y,E=""){const A=y?y.team.toUpperCase()+"   "+y.runs+" – "+y.wickets:"HOWZAT!",b=y?"OVERS  "+Math.floor(y.balls/6)+"."+y.balls%6+"     "+(y.target?"TARGET  "+y.target:"FIRST INNINGS"):"JB & MIKE AT THE CRICKET";x!==A+b+E&&(x=A+b+E,m.fillStyle="#0e312a",m.fillRect(0,0,1024,384),m.strokeStyle="#f3c764",m.lineWidth=7,m.strokeRect(10,10,1004,364),m.textAlign="center",m.fillStyle="#fffbdd",m.font="bold 105px Georgia",m.fillText(A,512,E?139:181,953),m.fillStyle="#ffd072",m.font="bold 54px monospace",m.fillText(b,512,E?230:300,931),E&&(m.fillStyle="#a9f6da",m.fillText(E.toUpperCase(),512,323,930)),_.needsUpdate=!0)}M();const v=[];for(let y=0;y<7;y++){const E=n(i,y*23-66,14+y%3*3,85);for(let A=-2;A<=2;A++)s(E,16777215,A*3.43,1.3*Math.cos(A),0,8,5.5-Math.abs(A),5,r);v.push(E)}const w=s(i,11553335,1.44,16.83,71,2.94,1.43,.055);return e(2111819,0,16.34,71,.092,2.8,.092),{label:d,score:M,clock:f,showBackdrop(y){g.visible=y,w.visible=y;for(const E of v)E.visible=y},animate(y){v.forEach((E,A)=>E.position.x=(A*23+y*.37)%161-80),w.rotation.x=.15*Math.sin(y*3)}}}function fy(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"white"),t.addColorStop(.48,"rgba(255,255,255,.48)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Bt(i)}function dy(i,e){const t=i.material,n=t.clone();n.color.setHex(13635875),n.emissive.setHex(6619147),n.roughness=.32;const s=new et({color:16772561,roughness:.69}),r=[];for(const a of[-1,1]){r.push(new ui(.499,.012,6,40).translate(0,0,a*.038));for(let c=0;c<32;c++){const l=c*Math.PI/16;r.push(new Mt(.017,.024,.067).rotateX(a*.48).translate(.493,0,a*.083).rotateZ(l))}}const o=new He(yt(r),s);return o.rotation.copy(e.rotation),i.add(o),a=>{i.material=a?n:t,o.visible=a,e.visible=!a}}function py(i,e){const t=new et({color:15910532,roughness:.59}),n=new et({color:479303}),s=[],r=new At(.029,.031,.824,10),o=yt([.27,.63,.73].map(l=>new At(.032,.032,l===.27?.28:.04,10).translate(0,l,0)));for(const l of[-10,10])for(const u of[-.13,0,.13]){const h=new $e;h.position.set(l,.03,32+u);const f=new He(r,t);f.position.y=.412,f.castShadow=!0;const d=new He(o,n);h.add(f,d),i.add(h),l===10&&s.push(h)}const a=new ns([[0,-.5],[.132,-.5],[.132,-.3],[.22,-.26],[.22,.26],[.132,.3],[.132,.5],[0,.5]].map(([l,u])=>new Me(l,u)),12);a.rotateX(Math.PI/2).scale(.157,.157,.165);const c=e.map(()=>{const l=new He(a,t);return i.add(l),l});return l=>{const u=l>0&&l<.58?.16*Math.sin(31*l)*Math.exp(-6*l):0;for(let h=0;h<3;h++)s[h].rotation.z=-u*(h===1?1:.42);for(let h=0;h<c.length;h++)c[h].position.copy(e[h].position),c[h].quaternion.copy(e[h].quaternion)}}function my(i,e,t,n,s){const r=new $e;i.add(r);const o=dy(e,t),a=py(r,n),c=fy(),l=new He(new Rt,new kt({map:c,color:3151886,transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,r.add(l);function u(x){const M=new Ku(new fl({map:c,color:x,transparent:!0,depthWrite:!1}));return r.add(M),M}const h=u(16768673),f=u(16773052),d=new dn(new Zo(.019,0),new kt({color:14265452}),10);d.frustumCulled=!1,r.add(d);const p=new rt,_=ze.lerp(s.x,8.8,.75);function g(x,M,v,w,y,E){a(y?x-E:0);const A=M!=="waiting"&&x>=2,b=e.position;if(l.visible=A&&e.visible&&b.y<4.5&&x<6.94,l.visible){const D=Math.abs(b.x)<11.5&&Math.abs(b.z-32)<1.8;l.position.set(b.x,D?.036:.005,b.z),l.scale.setScalar(.43+b.y*.25),l.material.opacity=.68/(1+b.y)}const S=(x-3.05)/.48;if(h.visible=d.visible=A&&S>=0&&S<1,h.visible){const D=ze.lerp(s.z,32+v,.75);h.position.set(_+.27*S,.11+S*.24,D),h.scale.set(.33+1.08*S,.2+.51*S,1),h.material.opacity=.7*(1-S)**2;for(let F=0;F<10;F++){const X=F*2.4;p.position.set(_+(.33+.39*Math.cos(X))*S,.064+(1+F%4*.33)*S*(1-S),D+.47*Math.sin(X)*S),p.scale.setScalar(1.6*(1-S)),p.updateMatrix(),d.setMatrixAt(F,p.matrix)}d.instanceMatrix.needsUpdate=!0}const R=(x-3.4)/.21;f.visible=A&&!w&&R>=0&&R<1,f.visible&&(f.position.set(8.8,.5,32),f.scale.setScalar(.45+R*.56),f.material.opacity=.85*(1-R)**2)}function m(x){r.visible=x,o(x);for(const M of n)M.visible=!x}return g(0,"waiting",0,!0,!1,0),{update:g,select:m}}const Ln=1322825,Wn=16775395,Ci=16759872,Vo=1141084,$a=new Map;function Eu(i,e){if($a.has(i))return $a.get(i);const t=[];function n(a,c){c.index&&(c=c.toNonIndexed()),c.deleteAttribute("uv");const l=new Ce(a),u=new Float32Array(c.attributes.position.count*3);for(let h=0;h<u.length;h+=3)l.toArray(u,h);c.setAttribute("color",new Tt(u,3)),t.push(c)}function s(a,c,l,u,h,f,d,p=.004,_=0){n(a,new Ii(h,f,d,1,p).rotateZ(_).translate(c,l,u))}function r(a,c,l){const u=new Ko(c.map(h=>new L(...h)));n(a,new Nr(u,12,l,6))}e(n,s,r);const o=yt(t);return $a.set(i,o),o}function gy(i,e){const t=(n,s,r,o)=>i(n,new At(s,s,o,14).translate(0,r,0));t(Vo,.031,.016,.481),t(Ln,.036,.252,.014),t(Ci,.037,.243,.005);for(let n=0;n<8;n++)t(n===7?Ci:Wn,.032,.136+n*.015,.006);e(16109715,0,-.545,0,.194,.699,.091,.015),e(16176798,0,-.198,0,.186,.064,.083,.031);for(const n of[-1,1])i(15119472,new Ii(.104,.65,.041,1,.012).rotateY(-n*.29).translate(n*.042,-.542,-.044));e(Ln,0,-.896,0,.196,.025,.093,.009);for(const n of[-1,1]){for(let r=-4;r<=4;r++){const o=r*.018;i(r%2?15054710:16638379,new Mt(.0028,.386,.001).rotateZ(.006*Math.sin(r)).translate(o,-.669,n*.046))}const s=n===1?.049:-.078;n<0&&e(Ln,0,-.332,-.059,.154,.228,.038,.009),e(Ln,0,-.332,s,.154,.228,.007);for(let r=0;r<3;r++)e([Ci,Wn,15291446][r],0,-.286-r*.046,s+n*.006,.136,.033,.006,.32);e(Vo,0,-.82,.047*n,.145,.032,.004)}}function _y(i,e){for(const t of[-.26,.18])i(Ln,new At(1,1,.088,18).scale(.116,1,.125).translate(0,t,.004));e(14014925,0,-.045,.093,.22,.87,.108,.042);for(let t=-3;t<=3;t++){const n=.032*t;e(Wn,n,-.076,.154-t*t*.003,.03,.625,.05,.014)}e(Ln,0,.263,.139,.243,.113,.074,.029),e(Wn,0,.364,.122,.238,.194,.108,.043);for(let t=-1;t<=1;t++)e(16776691,t*.073,.369,.171,.07,.144,.032,.015);e(Ci,0,.266,.179,.063,.045,.008),e(Ln,0,-.409,.111,.224,.055,.104,.023),e(Wn,0,-.451,.115,.219,.047,.094,.016)}function xy(i){return(e,t,n)=>{t(Wn,i*.029,0,-.038,.115,.142,.088,.034),t(Ln,i*.063,0,-.054,.071,.149,.087,.025,-i*.1),t(Ci,i*.046,0,-.051,.012,.15,.092,.005,-i*.1);for(let s=0;s<4;s++){const r=(s-1.5)*.037;n(s===0?14804958:Wn,[[i*.067,r,-.017],[i*.054,r,.035],[i*.014,r,.057],[-i*.037,r,.048],[-i*.052,r,.003]],.018)}t(Wn,-i*.055,.022,.029,.046,.105,.064,.022,-i*.53)}}function vy(i){return(e,t,n)=>{const s=(r,o,a,c,l,u,h,f,d=0)=>e(r,new Ii(l,u,h,2,f).rotateZ(i*d).translate(i*o,a,c).rotateY(-i*.38));s(Vo,.026,0,-.018,.165,.184,.093,.042),s(Ln,.032,.089,-.029,.175,.072,.111,.021),s(Ci,.032,.066,-.029,.177,.012,.114,.005),s(1194560,.023,-.003,.026,.143,.11,.024,.012);for(let r=0;r<4;r++){const o=(r-1)*.043,a=[.115,.135,.126,.099][r];s(Wn,o,-.043-a/2,.014,.042,a,.071,.02,(r-1)*.06),s(Vo,o,-.044-a*.72,.047,.036,.041,.017,.008)}s(Wn,-.027,.009,.043,.052,.112,.067,.025,.62),n(Ci,[[i*.087,.019,.076],[i*.023,.03,.052],[-i*.033,.015,.043]],.005)}}function yy(i){return(e,t,n)=>{if(i){for(const s of[.228,.252])e(15382347,new ui(.315,.007,6,36).rotateX(Math.PI/2).scale(1,1,.94).translate(0,s,0));return}for(const s of[-1,1]){for(let r=0;r<3;r++)e(Ln,new nn(.016,8,6).scale(.5,1,1.3).translate(s*.341,.083,.039-.045*r));n(10135215,[[s*.309,-.029,.091],[s*.246,-.099,.25],[s*.137,-.244,.303]],.012),n(Ln,[[s*.283,.169,.115],[s*.236,.178,.288],[0,.168,.428]],.012),e(Ci,new nn(.021,8,6).translate(s*.336,-.036,.083))}}}function My(i,e){const t=i.clone();return t.roughness=.91,t.customProgramCacheKey=()=>e?"official-kit":"match-kit",t.onBeforeCompile=n=>{n.vertexShader=`varying vec3 jersey;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
jersey=position;`),n.fragmentShader=`varying vec3 jersey;
`+n.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float panel=abs(jersey.x)+.12*jersey.y;
   float stripe=jersey.y-.39*abs(jersey.x);
   float aa=max(.002,fwidth(stripe));
   vec3 edge=${e?"vec3(.021,.052,.092)":"vec3(1.,.63,.084)"};
   diffuseColor.rgb*=1.-.32*smoothstep(.218,.232,panel);
   diffuseColor.rgb=mix(diffuseColor.rgb,edge,.85*(1.-smoothstep(.012,.012+aa,abs(stripe-.255))));
   diffuseColor.rgb=mix(diffuseColor.rgb,edge,.55*(1.-smoothstep(.005,.005+aa,abs(stripe-.21))));
   diffuseColor.rgb*=1.+.056*sin(jersey.x*370.)*(1.-smoothstep(.003,.014,fwidth(jersey.x)));
  `)},t}function by({blade:i,limbs:e,jersey:t,head:n,official:s,keeper:r}){const o=[];function a(h,f,d){o.push([h,h.geometry,Eu(f,d)])}i&&a(i,"willow",gy);for(const{s:h,pad:f,glove:d}of e)f&&(a(f,"guards",_y),a(d,"glove"+r+h,r?vy(h):xy(h)));const c=t.material,l=My(c,s),u=i||s?new He(Eu(s?"hat":"helmet",yy(s)),new et({vertexColors:!0,roughness:.31})):null;return h=>{t.material=h?l:c,h&&l.color.copy(c.color);for(const[f,d,p]of o)f.geometry=h?p:d;if(r)for(const{s:f,glove:d}of e){const p=h?ze.smoothstep(d.position.y,1.13,1.94):0;d.rotation.z=f*Math.PI*p}u&&(u.parent!==n.children[0]&&n.children[0].add(u),u.visible=h&&(s||i.visible))}}function Hy(i){return i.find(e=>e.role==="batter")??i[0]}function Vy(i,e,t){const n=i.innings[e],s=n.xi,r=i.innings[1-e].xi,o=r.find(c=>c.role==="keeper")??r[0],a=r.find(c=>c!==o&&c.name===((t==null?void 0:t.bowler)??n.currentBowler))??r.find(c=>c!==o);return{striker:s.find(c=>c.name===(t==null?void 0:t.batter))??s[n.striker],partner:s.find(c=>c.name===(t==null?void 0:t.partner))??s[n.nonStriker],bowler:a,keeper:o,fielders:r.filter(c=>c!==a&&c!==o)}}const Sy={England:"#304f88",Australia:"#356346",India:"#35458e","New Zealand":"#333842",Pakistan:"#35764e","South Africa":"#527b36","Sri Lanka":"#335fc3","West Indies":"#843752",Bangladesh:"#20835d",Afghanistan:"#2d71a9",Ireland:"#4d8251",Zimbabwe:"#b84241"},Tu=["#eab28d","#cd946c","#b47c55","#956044","#754735","#59382d"];function wy(i){let e=2166136261;for(const t of i.name)e=Math.imul(e^t.charCodeAt(0),16777619);return{cap:Sy[i.nation],skin:Tu[(e>>>0)%Tu.length]}}const zn=16775139,Bn=1583937,Ja=16102979,Ey=new L(0,1,0),Jc=new nn(.5,16,10),Ti=new Mt,Ts=new et({vertexColors:!0,roughness:.76}),Mi=(...i)=>new L(...i);function cn(i,e,t=Ts){const n=[];function s(o,a,c,l,u,h,f,d=Jc,p=0){const _=d.clone().scale(u,h,f).rotateZ(p).translate(a,c,l);_.deleteAttribute("uv");const g=new Float32Array(3*_.attributes.position.count),m=new Ce(o);for(let x=0;x<g.length;x+=3)m.toArray(g,x);_.setAttribute("color",new Tt(g,3)),n.push(_)}e(s);const r=new He(yt(n),t);return r.castShadow=r.receiveShadow=!0,i.add(r),r}function ar(i,e,t){i.position.lerpVectors(e,t,.5),i.scale.y=e.distanceTo(t)+.085,i.quaternion.setFromUnitVectors(Ey,Mi().subVectors(t,e).normalize())}function Ty(i){return cn(i,t=>{t(2252887,0,.016,0,.061,.481,.061,new At(.5,.5,1,12));for(let n=0;n<9;n++)t(zn,0,.141+n*.012,0,.064,.005,.064,new At(.5,.5,1,12));t(16241814,0,-.545,0,.194,.699,.091,Ti),t(16769704,0,-.192,0,.194,.128,.092),t(14194254,0,-.528,-.047,.077,.68,.076);for(const n of[-1,1])t(12139823,0,-.341,n*.047,.158,.214,.005,Ti),t(zn,0,-.357,n*.051,.162,.036,.005,Ti,.36);t(1657929,0,-.896,0,.196,.025,.093,Ti)})}const Qa=[18,5,22,12,2,15,8,0,6,16,11,21,19,9];function Ay(i,e,t,n){const s=e<2,r=e===3,o=e===4,a=new $e;i.add(a),a.position.set(t,0,n);const c=a.position.clone(),l=new $e;a.add(l);const u=Ts.clone(),h=Ts.clone(),f=o?"umpire":s?"helmet":"cap";let d="",p=Qa[e],_,g;function m(S){const R=l.children[0];R&&(l.remove(R),R.geometry.dispose());const D=yv(p,_,g,S);D.castShadow=D.receiveShadow=!0,D.scale.setScalar(.897),l.add(D)}function x(S){const R=S?S.nation+"-"+S.name:"preview";if(R===d)return;d=R;const D=S?wy(S):{cap:o?zn:s?2573694:2318405,skin:[14259302,9852725,15051377,9983800,13142361][e%5]};if(S){let F=0;for(const X of S.name)F=31*F+X.charCodeAt(0)>>>0;p=Qa[F%Qa.length]}_=new Ce(D.skin),g=new Ce(D.cap),h.color.copy(_),u.color.copy(g),m(f)}x();const M=new $e;a.add(M);const v=cn(M,S=>{const R=[[.186,-.06],[.228,.028],[.214,.21],[.272,.451],[.254,.512],[.107,.59]];S(16777215,0,0,0,1,1,.765,new ns(R.map(D=>new Me(...D)),24))},u);cn(M,S=>{S(Bn,0,.006,0,.466,.077,.368),S(Ja,0,.005,.184,.085,.052,.012,Ti);for(const R of[-1,1])S(o?Bn:zn,R*.077,.52,.142,.092,.165,.057,Jc,-R*.62),S(o?Bn:Ja,R*.214,.504,0,.143,.058,.28,Jc,-R*.31);for(let R=0;R<3;R++)S(o?Bn:zn,0,.451-R*.042,.214-R*.009,.02,.02,.018);S(o?Bn:Ja,-.128,.39,.17,.077,.091,.032),S(zn,-.128,.402,.19,.044,.015,.007,Ti)}),cn(M,S=>S(16777215,0,.595,0,.191,.208,.184),h);const w=s?Ty(a):null,y=[-1,1].map(S=>{const R=cn(a,j=>j(16777215,0,0,0,.187,1,.19),u),D=cn(a,j=>j(16777215,0,0,0,.135,1,.139),h),F=cn(a,j=>{const oe=r?.211:.146;if(j(16777215,0,0,0,oe,.161,.144),j(16777215,-.056*S,.026,.049,.061,.104,.071),s||r){for(let W=-1.5;W<=1.5;W++)j(zn,W*oe*.22,.003,.048,.049,.148,.067);j(Bn,0,.057,0,oe*1.07,.049,.149)}},s||r?Ts:h),X=o&&S===1?cn(a,j=>j(16777215,0,.097,0,.053,.173,.055),h):null,B=s?cn(a,j=>j(16777215,0,0,0,.142,.168,.14),h):null;B&&(B.visible=!1);const U=cn(a,j=>j(o?Bn:16777215,0,0,0,.216,1,.238),o?Ts:u),K=cn(a,j=>j(o?Bn:16777215,0,0,0,.19,1,.207),o?Ts:u),I=s||r?cn(a,j=>{j(zn,0,0,.091,.231,1,.136);for(let oe=-2;oe<=2;oe++)j(15196108,oe*.04,0,.15,.032,.86,.031);j(zn,0,.319,.114,.237,.302,.119),j(Bn,0,.312,.176,.082,.061,.016,Ti)}):null,ee=cn(a,j=>{j(zn,0,.105,.04,.213,.188,.39),j(Bn,0,.046,.05,.214,.063,.389);for(let oe=0;oe<3;oe++)j(12174030,0,.185-oe*.008,.06+.029*oe,.091,.012,.02,Ti)});return{s:S,upper:R,lower:D,glove:F,finger:X,bare:B,leg:U,shin:K,pad:I,shoe:ee}});function E({height:S=.924,lean:R=0,turn:D=0,nod:F=0,stride:X=0,spread:B=.148,grip:U,reach:K,step:I=0,point:ee=!1}={}){M.position.y=S,M.rotation.x=R,l.position.set(0,S+.828*Math.cos(R),.828*Math.sin(R)),l.rotation.set(F,D,0),w&&U&&(w.position.copy(U.p),w.rotation.set(U.x,0,U.z,"ZXY"));for(const{s:j,leg:oe,shin:W,shoe:ue,pad:Ae,upper:be,lower:J,glove:V,finger:we,bare:Ee}of y){const Q=Mi(.112*j,S,0),pe=Mi(j*B,.122+Math.max(0,j*I)*.26,j*X),Le=Mi().lerpVectors(Q,pe,.49);Le.z+=Math.sqrt(Math.max(.002,.409**2-Q.distanceToSquared(pe)*.25)),Le.x+=j*(.925-S)*.38,ar(oe,Q,Le),ar(W,Le,pe),ue.position.set(pe.x,pe.y-.122,pe.z),ue.rotation.y=j*.15,Ae&&(ar(Ae,pe,Le),Ae.visible=!!U||r);const N=Mi(.253*j,S+.48*Math.cos(R),.48*Math.sin(R)),O=U?Mi(0,j*.086,0).applyQuaternion(w.quaternion).add(w.position):K?K(j):Mi(.293*j,S-.094,.177),Z=Mi().lerpVectors(N,O,.49),$=Math.sqrt(Math.max(0,.338**2-.25*O.distanceToSquared(N)));Z.x+=j*$*.56,Z.z-=$*.54,Z.y-=$*.54,ar(be,N,Z),ar(J,Z,O),V.position.copy(O),Ee&&Ee.position.copy(O),we&&(we.visible=O.y>1.92&&ee,we.position.copy(O)),U?V.quaternion.copy(w.quaternion):V.rotation.set(0,0,0)}}E();function A(S){w&&(w.visible=!S,m(S?"cap":f));for(const{bare:R,glove:D}of y)R&&(R.visible=S,D.visible=!S);E()}const b=by({blade:w,limbs:y,jersey:v,head:l,official:o,keeper:r});return{g:a,home:c,stance:E,dress:x,ceremony:A,selectKit:b}}const Ry=[[9.37,32.22],[-9,33.48],[-17,32.54],[11.68,32],[-11.5,33.5],[13,24],[-5,22],[5,15],[1,47],[-17,39],[20,45],[-21,16],[21,28],[8,54]],st=(...i)=>new L(...i),jt=(i,e,t)=>Math.min(1,Math.max(0,(i-e)/(t-e))),ft=(i,e,t)=>ze.smoothstep(i,e,t),Ao=(i,e,t)=>Math.exp(-(((i-e)/t)**2)),xr=(i,e)=>({stride:.312*Math.sin(i)*e,step:Math.cos(i)*e,height:.919-.035*e*Math.abs(Math.cos(i)),lean:.14*e,reach:t=>st(.308*t,1.01+.086*t*Math.cos(i)*e,.123-.42*t*Math.sin(i)*e)});function Cy(i,e,t,n,s){s&&(i=3.4+(i-3.4)*3.54/2.72);const{g:r,home:o,stance:a}=e,c=n?st(15,0,20):st(3,0,18),l=ft(i,3.48,5.13),u=st(s?10:11.68,0,32),h=Math.atan2(u.x-c.x,u.z-c.z),f=Ao(i,5.13,.225),d=ft(i,5.13,5.68),p=ft(i,5.68,5.95),_=st(.191,.206,.577).lerp(st(.32,1.91,-.219),d).lerp(st(.255,1.62,.545),p),g=st(.191,.206,.577).applyAxisAngle(st(0,1,0),h).add(c),m=st(.255,1.62,.545).applyAxisAngle(st(0,1,0),h).add(c);r.position.lerp(c,l),r.rotation.y=Math.atan2(8.8-o.x,32-o.z)*(1-l)+h*l;const x=xr(i*13,Math.sin(l*Math.PI)),M=ft(i,4.76,5.13)*(1-ft(i,5.95,6.54));if(a({...x,height:x.height-.365*f,lean:.12+.685*f,nod:.32*f,reach:v=>x.reach(v).lerp(v===1?_:st(-.3,1.14,.401),M)}),i<5.13){const v=jt(i,3.4,5.13);t.position.set(8.8,.5,32).lerp(g,v),t.position.y+=2.3*v*(1-v)}else if(i<5.95)t.position.copy(_).applyQuaternion(r.quaternion).add(r.position);else{const v=jt(i,5.95,6.94);if(t.position.copy(m).lerp(s?st(10,.78,32):st(11.68-.492*Math.sin(h),1.12,32-.492*Math.cos(h)),v),t.position.y+=3*v*(1-v),s&&i>6.94){const w=jt(i,6.94,7.92);t.position.add(st(.65*w,-.63*w+.19*Math.sin(w*Math.PI),.66*w))}}return h-Math.PI}function Py(i,e,t){const{g:n,home:s,stance:r}=e,o=s.x>9?1:-1,a=st(s.x+o*2.05,0,s.z+1.4),c=Math.atan2(o,.5),l=ft(i,4.21,5.08),u=ft(i,5.57,6.82),h=l*(1-u),f=ft(i,3.46,4.62),d=1.1*ft(i,4.62,5.47),p=(x,M,v)=>{n.rotation.set(x,c,0,"YXZ"),n.position.copy(s).lerp(a,f),n.position.x+=Math.sin(c)*M,n.position.z+=Math.cos(c)*M,n.position.y=v},_=.14*h+.3*Math.sin(Math.PI*l);p(1.37*h,d,_);const g=xr(i*14,Math.sin(Math.PI*f)),m=st(0,2.016,.176);if(r({...g,lean:.08*(1-h),nod:-.55*h,reach:x=>g.reach(x).lerp(m.clone().add(st(.081*x,0,0)),ft(i,4.15,4.98))}),i>=5.08)t.position.copy(m).applyQuaternion(n.quaternion).add(n.position);else{const x=1.1*ft(5.08,4.62,5.47),M=m.applyEuler(new bn(1.37,c,0,"YXZ")).add(a);M.add(st(Math.sin(c)*x,.14,Math.cos(c)*x));const v=jt(i,3.4,5.08);t.position.set(8.8,.5,32).lerp(M,v),t.position.y+=5.4*v*(1-v)}}function Iy(i,e,t,n,s){const r=st(-2+31*Math.sin(n),t?1.85:.156,32+s*33*Math.cos(n)),o=t?e:1.32*e-.32*e*e;if(i.position.set(8.8,.5,32).lerp(r,o),t)i.position.y+=28*e*(1-e);else{const a=e*3.6,c=a%1;i.position.y=.156+.344*Math.max(0,1-a)+2.7*c*(1-c)*Math.pow(.35,Math.floor(a))}}function Ly(i,e,t){const n=Ry.map(([g,m],x)=>Ay(i,x,g,m)),[,,s,r,o]=n,a=e(i,11736356,0,0,0,.156,.156,.156,t),c=e(a,16772307,0,0,0,1,1,1,new ui(.5,.023,6,24));c.rotation.y=1.2;const l=[-1,1].map(g=>e(i,16036943,10,.865,32+g*.072,.048,.042,.165)),u=g=>{const m=ft(g,1.12,2.81)*2*Math.PI;return st(.28,1.43-.67*Math.cos(m),-.67*Math.sin(m))},h=u(2),f=st(-10.25+h.z,h.y,32.54-h.x),d=my(i,a,c,l,f);let p;function _(g,m,x){if(x&&p!==x){p=x;const O=x.lineup;[O.striker,O.partner,O.bowler,O.keeper,null,...O.fielders].forEach((Z,$)=>{Z&&n[$].dress(Z)})}const M=(x==null?void 0:x.dismissal)==="caught",v=(x==null?void 0:x.dismissal)==="run out",w=m==="wicket",y=w&&!M&&!v,E=y||m==="dot",A=m==="six",b=(x==null?void 0:x.cue)??(w?3.5:5.93),S=w?ft(g,b,b+.46):0,R=m==="dot"?-.383:0,D=m==="run"?(x==null?void 0:x.runs)||1:0,F=x!=null&&x.defender?x.defender===5:(x==null?void 0:x.shot)==="cut",X=(D||v||M)&&g>=3.4?F?5:7:-1;let B=0;const U=jt(g,3.68,6.82)*D,K=v?.35*ft(g,3.62,4.88)-.32*ft(g,5,6.85):1-Math.abs(1-U%2),I=v?g>3.62:!!D&&U>0,ee=v?Math.sin(Math.PI*jt(g,3.62,6.8)):I?Math.min(1,Math.abs(Math.sin(Math.PI*U))*4):0;for(const{g:O,home:Z}of n)O.position.copy(Z),O.rotation.set(0,Math.PI,0);const j=jt(g,0,2),oe=jt(g,2,3.3);s.g.position.x=-17+6.75*j+2.1*oe*(2-oe),s.g.rotation.y=Math.PI/2;const W=xr(g*13.2,m==="waiting"?0:1-ft(g,2.1,3.24)),ue=ft(g,1.02,1.39)*(1-ft(g,2.53,3.13)),Ae=u(g),be=W.reach(1).lerp(Ae,ue);if(s.stance({...W,lean:.11+.24*Ao(g,2.33,.28),turn:-.07,reach:O=>O===1?be:W.reach(O).lerp(st(-.29,1.03+.92*Ao(g,1.48,.25),.26),ue)}),S&&(s.g.rotation.y+=.63*S,s.stance({nod:-.22*S,reach:O=>st(.35*O,.92+1.1*S,.12)})),g<=2)a.position.copy(be).applyQuaternion(s.g.quaternion).add(s.g.position);else if(g<3.4){const O=jt(g,2,3.4);a.position.set(ze.lerp(f.x,8.8,O),O<.75?f.y-(f.y-.113)*(O/.75)**2:.113+1.55*(O-.75),ze.lerp(f.z,32+R,O))}else{const O=jt(g,3.4,6);if(E){const Z=jt(g,3.4,w?3.5:3.65);if(a.position.set(8.8+(w?1.2:2.36)*Z,.5+.18*Z,32+R),w){const $=jt(g,3.5,4.48);a.position.add(st(-.79*$,-.565*$+.36*Math.abs(Math.sin($*6.28))*(1-$),.71*$))}}else X>=0?M?Py(g,n[X],a):B=Cy(g,n[X],a,F,v):Iy(a,O,A,(x==null?void 0:x.angle)??0,(x==null?void 0:x.hand)??-1)}a.visible=m!=="waiting"&&!(m==="dot"&&g>3.65)&&!(A&&g>6),a.rotation.x=g*18,l.forEach((O,Z)=>{const $=y||v?jt(g,b,b+.73):0;O.position.set(10+(1+Z*.35)*$,.865+4.8*$*(1-$)-.806*$,32+(Z?1:-1)*(.072+$*.64)),O.rotation.set(3*Math.PI*$,Math.PI*$,0)}),d.update(g,m,R,E,y||v,b);const J=Ao(g,3.01,.27),V=ft(g,3.36,A?3.86:3.74)*(1-ft(g,4.06,5.31)),we=ft(g,3.34,3.46),Ee=ft(g,3.53,3.91)*(D||v?1:0);for(let O=0;O<2;O++){const{g:Z,home:$,stance:le}=n[O];let Te=v?ft(g,4.8,5.16):0;for(let de=1;de<D;de++)Te+=ft(U,de-.085,de+.085);const H=(O?1:-1)*Math.PI/2+Te*Math.PI;Z.position.x=ze.lerp($.x,-$.x,K),Z.position.z=$.z-(O?0:.99)*Math.min(1,K*4),Z.rotation.y=I?H:O?Math.PI/2:-Math.PI/2;const k=xr(v?g*14:U*31.42,ee),ie={p:st(.293,1.045,.24),x:.47,z:.095};O||(ie.p.set(-.203-.049*V,1.014+.111*J+(E?.012:.36)*V,.432+.027*J+.099*V),ie.x=-.206+1.21*J-(E?.26:A?2.25:1.66)*V,ie.z=E?-.15*we:-.05-.25*V,E&&(ie.p.x+=.42*we),((x==null?void 0:x.stroke)==="cut"||(x==null?void 0:x.stroke)==="pull")&&(ie.z+=1.15*V,ie.p.x+=.48*V,ie.x+=.51*V),(x==null?void 0:x.stroke)==="sweep"&&(ie.p.y-=.31*V,ie.z-=.95*V),v&&(ie.x-=.6*ft(g,5.85,6.4)),ie.p.lerp(st(.293,1.045,.24),Ee),ie.x=ze.lerp(ie.x,.47,Ee),ie.z*=1-Ee),le({...k,grip:ie,lean:O?k.lean:.17+.091*J-.1*V,turn:O?-.2:-.19+(.11-.55*we)*(1-Ee),nod:w?.37*S:A?-.5*V:.104,spread:O?.144:.197})}const Q=1-ft(g,3.67,4.41),pe=S;r.g.position.z+=R*ft(g,2.72,3.57);const Le=D?ft(g,5.09,6.27):0;r.g.rotation.y=ze.lerp(-Math.PI/2,B,Le),r.stance({height:.913-.263*Q,lean:.51*Q,spread:.234,nod:.139*Q,reach:O=>st(O*(.28-.186*Q+.159*pe),.97-.29*Q+1.04*pe,.193+.328*Q).lerp(st(O*.091,1.12,.492),Le)}),o.g.rotation.y=Math.PI/2;const N=ft(g,b,b+.38);o.stance({point:w,turn:-.19,reach:O=>{const Z=st(.31*O,.903,.176);return(A||w&&O===1)&&Z.lerp(st(.312*O,2.053,.114),N),m==="four"&&O===1&&Z.lerp(st(.258+.518*Math.sin((g-4)*5),1.397,.39),N),Z}});for(let O=5;O<n.length;O++){if(O===X)continue;const{g:Z,stance:$,home:le}=n[O],H=!!D||v||M||m==="four"?Math.sin(Math.PI*jt(g,3.5,6.95))*(D?.28:1):0,k=a.position.x-le.x,ie=a.position.z-le.z,de=Math.max(1,Math.hypot(k,ie)),P=Math.min(de*.87,3.25)*H;Z.position.x+=k/de*P,Z.position.z+=ie/de*P,Z.rotation.y=Math.atan2(k,ie);const T=xr(g*12+O,H);if(pe&&(T.reach=G=>st(G*.411,1+pe*(O%2||G===1?.98:0),.154)),w){const G=Math.sin(Math.PI*jt(g,b+O%3*.07,b+.67));Z.position.y=.28*G,Z.rotation.y+=.44*pe*Math.sin(O+g*5)}$({...T,nod:A?-.52*V:0,lean:.16-.15*pe})}}return{players:n,red:a,update:_,detail:d}}function Dy(i,e){const t=(O=i,Z=0,$=0,le=0)=>{const Te=new $e;return O.add(Te),Te.position.set(Z,$,le),Te},n=t(),s=new Map,r=new nn(.5,12,8),o=new Mt;function a(O,Z,$,le,Te,H,k,ie,de=o){s.has(Z)||s.set(Z,new et({color:Z,roughness:.78}));const P=new He(de,s.get(Z));return P.position.set($,le,Te),P.scale.set(H,k,ie),P.castShadow=P.receiveShadow=!0,O.add(P),P}const c=(...O)=>a(n,...O),l=t(),u=[];function h(...O){const Z=c(...O);return Z.userData.tower=!0,Z}const f=t();function d(...O){const Z=c(...O);return Z.userData.legacy=!0,Z}const p=1068100,_=16170838,g=16773068,m=2508371,x=11033398;function M(O,Z,$,le,Te,H,k="#104c44"){const ie=document.createElement("canvas");ie.width=1024,ie.height=Math.round(1024*H/Te);const de=ie.getContext("2d");de.fillStyle=k,de.fillRect(0,0,ie.width,ie.height),de.strokeStyle="#ecba62",de.lineWidth=5,de.strokeRect(9,9,1006,ie.height-18),de.fillStyle="#fff4d5",de.font="900 "+ie.height*.64+"px Georgia",de.textAlign="center",de.textBaseline="middle",de.fillText(O,512,ie.height*.54,956);const P=new Bt(ie);P.colorSpace=ut,P.anisotropy=4;const T=new He(new Rt(Te,H),new kt({map:P}));return T.position.set(Z,$,le),i.add(T),T}const v=[],w=[];let y=0;const E={rain:!1,result:null},A={id:0,kind:"waiting"},b=new L,S=hy(i),R=t();for(const O of[-10,10]){for(const Z of[-.13,0,.13])a(R,x,Z,.44,32-O,.045,.82,.045);O<0&&c(_,0,.86,32-O,.38,.04,.055)}for(let O=0;O<96;O++){const Z=O*Math.PI/48,$=Math.sin(Z),le=Math.cos(Z);if(!(le<-.88)){c(O%2?p:m,$*37,1,34+37*le,2.5,2,.4).rotation.y=Z;for(let Te=0;Te<3;Te++)c(Te%2?4746616:6720659,$*(38+Te),2+Te*.65,34+(38+Te)*le,2.8,.68,1.2).rotation.y=Z;for(let Te=0;Te<3;Te++)for(let H=-1;H<=1;H++){const k=Z+H*.021,ie=38+Te,de=2.72+Te*.65;le>.89&&Te>0||v.push([Math.sin(k)*ie,de-.36,34+Math.cos(k)*ie,k+Math.PI])}if(O%8===0){u.push(Z),h(m,$*41,7,34+le*41,.19,13,.19),h(m,$*41,13,34+le*41,5,2,.5).rotation.y=Z;for(let Te=-3;Te<=3;Te++)for(let H=0;H<2;H++)h(g,$*40.68+le*Te*.66,12.6+H*.8,34+le*40.68-$*Te*.66,.52,.52,.34,r)}d(x,$*44,3,34+44*le,.7,7,.7),d([4552008,7050053,3762247][O%3],$*44,7,34+44*le,6,5+3*Math.sin(O*76)**2,6,r)}}const D=G2(i,e,u),F=Z2(i,e,v);c(11969677,0,1.02,-6,40,2,6.8);const X=F2(i),B=t(),U=[],K=[];function I(...O){c(...O).userData.chair=!0}for(let O=0;O<5;O++){const Z=1.6-O*.4,$=-2+O*1.24;K.push([O,Z,$]),c(13878958,0,Z-.26,$,39,.52,1.25);for(let le=-16;le<=16;le++){if(Math.abs(le)==4||O===4&&le===0)continue;const Te=(O===4&&Math.abs(le)===1?le*.5:le)*1.14;U.push([Te,Z,$]),I(p,Te,Z+.45,$,.94,.14,.75);for(let H=0;H<3;H++)I(H===2?3310451:2450775,Te,Z+.65+H*.18,$-.35,.97,.16,.1);for(const H of[-1,1])I(m,Te+.37*H,Z+.235,$,.07,.47,.11);(le*17+O*7)%5===0||O===4&&Math.abs(le)<=1||v.push([Te,Z+.53,$,0])}}const ee=k2(i,U,K);ty(c,M,r,d);const j=s.get(g).clone();j.emissive.set(16772551);for(const O of n.children)O.position.y>=12.6&&O.geometry===r&&O.material===s.get(g)&&(O.material=j);const oe=O2(i),W=uy(i,c,M,t,a,r),ue=new Map,Ae=new Set;n.updateMatrixWorld();for(const O of n.children){const Z=O.geometry.clone().applyMatrix4(O.matrixWorld),{x:$,y:le,z:Te}=O.position,k=$>23&&(le>4.5||Math.hypot($,Te-34)>42)?"east":Te<5?"stand":Te<52?"pitch":"far",ie=O.userData.chair?B:O.userData.tower?l:O.userData.legacy?f:n,de=ie.id+k+O.material.uuid;ue.has(de)||ue.set(de,{mat:O.material,region:k,parent:ie,geos:[]}),ue.get(de).geos.push(Z)}n.clear();for(const{mat:O,geos:Z,region:$,parent:le}of ue.values()){const Te=new He(yt(Z),O);Te.castShadow=$!=="far",Te.receiveShadow=$!=="far",le.add(Te),$==="east"&&Ae.add(Te)}const be=J2(i,e,W.label),J=bv(i,v,e),V=t(i,-32,0,32);V.rotation.y=Math.PI/2;const we=U2(V),Ee=Ly(V,a,r);function Q(O,Z="six",$=O,le,Te=!1,H=null){const k=O%8;y=["four","six","wicket"].includes(Z)?Math.max(0,Math.min(1,(k-((le==null?void 0:le.cue)??3.7))*4,(7.24-k)*2)):0,W.animate($),w.forEach(de=>de($)),Ee.update(k,Z,le),E.rain=Te,E.u=k,E.visible=Ee.red.visible,b.copy(Ee.red.position).applyQuaternion(V.quaternion).add(V.position),E.ballX=b.x,E.ballZ=b.z,E.ballY=b.y;const ie=(le==null?void 0:le.cue)??(Z==="wicket"?3.5:Z==="dot"?3.65:5.93);A.id="tour-"+Math.floor(O/8),A.kind=Z,E.result=Z!=="waiting"&&k>=ie?le||A:H}function pe(O){we.select(O),R.visible=!O,Ee.detail.select(O)}function Le(O){X.visible=O,B.visible=!O,ee.visible=O,l.visible=!O,D.select(O),F.select(O),f.visible=!O,oe.select(O),W.showBackdrop(!O)}function N(O,Z){W.score(O,Z),oe.score(O,Z),F.score(O)}return{coin:we.root,selectBackdrop:Le,selectAction:pe,venues:be,surface:S,crowdDetail:vv,square:V,update:Q,lights:O=>{j.emissiveIntensity=O*2,be.lights(O),F.lights(O),D.lights(O)},red:Ee.red,players:Ee.players,clock:W.clock,score:N,drawCrowd:(O,Z)=>{for(const $ of Ae)$.visible=e.position.x<40;J(O,y,E,Z)}}}async function Ny(i,e){var N;document.title="HOWZAT! v"+Zf+" • Riverside",document.onkeydown=document.oninput=document.onchange=null,document.body.innerHTML='<canvas id="park"></canvas><div id="tools"><b>HOWZAT!</b> <strong>RIVERSIDE</strong><select aria-label="Light" id="light"><option>Daylight</option><option>Evening</option></select><select aria-label="Quality" id="quality"><option>High</option><option>Balanced</option><option>Low</option></select><a href="./">Play match ↗</a></div><div id="nav"></div><div id="stats">Opening Riverside…</div><div id="story"></div>';const t=O=>document.getElementById(O),n=new Mx({canvas:t("park"),antialias:!0}),s=new URLSearchParams(location.search),r=s.get("guideScene"),o=s.get("guideId"),a=r&&o?"riverside.guide."+o:null,c=r&&s.get("guideMotion")==="off";let l=!1;function u(){l||(l=!0,n.domElement.dataset.released="",n.setAnimationLoop(null),n.forceContextLoss(),n.dispose())}r&&(addEventListener("howzat-guide-release",u,{once:!0}),addEventListener("pagehide",u,{once:!0}));const h=new Lp,f=new Kt(41,1,.06,220),d=new Ev(f,n.domElement);if(d.maxPolarAngle=Math.PI*.498,d.maxDistance=152,d.minDistance=1.8,d.enableDamping=!0,await I2(h),l)return;const p=Dy(h,f),_=Vx(h,p,t("light"),s,i===3);let g=0,m=0;function x(){const O=innerWidth,Z=innerHeight;if(!O||!Z)return;g=O,m=Z;const $=t("quality").selectedIndex,le=$===0?2048:1024;_.resize(le);const Te=Fo.matches;n.shadowMap.enabled=$!==2&&(!Te||$===0),n.shadowMap.type=el;const H=Te?[2,1.5,1]:[1.6,1,.7];n.setPixelRatio(Math.min(devicePixelRatio,H[$])),n.setSize(O,Z),f.aspect=O/Z,f.updateProjectionMatrix(),n.domElement.dispatchEvent(new Event("resize"))}const M=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1,v=t("quality");v.selectedIndex=M?1:0;try{const O=localStorage.getItem("riverside.quality");["0","1","2"].includes(O)&&(v.selectedIndex=Number(O))}catch{}addEventListener("resize",x),t("quality").onchange=()=>{if(!r)try{localStorage.setItem("riverside.quality",String(t("quality").selectedIndex))}catch{}x()},x();const w={Pitch:[4.8,7.6,61,0,1.1,36],Ground:[0,84,84,0,0,37],Stand:[0,8,19,0,3.9,-6],Mates:[-1.55,1.66,7.86,0,1.16,3],Pavilion:[0,10,34,0,7.5,69],...Object.fromEntries(["Twelfth Man","Beefy’s","Silly Mid Odds","Fine Leg"].map((O,Z)=>{const $=-12+8*Z;return[O,[$-.75,5.1,2.4,$,4.45,-7.7]]})),Grip:[-1.01,1.32,24.54,.22,.82,23.01],Keeper:[-.85,.89,22.12,-.19,.77,20.82],Partner:[.19,1.27,39.56,1.18,.86,40.79],Coin:[-.49,.56,32.17,-.49,.04,31.76],Covers:[5.2,3.9,48,1.1,1,41.5],Forecourt:[-8,9.2,-.4,-8,2.12,-5.65],Scoreboard:[0,7.45,42,0,6.7,66],Terrace:[6.68,1.38,6.64,6.84,.74,2.96],Clock:[0,12.5,61,0,12.67,69],Lights:[11,7.2,15,20.5,10.9,-1.5],Boundary:[15,3.2,33,36,2.54,32],Round:[0,1.58,8.33,0,1.58,3.4],Skies:[-4,3.65,54,3,6.3,22],Seat:[.22,1.51,3.82,0,2.1,35],Overhead:[0,84,34.01,0,0,34],Crease:[-3.29,1.62,25.84,.12,1.09,22.42],Bowler:[-5.38,1.97,37.85,.25,1.14,42.25]};i===3&&(t("stats").style.display="none");function y(O){const Z=w[O];if(i===3){const $=O==="Coin";d.minDistance=$||["Grip","Keeper","Partner"].includes(O)?.38:1.8,p.coin.visible=$,$&&(p.coin.position.set(.24,.0405,31.51),p.coin.rotation.z=Math.PI)}if(f.position.fromArray(Z),d.target.fromArray(Z,3),i===3?d.update():f.lookAt(d.target),i===3)for(const $ of t("nav").children)$.classList.toggle("active",$.getAttribute("aria-label")===O)}const E=["🏏","🏟️","🎟️","👬","🕰️","🍺","🍔","🎲","🚾"];for(const[O,Z]of Object.keys(w).slice(0,9).entries()){const $=document.createElement("button");$.title=Z,$.setAttribute("aria-label",Z),$.textContent=E[O],t("nav").append($),$.onclick=()=>y(Z)}const A=(N=new URLSearchParams(location.search).get("view"))==null?void 0:N.toLowerCase(),b=["keeper","grip","partner"].includes(A),S=b?["dot","run","wicket","six","four"]:["six","wicket","four","dot","run"],R=b&&new URLSearchParams(location.search).has("slow");y(i===3?Object.keys(w).find(O=>O.toLowerCase()===A)||"Pitch":"Mates"),i===3&&A==="scoreboard"&&p.score({team:"England",runs:186,wickets:4,balls:197,target:268},"CRR 5.66   Target 268   RRR 4.78");const D=new Lf,F=A2()||{},[X,B,U]=await Promise.all([e[0],e[F.model==="studio"?1:3],e[2]].map(O=>D.loadAsync(O)));if(l)return;const K=[!0,!1].map((O,Z)=>{const $=y2(h,F.style==="comic",O,{jb:X,mikeModel:B,pint:U});return R2($,+(F[O?"mh":"jh"]||100),F.glasses??"sun"),$.group.scale.multiplyScalar(.49),$.group.traverse(le=>{le.isMesh&&!le.material.transparent&&(le.castShadow=!0)}),$.group.remove($.chair),$});function I(O,Z,$,le,Te,H,k=0,ie="Automatic"){const de=K[O];E2(de,Z,$%Cr[Z],ie),de.group.position.set(le,Te,H),de.group.rotation.y=k}const ee=new L;let j=0,oe=performance.now(),W=0,ue=oe;const Ae=Sv(h,K),be=Px(h,K,p),J=Gx(_,be,n.domElement,s,r);if(r&&(document.documentElement.dataset.guideMotion=c?"off":"on"),i===3){J.mount(document.body);const O=document.createElement("select");O.setAttribute("aria-label","Pitch wear");for(const[Z,$]of[["Fresh",0],["50 overs",300],["100 overs",600]])O.add(new Option(Z,$));O.onchange=()=>p.surface.setWear(Number(O.value)),t("tools").append(O)}const V={compare:J,demo:r,demoSaveKey:a,weather:_,stalls:Ae,scene:h,camera:f,controls:d,pair:K,pose:I,world:p,view:y,el:t,stage:i,renderer:n},we=i>3?(await Kf(async()=>{const{opening:O}=await import("./opening-Dr0Dg1_W.js");return{opening:O}},__vite__mapDeps([0,1]),import.meta.url)).opening(V):null,Ee=document.createElement("dialog");Ee.id="phoneRotate",Ee.setAttribute("aria-labelledby","phoneRotateTitle"),Ee.innerHTML='<strong id="phoneRotateTitle">Turn your phone sideways</strong><p>HOWZAT resumes in landscape.</p>',Ee.addEventListener("cancel",O=>O.preventDefault()),document.body.append(Ee);function Q(){var O;i<=3||(nu.matches?(Ee.open||Ee.showModal(),(O=V.audio)==null||O.music(!1)):Ee.open&&Ee.close())}nu.addEventListener("change",Q),Q(),document.addEventListener("visibilitychange",()=>{ue=oe=performance.now(),j=0});let pe=0,Le=!1;n.setAnimationLoop(O=>{if(!n.domElement.isConnected){n.setAnimationLoop(null);return}if(!document.hidden&&(innerWidth!==g||innerHeight!==m)&&x(),document.hidden||Ee.open){ue=oe=O,j=0;return}const Z=t("story").classList.contains("splash"),$=Le&&!Z;Le=Z;const le=$?0:Math.max(0,(O-ue)/1e3),Te=Math.min(.1,le);if(ue=$?performance.now():O,c||(W+=Te),Z&&pe>=2)return;if(V.day||Ae(null,W),Z)pe++===0?y("Mates"):Af(f,0);else if(we)we(Te,le);else{d.update();const de=R?2.8+W*.35:W;p.update(de,S[Math.floor(de/8)%5],W,null,_.raining);for(let P=0;P<2;P++)I(P,A==="round"||W%16<6?"Drinking":W%16<10?"Talking":W%16<13?"Laughing":"Idle",W,(P-.5)*1.1,.015,3.35,(.5-P)*.57)}Ae.detail(f),p.drawCrowd(W,v.selectedIndex),n.shadowMap.autoUpdate=!1;const H=f.getWorldDirection(ee).z>.68;for(const de of K)de.group.visible=!H||f.position.distanceToSquared(de.group.position)<144;const ie=f.position.z>14||f.position.y>18?32:0;_.update(W,ie,v.selectedIndex,f),be.time.value=W,J.render(n,h,f),j++,O-oe>750&&(t("stats").textContent=Math.round(j*1e3/(O-oe))+" fps   ·   "+n.info.render.calls+" draws   ·   "+Math.round(n.info.render.triangles/1e3)+"k triangles",oe=O,j=0)})}const Go=document.createElement("main");Go.innerHTML='<h1>HOWZAT!</h1><p></p><button type="button">Reload game</button>';Go.querySelector("button").onclick=()=>location.reload();function Uy(i){Go.querySelector("p").textContent=i,document.body.replaceChildren(Go)}function Of(i){const e=new URL(location.href),t=Number(e.searchParams.get("retry"));if(Date.now()-t<6e4){Uy(i);return}e.searchParams.set("retry",Date.now()),location.replace(e)}let Wo;function Bf(){if(document.querySelector("#playGuide[open]")){Wo=setTimeout(Bf,1e3);return}Of("The game’s graphics stopped. Reload to return to the title screen.")}window.addEventListener("webglcontextlost",i=>{var e,t;(t=(e=i.target)==null?void 0:e.hasAttribute)!=null&&t.call(e,"data-released")||(clearTimeout(Wo),Wo=setTimeout(Bf,3e3))},!0);window.addEventListener("webglcontextrestored",()=>clearTimeout(Wo),!0);Ny(new URLSearchParams(location.search).has("tour")?3:6,[Xf,Dl,qf,Dl]).catch(i=>{console.error(i),Of("Riverside could not open. Check your connection, then reload the game.")});export{wt as B,nf as C,Gd as D,$e as G,ze as M,nn as S,L as V,Fo as a,ky as b,Hy as c,Tt as d,He as e,kt as f,Zt as g,et as h,Mt as i,ws as j,Kx as k,Yx as l,Oy as m,Zx as n,Fy as o,Vy as p,qx as q,Zf as r,By as s,zy as t};
