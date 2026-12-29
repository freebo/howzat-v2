const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./opening-C28gRIBN.js","./opening-Czcpmocz.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Tf=""+new URL("JB-CTPu6--1.glb",import.meta.url).href,_l=""+new URL("MikeMatch-BrWFRKZH.glb",import.meta.url).href,Af=""+new URL("Pint-BUICrCBr.glb",import.meta.url).href,Rf="modulepreload",Cf=function(s,e){return new URL(s,e).href},xl={},Pf=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));i=o(t.map(u=>{if(u=Cf(u,n),u in xl)return;xl[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const g=a[_];if(g.href===u&&(!h||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":Rf,h||(p.as="script"),p.crossOrigin="",p.href=u,l&&p.setAttribute("nonce",l),document.head.appendChild(p),h)return new Promise((_,g)=>{p.addEventListener("load",_),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oc="180",Ms={ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},If=0,vl=1,Lf=2,Bc=1,Df=2,Jn=3,ii=0,kt=1,$t=2,Mi=0,bs=1,ka=2,yl=3,Ml=4,Nf=5,Oi=100,Uf=101,Ff=102,Of=103,Bf=104,kf=200,zf=201,Hf=202,Vf=203,za=204,Ha=205,Gf=206,Wf=207,Xf=208,qf=209,jf=210,Yf=211,Kf=212,Zf=213,$f=214,Va=0,Ga=1,Wa=2,ws=3,Xa=4,qa=5,ja=6,Ya=7,kc=0,Jf=1,Qf=2,bi=0,ed=1,td=2,nd=3,id=4,sd=5,rd=6,od=7,bl="attached",ad="detached",lu=300,Ts=301,As=302,Ka=303,Za=304,Io=306,si=1e3,vi=1001,go=1002,jt=1003,hu=1004,Js=1005,Jt=1006,oo=1007,kn=1008,Hn=1009,uu=1010,fu=1011,cr=1012,zc=1013,Hi=1014,Rn=1015,vr=1016,Hc=1017,Vc=1018,lr=1020,du=35902,pu=35899,mu=1021,gu=1022,xn=1023,hr=1026,ur=1027,yr=1028,Gc=1029,_u=1030,Wc=1031,Xc=1033,ao=33776,co=33777,lo=33778,ho=33779,$a=35840,Ja=35841,Qa=35842,ec=35843,tc=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,hc=37814,uc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,_c=37821,xc=36492,vc=36494,yc=36495,Mc=36283,bc=36284,Sc=36285,Ec=36286,cd=2200,ld=2201,hd=2202,fr=2300,dr=2301,Vo=2302,_s=2400,xs=2401,_o=2402,qc=2500,ud=2501,fd=0,xu=1,wc=2,dd=3200,pd=3201,Lo=0,md=1,xi="",Mt="srgb",Yt="srgb-linear",xo="linear",dt="srgb",Yi=7680,Sl=519,gd=512,_d=513,xd=514,vu=515,vd=516,yd=517,Md=518,bd=519,Tc=35044,Sd=35048,El="300 es",zn=2e3,vo=2001;class Si{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wl=1234567;const er=Math.PI/180,Rs=180/Math.PI;function Cn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[s&255]+Ot[s>>8&255]+Ot[s>>16&255]+Ot[s>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function jc(s,e){return(s%e+e)%e}function Ed(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function wd(s,e,t){return s!==e?(t-s)/(e-s):0}function tr(s,e,t){return(1-t)*s+t*e}function Td(s,e,t,n){return tr(s,e,1-Math.exp(-t*n))}function Ad(s,e=1){return e-Math.abs(jc(s,e*2)-e)}function Rd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Cd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Pd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Id(s,e){return s+Math.random()*(e-s)}function Ld(s){return s*(.5-Math.random())}function Dd(s){s!==void 0&&(wl=s);let e=wl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nd(s){return s*er}function Ud(s){return s*Rs}function Fd(s){return(s&s-1)===0&&s!==0}function Od(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Bd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kd(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ut(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ze={DEG2RAD:er,RAD2DEG:Rs,generateUUID:Cn,clamp:Ye,euclideanModulo:jc,mapLinear:Ed,inverseLerp:wd,lerp:tr,damp:Td,pingpong:Ad,smoothstep:Rd,smootherstep:Cd,randInt:Pd,randFloat:Id,randFloatSpread:Ld,seededRandom:Dd,degToRad:Nd,radToDeg:Ud,isPowerOfTwo:Fd,ceilPowerOfTwo:Od,floorPowerOfTwo:Bd,setQuaternionFromProperEuler:kd,normalize:ut,denormalize:Tn};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ut{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(h!==_||c!==f||l!==d||u!==p){let g=1-a;const m=c*f+l*d+u*p+h*_,x=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){const E=Math.sqrt(b),y=Math.atan2(E,m*x);g=Math.sin(g*y)/E,a=Math.sin(a*y)/E}const v=a*x;if(c=c*g+f*v,l=l*g+d*v,u=u*g+p*v,h=h*g+_*v,g===1-a){const E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Go.copy(this).projectOnVector(e),this.sub(Go)}reflect(e){return this.sub(Go.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Go=new L,Tl=new Ut;class Ke{constructor(e,t,n,i,r,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],_=i[0],g=i[3],m=i[6],x=i[1],b=i[4],v=i[7],E=i[2],y=i[5],w=i[8];return r[0]=o*_+a*x+c*E,r[3]=o*g+a*b+c*y,r[6]=o*m+a*v+c*w,r[1]=l*_+u*x+h*E,r[4]=l*g+u*b+h*y,r[7]=l*m+u*v+h*w,r[2]=f*_+d*x+p*E,r[5]=f*g+d*b+p*y,r[8]=f*m+d*v+p*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=h*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wo.makeScale(e,t)),this}rotate(e){return this.premultiply(Wo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Wo=new Ke;function yu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zd(){const s=pr("canvas");return s.style.display="block",s}const Al={};function mr(s){s in Al||(Al[s]=!0,console.warn(s))}function Hd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Rl=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cl=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const s={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=Ss(i.r),i.g=Ss(i.g),i.b=Ss(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?xo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return mr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return mr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Yt]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Rl,fromXYZ:Cl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),s}const et=Vd();function ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ki;class Gd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=pr("canvas")),Ki.width=e.width,Ki.height=e.height;const i=Ki.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=pr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wd=0;class Yc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Xo(i[o].image)):r.push(Xo(i[o]))}else r=Xo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Xo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Gd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xd=0;const qo=new L;class Rt extends Si{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=vi,i=vi,r=Jt,o=kn,a=xn,c=Hn,l=Rt.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Cn(),this.name="",this.source=new Yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qo).x}get height(){return this.source.getSize(qo).y}get depth(){return this.source.getSize(qo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=lu;Rt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,i=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,v=(d+1)/2,E=(m+1)/2,y=(u+f)/4,w=(h+_)/4,A=(p+g)/4;return b>v&&b>E?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=y/n,r=w/n):v>E?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=y/i,r=A/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=w/r,i=A/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qd extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new Rt(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Yc(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends qd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Mu extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jd extends Rt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(e.matrixWorld),this.union(Tr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),Ar.subVectors(this.max,Bs),Zi.subVectors(e.a,Bs),$i.subVectors(e.b,Bs),Ji.subVectors(e.c,Bs),ci.subVectors($i,Zi),li.subVectors(Ji,$i),Ti.subVectors(Zi,Ji);let t=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ti.z,Ti.y,ci.z,0,-ci.x,li.z,0,-li.x,Ti.z,0,-Ti.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ti.y,Ti.x,0];return!jo(t,Zi,$i,Ji,Ar)||(t=[1,0,0,0,1,0,0,0,1],!jo(t,Zi,$i,Ji,Ar))?!1:(Rr.crossVectors(ci,li),t=[Rr.x,Rr.y,Rr.z],jo(t,Zi,$i,Ji,Ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xn=[new L,new L,new L,new L,new L,new L,new L,new L],Mn=new L,Tr=new ri,Zi=new L,$i=new L,Ji=new L,ci=new L,li=new L,Ti=new L,Bs=new L,Ar=new L,Rr=new L,Ai=new L;function jo(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ai.fromArray(s,r);const a=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),c=e.dot(Ai),l=t.dot(Ai),u=n.dot(Ai);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Yd=new ri,ks=new L,Yo=new L;class In{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);const t=ks.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ks,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(Yo)),this.expandByPoint(ks.copy(e.center).sub(Yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const qn=new L,Ko=new L,Cr=new L,hi=new L,Zo=new L,Pr=new L,$o=new L;class Mr{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ko.copy(e).add(t).multiplyScalar(.5),Cr.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Ko);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Cr),a=hi.dot(this.direction),c=-hi.dot(Cr),l=hi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ko).addScaledVector(Cr,f),d}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const n=qn.dot(this.direction),i=qn.dot(qn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,i,r){Zo.subVectors(t,e),Pr.subVectors(n,e),$o.crossVectors(Zo,Pr);let o=this.direction.dot($o),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);const c=a*this.direction.dot(Pr.crossVectors(hi,Pr));if(c<0)return null;const l=a*this.direction.dot(Zo.cross(hi));if(l<0||c+l>o)return null;const u=-a*hi.dot($o);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,p,_,g){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,p,_,g)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),o=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,p=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,p=l*u,_=l*h;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,p=l*u,_=l*h;t[0]=f-_*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*h,p=a*u,_=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Zd)}lookAt(e,t,n){const i=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ui.crossVectors(n,sn),ui.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ui.crossVectors(n,sn)),ui.normalize(),Ir.crossVectors(sn,ui),i[0]=ui.x,i[4]=Ir.x,i[8]=sn.x,i[1]=ui.y,i[5]=Ir.y,i[9]=sn.y,i[2]=ui.z,i[6]=Ir.z,i[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],x=n[3],b=n[7],v=n[11],E=n[15],y=i[0],w=i[4],A=i[8],M=i[12],S=i[1],R=i[5],D=i[9],F=i[13],G=i[2],O=i[6],U=i[10],Y=i[14],P=i[3],$=i[7],H=i[11],J=i[15];return r[0]=o*y+a*S+c*G+l*P,r[4]=o*w+a*R+c*O+l*$,r[8]=o*A+a*D+c*U+l*H,r[12]=o*M+a*F+c*Y+l*J,r[1]=u*y+h*S+f*G+d*P,r[5]=u*w+h*R+f*O+d*$,r[9]=u*A+h*D+f*U+d*H,r[13]=u*M+h*F+f*Y+d*J,r[2]=p*y+_*S+g*G+m*P,r[6]=p*w+_*R+g*O+m*$,r[10]=p*A+_*D+g*U+m*H,r[14]=p*M+_*F+g*Y+m*J,r[3]=x*y+b*S+v*G+E*P,r[7]=x*w+b*R+v*O+E*$,r[11]=x*A+b*D+v*U+E*H,r[15]=x*M+b*F+v*Y+E*J,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+m*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],x=h*g*l-_*f*l+_*c*d-a*g*d-h*c*m+a*f*m,b=p*f*l-u*g*l-p*c*d+o*g*d+u*c*m-o*f*m,v=u*_*l-p*h*l+p*a*d-o*_*d-u*a*m+o*h*m,E=p*h*c-u*_*c-p*a*f+o*_*f+u*a*g-o*h*g,y=t*x+n*b+i*v+r*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/y;return e[0]=x*w,e[1]=(_*f*r-h*g*r-_*i*d+n*g*d+h*i*m-n*f*m)*w,e[2]=(a*g*r-_*c*r+_*i*l-n*g*l-a*i*m+n*c*m)*w,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*w,e[4]=b*w,e[5]=(u*g*r-p*f*r+p*i*d-t*g*d-u*i*m+t*f*m)*w,e[6]=(p*c*r-o*g*r-p*i*l+t*g*l+o*i*m-t*c*m)*w,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*w,e[8]=v*w,e[9]=(p*h*r-u*_*r-p*n*d+t*_*d+u*n*m-t*h*m)*w,e[10]=(o*_*r-p*a*r+p*n*l-t*_*l-o*n*m+t*a*m)*w,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*w,e[12]=E*w,e[13]=(u*_*i-p*h*i+p*n*f-t*_*f-u*n*g+t*h*g)*w,e[14]=(p*a*i-o*_*i-p*n*c+t*_*c+o*n*g-t*a*g)*w,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,_=o*u,g=o*h,m=a*h,x=c*l,b=c*u,v=c*h,E=n.x,y=n.y,w=n.z;return i[0]=(1-(_+m))*E,i[1]=(d+v)*E,i[2]=(p-b)*E,i[3]=0,i[4]=(d-v)*y,i[5]=(1-(f+m))*y,i[6]=(g+x)*y,i[7]=0,i[8]=(p+b)*w,i[9]=(g-x)*w,i[10]=(1-(f+_))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Qi.set(i[0],i[1],i[2]).length();const o=Qi.set(i[4],i[5],i[6]).length(),a=Qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],bn.copy(this);const l=1/r,u=1/o,h=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=u,bn.elements[5]*=u,bn.elements[6]*=u,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,t.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=zn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===zn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===vo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=zn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===zn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===vo)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Qi=new L,bn=new Xe,Kd=new L(0,0,0),Zd=new L(1,1,1),ui=new L,Ir=new L,sn=new L,Pl=new Xe,Il=new Ut;class vn{constructor(e=0,t=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Il.setFromEuler(this),this.setFromQuaternion(Il,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class bu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $d=0;const Ll=new L,es=new Ut,jn=new Xe,Lr=new L,zs=new L,Jd=new L,Qd=new Ut,Dl=new L(1,0,0),Nl=new L(0,1,0),Ul=new L(0,0,1),Fl={type:"added"},ep={type:"removed"},ts={type:"childadded",child:null},Jo={type:"childremoved",child:null};class at extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=at.DEFAULT_UP.clone();const e=new L,t=new vn,n=new Ut,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ke}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=at.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Dl,e)}rotateY(e){return this.rotateOnAxis(Nl,e)}rotateZ(e){return this.rotateOnAxis(Ul,e)}translateOnAxis(e,t){return Ll.copy(e).applyQuaternion(this.quaternion),this.position.add(Ll.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dl,e)}translateY(e){return this.translateOnAxis(Nl,e)}translateZ(e){return this.translateOnAxis(Ul,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(zs,Lr,this.up):jn.lookAt(Lr,zs,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),es.setFromRotationMatrix(jn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fl),ts.child=e,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ep),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fl),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}at.DEFAULT_UP=new L(0,1,0);at.DEFAULT_MATRIX_AUTO_UPDATE=!0;at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new L,Yn=new L,Qo=new L,Kn=new L,ns=new L,is=new L,Ol=new L,ea=new L,ta=new L,na=new L,ia=new ot,sa=new ot,ra=new ot;class _n{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Sn.subVectors(e,t),i.cross(Sn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Sn.subVectors(i,t),Yn.subVectors(n,t),Qo.subVectors(e,t);const o=Sn.dot(Sn),a=Sn.dot(Yn),c=Sn.dot(Qo),l=Yn.dot(Yn),u=Yn.dot(Qo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ia.setScalar(0),sa.setScalar(0),ra.setScalar(0),ia.fromBufferAttribute(e,t),sa.fromBufferAttribute(e,n),ra.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ia,r.x),o.addScaledVector(sa,r.y),o.addScaledVector(ra,r.z),o}static isFrontFacing(e,t,n,i){return Sn.subVectors(n,t),Yn.subVectors(e,t),Sn.cross(Yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Sn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return _n.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;ns.subVectors(i,n),is.subVectors(r,n),ea.subVectors(e,n);const c=ns.dot(ea),l=is.dot(ea);if(c<=0&&l<=0)return t.copy(n);ta.subVectors(e,i);const u=ns.dot(ta),h=is.dot(ta);if(u>=0&&h<=u)return t.copy(i);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ns,o);na.subVectors(e,r);const d=ns.dot(na),p=is.dot(na);if(p>=0&&d<=p)return t.copy(r);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(is,a);const g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Ol.subVectors(r,i),a=(h-u)/(h-u+(d-p)),t.copy(i).addScaledVector(Ol,a);const m=1/(g+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function oa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=jc(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=oa(o,r,e+1/3),this.g=oa(o,r,e),this.b=oa(o,r,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){const n=Su[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return et.workingToColorSpace(Bt.copy(this),e),Math.round(Ye(Bt.r*255,0,255))*65536+Math.round(Ye(Bt.g*255,0,255))*256+Math.round(Ye(Bt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Bt.copy(this),t);const n=Bt.r,i=Bt.g,r=Bt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Mt){et.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,i=Bt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Dr);const n=tr(fi.h,Dr.h,t),i=tr(fi.s,Dr.s,t),r=tr(fi.l,Dr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ie;Ie.NAMES=Su;let tp=0;class hn extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Cn(),this.name="",this.type="Material",this.blending=bs,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=Ha,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==Ha&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Qt extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new L,Nr=new be;let np=0;class Ct{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tc&&(e.usage=this.usage),e}}class Eu extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class wu extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $e extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ip=0;const dn=new Xe,aa=new at,ss=new L,rn=new ri,Hs=new ri,Lt=new L;class St extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yu(e)?wu:Eu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return aa.lookAt(e),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Lt.addVectors(rn.min,Hs.min),rn.expandByPoint(Lt),Lt.addVectors(rn.max,Hs.max),rn.expandByPoint(Lt)):(rn.expandByPoint(Hs.min),rn.expandByPoint(Hs.max))}rn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Lt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Lt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Lt.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(e,l),Lt.add(ss)),i=Math.max(i,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new L,c[A]=new L;const l=new L,u=new L,h=new L,f=new be,d=new be,p=new be,_=new L,g=new L;function m(A,M,S){l.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),p.sub(f);const R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(_.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(R),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(R),a[A].add(_),a[M].add(_),a[S].add(_),c[A].add(g),c[M].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,M=x.length;A<M;++A){const S=x[A],R=S.start,D=S.count;for(let F=R,G=R+D;F<G;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const b=new L,v=new L,E=new L,y=new L;function w(A){E.fromBufferAttribute(i,A),y.copy(E);const M=a[A];b.copy(M),b.sub(E.multiplyScalar(E.dot(M))).normalize(),v.crossVectors(y,M);const R=v.dot(c[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,R)}for(let A=0,M=x.length;A<M;++A){const S=x[A],R=S.start,D=S.count;for(let F=R,G=R+D;F<G;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new Ct(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bl=new Xe,Ri=new Mr,Ur=new In,kl=new L,Fr=new L,Or=new L,Br=new L,ca=new L,kr=new L,zl=new L,zr=new L;class je extends at{constructor(e=new St,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(ca.fromBufferAttribute(h,e),o?kr.addScaledVector(ca,u):kr.addScaledVector(ca.sub(t),u))}t.add(kr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(Ur.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Ur,kl)===null||Ri.origin.distanceToSquared(kl)>(e.far-e.near)**2))&&(Bl.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(Bl),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,E=b;v<E;v+=3){const y=a.getX(v),w=a.getX(v+1),A=a.getX(v+2);i=Hr(this,m,e,n,l,u,h,y,w,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const x=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);i=Hr(this,o,e,n,l,u,h,x,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,E=b;v<E;v+=3){const y=v,w=v+1,A=v+2;i=Hr(this,m,e,n,l,u,h,y,w,A),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const x=g,b=g+1,v=g+2;i=Hr(this,o,e,n,l,u,h,x,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function sp(s,e,t,n,i,r,o,a){let c;if(e.side===kt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ii,a),c===null)return null;zr.copy(a),zr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(zr);return l<t.near||l>t.far?null:{distance:l,point:zr.clone(),object:s}}function Hr(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Fr),s.getVertexPosition(c,Or),s.getVertexPosition(l,Br);const u=sp(s,e,t,n,Fr,Or,Br,zl);if(u){const h=new L;_n.getBarycoord(zl,Fr,Or,Br,h),i&&(u.uv=_n.getInterpolatedAttribute(i,a,c,l,h,new be)),r&&(u.uv1=_n.getInterpolatedAttribute(r,a,c,l,h,new be)),o&&(u.normal=_n.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};_n.getNormal(Fr,Or,Br,f.normal),u.face=f,u.barycoord=h}return u}class At extends St{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function p(_,g,m,x,b,v,E,y,w,A,M){const S=v/w,R=E/A,D=v/2,F=E/2,G=y/2,O=w+1,U=A+1;let Y=0,P=0;const $=new L;for(let H=0;H<U;H++){const J=H*R-F;for(let k=0;k<O;k++){const te=k*S-D;$[_]=te*x,$[g]=J*b,$[m]=G,l.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[m]=y>0?1:-1,u.push($.x,$.y,$.z),h.push(k/w),h.push(1-H/A),Y+=1}}for(let H=0;H<A;H++)for(let J=0;J<w;J++){const k=f+J+O*H,te=f+J+O*(H+1),ae=f+(J+1)+O*(H+1),ue=f+(J+1)+O*H;c.push(k,te,ue),c.push(te,ae,ue),P+=6}a.addGroup(d,P,M),d+=P,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new At(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Cs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(s){const e={};for(let t=0;t<s.length;t++){const n=Cs(s[t]);for(const i in n)e[i]=n[i]}return e}function rp(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Tu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const op={clone:Cs,merge:Gt};var ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=rp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Au extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new L,Hl=new be,Vl=new be;class qt extends Au{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,Hl,Vl),t.subVectors(Vl,Hl)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(er*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const rs=-90,os=1;class lp extends at{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qt(rs,os,e,t);i.layers=this.layers,this.add(i);const r=new qt(rs,os,e,t);r.layers=this.layers,this.add(r);const o=new qt(rs,os,e,t);o.layers=this.layers,this.add(o);const a=new qt(rs,os,e,t);a.layers=this.layers,this.add(a);const c=new qt(rs,os,e,t);c.layers=this.layers,this.add(c);const l=new qt(rs,os,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Ru extends Rt{constructor(e=[],t=Ts,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hp extends Vi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ru(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new At(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Mi});r.uniforms.tEquirect.value=t;const o=new je(i,r),a=t.minFilter;return t.minFilter===kn&&(t.minFilter=Jt),new lp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class st extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}}const up={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(up)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Kc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new Kc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class fp extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Cu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tc,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ht=new L;class gr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new gr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zc extends hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let as;const Vs=new L,cs=new L,ls=new L,hs=new be,Gs=new be,Pu=new Xe,Vr=new L,Ws=new L,Gr=new L,Gl=new be,ha=new be,Wl=new be;class Iu extends at{constructor(e=new Zc){if(super(),this.isSprite=!0,this.type="Sprite",as===void 0){as=new St;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cu(t,5);as.setIndex([0,1,2,0,2,3]),as.setAttribute("position",new gr(n,3,0,!1)),as.setAttribute("uv",new gr(n,2,3,!1))}this.geometry=as,this.material=e,this.center=new be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),Pu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ls.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-ls.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Wr(Vr.set(-.5,-.5,0),ls,o,cs,i,r),Wr(Ws.set(.5,-.5,0),ls,o,cs,i,r),Wr(Gr.set(.5,.5,0),ls,o,cs,i,r),Gl.set(0,0),ha.set(1,0),Wl.set(1,1);let a=e.ray.intersectTriangle(Vr,Ws,Gr,!1,Vs);if(a===null&&(Wr(Ws.set(-.5,.5,0),ls,o,cs,i,r),ha.set(0,1),a=e.ray.intersectTriangle(Vr,Gr,Ws,!1,Vs),a===null))return;const c=e.ray.origin.distanceTo(Vs);c<e.near||c>e.far||t.push({distance:c,point:Vs.clone(),uv:_n.getInterpolation(Vs,Vr,Ws,Gr,Gl,ha,Wl,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Wr(s,e,t,n,i,r){hs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Gs.x=r*hs.x-i*hs.y,Gs.y=i*hs.x+r*hs.y):Gs.copy(hs),s.copy(e),s.x+=Gs.x,s.y+=Gs.y,s.applyMatrix4(Pu)}const Xl=new L,ql=new ot,jl=new ot,dp=new L,Yl=new Xe,Xr=new L,ua=new In,Kl=new Xe,fa=new Mr;class pp extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bl,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xr),this.boundingBox.expandByPoint(Xr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xr),this.boundingSphere.expandByPoint(Xr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(i),e.ray.intersectsSphere(ua)!==!1&&(Kl.copy(i).invert(),fa.copy(e.ray).applyMatrix4(Kl),!(this.boundingBox!==null&&fa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ad?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;ql.fromBufferAttribute(i.attributes.skinIndex,e),jl.fromBufferAttribute(i.attributes.skinWeight,e),Xl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=jl.getComponent(r);if(o!==0){const a=ql.getComponent(r);Yl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(dp.copy(Xl).applyMatrix4(Yl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Lu extends at{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Do extends Rt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=jt,u=jt,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Zl=new Xe,mp=new Xe;class $c{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:mp;Zl.multiplyMatrices(a,t[r]),Zl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new $c(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Do(t,e,e,xn,Rn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Lu),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class _r extends Ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const us=new Xe,$l=new Xe,qr=[],Jl=new ri,gp=new Xe,Xs=new je,qs=new In;class Is extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),Jl.copy(e.boundingBox).applyMatrix4(us),this.boundingBox.union(Jl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,us),qs.copy(e.boundingSphere).applyMatrix4(us),this.boundingSphere.union(qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),e.ray.intersectsSphere(qs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,us),$l.multiplyMatrices(n,us),Xs.matrixWorld=$l,Xs.raycast(e,qr);for(let o=0,a=qr.length;o<a;o++){const c=qr[o];c.instanceId=r,c.object=this,t.push(c)}qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Do(new Float32Array(i*this.count),i,this.count,yr,Rn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const da=new L,_p=new L,xp=new Ke;class _i{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=da.subVectors(n,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(da),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||xp.getNormalMatrix(e),i=this.coplanarPoint(da).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new In,vp=new be(.5,.5),jr=new L;class No{constructor(e=new _i,t=new _i,n=new _i,i=new _i,r=new _i,o=new _i){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],x=r[12],b=r[13],v=r[14],E=r[15];if(i[0].setComponents(l-o,d-u,m-p,E-x).normalize(),i[1].setComponents(l+o,d+u,m+p,E+x).normalize(),i[2].setComponents(l+a,d+h,m+_,E+b).normalize(),i[3].setComponents(l-a,d-h,m-_,E-b).normalize(),n)i[4].setComponents(c,f,g,v).normalize(),i[5].setComponents(l-c,d-f,m-g,E-v).normalize();else if(i[4].setComponents(l-c,d-f,m-g,E-v).normalize(),t===zn)i[5].setComponents(l+c,d+f,m+g,E+v).normalize();else if(t===vo)i[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);const t=vp.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(jr.x=i.normal.x>0?e.max.x:e.min.x,jr.y=i.normal.y>0?e.max.y:e.min.y,jr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Du extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const yo=new L,Mo=new L,Ql=new Xe,js=new Mr,Yr=new In,pa=new L,eh=new L;class Jc extends at{constructor(e=new St,t=new Du){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)yo.fromBufferAttribute(t,i-1),Mo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=yo.distanceTo(Mo);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=r,e.ray.intersectsSphere(Yr)===!1)return;Ql.copy(i).invert(),js.copy(e.ray).applyMatrix4(Ql);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=l){const m=u.getX(_),x=u.getX(_+1),b=Kr(this,e,js,c,m,x,_);b&&t.push(b)}if(this.isLineLoop){const _=u.getX(p-1),g=u.getX(d),m=Kr(this,e,js,c,_,g,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=l){const m=Kr(this,e,js,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Kr(this,e,js,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Kr(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(yo.fromBufferAttribute(a,i),Mo.fromBufferAttribute(a,r),t.distanceSqToSegment(yo,Mo,pa,eh)>n)return;pa.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(pa);if(!(l<e.near||l>e.far))return{distance:l,point:eh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const th=new L,nh=new L;class Nu extends Jc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)th.fromBufferAttribute(t,i),nh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+th.distanceTo(nh);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yp extends Jc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Uu extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ih=new Xe,Ac=new Mr,Zr=new In,$r=new L;class Mp extends at{constructor(e=new St,t=new Uu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=r,e.ray.intersectsSphere(Zr)===!1)return;ih.copy(i).invert(),Ac.copy(e.ray).applyMatrix4(ih);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const g=l.getX(p);$r.fromBufferAttribute(h,g),sh($r,g,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,_=d;p<_;p++)$r.fromBufferAttribute(h,p),sh($r,p,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function sh(s,e,t,n,i,r,o){const a=Ac.distanceSqToPoint(s);if(a<t){const c=new L;Ac.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Vn extends Rt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fu extends Rt{constructor(e,t,n=Hi,i,r,o,a=jt,c=jt,l,u=hr,h=1){if(u!==hr&&u!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ou extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ft extends St{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],f=[],d=[];let p=0;const _=[],g=n/2;let m=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function x(){const v=new L,E=new L;let y=0;const w=(t-e)/n;for(let A=0;A<=r;A++){const M=[],S=A/r,R=S*(t-e)+e;for(let D=0;D<=i;D++){const F=D/i,G=F*c+a,O=Math.sin(G),U=Math.cos(G);E.x=R*O,E.y=-S*n+g,E.z=R*U,h.push(E.x,E.y,E.z),v.set(O,w,U).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-S),M.push(p++)}_.push(M)}for(let A=0;A<i;A++)for(let M=0;M<r;M++){const S=_[M][A],R=_[M+1][A],D=_[M+1][A+1],F=_[M][A+1];(e>0||M!==0)&&(u.push(S,R,F),y+=3),(t>0||M!==r-1)&&(u.push(R,D,F),y+=3)}l.addGroup(m,y,0),m+=y}function b(v){const E=p,y=new be,w=new L;let A=0;const M=v===!0?e:t,S=v===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),p++;const R=p;for(let D=0;D<=i;D++){const G=D/i*c+a,O=Math.cos(G),U=Math.sin(G);w.x=M*U,w.y=g*S,w.z=M*O,h.push(w.x,w.y,w.z),f.push(0,S,0),y.x=O*.5+.5,y.y=U*.5*S+.5,d.push(y.x,y.y),p++}for(let D=0;D<i;D++){const F=E+D,G=R+D;v===!0?u.push(G,G+1,F):u.push(G+1,G,F),A+=3}l.addGroup(m,A,v===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bu extends Ft{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Bu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qc extends St{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const b=new L,v=new L,E=new L;for(let y=0;y<t.length;y+=3)d(t[y+0],b),d(t[y+1],v),d(t[y+2],E),c(b,v,E,x)}function c(x,b,v,E){const y=E+1,w=[];for(let A=0;A<=y;A++){w[A]=[];const M=x.clone().lerp(v,A/y),S=b.clone().lerp(v,A/y),R=y-A;for(let D=0;D<=R;D++)D===0&&A===y?w[A][D]=M:w[A][D]=M.clone().lerp(S,D/R)}for(let A=0;A<y;A++)for(let M=0;M<2*(y-A)-1;M++){const S=Math.floor(M/2);M%2===0?(f(w[A][S+1]),f(w[A+1][S]),f(w[A][S])):(f(w[A][S+1]),f(w[A+1][S+1]),f(w[A+1][S]))}}function l(x){const b=new L;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(x),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function u(){const x=new L;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];const v=g(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;o.push(v,1-E)}p(),h()}function h(){for(let x=0;x<o.length;x+=6){const b=o[x+0],v=o[x+2],E=o[x+4],y=Math.max(b,v,E),w=Math.min(b,v,E);y>.9&&w<.1&&(b<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,b){const v=x*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function p(){const x=new L,b=new L,v=new L,E=new L,y=new be,w=new be,A=new be;for(let M=0,S=0;M<r.length;M+=9,S+=6){x.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),y.set(o[S+0],o[S+1]),w.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),E.copy(x).add(b).add(v).divideScalar(3);const R=g(E);_(y,S+0,x,R),_(w,S+2,b,R),_(A,S+4,v,R)}}function _(x,b,v,E){E<0&&x.x===1&&(o[b]=x.x-1),v.x===0&&v.z===0&&(o[b]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.vertices,e.indices,e.radius,e.details)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new be:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,i=[],r=[],o=[],a=new L,c=new Xe;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ye(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ye(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ku extends oi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class bp extends ku{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function el(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Jr=new L,ma=new el,ga=new el,_a=new el;class tl extends oi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Jr.subVectors(i[0],i[1]).add(i[0]),l=Jr);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Jr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Jr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),ma.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,_,g),ga.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,_,g),_a.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(ma.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ga.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),_a.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(ma.calc(c),ga.calc(c),_a.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function rh(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Sp(s,e){const t=1-s;return t*t*e}function Ep(s,e){return 2*(1-s)*s*e}function wp(s,e){return s*s*e}function nr(s,e,t,n){return Sp(s,e)+Ep(s,t)+wp(s,n)}function Tp(s,e){const t=1-s;return t*t*t*e}function Ap(s,e){const t=1-s;return 3*t*t*s*e}function Rp(s,e){return 3*(1-s)*s*s*e}function Cp(s,e){return s*s*s*e}function ir(s,e,t,n,i){return Tp(s,e)+Ap(s,t)+Rp(s,n)+Cp(s,i)}class Pp extends oi{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(e,i.x,r.x,o.x,a.x),ir(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ip extends oi{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ir(e,i.x,r.x,o.x,a.x),ir(e,i.y,r.y,o.y,a.y),ir(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Lp extends oi{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Dp extends oi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Np extends oi{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(nr(e,i.x,r.x,o.x),nr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zu extends oi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(nr(e,i.x,r.x,o.x),nr(e,i.y,r.y,o.y),nr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Up extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(rh(a,c.x,l.x,u.x,h.x),rh(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new be().fromArray(i))}return this}}var Fp=Object.freeze({__proto__:null,ArcCurve:bp,CatmullRomCurve3:tl,CubicBezierCurve:Pp,CubicBezierCurve3:Ip,EllipseCurve:ku,LineCurve:Lp,LineCurve3:Dp,QuadraticBezierCurve:Np,QuadraticBezierCurve3:zu,SplineCurve:Up});class Uo extends Qc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Uo(e.radius,e.detail)}}class qi extends St{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ye(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,f=new be,d=new L,p=new L,_=new L;let g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let x=0;x<=t;x++){const b=n+x*u*i,v=Math.sin(b),E=Math.cos(b);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*v,h.y=e[y].y,h.z=e[y].x*E,o.push(h.x,h.y,h.z),f.x=x/t,f.y=y/(e.length-1),a.push(f.x,f.y);const w=c[3*y+0]*v,A=c[3*y+1],M=c[3*y+0]*E;l.push(w,A,M)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){const v=b+x*e.length,E=v,y=v+e.length,w=v+e.length+1,A=v+1;r.push(E,y,A),r.push(w,A,y)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.points,e.segments,e.phiStart,e.phiLength)}}class en extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){const x=m*f-o;for(let b=0;b<l;b++){const v=b*h-r;p.push(v,-x,0),_.push(0,0,1),g.push(b/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const b=x+l*m,v=x+l*(m+1),E=x+1+l*(m+1),y=x+1+l*m;d.push(b,v,y),d.push(v,E,y)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pn extends St{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new L,f=new L,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const x=[],b=m/n;let v=0;m===0&&o===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){const y=E/t;h.x=-e*Math.cos(i+y*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(i+y*r)*Math.sin(o+b*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(y+v,1-b),x.push(l++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const b=u[m][x+1],v=u[m][x],E=u[m+1][x],y=u[m+1][x+1];(m!==0||o>0)&&d.push(b,v,y),(m!==n-1||c<Math.PI)&&d.push(v,E,y)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ls extends St{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const _=p/i*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const _=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,x=(i+1)*d+p;o.push(_,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ls(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Fo extends St{constructor(e=new zu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new be;let u=new L;const h=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function _(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),x(),m()}function g(b){u=e.getPointAt(b/t,u);const v=o.normals[b],E=o.binormals[b];for(let y=0;y<=i;y++){const w=y/i*Math.PI*2,A=Math.sin(w),M=-Math.cos(w);c.x=M*v.x+A*E.x,c.y=M*v.y+A*E.y,c.z=M*v.z+A*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let b=1;b<=t;b++)for(let v=1;v<=i;v++){const E=(i+1)*(b-1)+(v-1),y=(i+1)*b+(v-1),w=(i+1)*b+v,A=(i+1)*(b-1)+v;p.push(E,y,A),p.push(y,w,A)}}function x(){for(let b=0;b<=t;b++)for(let v=0;v<=i;v++)l.x=b/t,l.y=v/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Fo(new Fp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class xt extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gn extends xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Op extends hn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class bo extends hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lo,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bp extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kp extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Qr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function zp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Hp(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function oh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Hu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class br{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Vp extends br{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_s,endingEnd:_s}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case xs:r=e,a=2*t-n;break;case _o:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xs:o=e,c=2*n-t;break;case _o:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,b=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let E=0;E!==a;++E)r[E]=m*o[u+E]+x*o[l+E]+b*o[c+E]+v*o[h+E];return r}}class Vu extends br{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}}class Gp extends br{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ln{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qr(t,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qr(e.times,Array),values:Qr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case dr:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return dr;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&zp(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Vo,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){const _=t[h+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=dr;class Ds extends Ln{constructor(e,t,n){super(e,t,n)}}Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=fr;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;class Gu extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}Gu.prototype.ValueTypeName="color";class Ps extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}Ps.prototype.ValueTypeName="number";class Wp extends br{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Ut.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Gi extends Ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Wp(this.times,this.values,this.getValueSize(),e)}}Gi.prototype.ValueTypeName="quaternion";Gi.prototype.InterpolantFactoryMethodSmooth=void 0;class Ns extends Ln{constructor(e,t,n){super(e,t,n)}}Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=fr;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;class Wi extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}Wi.prototype.ValueTypeName="vector";class So{constructor(e="",t=-1,n=[],i=qc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Cn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(qp(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ln.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Hp(c);c=oh(c,1,u),l=oh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ps(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=i[h];f||(i[h]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,p,_){if(d.length!==0){const g=[],m=[];Hu(d,g,m,p),g.length!==0&&_.push(new h(f,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let _=0;_<f[p].morphTargets.length;_++)d[f[p].morphTargets[_]]=-1;for(const _ in d){const g=[],m=[];for(let x=0;x!==f[p].morphTargets.length;++x){const b=f[p];g.push(b.time),m.push(b.morphTarget===_?1:0)}i.push(new Ps(".morphTargetInfluence["+_+"]",g,m))}c=d.length*o}else{const d=".bones["+t[h].name+"]";n(Wi,d+".position",f,"pos",i),n(Gi,d+".quaternion",f,"rot",i),n(Wi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Xp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ps;case"vector":case"vector2":case"vector3":case"vector4":return Wi;case"color":return Gu;case"quaternion":return Gi;case"bool":case"boolean":return Ds;case"string":return Ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function qp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Xp(s.type);if(s.times===void 0){const t=[],n=[];Hu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ei={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class jp{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Yp=new jp;class Us{constructor(e){this.manager=e!==void 0?e:Yp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Us.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zn={};class Kp extends Error{constructor(e,t){super(e),this.response=t}}class Wu extends Us{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ei.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Zn[e]!==void 0){Zn[e].push({onLoad:t,onProgress:n,onError:i});return}Zn[e]=[],Zn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Zn[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const g=new ReadableStream({start(m){x();function x(){h.read().then(({done:b,value:v})=>{if(b)m.close();else{_+=v.byteLength;const E=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let y=0,w=u.length;y<w;y++){const A=u[y];A.onProgress&&A.onProgress(E)}m.enqueue(v),x()}},b=>{m.error(b)})}}});return new Response(g)}else throw new Kp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{ei.add(`file:${e}`,l);const u=Zn[e];delete Zn[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=Zn[e];if(u===void 0)throw this.manager.itemError(e),l;delete Zn[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const fs=new WeakMap;class Zp extends Us{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ei.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=fs.get(o);h===void 0&&(h=[],fs.set(o,h)),h.push({onLoad:t,onError:i})}return o}const a=pr("img");function c(){u(),t&&t(this);const h=fs.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}fs.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),ei.remove(`image:${e}`);const f=fs.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(h)}fs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ei.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class $p extends Us{constructor(e){super(e)}load(e,t,n,i){const r=new Rt,o=new Zp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Oo extends at{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Jp extends Oo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const xa=new Xe,ah=new L,ch=new L;class nl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new No,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(ah),ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ch),t.updateMatrixWorld(),xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Qp extends nl{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class e0 extends Oo{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Qp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const lh=new Xe,Ys=new L,va=new L;class t0 extends nl{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ys),va.copy(n.position),va.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(va),n.updateMatrixWorld(),i.makeTranslation(-Ys.x,-Ys.y,-Ys.z),lh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lh,n.coordinateSystem,n.reversedDepth)}}class Xu extends Oo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new t0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class il extends Au{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class n0 extends nl{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rc extends Oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new n0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const ya=new WeakMap;class i0 extends Us{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ei.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(ya.has(o)===!0)i&&i(ya.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ei.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),ya.set(c,l),ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ei.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class s0 extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class r0{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ut.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;Ut.multiplyQuaternionsFlat(e,o,e,t,e,n),Ut.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const sl="\\[\\]\\.:\\/",o0=new RegExp("["+sl+"]","g"),rl="[^"+sl+"]",a0="[^"+sl.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",rl),l0=/(WCOD+)?/.source.replace("WCOD",a0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rl),u0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rl),f0=new RegExp("^"+c0+l0+h0+u0+"$"),d0=["material","materials","bones","map"];class p0{constructor(e,t,n){const i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class lt{constructor(e,t,n){this.path=t,this.parsedPath=n||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new lt.Composite(e,t,n):new lt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(e){const t=f0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);d0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=p0;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class m0{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:_s,endingEnd:_s};for(let l=0;l!==o;++l){const u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ld,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case ud:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case qc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===hd;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===cd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=xs,i.endingEnd=xs):(e?i.endingStart=this.zeroSlopeAtStart?xs:_s:i.endingStart=_o,t?i.endingEnd=this.zeroSlopeAtEnd?xs:_s:i.endingEnd=_o)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const g0=new Float32Array(1);class _0 extends Si{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const f=i[h],d=f.name;let p=u[d];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}const _=t&&t._propertyBindings[h].binding.parsedPath;p=new r0(lt.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Vu(new Float32Array(2),new Float32Array(2),1,g0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?So.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=qc),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const u=new m0(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?So.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class hh{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class x0 extends Si{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function uh(s,e,t,n){const i=v0(n);switch(t){case mu:return s*e;case yr:return s*e/i.components*i.byteLength;case Gc:return s*e/i.components*i.byteLength;case _u:return s*e*2/i.components*i.byteLength;case Wc:return s*e*2/i.components*i.byteLength;case gu:return s*e*3/i.components*i.byteLength;case xn:return s*e*4/i.components*i.byteLength;case Xc:return s*e*4/i.components*i.byteLength;case ao:case co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case lo:case ho:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ja:case ec:return Math.max(s,16)*Math.max(e,8)/4;case $a:case Qa:return Math.max(s,8)*Math.max(e,8)/2;case tc:case nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ic:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case xc:case vc:case yc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Mc:case bc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Sc:case Ec:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v0(s){switch(s){case Hn:case uu:return{byteLength:1,components:1};case cr:case fu:case vr:return{byteLength:2,components:1};case Hc:case Vc:return{byteLength:2,components:4};case Hi:case zc:case Rn:return{byteLength:4,components:1};case du:case pu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function qu(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function y0(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],_=h[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const _=h[d];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var M0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,T0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,A0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C0=`#ifdef USE_BATCHING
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
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q0=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,om=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cm=`#ifdef USE_GRADIENTMAP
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
}`,lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xm=`PhysicalMaterial material;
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
#endif`,vm=`struct PhysicalMaterial {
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
}`,ym=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rg=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pg=`#ifdef USE_TRANSMISSION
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
#endif`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`#include <common>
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
}`,Ag=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Cg=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`uniform float scale;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#define LAMBERT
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
}`,Og=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,zg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Gg=`#define PHONG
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
}`,Wg=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,jg=`#define TOON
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
}`,Yg=`uniform float size;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,$g=`uniform vec3 color;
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
}`,Jg=`uniform float rotation;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:M0,alphahash_pars_fragment:b0,alphamap_fragment:S0,alphamap_pars_fragment:E0,alphatest_fragment:w0,alphatest_pars_fragment:T0,aomap_fragment:A0,aomap_pars_fragment:R0,batching_pars_vertex:C0,batching_vertex:P0,begin_vertex:I0,beginnormal_vertex:L0,bsdfs:D0,iridescence_fragment:N0,bumpmap_pars_fragment:U0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:k0,color_fragment:z0,color_pars_fragment:H0,color_pars_vertex:V0,color_vertex:G0,common:W0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:q0,displacementmap_pars_vertex:j0,displacementmap_vertex:Y0,emissivemap_fragment:K0,emissivemap_pars_fragment:Z0,colorspace_fragment:$0,colorspace_pars_fragment:J0,envmap_fragment:Q0,envmap_common_pars_fragment:em,envmap_pars_fragment:tm,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:om,fog_pars_fragment:am,gradientmap_pars_fragment:cm,lightmap_pars_fragment:lm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:_m,lights_physical_fragment:xm,lights_physical_pars_fragment:vm,lights_fragment_begin:ym,lights_fragment_maps:Mm,lights_fragment_end:bm,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:Em,logdepthbuf_pars_vertex:wm,logdepthbuf_vertex:Tm,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Im,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Dm,morphcolor_vertex:Nm,morphnormal_vertex:Um,morphtarget_pars_vertex:Fm,morphtarget_vertex:Om,normal_fragment_begin:Bm,normal_fragment_maps:km,normal_pars_fragment:zm,normal_pars_vertex:Hm,normal_vertex:Vm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:jm,opaque_fragment:Ym,packing:Km,premultiplied_alpha_fragment:Zm,project_vertex:$m,dithering_fragment:Jm,dithering_pars_fragment:Qm,roughnessmap_fragment:eg,roughnessmap_pars_fragment:tg,shadowmap_pars_fragment:ng,shadowmap_pars_vertex:ig,shadowmap_vertex:sg,shadowmask_pars_fragment:rg,skinbase_vertex:og,skinning_pars_vertex:ag,skinning_vertex:cg,skinnormal_vertex:lg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:fg,tonemapping_pars_fragment:dg,transmission_fragment:pg,transmission_pars_fragment:mg,uv_pars_fragment:gg,uv_pars_vertex:_g,uv_vertex:xg,worldpos_vertex:vg,background_vert:yg,background_frag:Mg,backgroundCube_vert:bg,backgroundCube_frag:Sg,cube_vert:Eg,cube_frag:wg,depth_vert:Tg,depth_frag:Ag,distanceRGBA_vert:Rg,distanceRGBA_frag:Cg,equirect_vert:Pg,equirect_frag:Ig,linedashed_vert:Lg,linedashed_frag:Dg,meshbasic_vert:Ng,meshbasic_frag:Ug,meshlambert_vert:Fg,meshlambert_frag:Og,meshmatcap_vert:Bg,meshmatcap_frag:kg,meshnormal_vert:zg,meshnormal_frag:Hg,meshphong_vert:Vg,meshphong_frag:Gg,meshphysical_vert:Wg,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:jg,points_vert:Yg,points_frag:Kg,shadow_vert:Zg,shadow_frag:$g,sprite_vert:Jg,sprite_frag:Qg},Pe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Bn={basic:{uniforms:Gt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Gt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Gt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Gt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Gt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Gt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Gt([Pe.points,Pe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Gt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Gt([Pe.common,Pe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Gt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Gt([Pe.sprite,Pe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Gt([Pe.common,Pe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Gt([Pe.lights,Pe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Bn.physical={uniforms:Gt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const eo={r:0,b:0,g:0},Pi=new vn,e_=new Xe;function t_(s,e,t,n,i,r,o){const a=new Ie(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function p(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1;const E=p(b);E===null?m(a,c):E&&E.isColor&&(m(E,1),v=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,v){const E=p(v);E&&(E.isCubeTexture||E.mapping===Io)?(u===void 0&&(u=new je(new At(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Cs(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Pi.copy(v.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(Pi)),u.material.toneMapped=et.getTransfer(E.colorSpace)!==dt,(h!==E||f!==E.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new je(new en(2,2),new yn({name:"BackgroundMaterial",uniforms:Cs(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=et.getTransfer(E.colorSpace)!==dt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,v){b.getRGB(eo,Tu(s)),n.buffers.color.setClear(eo.r,eo.g,eo.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,m(a,c)},render:_,addToRenderList:g,dispose:x}}function n_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(S,R,D,F,G){let O=!1;const U=h(F,D,R);r!==U&&(r=U,l(r.object)),O=d(S,F,D,G),O&&p(S,F,D,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(S,R,D,F),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,R,D){const F=D.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let O=G[R.id];O===void 0&&(O={},G[R.id]=O);let U=O[F];return U===void 0&&(U=f(c()),O[F]=U),U}function f(S){const R=[],D=[],F=[];for(let G=0;G<t;G++)R[G]=0,D[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,R,D,F){const G=r.attributes,O=R.attributes;let U=0;const Y=D.getAttributes();for(const P in Y)if(Y[P].location>=0){const H=G[P];let J=O[P];if(J===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),H===void 0||H.attribute!==J||J&&H.data!==J.data)return!0;U++}return r.attributesNum!==U||r.index!==F}function p(S,R,D,F){const G={},O=R.attributes;let U=0;const Y=D.getAttributes();for(const P in Y)if(Y[P].location>=0){let H=O[P];H===void 0&&(P==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),P==="instanceColor"&&S.instanceColor&&(H=S.instanceColor));const J={};J.attribute=H,H&&H.data&&(J.data=H.data),G[P]=J,U++}r.attributes=G,r.attributesNum=U,r.index=F}function _(){const S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function g(S){m(S,0)}function m(S,R){const D=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;D[S]=1,F[S]===0&&(s.enableVertexAttribArray(S),F[S]=1),G[S]!==R&&(s.vertexAttribDivisor(S,R),G[S]=R)}function x(){const S=r.newAttributes,R=r.enabledAttributes;for(let D=0,F=R.length;D<F;D++)R[D]!==S[D]&&(s.disableVertexAttribArray(D),R[D]=0)}function b(S,R,D,F,G,O,U){U===!0?s.vertexAttribIPointer(S,R,D,G,O):s.vertexAttribPointer(S,R,D,F,G,O)}function v(S,R,D,F){_();const G=F.attributes,O=D.getAttributes(),U=R.defaultAttributeValues;for(const Y in O){const P=O[Y];if(P.location>=0){let $=G[Y];if($===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&($=S.instanceColor)),$!==void 0){const H=$.normalized,J=$.itemSize,k=e.get($);if(k===void 0)continue;const te=k.buffer,ae=k.type,ue=k.bytesPerElement,K=ae===s.INT||ae===s.UNSIGNED_INT||$.gpuType===zc;if($.isInterleavedBufferAttribute){const B=$.data,de=B.stride,re=$.offset;if(B.isInstancedInterleavedBuffer){for(let q=0;q<P.locationSize;q++)m(P.location+q,B.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let q=0;q<P.locationSize;q++)g(P.location+q);s.bindBuffer(s.ARRAY_BUFFER,te);for(let q=0;q<P.locationSize;q++)b(P.location+q,J/P.locationSize,ae,H,de*ue,(re+J/P.locationSize*q)*ue,K)}else{if($.isInstancedBufferAttribute){for(let B=0;B<P.locationSize;B++)m(P.location+B,$.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let B=0;B<P.locationSize;B++)g(P.location+B);s.bindBuffer(s.ARRAY_BUFFER,te);for(let B=0;B<P.locationSize;B++)b(P.location+B,J/P.locationSize,ae,H,J*ue,J/P.locationSize*B*ue,K)}}else if(U!==void 0){const H=U[Y];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(P.location,H);break;case 3:s.vertexAttrib3fv(P.location,H);break;case 4:s.vertexAttrib4fv(P.location,H);break;default:s.vertexAttrib1fv(P.location,H)}}}}x()}function E(){A();for(const S in n){const R=n[S];for(const D in R){const F=R[D];for(const G in F)u(F[G].object),delete F[G];delete R[D]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const D in R){const F=R[D];for(const G in F)u(F[G].object),delete F[G];delete R[D]}delete n[S.id]}function w(S){for(const R in n){const D=n[R];if(D[S.id]===void 0)continue;const F=D[S.id];for(const G in F)u(F[G].object),delete F[G];delete D[S.id]}}function A(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function i_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_]*f[_];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function s_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==xn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const A=w===vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Hn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Rn&&!A)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:E,maxSamples:y}}function r_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new _i,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?u(null):l();else{const x=r?0:n,b=x*4;let v=m.clippingState||null;c.value=v,v=u(p,f,b,d);for(let E=0;E!==b;++E)v[E]=t[E];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const m=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,v=d;b!==_;++b,v+=4)o.copy(h[b]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function o_(s){let e=new WeakMap;function t(o,a){return a===Ka?o.mapping=Ts:a===Za&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ka||a===Za)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new hp(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const vs=4,fh=[.125,.215,.35,.446,.526,.582],Bi=20,Ma=new il,dh=new Ie;let ba=null,Sa=0,Ea=0,wa=!1;const Ui=(1+Math.sqrt(5))/2,ds=1/Ui,ph=[new L(-Ui,ds,0),new L(Ui,ds,0),new L(-ds,0,Ui),new L(ds,0,Ui),new L(0,Ui,-ds),new L(0,Ui,ds),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],a_=new L;class mh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=a_}=r;ba=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ba,Sa,Ea),this._renderer.xr.enabled=wa,e.scissorTest=!1,to(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ba=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:vr,format:xn,colorSpace:Yt,depthBuffer:!1},i=gh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c_(r)),this._blurMaterial=l_(r,e,t)}return i}_compileMaterial(e){const t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Ma)}_sceneToCubeUV(e,t,n,i,r){const c=new qt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(dh),h.toneMapping=bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const _=new Qt({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new je(new At,_);let m=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,m=!0):(_.color.copy(dh),m=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));const E=this._cubeSize;to(i,v*E,b>2?E:0,E,E),h.setRenderTarget(i),m&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ts||e.mapping===As;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_h());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;to(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ma)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ph[(i-r-1)%ph.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new je(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Bi-1),_=r/p,g=isFinite(r)?1+Math.floor(u*_):Bi;g>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);const m=[];let x=0;for(let w=0;w<Bi;++w){const A=w/_,M=Math.exp(-A*A/2);m.push(M),w===0?x+=M:w<g&&(x+=2*M)}for(let w=0;w<m.length;w++)m[w]=m[w]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;const v=this._sizeLods[i],E=3*v*(i>b-vs?i-b+vs:0),y=4*(this._cubeSize-v);to(t,E,y,3*v,2*v),c.setRenderTarget(t),c.render(h,Ma)}}function c_(s){const e=[],t=[],n=[];let i=s;const r=s-vs+1+fh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-vs?c=fh[o-s+vs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,_=3,g=2,m=1,x=new Float32Array(_*p*d),b=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let y=0;y<d;y++){const w=y%3*2/3-1,A=y>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];x.set(M,_*p*y),b.set(f,g*p*y);const S=[y,y,y,y,y,y];v.set(S,m*p*y)}const E=new St;E.setAttribute("position",new Ct(x,_)),E.setAttribute("uv",new Ct(b,g)),E.setAttribute("faceIndex",new Ct(v,m)),e.push(E),i>vs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gh(s,e,t){const n=new Vi(s,e,t);return n.texture.mapping=Io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function to(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function l_(s,e,t){const n=new Float32Array(Bi),i=new L(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function _h(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ol(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function xh(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ol(){return`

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
	`}function h_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ka||c===Za,u=c===Ts||c===As;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new mh(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new mh(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function u_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function f_(s,e,t,n){const i={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,p=h.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let b=0,v=x.length;b<v;b+=3){const E=x[b+0],y=x[b+1],w=x[b+2];f.push(E,y,y,w,w,E)}}else if(p!==void 0){const x=p.array;_=p.version;for(let b=0,v=x.length/3-1;b<v;b+=3){const E=b+0,y=b+1,w=b+2;f.push(E,y,y,w,w,E)}}else return;const g=new(yu(f)?wu:Eu)(f,1);g.version=_;const m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function d_(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function h(f,d,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*_[x];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function p_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function m_(s,e,t){const n=new WeakMap,i=new ot;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const y=new Float32Array(v*E*4*h),w=new Mu(y,v,E,h);w.type=Rn,w.needsUpdate=!0;const A=b*4;for(let S=0;S<h;S++){const R=g[S],D=m[S],F=x[S],G=v*E*4*S;for(let O=0;O<R.count;O++){const U=O*A;d===!0&&(i.fromBufferAttribute(R,O),y[G+U+0]=i.x,y[G+U+1]=i.y,y[G+U+2]=i.z,y[G+U+3]=0),p===!0&&(i.fromBufferAttribute(D,O),y[G+U+4]=i.x,y[G+U+5]=i.y,y[G+U+6]=i.z,y[G+U+7]=0),_===!0&&(i.fromBufferAttribute(F,O),y[G+U+8]=i.x,y[G+U+9]=i.y,y[G+U+10]=i.z,y[G+U+11]=F.itemSize===4?i.w:1)}}f={count:h,texture:w,size:new be(v,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function g_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const ju=new Rt,vh=new Fu(1,1),Yu=new Mu,Ku=new jd,Zu=new Ru,yh=[],Mh=[],bh=new Float32Array(16),Sh=new Float32Array(9),Eh=new Float32Array(4);function Fs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=yh[i];if(r===void 0&&(r=new Float32Array(i),yh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Pt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function It(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Bo(s,e){let t=Mh[e];t===void 0&&(t=new Int32Array(e),Mh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function __(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function x_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2fv(this.addr,e),It(t,e)}}function v_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;s.uniform3fv(this.addr,e),It(t,e)}}function y_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4fv(this.addr,e),It(t,e)}}function M_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Eh.set(n),s.uniformMatrix2fv(this.addr,!1,Eh),It(t,n)}}function b_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;Sh.set(n),s.uniformMatrix3fv(this.addr,!1,Sh),It(t,n)}}function S_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,n))return;bh.set(n),s.uniformMatrix4fv(this.addr,!1,bh),It(t,n)}}function E_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function w_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2iv(this.addr,e),It(t,e)}}function T_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;s.uniform3iv(this.addr,e),It(t,e)}}function A_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4iv(this.addr,e),It(t,e)}}function R_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function C_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;s.uniform2uiv(this.addr,e),It(t,e)}}function P_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;s.uniform3uiv(this.addr,e),It(t,e)}}function I_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;s.uniform4uiv(this.addr,e),It(t,e)}}function L_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(vh.compareFunction=vu,r=vh):r=ju,t.setTexture2D(e||r,i)}function D_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ku,i)}function N_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Zu,i)}function U_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Yu,i)}function F_(s){switch(s){case 5126:return __;case 35664:return x_;case 35665:return v_;case 35666:return y_;case 35674:return M_;case 35675:return b_;case 35676:return S_;case 5124:case 35670:return E_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}function O_(s,e){s.uniform1fv(this.addr,e)}function B_(s,e){const t=Fs(e,this.size,2);s.uniform2fv(this.addr,t)}function k_(s,e){const t=Fs(e,this.size,3);s.uniform3fv(this.addr,t)}function z_(s,e){const t=Fs(e,this.size,4);s.uniform4fv(this.addr,t)}function H_(s,e){const t=Fs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function V_(s,e){const t=Fs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function G_(s,e){const t=Fs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function W_(s,e){s.uniform1iv(this.addr,e)}function X_(s,e){s.uniform2iv(this.addr,e)}function q_(s,e){s.uniform3iv(this.addr,e)}function j_(s,e){s.uniform4iv(this.addr,e)}function Y_(s,e){s.uniform1uiv(this.addr,e)}function K_(s,e){s.uniform2uiv(this.addr,e)}function Z_(s,e){s.uniform3uiv(this.addr,e)}function $_(s,e){s.uniform4uiv(this.addr,e)}function J_(s,e,t){const n=this.cache,i=e.length,r=Bo(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||ju,r[o])}function Q_(s,e,t){const n=this.cache,i=e.length,r=Bo(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ku,r[o])}function e1(s,e,t){const n=this.cache,i=e.length,r=Bo(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Zu,r[o])}function t1(s,e,t){const n=this.cache,i=e.length,r=Bo(t,i);Pt(n,r)||(s.uniform1iv(this.addr,r),It(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Yu,r[o])}function n1(s){switch(s){case 5126:return O_;case 35664:return B_;case 35665:return k_;case 35666:return z_;case 35674:return H_;case 35675:return V_;case 35676:return G_;case 5124:case 35670:return W_;case 35667:case 35671:return X_;case 35668:case 35672:return q_;case 35669:case 35673:return j_;case 5125:return Y_;case 36294:return K_;case 36295:return Z_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}class i1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=F_(t.type)}}class s1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n1(t.type)}}class r1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Ta=/(\w+)(\])?(\[|\.)?/g;function wh(s,e){s.seq.push(e),s.map[e.id]=e}function o1(s,e,t){const n=s.name,i=n.length;for(Ta.lastIndex=0;;){const r=Ta.exec(n),o=Ta.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){wh(t,l===void 0?new i1(a,s,e):new s1(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new r1(a),wh(t,h)),t=h}}}class uo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);o1(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Th(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const a1=37297;let c1=0;function l1(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Ah=new Ke;function h1(s){et._getMatrix(Ah,et.workingColorSpace,s);const e=`mat3( ${Ah.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case xo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Rh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+l1(s.getShaderSource(e),a)}else return r}function u1(s,e){const t=h1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function f1(s,e){let t;switch(e){case ed:t="Linear";break;case td:t="Reinhard";break;case nd:t="Cineon";break;case id:t="ACESFilmic";break;case rd:t="AgX";break;case od:t="Neutral";break;case sd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const no=new L;function d1(){et.getLuminanceCoefficients(no);const s=no.x.toFixed(4),e=no.y.toFixed(4),t=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function m1(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function g1(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Qs(s){return s!==""}function Ch(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ph(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cc(s){return s.replace(_1,v1)}const x1=new Map;function v1(s,e){let t=Ze[e];if(t===void 0){const n=x1.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Cc(t)}const y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(s){return s.replace(y1,M1)}function M1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Lh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function b1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Bc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Df?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function S1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ts:case As:e="ENVMAP_TYPE_CUBE";break;case Io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case As:e="ENVMAP_MODE_REFRACTION";break}return e}function w1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case kc:e="ENVMAP_BLENDING_MULTIPLY";break;case Jf:e="ENVMAP_BLENDING_MIX";break;case Qf:e="ENVMAP_BLENDING_ADD";break}return e}function T1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function A1(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=b1(t),l=S1(t),u=E1(t),h=w1(t),f=T1(t),d=p1(t),p=m1(r),_=i.createProgram();let g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Qs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Qs).join(`
`),m.length>0&&(m+=`
`)):(g=[Lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),m=[Lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==bi?f1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,u1("linearToOutputTexel",t.outputColorSpace),d1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),o=Cc(o),o=Ch(o,t),o=Ph(o,t),a=Cc(a),a=Ch(a,t),a=Ph(a,t),o=Ih(o),a=Ih(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const b=x+g+o,v=x+m+a,E=Th(i,i.VERTEX_SHADER,b),y=Th(i,i.FRAGMENT_SHADER,v);i.attachShader(_,E),i.attachShader(_,y),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(R){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_)||"",F=i.getShaderInfoLog(E)||"",G=i.getShaderInfoLog(y)||"",O=D.trim(),U=F.trim(),Y=G.trim();let P=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,y);else{const H=Rh(i,E,"vertex"),J=Rh(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+H+`
`+J)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(U===""||Y==="")&&($=!1);$&&(R.diagnostics={runnable:P,programLog:O,vertexShader:{log:U,prefix:g},fragmentShader:{log:Y,prefix:m}})}i.deleteShader(E),i.deleteShader(y),A=new uo(i,_),M=g1(i,_)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,a1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=y,this}let R1=0;class C1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new P1(e),t.set(e,n)),n}}class P1{constructor(e){this.id=R1++,this.code=e,this.usedTimes=0}}function I1(s,e,t,n,i,r,o){const a=new bu,c=new C1,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,S,R,D,F){const G=D.fog,O=F.geometry,U=M.isMeshStandardMaterial?D.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),P=Y&&Y.mapping===Io?Y.image.height:null,$=p[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const H=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,J=H!==void 0?H.length:0;let k=0;O.morphAttributes.position!==void 0&&(k=1),O.morphAttributes.normal!==void 0&&(k=2),O.morphAttributes.color!==void 0&&(k=3);let te,ae,ue,K;if($){const ct=Bn[$];te=ct.vertexShader,ae=ct.fragmentShader}else te=M.vertexShader,ae=M.fragmentShader,c.update(M),ue=c.getVertexShaderID(M),K=c.getFragmentShaderID(M);const B=s.getRenderTarget(),de=s.state.buffers.depth.getReversed(),re=F.isInstancedMesh===!0,q=F.isBatchedMesh===!0,ce=!!M.map,we=!!M.matcap,N=!!Y,xe=!!M.aoMap,Ee=!!M.lightMap,Se=!!M.bumpMap,Ae=!!M.normalMap,rt=!!M.displacementMap,Z=!!M.emissiveMap,W=!!M.metalnessMap,le=!!M.roughnessMap,Ce=M.anisotropy>0,I=M.clearcoat>0,T=M.dispersion>0,V=M.iridescence>0,Q=M.sheen>0,se=M.transmission>0,ee=Ce&&!!M.anisotropyMap,Le=I&&!!M.clearcoatMap,pe=I&&!!M.clearcoatNormalMap,Re=I&&!!M.clearcoatRoughnessMap,oe=V&&!!M.iridescenceMap,he=V&&!!M.iridescenceThicknessMap,Te=Q&&!!M.sheenColorMap,Be=Q&&!!M.sheenRoughnessMap,ve=!!M.specularMap,Me=!!M.specularColorMap,We=!!M.specularIntensityMap,z=se&&!!M.transmissionMap,me=se&&!!M.thicknessMap,ye=!!M.gradientMap,Ne=!!M.alphaMap,ge=M.alphaTest>0,fe=!!M.alphaHash,Oe=!!M.extensions;let qe=bi;M.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(qe=s.toneMapping);const gt={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:te,fragmentShader:ae,defines:M.defines,customVertexShaderID:ue,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:q,batchingColor:q&&F._colorsTexture!==null,instancing:re,instancingColor:re&&F.instanceColor!==null,instancingMorph:re&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:B===null?s.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Yt,alphaToCoverage:!!M.alphaToCoverage,map:ce,matcap:we,envMap:N,envMapMode:N&&Y.mapping,envMapCubeUVHeight:P,aoMap:xe,lightMap:Ee,bumpMap:Se,normalMap:Ae,displacementMap:f&&rt,emissiveMap:Z,normalMapObjectSpace:Ae&&M.normalMapType===md,normalMapTangentSpace:Ae&&M.normalMapType===Lo,metalnessMap:W,roughnessMap:le,anisotropy:Ce,anisotropyMap:ee,clearcoat:I,clearcoatMap:Le,clearcoatNormalMap:pe,clearcoatRoughnessMap:Re,dispersion:T,iridescence:V,iridescenceMap:oe,iridescenceThicknessMap:he,sheen:Q,sheenColorMap:Te,sheenRoughnessMap:Be,specularMap:ve,specularColorMap:Me,specularIntensityMap:We,transmission:se,transmissionMap:z,thicknessMap:me,gradientMap:ye,opaque:M.transparent===!1&&M.blending===bs&&M.alphaToCoverage===!1,alphaMap:Ne,alphaTest:ge,alphaHash:fe,combine:M.combine,mapUv:ce&&_(M.map.channel),aoMapUv:xe&&_(M.aoMap.channel),lightMapUv:Ee&&_(M.lightMap.channel),bumpMapUv:Se&&_(M.bumpMap.channel),normalMapUv:Ae&&_(M.normalMap.channel),displacementMapUv:rt&&_(M.displacementMap.channel),emissiveMapUv:Z&&_(M.emissiveMap.channel),metalnessMapUv:W&&_(M.metalnessMap.channel),roughnessMapUv:le&&_(M.roughnessMap.channel),anisotropyMapUv:ee&&_(M.anisotropyMap.channel),clearcoatMapUv:Le&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:pe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Be&&_(M.sheenRoughnessMap.channel),specularMapUv:ve&&_(M.specularMap.channel),specularColorMapUv:Me&&_(M.specularColorMap.channel),specularIntensityMapUv:We&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:me&&_(M.thicknessMap.channel),alphaMapUv:Ne&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ae||Ce),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(ce||Ne),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:k,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:qe,decodeVideoTexture:ce&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===dt,decodeVideoTextureEmissive:Z&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===dt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$t,flipSided:M.side===kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function m(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(x(S,M),b(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function x(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function b(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const S=p[M.type];let R;if(S){const D=Bn[S];R=op.clone(D.uniforms)}else R=M.uniforms;return R}function E(M,S){let R;for(let D=0,F=u.length;D<F;D++){const G=u[D];if(G.cacheKey===S){R=G,++R.usedTimes;break}}return R===void 0&&(R=new A1(s,S,M,r),u.push(R)),R}function y(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function w(M){c.remove(M)}function A(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:u,dispose:A}}function L1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function D1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Dh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Nh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,p,_,g){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:_,group:g},s[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=_,m.group=g),e++,m}function a(h,f,d,p,_,g){const m=o(h,f,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function c(h,f,d,p,_,g){const m=o(h,f,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||D1),n.length>1&&n.sort(f||Dh),i.length>1&&i.sort(f||Dh)}function u(){for(let h=e,f=s.length;h<f;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function N1(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Nh,s.set(n,[o])):i>=r.length?(o=new Nh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function U1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function F1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let O1=0;function B1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function k1(s){const e=new U1,t=F1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new Xe,o=new Xe;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,x=0,b=0,v=0,E=0,y=0,w=0;l.sort(B1);for(let M=0,S=l.length;M<S;M++){const R=l[M],D=R.color,F=R.intensity,G=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*F,h+=D.g*F,f+=D.b*F;else if(R.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(R.sh.coefficients[U],F);w++}else if(R.isDirectionalLight){const U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Y=R.shadow,P=t.get(R);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize=Y.mapSize,n.directionalShadow[d]=P,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=R.shadow.matrix,x++}n.directional[d]=U,d++}else if(R.isSpotLight){const U=e.get(R);U.position.setFromMatrixPosition(R.matrixWorld),U.color.copy(D).multiplyScalar(F),U.distance=G,U.coneCos=Math.cos(R.angle),U.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),U.decay=R.decay,n.spot[_]=U;const Y=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,Y.updateMatrices(R),R.castShadow&&y++),n.spotLightMatrix[_]=Y.matrix,R.castShadow){const P=t.get(R);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize=Y.mapSize,n.spotShadow[_]=P,n.spotShadowMap[_]=O,v++}_++}else if(R.isRectAreaLight){const U=e.get(R);U.color.copy(D).multiplyScalar(F),U.halfWidth.set(R.width*.5,0,0),U.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=U,g++}else if(R.isPointLight){const U=e.get(R);if(U.color.copy(R.color).multiplyScalar(R.intensity),U.distance=R.distance,U.decay=R.decay,R.castShadow){const Y=R.shadow,P=t.get(R);P.shadowIntensity=Y.intensity,P.shadowBias=Y.bias,P.shadowNormalBias=Y.normalBias,P.shadowRadius=Y.radius,P.shadowMapSize=Y.mapSize,P.shadowCameraNear=Y.camera.near,P.shadowCameraFar=Y.camera.far,n.pointShadow[p]=P,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=R.shadow.matrix,b++}n.point[p]=U,p++}else if(R.isHemisphereLight){const U=e.get(R);U.skyColor.copy(R.color).multiplyScalar(F),U.groundColor.copy(R.groundColor).multiplyScalar(F),n.hemi[m]=U,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==x||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==E||A.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+E-y,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=w,A.directionalLength=d,A.pointLength=p,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=x,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=E,A.numLightProbes=w,n.version=O1++)}function c(l,u){let h=0,f=0,d=0,p=0,_=0;const g=u.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const b=l[m];if(b.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),h++}else if(b.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Uh(s){const e=new k1(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function z1(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Uh(s),e.set(i,[a])):r>=o.length?(a=new Uh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const H1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V1=`uniform sampler2D shadow_pass;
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
}`;function G1(s,e,t){let n=new No;const i=new be,r=new be,o=new ot,a=new Bp({depthPacking:pd}),c=new kp,l={},u=t.maxTextureSize,h={[ii]:kt,[kt]:ii,[$t]:$t},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:H1,fragmentShader:V1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new St;p.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new je(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let m=this.type;this.render=function(y,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const M=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Mi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const F=m!==Jn&&this.type===Jn,G=m===Jn&&this.type!==Jn;for(let O=0,U=y.length;O<U;O++){const Y=y[O],P=Y.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);const $=P.getFrameExtents();if(i.multiply($),r.copy(P.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/$.x),i.x=r.x*$.x,P.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/$.y),i.y=r.y*$.y,P.mapSize.y=r.y)),P.map===null||F===!0||G===!0){const J=this.type!==Jn?{minFilter:jt,magFilter:jt}:{};P.map!==null&&P.map.dispose(),P.map=new Vi(i.x,i.y,J),P.map.texture.name=Y.name+".shadowMap",P.camera.updateProjectionMatrix()}s.setRenderTarget(P.map),s.clear();const H=P.getViewportCount();for(let J=0;J<H;J++){const k=P.getViewport(J);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),D.viewport(o),P.updateMatrices(Y,J),n=P.getFrustum(),v(w,A,P.camera,Y,this.type)}P.isPointLightShadow!==!0&&this.type===Jn&&x(P,A),P.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,S,R)};function x(y,w){const A=e.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Vi(i.x,i.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(w,null,A,f,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(w,null,A,d,_,null)}function b(y,w,A,M){let S=null;const R=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(R!==void 0)S=R;else if(S=A.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const D=S.uuid,F=w.uuid;let G=l[D];G===void 0&&(G={},l[D]=G);let O=G[F];O===void 0&&(O=S.clone(),G[F]=O,w.addEventListener("dispose",E)),S=O}if(S.visible=w.visible,S.wireframe=w.wireframe,M===Jn?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:h[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=s.properties.get(S);D.light=A}return S}function v(y,w,A,M,S){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Jn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);const F=e.update(y),G=y.material;if(Array.isArray(G)){const O=F.groups;for(let U=0,Y=O.length;U<Y;U++){const P=O[U],$=G[P.materialIndex];if($&&$.visible){const H=b(y,$,M,S);y.onBeforeShadow(s,y,w,A,F,H,P),s.renderBufferDirect(A,null,F,H,y,P),y.onAfterShadow(s,y,w,A,F,H,P)}}}else if(G.visible){const O=b(y,G,M,S);y.onBeforeShadow(s,y,w,A,F,O,null),s.renderBufferDirect(A,null,F,O,y,null),y.onAfterShadow(s,y,w,A,F,O,null)}}const D=y.children;for(let F=0,G=D.length;F<G;F++)v(D[F],w,A,M,S)}function E(y){y.target.removeEventListener("dispose",E);for(const A in l){const M=l[A],S=y.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const W1={[Va]:Ga,[Wa]:ja,[Xa]:Ya,[ws]:qa,[Ga]:Va,[ja]:Wa,[Ya]:Xa,[qa]:ws};function X1(s,e){function t(){let z=!1;const me=new ot;let ye=null;const Ne=new ot(0,0,0,0);return{setMask:function(ge){ye!==ge&&!z&&(s.colorMask(ge,ge,ge,ge),ye=ge)},setLocked:function(ge){z=ge},setClear:function(ge,fe,Oe,qe,gt){gt===!0&&(ge*=qe,fe*=qe,Oe*=qe),me.set(ge,fe,Oe,qe),Ne.equals(me)===!1&&(s.clearColor(ge,fe,Oe,qe),Ne.copy(me))},reset:function(){z=!1,ye=null,Ne.set(-1,0,0,0)}}}function n(){let z=!1,me=!1,ye=null,Ne=null,ge=null;return{setReversed:function(fe){if(me!==fe){const Oe=e.get("EXT_clip_control");fe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),me=fe;const qe=ge;ge=null,this.setClear(qe)}},getReversed:function(){return me},setTest:function(fe){fe?B(s.DEPTH_TEST):de(s.DEPTH_TEST)},setMask:function(fe){ye!==fe&&!z&&(s.depthMask(fe),ye=fe)},setFunc:function(fe){if(me&&(fe=W1[fe]),Ne!==fe){switch(fe){case Va:s.depthFunc(s.NEVER);break;case Ga:s.depthFunc(s.ALWAYS);break;case Wa:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case Xa:s.depthFunc(s.EQUAL);break;case qa:s.depthFunc(s.GEQUAL);break;case ja:s.depthFunc(s.GREATER);break;case Ya:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ne=fe}},setLocked:function(fe){z=fe},setClear:function(fe){ge!==fe&&(me&&(fe=1-fe),s.clearDepth(fe),ge=fe)},reset:function(){z=!1,ye=null,Ne=null,ge=null,me=!1}}}function i(){let z=!1,me=null,ye=null,Ne=null,ge=null,fe=null,Oe=null,qe=null,gt=null;return{setTest:function(ct){z||(ct?B(s.STENCIL_TEST):de(s.STENCIL_TEST))},setMask:function(ct){me!==ct&&!z&&(s.stencilMask(ct),me=ct)},setFunc:function(ct,Wn,Dn){(ye!==ct||Ne!==Wn||ge!==Dn)&&(s.stencilFunc(ct,Wn,Dn),ye=ct,Ne=Wn,ge=Dn)},setOp:function(ct,Wn,Dn){(fe!==ct||Oe!==Wn||qe!==Dn)&&(s.stencilOp(ct,Wn,Dn),fe=ct,Oe=Wn,qe=Dn)},setLocked:function(ct){z=ct},setClear:function(ct){gt!==ct&&(s.clearStencil(ct),gt=ct)},reset:function(){z=!1,me=null,ye=null,Ne=null,ge=null,fe=null,Oe=null,qe=null,gt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,x=null,b=null,v=null,E=null,y=null,w=new Ie(0,0,0),A=0,M=!1,S=null,R=null,D=null,F=null,G=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Y=0;const P=s.getParameter(s.VERSION);P.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(P)[1]),U=Y>=1):P.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),U=Y>=2);let $=null,H={};const J=s.getParameter(s.SCISSOR_BOX),k=s.getParameter(s.VIEWPORT),te=new ot().fromArray(J),ae=new ot().fromArray(k);function ue(z,me,ye,Ne){const ge=new Uint8Array(4),fe=s.createTexture();s.bindTexture(z,fe),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<ye;Oe++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,Ne,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(me+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return fe}const K={};K[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(s.DEPTH_TEST),o.setFunc(ws),Se(!1),Ae(vl),B(s.CULL_FACE),xe(Mi);function B(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function de(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function re(z,me){return h[z]!==me?(s.bindFramebuffer(z,me),h[z]=me,z===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=me),z===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=me),!0):!1}function q(z,me){let ye=d,Ne=!1;if(z){ye=f.get(me),ye===void 0&&(ye=[],f.set(me,ye));const ge=z.textures;if(ye.length!==ge.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,Oe=ge.length;fe<Oe;fe++)ye[fe]=s.COLOR_ATTACHMENT0+fe;ye.length=ge.length,Ne=!0}}else ye[0]!==s.BACK&&(ye[0]=s.BACK,Ne=!0);Ne&&s.drawBuffers(ye)}function ce(z){return p!==z?(s.useProgram(z),p=z,!0):!1}const we={[Oi]:s.FUNC_ADD,[Uf]:s.FUNC_SUBTRACT,[Ff]:s.FUNC_REVERSE_SUBTRACT};we[Of]=s.MIN,we[Bf]=s.MAX;const N={[kf]:s.ZERO,[zf]:s.ONE,[Hf]:s.SRC_COLOR,[za]:s.SRC_ALPHA,[jf]:s.SRC_ALPHA_SATURATE,[Xf]:s.DST_COLOR,[Gf]:s.DST_ALPHA,[Vf]:s.ONE_MINUS_SRC_COLOR,[Ha]:s.ONE_MINUS_SRC_ALPHA,[qf]:s.ONE_MINUS_DST_COLOR,[Wf]:s.ONE_MINUS_DST_ALPHA,[Yf]:s.CONSTANT_COLOR,[Kf]:s.ONE_MINUS_CONSTANT_COLOR,[Zf]:s.CONSTANT_ALPHA,[$f]:s.ONE_MINUS_CONSTANT_ALPHA};function xe(z,me,ye,Ne,ge,fe,Oe,qe,gt,ct){if(z===Mi){_===!0&&(de(s.BLEND),_=!1);return}if(_===!1&&(B(s.BLEND),_=!0),z!==Nf){if(z!==g||ct!==M){if((m!==Oi||v!==Oi)&&(s.blendEquation(s.FUNC_ADD),m=Oi,v=Oi),ct)switch(z){case bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ka:s.blendFunc(s.ONE,s.ONE);break;case yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ml:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ka:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ml:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,b=null,E=null,y=null,w.set(0,0,0),A=0,g=z,M=ct}return}ge=ge||me,fe=fe||ye,Oe=Oe||Ne,(me!==m||ge!==v)&&(s.blendEquationSeparate(we[me],we[ge]),m=me,v=ge),(ye!==x||Ne!==b||fe!==E||Oe!==y)&&(s.blendFuncSeparate(N[ye],N[Ne],N[fe],N[Oe]),x=ye,b=Ne,E=fe,y=Oe),(qe.equals(w)===!1||gt!==A)&&(s.blendColor(qe.r,qe.g,qe.b,gt),w.copy(qe),A=gt),g=z,M=!1}function Ee(z,me){z.side===$t?de(s.CULL_FACE):B(s.CULL_FACE);let ye=z.side===kt;me&&(ye=!ye),Se(ye),z.blending===bs&&z.transparent===!1?xe(Mi):xe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const Ne=z.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Z(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?B(s.SAMPLE_ALPHA_TO_COVERAGE):de(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(z){S!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),S=z)}function Ae(z){z!==If?(B(s.CULL_FACE),z!==R&&(z===vl?s.cullFace(s.BACK):z===Lf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):de(s.CULL_FACE),R=z}function rt(z){z!==D&&(U&&s.lineWidth(z),D=z)}function Z(z,me,ye){z?(B(s.POLYGON_OFFSET_FILL),(F!==me||G!==ye)&&(s.polygonOffset(me,ye),F=me,G=ye)):de(s.POLYGON_OFFSET_FILL)}function W(z){z?B(s.SCISSOR_TEST):de(s.SCISSOR_TEST)}function le(z){z===void 0&&(z=s.TEXTURE0+O-1),$!==z&&(s.activeTexture(z),$=z)}function Ce(z,me,ye){ye===void 0&&($===null?ye=s.TEXTURE0+O-1:ye=$);let Ne=H[ye];Ne===void 0&&(Ne={type:void 0,texture:void 0},H[ye]=Ne),(Ne.type!==z||Ne.texture!==me)&&($!==ye&&(s.activeTexture(ye),$=ye),s.bindTexture(z,me||K[z]),Ne.type=z,Ne.texture=me)}function I(){const z=H[$];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function oe(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(z){te.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),te.copy(z))}function Be(z){ae.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),ae.copy(z))}function ve(z,me){let ye=l.get(me);ye===void 0&&(ye=new WeakMap,l.set(me,ye));let Ne=ye.get(z);Ne===void 0&&(Ne=s.getUniformBlockIndex(me,z.name),ye.set(z,Ne))}function Me(z,me){const Ne=l.get(me).get(z);c.get(me)!==Ne&&(s.uniformBlockBinding(me,Ne,z.__bindingPointIndex),c.set(me,Ne))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},$=null,H={},h={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,x=null,b=null,v=null,E=null,y=null,w=new Ie(0,0,0),A=0,M=!1,S=null,R=null,D=null,F=null,G=null,te.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:B,disable:de,bindFramebuffer:re,drawBuffers:q,useProgram:ce,setBlending:xe,setMaterial:Ee,setFlipSided:Se,setCullFace:Ae,setLineWidth:rt,setPolygonOffset:Z,setScissorTest:W,activeTexture:le,bindTexture:Ce,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:oe,texImage3D:he,updateUBOMapping:ve,uniformBlockBinding:Me,texStorage2D:pe,texStorage3D:Re,texSubImage2D:Q,texSubImage3D:se,compressedTexSubImage2D:ee,compressedTexSubImage3D:Le,scissor:Te,viewport:Be,reset:We}}function q1(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,T){return d?new OffscreenCanvas(I,T):pr("canvas")}function _(I,T,V){let Q=1;const se=Ce(I);if((se.width>V||se.height>V)&&(Q=V/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ee=Math.floor(Q*se.width),Le=Math.floor(Q*se.height);h===void 0&&(h=p(ee,Le));const pe=T?p(ee,Le):h;return pe.width=ee,pe.height=Le,pe.getContext("2d").drawImage(I,0,0,ee,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Le+")."),pe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,T,V,Q,se=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ee=T;if(T===s.RED&&(V===s.FLOAT&&(ee=s.R32F),V===s.HALF_FLOAT&&(ee=s.R16F),V===s.UNSIGNED_BYTE&&(ee=s.R8)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.R8UI),V===s.UNSIGNED_SHORT&&(ee=s.R16UI),V===s.UNSIGNED_INT&&(ee=s.R32UI),V===s.BYTE&&(ee=s.R8I),V===s.SHORT&&(ee=s.R16I),V===s.INT&&(ee=s.R32I)),T===s.RG&&(V===s.FLOAT&&(ee=s.RG32F),V===s.HALF_FLOAT&&(ee=s.RG16F),V===s.UNSIGNED_BYTE&&(ee=s.RG8)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RG8UI),V===s.UNSIGNED_SHORT&&(ee=s.RG16UI),V===s.UNSIGNED_INT&&(ee=s.RG32UI),V===s.BYTE&&(ee=s.RG8I),V===s.SHORT&&(ee=s.RG16I),V===s.INT&&(ee=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),V===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),V===s.UNSIGNED_INT&&(ee=s.RGB32UI),V===s.BYTE&&(ee=s.RGB8I),V===s.SHORT&&(ee=s.RGB16I),V===s.INT&&(ee=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),V===s.UNSIGNED_INT&&(ee=s.RGBA32UI),V===s.BYTE&&(ee=s.RGBA8I),V===s.SHORT&&(ee=s.RGBA16I),V===s.INT&&(ee=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),T===s.RGBA){const Le=se?xo:et.getTransfer(Q);V===s.FLOAT&&(ee=s.RGBA32F),V===s.HALF_FLOAT&&(ee=s.RGBA16F),V===s.UNSIGNED_BYTE&&(ee=Le===dt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(I,T){let V;return I?T===null||T===Hi||T===lr?V=s.DEPTH24_STENCIL8:T===Rn?V=s.DEPTH32F_STENCIL8:T===cr&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===lr?V=s.DEPTH_COMPONENT24:T===Rn?V=s.DEPTH_COMPONENT32F:T===cr&&(V=s.DEPTH_COMPONENT16),V}function E(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==jt&&I.minFilter!==Jt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function y(I){const T=I.target;T.removeEventListener("dispose",y),A(T),T.isVideoTexture&&u.delete(T)}function w(I){const T=I.target;T.removeEventListener("dispose",w),S(T)}function A(I){const T=n.get(I);if(T.__webglInit===void 0)return;const V=I.source,Q=f.get(V);if(Q){const se=Q[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&M(I),Object.keys(Q).length===0&&f.delete(V)}n.remove(I)}function M(I){const T=n.get(I);s.deleteTexture(T.__webglTexture);const V=I.source,Q=f.get(V);delete Q[T.__cacheKey],o.memory.textures--}function S(I){const T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let se=0;se<T.__webglFramebuffer[Q].length;se++)s.deleteFramebuffer(T.__webglFramebuffer[Q][se]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=I.textures;for(let Q=0,se=V.length;Q<se;Q++){const ee=n.get(V[Q]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(V[Q])}n.remove(I)}let R=0;function D(){R=0}function F(){const I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function G(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function O(I,T){const V=n.get(I);if(I.isVideoTexture&&W(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){const Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,I,T);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function U(I,T){const V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){K(V,I,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function Y(I,T){const V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){K(V,I,T);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function P(I,T){const V=n.get(I);if(I.version>0&&V.__version!==I.version){B(V,I,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}const $={[si]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[go]:s.MIRRORED_REPEAT},H={[jt]:s.NEAREST,[hu]:s.NEAREST_MIPMAP_NEAREST,[Js]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[oo]:s.LINEAR_MIPMAP_NEAREST,[kn]:s.LINEAR_MIPMAP_LINEAR},J={[gd]:s.NEVER,[bd]:s.ALWAYS,[_d]:s.LESS,[vu]:s.LEQUAL,[xd]:s.EQUAL,[Md]:s.GEQUAL,[vd]:s.GREATER,[yd]:s.NOTEQUAL};function k(I,T){if(T.type===Rn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Jt||T.magFilter===oo||T.magFilter===Js||T.magFilter===kn||T.minFilter===Jt||T.minFilter===oo||T.minFilter===Js||T.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,$[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,$[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,$[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,H[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==Js&&T.minFilter!==kn||T.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(I,T){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",y));const Q=T.source;let se=f.get(Q);se===void 0&&(se={},f.set(Q,se));const ee=G(T);if(ee!==I.__cacheKey){se[ee]===void 0&&(se[ee]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),se[ee].usedTimes++;const Le=se[I.__cacheKey];Le!==void 0&&(se[I.__cacheKey].usedTimes--,Le.usedTimes===0&&M(T)),I.__cacheKey=ee,I.__webglTexture=se[ee].texture}return V}function ae(I,T,V){return Math.floor(Math.floor(I/V)/T)}function ue(I,T,V,Q){const ee=I.updateRanges;if(ee.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,Q,T.data);else{ee.sort((he,Te)=>he.start-Te.start);let Le=0;for(let he=1;he<ee.length;he++){const Te=ee[Le],Be=ee[he],ve=Te.start+Te.count,Me=ae(Be.start,T.width,4),We=ae(Te.start,T.width,4);Be.start<=ve+1&&Me===We&&ae(Be.start+Be.count-1,T.width,4)===Me?Te.count=Math.max(Te.count,Be.start+Be.count-Te.start):(++Le,ee[Le]=Be)}ee.length=Le+1;const pe=s.getParameter(s.UNPACK_ROW_LENGTH),Re=s.getParameter(s.UNPACK_SKIP_PIXELS),oe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let he=0,Te=ee.length;he<Te;he++){const Be=ee[he],ve=Math.floor(Be.start/4),Me=Math.ceil(Be.count/4),We=ve%T.width,z=Math.floor(ve/T.width),me=Me,ye=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,We),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),t.texSubImage2D(s.TEXTURE_2D,0,We,z,me,ye,V,Q,T.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,pe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Re),s.pixelStorei(s.UNPACK_SKIP_ROWS,oe)}}function K(I,T,V){let Q=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=s.TEXTURE_3D);const se=te(I,T),ee=T.source;t.bindTexture(Q,I.__webglTexture,s.TEXTURE0+V);const Le=n.get(ee);if(ee.version!==Le.__version||se===!0){t.activeTexture(s.TEXTURE0+V);const pe=et.getPrimaries(et.workingColorSpace),Re=T.colorSpace===xi?null:et.getPrimaries(T.colorSpace),oe=T.colorSpace===xi||pe===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let he=_(T.image,!1,i.maxTextureSize);he=le(T,he);const Te=r.convert(T.format,T.colorSpace),Be=r.convert(T.type);let ve=b(T.internalFormat,Te,Be,T.colorSpace,T.isVideoTexture);k(Q,T);let Me;const We=T.mipmaps,z=T.isVideoTexture!==!0,me=Le.__version===void 0||se===!0,ye=ee.dataReady,Ne=E(T,he);if(T.isDepthTexture)ve=v(T.format===ur,T.type),me&&(z?t.texStorage2D(s.TEXTURE_2D,1,ve,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,ve,he.width,he.height,0,Te,Be,null));else if(T.isDataTexture)if(We.length>0){z&&me&&t.texStorage2D(s.TEXTURE_2D,Ne,ve,We[0].width,We[0].height);for(let ge=0,fe=We.length;ge<fe;ge++)Me=We[ge],z?ye&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Me.width,Me.height,Te,Be,Me.data):t.texImage2D(s.TEXTURE_2D,ge,ve,Me.width,Me.height,0,Te,Be,Me.data);T.generateMipmaps=!1}else z?(me&&t.texStorage2D(s.TEXTURE_2D,Ne,ve,he.width,he.height),ye&&ue(T,he,Te,Be)):t.texImage2D(s.TEXTURE_2D,0,ve,he.width,he.height,0,Te,Be,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){z&&me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,ve,We[0].width,We[0].height,he.depth);for(let ge=0,fe=We.length;ge<fe;ge++)if(Me=We[ge],T.format!==xn)if(Te!==null)if(z){if(ye)if(T.layerUpdates.size>0){const Oe=uh(Me.width,Me.height,T.format,T.type);for(const qe of T.layerUpdates){const gt=Me.data.subarray(qe*Oe/Me.data.BYTES_PER_ELEMENT,(qe+1)*Oe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,qe,Me.width,Me.height,1,Te,gt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,Me.width,Me.height,he.depth,Te,Me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,ve,Me.width,Me.height,he.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ye&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,Me.width,Me.height,he.depth,Te,Be,Me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,ve,Me.width,Me.height,he.depth,0,Te,Be,Me.data)}else{z&&me&&t.texStorage2D(s.TEXTURE_2D,Ne,ve,We[0].width,We[0].height);for(let ge=0,fe=We.length;ge<fe;ge++)Me=We[ge],T.format!==xn?Te!==null?z?ye&&t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,Me.width,Me.height,Te,Me.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,ve,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ye&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Me.width,Me.height,Te,Be,Me.data):t.texImage2D(s.TEXTURE_2D,ge,ve,Me.width,Me.height,0,Te,Be,Me.data)}else if(T.isDataArrayTexture)if(z){if(me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,ve,he.width,he.height,he.depth),ye)if(T.layerUpdates.size>0){const ge=uh(he.width,he.height,T.format,T.type);for(const fe of T.layerUpdates){const Oe=he.data.subarray(fe*ge/he.data.BYTES_PER_ELEMENT,(fe+1)*ge/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,fe,he.width,he.height,1,Te,Be,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Te,Be,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ve,he.width,he.height,he.depth,0,Te,Be,he.data);else if(T.isData3DTexture)z?(me&&t.texStorage3D(s.TEXTURE_3D,Ne,ve,he.width,he.height,he.depth),ye&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Te,Be,he.data)):t.texImage3D(s.TEXTURE_3D,0,ve,he.width,he.height,he.depth,0,Te,Be,he.data);else if(T.isFramebufferTexture){if(me)if(z)t.texStorage2D(s.TEXTURE_2D,Ne,ve,he.width,he.height);else{let ge=he.width,fe=he.height;for(let Oe=0;Oe<Ne;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,ve,ge,fe,0,Te,Be,null),ge>>=1,fe>>=1}}else if(We.length>0){if(z&&me){const ge=Ce(We[0]);t.texStorage2D(s.TEXTURE_2D,Ne,ve,ge.width,ge.height)}for(let ge=0,fe=We.length;ge<fe;ge++)Me=We[ge],z?ye&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,Te,Be,Me):t.texImage2D(s.TEXTURE_2D,ge,ve,Te,Be,Me);T.generateMipmaps=!1}else if(z){if(me){const ge=Ce(he);t.texStorage2D(s.TEXTURE_2D,Ne,ve,ge.width,ge.height)}ye&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,Be,he)}else t.texImage2D(s.TEXTURE_2D,0,ve,Te,Be,he);g(T)&&m(Q),Le.__version=ee.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function B(I,T,V){if(T.image.length!==6)return;const Q=te(I,T),se=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+V);const ee=n.get(se);if(se.version!==ee.__version||Q===!0){t.activeTexture(s.TEXTURE0+V);const Le=et.getPrimaries(et.workingColorSpace),pe=T.colorSpace===xi?null:et.getPrimaries(T.colorSpace),Re=T.colorSpace===xi||Le===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const oe=T.isCompressedTexture||T.image[0].isCompressedTexture,he=T.image[0]&&T.image[0].isDataTexture,Te=[];for(let fe=0;fe<6;fe++)!oe&&!he?Te[fe]=_(T.image[fe],!0,i.maxCubemapSize):Te[fe]=he?T.image[fe].image:T.image[fe],Te[fe]=le(T,Te[fe]);const Be=Te[0],ve=r.convert(T.format,T.colorSpace),Me=r.convert(T.type),We=b(T.internalFormat,ve,Me,T.colorSpace),z=T.isVideoTexture!==!0,me=ee.__version===void 0||Q===!0,ye=se.dataReady;let Ne=E(T,Be);k(s.TEXTURE_CUBE_MAP,T);let ge;if(oe){z&&me&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,We,Be.width,Be.height);for(let fe=0;fe<6;fe++){ge=Te[fe].mipmaps;for(let Oe=0;Oe<ge.length;Oe++){const qe=ge[Oe];T.format!==xn?ve!==null?z?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe,0,0,qe.width,qe.height,ve,qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe,We,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe,0,0,qe.width,qe.height,ve,Me,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe,We,qe.width,qe.height,0,ve,Me,qe.data)}}}else{if(ge=T.mipmaps,z&&me){ge.length>0&&Ne++;const fe=Ce(Te[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,We,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(he){z?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Te[fe].width,Te[fe].height,ve,Me,Te[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,We,Te[fe].width,Te[fe].height,0,ve,Me,Te[fe].data);for(let Oe=0;Oe<ge.length;Oe++){const gt=ge[Oe].image[fe].image;z?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe+1,0,0,gt.width,gt.height,ve,Me,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe+1,We,gt.width,gt.height,0,ve,Me,gt.data)}}else{z?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,ve,Me,Te[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,We,ve,Me,Te[fe]);for(let Oe=0;Oe<ge.length;Oe++){const qe=ge[Oe];z?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe+1,0,0,ve,Me,qe.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Oe+1,We,ve,Me,qe.image[fe])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),ee.__version=se.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function de(I,T,V,Q,se,ee){const Le=r.convert(V.format,V.colorSpace),pe=r.convert(V.type),Re=b(V.internalFormat,Le,pe,V.colorSpace),oe=n.get(T),he=n.get(V);if(he.__renderTarget=T,!oe.__hasExternalTextures){const Te=Math.max(1,T.width>>ee),Be=Math.max(1,T.height>>ee);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,Re,Te,Be,T.depth,0,Le,pe,null):t.texImage2D(se,ee,Re,Te,Be,0,Le,pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Z(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,se,he.__webglTexture,0,rt(T)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,se,he.__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(I,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){const Q=T.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,ee=v(T.stencilBuffer,se),Le=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=rt(T);Z(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe,ee,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ee,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,I)}else{const Q=T.textures;for(let se=0;se<Q.length;se++){const ee=Q[se],Le=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),Re=b(ee.internalFormat,Le,pe,ee.colorSpace),oe=rt(T);V&&Z(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,Re,T.width,T.height):Z(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,oe,Re,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Re,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function q(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);const se=Q.__webglTexture,ee=rt(T);if(T.depthTexture.format===hr)Z(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(T.depthTexture.format===ur)Z(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ce(I){const T=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const Q=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=Q}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Q=I.texture.mipmaps;Q&&Q.length>0?q(T.__webglFramebuffer[0],I):q(T.__webglFramebuffer,I)}else if(V){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=s.createRenderbuffer(),re(T.__webglDepthbuffer[Q],I,!1);else{const se=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ee)}}else{const Q=I.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),re(T.__webglDepthbuffer,I,!1);else{const se=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ee)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function we(I,T,V){const Q=n.get(I);T!==void 0&&de(Q.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&ce(I)}function N(I){const T=I.texture,V=n.get(I),Q=n.get(T);I.addEventListener("dispose",w);const se=I.textures,ee=I.isWebGLCubeRenderTarget===!0,Le=se.length>1;if(Le||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=T.version,o.memory.textures++),ee){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let Re=0;Re<T.mipmaps.length;Re++)V.__webglFramebuffer[pe][Re]=s.createFramebuffer()}else V.__webglFramebuffer[pe]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<T.mipmaps.length;pe++)V.__webglFramebuffer[pe]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Le)for(let pe=0,Re=se.length;pe<Re;pe++){const oe=n.get(se[pe]);oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Z(I)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pe=0;pe<se.length;pe++){const Re=se[pe];V.__webglColorRenderbuffer[pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[pe]);const oe=r.convert(Re.format,Re.colorSpace),he=r.convert(Re.type),Te=b(Re.internalFormat,oe,he,Re.colorSpace,I.isXRRenderTarget===!0),Be=rt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,Te,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,V.__webglColorRenderbuffer[pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),re(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),k(s.TEXTURE_CUBE_MAP,T);for(let pe=0;pe<6;pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)de(V.__webglFramebuffer[pe][Re],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re);else de(V.__webglFramebuffer[pe],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(T)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let pe=0,Re=se.length;pe<Re;pe++){const oe=se[pe],he=n.get(oe);let Te=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Te=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,he.__webglTexture),k(Te,oe),de(V.__webglFramebuffer,I,oe,s.COLOR_ATTACHMENT0+pe,Te,0),g(oe)&&m(Te)}t.unbindTexture()}else{let pe=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,Q.__webglTexture),k(pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)de(V.__webglFramebuffer[Re],I,T,s.COLOR_ATTACHMENT0,pe,Re);else de(V.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,pe,0);g(T)&&m(pe),t.unbindTexture()}I.depthBuffer&&ce(I)}function xe(I){const T=I.textures;for(let V=0,Q=T.length;V<Q;V++){const se=T[V];if(g(se)){const ee=x(I),Le=n.get(se).__webglTexture;t.bindTexture(ee,Le),m(ee),t.unbindTexture()}}}const Ee=[],Se=[];function Ae(I){if(I.samples>0){if(Z(I)===!1){const T=I.textures,V=I.width,Q=I.height;let se=s.COLOR_BUFFER_BIT;const ee=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(I),pe=T.length>1;if(pe)for(let oe=0;oe<T.length;oe++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);const Re=I.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let oe=0;oe<T.length;oe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[oe]);const he=n.get(T[oe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,V,Q,0,0,V,Q,se,s.NEAREST),c===!0&&(Ee.length=0,Se.length=0,Ee.push(s.COLOR_ATTACHMENT0+oe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ee.push(ee),Se.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Se)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pe)for(let oe=0;oe<T.length;oe++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.RENDERBUFFER,Le.__webglColorRenderbuffer[oe]);const he=n.get(T[oe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+oe,s.TEXTURE_2D,he,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function rt(I){return Math.min(i.maxSamples,I.samples)}function Z(I){const T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function W(I){const T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function le(I,T){const V=I.colorSpace,Q=I.format,se=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Yt&&V!==xi&&(et.getTransfer(V)===dt?(Q!==xn||se!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Ce(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=Y,this.setTextureCube=P,this.rebindTextures=we,this.setupRenderTarget=N,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Z}function j1(s,e){function t(n,i=xi){let r;const o=et.getTransfer(i);if(n===Hn)return s.UNSIGNED_BYTE;if(n===Hc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===du)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===uu)return s.BYTE;if(n===fu)return s.SHORT;if(n===cr)return s.UNSIGNED_SHORT;if(n===zc)return s.INT;if(n===Hi)return s.UNSIGNED_INT;if(n===Rn)return s.FLOAT;if(n===vr)return s.HALF_FLOAT;if(n===mu)return s.ALPHA;if(n===gu)return s.RGB;if(n===xn)return s.RGBA;if(n===hr)return s.DEPTH_COMPONENT;if(n===ur)return s.DEPTH_STENCIL;if(n===yr)return s.RED;if(n===Gc)return s.RED_INTEGER;if(n===_u)return s.RG;if(n===Wc)return s.RG_INTEGER;if(n===Xc)return s.RGBA_INTEGER;if(n===ao||n===co||n===lo||n===ho)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ja||n===Qa||n===ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===nc)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===vc||n===yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===bc||n===Sc||n===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K1=`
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

}`;class Z1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new yn({vertexShader:Y1,fragmentShader:K1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $1 extends Si{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new Z1,m={},x=t.getContextAttributes();let b=null,v=null;const E=[],y=[],w=new be;let A=null;const M=new qt;M.viewport=new ot;const S=new qt;S.viewport=new ot;const R=[M,S],D=new s0;let F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let B=E[K];return B===void 0&&(B=new la,E[K]=B),B.getTargetRaySpace()},this.getControllerGrip=function(K){let B=E[K];return B===void 0&&(B=new la,E[K]=B),B.getGripSpace()},this.getHand=function(K){let B=E[K];return B===void 0&&(B=new la,E[K]=B),B.getHandSpace()};function O(K){const B=y.indexOf(K.inputSource);if(B===-1)return;const de=E[B];de!==void 0&&(de.update(K.inputSource,K.frame,l||o),de.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",Y);for(let K=0;K<E.length;K++){const B=y[K];B!==null&&(y[K]=null,E[K].disconnect(B))}F=null,G=null,g.reset();for(const K in m)delete m[K];e.setRenderTarget(b),d=null,f=null,h=null,i=null,v=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",U),i.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,re=null,q=null;x.depth&&(q=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?ur:hr,re=x.stencil?lr:Hi);const ce={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ce),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Vi(f.textureWidth,f.textureHeight,{format:xn,type:Hn,depthTexture:new Fu(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const de={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Vi(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(K){for(let B=0;B<K.removed.length;B++){const de=K.removed[B],re=y.indexOf(de);re>=0&&(y[re]=null,E[re].disconnect(de))}for(let B=0;B<K.added.length;B++){const de=K.added[B];let re=y.indexOf(de);if(re===-1){for(let ce=0;ce<E.length;ce++)if(ce>=y.length){y.push(de),re=ce;break}else if(y[ce]===null){y[ce]=de,re=ce;break}if(re===-1)break}const q=E[re];q&&q.connect(de)}}const P=new L,$=new L;function H(K,B,de){P.setFromMatrixPosition(B.matrixWorld),$.setFromMatrixPosition(de.matrixWorld);const re=P.distanceTo($),q=B.projectionMatrix.elements,ce=de.projectionMatrix.elements,we=q[14]/(q[10]-1),N=q[14]/(q[10]+1),xe=(q[9]+1)/q[5],Ee=(q[9]-1)/q[5],Se=(q[8]-1)/q[0],Ae=(ce[8]+1)/ce[0],rt=we*Se,Z=we*Ae,W=re/(-Se+Ae),le=W*-Se;if(B.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(le),K.translateZ(W),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),q[10]===-1)K.projectionMatrix.copy(B.projectionMatrix),K.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const Ce=we+W,I=N+W,T=rt-le,V=Z+(re-le),Q=xe*N/I*Ce,se=Ee*N/I*Ce;K.projectionMatrix.makePerspective(T,V,Q,se,Ce,I),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function J(K,B){B===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(B.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let B=K.near,de=K.far;g.texture!==null&&(g.depthNear>0&&(B=g.depthNear),g.depthFar>0&&(de=g.depthFar)),D.near=S.near=M.near=B,D.far=S.far=M.far=de,(F!==D.near||G!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,G=D.far),D.layers.mask=K.layers.mask|6,M.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;const re=K.parent,q=D.cameras;J(D,re);for(let ce=0;ce<q.length;ce++)J(q[ce],re);q.length===2?H(D,M,S):D.projectionMatrix.copy(M.projectionMatrix),k(K,D,re)};function k(K,B,de){de===null?K.matrix.copy(B.matrixWorld):(K.matrix.copy(de.matrixWorld),K.matrix.invert(),K.matrix.multiply(B.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(B.projectionMatrix),K.projectionMatrixInverse.copy(B.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Rs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(K){return m[K]};let te=null;function ae(K,B){if(u=B.getViewerPose(l||o),p=B,u!==null){const de=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let re=!1;de.length!==D.cameras.length&&(D.cameras.length=0,re=!0);for(let N=0;N<de.length;N++){const xe=de[N];let Ee=null;if(d!==null)Ee=d.getViewport(xe);else{const Ae=h.getViewSubImage(f,xe);Ee=Ae.viewport,N===0&&(e.setRenderTargetTextures(v,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(v))}let Se=R[N];Se===void 0&&(Se=new qt,Se.layers.enable(N),Se.viewport=new ot,R[N]=Se),Se.matrix.fromArray(xe.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(xe.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),N===0&&(D.matrix.copy(Se.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),re===!0&&D.cameras.push(Se)}const q=i.enabledFeatures;if(q&&q.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const N=h.getDepthInformation(de[0]);N&&N.isValid&&N.texture&&g.init(N,i.renderState)}if(q&&q.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let N=0;N<de.length;N++){const xe=de[N].camera;if(xe){let Ee=m[xe];Ee||(Ee=new Ou,m[xe]=Ee);const Se=h.getCameraImage(xe);Ee.sourceTexture=Se}}}}for(let de=0;de<E.length;de++){const re=y[de],q=E[de];re!==null&&q!==void 0&&q.update(re,B,l||o)}te&&te(K,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),p=null}const ue=new qu;ue.setAnimationLoop(ae),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}}const Ii=new vn,J1=new Xe;function Q1(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Tu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,x,b,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,x,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=e.get(m),b=x.envMap,v=x.envMapRotation;b&&(g.envMap.value=b,Ii.copy(v),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),g.envMapRotation.value.setFromMatrix4(J1.makeRotationFromEuler(Ii)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=b*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ex(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){const v=b.program;n.uniformBlockBinding(x,v)}function l(x,b){let v=i[x.id];v===void 0&&(p(x),v=u(x),i[x.id]=v,x.addEventListener("dispose",g));const E=b.program;n.updateUBOMapping(x,E);const y=e.render.frame;r[x.id]!==y&&(f(x),r[x.id]=y)}function u(x){const b=h();x.__bindingPointIndex=b;const v=s.createBuffer(),E=x.__size,y=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,E,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const b=i[x.id],v=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,w=v.length;y<w;y++){const A=Array.isArray(v[y])?v[y]:[v[y]];for(let M=0,S=A.length;M<S;M++){const R=A[M];if(d(R,y,M,E)===!0){const D=R.__offset,F=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let O=0;O<F.length;O++){const U=F[O],Y=_(U);typeof U=="number"||typeof U=="boolean"?(R.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,D+G,R.__data)):U.isMatrix3?(R.__data[0]=U.elements[0],R.__data[1]=U.elements[1],R.__data[2]=U.elements[2],R.__data[3]=0,R.__data[4]=U.elements[3],R.__data[5]=U.elements[4],R.__data[6]=U.elements[5],R.__data[7]=0,R.__data[8]=U.elements[6],R.__data[9]=U.elements[7],R.__data[10]=U.elements[8],R.__data[11]=0):(U.toArray(R.__data,G),G+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,b,v,E){const y=x.value,w=b+"_"+v;if(E[w]===void 0)return typeof y=="number"||typeof y=="boolean"?E[w]=y:E[w]=y.clone(),!0;{const A=E[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return E[w]=y,!0}else if(A.equals(y)===!1)return A.copy(y),!0}return!1}function p(x){const b=x.uniforms;let v=0;const E=16;for(let w=0,A=b.length;w<A;w++){const M=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,R=M.length;S<R;S++){const D=M[S],F=Array.isArray(D.value)?D.value:[D.value];for(let G=0,O=F.length;G<O;G++){const U=F[G],Y=_(U),P=v%E,$=P%Y.boundary,H=P+$;v+=$,H!==0&&E-H<Y.storage&&(v+=E-H),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=Y.storage}}}const y=v%E;return y>0&&(v+=E-y),x.__size=v,x.__cache={},this}function _(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){const b=x.target;b.removeEventListener("dispose",g);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function m(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class tx{constructor(e={}){const{canvas:t=zd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=Mt;let y=0,w=0,A=null,M=-1,S=null;const R=new ot,D=new ot;let F=null;const G=new Ie(0);let O=0,U=t.width,Y=t.height,P=1,$=null,H=null;const J=new ot(0,0,U,Y),k=new ot(0,0,U,Y);let te=!1;const ae=new No;let ue=!1,K=!1;const B=new Xe,de=new L,re=new ot,q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function we(){return A===null?P:1}let N=n;function xe(C,X){return t.getContext(C,X)}try{const C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oc}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){const X="webgl2";if(N=xe(X,C),N===null)throw xe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ee,Se,Ae,rt,Z,W,le,Ce,I,T,V,Q,se,ee,Le,pe,Re,oe,he,Te,Be,ve,Me,We;function z(){Ee=new u_(N),Ee.init(),ve=new j1(N,Ee),Se=new s_(N,Ee,e,ve),Ae=new X1(N,Ee),Se.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),rt=new p_(N),Z=new L1,W=new q1(N,Ee,Ae,Z,Se,ve,rt),le=new o_(v),Ce=new h_(v),I=new y0(N),Me=new n_(N,I),T=new f_(N,I,rt,Me),V=new g_(N,T,I,rt),he=new m_(N,Se,W),pe=new r_(Z),Q=new I1(v,le,Ce,Ee,Se,Me,pe),se=new Q1(v,Z),ee=new N1,Le=new z1(Ee),oe=new t_(v,le,Ce,Ae,V,d,c),Re=new G1(v,V,Se),We=new ex(N,rt,Se,Ae),Te=new i_(N,Ee,rt),Be=new d_(N,Ee,rt),rt.programs=Q.programs,v.capabilities=Se,v.extensions=Ee,v.properties=Z,v.renderLists=ee,v.shadowMap=Re,v.state=Ae,v.info=rt}z();const me=new $1(v,N);this.xr=me,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=Ee.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ee.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(C){C!==void 0&&(P=C,this.setSize(U,Y,!1))},this.getSize=function(C){return C.set(U,Y)},this.setSize=function(C,X,ne=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,Y=X,t.width=Math.floor(C*P),t.height=Math.floor(X*P),ne===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(U*P,Y*P).floor()},this.setDrawingBufferSize=function(C,X,ne){U=C,Y=X,P=ne,t.width=Math.floor(C*ne),t.height=Math.floor(X*ne),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(J)},this.setViewport=function(C,X,ne,ie){C.isVector4?J.set(C.x,C.y,C.z,C.w):J.set(C,X,ne,ie),Ae.viewport(R.copy(J).multiplyScalar(P).round())},this.getScissor=function(C){return C.copy(k)},this.setScissor=function(C,X,ne,ie){C.isVector4?k.set(C.x,C.y,C.z,C.w):k.set(C,X,ne,ie),Ae.scissor(D.copy(k).multiplyScalar(P).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){Ae.setScissorTest(te=C)},this.setOpaqueSort=function(C){$=C},this.setTransparentSort=function(C){H=C},this.getClearColor=function(C){return C.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor(...arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,ne=!0){let ie=0;if(C){let j=!1;if(A!==null){const _e=A.texture.format;j=_e===Xc||_e===Wc||_e===Gc}if(j){const _e=A.texture.type,De=_e===Hn||_e===Hi||_e===cr||_e===lr||_e===Hc||_e===Vc,Fe=oe.getClearColor(),Ue=oe.getClearAlpha(),Ve=Fe.r,Ge=Fe.g,ke=Fe.b;De?(p[0]=Ve,p[1]=Ge,p[2]=ke,p[3]=Ue,N.clearBufferuiv(N.COLOR,0,p)):(_[0]=Ve,_[1]=Ge,_[2]=ke,_[3]=Ue,N.clearBufferiv(N.COLOR,0,_))}else ie|=N.COLOR_BUFFER_BIT}X&&(ie|=N.DEPTH_BUFFER_BIT),ne&&(ie|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),oe.dispose(),ee.dispose(),Le.dispose(),Z.dispose(),le.dispose(),Ce.dispose(),V.dispose(),Me.dispose(),We.dispose(),Q.dispose(),me.dispose(),me.removeEventListener("sessionstart",Dn),me.removeEventListener("sessionend",ul),Ei.stop()};function ye(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=rt.autoReset,X=Re.enabled,ne=Re.autoUpdate,ie=Re.needsUpdate,j=Re.type;z(),rt.autoReset=C,Re.enabled=X,Re.autoUpdate=ne,Re.needsUpdate=ie,Re.type=j}function ge(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function fe(C){const X=C.target;X.removeEventListener("dispose",fe),Oe(X)}function Oe(C){qe(C),Z.remove(C)}function qe(C){const X=Z.get(C).programs;X!==void 0&&(X.forEach(function(ne){Q.releaseProgram(ne)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,ne,ie,j,_e){X===null&&(X=q);const De=j.isMesh&&j.matrixWorld.determinant()<0,Fe=yf(C,X,ne,ie,j);Ae.setMaterial(ie,De);let Ue=ne.index,Ve=1;if(ie.wireframe===!0){if(Ue=T.getWireframeAttribute(ne),Ue===void 0)return;Ve=2}const Ge=ne.drawRange,ke=ne.attributes.position;let Qe=Ge.start*Ve,ft=(Ge.start+Ge.count)*Ve;_e!==null&&(Qe=Math.max(Qe,_e.start*Ve),ft=Math.min(ft,(_e.start+_e.count)*Ve)),Ue!==null?(Qe=Math.max(Qe,0),ft=Math.min(ft,Ue.count)):ke!=null&&(Qe=Math.max(Qe,0),ft=Math.min(ft,ke.count));const bt=ft-Qe;if(bt<0||bt===1/0)return;Me.setup(j,ie,Fe,ne,Ue);let _t,mt=Te;if(Ue!==null&&(_t=I.get(Ue),mt=Be,mt.setIndex(_t)),j.isMesh)ie.wireframe===!0?(Ae.setLineWidth(ie.wireframeLinewidth*we()),mt.setMode(N.LINES)):mt.setMode(N.TRIANGLES);else if(j.isLine){let He=ie.linewidth;He===void 0&&(He=1),Ae.setLineWidth(He*we()),j.isLineSegments?mt.setMode(N.LINES):j.isLineLoop?mt.setMode(N.LINE_LOOP):mt.setMode(N.LINE_STRIP)}else j.isPoints?mt.setMode(N.POINTS):j.isSprite&&mt.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)mr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))mt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const He=j._multiDrawStarts,vt=j._multiDrawCounts,nt=j._multiDrawCount,tn=Ue?I.get(Ue).bytesPerElement:1,ji=Z.get(ie).currentProgram.getUniforms();for(let nn=0;nn<nt;nn++)ji.setValue(N,"_gl_DrawID",nn),mt.render(He[nn]/tn,vt[nn])}else if(j.isInstancedMesh)mt.renderInstances(Qe,bt,j.count);else if(ne.isInstancedBufferGeometry){const He=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,vt=Math.min(ne.instanceCount,He);mt.renderInstances(Qe,bt,vt)}else mt.render(Qe,bt)};function gt(C,X,ne){C.transparent===!0&&C.side===$t&&C.forceSinglePass===!1?(C.side=kt,C.needsUpdate=!0,wr(C,X,ne),C.side=ii,C.needsUpdate=!0,wr(C,X,ne),C.side=$t):wr(C,X,ne)}this.compile=function(C,X,ne=null){ne===null&&(ne=C),m=Le.get(ne),m.init(X),b.push(m),ne.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),C!==ne&&C.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(m.pushLight(j),j.castShadow&&m.pushShadow(j))}),m.setupLights();const ie=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const _e=j.material;if(_e)if(Array.isArray(_e))for(let De=0;De<_e.length;De++){const Fe=_e[De];gt(Fe,ne,j),ie.add(Fe)}else gt(_e,ne,j),ie.add(_e)}),m=b.pop(),ie},this.compileAsync=function(C,X,ne=null){const ie=this.compile(C,X,ne);return new Promise(j=>{function _e(){if(ie.forEach(function(De){Z.get(De).currentProgram.isReady()&&ie.delete(De)}),ie.size===0){j(C);return}setTimeout(_e,10)}Ee.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ct=null;function Wn(C){ct&&ct(C)}function Dn(){Ei.stop()}function ul(){Ei.start()}const Ei=new qu;Ei.setAnimationLoop(Wn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(C){ct=C,me.setAnimationLoop(C),C===null?Ei.stop():Ei.start()},me.addEventListener("sessionstart",Dn),me.addEventListener("sessionend",ul),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(X),X=me.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,X,A),m=Le.get(C,b.length),m.init(X),b.push(m),B.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ae.setFromProjectionMatrix(B,zn,X.reversedDepth),K=this.localClippingEnabled,ue=pe.init(this.clippingPlanes,K),g=ee.get(C,x.length),g.init(),x.push(g),me.enabled===!0&&me.isPresenting===!0){const _e=v.xr.getDepthSensingMesh();_e!==null&&zo(_e,X,-1/0,v.sortObjects)}zo(C,X,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort($,H),ce=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ce&&oe.addToRenderList(g,C),this.info.render.frame++,ue===!0&&pe.beginShadows();const ne=m.state.shadowsArray;Re.render(ne,C,X),ue===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=g.opaque,j=g.transmissive;if(m.setupLights(),X.isArrayCamera){const _e=X.cameras;if(j.length>0)for(let De=0,Fe=_e.length;De<Fe;De++){const Ue=_e[De];dl(ie,j,C,Ue)}ce&&oe.render(C);for(let De=0,Fe=_e.length;De<Fe;De++){const Ue=_e[De];fl(g,C,Ue,Ue.viewport)}}else j.length>0&&dl(ie,j,C,X),ce&&oe.render(C),fl(g,C,X);A!==null&&w===0&&(W.updateMultisampleRenderTarget(A),W.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,X),Me.resetDefaultState(),M=-1,S=null,b.pop(),b.length>0?(m=b[b.length-1],ue===!0&&pe.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function zo(C,X,ne,ie){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ae.intersectsSprite(C)){ie&&re.setFromMatrixPosition(C.matrixWorld).applyMatrix4(B);const De=V.update(C),Fe=C.material;Fe.visible&&g.push(C,De,Fe,ne,re.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ae.intersectsObject(C))){const De=V.update(C),Fe=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),re.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),re.copy(De.boundingSphere.center)),re.applyMatrix4(C.matrixWorld).applyMatrix4(B)),Array.isArray(Fe)){const Ue=De.groups;for(let Ve=0,Ge=Ue.length;Ve<Ge;Ve++){const ke=Ue[Ve],Qe=Fe[ke.materialIndex];Qe&&Qe.visible&&g.push(C,De,Qe,ne,re.z,ke)}}else Fe.visible&&g.push(C,De,Fe,ne,re.z,null)}}const _e=C.children;for(let De=0,Fe=_e.length;De<Fe;De++)zo(_e[De],X,ne,ie)}function fl(C,X,ne,ie){const j=C.opaque,_e=C.transmissive,De=C.transparent;m.setupLightsView(ne),ue===!0&&pe.setGlobalState(v.clippingPlanes,ne),ie&&Ae.viewport(R.copy(ie)),j.length>0&&Er(j,X,ne),_e.length>0&&Er(_e,X,ne),De.length>0&&Er(De,X,ne),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function dl(C,X,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ie.id]===void 0&&(m.state.transmissionRenderTarget[ie.id]=new Vi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?vr:Hn,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const _e=m.state.transmissionRenderTarget[ie.id],De=ie.viewport||R;_e.setSize(De.z*v.transmissionResolutionScale,De.w*v.transmissionResolutionScale);const Fe=v.getRenderTarget(),Ue=v.getActiveCubeFace(),Ve=v.getActiveMipmapLevel();v.setRenderTarget(_e),v.getClearColor(G),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),ce&&oe.render(ne);const Ge=v.toneMapping;v.toneMapping=bi;const ke=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),m.setupLightsView(ie),ue===!0&&pe.setGlobalState(v.clippingPlanes,ie),Er(C,ne,ie),W.updateMultisampleRenderTarget(_e),W.updateRenderTargetMipmap(_e),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ft=0,bt=X.length;ft<bt;ft++){const _t=X[ft],mt=_t.object,He=_t.geometry,vt=_t.material,nt=_t.group;if(vt.side===$t&&mt.layers.test(ie.layers)){const tn=vt.side;vt.side=kt,vt.needsUpdate=!0,pl(mt,ne,ie,He,vt,nt),vt.side=tn,vt.needsUpdate=!0,Qe=!0}}Qe===!0&&(W.updateMultisampleRenderTarget(_e),W.updateRenderTargetMipmap(_e))}v.setRenderTarget(Fe,Ue,Ve),v.setClearColor(G,O),ke!==void 0&&(ie.viewport=ke),v.toneMapping=Ge}function Er(C,X,ne){const ie=X.isScene===!0?X.overrideMaterial:null;for(let j=0,_e=C.length;j<_e;j++){const De=C[j],Fe=De.object,Ue=De.geometry,Ve=De.group;let Ge=De.material;Ge.allowOverride===!0&&ie!==null&&(Ge=ie),Fe.layers.test(ne.layers)&&pl(Fe,X,ne,Ue,Ge,Ve)}}function pl(C,X,ne,ie,j,_e){C.onBeforeRender(v,X,ne,ie,j,_e),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(v,X,ne,ie,C,_e),j.transparent===!0&&j.side===$t&&j.forceSinglePass===!1?(j.side=kt,j.needsUpdate=!0,v.renderBufferDirect(ne,X,ie,j,C,_e),j.side=ii,j.needsUpdate=!0,v.renderBufferDirect(ne,X,ie,j,C,_e),j.side=$t):v.renderBufferDirect(ne,X,ie,j,C,_e),C.onAfterRender(v,X,ne,ie,j,_e)}function wr(C,X,ne){X.isScene!==!0&&(X=q);const ie=Z.get(C),j=m.state.lights,_e=m.state.shadowsArray,De=j.state.version,Fe=Q.getParameters(C,j.state,_e,X,ne),Ue=Q.getProgramCacheKey(Fe);let Ve=ie.programs;ie.environment=C.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(C.isMeshStandardMaterial?Ce:le).get(C.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",fe),Ve=new Map,ie.programs=Ve);let Ge=Ve.get(Ue);if(Ge!==void 0){if(ie.currentProgram===Ge&&ie.lightsStateVersion===De)return gl(C,Fe),Ge}else Fe.uniforms=Q.getUniforms(C),C.onBeforeCompile(Fe,v),Ge=Q.acquireProgram(Fe,Ue),Ve.set(Ue,Ge),ie.uniforms=Fe.uniforms;const ke=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=pe.uniform),gl(C,Fe),ie.needsLights=bf(C),ie.lightsStateVersion=De,ie.needsLights&&(ke.ambientLightColor.value=j.state.ambient,ke.lightProbe.value=j.state.probe,ke.directionalLights.value=j.state.directional,ke.directionalLightShadows.value=j.state.directionalShadow,ke.spotLights.value=j.state.spot,ke.spotLightShadows.value=j.state.spotShadow,ke.rectAreaLights.value=j.state.rectArea,ke.ltc_1.value=j.state.rectAreaLTC1,ke.ltc_2.value=j.state.rectAreaLTC2,ke.pointLights.value=j.state.point,ke.pointLightShadows.value=j.state.pointShadow,ke.hemisphereLights.value=j.state.hemi,ke.directionalShadowMap.value=j.state.directionalShadowMap,ke.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ke.spotShadowMap.value=j.state.spotShadowMap,ke.spotLightMatrix.value=j.state.spotLightMatrix,ke.spotLightMap.value=j.state.spotLightMap,ke.pointShadowMap.value=j.state.pointShadowMap,ke.pointShadowMatrix.value=j.state.pointShadowMatrix),ie.currentProgram=Ge,ie.uniformsList=null,Ge}function ml(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=uo.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function gl(C,X){const ne=Z.get(C);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function yf(C,X,ne,ie,j){X.isScene!==!0&&(X=q),W.resetTextureUnits();const _e=X.fog,De=ie.isMeshStandardMaterial?X.environment:null,Fe=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Yt,Ue=(ie.isMeshStandardMaterial?Ce:le).get(ie.envMap||De),Ve=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Ge=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),ke=!!ne.morphAttributes.position,Qe=!!ne.morphAttributes.normal,ft=!!ne.morphAttributes.color;let bt=bi;ie.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(bt=v.toneMapping);const _t=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,mt=_t!==void 0?_t.length:0,He=Z.get(ie),vt=m.state.lights;if(ue===!0&&(K===!0||C!==S)){const zt=C===S&&ie.id===M;pe.setState(ie,C,zt)}let nt=!1;ie.version===He.__version?(He.needsLights&&He.lightsStateVersion!==vt.state.version||He.outputColorSpace!==Fe||j.isBatchedMesh&&He.batching===!1||!j.isBatchedMesh&&He.batching===!0||j.isBatchedMesh&&He.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&He.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&He.instancing===!1||!j.isInstancedMesh&&He.instancing===!0||j.isSkinnedMesh&&He.skinning===!1||!j.isSkinnedMesh&&He.skinning===!0||j.isInstancedMesh&&He.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&He.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&He.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&He.instancingMorph===!1&&j.morphTexture!==null||He.envMap!==Ue||ie.fog===!0&&He.fog!==_e||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==pe.numPlanes||He.numIntersection!==pe.numIntersection)||He.vertexAlphas!==Ve||He.vertexTangents!==Ge||He.morphTargets!==ke||He.morphNormals!==Qe||He.morphColors!==ft||He.toneMapping!==bt||He.morphTargetsCount!==mt)&&(nt=!0):(nt=!0,He.__version=ie.version);let tn=He.currentProgram;nt===!0&&(tn=wr(ie,X,j));let ji=!1,nn=!1,Os=!1;const yt=tn.getUniforms(),un=He.uniforms;if(Ae.useProgram(tn.program)&&(ji=!0,nn=!0,Os=!0),ie.id!==M&&(M=ie.id,nn=!0),ji||S!==C){Ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),yt.setValue(N,"projectionMatrix",C.projectionMatrix),yt.setValue(N,"viewMatrix",C.matrixWorldInverse);const Kt=yt.map.cameraPosition;Kt!==void 0&&Kt.setValue(N,de.setFromMatrixPosition(C.matrixWorld)),Se.logarithmicDepthBuffer&&yt.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&yt.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,nn=!0,Os=!0)}if(j.isSkinnedMesh){yt.setOptional(N,j,"bindMatrix"),yt.setOptional(N,j,"bindMatrixInverse");const zt=j.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),yt.setValue(N,"boneTexture",zt.boneTexture,W))}j.isBatchedMesh&&(yt.setOptional(N,j,"batchingTexture"),yt.setValue(N,"batchingTexture",j._matricesTexture,W),yt.setOptional(N,j,"batchingIdTexture"),yt.setValue(N,"batchingIdTexture",j._indirectTexture,W),yt.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&yt.setValue(N,"batchingColorTexture",j._colorsTexture,W));const fn=ne.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&he.update(j,ne,tn),(nn||He.receiveShadow!==j.receiveShadow)&&(He.receiveShadow=j.receiveShadow,yt.setValue(N,"receiveShadow",j.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(un.envMap.value=Ue,un.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&X.environment!==null&&(un.envMapIntensity.value=X.environmentIntensity),nn&&(yt.setValue(N,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&Mf(un,Os),_e&&ie.fog===!0&&se.refreshFogUniforms(un,_e),se.refreshMaterialUniforms(un,ie,P,Y,m.state.transmissionRenderTarget[C.id]),uo.upload(N,ml(He),un,W)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(uo.upload(N,ml(He),un,W),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&yt.setValue(N,"center",j.center),yt.setValue(N,"modelViewMatrix",j.modelViewMatrix),yt.setValue(N,"normalMatrix",j.normalMatrix),yt.setValue(N,"modelMatrix",j.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const zt=ie.uniformsGroups;for(let Kt=0,Ho=zt.length;Kt<Ho;Kt++){const wi=zt[Kt];We.update(wi,tn),We.bind(wi,tn)}}return tn}function Mf(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function bf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,X,ne){const ie=Z.get(C);ie.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Z.get(C.texture).__webglTexture=X,Z.get(C.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const ne=Z.get(C);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0};const Sf=N.createFramebuffer();this.setRenderTarget=function(C,X=0,ne=0){A=C,y=X,w=ne;let ie=!0,j=null,_e=!1,De=!1;if(C){const Ue=Z.get(C);if(Ue.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(N.FRAMEBUFFER,null),ie=!1;else if(Ue.__webglFramebuffer===void 0)W.setupRenderTarget(C);else if(Ue.__hasExternalTextures)W.rebindTextures(C,Z.get(C.texture).__webglTexture,Z.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ke=C.depthTexture;if(Ue.__boundDepthTexture!==ke){if(ke!==null&&Z.has(ke)&&(C.width!==ke.image.width||C.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(C)}}const Ve=C.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(De=!0);const Ge=Z.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[X])?j=Ge[X][ne]:j=Ge[X],_e=!0):C.samples>0&&W.useMultisampledRTT(C)===!1?j=Z.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?j=Ge[ne]:j=Ge,R.copy(C.viewport),D.copy(C.scissor),F=C.scissorTest}else R.copy(J).multiplyScalar(P).floor(),D.copy(k).multiplyScalar(P).floor(),F=te;if(ne!==0&&(j=Sf),Ae.bindFramebuffer(N.FRAMEBUFFER,j)&&ie&&Ae.drawBuffers(C,j),Ae.viewport(R),Ae.scissor(D),Ae.setScissorTest(F),_e){const Ue=Z.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ue.__webglTexture,ne)}else if(De){const Ue=X;for(let Ve=0;Ve<C.textures.length;Ve++){const Ge=Z.get(C.textures[Ve]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ve,Ge.__webglTexture,ne,Ue)}}else if(C!==null&&ne!==0){const Ue=Z.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ue.__webglTexture,ne)}M=-1},this.readRenderTargetPixels=function(C,X,ne,ie,j,_e,De,Fe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ue=Ue[De]),Ue){Ae.bindFramebuffer(N.FRAMEBUFFER,Ue);try{const Ve=C.textures[Fe],Ge=Ve.format,ke=Ve.type;if(!Se.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-ie&&ne>=0&&ne<=C.height-j&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(X,ne,ie,j,ve.convert(Ge),ve.convert(ke),_e))}finally{const Ve=A!==null?Z.get(A).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,X,ne,ie,j,_e,De,Fe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ue=Ue[De]),Ue)if(X>=0&&X<=C.width-ie&&ne>=0&&ne<=C.height-j){Ae.bindFramebuffer(N.FRAMEBUFFER,Ue);const Ve=C.textures[Fe],Ge=Ve.format,ke=Ve.type;if(!Se.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Qe),N.bufferData(N.PIXEL_PACK_BUFFER,_e.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(X,ne,ie,j,ve.convert(Ge),ve.convert(ke),0);const ft=A!==null?Z.get(A).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,ft);const bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Hd(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Qe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_e),N.deleteBuffer(Qe),N.deleteSync(bt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,ne=0){const ie=Math.pow(2,-ne),j=Math.floor(C.image.width*ie),_e=Math.floor(C.image.height*ie),De=X!==null?X.x:0,Fe=X!==null?X.y:0;W.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,ne,0,0,De,Fe,j,_e),Ae.unbindTexture()};const Ef=N.createFramebuffer(),wf=N.createFramebuffer();this.copyTextureToTexture=function(C,X,ne=null,ie=null,j=0,_e=null){_e===null&&(j!==0?(mr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=j,j=0):_e=0);let De,Fe,Ue,Ve,Ge,ke,Qe,ft,bt;const _t=C.isCompressedTexture?C.mipmaps[_e]:C.image;if(ne!==null)De=ne.max.x-ne.min.x,Fe=ne.max.y-ne.min.y,Ue=ne.isBox3?ne.max.z-ne.min.z:1,Ve=ne.min.x,Ge=ne.min.y,ke=ne.isBox3?ne.min.z:0;else{const fn=Math.pow(2,-j);De=Math.floor(_t.width*fn),Fe=Math.floor(_t.height*fn),C.isDataArrayTexture?Ue=_t.depth:C.isData3DTexture?Ue=Math.floor(_t.depth*fn):Ue=1,Ve=0,Ge=0,ke=0}ie!==null?(Qe=ie.x,ft=ie.y,bt=ie.z):(Qe=0,ft=0,bt=0);const mt=ve.convert(X.format),He=ve.convert(X.type);let vt;X.isData3DTexture?(W.setTexture3D(X,0),vt=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(W.setTexture2DArray(X,0),vt=N.TEXTURE_2D_ARRAY):(W.setTexture2D(X,0),vt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);const nt=N.getParameter(N.UNPACK_ROW_LENGTH),tn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ji=N.getParameter(N.UNPACK_SKIP_PIXELS),nn=N.getParameter(N.UNPACK_SKIP_ROWS),Os=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ke);const yt=C.isDataArrayTexture||C.isData3DTexture,un=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const fn=Z.get(C),zt=Z.get(X),Kt=Z.get(fn.__renderTarget),Ho=Z.get(zt.__renderTarget);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ho.__webglFramebuffer);for(let wi=0;wi<Ue;wi++)yt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Z.get(C).__webglTexture,j,ke+wi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Z.get(X).__webglTexture,_e,bt+wi)),N.blitFramebuffer(Ve,Ge,De,Fe,Qe,ft,De,Fe,N.DEPTH_BUFFER_BIT,N.NEAREST);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Z.has(C)){const fn=Z.get(C),zt=Z.get(X);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,Ef),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,wf);for(let Kt=0;Kt<Ue;Kt++)yt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fn.__webglTexture,j,ke+Kt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fn.__webglTexture,j),un?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.__webglTexture,_e,bt+Kt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zt.__webglTexture,_e),j!==0?N.blitFramebuffer(Ve,Ge,De,Fe,Qe,ft,De,Fe,N.COLOR_BUFFER_BIT,N.NEAREST):un?N.copyTexSubImage3D(vt,_e,Qe,ft,bt+Kt,Ve,Ge,De,Fe):N.copyTexSubImage2D(vt,_e,Qe,ft,Ve,Ge,De,Fe);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else un?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(vt,_e,Qe,ft,bt,De,Fe,Ue,mt,He,_t.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(vt,_e,Qe,ft,bt,De,Fe,Ue,mt,_t.data):N.texSubImage3D(vt,_e,Qe,ft,bt,De,Fe,Ue,mt,He,_t):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_e,Qe,ft,De,Fe,mt,He,_t.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_e,Qe,ft,_t.width,_t.height,mt,_t.data):N.texSubImage2D(N.TEXTURE_2D,_e,Qe,ft,De,Fe,mt,He,_t);N.pixelStorei(N.UNPACK_ROW_LENGTH,nt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ji),N.pixelStorei(N.UNPACK_SKIP_ROWS,nn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Os),_e===0&&X.generateMipmaps&&N.generateMipmap(vt),Ae.unbindTexture()},this.initRenderTarget=function(C){Z.get(C).__webglFramebuffer===void 0&&W.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?W.setTextureCube(C,0):C.isData3DTexture?W.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?W.setTexture2DArray(C,0):W.setTexture2D(C,0),Ae.unbindTexture()},this.resetState=function(){y=0,w=0,A=null,Ae.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}function Nt(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new St;let l=0;for(let u=0;u<s.length;++u){const h=s[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Fh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);const p=Fh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Fh(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new Ct(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){const _=u.getComponent(f,p);a.setComponent(f+h,p,_)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Oh(s,e){if(e===fd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===wc||e===xu){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===wc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const nx={skin:`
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
 `},ix={skin:"skin",ear:"skin",nose:"skin",hair:"hair",curl:"hair",hairMike:"hair",hat:"straw",edge:"straw",leather:"leather",linen:"linen",denim:"linen",olive:"linen"};function Aa(s,e,t=ix[s.material.name]){const n=s.material;!n.isMeshStandardMaterial||!t||n.userData.finished||(n.userData.finished=!0,n.customProgramCacheKey=()=>"stage3-"+t,n.onBeforeCompile=i=>{i.uniforms.latest=e,i.vertexShader=`varying vec3 localPos;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),i.fragmentShader=`varying vec3 localPos; uniform float latest;
`+i.fragmentShader.replace("#include <opaque_fragment>","if(latest>.5){"+nx[t]+`}
#include <opaque_fragment>`)})}const sx=[[.107,0],[.127,.011],[.132,.055],[.15,.389],[.169,.415],[.175,.445],[.173,.46],[.155,.49],[.161,.61],[.16,.62],[.149,.62],[.148,.608]],rx=new qi(sx.map(([s,e])=>new be(s,e)),32),ox=new yn({transparent:!0,depthWrite:!1,side:$t,forceSinglePass:!0,vertexShader:`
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
 }`}),ax=new Ft(1,1,1,32,14);function Bh(s,e){return new yn({uniforms:{seconds:s,level:e},vertexShader:`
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
   }`})}function cx(s){const e=Bh(s,{value:.98}),t=[];return{fit(n,i){const r=[];n.traverse(c=>{c.isMesh&&c.material.name!=="skin"&&!c.userData.outline&&r.push(c)});const o=new st,a={value:1};o.add(new je(ax,i?Bh(s,a):e),new je(rx,ox)),o.children[0].castShadow=!0,i?o.position.y=-.299:n.userData.pint==="counter"?o.scale.setScalar(.49):o.scale.setScalar(1.06),n.add(o),t.push({group:o,old:r,actor:i,level:a})},apply(n){for(const{group:i,old:r,actor:o,level:a}of t){i.visible=n;for(const c of r)c.visible=!n;o&&(a.value=o.pintLevel??.88)}}}}function lx(s){const e=[],t=[];function n(r,o){r=r.toNonIndexed();const a=new Ie(o);for(let c=0;c<r.attributes.position.count;c++)t.push(a.r,a.g,a.b);e.push(r)}if(s==="burger"){for(let r=0;r<18;r++){const o=r*2.4;n(new Pn(.054,7,4).scale(1.32,.31,1).rotateZ(.38*Math.sin(o)).translate(.266*Math.cos(o),-.069,.266*Math.sin(o)),r%2?6593326:10140990)}for(let r=0;r<19;r++){const o=r*2.4,a=.216*Math.sqrt((r+1)/20);n(new Pn(.014,6,4).scale(1.45,.45,.74).rotateY(o).translate(a*Math.cos(o),.122+.109*Math.sqrt(1-a*a/.09),a*Math.sin(o)),16770730)}}else if(s==="sausage-roll"){for(let r=-2;r<=2;r++)n(new At(.235,.013,.025).rotateY(.38).translate(0,.145,r*.109),9913113);for(const r of[-1,1])for(let o=0;o<16;o++){const a=o*2.4,c=.076*Math.sqrt((o+1)/16);n(new Pn(.016,5,3).translate(c*Math.cos(a),c*Math.sin(a),r*.356),o%2?13203786:10374185)}}else if(s==="chips")for(const r of[-1,1]){n(new Ft(.096,.096,.012,24).rotateX(Math.PI/2).translate(0,0,.165*r),16039498),n(new Ft(.078,.078,.014,24).rotateX(Math.PI/2).translate(0,0,.172*r),10430752);for(let o=-1;o<=1;o++)n(new At(.022,.087,.009).rotateZ(o*.18).translate(o*.029,.005,.18*r),16768374)}else return;const i=Nt(e);return i.setAttribute("color",new $e(t,3)),new je(i,new xt({vertexColors:!0,roughness:.81}))}function hx(s,e,t){var l;const n={value:0},i={value:0},r=cx(n),o=[],a=[],c=new Map;for(const u of e)u.root.traverse(h=>{if(h.isMesh)if(h.material.name==="paint"){let f=!1;h.traverseAncestors(d=>{d===u.rig.sunFrames&&(f=!0)}),Aa(h,i,f?"lens":"skin")}else Aa(h,i)}),r.fit(u.cup,u);s.traverse(u=>{(u.userData.pint||u.userData.snack)&&o.push(u)});for(const u of o){if(u.userData.pint){r.fit(u);continue}const h=u.userData.snack;u.traverse(d=>{d.isMesh&&Aa(d,i,"toast")}),c.has(h)||c.set(h,lx(h));const f=(l=c.get(h))==null?void 0:l.clone();f&&(u.add(f),a.push(f))}return{time:n,apply(u){i.value=Number(u),t.surface.select(u),t.venues.select(u),t.selectAction(u),t.crowdDetail(u),r.apply(u);for(const h of a)h.visible=u}}}function $u(){let s=1892;return()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}function ux(){const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d"),t=$u();e.fillStyle="#aaa",e.fillRect(0,0,256,256);for(let i=0;i<480;i++){const r=t()*256,o=t()*256,a=3+t()*6,c=175+Math.floor(t()*81);e.fillStyle="rgb("+c+","+c+","+c+")";for(let l=0;l<4;l++){const u=t()*Math.PI*2,h=r+a*Math.sin(u),f=o+a*Math.cos(u);for(const d of[0,h<128?256:-256])for(const p of[0,f<128?256:-256])e.beginPath(),e.ellipse(h+d,f+p,a*.71,a*.48,u,0,Math.PI*2),e.fill()}}const n=new Vn(s);return n.wrapS=n.wrapT=si,n}function Ju(s,e,t){return s.customProgramCacheKey=()=>t?"riverside-cloth":"riverside-crown",s.onBeforeCompile=n=>{n.uniforms.breezeTime=e.seconds,n.uniforms.squall=e.storm,n.vertexShader=`uniform float breezeTime, squall;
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
   `}`)},s}function Pc(s,e,t,n){if(!n.length)return;const i=new Is(e,t,n.length),r=new at,o=new Ie;n.forEach(([a,c,l,u,h,f,d,p=0,_=0],g)=>{r.position.set(c,l,u),r.rotation.set(0,p,_,"YXZ"),r.scale.set(h,f,d),r.updateMatrix(),i.setMatrixAt(g,r.matrix),i.setColorAt(g,o.set(a))}),i.computeBoundingSphere(),i.boundingSphere.radius+=1,s.add(i)}function fx(s,e){const t=new en(1,1,20,5).translate(.5,0,0),n=[];for(let a=0;a<t.attributes.uv.count;a++){const c=t.attributes.uv.getX(a),l=c>.76&&c<.89;n.push(l?.52:1,l?.55:1,1)}t.setAttribute("color",new $e(n,3));const i=Ju(new bo({side:$t,vertexColors:!0}),e,!0),r=[],o=Math.PI-Math.atan(.365);for(let a=-16;a<=16;a+=4)r.push([a%8?16763977:15288616,a,8.4,-10,1.32,.73,1,o]);r.push([15021863,0,16.83,71,3,1.38,1.75,o]),Pc(s,t,i,r)}function dx(s){const e=[],t=[],n=[];for(let r=0;r<4;r++)for(let o=0;o<=128;o++){const a=o*Math.PI/64,c=[55,74,92,115][r],l=3.6*Math.sin(5*a+.6*r)+2.3*Math.sin(9*a)+1.7*Math.cos(13*a),u=r===0?-1:7+r*3.45+l;e.push(c*Math.sin(a),u,34+c*Math.cos(a));const h=new Ie([3762507,8296783,5799521,5666424][r]);n.push(h.r,h.g,h.b);const f=r*129+o;o&&r&&t.push(f-130,f-1,f,f-130,f,f-129)}const i=new St;i.setAttribute("position",new $e(e,3)),i.setAttribute("color",new $e(n,3)),i.setIndex(t),i.computeVertexNormals(),s.add(new je(i,new bo({vertexColors:!0,side:$t})))}function px(s,e){const t=new st,n=new st;s.add(t),t.add(n);const i=$u(),r=new bo,o=Ju(new bo({vertexColors:!0,map:ux()}),e,!1),a=new Ft(.57,1,1,6),c=new Uo(1,1),l=c.attributes.position,u=[];for(let d=0;d<l.count;d++){const p=l.getX(d),_=l.getY(d),g=l.getZ(d),m=1+.105*Math.sin(p*12+_*6)*Math.cos(g*14+p*5);l.setXYZ(d,p*m,_*m,g*m);const x=.91+_*.39+.065*Math.sin(p*14+g*18);u.push(x,x,.92*x)}c.setAttribute("color",new $e(u,3));const h=[0,1].map(()=>({wood:[],leaf:[]})),f=[5407286,7443771,4355671,6262852,3500357,7836471];for(const[d,p]of[[46,68],[56,76],[66,83]])for(let _=0;_<p;_++){const g=(_+.45*i())*Math.PI*2/p,m=d+i()*3+(Math.cos(g)<-.78?7:0),x=Math.sin(g)*m,b=34+Math.cos(g)*m;if(b>65&&b<77&&Math.abs(x)<23)continue;const{wood:v,leaf:E}=h[+(x>23)],y=i()<.19,w=5+i()*4+(d-46)*.19+1.35*Math.sin(g*7),A=y?1.4+i()*.6:2.55+i()*1.51,M=new Ie(f[Math.floor(i()*f.length)]);if(v.push([6834738,x,w*.48,b,.34,w,.34]),d===46){E.push([3959617,x,1.28,b,3.9,2.45,3.7,g]);for(const D of[-1,1])v.push([6374450,x+D*.66,w*.64,b,.16,w*.53,.16,0,-D*.48])}const S=y?5:A*.96;E.push([M.clone().multiplyScalar(.7),x,w,b,A,S,A,g]);const R=d===46?7:4;for(let D=0;D<R;D++){const F=D*2.4+g,G=A*(.51+.24*i()),O=(D/R-.26)*S,U=M.clone().multiplyScalar(.84+i()*.29+D*.045);E.push([U,x+.7*A*Math.cos(F),w+O,b+.7*A*Math.sin(F),G,y?G*1.87:G*.92,G,F])}}return h.forEach(({wood:d,leaf:p},_)=>{Pc(_?n:t,a,r,d),Pc(_?n:t,c,o,p)}),dx(t),fx(t,e),{select(d){t.visible=d},set eastVisible(d){n.visible=d}}}function mx(s){const e=[],t=[];function n(a,c){const l=a.toNonIndexed(),u=new Ie(c);for(let h=0;h<l.attributes.position.count;h++)t.push(u.r,u.g,u.b);e.push(l)}const i=1199184;for(const a of[24,32,40]){for(let c=0;c<8;c++){const l=(c-3.5)*.55,u=1.27-.103*l*l,h=Math.atan(-.206*l);n(new At(.55/Math.cos(h)+.017,.06,7.98).rotateZ(h).translate(l,u,a),c===0||c===7?1476242:c===1||c===6?7784389:15856869);for(const f of[-1,1])n(new At(.55/Math.cos(h)+.026,.095,.094).rotateZ(h).translate(l,u,a+f*3.955),i)}for(const c of[-1,1]){n(new At(.09,.22,8).translate(c*2.2,.7,a),i);for(const l of[-3.4,0,3.4])n(new At(.09,.5,.089).translate(c*2.2,.45,a+l),12175303),n(new Ft(.21,.21,.14,12).rotateZ(Math.PI/2).translate(c*2.24,.21,a+l),1517875)}}const r=Nt(e);r.setAttribute("color",new $e(t,3));const o=new je(r,new xt({vertexColors:!0,roughness:.45}));return o.visible=!1,o.receiveShadow=!0,s.add(o),o}function gx(){const e=new Uint8Array(65536);let t=241;const n=new Float32Array(256*256);for(let r=4;r<=128;r*=2){const o=new Float32Array(r*r);for(let l=0;l<o.length;l++)o[l]=(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5;const a=(l,u)=>o[u%r*r+l%r],c=l=>l*l*(3-2*l);for(let l=0;l<256;l++)for(let u=0;u<256;u++){const h=u*r/256,f=l*r/256,d=Math.floor(h),p=Math.floor(f),_=c(h-d),g=c(f-p);n[l*256+u]+=((a(d,p)*(1-_)+a(d+1,p)*_)*(1-g)+(a(d,p+1)*(1-_)+a(d+1,p+1)*_)*g)*Math.pow(4/r,.83)}}for(let r=0;r<e.length;r++)e[r]=Math.max(0,Math.min(255,Math.round(126+n[r]*200)));const i=new Do(e,256,256,yr);return i.wrapS=i.wrapT=si,i.magFilter=Jt,i.minFilter=kn,i.generateMipmaps=!0,i.needsUpdate=!0,i}function _x(s){const e={cloudMap:{value:gx()},wind:{value:new be},sunDir:{value:new L},gold:{value:0},night:{value:0},storm:{value:0},wet:{value:0},shower:{value:0},seconds:{value:0},stageTwo:{value:0}},t=new yn({side:kt,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),n=new je(new Pn(110,32,16),t);return n.frustumCulled=!1,n.renderOrder=50,s.add(n),{dome:n,uniforms:e}}function xx(s,e){const t=[],n=[];let i=203;const r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let l=0;l<5300;l++){const u=r()*110-55,h=r()*18,f=r()*105-23,d=r();t.push(u,h,f,u,h,f),n.push(d,0,d,1)}const o=new St;o.setAttribute("position",new $e(t,3)),o.setAttribute("drop",new $e(n,2));const a=new yn({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),c=new Nu(o,a);return c.frustumCulled=!1,s.add(c),c}const Li=ze.smoothstep,io=3,kh={day:0,afternoon:182,rain:146,clearing:156,sunset:326,night:398};function vx(s){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);for(const[o,a]of[[0,1],[.18,.62],[.42,.21],[.7,.055],[1,0]])n.addColorStop(o,"rgba(255,255,255,"+a+")");t.fillStyle=n,t.fillRect(0,0,128,128);const i=new Zc({map:new Vn(e),color:16774351,blending:ka,transparent:!0,depthWrite:!1}),r=new st;for(let o=0;o<96;o+=8){const a=o*Math.PI/48;if(Math.cos(a)<-.88)continue;const c=new Iu(i);c.position.set(Math.sin(a)*40.38,13,34+Math.cos(a)*40.38),c.scale.set(10,5.6,1),r.add(c)}return s.add(r),{group:r,mat:i}}function yx(s,e,t,n,i){const r=new Jp(16775403,16766910,1.85),o=[0,1].map(()=>{const O=new Rc(16772308,2.25);return O.castShadow=!0,Object.assign(O.shadow.camera,{left:-21,right:21,bottom:-21,top:21,near:.2,far:84}),O.shadow.normalBias=.018,s.add(O,O.target),O}),a=[-1,1].map(O=>{const U=new Rc(14871807,0);return U.position.set(32*O,16,47),U.target.position.set(0,0,32),s.add(U,U.target),U}),c=new Xu(16759918,0,18);c.position.set(-6,5,-6),s.add(c,r);const l=vx(s),{dome:u,uniforms:h}=_x(s),f=px(s,h),d=xx(s,h),p=mx(s);e.surface.weather(h);const _=document.createElement("canvas");_.width=2,_.height=256;const g=new Vn(_);g.colorSpace=Mt,s.background=g,s.fog=new Kc(12971519,105,193);let m,x=0,b=0,v=0,E=!1,y=0,w=0;const A=new Ie,M=new Ie,S=new L(-.65,.68,.34);if(i){t.replaceChildren();for(const[O,U]of Object.entries({day:"Daylight",afternoon:"Afternoon",rain:"Rain",clearing:"Clearing",sunset:"Sunset",night:"Floodlights"}))t.add(new Option(U,O));Object.hasOwn(kh,n.get("weather"))&&(t.value=n.get("weather"))}function R(O){var U;for(const Y of o)Y.shadow.mapSize.x!==O&&((U=Y.shadow.map)==null||U.dispose(),Y.shadow.map=null,Y.shadow.mapSize.set(O,O))}function D(O,U){const{s:Y,pending:P,g:$}=O;x=Y.minute,E=!!Y.rain&&!P,E?O.dryAt=x+Y.rain.left+io:O.dryAt>x+io+.001&&delete O.dryAt;const H=(O.dryAt??-1)-x;b=E?.25+.75*Li(Y.rain.total-Y.rain.left,0,2):.48*Li(H,0,io);const J=$.ballsToRain,k=J!=null&&J<=3?(4-J)*.24:0,te=E?1:Math.max(k,.38*Li(H,1,io));v=ze.damp(v,te,2.4,U),y+=U}function F(O,U,Y,P){i&&(x=kh[t.value],E=t.value==="rain",b=E?1:t.value==="clearing"?.24:0,v=E?1:t.value==="clearing"?.22:0,y=O);const $=x>=330;if(m!==$){m=$;const ae=_.getContext("2d"),ue=ae.createLinearGradient(0,0,0,256);ue.addColorStop(0,$?"#504e96":"#69b9ee"),ue.addColorStop(.42,$?"#ffad76":"#d3f1fb"),ue.addColorStop(1,$?"#e78965":"#98d8f5"),ae.fillStyle=ue,ae.fillRect(0,0,2,256),g.needsUpdate=!0}u.position.copy(P.position);const H=Li(x,209,328),J=Li(x,329,392),k=-.88+1.17*Li(x,0,365),te=.76+.49*Math.sin(Math.PI*x/340)-.55*H;h.sunDir.value.set(Math.sin(k)*Math.cos(te),Math.sin(te),-Math.cos(k)*Math.cos(te)).normalize(),h.wind.value.set(y*.0052,y*.0019+.16),f.eastVisible=P.position.x<40,h.gold.value=H,h.night.value=J,h.storm.value=v,h.wet.value=b,h.shower.value=Number(E),h.seconds.value=y,d.visible=E,w++;for(const[ae,ue]of o.entries()){const K=ue.target.position.z!==U;ue.target.position.z=U,ae?(ue.position.copy(h.sunDir.value).lerp(S,J).normalize().multiplyScalar(36).add(ue.target.position),ue.color.set(16773078).lerp(A.set(16753235),H).lerp(M.set(16773850),J),ue.intensity=(2.42-.63*H)*(1-.32*J)*(1-.89*v)):(ue.position.set(-15,$?7:24,U+14),ue.color.set($?16754004:16772308)),(K||!ue.shadow.map||w%(Y===0?2:4)===0)&&(ue.shadow.needsUpdate=!0)}}function G(O,U){const Y=m,P=h.gold.value,$=h.night.value,H=O?Li(x,292,355):Number(Y);h.stageTwo.value=Number(O),u.visible=O,e.selectBackdrop(O),f.select(O),l.group.visible=O&&H>0,l.mat.opacity=H*.92,p.visible=O&&E&&(i||e.players.every(te=>!te.g.visible)),i&&(e.square.visible=!p.visible),d.geometry.setDrawRange(0,O?10600:4e3),o[0].visible=!O,o[1].visible=O;const J=o[Number(O)].shadow;U.shadowMap.needsUpdate=J.needsUpdate,J.needsUpdate=!1;for(const te of a)te.intensity=H*(O?1.22:.86);e.lights(H),c.intensity=H*70;const k=s.fog;if(!O){r.color.set(Y?10136570:16775403),r.intensity=Y?1.26:1.85,r.groundColor.set(16766910),k.color.set(Y?16756086:12971519),k.near=105,k.far=193;return}r.color.set(15202047).lerp(A.set(16766134),P).lerp(M.set(9808877),$).lerp(M.set(12834797),v),r.groundColor.set(16179140).lerp(A.set(14133652),P).lerp(M.set(10267596),v),r.intensity=1.81-.45*P-.21*$+.04*v,k.color.set(13626106).lerp(A.set(16756342),P).lerp(M.set(6771576),$).lerp(M.set(9019313),v),k.near=57-43*v,k.far=164-61*v}return{match:D,resize:R,update:F,apply:G,get raining(){return i?t.value==="rain":E}}}function Mx(s,e,t,n,i){let r;const o=i?"v3":n.get("compare");let a=o==="pair",c=a||o==="split"?.5:o==="v2"?1:0;function l(h){r=h;const f=document.createElement("div");f.className="surfaceComparison",f.innerHTML='<div class="surfaceBar" role="group" aria-label="Visual comparison"><button type="button" aria-label="Show v2">V2</button><button type="button" aria-label="Compare versions">Split</button><button type="button" aria-label="Show v3">V3</button><button type="button" aria-label="Side by side">Pair</button></div><div class="seam"><span role="slider" tabindex="0" aria-label="Move comparison divider" aria-valuemin="5" aria-valuemax="95">‹ ›</span></div>';const d=f.querySelectorAll("button"),p=f.querySelector(".seam"),_=p.firstChild;function g(x,b=!1){a=b,f.classList.toggle("paired",b),t.toggleAttribute("data-paired",b),c=x,p.hidden=c===0||c===1,p.style.left=c*100+"%",_.setAttribute("aria-valuenow",Math.round(c*100));const v=b?3:c===1?0:c===0?2:1;d.forEach((E,y)=>E.setAttribute("aria-pressed",String(y===v)))}d.forEach((x,b)=>x.onclick=()=>g(b===3?.5:1-b*.5,b===3));const m=x=>Math.max(.05,Math.min(.95,x));_.onpointerdown=x=>_.setPointerCapture(x.pointerId),_.onpointermove=x=>{_.hasPointerCapture(x.pointerId)&&g(m(x.clientX/t.clientWidth))},_.onkeydown=x=>{["ArrowLeft","ArrowRight"].includes(x.key)&&(x.preventDefault(),g(m(c+(x.key==="ArrowLeft"?-.05:.05))))},g(c,a),h.append(f)}function u(h,f,d){const p=t.clientWidth,_=t.clientHeight,g=x=>{e.apply(x),s.apply(x,h),h.render(f,d)};if(!r||r.classList.contains("arrival"))return g(!0);if(c===0||c===1)return g(c===0);const m=Math.round(p*c);h.setScissorTest(!0);try{a&&h.setViewport(-p/4,0,p,_),h.setScissor(0,0,m,_),g(!1),a&&h.setViewport(p/4,0,p,_),h.setScissor(m,0,p-m,_),g(!0)}finally{h.setScissorTest(!1),h.setViewport(0,0,p,_)}}return{mount:l,render:u}}const Eo=typeof matchMedia=="function"?matchMedia("(max-width:600px) and (orientation:portrait), (max-height:520px) and (max-width:1050px) and (orientation:landscape)"):{matches:!1},zh=typeof matchMedia=="function"?matchMedia("(max-width:600px) and (orientation:portrait)"):{matches:!1},ai={Pints:["#ffb738","Head to The Twelfth Man for drinks",'<path fill="#d4fbff" d="M5 3h22l-3 26H8z"/><path fill="#f69717" d="M7 8h18l-2 18H9Z"/><path fill="#ffd444" stroke="none" d="M9 9h8v16h-6Z"/><path fill="#fffee3" d="M5 10Q1 6 6 4Q9 0 13 3Q17-1 21 3Q30 2 27 10H15v4a2 2 0 0 1-4 0v-4Z"/><path stroke="white" d="M11 17l.5 5M20 13v1m-2 4v1"/>'],"Beefy’s":["#ff8651","Get food at Beefy’s Burgers",'<rect x="3" y="17" width="26" height="11" rx="5" fill="#ffb53b"/><rect x="2" y="14" width="28" height="9" rx="4" fill="#954022"/><path fill="#ffcf32" d="M3 16h26l-9 6-5-4z"/><rect x="3" y="11" width="26" height="6" rx="3" fill="#ff5338"/><path fill="#91e24d" d="M2 11h28v4l-5-1-4 2-6-2-4 2-5-2-4 1Z"/><path fill="#ffa82b" d="M2 12C2-1 30-1 30 12z"/><path stroke="#fff3ab" stroke-width="2" d="M9 8l1-1m5-1h1m5 1 1 1"/>'],Toilets:["#44d3fc","Go to Fine Leg Toilets",'<rect x="2" y="2" width="28" height="28" rx="7" fill="#287be8"/><path d="M16 6v20" stroke="#8cecff"/><g fill="#fff9e8" stroke="none"><circle cx="9.5" cy="9" r="2.6"/><circle cx="22.5" cy="9" r="2.6"/><path d="M7 12h5l2 9h-3v5H8v-5H5zM19 12h7v8h-1.6v6h-4v-6H19z"/></g>'],Save:["#75edcf","Save this match on this device",'<path fill="#49d2bd" d="M3 3h21l5 5v21H3z"/><path fill="#174360" d="M8 3h14v10H8z"/><path fill="#c2e9fc" d="M16 4h4v7h-4z"/><path fill="#fff6db" d="M7 29V17h18v12z"/><path stroke="#fa8050" d="M11 21h10m-10 4h7"/>'],Settings:["#cc96ff","Graphics, lighting and sound",'<path fill="#bd92ff" d="M12 2h8l1 4 3 1 4-1 3 6-4 3v3l3 3-4 6-4-2-2 1-1 4h-7l-1-4-3-2-4 1-3-6 4-3v-3l-2-3 4-5 3 2z"/><circle cx="16" cy="16" r="8" fill="#8764d3"/><circle cx="16" cy="16" r="5" fill="#fff1b4"/>'],Pause:["#ffcf56","Pause play · P",'<rect x="5" y="4" width="9" height="24" rx="3" fill="#ffc332"/><rect x="18" y="4" width="9" height="24" rx="3" fill="#ffc332"/><path d="M8 8v13M21 8v13" stroke="#fff6b5"/>'],Resume:["#62e6a3","Resume play · P",'<path fill="#52e699" d="M6 5q0-4 4-2l18 11q3 2 0 4L10 29q-4 2-4-2Z"/><path stroke="#cdffb5" d="M10 8v14"/>'],speed:["#fc924d","Change match speed",'<path fill="#ff8045" d="M15 5l16 11-16 11Z"/><path fill="#ffdc50" d="M2 5l16 11L2 27Z"/>'],"Find seats":["#a2ed70","Skip the walk to Row A",'<rect fill="#52c392" x="5" y="4" width="22" height="17" rx="5"/><path stroke="#d8fd98" d="M10 9h12m-12 4h12"/><path stroke="#eee4cc" stroke-width="4" d="M7 21v7m18-7v7"/><rect fill="#98df60" x="2" y="17" width="28" height="7" rx="3"/>']};ai.Quit=["#ff9985","Return to the title screen",'<path fill="#ffad83" d="M4 4h15v5h-3V7H7v18h9v-2h3v5H4z"/><path fill="#ffefb7" d="M21 9l8 7-8 7v-5H11v-4h10z"/>'];ai.Water=["#4bd9ff","Water",'<path fill="#72dbff" d="M16 2Q4 16 5 20a11 11 0 0 0 22 0Q27 15 16 2Z"/><path fill="none" stroke="#f2fdff" stroke-width="3" d="M10 19q-1 5 4 6"/>'];ai.Chips=["#ff8757","Chips",'<path fill="#ffc937" d="M4 16V5h5v10V2h5v12l2-9 5 1-1 8 4-11 5 2-5 15z"/><path fill="#f24c34" d="M2 12q14 7 28 0l-4 17H6Z"/><circle fill="#ffdb65" cx="16" cy="22" r="4"/>'];ai.Sausage=["#ffb052","Sausage roll",'<g transform="rotate(-28 16 16)"><rect x="2" y="8" width="28" height="16" rx="7" fill="#ffbd56"/><ellipse cx="25" cy="16" rx="5" ry="7" fill="#ffda7a"/><ellipse cx="25" cy="16" rx="3" ry="5" fill="#b75236"/><path stroke="#bc602b" d="M8 13l3-4m2 4 3-4"/></g>'];ai.Leave=["#ff9283","Leave",'<path fill="#fe8351" d="M3 15 15 4v7h12v9H15v7z"/>'];ai.Bet=["#d185ff","Accept bet and walk to Silly Mid Odds",'<rect x="3" y="5" width="26" height="22" rx="4" fill="#eeeaff"/><path stroke="#6862cb" d="M7 10h16M7 15h10m-10 5h7"/><circle cx="23" cy="21" r="8" fill="#ffcf51"/><path fill="none" d="M26 18q-4-4-5 0l1 5h-2 6m-6-3h4"/>'];const bx={One:"Pints",Two:"Pints",Water:"Water",Burger:"Beefy’s",Chips:"Chips",Sausage:"Sausage",Leave:"Leave",Later:"Leave"},Qu='<path fill="#66defb" d="M2 11h6l9-8v26l-9-8H2Z"/><path d="M8 11v10" stroke="#2963a9"/>';ai.Mute=["#75dbff","Mute all sound",Qu+'<path fill="none" stroke="#84ffff" stroke-width="3" d="M21 11q5 5 0 10m4-15q10 10 0 20"/>'];ai["Sound on"]=["#ff726d","Turn sound back on",Qu+'<path stroke="#ff7b68" stroke-width="4" d="M21 12l8 8m0-8-8 8"/>'];function ef(s,e){const t=document.createElement("span");t.role="tooltip",t.className="matchTip",t.textContent=e,s.append(t);const n=()=>{var a;const i=s.getBoundingClientRect(),r=t.offsetWidth/2;if(((a=s.parentElement)==null?void 0:a.id)==="strip"){t.style.left=i.right+10+"px",t.style.top=i.top+i.height/2+"px";return}const o=i.left+i.width/2;t.style.left=i.width/2+Math.max(r+6-o,Math.min(0,innerWidth-6-r-o))+"px"};s.addEventListener("pointerenter",n),s.addEventListener("focus",n),s.addEventListener("keydown",i=>{i.key==="Escape"&&(t.hidden=!0)});for(const i of["blur","pointerleave"])s.addEventListener(i,()=>t.hidden=!1)}function Gy(s,e){var c;const t=e.endsWith("×"),n=bx[e.split(" ")[0]],i=ai[t?"speed":n||e];if(!i)return;const[r,o,a]=i;if(s.setAttribute("aria-label",e),s.style.setProperty("--accent",r),s.classList.add("symbol"),s.innerHTML='<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" stroke="#102938" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5">'+a+"</svg>",t&&(s.classList.add("speed"),s.append(e)),n){const l=e.startsWith("One")?"1×":e.startsWith("Two")?"2×":"";if(l==="2×"){const h=s.querySelector("svg"),f=document.createElement("div");f.className="pintPair",s.prepend(f),f.append(h,h.cloneNode(!0))}const u=(c=e.match(/£[\d.]+/))==null?void 0:c[0];if(l||u){s.classList.add("priced");const h=document.createElement("small");if(h.textContent=u||"",s.append(h),l){const f=document.createElement("span");f.className="qty",f.textContent=l,s.append(f)}}}ef(s,n?e:t?o+" · "+e:o)}const tf=(s,e,t)=>Eo.matches?0:s<=e&&t?-24:Math.min(44,e*.05);function Wy({camera:s,renderer:e,view:t,el:n}){const i=e.domElement,r=["Match","Follow","Pitch","Seat","Overhead","Crease","Bowler","Stand","The Twelfth Man","Beefy’s","Silly Mid Odds","Fine Leg","Ground"],o=document.createElement("div");o.id="matchCamera",o.innerHTML='<select aria-label="Camera view"></select><button aria-label="Zoom out">−</button><button aria-label="Reset view">↺ 100%</button><button aria-label="Zoom in">+</button>';const[a,c,l,u]=o.children;for(const k of[c,l,u])ef(k,k.getAttribute("aria-label"));for(const k of r)a.add(new Option(k,k));let h=1,f=.5,d=.5;const p=n("matchLog"),_=[p,n("comment")],g=new Map;let m,x,b,v,E=.5,y=.5,w=1,A=!1;function M(){m=i.clientWidth,x=i.clientHeight,b=m-(p.open&&p.classList.contains("expanded")&&m>x&&!Eo.matches?p.offsetWidth+16:0),v=tf(m,x,p.open),s.zoom=["Pitch","Ground"].includes(a.value)?Math.min(1,b/(1.4*x)):1,Eo.matches&&m<x&&(s.zoom=Math.min(s.zoom,.83)),S()}function S(){s.setViewOffset(b,x,(E-w/2)*b,(y-w/2)*x-v*w,m*w,x*w)}function R(){const k=.5/h,te=ue=>Math.min(1.22-k,Math.max(k-.22,ue));f=te(f),d=te(d);const ae="↺ "+Math.round(h*100)+"%";l.firstChild.textContent!==ae&&(l.firstChild.textContent=ae),c.disabled!==(h===1)&&(c.disabled=h===1),u.disabled!==(h===4)&&(u.disabled=h===4),A=!0}function D(k,te=.5,ae=.5){const ue=h;h=Math.min(4,Math.max(1,h*k)),f+=(te-.5)*(1/ue-1/h),d+=(ae-.5)*(1/ue-1/h),R()}function F(){h=w=1,f=d=E=y=.5,R(),M()}a.onchange=F,l.onclick=()=>{a.value="Match",F()},c.onclick=()=>D(.7),u.onclick=()=>D(1.4);const G=new AbortController,O=(k,te,ae)=>k.addEventListener(te,ae,{signal:G.signal,passive:!1});O(window,"resize",M),O(p,"toggle",M),O(p.querySelector("button"),"click",M),O(n("quality"),"change",M);const U=k=>i.hasAttribute("data-paired")?(k+(k<m/2?m/4:-m/4))/b:k/b;O(i,"wheel",k=>{k.preventDefault();const te=k.deltaMode===1?20:k.deltaMode===2?x:1;if(!k.ctrlKey&&(k.shiftKey||k.altKey||Math.abs(k.deltaX)>Math.abs(k.deltaY))){k.altKey?d+=k.deltaY*te/(x*h):f+=(k.deltaX||k.deltaY)*te/(b*h),R();return}D(Math.exp(-k.deltaY*te*.0035),U(k.clientX),(k.clientY-v)/x)});let Y=!1,P=!1;function $(){if(!Y)return;Y=!1,P=!0;const[k,te]=g.values(),ae=te?(k.x-k.px+te.x-te.px)/2:k.x-k.px,ue=te?(k.y-k.py+te.y-te.py)/2:k.y-k.py;if(f-=ae/(b*h),d-=ue/(x*h),te){const K=Math.max(1,Math.hypot(k.x-te.x,k.y-te.y)),B=Math.max(1,Math.hypot(k.px-te.px,k.py-te.py));D(K/B,U((k.x+te.x)/2),((k.y+te.y)/2-v)/x)}else R();for(const K of g.values())K.px=K.x,K.py=K.y}O(i,"pointerdown",k=>{g.size>=2||k.pointerType==="mouse"&&k.button>1||(k.preventDefault(),$(),i.style.cursor="grabbing",i.setPointerCapture(k.pointerId),g.set(k.pointerId,{x:k.clientX,y:k.clientY,px:k.clientX,py:k.clientY}))}),O(i,"pointermove",k=>{const te=g.get(k.pointerId);te&&(te.x=k.clientX,te.y=k.clientY,Y=!0)});for(const k of["pointerup","pointercancel","lostpointercapture"])O(i,k,te=>{g.has(te.pointerId)&&($(),g.delete(te.pointerId),g.size||(i.style.cursor="grab"))});function H(k){if($(),!A)return;const te=1/h,ae=P||Math.max(Math.abs(te-w),Math.abs(f-E),Math.abs(d-y))<1e-4,ue=ae?1:1-Math.exp(-24*k);E+=(f-E)*ue,y+=(d-y)*ue,w+=(te-w)*ue,A=!ae,P=!1,S()}function J(){a.selectedIndex=(a.selectedIndex+1)%r.length,F()}return O(window,"keydown",k=>{document.querySelector("dialog[open]")||k.ctrlKey||k.metaKey||k.altKey||((k.key==="+"||k.key==="=")&&u.click(),k.key==="-"&&c.click(),k.key==="0"&&l.click())}),i.style.cursor="grab",F(),{next:J,update:H,get aspect(){return s.aspect},clearBall(k){for(const te of _){const ae=k&&te.getBoundingClientRect(),ue=ae&&k.x>ae.left-20&&k.x<ae.right+20&&k.y>ae.top-20&&k.y<ae.bottom+20;te.classList.toggle("makeRoom",!!ue)}},get automatic(){return a.value==="Match"&&h===1&&!p.classList.contains("expanded")},render(k,te){if(o.isConnected||n("cameraBay").append(o),a.value==="Match")te();else if(a.value==="Follow")k();else if(a.selectedIndex<8||a.value==="Ground")t(a.value);else{const ae=-12+(a.selectedIndex-8)*8;s.position.set(ae-.6,5.1,2.9),s.lookAt(ae,4.45,-7.65)}},dispose(){G.abort(),o.remove(),s.zoom=1,s.clearViewOffset(),i.style.cursor=""}}}const zi=[{gents:0,ladies:3},{gents:5,ladies:4},{gents:8,ladies:7},{gents:15,ladies:10},{gents:19,ladies:23},{gents:24,ladies:27}].flatMap(s=>Object.entries(s).map(([e,t])=>({door:e,profile:t}))),wo=new WeakMap,Sx={patrons:["fan-1","fan-2"],serving:[]};function al(s){let e=wo.get(s);e||(e={ids:new Map,next:0},wo.set(s,e));const{ids:t}=e,n=[...(s.serving||[]).map(r=>r.patron),...s.patrons];for(const r of t.keys())n.includes(r)||t.delete(r);const i=new Set(t.values());for(const r of n)if(!(!r.startsWith("fan-")||t.has(r))){if(i.size===zi.length)throw Error("Fine Leg crowd exceeds queue capacity");for(;i.has(e.next);)e.next=(e.next+1)%zi.length;t.set(r,e.next),i.add(e.next),e.next=(e.next+1)%zi.length}return t}function Xy(s){return{ids:[...al(s)],next:wo.get(s).next}}function qy(s,e){const t=i=>Number.isInteger(i)&&i>=0&&i<zi.length;if(!t(e==null?void 0:e.next)||!Array.isArray(e.ids)||e.ids.length>zi.length)return;const n=new Map;for(const i of e.ids){if(!Array.isArray(i)||typeof i[0]!="string"||!i[0].startsWith("fan-")||!t(i[1]))return;n.set(i[0],i[1])}new Set(n.values()).size===n.size&&wo.set(s,{ids:n,next:e.next})}function Ic(s){var e;return((e=zi[s])==null?void 0:e.door)??"gents"}function nf(s,e="gents"){const t=e==="gents"?-1:1;return s>=6?[t*2.94,3.14-(s-6)]:[t*(s%2?1.94:.84),1.19+Math.floor(s/2)*.99]}function Ex(s,e="mike"){const t=al(s);let n=0;for(const i of s.patrons){if(i===e)break;Ic(t.get(i))==="gents"&&n++}return n}function wx(s,e){const t=al(s);for(const r of s.serving||[]){const o=r.patron,a=t.get(o),c=Ic(a)==="gents"?-1:1,l=[.84,1.94].map(f=>c*f),u=l.find(f=>!e.some(d=>d.x===f)),h=l.find(f=>!e.some(d=>d.x===f&&d.dz<0));e.push({id:o,slot:a,x:u??h,dz:u==null?-1:0,activity:r})}const n={gents:0,ladies:0},i=s.patrons.map(r=>{const o=t.get(r),a=Ic(o),[c,l]=nf(n[a]++,a);return{id:r,slot:o,x:c,dz:l}});return{serving:e,waiting:i}}function sf(s){if(s>=12)return[s%2?2.91:-2.91,3.14];const e=Math.floor(s/4);return[((e%2?3-s%4:s%4)-1.5)*1.15,1.25+e*.99]}function rf(s,e){return e==="toilet"?s==="mike"?-1.94:-.84:s==="mike"?-.62:.62}function Tx(s,e){var r;const t=s==null?void 0:s.queues[e],n=[];for(const o of["mike","jb"]){const a=s==null?void 0:s[o];(a==null?void 0:a.place)===e&&!a.travelling&&["ordering","service"].includes((r=a.activity)==null?void 0:r.kind)&&n.push({id:o,x:rf(o,e),activity:a.activity,order:a.barChoice})}if(e==="toilet")return wx(t||Sx,n);for(const o of(t==null?void 0:t.serving)||[]){const a=o.patron,c=[-1.86,1.86,-.62,.62];n.some(u=>u.x<0)&&!n.some(u=>u.x>0)&&c.reverse();const l=c.find(u=>!n.some(h=>Math.abs(h.x-u)<1));l!=null&&n.push({id:a,x:l,activity:o})}const i=((t==null?void 0:t.patrons)||["fan-1","fan-2"]).map((o,a)=>{const[c,l]=sf(a);return{id:o,x:c,dz:l}});return{serving:n,waiting:i}}const ps={seats:0,bar:-12,food:-4,bookies:4,toilet:12},of=s=>[-12.6+1.8*s,2.02,-3.05],af=s=>[(s-.5)*1.14,.015,3.12];function Ax(s,e,t){const n=of(s),i=af(s),r=-4.56,o=3.98,a=r-n[0],c=o-n[2],l=i[0]-r,u=a+c+l,h=Math.min(u,e*2.64),f=e-u/2.64,d=Math.min(1,Math.max(0,f/.33)),p=Math.min(1,Math.max(0,(f-.33)/.91));let _;if(h<a)_=[n[0]+h,n[1],n[2],Math.PI/2];else if(h<a+c){const g=n[2]+h-a,m=.015+2.005*Math.max(0,1-(g-n[2])/6.1);_=[r,m,g,0]}else{const g=o+(i[2]+.98*t-o)*d;_=[r+h-a-c,i[1],g,Math.PI/2*(1-d)]}return f>=.33&&(_=[...i,0]),{pos:_,walking:f<.33,sit:p}}function Rx(s,e,t,n,i){var A;const r=af(e),o=M=>M==="seats"?r:[ps[M]+rf(e?"jb":"mike",M),2.025,M==="bar"||M==="food"?-6.64:-6.86],a=s.travelling;if(!a&&t<1)return Ax(e,t*9,.49).pos;if(!a)return[...o(s.place),s.place==="seats"?0:Math.PI];const{from:c,to:l}=a,u=(ps[c]||ps[l])<0?-4.56:4.56,h=c==="seats"?l:c,f=M=>[ps[M]+(M==="toilet"?-2.72:e?2.72:-2.72),2.02,-3.05],d=Math.max(0,Math.min(1,1-(a.left-i*.28)/a.total)),p=l!=="seats";if(p&&d>=.8){const[M,S]=l==="toilet"?nf(Ex(n[l],null)):sf(((A=n[l])==null?void 0:A.patrons.length)||0),R=f(l),D=(d-.8)*5,F=ps[l]+M,G=-6.86+S,O=Math.min(1,D/.5),U=Math.max(0,2*D-1);return[R[0]+(F-R[0])*O,2.025,R[2]+(G-R[2])*U,D<.5?Math.sign(F-R[0])*Math.PI/2:Math.PI]}const _=a.redirectedFrom,g=_&&Rx({...s,travelling:_},e,1,n,0).slice(0,3);if(a.spilled&&a.left>a.total)return[...g,.16];const m=g?[g,...g[2]>-3.05?[[ps[c]<0?-4.56:4.56,2.02,-3.05]]:[],f(l)]:c!=="seats"&&l!=="seats"?[o(c),f(c),f(l)]:[r,[r[0],.02,3.94],[u,.02,3.94],[u,2.02,-3.05],f(h)];l==="seats"&&(m.push(o(h)),m.reverse());const x=m.slice(1).map((M,S)=>Math.hypot(M[0]-m[S][0],M[2]-m[S][2]));let b=Math.min(1,p?d/.8:d)*x.reduce((M,S)=>M+S,0),v=0;for(;v<x.length-1&&b>x[v];)b-=x[v++];const E=m[v],y=m[v+1],w=x[v]?Math.min(1,b/x[v]):1;return[...E.map((M,S)=>M+(y[S]-M)*w),Math.atan2(y[0]-E[0],y[2]-E[2])]}function jy({camera:s,world:e,pose:t,el:n},i){e.players.forEach(o=>o.g.visible=!1),e.clock(0),n("caption").textContent="Riverside  •  England v "+i.s.opponent;let r=0;return o=>{r+=Math.min(o,1/30),e.update(0,"waiting",r),cf(s,r);for(let a=0;a<2;a++)t(a,"Idle",r,...of(a),Math.PI/2);return r>=3.2}}const Hh=new L,Cx=new L(-9,5.38,4.25),Px=new L(-11.25,3.12,-2.5);function cf(s,e,t=innerWidth,n=innerHeight){const i=-Math.PI*.24*(1-ze.smoothstep(e,0,2.1)),r=ze.smoothstep(e,.55,3.2),o=(1-.2**r)/.8;s.setViewOffset(t,n,0,-tf(t,n,!0)*r,t,n),s.position.set(36*Math.sin(i),23+5*Math.sin(i/2),34+36*Math.cos(i)).lerp(Cx,o),Hh.set(0,2,34).lerp(Px,o),s.lookAt(Hh)}const Ks=new L;function pn(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Ks.copy(e),Ks[n]=0,Ks.normalize();const l=.5*o/(o+a),u=1-Ks.angleTo(s)/c;return Math.sign(Ks[t])===1?u*l:a/(o+a)+l+l*(1-u)}class Sr extends At{constructor(e=1,t=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,_=new L,g=.5/o;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[x+0]=pn(_,l,"z","y",r,n),d[x+1]=1-pn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[x+0]=1-pn(_,l,"z","y",r,n),d[x+1]=1-pn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[x+0]=1-pn(_,l,"x","z",r,e),d[x+1]=pn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[x+0]=1-pn(_,l,"x","z",r,e),d[x+1]=1-pn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[x+0]=1-pn(_,l,"x","y",r,e),d[x+1]=1-pn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[x+0]=pn(_,l,"x","y",r,e),d[x+1]=1-pn(_,l,"y","x",r,t);break}}static fromJSON(e){return new Sr(e.width,e.height,e.depth,e.segments,e.radius)}}const cn=L,Vh=new cn(0,-1,0),wn=(s,e,t)=>ze.smootherstep(s,e,t),ln=new Sr(1,1,1,2,.09),Lc=16773583,fo=15182921,Ra=1197369;function ki(s,e,t){const n=s["arm"+e],i=s["fore"+e],r=t.clone().sub(n.position),o=Math.min(1.23,r.length());r.normalize();const a=new cn(e*.74,-1,-.35);a.addScaledVector(r,-a.dot(r)).normalize();const c=r.clone().multiplyScalar(o/2).addScaledVector(a,Math.sqrt(.619**2-(o/2)**2));n.quaternion.setFromUnitVectors(Vh,c.clone().normalize()),i.quaternion.copy(n.quaternion).invert().multiply(new Ut().setFromUnitVectors(Vh,r.multiplyScalar(o).sub(c).normalize())),s["fist"+e].visible=!0;for(let l=0;l<4;l++)s["digit"+e+"_"+l].rotation.z=e*.58}function To(s,e,t){const n=s.localToWorld(e.position.clone());n.z-t>=-7.44||(n.z=-7.44+t,s.worldToLocal(n),e.position.copy(n))}function Gh(s,e,t,n){const i=new st;e.add(i),i.position.set(t,0,n),i.userData.pint="carry";const r=[[0,0],[.124,0],[.13,.04],[.15,.39],[.171,.415],[.174,.461],[.153,.493],[.157,.566],[0,.566]],o=new qi(r.map(([c,l])=>new be(c,l)),24);s(i,14910483,0,.045,0,1,1,1,o);const a=new Ft(1,1,1,24);for(const[c,l,u,h]of[[.056,.132,.03,16765814],[.515,.164,.014,16756775],[.61,.16,.083,Lc],[.656,.166,.014,16776433]])s(i,h,0,c,0,l,u,l,a);s(i,16768650,-.066,.29,.126,.025,.329,.017,ln).rotation.x=.05;for(let c=0;c<4;c++)s(i,16765291,.05+.028*Math.sin(c*4),.14+c*.078,.132,.019,.025,.019);return i}function Ix(s,e){const t=new st,n=s.rig;n.body.add(t),e(t,Ra,0,0,0,1.21,.09,1.02,ln);for(const o of[-1,1])e(t,Ra,0,.09,o*.49,1.22,.16,.06,ln),e(t,fo,0,.18,o*.49,1.23,.028,.067,ln),e(t,Ra,.583*o,.084,0,.063,.15,.96,ln),e(t,fo,.62*o,.087,0,.14,.068,.56,ln);const i=[];for(const o of[-.263,.263])for(const a of[-.221,.221])e(t,fo,o,.063,a,1,1,1,new Ls(.177,.024,8,24)).rotation.x=Math.PI/2,i.push(Gh(e,t,o,a));const r=[-1,1].map(o=>Gh(e,n.body,.53*o,.82));return t.visible=!1,r.forEach(o=>o.visible=!1),(o,a,c)=>{const l=o.travelling,u=(l==null?void 0:l.from)==="bar"&&l.to==="seats"?o.carriedPints+o.heldPints:0,h=(l==null?void 0:l.spilled)&&l.left>l.total;if(t.visible=h||u>=3,r.forEach((d,p)=>d.visible=u===2||u===1&&p===0),h){const d=Math.max(0,1.5-(l.left-l.total)/.28+c),p=Math.min(1,d/.5)**2,_=Math.max(0,1-Math.abs(d-.59)/.09);t.position.set(0,.4-2.41*p+.16*_,.91+.55*p),t.rotation.set(.65*Math.sin(p*Math.PI),.32*p,.21*Math.sin(p*Math.PI)),i.forEach((g,m)=>{g.visible=!0;const x=wn(d,.18+m*.028,.66+m*.035);g.rotation.set(x*1.52,0,(m<2?1:-1)*x*.38),g.position.set((m<2?-1:1)*(.263+.21*x),.14*x+.24*Math.sin(x*Math.PI),(m%2?1:-1)*(.221+.26*x)+.37*x)}),n.head.rotation.set(.46*wn(d,0,.46),.19*Math.sin(d*13)*wn(d,.46,.65),0);for(const g of[-1,1])ki(n,g,new cn(g*(.65+.27*wn(d,.14,.7)),.4+.19*Math.sin(d*3),.83-.48*wn(d,.12,.65)));return}if(!u)return;s.cup.visible=!1;const f=1-wn((l.total-l.left)/.28+c,.16,.58);if(t.visible){i.forEach((d,p)=>{d.visible=p<u,d.position.set(p<2?-.263:.263,0,p%2?.221:-.221),d.rotation.set(0,0,0)}),t.position.set(0,.4+.48*f+.016*Math.sin(a*9),.91),To(n.body,t,.43),t.rotation.set(-.02,.012*Math.sin(a*4),.021*Math.sin(a*6));for(const d of[-1,1])ki(n,d,new cn(.655*d,.065,-.08).applyQuaternion(t.quaternion).add(t.position))}else for(const[d,p]of r.entries()){if(!p.visible)continue;p.position.z=.82,p.position.x=d?.53:-.53,p.position.y=.29+.53*f+.033*Math.sin(a*6+d*Math.PI),To(n.body,p,.11);const _=d?1:-1;ki(n,_,p.position.clone().add(new cn(_*.146,.26,-.074)))}}}function Lx(s,e){const t=s.rig,n=new st,i={};t.body.add(n);for(const h of["burger","chips","sausage-roll"]){const f=new st;n.add(f),i[h]=f,f.userData.snack=h}const r=i.burger;for(const[h,f,d,p]of[[-.155,.122,.6,14981698],[-.085,.085,.64,7908676],[-.025,.115,.63,7812886],[.045,.065,.63,14956321],[.123,.216,.6,15838024]])e(r,p,0,h,0,d,f,d);e(r,16762155,0,.022,0,.5,.037,.5,ln).rotation.y=.28;for(let h=0;h<10;h++)e(r,Lc,.178*Math.cos(h*2.4),.215,.15*Math.sin(h*2.4),.038,.016,.021);const o=i["sausage-roll"];e(o,14719549,0,0,0,.318,.292,.698,new Sr(1,1,1,4,.24));for(const h of[-1,1])e(o,9782825,0,0,h*.34,.21,.188,.044);for(let h=-2;h<=2;h++)e(o,10967325,0,.136,h*.109,.176,.014,.021,ln).rotation.y=.38;const a=i.chips;e(a,12661286,0,0,0,.48,.42,.31,ln);for(let h=-2;h<=2;h+=2)e(a,Lc,h*.08,0,.156,.058,.38,.009,ln);e(a,fo,0,.19,0,.49,.044,.32,ln);const c=[];for(let h=0;h<8;h++){const f=e(a,h%2?16764237:16756523,(h%4-1.5)*.094,.272+.046*Math.sin(2*h),h<4?.072:-.06,.076,.34,.076,ln);f.rotation.z=(1.5-h%4)*.16,c.push(f)}const l=e(t.body,16760893,0,0,0,.075,.075,.36,ln);l.userData.snack="chip",n.visible=l.visible=!1;function u(h,f){if(n.visible=(h==null?void 0:h.kind)==="eating",l.visible=!1,!n.visible)return;const d=h.purchase,p=ze.clamp(1-(h.left-f)/h.total,0,.99999);for(const w in i)i[w].visible=w===d;const _=d==="chips",g=d==="burger",m=p*(_?8:g?5:4),x=m%1,b=Math.floor(m)+(x>.49?1:0),v=wn(x,.09,.36)*(1-wn(x,.49,.79));s.cup.visible=!1,t.body.rotation.set(.035,0,0),t.head.rotation.set(-.044+.025*v,-.016,.006),t.head.updateMatrix();const E=new cn(.012,s.mike?-.236:-.259,.512).applyMatrix4(t.head.matrix),y=wn(x,.24,.35)*(1-wn(x,.43,.52));for(const w of s.mouths)w.morphTargetInfluences[0]=y+.24*Math.sin(6*Math.PI*x)**2*(1-y);if(n.rotation.set(0,0,0),n.scale.setScalar(1),_){n.position.set(-.39,.675,.797),To(t.body,n,.21),ki(t,-1,n.position.clone().add(new cn(-.222,-.065,-.053)));const w=Math.floor(m);c.forEach((S,R)=>S.visible=R>w||R===w&&x<.09);const A=c[w].position.clone().add(n.position),M=E.clone().add(new cn(.144,-.018,.106));l.position.copy(A).lerp(M,v),l.position.z+=.18*Math.sin(Math.PI*v),l.rotation.set(-Math.PI/2*(1-v),1.03*v,0,"YXZ"),l.visible=x>=.09&&x<.48,l.scale.z=.36*(1-.9*wn(x,.36,.48)),ki(t,1,l.position.clone().add(new cn(.079+.117*v,-.09,.077)))}else{const w=1-b*(g?.13:.19);n.visible=b<(g?5:4)||x<.5,n.scale.set(g?.6+.4*w:1,g?.7+.3*w:1,w);const A=new cn(g?0:-.41,.69,.83);if(n.position.copy(A).lerp(E.add(new cn(0,-.06,(g?.245:.32)*w)),v),n.position.z+=.13*Math.sin(Math.PI*v),To(t.body,n,.21),g)for(const M of[-1,1])ki(t,M,n.position.clone().add(new cn(M*.293*n.scale.x,-.1,-.045)));else n.rotation.x=.23,ki(t,-1,n.position.clone().add(new cn(-.124,-.085,.064)))}}return{meals:i,eat:u}}const Dx=[{skin:"e9a16d",hair:"512919",shirt:"c43c35",trim:"fff2c9",accent:"1f4273",trouser:"293957",shoe:"f4efe2",hairStyle:"quiff",hat:"none",acc:["squareSpecs","stubble"],expr:"laugh",outfit:"supporter",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"905132",hair:"231b21",shirt:"f3a529",trim:"0c5747",accent:"fff3d1",trouser:"2f394a",shoe:"eee8da",hairStyle:"coils",hat:"none",acc:["hoops"],expr:"smile",outfit:"polo",build:"slim",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"f4c18d",hair:"c6b9a1",shirt:"1f3b61",trim:"f5e8cc",accent:"9b2d3b",trouser:"91836f",shoe:"543c2c",hairStyle:"swept",hat:"none",acc:["moustache","ageLines","halfMoon"],expr:"grin",outfit:"blazer",build:"broad",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"b66a43",hair:"322022",shirt:"1e8b82",trim:"ffeac2",accent:"e9724c",trouser:"3b4858",shoe:"ede6d8",hairStyle:"bob",hat:"none",acc:["shades","studs"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"button",prop:"phone",personality:"chatter"},{skin:"ffd09f",hair:"af5125",shirt:"fff3da",trim:"bd4437",accent:"254979",trouser:"394558",shoe:"dcd4c4",hairStyle:"bun",hat:"none",acc:["hoops","freckles"],expr:"smile",outfit:"sweater",build:"slim",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"73402c",hair:"201921",shirt:"2d5f9e",trim:"9ce0f0",accent:"f6be58",trouser:"2e3540",shoe:"2c2528",hairStyle:"crop",hat:"none",acc:["beard"],expr:"grin",outfit:"supporter",build:"broad",age:"mid",nose:"wide",prop:"pint",personality:"cheerful"},{skin:"d28a58",hair:"30232b",shirt:"8f2e42",trim:"f6bd5a",accent:"1d3654",trouser:"3a3c45",shoe:"4f3829",hairStyle:"crop",hat:"flatcap",acc:["specs","ageLines","moustache"],expr:"smile",outfit:"blazer",build:"stout",age:"senior",nose:"wide",prop:"paper",personality:"relaxed"},{skin:"f0b37d",hair:"d49046",shirt:"4d7a47",trim:"ffe58a",accent:"f7f1de",trouser:"4b463d",shoe:"ece4d5",hairStyle:"ponytail",hat:"visor",acc:["freckles","aviators"],expr:"laugh",outfit:"polo",build:"slim",age:"young",nose:"straight",prop:"none",personality:"keen"},{skin:"ad6642",hair:"241c20",shirt:"f7e4c0",trim:"294674",accent:"bd4437",trouser:"5e5444",shoe:"5e422e",hairStyle:"curly",hat:"none",acc:["beard","stubble"],expr:"smile",outfit:"linen",build:"avg",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f9c899",hair:"8a5841",shirt:"2f7f99",trim:"f5d593",accent:"1a485e",trouser:"3a4856",shoe:"e5dfd1",hairStyle:"part",hat:"bucket",acc:["shades","stubble"],expr:"grin",outfit:"supporter",build:"avg",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"80472e",hair:"24151c",shirt:"e3a73b",trim:"8c2b3b",accent:"fff1cf",trouser:"3c3340",shoe:"ece5d6",hairStyle:"bob",hat:"none",acc:["specs","hoops"],expr:"smile",outfit:"floral",build:"avg",age:"mid",nose:"button",prop:"phone",personality:"chatter"},{skin:"e69b69",hair:"d9cfb9",shirt:"1f634c",trim:"f8eed1",accent:"d99d3b",trouser:"8d826e",shoe:"463326",hairStyle:"receding",hat:"none",acc:["handlebar","ageLines","halfMoon"],expr:"laugh",outfit:"blazer",build:"stout",age:"senior",nose:"roman",prop:"paper",personality:"sleepy"},{skin:"edb685",hair:"472519",shirt:"f4d8ba",trim:"483b75",accent:"c44b3b",trouser:"354259",shoe:"ebe5d9",hairStyle:"curly",hat:"cricketcap",acc:["freckles","facePaint"],expr:"grin",outfit:"supporter",build:"avg",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"ab6241",hair:"302025",shirt:"dd6648",trim:"fff0a3",accent:"1f6c78",trouser:"2c3947",shoe:"e8e0cf",hairStyle:"coils",hat:"none",acc:["shades","studs"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"wide",prop:"none",personality:"chatter"},{skin:"f9c08b",hair:"e1ae54",shirt:"7e5386",trim:"f7d9ba",accent:"294674",trouser:"3d3a4f",shoe:"efe8dc",hairStyle:"ponytail",hat:"none",acc:["hoops"],expr:"smile",outfit:"polo",build:"slim",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"955438",hair:"211921",shirt:"23385f",trim:"e47735",accent:"fff1cf",trouser:"343942",shoe:"2e282a",hairStyle:"quiff",hat:"none",acc:["beard","squareSpecs"],expr:"grin",outfit:"sweater",build:"broad",age:"mid",nose:"wide",prop:"binoculars",personality:"keen"},{skin:"ecad81",hair:"755038",shirt:"c9443a",trim:"f5b94a",accent:"254979",trouser:"4c4e46",shoe:"4a3527",hairStyle:"waves",hat:"none",acc:["handlebar","ageLines"],expr:"smile",outfit:"blazer",build:"broad",age:"senior",nose:"roman",prop:"none",personality:"stoic"},{skin:"c58252",hair:"312028",shirt:"358c82",trim:"ffc890",accent:"f6f0e0",trouser:"394754",shoe:"e6dfd1",hairStyle:"bob",hat:"none",acc:["specs","studs"],expr:"grin",outfit:"sweater",build:"avg",age:"mid",nose:"button",prop:"phone",personality:"relaxed"},{skin:"f3bf8f",hair:"b6632d",shirt:"485e99",trim:"fff1cf",accent:"e08b36",trouser:"615a4d",shoe:"e6dece",hairStyle:"curly",hat:"none",acc:["freckles","stubble"],expr:"laugh",outfit:"supporter",build:"slim",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"714130",hair:"181623",shirt:"ebb84d",trim:"2f6b57",accent:"7e2f30",trouser:"2f3542",shoe:"2c2629",hairStyle:"crop",hat:"cricketcap",acc:["beard"],expr:"smile",outfit:"polo",build:"stout",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"fbcb9f",hair:"8c8280",shirt:"b54b5c",trim:"f3ddc1",accent:"2a4569",trouser:"4f494f",shoe:"513b2c",hairStyle:"waves",hat:"none",acc:["halfMoon","ageLines","studs"],expr:"laugh",outfit:"floral",build:"avg",age:"senior",nose:"button",prop:"none",personality:"chatter"},{skin:"ce8855",hair:"393433",shirt:"35604a",trim:"f4b133",accent:"e84c3d",trouser:"4d483b",shoe:"e8e1d2",hairStyle:"crop",hat:"none",acc:["aviators","stubble"],expr:"grin",outfit:"linen",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"relaxed"},{skin:"f4ad76",hair:"5d3322",shirt:"fff6db",trim:"2e6c84",accent:"c43e35",trouser:"354961",shoe:"dfd8c9",hairStyle:"quiff",hat:"none",acc:["moustache"],expr:"smile",outfit:"sweater",build:"slim",age:"young",nose:"roman",prop:"paper",personality:"relaxed"},{skin:"9a5e3f",hair:"291a18",shirt:"c44038",trim:"f7dea6",accent:"1f4a45",trouser:"313847",shoe:"eae3d5",hairStyle:"braids",hat:"none",acc:["hoops"],expr:"laugh",outfit:"supporter",build:"slim",age:"young",nose:"wide",prop:"none",personality:"keen"},{skin:"f6c89d",hair:"c2bdb2",shirt:"f4efe2",trim:"164f42",accent:"b83636",trouser:"58544c",shoe:"463428",hairStyle:"receding",hat:"flatcap",acc:["ageLines","goatee","specs"],expr:"smirk",outfit:"sweater",build:"stout",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"a8613c",hair:"281d22",shirt:"237b59",trim:"ffd85c",accent:"f5f1e4",trouser:"2b3545",shoe:"e8e1d2",hairStyle:"braids",hat:"none",acc:["shades","facePaint"],expr:"laugh",outfit:"supporter",build:"avg",age:"young",nose:"wide",prop:"none",personality:"keen"},{skin:"eab083",hair:"8c5838",shirt:"2589a6",trim:"ffdf6b",accent:"ef5d4a",trouser:"706554",shoe:"543d2d",hairStyle:"part",hat:"none",acc:["aviators","stubble"],expr:"grin",outfit:"floral",build:"broad",age:"mid",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"f8cfa6",hair:"e3d8c4",shirt:"4a2c40",trim:"f2c15a",accent:"fff1cf",trouser:"69645b",shoe:"3f3127",hairStyle:"bun",hat:"none",acc:["ageLines","halfMoon","studs"],expr:"smile",outfit:"blazer",build:"slim",age:"senior",nose:"straight",prop:"paper",personality:"sleepy"},{skin:"6d3c28",hair:"18141c",shirt:"f7efe0",trim:"1f5e48",accent:"e09c34",trouser:"2c3645",shoe:"ebe5d8",hairStyle:"coils",hat:"none",acc:["squareSpecs","beard"],expr:"grin",outfit:"linen",build:"broad",age:"mid",nose:"wide",prop:"phone",personality:"relaxed"},{skin:"e69f70",hair:"b9a692",shirt:"274775",trim:"e6aa42",accent:"b83636",trouser:"8d8272",shoe:"4d3829",hairStyle:"receding",hat:"none",acc:["handlebar","ageLines"],expr:"laugh",outfit:"blazer",build:"stout",age:"senior",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f2be90",hair:"6c3923",shirt:"e55b6b",trim:"fff3d4",accent:"1f6070",trouser:"3b4859",shoe:"ece5d7",hairStyle:"bob",hat:"headband",acc:["freckles","specs"],expr:"grin",outfit:"polo",build:"slim",age:"young",nose:"button",prop:"none",personality:"chatter"},{skin:"c88352",hair:"291d22",shirt:"264b5c",trim:"f0b649",accent:"c43e35",trouser:"3d3a3a",shoe:"463428",hairStyle:"coils",hat:"none",acc:["goatee","shades"],expr:"smirk",outfit:"sweater",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"relaxed"},{skin:"fbd0a5",hair:"b08d58",shirt:"f5c842",trim:"1b4b75",accent:"d13838",trouser:"1f3c68",shoe:"eee8dc",hairStyle:"swept",hat:"none",acc:["facePaint","aviators"],expr:"laugh",outfit:"fancy",build:"avg",age:"young",nose:"button",prop:"pint",personality:"cheerful"},{skin:"854c33",hair:"22181d",shirt:"336b58",trim:"f5e8cc",accent:"e5923c",trouser:"4a433d",shoe:"e9e2d4",hairStyle:"braids",hat:"none",acc:["hoops","specs"],expr:"smile",outfit:"linen",build:"avg",age:"mid",nose:"wide",prop:"none",personality:"keen"},{skin:"ebaa7a",hair:"594c48",shirt:"d94c38",trim:"fff0c2",accent:"1e426e",trouser:"2f394a",shoe:"4d3a2c",hairStyle:"receding",hat:"cricketcap",acc:["stubble","ageLines","moustache"],expr:"serious",outfit:"supporter",build:"stout",age:"senior",nose:"roman",prop:"paper",personality:"stoic"},{skin:"f4c295",hair:"c9763c",shirt:"46827c",trim:"f9e0a6",accent:"bf4437",trouser:"424d59",shoe:"ece5d7",hairStyle:"ponytail",hat:"none",acc:["freckles","shades"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"button",prop:"none",personality:"chatter"},{skin:"be7a4e",hair:"2b1e23",shirt:"1e497a",trim:"f4c14e",accent:"c73838",trouser:"f0e8d4",shoe:"4f3829",hairStyle:"quiff",hat:"none",acc:["facePaint","stubble"],expr:"laugh",outfit:"fancy",build:"broad",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"f7cc9e",hair:"d9d1c2",shirt:"7d3a3a",trim:"f3e4c4",accent:"1c5448",trouser:"484440",shoe:"3f2f26",hairStyle:"receding",hat:"none",acc:["beard","halfMoon","ageLines"],expr:"smile",outfit:"sweater",build:"avg",age:"senior",nose:"wide",prop:"none",personality:"sleepy"},{skin:"9c5b3b",hair:"23191d",shirt:"e98934",trim:"1e3b5c",accent:"fff1cf",trouser:"343942",shoe:"e9e2d4",hairStyle:"waves",hat:"none",acc:["goatee","specs"],expr:"grin",outfit:"polo",build:"broad",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f0ba8c",hair:"4a2e22",shirt:"588f4c",trim:"ffe9a8",accent:"c43e35",trouser:"3d4754",shoe:"ece5d7",hairStyle:"bun",hat:"none",acc:["studs","aviators"],expr:"grin",outfit:"linen",build:"slim",age:"young",nose:"straight",prop:"phone",personality:"chatter"},{skin:"d79161",hair:"7b6c63",shirt:"872d3c",trim:"f3cf7a",accent:"1c4260",trouser:"2d3642",shoe:"2f2421",hairStyle:"swept",hat:"none",acc:["handlebar","ageLines","shades"],expr:"smirk",outfit:"fancy",build:"broad",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"f3b888",hair:"a84826",shirt:"26758f",trim:"ffedbd",accent:"d9533f",trouser:"3a4352",shoe:"eee7d9",hairStyle:"curly",hat:"none",acc:["freckles","stubble"],expr:"laugh",outfit:"supporter",build:"avg",age:"young",nose:"button",prop:"pint",personality:"cheerful"}],ni=Dx.map((s,e)=>({index:e,...s,skin:parseInt(s.skin,16),hair:parseInt(s.hair,16),shirt:parseInt(s.shirt,16),trim:parseInt(s.trim,16),accent:parseInt(s.accent,16),trouser:parseInt(s.trouser,16),shoe:parseInt(s.shoe,16)}));function Wh(s){const e=s>>16&255,t=s>>8&255,n=s&255,i=Math.max(e,t,n),r=Math.min(e,t,n);return i-r<32?i>180?"cream":i<75?"dark":"grey":e>=t&&e>=n?t>145?"gold":n>130?"pink":"red":t>=e&&t>=n?n>135?"teal":"green":e>125?"purple":"blue"}const Nx=ni.filter(s=>s.outfit==="fancy").map(s=>s.index),Ux=ni.filter(s=>s.outfit!=="fancy").map(s=>s.index);function Fx(s){const e=[];return s.forEach(([i,r,o,a],c)=>{const l=[];for(let A=e.length-1;A>=0&&A>=e.length-96;A--){const M=e[A],S=(i-M.x)**2+(o-M.z)**2;S<18&&l.push({m:M,d2:S})}const u=new Set(l.map(A=>A.m.id)),h=new Set,f=new Set,d=new Set;let p=0;for(const{m:A,d2:M}of l){const S=ni[A.id];S.outfit==="fancy"&&p++,M<3.2&&(h.add(Wh(S.shirt)),S.hat!=="none"&&f.add(S.hat),d.add(S.outfit))}const _=Math.imul(c+73,2654435761)>>>0,m=(_&15)===0&&p===0?Nx:Ux;let x=m[(_>>>12)%m.length],b=1/0;const v=(_>>>8)%m.length;for(let A=0;A<m.length;A++){const M=m[(v+A*5)%m.length],S=ni[M];let R=0;if(u.has(M)&&(R+=100),h.has(Wh(S.shirt))&&(R+=22),S.hat!=="none"&&f.has(S.hat)&&(R+=16),d.has(S.outfit)&&(R+=16),R+=(_+M*31&7)*.05,R<b&&(b=R,x=M,R<1))break}const E=ni[x],w=(E.age==="senior"?.92:E.build==="broad"?.97:E.build==="stout"?.96:.91)+.11*(.5+.5*Math.sin(c*2.37+x*.7));e.push({x:i,y:r,z:o,angle:a,id:x,phase:c*3.174+_%17*.41,scale:w,personality:E.personality,prop:E.prop,handed:(_>>>4)%7===0?-1:1})}),e}const Xh={slim:{torsoX:.9,torsoZ:.88,belly:0,shoulderX:.232,neck:.172,leg:.195,arm:.178},avg:{torsoX:1,torsoZ:1,belly:.015,shoulderX:.252,neck:.19,leg:.215,arm:.196},broad:{torsoX:1.09,torsoZ:1.04,belly:.025,shoulderX:.27,neck:.206,leg:.228,arm:.214},stout:{torsoX:1.11,torsoZ:1.13,belly:.068,shoulderX:.264,neck:.208,leg:.236,arm:.208}},$n=2365988,Vt=16775398,En=15777369,qh=7055048,Ox=new L(0,1,0),Ca=new Map;function jh(s){return Ca.has(s)||Ca.set(s,new Pn(.5,s,Math.max(4,s*.65|0))),Ca.get(s)}function mn(s,e){return new Ie(s).multiplyScalar(e)}function Ao(s,e,t=!1,n=!1,i=null,r={}){const o=ni[s%ni.length];let a=i?i.skin:o.skin,c=o.hair,l=i?i.cap:n?16183522:o.shirt,u=i?Vt:n?1201220:o.trim,h=n?En:o.accent,f=n?2503230:o.trouser,d=n?2761765:o.shoe,p=i?"crop":o.hairStyle,_=i?"none":n?"cricketcap":o.hat,g=i||n?"smile":o.expr,m=n?"staff":o.outfit,x=n?Xh.avg:Xh[o.build],b=t||n||i?"none":r.prop??o.prop,v=r.handed??1,E=i?o.acc.filter(Z=>["beard","moustache","handlebar","goatee","freckles","stubble"].includes(Z)):n?o.acc.filter(Z=>["specs","hoops","studs","moustache","freckles"].includes(Z)):o.acc;const y=e===0,w=e===2,A=y?14:w?5:8,M={head:[],body:[],left:[],right:[]};let S=M.head,R=!1,D=!1;const F=new Ie(a).lerp(new Ie(13193787),.28),G=new Ie(a).lerp(new Ie(12077622),.34),O=new Ie(a).lerp(new Ie(10107445),.48),U=new Ie(a).multiplyScalar(.76);function Y(Z,W,le=null){Z.deleteAttribute("uv");const Ce=Z.attributes.position,I=Ce.count,T=new Ie(W),V=new Float32Array(I*3);if(le)for(let se=0;se<I;se++){const ee=le(Ce.getX(se),Ce.getY(se),Ce.getZ(se));V[se*3]=Math.min(1,T.r*ee),V[se*3+1]=Math.min(1,T.g*ee),V[se*3+2]=Math.min(1,T.b*ee)}else for(let se=0;se<V.length;se+=3)T.toArray(V,se);Z.setAttribute("color",new Ct(V,3));const Q=new Float32Array(I);R&&Q.fill(1),D&&Q.fill(-1),Z.setAttribute("eyelid",new Ct(Q,1)),S.push(Z)}function P(Z,W,le,Ce,I,T,V,Q=0,se=A,ee=0,Le=0,pe=null){const Re=jh(se).clone().scale(I,T,V);ee&&Re.rotateX(ee),Le&&Re.rotateY(Le),Q&&Re.rotateZ(Q),Y(Re.translate(W,le,Ce),Z,pe)}function $(Z,W,le,Ce,I,T,V,Q=0,se=0,ee=0,Le=null){const pe=new At(I,T,V);Q&&pe.rotateX(Q),se&&pe.rotateY(se),ee&&pe.rotateZ(ee),Y(pe.translate(W,le,Ce),Z,Le)}function H(Z,W,le,Ce,I,T,V,Q=y?12:7,se=0,ee=0,Le=0,pe=null){const Re=new Ft(W,le,Ce,Q);se&&Re.rotateX(se),ee&&Re.rotateY(ee),Le&&Re.rotateZ(Le),Y(Re.translate(I,T,V),Z,pe)}function J(Z,W,le,Ce=y?6:4){const I=new tl(W.map(T=>new L(...T)));Y(new Fo(I,y?10:5,le,Ce,!1),Z)}function k(Z,W,le,Ce,I=Ce){const T=new L(...W),V=new L(...le),Q=V.clone().sub(T),se=Q.length();if(se<.001)return;const ee=new Ut().setFromUnitVectors(Ox,Q.normalize()),Le=jh(A).clone().scale(Ce,se+Ce*.52,I).applyQuaternion(ee);T.lerp(V,.5),Y(Le.translate(T.x,T.y,T.z),Z)}function te(Z,W,le,Ce,I,T,V,Q=0,se=0,ee=y?20:10){const Le=new Ls(I,V,5,ee).scale(1,T/I,1);Q&&Le.rotateX(Q),se&&Le.rotateY(se),Y(Le.translate(W,le,Ce),Z)}function ae(Z,W,le,Ce=y?24:w?8:14,I=1,T=null){const V=new qi(W.map(([Q,se])=>new be(se,Q)),Ce);Y(V.scale(I,1,le),Z,T)}const K=[.178,.205,.162,.194,.168,.212][s%6]+(o.build==="stout"?.015:o.build==="slim"?-.008:0),B=(i?1:[1,.975,1.025,.96,1.015][s%5])*(o.build==="broad"?1.03:o.build==="stout"?1.05:o.build==="slim"?.96:1),de=y?(Z,W,le)=>{const Ce=ze.smoothstep(-W,.16,.3)*.14,I=ze.smoothstep(-le,.05,.25)*.08;return 1.04-Ce-I}:null;if(ae(a,[[-.301,.001],[-.295,.088],[-.265,K*.82],[-.212,K],[-.128,.233],[-.044,.26],[.042,.26],[.135,.249],[.212,.22],[.27,.168],[.307,.072],[.315,.001]],.94,y?26:w?8:14,B,de),w){for(const Z of[-1,1])P($n,Z*.094,.017,.226,.058,.078,.036);P($n,0,-.141,.213,.136,.044,.03)}else{const Z=E.includes("specs"),W=E.includes("squareSpecs"),le=E.includes("halfMoon"),Ce=E.includes("shades"),I=E.includes("aviators"),T=Z||W||le||Ce||I,V=[7224612,3893365,4943936,5399155,8079910],Q=V[s%V.length];for(const oe of[-1,1]){P(a,oe*(.252*B),-.04,-.014,.112,.162,.104,.15*oe),y&&P(G,oe*(.266*B),-.044,.025,.058,.095,.036,.14*oe),E.includes("hoops")&&te(En,oe*(.272*B),-.126,.038,.032,.044,.008),E.includes("studs")&&P(En,oe*(.268*B),-.102,.028,.022,.022,.02,0,6),y&&(P(F,oe*(.148*B),-.072,.188,.102,.068,.042,0,8),E.includes("facePaint")&&($(oe<0?14234156:1985174,oe*(.148*B),-.075,.214,.075,.019,.014,.08,-oe*.42,oe*.12),$(Vt,oe*(.148*B),-.097,.211,.072,.017,.014,.08,-oe*.42,oe*.12))),R=y;const he=oe*.098;P(Vt,he,.016,.219,.138,.158,.072,-oe*.08),P($n,he-oe*.01,.016,.252,.076,.098,.024),P(Q,he-oe*.01,.014,.259,.064,.086,.022),P($n,he-oe*.01,.019,.269,.044,.065,.016),P(16777215,he-oe*.01-.01,.036,.278,.018,.022,.008,0,7),y&&P(16777215,he-oe*.01+.014,.001,.277,.009,.011,.005,0,6),R=!1;const Te=o.age==="senior"?.008:.015*(s%3),Be=o.build==="broad"||o.age==="senior"?.017:.013;if(J(mn(c,.72),[[oe*.033,.118+Te*.4,.222],[oe*.1,.144+Te,.208],[oe*.178,.116+Te*.3,.165]],Be),y){if(J($n,[[oe*.036,.058,.24],[oe*.098,.097,.224],[oe*.168,.05,.212]],.005),E.includes("freckles"))for(let ve=0;ve<4;ve++)P(11425849,oe*(.118+ve*.016),-.068+.008*Math.sin(5*ve),.212-ve*.011,.008,.008,.007,0,6);E.includes("ageLines")&&(J(U,[[oe*.165,.005,.205],[oe*.195,-.008,.184]],.003,4),J(U,[[oe*.115,-.088,.22],[oe*.145,-.125,.198],[oe*.132,-.165,.196]],.004,4))}if(T){const ve=le?-.016:.018,Me=I?En:W?1972254:le?7227180:$n;W?($(Me,oe*.105,ve+.054,.285,.178,.018,.018),$(Me,oe*.105,ve-.05,.285,.178,.014,.016),$(Me,oe*.02,ve+.002,.285,.016,.118,.016),$(Me,oe*.19,ve+.002,.285,.016,.118,.016)):le?(J(Me,[[oe*.024,ve+.014,.286],[oe*.105,ve+.018,.292],[oe*.186,ve+.012,.282]],.008,4),J(Me,[[oe*.024,ve+.014,.286],[oe*.068,ve-.045,.287],[oe*.145,ve-.045,.284],[oe*.186,ve+.012,.282]],.007,4)):te(Me,oe*.106,ve,.286,I?.094:.09,I?.078:.072,I?.007:.009),(Ce||I)&&(P(I?1716283:1451061,oe*.106,ve,.284,I?.184:.178,I?.152:.14,.028),J(qh,[[oe*.06,ve+.042,.3],[oe*.104,ve+.056,.297],[oe*.136,ve+.044,.299]],.005,4)),J(Me,[[oe*.194,ve+.015,.284],[oe*.246*B,ve+.012,.15],[oe*.262*B,ve+.01,-.05]],.007,4)}}if(T){const oe=I?En:le?7227180:$n,he=le?-.016:.018;J(oe,[[-.022,he+.018,.286],[0,he+.026,.29],[.022,he+.018,.286]],.007,4),I&&J(oe,[[-.026,he+.052,.286],[0,he+.058,.288],[.026,he+.052,.286]],.006,4)}y&&E.includes("ageLines")&&J(U,[[-.088,.195,.214],[0,.204,.222],[.088,.195,.214]],.003,4);const se=i?["straight","roman","wide","button"][s%4]:o.nose;if(se==="roman"?(P(a,0,-.016,.246,.068,.172,.106,0,A,.22),P(F,0,-.078,.278,.095,.074,.095)):se==="wide"?(P(a,0,-.028,.236,.088,.142,.088),P(F,0,-.066,.264,.142,.086,.094)):se==="button"?(P(a,0,-.026,.228,.064,.118,.072),P(F,0,-.058,.258,.098,.078,.082)):(P(a,0,-.024,.234,.074,.154,.088),P(F,0,-.066,.266,.108,.084,.092)),y)for(const oe of[-1,1])P(G,oe*.028,-.092,.274,.022,.011,.015,0,6);D=!0;const ee=g==="smile"?.026:g==="grin"?.058:g==="laugh"?.092:g==="smirk"?.018:.012,Le=g==="smirk"?.024:.008,pe=g==="serious"?-.01:.032,Re=[];for(let oe=0;oe<=14;oe++){const he=oe/7-1;Re.push([he*.118,-.148+pe*he*he+Le*he,.22-.042*he*he])}if(g==="serious"||g==="smirk")J(O,[Re[0],Re[7],Re[14]],.007,4);else{for(const[oe,he,Te]of[[5382186,1,0],[Vt,.44,.003]]){const Be=[],ve=[];Re.forEach(([We,z,me],ye)=>{const Ne=ee*(1-((ye-7)/7)**2)*he;Be.push(We,z,me+Te,We,z-Ne,me+Te-.022*Ne/ee),ye&&ve.push(2*ye-2,2*ye-1,2*ye,2*ye,2*ye-1,2*ye+1)});const Me=new St;Me.setAttribute("position",new $e(Be,3)),Me.setIndex(ve),Me.computeVertexNormals(),Y(Me,oe)}J(O,[Re[0],Re[7],Re[14]],.005,4)}if(D=!1,E.includes("moustache")||E.includes("beard")||E.includes("handlebar")){for(const oe of[-1,1])P(c,.052*oe,-.12,.226,.124,.042,.038,.12*oe),E.includes("handlebar")&&J(c,[[oe*.085,-.124,.222],[oe*.132,-.118,.206],[oe*.158,-.092,.188]],.015,5);E.includes("beard")&&ae(c,[[-.32,.001],[-.308,.095],[-.274,K*.87],[-.214,K+.01],[-.194,K+.012]],.96,y?20:12,B)}if(E.includes("goatee")&&!E.includes("beard")&&P(c,0,-.232,.202,.105,.126,.068,0,y?10:6),y&&E.includes("stubble")&&!E.includes("beard")){const oe=mn(c,.78);for(let he=0;he<14;he++){const Te=(he/13-.5)*1.9,Be=-.188-he*7%4*.028,ve=K*.92+(Be+.21)*.42;P(oe,Math.sin(Te)*ve*B,Be,Math.cos(Te)*ve*.95,.011,.013,.008,0,5)}}}if(p==="receding"){P(c,0,.035,-.145,.545*B,.34,.355);for(const Z of[-1,1])P(c,Z*.225*B,.05,-.025,.105,.195,.28)}else P(c,0,.104,-.084,.558*B,.502,.457),P(c,0,.234,.004,.535*B,.248,.501);if(p==="swept"||p==="waves"){const Z=s%2?-1:1,W=p==="waves";for(let le=0;le<(w?3:6);le++){const Ce=le/(w?2:5),I=Math.sin(Math.PI*Ce),T=mn(c,1+.18*I);P(T,Z*(Ce-.5)*.39*B,.21+.085*I,.136-.064*Math.abs(2*Ce-1),W?.155:.185,.163+(W?.03*Math.cos(le*3):0),.184,Z*(W?.42:-.58),w?5:9)}for(const le of[-1,1])P(c,le*.231*B,.103,-.024,.091,.212,.254,le*.12)}else if(p==="bob"){P(c,0,-.082,-.172,.568*B,.585,.292);for(const Z of[-1,1])P(c,Z*.236*B,.018,.052,.102,.39,.165,Z*.095)}else if(p==="bun")P(c,0,-.045,-.165,.54*B,.48,.28),P(c,.012,.345,-.145,.29,.28,.29);else if(p==="ponytail")P(c,0,-.02,-.255,.22,.38,.21,0,A,.32),P(h,0,.135,-.228,.138,.052,.12,0,8);else if(p==="braids")for(const Z of[-1,1])J(c,[[Z*.21*B,.06,-.04],[Z*.245*B,-.12,-.02],[Z*.235*B,-.29,.03]],.048,y?6:4),P(h,Z*.235*B,-.26,.025,.068,.038,.068,0,6);else if(p==="coils"){const Z=y?11:w?5:7;for(let W=0;W<Z;W++){const le=2*Math.PI*W/Z;P(c,.228*B*Math.sin(le),.218+.038*Math.cos(3*le),.206*Math.cos(le),.184,.194,.186,0,y?10:5)}P(c,0,.304,0,.44*B,.26,.42)}else if(p==="curly"){const Z=w?3:7;for(let W=0;W<Z;W++){const le=W/Math.max(1,Z-1)-.5;P(W%2?c:mn(c,1.15),le*.4*B,.24+.03*Math.cos(W*2),.145-.05*Math.abs(le),.15,.14,.14,le*.3,y?8:5)}}else if((p==="quiff"||p==="part")&&_==="none"){const Z=w?2:5;for(let W=0;W<Z;W++){const le=W/Z;P(W%2?c:mn(c,1.16),(-.19+.38*le)*B,.21+(p==="quiff"?.075:.045)*Math.sin(le*3),.148-.04*Math.abs(.5-le),.158,.208,.136,-.72+.28*le)}}if(i){if(i.hat==="umpire")P(Vt,0,.283,0,.619,.354,.571),P($n,0,.233,0,.634,.128,.598),P(Vt,0,.192,0,.948,.061,.92);else if(P(l,0,.231,0,.617,.369,.588),P(l,0,.171,.241,.524,.046,.381),P(En,0,.267,.292,.083,.096,.022),i.hat==="helmet"){for(const Z of[-1,1])P(l,Z*.272,.025,-.012,.152,.442,.339),P($n,Z*.345,.011,.005,.013,.075,.082),J(3424596,[[Z*.31,-.022,.082],[Z*.263,-.164,.231],[Z*.144,-.248,.291]],.013);for(let Z=0;Z<3;Z++){const W=-.044-Z*.082;J(3753556,[[-.307,W,.055],[-.234,W-.026,.249],[0,W-.047,.356],[.234,W-.026,.249],[.307,W,.055]],.011)}}return Nt(M.head)}const re=y?(Z,W,le)=>W<0?.86:1.03:null;if(_==="cricketcap")P(n?1201220:l,0,.235,0,.595*B,.332,.556),P(u,0,.18,.232,.515*B,.044,.435),w||(P(En,0,.285,.268,.076,.076,.022,0,7),P(u,0,.402,0,.062,.036,.062,0,6));else if(_==="visor")P(l,0,.205,0,.588*B,.115,.552),P(u,0,.175,.234,.518*B,.044,.425);else if(_==="bucket")H(l,.24*B,.29*B,.18,0,.285,0,y?16:9),H(u,.286*B,.296*B,.048,0,.225,0,y?16:9),H(l,.3*B,.36*B,.075,0,.172,0,y?18:10,0,0,0,re);else if(_==="flatcap"){const Z=mn(l,.78).lerp(new Ie(7233609),.55);P(Z,0,.262,-.028,.61*B,.215,.635,0,A,.09),P(Z,0,.185,.242,.485*B,.05,.365,0,A,.14),w||P(mn(Z,.75),0,.355,.06,.055,.025,.055,0,6)}else _==="headband"&&te(u,0,.185,0,.28*B,.262,.028,Math.PI/2,0,y?18:10);S=M.body;const q=x.torsoX,ce=x.torsoZ*.75,we=x.belly,N=x.shoulderX,xe=y?(Z,W,le)=>.9+.14*ze.smoothstep(W,.02,.56):null;if(P(a,0,.622,0,x.neck,.222,x.neck*.95),ae(l,[[-.054,.184],[.028,.244+we*.7],[.22,.246+we],[.42,.258+we*.2],[.515,.239],[.566,.16],[.592,.098]],ce,y?22:w?8:12,q,xe),w)if(t)for(const Z of[-1,1])k(f,[Z*.109*q,0,0],[Z*.14*q,-.94,0],x.leg),P(d,Z*.14*q,-.94,.054,.196,.156,.336);else for(const Z of[-1,1])k(f,[Z*.108*q,0,.012],[Z*.124*q,-.019,.422],x.leg),k(f,[Z*.124*q,-.019,.422],[Z*.14*q,-.435,.465],x.leg*.77),P(d,Z*.14*q,-.425,.506,.184,.144,.316);else{if(m==="blazer"){const W=ce/.75;H(Vt,.106*q,.118*q,.044,0,.556,0,y?12:8),H(Vt,.072*q,.024*q,.25,0,.425,.158*W+we*.48,4,0,Math.PI/4,0),P(h,0,.512,.194*W+we*.48,.044,.04,.026,0,6),$(h,0,.395,.196*W+we*.5,.04,.21,.014),y&&$(En,0,.402,.205*W+we*.5,.044,.012,.006,0,0,0);for(const le of[-1,1])$(mn(l,.86),le*.078*q,.448,.184*W+we*.48,.068,.255,.032,-.06,le*.24,-le*.28);for(let le=0;le<2;le++)P(En,.046,.245-le*.072,.222*W+we*.9,.024,.024,.014,0,6);$(mn(l,.78),-.135*q,.415,.178*W,.074,.016,.018),$(Vt,-.135*q,.434,.178*W,.048,.032,.012,0,0,.18)}else if(m==="sweater"){H(Vt,.105*q,.118*q,.052,0,.562,0,y?14:8);for(const W of[-1,1])J(u,[[W*.098*q,.558,.08],[W*.066*q,.495,.168*ce/.75],[0,.415,.194*ce/.75+we*.3]],.02,4),J(h,[[W*.078*q,.556,.086],[W*.048*q,.502,.172*ce/.75],[0,.435,.198*ce/.75+we*.3]],.01,4);ae(u,[[.032,.246+we*.7],[.062,.252+we*.75]],ce*1.01,y?18:10,q),ae(h,[[.068,.253+we*.75],[.086,.254+we*.75]],ce*1.01,y?18:10,q)}else if(m==="supporter")H(u,.108*q,.118*q,.04,0,.562,0,y?14:8),ae(u,[[.255,.252+we*.9],[.335,.258+we*.6]],ce*1.01,y?18:10,q),ae(h,[[.338,.258+we*.6],[.368,.26+we*.5]],ce*1.01,y?18:10,q),P(h,-.122*q,.425,.186*ce/.75+we*.3,.066,.078,.022,0,7),P(Vt,-.122*q,.425,.196*ce/.75+we*.3,.034,.04,.012,0,6);else if(m==="linen"){for(const W of[-1,1])$(u,W*.082*q,.545,.118*ce/.75,.095,.036,.095,.35,W*.32,-W*.25);$(mn(l,.88),0,.3,.192*ce/.75+we*.85,.038,.42,.018);for(let W=0;W<4;W++)P(9333578,0,.455-W*.095,.203*ce/.75+we*(.4+W*.15),.016,.016,.01,0,6);$(mn(l,.9),-.13*q,.395,.182*ce/.75+we*.4,.088,.098,.018)}else if(m==="floral"){H(u,.11*q,.12*q,.036,0,.558,0,y?14:8);const W=y?10:7;for(let le=0;le<W;le++){const Ce=le*2.39996%(Math.PI*2),I=.09+le*.087%.4,T=Math.sin(Ce)*.245*q,V=Math.cos(Ce)*.245*ce;P(le%2?u:h,T,I,V+we*.35,.062,.062,.028,0,6,0,Ce)}}else if(m==="fancy"){for(const W of[-.14,-.07,.07,.14])$(W>0?h:u,W*q,.29,.185*ce/.75+we*.65,.036,.44,.038);H(Vt,.108*q,.118*q,.044,0,.562,0,y?14:8),P(h,0,.515,.188*ce/.75,.038,.036,.026,0,6);for(const W of[-1,1])P(h,W*.048,.515,.186*ce/.75,.064,.048,.022,W*.2,6)}else if(m==="staff"){H(u,.108*q,.118*q,.04,0,.56,0,y?14:8),$(u,0,.195,.184,.375,.425,.046),$(En,-.11,.345,.212,.088,.032,.012);for(const W of[-1,1])J(u,[[W*.14,.39,.18],[W*.1,.55,.08]],.016,4)}else{H(u,.112*q,.125*q,.048,0,.562,0,y?14:8);for(const W of[-1,1])$(u,W*.082*q,.538,.116*ce/.75,.088,.034,.072,.38,W*.35,-W*.32);$(u,0,.44,.188*ce/.75+we*.3,.04,.17,.018);for(let W=0;W<3;W++)P(Vt,0,.492-W*.046,.198*ce/.75+we*.3,.018,.018,.01,0,6);P(h,-.125*q,.418,.18*ce/.75+we*.3,.056,.068,.018,0,7)}if(!n&&b==="binoculars"){J(2629924,[[-.095*q,.545,.05],[-.115*q,.415,.195*ce/.75],[-.05,.315,.228*ce/.75+we*.8]],.008,4),J(2629924,[[.095*q,.545,.05],[.115*q,.415,.195*ce/.75],[.05,.315,.228*ce/.75+we*.8]],.008,4);for(const W of[-1,1])H(2303274,.036,.044,.135,W*.044,.285,.232*ce/.75+we*.85,8,Math.PI/2-.18),H(En,.046,.046,.016,W*.044,.274,.292*ce/.75+we*.85,8,Math.PI/2-.18),P(qh,W*.044,.272,.3*ce/.75+we*.85,.068,.068,.014,0,7);$(2303274,0,.285,.236*ce/.75+we*.85,.045,.028,.055)}else if(!n&&m==="supporter"&&s%3===0){te(h,0,.545,.01,.148*q,.148*ce/.75,.038,Math.PI/2,0,y?14:9),$(h,.088*q,.375,.194*ce/.75+we*.6,.072,.29,.026,-.06,0,.06);for(let W=0;W<2;W++)$(u,.088*q,.31+W*.095,.205*ce/.75+we*.6,.074,.028,.012,-.06,0,.06)}const Z=2827818;for(const W of[-1,1])if(t)k(f,[W*.109*q,.024,0],[W*.129*q,-.48,.022],x.leg),k(f,[W*.129*q,-.46,.022],[W*.14*q,-.941,0],x.leg*.82),P(d,W*.14*q,-.94,.054,.196,.156,.336),P(Z,W*.14*q,-1.004,.058,.194,.044,.326);else if(S=M.thighs??(M.thighs=[]),k(f,[W*.108*q,0,.012],[W*.124*q,-.019,.422],x.leg),S=M.feet??(M.feet=[]),k(f,[W*.124*q,-.019,.422],[W*.14*q,-.435,.465],x.leg*.77),P(d,W*.14*q,-.425,.506,.184,.144,.316),P(Z,W*.14*q,-.482,.51,.176,.038,.3),y&&d>10526880)for(let le=0;le<3;le++)P(h,W*.14*q,-.365-le*.008,.52+le*.028,.088,.014,.018,0,6)}const Ee=m==="blazer"||m==="sweater",Se=!t&&!w;Se&&(S=M.upper=[],P(l,0,0,0,x.arm,1.24,x.arm,0,9),H(Ee?u:l,x.arm*.46,x.arm*.45,.14,0,.33,0,8),S=M.lower=[],P(Ee?l:a,0,0,0,x.arm*.72,1.19,x.arm*.72,0,9),P(Ee?l:a,0,-.49,0,.13,.42,.13,0,8),Ee&&H(u,.064,.066,.105,0,.36,0,8));for(const Z of[-1,1])if(S=Z<0?M.left:M.right,Se||k(l,[0,0,0],[Z*.032,-.229,.065],x.arm),w)k(Ee?l:a,[Z*.034,-.22,.06],[-Z*.056,-.352,.31],x.arm*.74);else{if(Se||(P(Ee?l:a,Z*.03,-.229,.065,.138,.142,.142),P(Ee?m==="sweater"?u:mn(l,.85):u,Z*.03,-.21,.057,x.arm*.94,.048,x.arm*.9),k(Ee?l:a,[Z*.034,-.227,.071],[-Z*.056,-.352,.293],x.arm*.68)),P(a,-Z*.064,-.35,.316,.136,.12,.14),y){P(a,-Z*.122,-.342,.335,.044,.078,.048,-Z*.42,7);for(let W=0;W<4;W++)P(a,-Z*(.032+W*.021),-.358,.362,.03,.082,.044,.15*Z,6)}if(!t&&!n&&Z===v){const W=-Z*.105,le=-.32,Ce=.348;if(b==="pint")H(15374882,.075,.054,.224,W,le+.015,Ce,y?12:8),H(Vt,.079,.075,.048,W,le+.138,Ce,y?12:8),y&&(P(16776693,W,le+.162,Ce,.152,.026,.152,0,8),H(16774877,.068,.062,.028,W,le+.098,Ce,10));else if(b==="paper")for(const I of[-1,1]){const T=-Z*.256+I*.108,V=I*.26;if($(13880507,T,le,Ce,.222,.255,.012,0,V),y)for(let Q=0;Q<7;Q++)for(const se of[-1,1]){const ee=se*.048;$(Q===0?3683374:9670276,T+ee,le+.095-Q*.031,Ce+.008-Math.sin(V)*ee,.082,Q===0?.022:.009,.004,0,V)}}else b==="phone"?($(2171947,W,le+.05,Ce+.02,.095,.165,.018,-.52,Z*.22),$(10935295,W,le+.043,Ce+.006,.08,.135,.008,-.52,Z*.22)):b==="pie"&&(H(13140540,.082,.068,.085,W,le+.025,Ce,y?10:7),H(Vt,.072,.06,.06,W,le-.002,Ce,y?10:7))}}const Ae=Nt(M.left),rt=Nt(M.right);return Se&&(Ae.translate(-.064,.35,-.316),rt.translate(.064,.35,-.316)),{head:Nt(M.head),body:Nt(M.body),left:Ae,right:rt,thighs:Se?Nt(M.thighs).translate(0,.019,-.422):null,feet:Se?Nt(M.feet):null,upper:Se?Nt(M.upper):null,lower:Se?Nt(M.lower):null,shoulderX:N,prop:b,hat:_}}const{smoothstep:Dc,lerp:so}=ze;function Nn(s,e,t,n,i){return Dc(s,e,t)*(1-Dc(s,n,i))}function Bx(s){const e=s.filter(p=>p.angle===0).sort((p,_)=>Math.abs(p.x)-Math.abs(_.x)),t=e.filter(p=>p.prop==="paper"&&p.personality!=="sleepy"),n=e.filter(p=>p.personality==="sleepy"),i=e.filter(p=>p.personality==="keen"&&p.prop==="none"),r=e.filter(p=>p.partner&&p.talkDir===1&&p.prop==="none"&&p.partner.prop!=="paper"),o=s.filter(p=>p.prop==="pint");let a=0,c=null,l=null,u=null,h=null;function f(p,_){const g=Math.floor(_/16),m=t[g%t.length],x=n[Math.floor(_/23)%n.length];if(a!==p.serial){if(a=p.serial,l=null,c=null,u=null,h=null,p.kind==="six"){l=x;let b=1/0;for(const v of o){const E=(v.x-p.ballX)**2+(v.z-p.ballZ)**2;E<b&&(b=E,c=v)}}p.kind==="run"&&a%3!==0&&p.runs===1&&(u=i[a%i.length]),p.kind==="dot"&&a%2===0&&(h=r[a%r.length])}p.reader=m,p.snoozer=x}function d(p,_,g,m){if(p.gag="",p.amount=0,p.closed=p.activity==="sleep"?p.env:0,g.rain)return;const x=g.age;if(_===l&&x<3.2){const b=1-Dc(x,1.48,1.68),v=Nn(x,1.48,1.71,1.89,2.25);p.gag="late",p.amount=Nn(x,1.48,1.7,2.6,3.2),p.stand=p.cheer=p.clap=p.dismay=0,p.headRx=.48*b-.32*v,p.headRz=.25*b,p.headRy=.65*Math.sin((x-1.65)*6)*p.amount,p.bodyRx=.15*b-.18*v,p.closed=b}else if(_===c&&x<2.15)p.gag="save",p.amount=Nn(x,0,.23,1.24,2.15),p.stand=p.cheer=p.dismay=0,p.bodyRx+=.28*p.amount,p.bodyRz+=.16*p.amount,p.headRx=so(p.headRx,x<.88?-.27:.53,p.amount);else if(_===u&&x<2.62)p.gag="encore",p.amount=Nn(x,.12,.46,1.31,1.7),p.cheer=p.stand=p.amount,p.headRy+=.84*Math.sin((x-1.25)*5)*Nn(x,1.15,1.44,2.25,2.62);else if(h&&(_===h||_===h.partner)&&x<3.1){p.gag="appeal";const b=_===h;p.amount=b?Nn(x,.1,.39,1.21,1.62):Nn(x,1.14,1.5,2.55,3);const v=Nn(x,.36,.87,2.4,3.1);p.headRy=so(p.headRy,_.talkDir*.69,v)+(b?0:.34*Math.sin(12*x)*p.amount),p.bodyRy+=_.talkDir*.31*v,p.headRx+=(b?-.16:.11)*p.amount}else if(_===g.snoozer&&_!==l){const b=Nn(m%23,0,1.3,20,23);p.closed=b,p.headRx=so(p.headRx,.47+.04*Math.sin(m*3),b),p.headRz=.25*b,p.bodyRx=so(p.bodyRx,.15,b)}else _===g.reader&&x>1.85&&(p.gag="gust",p.amount=Nn(m%16,1.2,1.66,3.02,3.84),p.headRx+=.22*p.amount,p.headRz+=.16*Math.sin(m*11)*p.amount,p.bodyRx-=.17*p.amount)}return{prepare:f,perform:d}}const{smoothstep:Di,lerp:kx}=ze;function zx(s,e,t){const n=new L,i=new L,r=new L,o=new L(0,1,0),a=new L,c=new L,l=new L,u=new L,h=new L;function f(_){s.updateMatrix(),_.setMatrixAt(_.count++,t.multiplyMatrices(e.matrix,s.matrix))}function d(_,g,m){s.position.lerpVectors(g,m,.5),h.subVectors(m,g),s.scale.set(1,h.length(),1),s.quaternion.setFromUnitVectors(o,h.normalize()),f(_)}function p(_,g,m,x){r.lerp(l.set(_,g,m),x)}return function(g,m,x,b,v,E){const y=m.prop==="none"||m.prop==="binoculars",w=v===g._handed&&!y,A=w&&m.prop==="pint",M=x.env*x.blend,S=x.u*m.cycleLen,R=x.cheer,D=m.phase;n.set(v*g._shoulderX,.483,0),r.set(v*.204,w?.229:.16,.324);let F=0;switch(x.activity){case"talk":w||p(v*.21,.36+.062*Math.sin(b*5+D),.42,M*x.speaking);break;case"eat":case"sip":if(w){const P=Di(S,.6,1.45)*(1-Di(S,2.35,3.24))*x.blend;F=(A?-.76:-.28)*P,u.set(.016*v,-.164,.239).applyQuaternion(E),u.y+=.866,h.set(-.041*v,A?.192:.093,A?-.039:-.036),h.applyAxisAngle(a.set(1,0,0),F),r.lerp(u.sub(h),P)}break;case"phone":w&&p(v*.11,.48+.012*Math.sin(b*4+D),.416,M);break;case"applaud":{const P=Math.abs(Math.sin((S-.75)*(7.8+.6*Math.sin(D)))),$=Di(S,.18,.69)*(1-Di(S,2.28,2.86))*x.blend;p(v*(.061+.148*P),.414+.017*P,.36,$);break}case"adjustHat":case"adjustShades":if(v===-g._handed){const P=Di(S,.35,1.12)*(1-Di(S,1.52,2.15))*x.blend;p(.246*v,x.activity==="adjustHat"?1.008:.884,.194,P)}break;case"stretch":w||p(.406*v,.963,.122,M);break;case"leanForward":w||p(.153*v,.173,.433,M);break}const G=!w&&(v===1||m.energy>.72),O=.036*Math.sin(b*9+D);if(y&&m.energy<.85){const P=Math.abs(Math.sin(b*8.6+D));p(v*(.061+.14*P),.42+.023*P,.36,Di(R,0,.29))}else p(v*(G?.403:.236),(G?.972:A?.573:.409)+O,G?.114:.369,R);if(x.clap){const P=Math.abs(Math.sin(b*9+D));y?p(v*(.061+.14*P),.43,.36,x.clap):w||p(-v*.048,.33+.075*P,.35,x.clap)}if(w||(p(v*.225,.96,.235,x.dismay),!m.open&&v===-g._handed&&p(v*.19,1.018,.272,x.shield),m.shelter===v&&p(v*.332,.553,.16,m.open)),F*=1-Math.max(R,x.clap,x.dismay,x.shield),m.prop==="paper"){const P=x.activity==="read"?M*(1-Math.max(R,x.dismay,x.shield)):0;p(v*.194,.142+.26*P,.365+.044*P,1),w&&(F=-1.45+.92*P)}let U=0;if(x.gag==="gust"){const P=x.amount,$=Math.sin(b*17)*.08;p(v*.194,.755+$+v*.064*Math.sin(b*11),.355,P),w&&(F=kx(F,-.13+$*3,P),U=.33*Math.sin(b*11)*P)}else x.gag==="save"?w?(p(v*.132,.307,.34,x.amount),F*=1-x.amount):p(-v*.065,.545,.339,x.amount):x.gag==="appeal"&&!w?m.talkDir===1?p(v*.39,.94,.14,x.amount):p(v*.29+.095*Math.sin(b*16),.63,.386,x.amount):x.gag==="late"&&!w&&m.prop!=="paper"&&p(v*.28,.88,.22,x.amount);a.subVectors(r,n);const Y=Math.min(.617,a.length());a.normalize(),r.copy(n).addScaledVector(a,Y),c.set(v*.55,-1,-.34),c.addScaledVector(a,-a.dot(c)).normalize(),i.lerpVectors(n,r,.5).addScaledVector(c,Math.sqrt(.31**2-Y**2/4)),d(g.upper,n,i),d(g.lower,i,r),s.position.copy(r),s.scale.setScalar(1),s.rotation.set(F,0,U),f(v<0?g.left:g.right)}}const Hx=s=>s<0?0:s>1?1:s,an=(s,e,t)=>{const n=Hx((t-s)/(e-s));return n*n*(3-2*n)};function Yh(s,e=.22,t=.76){return an(0,e,s)*(1-an(t,1,s))}function Qn(s,e){let t=Math.imul(s|0,668265261)^Math.imul(e|0,374761393);return t=Math.imul(t^t>>>15,2246822507),t=(t^t>>>13)>>>0,(t&1048575)/1048576}function Vx(s){for(let e=0;e<s.length;e++){const t=s[e];t.talkDir=0,t.cos=Math.cos(t.angle),t.sin=Math.sin(t.angle),t.home=Qn(e,91)<.64,t.shelter=Qn(e,7)<.24&&(t.angle!==0||Math.abs(t.x)>2.8)?t.id%7===3?1:-1:0,t.open=0,t.cycleLen=6.8+Qn(e+11,7)*5.8,t.timeOffset=Qn(e+29,13)*19.3,t.delay=.045+.42*Qn(e,53),t.energy=(t.personality==="keen"?1:t.personality==="stoic"?.48:.79)*(.54+.58*Qn(e,31))}for(let e=0;e<s.length;e++){const t=s[e];if(t.talkDir)continue;const n=Math.cos(t.angle),i=Math.sin(t.angle);let r=1.45,o=null,a=0;for(let l=e+1;l<s.length;l++){const u=s[l];if(u.talkDir||Math.abs(u.y-t.y)>.13)continue;const h=u.x-t.x,f=u.z-t.z,d=h*n-f*i;Math.abs(h*i+f*n)>.26||Math.abs(d)<.45||Math.abs(d)>=r||(r=Math.abs(d),o=u,a=Math.sign(d))}if(!o)continue;t.talkDir=a,o.talkDir=-a,a===1?t.partner=o:o.partner=t;const c=[t,o].some(l=>l.personality==="chatter");t.period=o.period=(c?18:32)+Qn(e,47)*13,t.offset=o.offset=Qn(e,18)*t.period}}function Gx(s,e){const t=e-s.delay;return t<0||t>2.4?0:Math.min(1,s.energy)*an(0,.27,t)*(1-an(.51+s.energy*.56,1.85,t))}const Kh=["watch","leanForward","distracted","stretch","watch","watch"];function Wx(s,e,t){const n=Qn(s.id*37+Math.round(s.x*13),t),i=s.prop,r=e.hat!=="none",o=e.acc.some(c=>c==="specs"||c==="squareSpecs"||c==="halfMoon"||c==="shades"||c==="aviators"),a=s.personality;if(n<.24)return"watch";if(n<.49){if(i==="pint")return"sip";if(i==="pie")return"eat";if(i==="phone")return"phone";if(i==="paper")return"read"}if(n<.59){if(a==="sleepy")return"sleep";if(a==="keen")return"leanForward";if(a==="gourmand"&&i==="pint")return"sip";if(a==="gourmand"&&i==="pie")return"eat";if(a==="stoic"&&i==="paper")return"read";if(a==="relaxed")return"stretch"}return n<.67&&r?"adjustHat":n<.74&&o?"adjustShades":n<.81&&(e.age==="senior"||a==="relaxed")?"sleep":n<.83&&i==="none"?"applaud":n<.94?"leanForward":Kh[t%Kh.length]}function Xx(){return{bodyY:0,bodyRx:0,bodyRy:0,bodyRz:0,headRx:0,headRy:0,headRz:0,activity:"watch",env:0}}function qx(s,e,t,n,i,r=1,o=!0){const a=e.phase,c=n+e.timeOffset,l=Math.floor(c/e.cycleLen),u=c%e.cycleLen/e.cycleLen,h=e.talkDir?(n+e.offset)%e.period:1/0,f=Wx(e,t,l),d=h<4.8?"talk":f,p=d==="talk"?Yh(h/4.8,.14,.84):Yh(u,.2,.78),_=d==="talk"?an(1.8,2.55,h):0,g=e.talkDir===1?1-_:_;s.speaking=g,s.u=u,s.blend=d==="talk"?1:e.talkDir?an(4.8,5.3,h)*an(0,.5,e.period-h):1;const m=Math.sin(n*1.45+a),x=.028*Math.sin(n*1.15+a),b=.16*Math.sin(n*.58+a*.7);s.activity=d,s.env=p,s.bodyY=.008*m,s.bodyRx=.022*m,s.bodyRy=x*.8,s.bodyRz=x;const v=d==="sleep"?1-.85*p*s.blend:1,E=i*v;if(s.cheer=E,s.bodyY+=.045*E,s.bodyRx+=.04*E,!o)return d==="leanForward"?s.bodyRx+=.11*p*(1-E):d==="talk"?s.bodyRy+=.14*e.talkDir*p*(1-E):d==="sleep"?s.bodyRx+=.08*p*(1-E):d==="stretch"&&(s.bodyRx-=.06*p*(1-E)),s;let y=.032*Math.sin(n*1.9+a),w=b,A=x*1.3;const M=p*(1-E)*s.blend;switch(d){case"talk":{const S=e.talkDir||1,R=Math.sin(h*5.1+a)*(.098-.07*g);s.bodyRy+=.15*S*M,s.bodyRz-=.05*S*M,w=.52*S*M+b*(1-M),y+=R*M;break}case"sip":case"eat":{const S=d==="sip",R=u*e.cycleLen,D=an(.6,1.45,R)*(1-an(2.35,3.24,R));y+=(S?-.13:.07)*D*s.blend*(1-E),S||(y+=.036*Math.sin(10*R)*M);break}case"phone":case"read":y+=.32*M,w=.1*Math.sin(n*1.9)*M;break;case"adjustHat":case"adjustShades":y+=.06*M;break;case"sleep":{const S=an(.08,.45,u)*(1-an(.79,.85,u))*(1-E)*s.blend,R=an(.79,.84,u)*(1-an(.88,.98,u))*(1-E)*s.blend,D=Math.sin(n*.9+a)*.04*S;s.bodyRx+=.09*S,y+=.36*S+D-.16*R,A+=.24*Math.sign(Math.cos(a))*S,w=R*Math.sin(n*9+a)*.22+b*(1-S-R);break}case"applaud":s.bodyRx+=.055*M;break;case"stretch":s.bodyRx-=.09*M,y-=.12*M;break;case"leanForward":s.bodyRx+=.14*M,y-=.1*M;break;case"distracted":w=Math.sign(Math.sin(a*1.7))*.62*M+b*(1-M);break}return s.headRx=y*(1-E)-.12*E,s.headRy=w*(1-E),s.headRz=A,s}const{smoothstep:rr,clamp:Zh,lerp:$h}=ze;function jx(){let s,e,t=0;const n={kind:"waiting",serial:0,quiet:0,onset:-1/0,rain:!1,weatherAt:-1/0};return(i,r,o)=>{var h;const a=!!(o!=null&&o.rain);a!==n.rain&&(n.rain=a,n.weatherAt=i,a&&(n.onset=-1/0));const c=o==null?void 0:o.result,l=(c==null?void 0:c.deliveryId)??(c==null?void 0:c.id),u=!o&&r>0&&!t;return t=r,!a&&(u||l!=null&&l!==s)&&(s=l,e!==(c==null?void 0:c.innings)&&(n.quiet=0),e=c==null?void 0:c.innings,n.kind=(c==null?void 0:c.kind)??"four",n.runs=(c==null?void 0:c.runs)??(n.kind==="run"?1:0),n.dismissal=c==null?void 0:c.dismissal,n.home=(((h=c==null?void 0:c.before)==null?void 0:h.team)??"England")==="England",n.serial++,n.onset=i,n.quiet=n.kind==="dot"?n.quiet+1:0),n.age=i-n.onset,n.track=o!=null&&o.visible&&!a?rr(o.u,1.9,2.6)*(1-rr(o.u,5.85,6.5)):0,n.ballX=(o==null?void 0:o.ballX)??0,n.ballZ=(o==null?void 0:o.ballZ)??32,n.ballY=(o==null?void 0:o.ballY)??0,n}}function Yx(s,e,t,n,i){const{kind:r,age:o,quiet:a,rain:c}=t,l=Gx(e,o),u=e.home===t.home,h=r==="wicket",f=r==="four"||r==="six",d=h?!u:u;if(s.stand=0,s.cheer=0,s.clap=0,s.dismay=0,s.shield=0,s.brolly=0,c){const p=rr(n-t.weatherAt-e.delay*2,0,.72),_=.5+.5*Math.sin(n*1.6+e.phase);s.bodyRx+=p*(.06+.13*_),i&&(s.headRx+=p*(.38*_-.2)),s.shield=p*(e.open?.2:.45+.5*_);return}if(t.track&&i&&s.activity!=="sleep"){const p=t.ballX-e.x,_=t.ballZ-e.z,g=Math.atan2(p*e.cos-_*e.sin,p*e.sin+_*e.cos),m=Math.atan2(e.y+.86-t.ballY,Math.hypot(p,_)),x=t.track*(s.activity==="watch"||e.personality==="keen"?.92:.48);s.headRy=$h(s.headRy,Zh(g,-.85,.85),x),s.headRx=$h(s.headRx,Zh(m,-.58,.32),x)}if(r==="dot"&&(s.bodyRx+=.22*l,i&&(s.headRx-=.13*l),a>=3&&e.energy<.65)){const p=rr(o,.7,1.65)*Math.min(1,a/6);s.bodyRx+=p*.12,i&&(s.headRx+=p*.28,s.headRy+=p*.32*Math.sin(e.phase+n*.9))}!l||!(h||f)||(d?(r==="four"?s.cheer=.39*l:(s.cheer=Math.min(1,l*1.42),i&&e.energy>.61&&(s.stand=rr(l,.08,.56)),s.bodyRy+=.12*l*Math.sin(n*7+e.phase)),s.bodyY+=.035*l,i&&(s.headRx-=.16*l)):(s.dismay=Math.min(1,l*(h?1.65:.48)),s.bodyRx+=.19*s.dismay,i&&(s.headRx+=.32*s.dismay,s.headRy+=.28*Math.sin(10*n+e.phase)*s.dismay)))}function Kx(){const s=[],e=[],t=new Ie(16772555),n=new Ie(16777215);for(let o=0;o<10;o++){let c=function(l,u){const h=(o+l/4)*Math.PI/5,f=u/4,d=.24*(1-f*f)-.046*f*f*Math.sin(l*Math.PI/4);s.push(.53*f*Math.cos(h),d,.53*f*Math.sin(h)),e.push(a.r,a.g,a.b)};const a=o%2?t:n;for(let l=0;l<4;l++)for(let u=0;u<4;u++)c(l,u),c(l,u+1),c(l+1,u+1),c(l,u),c(l+1,u+1),c(l+1,u)}const i=new St;i.setAttribute("position",new $e(s,3)),i.setAttribute("color",new $e(e,3)),i.computeVertexNormals();const r=new Ft(.012,.012,1.25,6).translate(0,-.32,0).toNonIndexed();return r.deleteAttribute("uv"),r.setAttribute("color",new $e(new Float32Array(r.attributes.position.count*3).fill(.26),3)),Nt([i,r])}function Zx(s,e){const t=e.filter(a=>a.shelter),n=new at,i=new Ie,r=[2387059,13060931,14064434,3696033,6633827];let o;return(a,c)=>{if(!(!o&&!c.rain)){o||(o=new Is(Kx(),new xt({side:$t,vertexColors:!0}),t.length),o.frustumCulled=!1,s.add(o)),o.count=0;for(const l of t){const u=a-c.weatherAt-l.delay*3,h=ze.smoothstep(u,0,.54),f=c.rain?h:1-h;if(l.open=f,f<=0)continue;const d=l.shelter*.335*l.scale;n.position.set(l.x+l.cos*d+l.sin*.16,l.y+(1.13+.27*f)*l.scale,l.z-l.sin*d+l.cos*.16),n.rotation.set(0,l.angle,.05*Math.sin(a*2+l.phase)),n.scale.set(f*l.scale,Math.sqrt(f)*l.scale,f*l.scale),n.updateMatrix(),o.setMatrixAt(o.count,n.matrix),o.setColorAt(o.count++,i.set(r[l.id%r.length]))}o.visible=o.count>0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}}}const Xi=new xt({vertexColors:!0,roughness:.72}),lf={value:0};Xi.onBeforeCompile=s=>{s.uniforms.seconds=lf,s.vertexShader=`attribute float eyelid; uniform float seconds;
`+s.vertexShader.replace("#include <begin_vertex>",`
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
 `)};const hf={value:0};function $x(s){hf.value=Number(s)}const cl=Xi.clone();cl.customProgramCacheKey=()=>"crowdFaces";cl.onBeforeCompile=s=>{Xi.onBeforeCompile(s),s.uniforms.follow=hf,s.vertexShader=`attribute vec2 gaze; uniform float follow; attribute vec2 expression;
`+s.vertexShader.replace("#include <begin_vertex>",`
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
 `)};function Jx(s,e,t,n){return new je(Ao(s,0,!1,!1,{skin:e,cap:t,hat:n}),Xi)}function uf(s,e){const t=Nt([s.body,s.head.translate(0,.87,0),s.left.translate(-e,.483,0),s.right.translate(e,.483,0)]);for(const n of["head","body","left","right"])s[n].dispose();return t}const Pa=new Map;function Qx(s,e,t){const n=e?[6,19,12][s%3]:t??(s*11+3)%ni.length,i=e?"staff"+n:n;if(Pa.has(i))return Pa.get(i).clone();const r=new st,o=Ao(n,0,!0,e),a=o.shoulderX??.254;for(const l of["head","body","left","right"]){const u=o[l],h=new je(u,Xi);h.name=l,h.castShadow=!0,l==="head"&&(h.position.y=.866),(l==="left"||l==="right")&&(h.position.set(l==="left"?-a:a,.483,0),h.rotation.x=e?-.68:-.08),r.add(h)}const c=new st;return c.add(r,new je(uf(Ao(n,2,!0,e),a),Xi)),Pa.set(i,c),c.clone()}function ev(s,e,t){const n=new No,i=new Xe,r=new In(new L,1.56),o=new at,a=new at,c=new Xe,l=new Map,u=Fx(e);Vx(u);const h=Bx(u),f=Xx(),d=zx(a,o,c),p=new Ut,_=jx(),g=Zx(s,u);function m(v,E){const y=v%7===3?-1:1,w=Ao(v,E,!1,!1,null,{handed:y}),A=w.shoulderX??.254,M=w.prop,S={};E===2?S.body=uf(w,A):(S.feet=w.feet,S.thighs=w.thighs,S.upper=w.upper,S.lower=w.lower,S.head=w.head,S.body=w.body,S.left=w.left,S.right=w.right);const R={_shoulderX:A,_prop:M,_handed:y},D=u.filter(F=>F.id===v).length;for(const[F,G]of Object.entries(S)){F==="head"&&G.setAttribute("gaze",new _r(new Float32Array(D*2),2)),F==="head"&&G.setAttribute("expression",new _r(new Float32Array(D*2),2));const O=new Is(G,F==="head"?cl:Xi,F==="upper"||F==="lower"?2*D:D);O.instanceMatrix.setUsage(Sd),O.castShadow=E===0,O.receiveShadow=E!==2,O.frustumCulled=!1,O.count=0,s.add(O),R[F]=O}return R}function x(v,E,y,w,A,M,S,R=1){a.position.set(E,y,w),a.rotation.set(A,M,S),a.scale.set(R,R,R),a.updateMatrix(),v.setMatrixAt(v.count++,c.multiplyMatrices(o.matrix,a.matrix))}for(const v of new Set(u.map(E=>E.id)))l.set(v*3+2,m(v,2));let b=0;return(v,E,y,w=0)=>{var G;const A=Math.min(.1,Math.max(0,v-b));b=v;let M=1;const S=(G=t.view)!=null&&G.enabled?t.view.fullHeight/t.view.height:1,R=Math.min(22,[10.5,6,4][w]*S),D=Math.min(68,[29,15,10][w]*S);lf.value=v;const F=_(v,E,y);g(v,F),h.prepare(F,v),t.updateMatrixWorld(),n.setFromProjectionMatrix(i.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const O of l.values())for(const[U,Y]of Object.entries(O))U[0]!=="_"&&(Y.count=0);for(let O=0;O<u.length;O++){const U=u[O],{x:Y,y:P,z:$,angle:H,id:J,phase:k,scale:te}=U;if(r.center.set(Y,P+.46,$),!n.intersectsSphere(r))continue;const ae=t.position.distanceToSquared(r.center);let ue=ae<R*R?0:ae<D*D?1:2;const K=J*3+ue;for(!l.has(K)&&M>0&&(l.set(K,m(J,ue)),M--);!l.has(J*3+ue);)ue++;const B=l.get(J*3+ue);if(qx(f,U,ni[J],v,0,B._handed,ue<2),Yx(f,U,F,v,ue<2),ue<2&&h.perform(f,U,F,v),o.position.set(Y,P,$),o.scale.setScalar(te),o.rotation.set(0,H,0),ue<2){o.updateMatrix();const Ee=f.stand*1.32;x(B.feet,0,0,0,0,0,0),x(B.thighs,0,-.019,.422,Ee,0,0);const Se=.41*(1-Math.cos(Ee))*te;o.position.x+=U.sin*Se,o.position.z+=U.cos*Se,o.position.y+=.41*Math.sin(Ee)*te}if(o.position.y+=f.bodyY,o.rotation.set(f.bodyRx,H+f.bodyRy,f.bodyRz),o.scale.set(te,te,te),o.updateMatrix(),B.body.setMatrixAt(B.body.count++,o.matrix),ue===2)continue;const de=f.activity==="watch"||f.activity==="leanForward",re=de&&y.visible&&y.u>2,q=y.ballX-Y,ce=y.ballZ-$,we=1-Math.exp(-A*(4+J%6)),N=re?Math.atan2(q*U.cos-ce*U.sin,q*U.sin+ce*U.cos):.095*Math.tanh(3*Math.sin(v*(.32+.017*(J%7))+k)),xe=re?-Math.atan2(y.ballY-1-P,Math.hypot(q,ce)):.044*Math.sin(k+v*(1.18+.054*(J%5)));U.yaw=ze.lerp(U.yaw||0,de?ze.clamp(N,-.55,.55):0,we),U.nod=ze.lerp(U.nod||0,de?ze.clamp(xe,-.32,.2):0,we),B.head.geometry.attributes.gaze.setXY(B.head.count,U.yaw,U.nod),B.head.geometry.attributes.expression.setXY(B.head.count,f.dismay,f.closed),x(B.head,0,.866,0,f.headRx,f.headRy,f.headRz,1+.04*Math.sin(J*7)),p.copy(a.quaternion),d(B,U,f,v,-1,p),d(B,U,f,v,1,p)}for(const O of l.values())for(const[U,Y]of Object.entries(O))U[0]!=="_"&&(Y.visible=!!Y.count,Y.visible&&(Y.instanceMatrix.needsUpdate=!0),Y.visible&&U==="head"&&(Y.geometry.attributes.expression.needsUpdate=!0,Y.geometry.attributes.gaze.needsUpdate=!0))}}const po=.66,Jh=s=>ze.smootherstep(s,po,.94);function tv(s,e){const t=new Pn(.5,12,8),n=new At;function i(_,g,m,x,b,v,E,y,w=t){const A=new je(w,new xt({color:g}));return A.position.set(m,x,b),A.scale.set(v,E,y),A.castShadow=!0,_.add(A),A}const r=[],o=16772555;function a(_,g,m,x,b,v){const E=Qx(x,b,v);return s.add(E),E.position.set(_,g+1.03,m),b||(E.rotation.y=Math.PI),r.push({g:E,staff:b,head:E.getObjectByName("head"),hand:E.getObjectByName("right")}),E}const c={},l={};for(const[_,g]of["bar","food","bookies","toilet"].entries()){const m=-12+8*_;_!==3&&(l[g]=[-1,1].map((x,b)=>a(m+x,g==="bar"?2.33:2.18,-8.75,(_+b)%3,!0))),c[g]=Array.from({length:12},(x,b)=>a(m+b*.72,2.025,-6.94+b*.64,4*_+b,!1,g==="toilet"?zi[b].profile:void 0))}const u=new Map(e.map(_=>[_,Ix(_,i)])),h=new Map(e.map(_=>[_,Lx(_,i)])),f={};for(const[_,g]of Object.entries(l))for(const[m,x]of g.entries()){const b=new st;s.add(b);const v={};for(const[E,y]of Object.entries(h.get(e[0]).meals))v[E]=y.clone(),v[E].scale.setScalar(.52),v[E].position.y=.106,b.add(v[E]);for(const E of["water","beer","ticket"]){const y=v[E]=new st;b.add(y),E==="ticket"?(i(y,16773068,0,0,0,.31,.21,.02,n),i(y,12923682,0,.06,.013,.28,.035,.01,n)):(i(y,E==="water"?9293050:15306516,0,.143,0,1,1,1,new Ft(.079,.064,.286,16)),i(y,o,0,.286,0,1,1,1,new Ft(.08,.079,.028,16)),i(y,16768650,-.064,.14,.029,.009,.184,.01,n))}if(v.beer.userData.pint="counter",_==="bar")for(const E of[2,4]){const y=v["pint-"+E]=new st;b.add(y),i(y,1197369,0,-.02,0,.49,.04,E===4?.415:.25,n);for(let w=0;w<E;w++){const A=v.beer.clone();A.position.set(w%2?.114:-.114,0,E===2?0:w<2?-.093:.093),y.add(A)}}f[_+m]={server:x,item:b,options:v}}function d(_,g,m,x,b,v){const E=f[_+b];if(!E)return;const{server:y,item:w,options:A}=E,M=m==null?void 0:m.activity,S=M!=null&&M.total?ze.clamp(1-(M.left-v)/M.total,0,1):0,R=((m==null?void 0:m.id)==="mike"||(m==null?void 0:m.id)==="jb")&&(_==="bar"||_==="food"),D=(m==null?void 0:m.x)??(b?1:-1),F=Math.min(.15,Math.max(0,x-(E.last??x)));E.last=x;const G=(H,J)=>ze.damp(H,J,7,F),O=E.reach=G(E.reach??0,ze.smootherstep(S,.17,.75)),U=y.getObjectByName("head"),Y=y.getObjectByName("left");y.position.x=G(y.position.x,g+D-(R?.09:.18)),y.rotation.y=G(y.rotation.y,R?-.23:m?.12:Math.sin(x)*.22),U.rotation.x=G(U.rotation.x,m?.25*(1-O):0),U.rotation.y=G(U.rotation.y,R?-.12:m?.08:Math.sin(x)*.35);const P=y.getObjectByName("right");if(P.scale.setScalar(1),Y.scale.setScalar(1),P.rotation.set(G(P.rotation.x,R?-.38-.49*O:-.34-.83*O),0,0),Y.rotation.y=Y.rotation.z=0,Y.rotation.x=G(Y.rotation.x,-.22-.38*Math.sin(S*Math.PI)),y.position.z=E.z=G(E.z??-8.75,-8.75+(R?.56:.35)*O),w.visible=!!(M!=null&&M.total),!w.visible)return;const $=_==="bar"&&M.purchase==="jb-round"?m.order||"beer":_==="bookies"?"ticket":_==="food"?M.purchase||"burger":A[M.purchase]?M.purchase:"beer";for(const H in A)A[H].visible=H===$;if(_==="bar"||_==="food"){const H=ze.smootherstep(S,0,.22),J=ze.smootherstep(S,.22,R?po:.75),k=R?Jh(S):ze.smootherstep(S,.75,1),te=Math.sign(D),ae=R?te*.41:D,ue=R?3.43:4.19,K=R?_==="bar"?3.34:3.24:3.4,B=ze.lerp(R?3.39:3.52,ue,H);if(w.position.set(g+ze.lerp(ae,D,k),ze.lerp(B,K,k),-8.51+1.31*J),R){const de=H*(1-ze.smootherstep(S,po,.87));y.position.z+=.19*de;const re=y.worldToLocal(w.position.clone());for(const q of[-1,1]){const ce=q===1?P:Y,we=new L(-q*.064,-.35,.316),N=re.clone().sub(ce.position);N.x+=q*(_==="bar"?.17:.085),N.y-=.07,ce.scale.setScalar(ze.lerp(1,Math.min(1.36,N.length()/we.length()),de)),ce.quaternion.slerp(new Ut().setFromUnitVectors(we.normalize(),N.normalize()),de)}}}else{const H=ze.smootherstep(S,.13,.92),J=ze.smootherstep(S,.06,.38)*(1-ze.smootherstep(S,.39,.8));w.position.set(ze.lerp(y.position.x+.15,g+D,H),3.32+.07*J,-8.13+.55*H)}w.scale.setScalar(.64+.36*ze.smoothstep(S,0,.14))}function p(_,g,m,x=0,b=0){r.forEach(({g:v,staff:E,head:y,hand:w},A)=>{E||(v.rotation.y=Math.PI+Math.sin(A+g*2)*.1,y.rotation.y=Math.sin(g*1.1+A)*.3,y.rotation.x=.065*Math.cos(g*3+A),w.rotation.x=-.08)});for(const[v,E]of Object.entries(c)){const y={bar:-12,food:-4,bookies:4,toilet:12}[v],{serving:w,waiting:A}=(m==null?void 0:m[v])||Tx(_,v),M=[...w,...A].filter(R=>R.id.startsWith("fan-"));for(const R of[0,1]){const D=w.filter(F=>+(F.x>0)===R);d(v,y,D.find(F=>F.id==="mike"||F.id==="jb")||D.find(F=>F.activity.total)||D[0],g,R,x)}const S=new Set(M.map(R=>R.id));for(const R of E)S.has(R.name)||(R.visible=!1,R.name="");for(const R of M){const D=R.slot!=null?E[R.slot]:E.find(F=>F.name===R.id)||E.find(F=>!F.name);D&&(D.name=R.id,D.visible=!0,D.position.x=y+R.x,D.position.z=-6.86+(R.dz||0),R.activity&&(D.getObjectByName("right").rotation.x=-.19-.86*ze.smootherstep(1-(R.activity.left-x)/R.activity.total,.15,.9)))}}if(_)for(const[v,E]of[_.mike,_.jb].entries()){const y=E.activity,w=(E.place==="bar"||E.place==="food")&&((y==null?void 0:y.kind)==="ordering"||(y==null?void 0:y.kind)==="service");if(w){const A=y.total?ze.smootherstep(1-(y.left-x)/y.total,.48,.9):0;e[v].rig.head.rotation.set(-.14+.23*A,.31-.18*A,.012*Math.sin(g*2))}if((y==null?void 0:y.kind)==="service"&&y.facility!=="toilet"){const A=1-(y.left-x)/y.total,M=ze.smootherstep(A,.24,w?po:.78),S=w?ze.lerp(1.18,E.place==="bar"?.97:.81,Jh(A)):1.02;if(E.place==="bar"&&y.purchase!=="water"){const R=ze.smootherstep(A,.32,.68);e[v].rig.arm1.rotation.set(-S*R,0,.16),e[v].rig.fore1.rotation.set(-.23-.47*R,-.13,-.096)}e[v].rig["arm-1"].rotation.set(-S*M,0,-.16),e[v].rig["fore-1"].rotation.set(-.23-(w?.47:.6)*M,.13,.096)}u.get(e[v])(E,g,b),h.get(e[v]).eat(y,x)}}return p.detail=_=>{var x;const m=22*((x=_.view)!=null&&x.enabled?_.view.fullHeight/_.view.height:1);for(const{g:b}of r){if(!b.visible)continue;const[v,E]=b.children;v.visible=_.position.distanceToSquared(b.position)<m*m,E.visible=!v.visible}},p}const Qh={type:"change"},ll={type:"start"},ff={type:"end"},ro=new Mr,eu=new _i,nv=Math.cos(70*ze.DEG2RAD),Tt=new L,Zt=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ia=1e-6;class iv extends x0{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Ut,this._lastTargetPosition=new L,this._quat=new Ut().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hh,this._sphericalDelta=new hh,this._scale=1,this._panOffset=new L,this._rotateStart=new be,this._rotateEnd=new be,this._rotateDelta=new be,this._panStart=new be,this._panEnd=new be,this._panDelta=new be,this._dollyStart=new be,this._dollyEnd=new be,this._dollyDelta=new be,this._dollyDirection=new L,this._mouse=new be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=rv.bind(this),this._onPointerDown=sv.bind(this),this._onPointerUp=ov.bind(this),this._onContextMenu=dv.bind(this),this._onMouseWheel=lv.bind(this),this._onKeyDown=hv.bind(this),this._onTouchStart=uv.bind(this),this._onTouchMove=fv.bind(this),this._onMouseDown=av.bind(this),this._onMouseMove=cv.bind(this),this._interceptControlDown=pv.bind(this),this._interceptControlUp=mv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qh),this.update(),this.state=pt.NONE}update(e=null){const t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Zt:n>Math.PI&&(n-=Zt),i<-Math.PI?i+=Zt:i>Math.PI&&(i-=Zt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Tt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ro.origin.copy(this.object.position),ro.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ro.direction))<nv?this.object.lookAt(this.target):(eu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ro.intersectPlane(eu,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ia||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ia||this._lastTargetPosition.distanceToSquared(this.target)>Ia?(this.dispatchEvent(Qh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zt/60*this.autoRotateSpeed*e:Zt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Tt.copy(i).sub(this.target);let r=Tt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function sv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function rv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function ov(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ff),this.state=pt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function av(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=pt.DOLLY;break;case Ms.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=pt.ROTATE}break;case Ms.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(ll)}function cv(s){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function lv(s){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(s.preventDefault(),this.dispatchEvent(ll),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(ff))}function hv(s){this.enabled!==!1&&this._handleKeyDown(s)}function uv(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=pt.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=pt.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(ll)}function fv(s){switch(this._trackPointer(s),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=pt.NONE}}function dv(s){this.enabled!==!1&&s.preventDefault()}function pv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function mv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class df extends Us{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yv(t)}),this.register(function(t){return new Mv(t)}),this.register(function(t){return new Pv(t)}),this.register(function(t){return new Iv(t)}),this.register(function(t){return new Lv(t)}),this.register(function(t){return new Sv(t)}),this.register(function(t){return new Ev(t)}),this.register(function(t){return new wv(t)}),this.register(function(t){return new Tv(t)}),this.register(function(t){return new vv(t)}),this.register(function(t){return new Av(t)}),this.register(function(t){return new bv(t)}),this.register(function(t){return new Cv(t)}),this.register(function(t){return new Rv(t)}),this.register(function(t){return new _v(t)}),this.register(function(t){return new Dv(t)}),this.register(function(t){return new Nv(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=sr.extractUrlBase(e);o=sr.resolveURL(l,this.path)}else o=sr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Wu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pf){try{o[Je.KHR_BINARY_GLTF]=new Uv(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Yv(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:o[h]=new xv;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[h]=new Fv(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[h]=new Ov;break;case Je.KHR_MESH_QUANTIZATION:o[h]=new Bv;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function gv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class _v{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Ie(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Yt);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Rc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xu(u),l.distance=h;break;case"spot":l=new e0(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Fn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class xv{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(e,t,n){const i=[];e.color=new Ie(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Yt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(i)}}class vv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class yv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(a,a)}return Promise.all(r)}}class Mv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class bv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Sv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Yt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Ev{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class wv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],Yt),Promise.all(r)}}class Tv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Av{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],Yt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}}class Rv{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Cv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Pv{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Iv{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Lv{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Dv{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}}class Nv{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==gn.TRIANGLES&&l.mode!==gn.TRIANGLE_STRIP&&l.mode!==gn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const p of h){const _=new Xe,g=new L,m=new Ut,x=new L(1,1,1),b=new Is(p.geometry,p.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,v),c.SCALE&&x.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,_.compose(g,m,x));for(const v in c)if(v==="_COLOR_0"){const E=c[v];b.instanceColor=new _r(E.array,E.itemSize,E.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,c[v]);at.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const pf="glTF",Zs=12,tu={JSON:1313821514,BIN:5130562};class Uv{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Zs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Zs,r=new DataView(e,Zs);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===tu.JSON){const l=new Uint8Array(e,Zs+o,a);this.content=n.decode(l)}else if(c===tu.BIN){const l=Zs+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Fv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=Nc[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=Nc[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=Es[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(const p in d.attributes){const _=d.attributes[p],g=c[p];g!==void 0&&(_.normalized=g)}h(d)},a,l,Yt,f)})})}}class Ov{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Bv{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}}class mf extends br{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,p=e*l,_=p-l,g=-2*d+3*f,m=d-f,x=1-g,b=m-f+h;for(let v=0;v!==a;v++){const E=o[_+v+a],y=o[_+v+c]*u,w=o[p+v+a],A=o[p+v]*u;r[v]=x*E+b*y+g*w+m*A}return r}}const kv=new Ut;class zv extends mf{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return kv.fromArray(r).normalize().toArray(r),r}}const gn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Es={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nu={9728:jt,9729:Jt,9984:hu,9985:oo,9986:Js,9987:kn},iu={33071:vi,33648:go,10497:si},La={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Nc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Hv={CUBICSPLINE:void 0,LINEAR:dr,STEP:fr},Da={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Vv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),s.DefaultMaterial}function Ni(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Gv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Wv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Xv(s){let e;const t=s.extensions&&s.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Na(t.attributes):e=s.indices+":"+Na(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Na(s.targets[n]);return e}function Na(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Uc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const jv=new Xe;class Yv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new gv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new $p(this.options.manager):this.textureLoader=new i0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ni(r,a,i),Fn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(sr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=La[i.type],a=Es[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Ct(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=La[i.type],l=Es[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let _,g;if(d&&d!==h){const m=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let b=t.cache.get(x);b||(_=new l(a,m*d,i.count*d/u),b=new Cu(_,d/u),t.cache.add(x,b)),g=new gr(b,c,f%d/u,p)}else a===null?_=new l(i.count*c):_=new l(a,f,i.count*c),g=new Ct(_,c,p);if(i.sparse!==void 0){const m=La.SCALAR,x=Es[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,E=new x(o[1],b,i.sparse.count*m),y=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new Ct(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,A=E.length;w<A;w++){const M=E[w];if(g.setX(M,y[w*c]),c>=2&&g.setY(M,y[w*c+1]),c>=3&&g.setZ(M,y[w*c+2]),c>=4&&g.setW(M,y[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=nu[f.magFilter]||Jt,u.minFilter=nu[f.minFilter]||kn,u.wrapS=iu[f.wrapS]||si,u.wrapT=iu[f.wrapT]||si,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==Jt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(_){const g=new Rt(_);g.needsUpdate=!0,f(g)}),t.load(sr.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Fn(h,o),h.userData.mimeType=o.mimeType||qv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Uu,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Du,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return xt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Je.KHR_MATERIALS_UNLIT]){const h=i[Je.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Yt),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Mt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=$t);const u=r.alphaMode||Da.OPAQUE;if(u===Da.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Da.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new be(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Qt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qt){const h=r.emissiveFactor;a.emissive=new Ie().setRGB(h[0],h[1],h[2],Yt)}return r.emissiveTexture!==void 0&&o!==Qt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Fn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ni(i,h,r),h})}createUniqueName(e){const t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return su(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=Xv(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=su(new St,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?Vv(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){const _=u[d],g=o[d];let m;const x=l[d];if(g.mode===gn.TRIANGLES||g.mode===gn.TRIANGLE_STRIP||g.mode===gn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new pp(_,x):new je(_,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===gn.TRIANGLE_STRIP?m.geometry=Oh(m.geometry,xu):g.mode===gn.TRIANGLE_FAN&&(m.geometry=Oh(m.geometry,wc));else if(g.mode===gn.LINES)m=new Nu(_,x);else if(g.mode===gn.LINE_STRIP)m=new Jc(_,x);else if(g.mode===gn.LINE_LOOP)m=new yp(_,x);else if(g.mode===gn.POINTS)m=new Mp(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Wv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Fn(m,r),g.extensions&&Ni(i,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ni(i,h[0],r),h[0];const f=new st;r.extensions&&Ni(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(ze.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new il(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const f=new Xe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new $c(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){const d=i.channels[h],p=i.samplers[d.sampler],_=d.target,g=_.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,x=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],p=h[2],_=h[3],g=h[4],m=[];for(let b=0,v=f.length;b<v;b++){const E=f[b],y=d[b],w=p[b],A=_[b],M=g[b];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const S=n._createAnimationTracks(E,y,w,A,M);if(S)for(let R=0;R<S.length;R++)m.push(S[R])}const x=new So(r,void 0,m);return Fn(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,jv)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Lu:l.length>1?u=new st:l.length===1?u=l[0]:u=new at,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Fn(u,r),r.extensions&&Ni(n,u,r),r.matrix!==void 0){const h=new Xe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new st;n.name&&(r.name=i.createUniqueName(n.name)),Fn(r,n),n.extensions&&Ni(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[f,d]of i.associations)(f instanceof hn||f instanceof Rt)&&h.set(f,d);return u.traverse(f=>{const d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];pi[r.path]===pi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(pi[r.path]){case pi.weights:l=Ps;break;case pi.rotation:l=Gi;break;case pi.translation:case pi.scale:l=Wi;break;default:switch(n.itemSize){case 1:l=Ps;break;case 2:case 3:default:l=Wi;break}break}const u=i.interpolation!==void 0?Hv[i.interpolation]:dr,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+pi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Uc(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Gi?zv:mf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Kv(s,e,t){const n=e.attributes,i=new ri;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){const u=Uc(Es[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new L,c=new L;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=Uc(Es[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new In;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function su(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Nc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return et.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Fn(s,e),Kv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Gv(s,e.targets,t):s})}const Ro=document.createElement("canvas");Ro.width=Ro.height=128;const hl=Ro.getContext("2d"),ko=hl.createRadialGradient(64,64,0,64,64,64);ko.addColorStop(0,"#fff");ko.addColorStop(.45,"#ffffff80");ko.addColorStop(1,"#ffffff00");hl.fillStyle=ko;hl.fillRect(0,0,128,128);const Zv=new Vn(Ro);function Ua(s,e,t){const n=new je(new en(e,t),new Qt({color:2824471,map:Zv,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,s.add(n),n}const gf=new Do(new Uint8Array([58,85,175,175,240,255]),6,1,yr);gf.needsUpdate=!0;const $v=new Qt({side:kt,color:2364714});function Jv(s,e,t,{jb:n,mikeModel:i,pint:r}){const o=new st,a=(t?i:n).scene.clone();t&&o.scale.setScalar(.944),s.add(o),o.add(a);const c={};a.traverse(_=>{c[_.name]=_}),c["fist-1"].visible=!1;const l=r.scene.clone();c.body.add(l);const u=[];a.traverse(_=>{_.isMesh&&u.push(_)});for(const _ of u){const g=_.material;if(t&&g.name==="skin"&&_.parent.parent===c.head){const m=_.geometry.attributes.position,x=[];for(let b=0;b<m.count;b++){const v=Math.abs(m.getX(b)),E=m.getY(b),y=m.getZ(b),w=(R,D,F,G)=>Math.exp(-(((v-R)/F)**2+((E-D)/G)**2))*ze.smoothstep(y,.03,.27),A=w(.284,-.113,.147,.109),M=w(.34,-.225,.092,.084),S=ze.smoothstep(-E,.295,.504)*.14;x.push(1+.08*A-.19*M-S,1-.074*A-.25*M-S*.53,1-.13*A-.22*M)}_.geometry.setAttribute("color",new $e(x,3))}if(e){const m=g.color.clone().offsetHSL(0,.09,0);if(_.material=new Op({color:m,gradientMap:gf}),!_.morphTargetInfluences&&!["ink","black","beard","shadow","white","iris","lip","fold","trim","lace","grey","ash"].includes(g.name)){const x=_.geometry.clone(),{position:b,normal:v}=x.attributes,E=["hair","curl","linen","olive","skin","shoe","hat","edge"].includes(g.name)?.011:.005;for(let w=0;w<b.count;w++)b.setXYZ(w,b.getX(w)+v.getX(w)*E,b.getY(w)+v.getY(w)*E,b.getZ(w)+v.getZ(w)*E);const y=new je(x,$v);y.userData.outline=!0,_.add(y)}}else _.material=g.clone(),_.material.roughness=["black","iris","white","shade"].includes(g.name)?.27:g.name==="leather"?.47:.74;_.material.vertexColors=!!_.geometry.attributes.color}c.head.scale.setScalar(e?1:1.19),t?c.head.scale.x*=.965:c.head.scale.multiplyScalar(.92),c.body.scale.set(e?.94:1.04,e?1.02:.95,1),Ua(o,2.25,1.66).material.opacity=.23;const h=[Ua(o,.56,1.12),Ua(o,.56,1.12)],f=Qv();o.add(f);const d=u.filter(_=>_.morphTargetInfluences),p=new _0(o);return{group:o,rig:c,comic:e,feet:h,mike:t,splash:!!c.tousled,cup:l,chair:f,mouths:d,mixer:p,clips:new Map,root:t?c.Mike:c.JB}}function Qv(){const s=new st,e=new xt({color:1271635}),t=new xt({color:14000213}),n=new xt({color:1653568});function i(r,o,a,c,l,u,h){const f=new je(new Sr(l,u,h,3,.035),r);f.position.set(o,a,c),s.add(f)}i(e,0,.81,0,1.14,.14,.93);for(const r of[-1,1])i(n,.472*r,.42,.33,.068,.84,.068),i(n,.472*r,1.05,-.39,.068,2.1,.068),i(t,.472*r,2.11,-.39,.082,.082,.082);for(let r=0;r<4;r++)i(e,0,1.31+r*.212,-.416,1.04,.18,.097);return s}const xr={Idle:5,Walking:11.76,Laughing:3.6,Drinking:5.88,Cheering:3.2,Sitting:6,Talking:5,Eating:3,"Tipsy walk":6},{sin:it,cos:Dt,PI:or}=Math,ys=or*2,ru=s=>ze.smoothstep(s,0,1),wt=(s,e,t,n,i)=>ru((s-e)/(t-e))*ru((i-s)/(i-n)),Fi=L,ou=new Fi(0,-1,0);function ey({rig:s,cup:e,mike:t},n,i,r,o=!1){const a=s["arm-1"],c=s["fore-1"],l=new Fi(-.55,.58+.044*it(n*2-.6),.726+.055*Dt(n)),u=new Fi(t?.015:.02,t?-.236:-.259,t?.504:.516);s.head.updateMatrix(),u.applyMatrix4(s.head.matrix),e.rotation.set(.023*it(2*n)*(1-i)-.26*i-.86*r,0,.031*Dt(n)*(1-i));const h=o?u.clone().add(new Fi(0,-.13,-.03)):u.sub(new Fi(0,.32,-.171).applyQuaternion(e.quaternion));e.position.copy(l).lerp(h,i),e.position.z+=.155*it(or*i);const d=new Fi(-.166,-.075,-.164).applyQuaternion(e.quaternion).add(e.position).sub(a.position),p=Math.min(1.225,d.length()),_=d.normalize(),g=new Fi(-.64,-1,-.29);g.addScaledVector(_,-g.dot(_)).normalize();const m=_.clone().multiplyScalar(p/2).addScaledVector(g,Math.sqrt(.619**2-(p/2)**2));a.quaternion.setFromUnitVectors(ou,m.normalize());const x=_.multiplyScalar(p).addScaledVector(m,-.619);c.quaternion.copy(a.quaternion).invert().multiply(new Ut().setFromUnitVectors(ou,x.normalize()))}function _f(s,e){return s?wt(e,.01,.055,.38,.46):wt(e,.47,.52,.89,.98)}function ty(s,e,t){const{rig:n,mike:i,comic:r,root:o,feet:a,cup:c}=s,l=t/xr[e],u=ys*l,h=(r?1.16:1)*(i?.85:1),f=e==="Walking",d=e==="Tipsy walk",p=f||d,_=p?ys*(l*(d?5:i?13:12)+(i?.33:0)):u,g=it(_*2-.73),m=s.seated?1:e==="Sitting"?wt(l,.02,.22,.78,.98):0,x=e==="Cheering"?wt(l,.12,.28,.74,.94):0,b=e==="Cheering"?wt(l,.01,.085,.12,.22):0,v=e==="Cheering"?wt(l,.2,.285,.306,.403)*.29:0,E=e==="Laughing"?wt(l,.04,.18,.77,.97):0,y=it(u*6+(i?0:1.4))*E,w=e==="Talking"?_f(i,l):0,A=(t+(i?0:2.94))%5.88,M=e==="Eating"?wt(l,.08,.27,.47,.66):e==="Drinking"?wt(A,.54,1.33,2.53,3.34):0,S=e==="Drinking"?wt(A,1.34,1.93,2.1,2.52):0,R=e==="Talking"?wt(l,.03,.13,.89,.995)*(.88-.17*w):e==="Drinking"?wt(A,3.52,4.11,5.21,5.74):wt(l,.09,.23,.39,.57)*.56,D=d?.142*it(u*3)+.068*it(_):0,F=(p?2.062+.038*g*h:2.106+.009*it(u*2))-.93*m-.17*b+v-.045*d,G=e==="Sitting"?.98*(1-m):0;o.position.set((p?.03*it(_+.14):.021*it(u))+D,F,G);const O=it(or*m);n.body.rotation.set(.028+.011*it(u*2)+.23*O+.15*b-.09*E+.076*y+.065*w*it(u*3)+.078*d,(p?.096*Dt(_-.18)*h:0)+(i?1:-1)*(.14*R+.065*w*Dt(u*2)),(p?.041*it(_+.16)*h:.012*it(u))-.94*D),n.head.rotation.set((s.splash?-.174:i?-.088:-.051)+(p?.031*it(2*_-1.41):.028*it(u*2))-.213*S-.2*x-.166*E+.09*y+.08*w*it(u*4)+.09*d,(p?-.103*Dt(_-.26):0)+(i?.58:-.51)*R-.091*M+.133*d*it(u*2),.036*Dt(_+.5)+(i?.075:-.093)*R-.47*D+.08*E),i||n.panama.rotation.set(-.035+.03*it(2*_-2)+.034*y+.053*v,0,.056+.024*it(_-.82)-.42*D);for(const U of[-1,1]){const Y=(_/ys+(U<0?.5:0))%1,P=Y*ys,$=Math.max(0,(Y-.5)*2),H=p?it(or*$):0,J=d?.96:i?1.18*12/(13*.944):1.18,k=p?J*(.5-2*Y+2*$*$*(3-2*$)):m?.98*m:.083*U,te=p?.23*Math.max(0,Dt(P))**9-.9*Math.max(0,it(or*$*1.4))**2-.18*Math.max(0,-Dt(P))**10:0,ae=.196*Dt(te)+(te>0?.15:-.42)*it(te)+.047*H+v,ue=F-ae,K=Math.acos(Math.min(.999999,Math.hypot(ue,k)/1.96)),B=-Math.atan2(k,ue)-K;n["thigh"+U].rotation.set(B,0,d?.078*U*H:0),n["shin"+U].rotation.x=2*K,n["foot"+U].rotation.set(-te-B-2*K,U*.074,0),a[(U+1)/2].position.set(o.position.x+U*.219,.001,k+.123+G);const re=w*(U===(i?1:-1)?.5+.5*Dt(u*3):.33),q=x*(.972+.028*Dt(u*5+U));n["arm"+U].rotation.set((p?.4*h*Dt(P-.16)+.157:.054*it(u+U))-.93*re-.46*m-.42*E-.16*b,-.19*U*re,U*(.16+.036*Dt(P)+((i?U<0:U>0)?.5:.023)*d+.082*d*it(2*_+U)+2.71*q+.17*re+.12*m+.13*E)),n["fore"+U].rotation.set(-.23+(p?.17*Dt(P-.61)*h:0)-1.22*re-1.28*E-.67*q-.1*m,-U*.13,-U*(.096+.37*E+.1*re));for(let ce=0;ce<4;ce++)n["digit"+U+"_"+ce].rotation.z=U*(.4*q+.37*re+.2*d)}e==="Drinking"||e==="Eating"||s.carrying?ey(s,u,M,S,e==="Eating"):(c.position.set(0,0,0),c.quaternion.identity())}function ny(s,e){const{rig:t,root:n,cup:i,feet:r,mike:o}=s,a=[n,t.body,t.head,i,...r];o||a.push(t.panama);for(const d of[-1,1]){for(const p of["arm","fore","thigh","shin","foot"])a.push(t[p+d]);for(let p=0;p<4;p++)a.push(t["digit"+d+"_"+p])}const c=xr[e],l=Math.ceil(c*36),u=[],h=a.map(()=>({p:[],q:[]}));for(let d=0;d<=l;d++){const p=d/l*c;ty(s,e,p),u.push(p),a.forEach((_,g)=>{h[g].p.push(..._.position.toArray()),h[g].q.push(..._.quaternion.toArray())})}const f=a.flatMap((d,p)=>[new Wi(d.uuid+".position",u,h[p].p),new Gi(d.uuid+".quaternion",u,h[p].q)]);return new So(e,c,f)}function iy(s,e,t,n){const{mixer:i,mike:r,rig:o,cup:a,chair:c,feet:l,clips:u}=s,h=s.seated?"seat-"+e:s.carrying?"carry-"+e:e;h!==s.current&&(i.stopAllAction(),u.has(h)||u.set(h,ny(s,e)),i.clipAction(u.get(h)).reset().play(),s.current=h,a.visible=e==="Drinking"||!!s.carrying,o["fist-1"].visible=!a.visible,c.visible=s.seated||e==="Sitting"),i.setTime(t);for(const R of l)R.material.opacity=.37;const f=t/xr[e],d=ys*f,p=e==="Laughing"?wt(f,.04,.18,.77,.97):0,_=e==="Talking"?_f(r,f):0,g=e==="Drinking"?wt((t+(r?0:2.94))%5.88,.94,1.29,2.57,2.98):0,m=.5+.5*it(d*9),x={Relaxed:[1,0,0,0],Grinning:[0,0,0,0],Delighted:[0,0,0,1],Surprised:[0,1,0,0],Disappointed:[0,0,1,0],Suspicious:[.78,0,.2,0]},v={Laughing:[0,0,0,wt(f,.04,.18,.77,.97)*(.63+.37*it(6*d+(r?0:1.4)))],Talking:[.25*(1-_)+_*(1-m),_*m*(.5+.5*Dt(d*3)),0,0],Cheering:[0,0,0,wt(f,.11,.25,.78,.95)],Idle:[.19+.14*it(d),0,0,0],Drinking:[g,0,0,0],Eating:[wt(f,.15,.3,.45,.56)+.25*wt(f,.6,.7,.9,.98)*(1+it(f*30)),0,0,0],Sitting:[.14,0,0,0]},E=s.splash&&["Idle","Walking","Sitting"].includes(e),y=E&&o.headMesh&&!x[n]?wt(f,.32,.43,.51,.67):0,w=x[n]||(E?[.52*(1-y),0,0,.18*y]:v[e])||x.Grinning;for(const R of s.mouths)w.forEach((D,F)=>R.morphTargetInfluences[F]=D);const A=n==="Suspicious"?.45:n==="Delighted"?.28:.32*p,M=n==="Surprised"?1:0,S=Math.pow(Math.max(0,Dt(ys*Math.round(xr[e]/2.7)*f+(r?1:2.25))),118);for(const R of[-1,1]){o["eye"+R].scale.y=(s.splash?.91:r?.84:1)*(1-A+.08*M)*(1-.98*S),o["look"+R].position.x=(s.splash?R*.015:-R*.015)-.063*o.head.rotation.y+.008*it(d*2),o["look"+R].position.y=.013*Dt(d*2)+.019*M;const D=(n==="Suspicious"?R*.045:0)+(R===-1?.041*y:0)+.054*M+.018*_*it(d*4+R);o["brows"+R].position.y=(s.splash?.229:r?.293:.325)+D+.014*Dt(d+R),o["brows"+R].rotation.z=R*(n==="Disappointed"?-.36:n==="Suspicious"?.18:-.066)}}const sy="howzat.cast.1";function ry(){try{return JSON.parse(localStorage.getItem(sy)||"null")}catch{return null}}function oy(s,e,t){const n=(s.comic?1:1.19)*(s.mike?1:.92)*e/100,i=s.rig.head;i.scale.y!==n&&(i.scale.set(n*(s.mike?.965:1),n,n),s.mixer.stopAllAction(),s.mixer.uncacheRoot(s.group),s.clips.clear(),s.current=null),s.mike&&(s.rig.sunFrames.visible=t==="sun",s.rig.clearFrames.visible=!s.rig.sunFrames.visible)}const ay=""+new URL("terrace-CAz7GjFA.glb",import.meta.url).href,cy=[{x:-12,y:-.602,z:4.04,w:5.96,h:.755,text:"THE TWELFTH MAN",sub:"RIVERSIDE   •   REAL ALE   •   EST. 1892",kind:"title",bg:"#063632",fg:"#fff1cd"},{x:-12,y:.805,z:2.225,w:1.79,h:1.51,text:"ON TAP",sub:"Duck Ale   £6.20|Yorker   £6.20|The Googly   £6.20",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:-12,y:-.472,z:.634,w:.401,h:.293,text:"XII",sub:"",kind:"badge",bg:"#063632",fg:"#ffcf66"},{x:-4,y:-.602,z:4.04,w:5.96,h:.755,text:"BEEFY’S BURGERS",sub:"HOT OFF THE GRILL   •   SINCE 1977",kind:"title",bg:"#79201c",fg:"#fff1cd"},{x:-4,y:-.472,z:.634,w:.401,h:.293,text:"B",sub:"",kind:"badge",bg:"#79201c",fg:"#ffcf66"},{x:-4,y:.81,z:2.85,w:5.25,h:.41,text:"BURGERS    •    CHIPS    •    SAUSAGE ROLLS",sub:"",kind:"label",bg:"#79201c",fg:"#fff1cd"},{x:-5.79,y:.73,z:2,w:1.49,h:1.07,text:"THE XI",sub:"Burger   £7.50|Chips   £3.50|Roll   £5.00",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:-2.21,y:.73,z:2,w:1.49,h:1.07,text:"TEA BREAK",sub:"Extra sauce|No appeals|Mind the gulls",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:4,y:-.602,z:4.04,w:5.96,h:.755,text:"SILLY MID ODDS",sub:"THE TURF ACCOUNTANTS   •   EST. 1901",kind:"title",bg:"#132949",fg:"#fff1cd"},{x:.6200000000000001,y:-.68,z:4.04,w:.41,h:.31,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:7.38,y:-.68,z:4.04,w:.41,h:.31,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:4,y:-.472,z:.634,w:.401,h:.293,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:2.2199999999999998,y:.73,z:2.75,w:1.56,h:.49,text:"FOUR",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:2.2199999999999998,y:.73,z:2.06,w:1.55,h:.78,text:"5 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:2.2199999999999998,y:-.22,z:2.95,w:1.32,h:.19,text:"PLACE BETS",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:4,y:.73,z:2.75,w:1.56,h:.49,text:"SIX",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:4,y:.73,z:2.06,w:1.55,h:.78,text:"9 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:4,y:-.22,z:2.95,w:1.32,h:.19,text:"PAY HERE",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:5.78,y:.73,z:2.75,w:1.56,h:.49,text:"OUT",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:5.78,y:.73,z:2.06,w:1.55,h:.78,text:"3 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:5.78,y:-.22,z:2.95,w:1.32,h:.19,text:"COLLECT",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:12,y:-.602,z:4.04,w:5.96,h:.755,text:"FINE LEG TOILETS",sub:"RELIEF AT BOTH ENDS   •   EST. 1892",kind:"title",bg:"#124151",fg:"#fff1cd"},{x:8.620000000000001,y:-.68,z:4.04,w:.41,h:.31,text:"WC",sub:"",kind:"badge",bg:"#124151",fg:"#ffcf66"},{x:15.379999999999999,y:-.68,z:4.04,w:.41,h:.31,text:"WC",sub:"",kind:"badge",bg:"#124151",fg:"#ffcf66"},{x:10.61,y:-.302,z:2.695,w:1.8,h:.31,text:"GENTS",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"},{x:13.39,y:-.302,z:2.695,w:1.8,h:.31,text:"LADIES",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"},{x:12,y:-.33,z:1.87,w:.49,h:.37,text:"WC",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"}];async function ly(s){const{scene:e}=await new df().loadAsync(ay);e.position.set(0,2.02,-8),e.traverse(t=>{if(!t.isMesh)return;t.geometry.computeVertexNormals(),t.castShadow=t.receiveShadow=!0;const n=t.material.color;n.r>.95&&n.g>.65&&n.b>.24&&n.b<.49&&t.material.emissive.copy(n).multiplyScalar(.45)}),cy.forEach(t=>hy(e,t)),s.add(e)}function hy(s,{x:e,y:t,z:n,w:i,h:r,text:o,sub:a,kind:c,bg:l,fg:u}){const h=document.createElement("canvas");h.width=i<1?192:i<3?512:1536,h.height=Math.round(h.width*r/i);const f=h.getContext("2d"),d=h.height*1536/h.width;f.scale(h.width/1536,h.width/1536),f.fillStyle=l,f.fillRect(0,0,1536,d),f.textAlign="center",f.textBaseline="middle";function p(m,x,b,v,E="Georgia"){f.fillStyle=v,f.font="bold "+d*b+"px "+E,f.fillText(m,768,d*x,1490)}if(c==="title"){p(o,.38,.68,u),p(a,.826,.179,"#f9c25d","system-ui"),f.fillStyle="#cf9e49";for(const m of[67,1118])f.fillRect(m,d*.815,350,2)}else c==="menu"?(p(o,.17,.16,"#ffd379"),a.split("|").forEach((m,x)=>p(m,.41+x*.19,.108,u)),f.fillStyle="#deb065",f.fillRect(280,.283*d,976,6)):p(o,.53,.72,u);const _=new Vn(h);_.colorSpace=Mt,_.anisotropy=8;const g=new je(new en(i,r),new Qt({map:_}));g.position.set(e,n,-t),s.add(g)}const Xt=15052375,mi=16772553,An=1390392,uy=2638928;function fy(s,e,t){const n=t.position.y,i=new st;s.add(i);const r=new At,o=new Pn(.5,10,6),a=new xt({roughness:.71}),c=new xt({emissive:16756046,roughness:.34}),l=new at,u=new Ie;function h(d){const p=new st,_=[[],[],[]];i.add(p);function g(m,x,b,v,E,y,w,A=0,M=0,S=0,R=0){l.position.set(x,b,v),l.rotation.set(A,M,S,"YXZ"),l.scale.set(E,y,w),l.updateMatrix(),_[R].push([l.matrix.clone(),m])}return d(g),_.forEach((m,x)=>{if(!m.length)return;const b=new Is(x===1?o:r,x?c:a,m.length);m.forEach(([v,E],y)=>{b.setMatrixAt(y,v),b.setColorAt(y,u.setHex(E))}),b.receiveShadow=!0,p.add(b)}),p}h(dy),h(py),h(d=>au(d,-1));const f=h(d=>au(d,1));return{select(d){i.visible=d,t.position.y=n+(d?.48:0),f.visible=e.position.x<40},lights(d){c.emissiveIntensity=.05+d*1.18}}}function dy(s){const e=[614480,11874336,1721189,2125429];for(const[t,n]of e.entries()){const i=t*8-12,r=t===0||t===3?1.22:.43;for(const o of[-1,1]){const a=o*Math.atan(r/2.16),c=Math.hypot(r,2.16);s(uy,i,6.82+r/2,-9.35+o*1.08,7.98,.1,c,a);for(let l=-5;l<=5;l++)s(5469051,i+l*.74,6.88+r/2,-9.35+o*1.08,.055,.055,c,a)}s(Xt,i,6.89+r,-9.35,8,.12,.2),s(An,i,6.8,-7.15,8,.19,.18),s(Xt,i,6.86,-7.04,8,.045,.08);for(let o=-9;o<=9;o++)s(An,i+o*.409,6.65,-7.16,.11,.13,.12),s(16772524,i+o*.409,6.59,-7.115,.098,.115,.098,0,0,0,1);for(const o of[-1,1]){const a=i+o*3.86;s(n,a,4.4,-7.26,.19,4.38,.18),s(Xt,a,4.4,-7.15,.046,4.3,.06);for(const c of[2.36,5.44,5.61,6.49])s(Xt,a,c,-7.21,.26,.077,.27);s(Xt,i,6.06+o*.407,-7.33,6.07,.049,.06),s(Xt,i+o*3.024,6.06,-7.33,.046,.83,.06),s(An,i+3.38*o,5.08,-7.07,.065,.8,.065,.82),s(Xt,i+3.38*o,5.34,-6.96,.092,.07,.66)}if(r>1)for(const o of[-2.16,2.16]){const a=i+o;s(n,a,7.25,-7.99,1.29,.8,1.14);for(let c=0;c<4;c++)s(An,a,7.04+.154*c,-7.39,1,.089,.12,.27);for(const c of[-1,1])s(mi,a+c*.61,7.27,-7.38,.085,.78,.11),s(An,a+c*.36,7.81,-7.9,.87,.13,1.36,0,0,-c*.5),s(Xt,a+c*.36,7.81,-7.19,.87,.071,.07,0,0,-c*.5)}}}function py(s){for(const e of[-1,1]){for(let t=0;t<3;t++){const n=e*(7+2*t);s(An,n,6.66,67.53,1.69,4.42,.18);for(const i of[-1,1])s(t%2?2643045:4286835,n+i*.369,6.77,67.411,.666,3.84,.075,0,0,0,2),s(mi,n+i*.786,6.69,67.31,.118,4.48,.18);for(const i of[4.76,6.95,8.05,8.73])s(mi,n,i,67.32,1.59,.1,.17);s(Xt,n,8.93,67.26,1.86,.125,.28)}for(let t=-2;t<=2;t++){const n=e*16+t*1.57;s(3496557,n,6.8,68.384,1.24,2.64,.033,0,0,0,2),s(mi,n,8.17,68.18,1.54,.15,.42),s(mi,n,5.47,68.18,1.54,.15,.42)}for(let t=0;t<5;t++)s(7810601,e*16,9.8+t*.29,68.16+t*.44,9.82-t*1.39,.1,.18);for(const t of[e*9.72,e*18.85]){s(9388081,t,10.62,71,.87,2.74,.93);for(const n of[11.58,11.94])s(16766109,t,n,71,1.12,.13,1.14);for(const n of[-1,1])s(7812138,t+n*.23,12.19,71,.31,.43,.43)}for(let t=0;t<4;t++){const n=e*(12.4+2.4*t);s(An,n,9.15,67.27,.22,1.14,.22),s(Xt,n,9.68,67.27,.34,.12,.36)}for(let t=0;t<21;t++){const n=e*16+(t-10)*.434;s(t%2?mi:1336403,n,8.53,67.46,.435,.094,1.81,-.34),s(t%2?mi:1336403,n,8.12,66.61,.435,.235,.09)}for(let t=0;t<6;t++){const n=e*(1+t*1.9);s(An,n,4.03,66.24,.23,.24,.58),s(Xt,n,3.65,66.62,.144,1.1,.14,-.82)}}for(const e of[-1,1]){s(10369321,0,10.93,71+e*1.78,23.81,.15,3.82,e*.35);for(let t=-11;t<=11;t++)s(12672576,t,11.02,71+e*1.78,.073,.085,3.8,e*.35)}s(6826790,0,11.64,71,23.9,.2,.34);for(let e=-10;e<=10;e++){const t=e*1.9;s(6302243,t,3.94,67.34,1.89,.13,.25),s(mi,t,3.74,67.27,.27,.34,.26);for(const n of[-1,1])s(2245196,t+n*.33,3.32,67.453,.54,.61,.04,0,0,0,2)}for(let e=-28;e<=28;e++)s(An,e*.38,4.69,65.96,.048,.86,.073,0,0,e%2?.42:-.42);for(const e of[4.28,5.14])s(Xt,0,e,65.93,23.57,.076,.17);for(let e=0;e<60;e++){const t=e*Math.PI/30;s(Xt,1.12*Math.sin(t),12.67+1.12*Math.cos(t),69.19,.126,.085,.075,0,0,-t)}for(const e of[-2.26,2.26])s(An,e,12.69,69.3,.24,2.64,.28),s(Xt,e,13.86,69.29,.38,.19,.4)}function au(s,e){for(let t=12;t<=36;t++){let o=function(a,c,l,u,h,f,d=0,p=0,_=0){s(a,i*c+r*p,l,34+r*c-i*p,u,h,f,d,n,_)};const n=e*t*Math.PI/48,i=Math.sin(n),r=Math.cos(n);o(5343096,39.7,7.577,.085,.105,7.47,.14),o(An,36,7.25,2.44,.11,.15);for(const a of[-1,1])o(Xt,35.86,7.645,.09,.62,.109,0,a*.64,a*.86)}}function my(s,e,t,n){for(let c=0;c<96;c++){const l=c*Math.PI/48,u=Math.sin(l),h=Math.cos(l),f=(d,p,_,g,m,x)=>{const b=s(d,u*p,_,34+h*p,g,m,x);return b.rotation.order="YXZ",b.rotation.y=l,b};if(Math.abs(h)<.72&&(f(1201478,39.7,7.35,2.87,.24,7.45).rotation.x=.14,f(c%3===0?3376244:1201478,39.7,7.48,2.87,.1,7.45).rotation.x=.14,f(16772555,36,7.68,2.43,.56,.21),f(13801278,35.95,7.97,2.43,.12,.36),f(1201478,35.85,7.5,2.41,.11,.11),f(13801278,36.74,2.05,2.52,.1,.23),f(16772555,41.6,4.26,2.9,4.72,.23),f(2374727,41.38,5.34,2.43,1.62,.18),c%3===0)){f(16772555,36.6,4.7,.15,5.8,.15),f(1201478,36.6,6.98,.37,.41,.34),f(13801278,36.6,7.22,.57,.11,.51);for(const d of[-1,1]){const p=f(16772555,36.5,6.83,.11,1.72,.12);p.rotation.z=d*.86,p.position.x+=d*.66*h,p.position.z-=d*.66*u}}for(let d=0;d<3;d++){const p=l+d*.028,_=(h<-.78?59:50)+d*8+3*Math.sin(c*17);n([4352827,6589254,3497798][(c+d)%3],Math.sin(p)*_,3+d*1.8,34+Math.cos(p)*_,10,9+5*Math.sin(c*11+d),10,t)}}for(let c=0;c<7;c++)s(13089183,0,2.021,-3-c*.94,40,.005,.024);for(let c=-19;c<=19;c++)s(12431002,c,2.021,-6,.012,.005,6.7);for(const c of[-18,18])s(1201478,c,2.56,-7,1.75,1.05,1.57),s(13801278,c,3.07,-7,1.86,.12,1.68),s(4220983,c,3.74,-7,1.87,1.86,1.79,t),s(6326079,c,4.58,-7,1.28,1.45,1.24,t);for(let c=-16;c<=16;c+=4)s(1201478,c,6.1,-10,.09,5.5,.09),s(13801278,c,8.85,-10,.22,.22,.22,t),n(c%8?15052100:11876900,c+.61,8.37,-10,1.23,.77,.064);e("RIVERSIDE   •   MEMBERS’ END",0,7.63,-9.73,13,1.17);for(const c of[-16,16]){for(const l of[4.5,8.3,8.56,9.2])s(l===8.56?13801278:1201478,c,l,68.07,9.54,.13,1.04);for(let l=-11;l<=11;l++)s(16772555,c+l*.39,4.99,66.82,.077,1.13,.1);s(13801278,c,5.57,66.82,9.35,.1,.15);for(const l of[-4.28,4.28])s(16772555,c+l,6.76,66.96,.24,4.78,.26),s(1201478,c+l,9.01,66.96,.46,.28,.54)}for(const c of[11.54,13.91,14.28])s(13801278,0,c,69.48,4.63,.12,.52);for(const c of[-1.75,1.75])s(1201478,c,12.71,69.39,.19,2.35,.28);s(13801278,0,12.67,69.32,2.23,2.23,.19,t),s(13801278,0,16,71,.15,1.27,.15),s(13801278,0,16.66,71,.41,.41,.41,t)}function Fa(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e;let i=9301;const r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;t(n.getContext("2d"),r);const o=new Vn(n);return o.wrapS=o.wrapT=si,o.anisotropy=4,o}function gy(s,e){s.fillStyle="#888",s.fillRect(0,0,512,512);for(let n=0;n<41e3;n++){const i=e()*512,r=e()*512,o=e()*4-2,a=2+e()*8,c=40+Math.floor(174*e());s.fillStyle="rgb("+c+","+c+","+c+")";for(const l of[i,i<3?i+512:i-512])if(!(l<-3||l>515))for(const u of r<a?[r,r+512]:[r])s.beginPath(),s.moveTo(l-1,u),s.lineTo(l+o,u-a),s.lineTo(l+1,u),s.fill(),s.fillStyle="rgba(255,255,255,.25)",s.fillRect(l,u-2,.75,2)}}function _y(s,e){s.fillStyle="#800000",s.fillRect(0,0,2048,320);for(let t=0;t<48e3;t++)s.fillStyle=e()<.5?"#ff00005c":"#00000068",s.fillRect(e()*2048,e()*320,1+e()*6,.5+e()*1.8);s.globalCompositeOperation="lighter";for(let t=0;t<2;t++){s.save(),t&&(s.translate(2048,320),s.rotate(Math.PI));for(let n=0;n<150;n++){const i=226+(e()+e()-1)*147,r=160+(e()+e()-1)*114;s.save(),s.translate(i,r),s.rotate((e()-.5)*2.4),s.fillStyle="#002500";for(let o=0;o<7;o++)s.fillRect(o*3-10,-4+e(),2,7+e()*3);s.restore()}for(let n=0;n<5500;n++){const i=215+(e()+e()-1)*161,r=160+(e()+e()-1)*141;s.fillStyle="#003000",s.fillRect(i,r,1+e()*9,1+e()*3)}for(let n=0;n<32;n++){let i=45+e()*950,r=12+e()*296;s.strokeStyle="#0000db",s.lineWidth=.6+e()*1.3,s.beginPath(),s.moveTo(i,r);for(let o=0;o<10;o++)i+=e()*8,r+=e()*14-7,s.lineTo(i,r),e()<.15&&(s.lineTo(i-3,r+8),s.moveTo(i,r));s.stroke()}s.restore()}}const xy=`
 uniform float wear, stageTwo, storm, wet, shower, seconds, night;
 uniform vec3 sunDir;
 uniform vec2 wind;
 uniform sampler2D cloudMap;
 float band(float d,float radius,float aa){
  return 1.-smoothstep(radius-aa,radius+aa,abs(d));
 }
`,vy=`
 vec2 p=(vMapUv-.5)*vec2(96.,-96.);
 vec2 d=p-vec2(0.,2.);
 float grain=texture2D(map,p*.72).r-.48;
 float shade=texture2D(map,p*.048).r-.48;
 float thatch=texture2D(map,p*vec2(.145,.093)).r-.48;
 float broad=sin(p.x*.47+sin(p.y*.3))*cos(p.y*.54);
 float stripe=sin((p.x+.27*p.y)*.78);
 float crossCut=sin((p.y-.27*p.x)*.78);
 float mow=smoothstep(-.13,.13,stripe)*.78+smoothstep(-.13,.13,crossCut)*.22;
 vec3 turf=mix(vec3(.058,.219,.045),vec3(.134,.353,.065),mow);
 turf*=1.+.68*grain+.38*thatch+.36*shade+.046*broad;
 // Prepared strips either side of the live wicket, with a short-cut collar.
 vec2 aa=max(fwidth(p),vec2(.004));
 vec2 q=abs(p);
 vec2 square=1.-smoothstep(vec2(6.45,12.45)-aa,vec2(6.45,12.45)+aa,q);
 float wicket=band(q.x-3.76,1.69,aa.x)*band(q.y,11.49,aa.y);
 vec3 apron=mix(vec3(.24,.341,.093),vec3(.41,.345,.139),wicket*(p.x<0.?.85:.49));
 apron*=1.+grain*.55+thatch*.48+shade*.39+.048*sin(p.x*8.)+.043*broad;
 turf=mix(turf,apron,square.x*square.y);
 // Straight sides and two semicircular ends around the stumps.
 float ring=length(vec2(p.x,max(q.y-10.,0.)))-14.;
 float perimeter=q.y<10.?q.y:10.+14.*atan(q.y-10.,max(q.x,.001));
 float chalk=band(ring,.06,max(.008,fwidth(ring)))*smoothstep(.26,.52,cos(perimeter*3.98));
 float edge=length(d/vec2(32.,30.));
 float line=band(edge-.993,.0017,max(.0002,fwidth(edge)));
 turf*=1.-.20*smoothstep(.999,1.002,edge);
 diffuseColor.rgb=mix(turf,vec3(.94,.925,.765),max(chalk,line)*.94);
`,yy=`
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
`;function My(s){const e={value:0},t={};function n(c,l){c.map=l?Fa(2048,320,_y):Fa(512,512,gy),c.customProgramCacheKey=()=>l?"clay-v3":"grass-v3",c.onBeforeCompile=u=>{Object.assign(u.uniforms,t,{wear:e}),u.fragmentShader=xy+u.fragmentShader.replace("#include <map_fragment>",`{
      ${l?yy:vy}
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
      ${l?"":"if(stageTwo>.5)roughnessFactor=mix(roughnessFactor,.39,wet);"}`)}}const i=[];for(let c=0;c<96;c++){const l=c*Math.PI/48;i.push(new L(32*Math.sin(l),.065,34+30*Math.cos(l)))}const r=new Fo(new tl(i,!0),576,.072,8,!0),o=Fa(256,64,c=>{c.fillStyle="#fffbea",c.fillRect(0,0,256,64),c.fillStyle="#156453",c.fillRect(0,0,22,64),c.fillRect(29,0,6,64),c.strokeStyle="#492d1640",c.lineWidth=2;for(let l=-48;l<256;l+=8)c.beginPath(),c.moveTo(l,0),c.lineTo(l+48,64),c.stroke()});o.colorSpace=Mt,o.repeat.x=96;const a=new je(r,new xt({color:16775130,roughness:.91,map:o}));return a.receiveShadow=!0,s.add(a),{enhance:n,weather:c=>Object.assign(t,c),setWear(c){e.value=Math.min(1,Math.sqrt(c/600))}}}function by(s){let e=1892;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function n(r,o,a,c,l,u){const h=document.createElement("canvas");h.width=r,h.height=o;const f=h.getContext("2d");u(f);const d=f.getImageData(0,0,r,o);for(let g=0;g<d.data.length;g+=4){const m=24*(t()-.5);for(let x=0;x<3;x++)d.data[g+x]+=m}f.putImageData(d,0,0);const p=new Vn(h);p.colorSpace=Mt,p.anisotropy=8;const _=new je(new en(a,c),new xt({map:p,roughness:.97}));_.rotation.x=-Math.PI/2,a!==c&&_.rotateOnWorldAxis(new L(0,1,0),Math.PI/2),_.position.set(0,l,32),_.receiveShadow=!0,s.add(_)}const i=new je(new en(420,420),new xt({color:5539138}));i.rotation.x=-Math.PI/2,i.position.y=-.11,s.add(i),n(1536,1536,96,96,-.009,r=>{r.fillStyle="#579745",r.fillRect(0,0,1536,1536);for(let o=0;o<24;o++)r.fillStyle="#d0eb7336",r.fillRect(o*128+32,0,64,1536),r.fillStyle="#fff79813",r.fillRect(0,o*128,1536,64);for(let o=0;o<5e4;o++)r.fillStyle=o%2?"#b1cb662b":"#144e2824",r.fillRect(t()*1536,t()*1536,.7,1+t()*3);for(let o=0;o<7;o++)r.beginPath(),r.ellipse(768,800,497-o*10,465-o*10,0,0,2*Math.PI),r.lineWidth=o===0?4:10,r.strokeStyle=o===0?"#fbf3cb":"#163f2226",r.stroke();r.save(),r.translate(768,768),r.rotate(-Math.PI/2),r.translate(-768,-768),r.fillStyle="#c4ab5266",r.fillRect(566,680,404,176);for(const o of[685,799])r.fillStyle="#ffe8a634",r.fillRect(583,o,370,52);r.beginPath(),r.ellipse(768,768,383,273,0,0,2*Math.PI),r.setLineDash([4,19]),r.lineWidth=2,r.strokeStyle="#fffbe8d9",r.stroke(),r.restore()}),n(2048,320,23,3.6,.028,r=>{r.fillStyle="#ddb678",r.fillRect(0,0,2048,320);for(let o=0;o<18e3;o++)r.fillStyle=o%2?"#8c59341c":"#fff4b834",r.fillRect(t()*2048,t()*320,t()*10,t()*2);for(const o of[0,1]){r.save(),o&&(r.translate(2048,320),r.rotate(Math.PI));for(let a=0;a<1100;a++){const c=199+(t()+t()-1)*158,l=160+(t()+t()-1)*143;r.fillStyle=a%3?"#89553221":"#fff3bb1e",r.beginPath(),r.ellipse(c,l,2+t()*11,t()*4,t()-.5,0,7),r.fill()}r.fillStyle="#fffbee",r.fillRect(229,0,7,320),r.fillRect(131,43,6,234);for(const a of[43,271])r.fillRect(0,a,235,5);for(let a=0;a<13;a++){let c=t()*780,l=t()*320;r.strokeStyle="#77512c77",r.lineWidth=.9,r.beginPath(),r.moveTo(c,l);for(let u=0;u<7;u++)r.lineTo(c+=t()*9,l+=t()*15-7);r.stroke()}r.restore()}})}function Sy(){const s=new st,e=[];by(s);for(let n=0;n<96;n++){const i=n*Math.PI/48;e.push(new At(2.13,.1,.1).rotateY(i).translate(32*Math.sin(i),.06,34+30*Math.cos(i)))}const t=new je(Nt(e),new xt({color:16773068,roughness:.78}));return t.receiveShadow=t.castShadow=!0,s.add(t),s}function Ey(s){const e=new st;s.add(e);let t;const n=My(e),i=new je(new en(420,420),new xt({color:5539138}));i.rotation.x=-Math.PI/2,i.position.y=-.11,e.add(i);for(const[r,o,a,c]of[[96,96,-.009,!1],[23,3.6,.028,!0]]){const l=new xt({roughness:.97});n.enhance(l,c);const u=new je(new en(r,o),l);u.rotation.x=-Math.PI/2,c&&u.rotateOnWorldAxis(new L(0,1,0),Math.PI/2),u.position.set(0,a,32),u.receiveShadow=!0,e.add(u)}return{...n,select(r){!r&&!t&&(t=Sy(),s.add(t)),t&&(t.visible=!r),e.visible=r}}}function wy(s,e,t,n,i,r){for(const y of[-4.56,4.56]){for(let w=0;w<15;w++)e(w%3===0?15191703:13483173,y,.065+w*.134,3.31-w*.414,1.15,.137,.415);for(let w=0;w<6;w++)e(2111819,y+.54,.48+w*.399,3.32-1.24*w,.048,.89,.048);e(1461312,y+.54,1.884,.22,.068,.067,6.55).rotation.x=.312}for(const y of[-1,1]){const w=y*16;e(16773068,w,5,71,9,8,5),e(11553335,w,9.5,71,10,.57,6);for(let A=-2;A<=2;A++)e(2111819,w+A*1.57,6.8,68.44,1.27,2.69,.11),e(16773068,w+A*1.57,6.8,68.35,.073,2.69,.1),e(16773068,w+A*1.57,7,68.34,1.28,.073,.13)}e(16773068,0,5,71,23,9,6),e(11553335,0,9.9,71,24,.77,7),e(1461312,0,10.9,71,6,1.33,5),e(16773068,0,12.65,71,4,2.54,3),e(11553335,0,14.1,71,4.62,.43,3.61);for(let y=-11;y<=11;y+=2)e(1461312,y,6.43,67.82,1.61,4.8,.23),e(16773068,y-.83,6.4,67.41,.22,5.4,.34);e(16773068,0,4.2,67,23.5,.35,2.47),e(1461312,0,5.12,66.05,23.5,.08,.11);for(let y=-30;y<=30;y++)e(16773068,y*.38,4.69,66.05,.11,.85,.11);for(let y=-10;y<=10;y++){const w=y*1.9;e(y%2?9518893:10570550,w,2.03,67.79,1.9,4.03,.4),e(1461312,w,2.32,67.53,1.28,2.87,.12),e(16773068,w,3.77,67.41,1.54,.13,.24),e(16773068,w,2.32,67.43,.084,2.87,.09),e(16773068,w,2.91,67.43,1.3,.08,.09),e(16773068,w+.91,2.26,67.49,.17,3.64,.24)}for(const y of[-1,1]){for(let w=0;w<5;w++)e(w%2?11553335:9778979,y*16,9.93+w*.29,71,9.7-w*1.39,.32,5.6-w*.88);for(let w=0;w<3;w++)e(16773068,y*(6.95+w*1.93),6.63,67.59,.074,4.12,.13);e(1461312,y*15.95,4.24,67.6,9.25,.26,1.92)}for(let y=0;y<5;y++)e(11553335,0,14.4+y*.27,71,4.6-y*.8,.31,3.65-y*.61);e(2111819,0,12.67,69.39,2.34,2.34,.24,r),e(16773068,0,12.67,69.25,2.06,2.06,.16,r);for(let y=0;y<12;y++){const w=y*Math.PI/6;e(2111819,.86*Math.sin(w),12.67+.86*Math.cos(w),69.14,.071,.164,.054).rotation.z=-w}const u=n(s,0,12.67,69.075),h=n(s,0,12.67,69.006);i(u,2111819,0,.27,0,.134,.64,.045),i(h,2111819,0,.38,0,.085,.88,.046),i(h,11553335,0,0,-.04,.2,.2,.085,r);function f(y){const w=660+y;u.rotation.z=w*Math.PI/360,h.rotation.z=w*Math.PI/30}f(-2);const d=t("RIVERSIDE   •   1892",0,9.35,67.36,15,1.14);d.rotation.y=Math.PI;for(const[y,w]of["SILLY MID ODDS","MIND THE GULLS","BEEFY’S","THE TWELFTH MAN","HOWZAT!","FINE LEG"].entries()){const A=(y-2.5)*.32,M=t(w,36.4*Math.sin(A),1.15,34+36.4*Math.cos(A),10.8,1.56,["#983933","#204b66","#166057"][y%3]);M.rotation.y=A+Math.PI}const p=document.createElement("canvas");p.width=1024,p.height=384;const _=new Vn(p);_.colorSpace=Mt,_.anisotropy=4;const g=new je(new en(11,4.125),new Qt({map:_}));g.position.set(0,6.69,66.66),g.rotation.y=Math.PI,s.add(g);const m=p.getContext("2d");let x="";function b(y,w=""){const A=y?y.team.toUpperCase()+"   "+y.runs+" – "+y.wickets:"HOWZAT!",M=y?"OVERS  "+Math.floor(y.balls/6)+"."+y.balls%6+"     "+(y.target?"TARGET  "+y.target:"FIRST INNINGS"):"JB & MIKE AT THE CRICKET";x!==A+M+w&&(x=A+M+w,m.fillStyle="#0e312a",m.fillRect(0,0,1024,384),m.strokeStyle="#f3c764",m.lineWidth=7,m.strokeRect(10,10,1004,364),m.textAlign="center",m.fillStyle="#fffbdd",m.font="bold 105px Georgia",m.fillText(A,512,w?139:181,953),m.fillStyle="#ffd072",m.font="bold 54px monospace",m.fillText(M,512,w?230:300,931),w&&(m.fillStyle="#a9f6da",m.fillText(w.toUpperCase(),512,323,930)),_.needsUpdate=!0)}b();const v=[];for(let y=0;y<7;y++){const w=n(s,y*23-66,14+y%3*3,85);for(let A=-2;A<=2;A++)i(w,16777215,A*3.43,1.3*Math.cos(A),0,8,5.5-Math.abs(A),5,r);v.push(w)}const E=i(s,11553335,1.44,16.83,71,2.94,1.43,.055);return e(2111819,0,16.34,71,.092,2.8,.092),{label:d,score:b,clock:f,showBackdrop(y){E.visible=y;for(const w of v)w.visible=y},animate(y){v.forEach((w,A)=>w.position.x=(A*23+y*.37)%161-80),E.rotation.x=.15*Math.sin(y*3)}}}function Ty(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"white"),t.addColorStop(.48,"rgba(255,255,255,.48)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Vn(s)}function Ay(s,e){const t=s.material,n=t.clone();n.color.setHex(13635875),n.emissive.setHex(6619147),n.roughness=.32;const i=new xt({color:16772561,roughness:.69}),r=[];for(const a of[-1,1]){r.push(new Ls(.499,.012,6,40).translate(0,0,a*.038));for(let c=0;c<32;c++){const l=c*Math.PI/16;r.push(new At(.017,.024,.067).rotateX(a*.48).translate(.493,0,a*.083).rotateZ(l))}}const o=new je(Nt(r),i);return o.rotation.copy(e.rotation),s.add(o),a=>{s.material=a?n:t,o.visible=a,e.visible=!a}}function Ry(s,e){const t=new xt({color:15910532,roughness:.59}),n=new xt({color:479303}),i=[],r=new Ft(.029,.031,.824,10),o=Nt([.27,.63,.73].map(l=>new Ft(.032,.032,l===.27?.28:.04,10).translate(0,l,0)));for(const l of[-10,10])for(const u of[-.13,0,.13]){const h=new st;h.position.set(l,.03,32+u);const f=new je(r,t);f.position.y=.412,f.castShadow=!0;const d=new je(o,n);h.add(f,d),s.add(h),l===10&&i.push(h)}const a=new qi([[0,-.5],[.132,-.5],[.132,-.3],[.22,-.26],[.22,.26],[.132,.3],[.132,.5],[0,.5]].map(([l,u])=>new be(l,u)),12);a.rotateX(Math.PI/2).scale(.157,.157,.165);const c=e.map(()=>{const l=new je(a,t);return s.add(l),l});return l=>{const u=l>0&&l<.58?.16*Math.sin(31*l)*Math.exp(-6*l):0;for(let h=0;h<3;h++)i[h].rotation.z=-u*(h===1?1:.42);for(let h=0;h<c.length;h++)c[h].position.copy(e[h].position),c[h].quaternion.copy(e[h].quaternion)}}function Cy(s,e,t,n,i){const r=new st;s.add(r);const o=Ay(e,t),a=Ry(r,n),c=Ty(),l=new je(new en,new Qt({map:c,color:3151886,transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,r.add(l);function u(x){const b=new Iu(new Zc({map:c,color:x,transparent:!0,depthWrite:!1}));return r.add(b),b}const h=u(16768673),f=u(16773052),d=new Is(new Uo(.019,0),new Qt({color:14265452}),10);d.frustumCulled=!1,r.add(d);const p=new at,_=ze.lerp(i.x,8.8,.75);function g(x,b,v,E,y,w){a(y?x-w:0);const A=b!=="waiting"&&x>=2,M=e.position;if(l.visible=A&&e.visible&&M.y<4.5&&x<6.94,l.visible){const D=Math.abs(M.x)<11.5&&Math.abs(M.z-32)<1.8;l.position.set(M.x,D?.036:.005,M.z),l.scale.setScalar(.43+M.y*.25),l.material.opacity=.68/(1+M.y)}const S=(x-3.05)/.48;if(h.visible=d.visible=A&&S>=0&&S<1,h.visible){const D=ze.lerp(i.z,32+v,.75);h.position.set(_+.27*S,.11+S*.24,D),h.scale.set(.33+1.08*S,.2+.51*S,1),h.material.opacity=.7*(1-S)**2;for(let F=0;F<10;F++){const G=F*2.4;p.position.set(_+(.33+.39*Math.cos(G))*S,.064+(1+F%4*.33)*S*(1-S),D+.47*Math.sin(G)*S),p.scale.setScalar(1.6*(1-S)),p.updateMatrix(),d.setMatrixAt(F,p.matrix)}d.instanceMatrix.needsUpdate=!0}const R=(x-3.4)/.21;f.visible=A&&!E&&R>=0&&R<1,f.visible&&(f.position.set(8.8,.5,32),f.scale.setScalar(.45+R*.56),f.material.opacity=.85*(1-R)**2)}function m(x){r.visible=x,o(x);for(const b of n)b.visible=!x}return g(0,"waiting",0,!0,!1,0),{update:g,select:m}}function Yy(s){return s.find(e=>e.role==="batter")??s[0]}function Ky(s,e,t){const n=s.innings[e],i=n.xi,r=s.innings[1-e].xi,o=r.find(c=>c.role==="keeper")??r[0],a=r.find(c=>c!==o&&c.name===((t==null?void 0:t.bowler)??n.currentBowler))??r.find(c=>c!==o);return{striker:i.find(c=>c.name===(t==null?void 0:t.batter))??i[n.striker],partner:i.find(c=>c.name===(t==null?void 0:t.partner))??i[n.nonStriker],bowler:a,keeper:o,fielders:r.filter(c=>c!==a&&c!==o)}}const Py={England:"#304f88",Australia:"#356346",India:"#35458e","New Zealand":"#333842",Pakistan:"#35764e","South Africa":"#527b36","Sri Lanka":"#335fc3","West Indies":"#843752",Bangladesh:"#20835d",Afghanistan:"#2d71a9",Ireland:"#4d8251",Zimbabwe:"#b84241"},cu=["#eab28d","#cd946c","#b47c55","#956044","#754735","#59382d"];function Iy(s){let e=2166136261;for(const t of s.name)e=Math.imul(e^t.charCodeAt(0),16777619);return{cap:Py[s.nation],skin:cu[(e>>>0)%cu.length]}}const On=16775139,Un=1583937,Oa=16102979,Ly=new L(0,1,0),Fc=new Pn(.5,16,10),yi=new At,ms=new xt({vertexColors:!0,roughness:.76}),gi=(...s)=>new L(...s);function on(s,e,t=ms){const n=[];function i(o,a,c,l,u,h,f,d=Fc,p=0){const _=d.clone().scale(u,h,f).rotateZ(p).translate(a,c,l);_.deleteAttribute("uv");const g=new Float32Array(3*_.attributes.position.count),m=new Ie(o);for(let x=0;x<g.length;x+=3)m.toArray(g,x);_.setAttribute("color",new Ct(g,3)),n.push(_)}e(i);const r=new je(Nt(n),t);return r.castShadow=r.receiveShadow=!0,s.add(r),r}function $s(s,e,t){s.position.lerpVectors(e,t,.5),s.scale.y=e.distanceTo(t)+.085,s.quaternion.setFromUnitVectors(Ly,gi().subVectors(t,e).normalize())}function Dy(s){return on(s,t=>{t(2252887,0,.016,0,.061,.481,.061,new Ft(.5,.5,1,12));for(let n=0;n<9;n++)t(On,0,.141+n*.012,0,.064,.005,.064,new Ft(.5,.5,1,12));t(16241814,0,-.545,0,.194,.699,.091,yi),t(16769704,0,-.192,0,.194,.128,.092),t(14194254,0,-.528,-.047,.077,.68,.076);for(const n of[-1,1])t(12139823,0,-.341,n*.047,.158,.214,.005,yi),t(On,0,-.357,n*.051,.162,.036,.005,yi,.36);t(1657929,0,-.896,0,.196,.025,.093,yi)})}const Ba=[18,5,22,12,2,15,8,0,6,16,11,21,19,9];function Ny(s,e,t,n){const i=e<2,r=e===3,o=e===4,a=new st;s.add(a),a.position.set(t,0,n);const c=a.position.clone(),l=new st;a.add(l);const u=ms.clone(),h=ms.clone(),f=o?"umpire":i?"helmet":"cap";let d="",p=Ba[e],_,g;function m(A){const M=l.children[0];M&&(l.remove(M),M.geometry.dispose());const S=Jx(p,_,g,A);S.castShadow=S.receiveShadow=!0,S.scale.setScalar(.897),l.add(S)}function x(A){const M=A?A.nation+"-"+A.name:"preview";if(M===d)return;d=M;const S=A?Iy(A):{cap:o?On:i?2573694:2318405,skin:[14259302,9852725,15051377,9983800,13142361][e%5]};if(A){let R=0;for(const D of A.name)R=31*R+D.charCodeAt(0)>>>0;p=Ba[R%Ba.length]}_=new Ie(S.skin),g=new Ie(S.cap),h.color.copy(_),u.color.copy(g),m(f)}x();const b=new st;a.add(b),on(b,A=>{const M=[[.186,-.06],[.228,.028],[.214,.21],[.272,.451],[.254,.512],[.107,.59]];A(16777215,0,0,0,1,1,.765,new qi(M.map(S=>new be(...S)),24))},u),on(b,A=>{A(Un,0,.006,0,.466,.077,.368),A(Oa,0,.005,.184,.085,.052,.012,yi);for(const M of[-1,1])A(o?Un:On,M*.077,.52,.142,.092,.165,.057,Fc,-M*.62),A(o?Un:Oa,M*.214,.504,0,.143,.058,.28,Fc,-M*.31);for(let M=0;M<3;M++)A(o?Un:On,0,.451-M*.042,.214-M*.009,.02,.02,.018);A(o?Un:Oa,-.128,.39,.17,.077,.091,.032),A(On,-.128,.402,.19,.044,.015,.007,yi)}),on(b,A=>A(16777215,0,.595,0,.191,.208,.184),h);const v=i?Dy(a):null,E=[-1,1].map(A=>{const M=on(a,P=>P(16777215,0,0,0,.187,1,.19),u),S=on(a,P=>P(16777215,0,0,0,.135,1,.139),h),R=on(a,P=>{const $=r?.211:.146;if(P(16777215,0,0,0,$,.161,.144),P(16777215,-.056*A,.026,.049,.061,.104,.071),i||r){for(let H=-1.5;H<=1.5;H++)P(On,H*$*.22,.003,.048,.049,.148,.067);P(Un,0,.057,0,$*1.07,.049,.149)}},i||r?ms:h),D=o&&A===1?on(a,P=>P(16777215,0,.097,0,.053,.173,.055),h):null,F=i?on(a,P=>P(16777215,0,0,0,.142,.168,.14),h):null;F&&(F.visible=!1);const G=on(a,P=>P(o?Un:16777215,0,0,0,.216,1,.238),o?ms:u),O=on(a,P=>P(o?Un:16777215,0,0,0,.19,1,.207),o?ms:u),U=i||r?on(a,P=>{P(On,0,0,.091,.231,1,.136);for(let $=-2;$<=2;$++)P(15196108,$*.04,0,.15,.032,.86,.031);P(On,0,.319,.114,.237,.302,.119),P(Un,0,.312,.176,.082,.061,.016,yi)}):null,Y=on(a,P=>{P(On,0,.105,.04,.213,.188,.39),P(Un,0,.046,.05,.214,.063,.389);for(let $=0;$<3;$++)P(12174030,0,.185-$*.008,.06+.029*$,.091,.012,.02,yi)});return{s:A,upper:M,lower:S,glove:R,finger:D,bare:F,leg:G,shin:O,pad:U,shoe:Y}});function y({height:A=.924,lean:M=0,turn:S=0,nod:R=0,stride:D=0,spread:F=.148,grip:G,reach:O,step:U=0,point:Y=!1}={}){b.position.y=A,b.rotation.x=M,l.position.set(0,A+.828*Math.cos(M),.828*Math.sin(M)),l.rotation.set(R,S,0),v&&G&&(v.position.copy(G.p),v.rotation.set(G.x,0,G.z,"ZXY"));for(const{s:P,leg:$,shin:H,shoe:J,pad:k,upper:te,lower:ae,glove:ue,finger:K,bare:B}of E){const de=gi(.112*P,A,0),re=gi(P*F,.122+Math.max(0,P*U)*.26,P*D),q=gi().lerpVectors(de,re,.49);q.z+=Math.sqrt(Math.max(.002,.409**2-de.distanceToSquared(re)*.25)),q.x+=P*(.925-A)*.38,$s($,de,q),$s(H,q,re),J.position.set(re.x,re.y-.122,re.z),J.rotation.y=P*.15,k&&($s(k,re,q),k.visible=!!G||r);const ce=gi(.253*P,A+.48*Math.cos(M),.48*Math.sin(M)),we=G?gi(0,P*.086,0).applyQuaternion(v.quaternion).add(v.position):O?O(P):gi(.293*P,A-.094,.177),N=gi().lerpVectors(ce,we,.49),xe=Math.sqrt(Math.max(0,.338**2-.25*we.distanceToSquared(ce)));N.x+=P*xe*.56,N.z-=xe*.54,N.y-=xe*.54,$s(te,ce,N),$s(ae,N,we),ue.position.copy(we),B&&B.position.copy(we),K&&(K.visible=we.y>1.92&&Y,K.position.copy(we)),G?ue.quaternion.copy(v.quaternion):ue.rotation.set(0,0,0)}}y();function w(A){v&&(v.visible=!A,m(A?"cap":f));for(const{bare:M,glove:S}of E)M&&(M.visible=A,S.visible=!A);y()}return{g:a,home:c,stance:y,dress:x,ceremony:w}}const Uy=[[9.37,32.22],[-9,33.48],[-17,32.54],[11.68,32],[-11.5,33.5],[13,24],[-5,22],[5,15],[1,47],[-17,39],[20,45],[-21,16],[21,28],[8,54]],tt=(...s)=>new L(...s),Wt=(s,e,t)=>Math.min(1,Math.max(0,(s-e)/(t-e))),ht=(s,e,t)=>ze.smoothstep(s,e,t),mo=(s,e,t)=>Math.exp(-(((s-e)/t)**2)),ar=(s,e)=>({stride:.312*Math.sin(s)*e,step:Math.cos(s)*e,height:.919-.035*e*Math.abs(Math.cos(s)),lean:.14*e,reach:t=>tt(.308*t,1.01+.086*t*Math.cos(s)*e,.123-.42*t*Math.sin(s)*e)});function Fy(s,e,t,n,i){i&&(s=3.4+(s-3.4)*3.54/2.72);const{g:r,home:o,stance:a}=e,c=n?tt(15,0,20):tt(3,0,18),l=ht(s,3.48,5.13),u=tt(i?10:11.68,0,32),h=Math.atan2(u.x-c.x,u.z-c.z),f=mo(s,5.13,.225),d=ht(s,5.13,5.68),p=ht(s,5.68,5.95),_=tt(.191,.206,.577).lerp(tt(.32,1.91,-.219),d).lerp(tt(.255,1.62,.545),p),g=tt(.191,.206,.577).applyAxisAngle(tt(0,1,0),h).add(c),m=tt(.255,1.62,.545).applyAxisAngle(tt(0,1,0),h).add(c);r.position.lerp(c,l),r.rotation.y=Math.atan2(8.8-o.x,32-o.z)*(1-l)+h*l;const x=ar(s*13,Math.sin(l*Math.PI)),b=ht(s,4.76,5.13)*(1-ht(s,5.95,6.54));if(a({...x,height:x.height-.365*f,lean:.12+.685*f,nod:.32*f,reach:v=>x.reach(v).lerp(v===1?_:tt(-.3,1.14,.401),b)}),s<5.13){const v=Wt(s,3.4,5.13);t.position.set(8.8,.5,32).lerp(g,v),t.position.y+=2.3*v*(1-v)}else if(s<5.95)t.position.copy(_).applyQuaternion(r.quaternion).add(r.position);else{const v=Wt(s,5.95,6.94);if(t.position.copy(m).lerp(i?tt(10,.78,32):tt(11.68-.492*Math.sin(h),1.12,32-.492*Math.cos(h)),v),t.position.y+=3*v*(1-v),i&&s>6.94){const E=Wt(s,6.94,7.92);t.position.add(tt(.65*E,-.63*E+.19*Math.sin(E*Math.PI),.66*E))}}return h-Math.PI}function Oy(s,e,t){const{g:n,home:i,stance:r}=e,o=i.x>9?1:-1,a=tt(i.x+o*2.05,0,i.z+1.4),c=Math.atan2(o,.5),l=ht(s,4.21,5.08),u=ht(s,5.57,6.82),h=l*(1-u),f=ht(s,3.46,4.62),d=1.1*ht(s,4.62,5.47),p=(x,b,v)=>{n.rotation.set(x,c,0,"YXZ"),n.position.copy(i).lerp(a,f),n.position.x+=Math.sin(c)*b,n.position.z+=Math.cos(c)*b,n.position.y=v},_=.14*h+.3*Math.sin(Math.PI*l);p(1.37*h,d,_);const g=ar(s*14,Math.sin(Math.PI*f)),m=tt(0,2.016,.176);if(r({...g,lean:.08*(1-h),nod:-.55*h,reach:x=>g.reach(x).lerp(m.clone().add(tt(.081*x,0,0)),ht(s,4.15,4.98))}),s>=5.08)t.position.copy(m).applyQuaternion(n.quaternion).add(n.position);else{const x=1.1*ht(5.08,4.62,5.47),b=m.applyEuler(new vn(1.37,c,0,"YXZ")).add(a);b.add(tt(Math.sin(c)*x,.14,Math.cos(c)*x));const v=Wt(s,3.4,5.08);t.position.set(8.8,.5,32).lerp(b,v),t.position.y+=5.4*v*(1-v)}}function By(s,e,t,n,i){const r=tt(-2+31*Math.sin(n),t?1.85:.156,32+i*33*Math.cos(n)),o=t?e:1.32*e-.32*e*e;if(s.position.set(8.8,.5,32).lerp(r,o),t)s.position.y+=28*e*(1-e);else{const a=e*3.6,c=a%1;s.position.y=.156+.344*Math.max(0,1-a)+2.7*c*(1-c)*Math.pow(.35,Math.floor(a))}}function ky(s,e,t){const n=Uy.map(([g,m],x)=>Ny(s,x,g,m)),[,,i,r,o]=n,a=e(s,11736356,0,0,0,.156,.156,.156,t),c=e(a,16772307,0,0,0,1,1,1,new Ls(.5,.023,6,24));c.rotation.y=1.2;const l=[-1,1].map(g=>e(s,16036943,10,.865,32+g*.072,.048,.042,.165)),u=g=>{const m=ht(g,1.12,2.81)*2*Math.PI;return tt(.28,1.43-.67*Math.cos(m),-.67*Math.sin(m))},h=u(2),f=tt(-10.25+h.z,h.y,32.54-h.x),d=Cy(s,a,c,l,f);let p;function _(g,m,x){if(x&&p!==x){p=x;const xe=x.lineup;[xe.striker,xe.partner,xe.bowler,xe.keeper,null,...xe.fielders].forEach((Ee,Se)=>{Ee&&n[Se].dress(Ee)})}const b=(x==null?void 0:x.dismissal)==="caught",v=(x==null?void 0:x.dismissal)==="run out",E=m==="wicket",y=E&&!b&&!v,w=y||m==="dot",A=m==="six",M=(x==null?void 0:x.cue)??(E?3.5:5.93),S=E?ht(g,M,M+.46):0,R=m==="dot"?-.383:0,D=m==="run"?(x==null?void 0:x.runs)||1:0,F=x!=null&&x.defender?x.defender===5:(x==null?void 0:x.shot)==="cut",G=(D||v||b)&&g>=3.4?F?5:7:-1;let O=0;const U=Wt(g,3.68,6.82)*D,Y=v?.35*ht(g,3.62,4.88)-.32*ht(g,5,6.85):1-Math.abs(1-U%2),P=v?g>3.62:!!D&&U>0,$=v?Math.sin(Math.PI*Wt(g,3.62,6.8)):P?Math.min(1,Math.abs(Math.sin(Math.PI*U))*4):0;for(const{g:xe,home:Ee}of n)xe.position.copy(Ee),xe.rotation.set(0,Math.PI,0);const H=Wt(g,0,2),J=Wt(g,2,3.3);i.g.position.x=-17+6.75*H+2.1*J*(2-J),i.g.rotation.y=Math.PI/2;const k=ar(g*13.2,m==="waiting"?0:1-ht(g,2.1,3.24)),te=ht(g,1.02,1.39)*(1-ht(g,2.53,3.13)),ae=u(g),ue=k.reach(1).lerp(ae,te);if(i.stance({...k,lean:.11+.24*mo(g,2.33,.28),turn:-.07,reach:xe=>xe===1?ue:k.reach(xe).lerp(tt(-.29,1.03+.92*mo(g,1.48,.25),.26),te)}),S&&(i.g.rotation.y+=.63*S,i.stance({nod:-.22*S,reach:xe=>tt(.35*xe,.92+1.1*S,.12)})),g<=2)a.position.copy(ue).applyQuaternion(i.g.quaternion).add(i.g.position);else if(g<3.4){const xe=Wt(g,2,3.4);a.position.set(ze.lerp(f.x,8.8,xe),xe<.75?f.y-(f.y-.113)*(xe/.75)**2:.113+1.55*(xe-.75),ze.lerp(f.z,32+R,xe))}else{const xe=Wt(g,3.4,6);if(w){const Ee=Wt(g,3.4,E?3.5:3.65);if(a.position.set(8.8+(E?1.2:2.36)*Ee,.5+.18*Ee,32+R),E){const Se=Wt(g,3.5,4.48);a.position.add(tt(-.79*Se,-.565*Se+.36*Math.abs(Math.sin(Se*6.28))*(1-Se),.71*Se))}}else G>=0?b?Oy(g,n[G],a):O=Fy(g,n[G],a,F,v):By(a,xe,A,(x==null?void 0:x.angle)??0,(x==null?void 0:x.hand)??-1)}a.visible=m!=="waiting"&&!(m==="dot"&&g>3.65)&&!(A&&g>6),a.rotation.x=g*18,l.forEach((xe,Ee)=>{const Se=y||v?Wt(g,M,M+.73):0;xe.position.set(10+(1+Ee*.35)*Se,.865+4.8*Se*(1-Se)-.806*Se,32+(Ee?1:-1)*(.072+Se*.64)),xe.rotation.set(3*Math.PI*Se,Math.PI*Se,0)}),d.update(g,m,R,w,y||v,M);const K=mo(g,3.01,.27),B=ht(g,3.36,A?3.86:3.74)*(1-ht(g,4.06,5.31)),de=ht(g,3.34,3.46),re=ht(g,3.53,3.91)*(D||v?1:0);for(let xe=0;xe<2;xe++){const{g:Ee,home:Se,stance:Ae}=n[xe];let rt=v?ht(g,4.8,5.16):0;for(let Ce=1;Ce<D;Ce++)rt+=ht(U,Ce-.085,Ce+.085);const Z=(xe?1:-1)*Math.PI/2+rt*Math.PI;Ee.position.x=ze.lerp(Se.x,-Se.x,Y),Ee.position.z=Se.z-(xe?0:.99)*Math.min(1,Y*4),Ee.rotation.y=P?Z:xe?Math.PI/2:-Math.PI/2;const W=ar(v?g*14:U*31.42,$),le={p:tt(.293,1.045,.24),x:.47,z:.095};xe||(le.p.set(-.203-.049*B,1.014+.111*K+(w?.012:.36)*B,.432+.027*K+.099*B),le.x=-.206+1.21*K-(w?.26:A?2.25:1.66)*B,le.z=w?-.15*de:-.05-.25*B,w&&(le.p.x+=.42*de),((x==null?void 0:x.stroke)==="cut"||(x==null?void 0:x.stroke)==="pull")&&(le.z+=1.15*B,le.p.x+=.48*B,le.x+=.51*B),(x==null?void 0:x.stroke)==="sweep"&&(le.p.y-=.31*B,le.z-=.95*B),v&&(le.x-=.6*ht(g,5.85,6.4)),le.p.lerp(tt(.293,1.045,.24),re),le.x=ze.lerp(le.x,.47,re),le.z*=1-re),Ae({...W,grip:le,lean:xe?W.lean:.17+.091*K-.1*B,turn:xe?-.2:-.19+(.11-.55*de)*(1-re),nod:E?.37*S:A?-.5*B:.104,spread:xe?.144:.197})}const q=1-ht(g,3.67,4.41),ce=S;r.g.position.z+=R*ht(g,2.72,3.57);const we=D?ht(g,5.09,6.27):0;r.g.rotation.y=ze.lerp(-Math.PI/2,O,we),r.stance({height:.913-.263*q,lean:.51*q,spread:.234,nod:.139*q,reach:xe=>tt(xe*(.28-.186*q+.159*ce),.97-.29*q+1.04*ce,.193+.328*q).lerp(tt(xe*.091,1.12,.492),we)}),o.g.rotation.y=Math.PI/2;const N=ht(g,M,M+.38);o.stance({point:E,turn:-.19,reach:xe=>{const Ee=tt(.31*xe,.903,.176);return(A||E&&xe===1)&&Ee.lerp(tt(.312*xe,2.053,.114),N),m==="four"&&xe===1&&Ee.lerp(tt(.258+.518*Math.sin((g-4)*5),1.397,.39),N),Ee}});for(let xe=5;xe<n.length;xe++){if(xe===G)continue;const{g:Ee,stance:Se,home:Ae}=n[xe],Z=!!D||v||b||m==="four"?Math.sin(Math.PI*Wt(g,3.5,6.95))*(D?.28:1):0,W=a.position.x-Ae.x,le=a.position.z-Ae.z,Ce=Math.max(1,Math.hypot(W,le)),I=Math.min(Ce*.87,3.25)*Z;Ee.position.x+=W/Ce*I,Ee.position.z+=le/Ce*I,Ee.rotation.y=Math.atan2(W,le);const T=ar(g*12+xe,Z);if(ce&&(T.reach=V=>tt(V*.411,1+ce*(xe%2||V===1?.98:0),.154)),E){const V=Math.sin(Math.PI*Wt(g,M+xe%3*.07,M+.67));Ee.position.y=.28*V,Ee.rotation.y+=.44*ce*Math.sin(xe+g*5)}Se({...T,nod:A?-.52*B:0,lean:.16-.15*ce})}}return{players:n,red:a,update:_,detail:d}}function zy(s,e){const t=(H=s,J=0,k=0,te=0)=>{const ae=new st;return H.add(ae),ae.position.set(J,k,te),ae},n=t(),i=new Map,r=new Pn(.5,12,8),o=new At;function a(H,J,k,te,ae,ue,K,B,de=o){i.has(J)||i.set(J,new xt({color:J,roughness:.78}));const re=new je(de,i.get(J));return re.position.set(k,te,ae),re.scale.set(ue,K,B),re.castShadow=re.receiveShadow=!0,H.add(re),re}const c=(...H)=>a(n,...H),l=t();function u(...H){const J=c(...H);return J.userData.legacy=!0,J}const h=1068100,f=16170838,d=16773068,p=2508371,_=11033398;function g(H,J,k,te,ae,ue,K="#104c44"){const B=document.createElement("canvas");B.width=1024,B.height=Math.round(1024*ue/ae);const de=B.getContext("2d");de.fillStyle=K,de.fillRect(0,0,B.width,B.height),de.strokeStyle="#ecba62",de.lineWidth=5,de.strokeRect(9,9,1006,B.height-18),de.fillStyle="#fff4d5",de.font="900 "+B.height*.64+"px Georgia",de.textAlign="center",de.textBaseline="middle",de.fillText(H,512,B.height*.54,956);const re=new Vn(B);re.colorSpace=Mt,re.anisotropy=4;const q=new je(new en(ae,ue),new Qt({map:re}));return q.position.set(J,k,te),s.add(q),q}const m=[],x=[];let b=0;const v={rain:!1,result:null},E={id:0,kind:"waiting"},y=new L,w=Ey(s),A=t();for(const H of[-10,10]){for(const J of[-.13,0,.13])a(A,_,J,.44,32-H,.045,.82,.045);H<0&&c(f,0,.86,32-H,.38,.04,.055)}for(let H=0;H<96;H++){const J=H*Math.PI/48,k=Math.sin(J),te=Math.cos(J);if(!(te<-.88)){c(H%2?h:p,k*37,1,34+37*te,2.5,2,.4).rotation.y=J;for(let ae=0;ae<3;ae++)c(ae%2?4746616:6720659,k*(38+ae),2+ae*.65,34+(38+ae)*te,2.8,.68,1.2).rotation.y=J;for(let ae=0;ae<3;ae++)for(let ue=-1;ue<=1;ue++){const K=J+ue*.021,B=38+ae,de=2.72+ae*.65;te>.89&&ae>0||m.push([Math.sin(K)*B,de-.36,34+Math.cos(K)*B,K+Math.PI])}if(H%8===0){c(p,k*41,7,34+te*41,.19,13,.19),c(p,k*41,13,34+te*41,5,2,.5).rotation.y=J;for(let ae=-3;ae<=3;ae++)for(let ue=0;ue<2;ue++)c(d,k*40.68+te*ae*.66,12.6+ue*.8,34+te*40.68-k*ae*.66,.52,.52,.34,r)}u(_,k*44,3,34+44*te,.7,7,.7),u([4552008,7050053,3762247][H%3],k*44,7,34+44*te,6,5+3*Math.sin(H*76)**2,6,r)}}c(11969677,0,1.02,-6,40,2,6.8);for(let H=0;H<5;H++){const J=1.6-H*.4,k=-2+H*1.24;c(13878958,0,J-.26,k,39,.52,1.25);for(let te=-16;te<=16;te++){if(Math.abs(te)==4||H===4&&te===0)continue;const ae=(H===4&&Math.abs(te)===1?te*.5:te)*1.14;c(h,ae,J+.45,k,.94,.14,.75);for(let ue=0;ue<3;ue++)c(ue===2?3310451:2450775,ae,J+.65+ue*.18,k-.35,.97,.16,.1);for(const ue of[-1,1])c(p,ae+.37*ue,J+.235,k,.07,.47,.11);(te*17+H*7)%5===0||H===4&&Math.abs(te)<=1||m.push([ae,J+.53,k,0])}}my(c,g,r,u);const M=i.get(d).clone();M.emissive.set(16772551);for(const H of n.children)H.position.y>=12.6&&H.geometry===r&&H.material===i.get(d)&&(H.material=M);const S=wy(s,c,g,t,a,r),R=new Map,D=new Set;n.updateMatrixWorld();for(const H of n.children){const J=H.geometry.clone().applyMatrix4(H.matrixWorld),{x:k,y:te,z:ae}=H.position,K=k>23&&(te>4.5||Math.hypot(k,ae-34)>42)?"east":ae<5?"stand":ae<52?"pitch":"far",B=H.userData.legacy?l:n,de=B.id+K+H.material.uuid;R.has(de)||R.set(de,{mat:H.material,region:K,parent:B,geos:[]}),R.get(de).geos.push(J)}n.clear();for(const{mat:H,geos:J,region:k,parent:te}of R.values()){const ae=new je(Nt(J),H);ae.castShadow=k!=="far",ae.receiveShadow=k!=="far",te.add(ae),k==="east"&&D.add(ae)}const F=fy(s,e,S.label),G=ev(s,m,e),O=t(s,-32,0,32);O.rotation.y=Math.PI/2;const U=ky(O,a,r);function Y(H,J="six",k=H,te,ae=!1,ue=null){const K=H%8;b=["four","six","wicket"].includes(J)?Math.max(0,Math.min(1,(K-((te==null?void 0:te.cue)??3.7))*4,(7.24-K)*2)):0,S.animate(k),x.forEach(de=>de(k)),U.update(K,J,te),v.rain=ae,v.u=K,v.visible=U.red.visible,y.copy(U.red.position).applyQuaternion(O.quaternion).add(O.position),v.ballX=y.x,v.ballZ=y.z,v.ballY=y.y;const B=(te==null?void 0:te.cue)??(J==="wicket"?3.5:J==="dot"?3.65:5.93);E.id="tour-"+Math.floor(H/8),E.kind=J,v.result=J!=="waiting"&&K>=B?te||E:ue}function P(H){A.visible=!H,U.detail.select(H)}function $(H){l.visible=!H,S.showBackdrop(!H)}return{selectBackdrop:$,selectAction:P,venues:F,surface:w,crowdDetail:$x,square:O,update:Y,lights:H=>{M.emissiveIntensity=H*2,F.lights(H)},red:U.red,players:U.players,clock:S.clock,score:S.score,drawCrowd:(H,J)=>{for(const k of D)k.visible=e.position.x<40;G(H,b,v,J)}}}async function Hy(s,e){var de;document.title="HOWZAT! v3 • Riverside",document.onkeydown=document.oninput=document.onchange=null,document.body.innerHTML='<canvas id="park"></canvas><div id="tools"><b>HOWZAT!</b> <strong>RIVERSIDE</strong><select aria-label="Light" id="light"><option>Daylight</option><option>Evening</option></select><select aria-label="Quality" id="quality"><option>High</option><option>Balanced</option><option>Low</option></select><a href="./">Play match ↗</a></div><div id="nav"></div><div id="stats">Opening Riverside…</div><div id="story"></div>';const t=re=>document.getElementById(re),n=new tx({canvas:t("park"),antialias:!0}),i=new URLSearchParams(location.search),r=i.get("guideScene"),o=i.get("guideId"),a=r&&o?"riverside.guide."+o:null,c=r&&i.get("guideMotion")==="off";let l=!1;function u(){l||(l=!0,n.domElement.dataset.released="",n.setAnimationLoop(null),n.forceContextLoss(),n.dispose())}r&&(addEventListener("howzat-guide-release",u,{once:!0}),addEventListener("pagehide",u,{once:!0}));const h=new fp,f=new qt(41,1,.06,220),d=new iv(f,n.domElement);if(d.maxPolarAngle=Math.PI*.498,d.maxDistance=152,d.minDistance=1.8,d.enableDamping=!0,await ly(h),l)return;const p=zy(h,f),_=yx(h,p,t("light"),i,s===3);function g(){const re=t("quality").selectedIndex,q=re===0?2048:1024;_.resize(q);const ce=Eo.matches;n.shadowMap.enabled=re!==2&&(!ce||re===0),n.shadowMap.type=Bc;const we=ce?[2,1.5,1]:[1.6,1,.7];n.setPixelRatio(Math.min(devicePixelRatio,we[re])),n.setSize(innerWidth,innerHeight),f.aspect=innerWidth/innerHeight,f.updateProjectionMatrix()}const m=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1,x=t("quality");x.selectedIndex=m?1:0;try{const re=localStorage.getItem("riverside.quality");["0","1","2"].includes(re)&&(x.selectedIndex=Number(re))}catch{}addEventListener("resize",g),t("quality").onchange=()=>{if(!r)try{localStorage.setItem("riverside.quality",String(t("quality").selectedIndex))}catch{}g()},g();const b={Pitch:[4.8,7.6,61,0,1.1,36],Ground:[0,84,84,0,0,37],Stand:[0,8,19,0,3.9,-6],Mates:[-1.55,1.66,7.86,0,1.16,3],Pavilion:[0,10,34,0,7.5,69],...Object.fromEntries(["Twelfth Man","Beefy’s","Silly Mid Odds","Fine Leg"].map((re,q)=>{const ce=-12+8*q;return[re,[ce-.75,5.1,2.4,ce,4.45,-7.7]]})),Round:[0,1.58,8.33,0,1.58,3.4],Skies:[-4,3.65,54,3,6.3,22],Seat:[.22,1.51,3.82,0,2.1,35],Overhead:[0,84,34.01,0,0,34],Crease:[-3.29,1.62,25.84,.12,1.09,22.42],Bowler:[-5.38,1.97,37.85,.25,1.14,42.25]};s===3&&(t("stats").style.display="none");function v(re){const q=b[re];if(f.position.fromArray(q),d.target.fromArray(q,3),s===3?d.update():f.lookAt(d.target),s===3)for(const ce of t("nav").children)ce.classList.toggle("active",ce.getAttribute("aria-label")===re)}const E=["🏏","🏟️","🎟️","👬","🕰️","🍺","🍔","🎲","🚾"];for(const[re,q]of Object.keys(b).slice(0,9).entries()){const ce=document.createElement("button");ce.title=q,ce.setAttribute("aria-label",q),ce.textContent=E[re],t("nav").append(ce),ce.onclick=()=>v(q)}const y=(de=new URLSearchParams(location.search).get("view"))==null?void 0:de.toLowerCase();v(s===3?Object.keys(b).find(re=>re.toLowerCase()===y)||"Pitch":"Mates");const w=new df,A=ry()||{},[M,S,R]=await Promise.all([e[0],e[A.model==="studio"?1:3],e[2]].map(re=>w.loadAsync(re)));if(l)return;const D=[!0,!1].map((re,q)=>{const ce=Jv(h,A.style==="comic",re,{jb:M,mikeModel:S,pint:R});return oy(ce,+(A[re?"mh":"jh"]||100),A.glasses??"sun"),ce.group.scale.multiplyScalar(.49),ce.group.traverse(we=>{we.isMesh&&!we.material.transparent&&(we.castShadow=!0)}),ce.group.remove(ce.chair),ce});function F(re,q,ce,we,N,xe,Ee=0,Se="Automatic"){const Ae=D[re];iy(Ae,q,ce%xr[q],Se),Ae.group.position.set(we,N,xe),Ae.group.rotation.y=Ee}const G=new L;let O=0,U=performance.now(),Y=0,P=U;const $=tv(h,D),H=hx(h,D,p),J=Mx(_,H,n.domElement,i,r);if(r&&(document.documentElement.dataset.guideMotion=c?"off":"on"),s===3){J.mount(document.body);const re=document.createElement("select");re.setAttribute("aria-label","Pitch wear");for(const[q,ce]of[["Fresh",0],["50 overs",300],["100 overs",600]])re.add(new Option(q,ce));re.onchange=()=>p.surface.setWear(Number(re.value)),t("tools").append(re)}const k={compare:J,demo:r,demoSaveKey:a,weather:_,stalls:$,scene:h,camera:f,controls:d,pair:D,pose:F,world:p,view:v,el:t,stage:s,renderer:n},te=s>3?(await Pf(async()=>{const{opening:re}=await import("./opening-C28gRIBN.js");return{opening:re}},__vite__mapDeps([0,1]),import.meta.url)).opening(k):null,ae=document.createElement("dialog");ae.id="phoneRotate",ae.setAttribute("aria-labelledby","phoneRotateTitle"),ae.innerHTML='<strong id="phoneRotateTitle">Turn your phone sideways</strong><p>HOWZAT resumes in landscape.</p>',ae.addEventListener("cancel",re=>re.preventDefault()),document.body.append(ae);function ue(){var re;s<=3||(zh.matches?(ae.open||ae.showModal(),(re=k.audio)==null||re.music(!1)):ae.open&&ae.close())}zh.addEventListener("change",ue),ue(),document.addEventListener("visibilitychange",()=>{P=U=performance.now(),O=0});let K=0,B=!1;n.setAnimationLoop(re=>{if(!n.domElement.isConnected){n.setAnimationLoop(null);return}if(document.hidden||ae.open){P=U=re,O=0;return}const q=t("story").classList.contains("splash"),ce=B&&!q;B=q;const we=ce?0:Math.max(0,(re-P)/1e3),N=Math.min(.1,we);if(P=ce?performance.now():re,c||(Y+=N),q&&K>=2)return;if(k.day||$(null,Y),q)K++===0?v("Mates"):cf(f,0);else if(te)te(N,we);else{d.update(),p.update(Y,["six","wicket","four","dot","run"][Math.floor(Y/8)%5],Y,null,_.raining);for(let Ae=0;Ae<2;Ae++)F(Ae,y==="round"||Y%16<6?"Drinking":Y%16<10?"Talking":Y%16<13?"Laughing":"Idle",Y,(Ae-.5)*1.1,.015,3.35,(.5-Ae)*.57)}$.detail(f),p.drawCrowd(Y,x.selectedIndex),n.shadowMap.autoUpdate=!1;const xe=f.getWorldDirection(G).z>.68;for(const Ae of D)Ae.group.visible=!xe||f.position.distanceToSquared(Ae.group.position)<144;const Se=f.position.z>14||f.position.y>18?32:0;_.update(Y,Se,x.selectedIndex,f),H.time.value=Y,J.render(n,h,f),O++,re-U>750&&(t("stats").textContent=Math.round(O*1e3/(re-U))+" fps   ·   "+n.info.render.calls+" draws   ·   "+Math.round(n.info.render.triangles/1e3)+"k triangles",U=re,O=0)})}const Co=document.createElement("main");Co.innerHTML='<h1>HOWZAT!</h1><p></p><button type="button">Reload game</button>';Co.querySelector("button").onclick=()=>location.reload();function Vy(s){Co.querySelector("p").textContent=s,document.body.replaceChildren(Co)}function xf(s){const e=new URL(location.href),t=Number(e.searchParams.get("retry"));if(Date.now()-t<6e4){Vy(s);return}e.searchParams.set("retry",Date.now()),location.replace(e)}let Po;function vf(){if(document.querySelector("#playGuide[open]")){Po=setTimeout(vf,1e3);return}xf("The game’s graphics stopped. Reload to return to the title screen.")}window.addEventListener("webglcontextlost",s=>{var e,t;(t=(e=s.target)==null?void 0:e.hasAttribute)!=null&&t.call(e,"data-released")||(clearTimeout(Po),Po=setTimeout(vf,3e3))},!0);window.addEventListener("webglcontextrestored",()=>clearTimeout(Po),!0);Hy(new URLSearchParams(location.search).has("tour")?3:6,[Tf,_l,Af,_l]).catch(s=>{console.error(s),xf("Riverside could not open. Check your connection, then reload the game.")});export{St as B,Ft as C,Sd as D,st as G,je as M,Pn as S,L as V,xt as a,ze as b,Yy as c,Eo as d,Ct as e,Qt as f,$t as g,Bu as h,At as i,ps as j,Ax as k,Tx as l,Wy as m,Rx as n,Gy as o,Ky as p,Ex as q,qy as r,Xy as s,jy as t};
