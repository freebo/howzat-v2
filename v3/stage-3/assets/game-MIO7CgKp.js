const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./opening-D581fHhU.js","./opening-Czcpmocz.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const pf=""+new URL("JB-CTPu6--1.glb",import.meta.url).href,al=""+new URL("MikeMatch-BrWFRKZH.glb",import.meta.url).href,mf=""+new URL("Pint-BUICrCBr.glb",import.meta.url).href,gf="modulepreload",_f=function(s,e){return new URL(s,e).href},cl={},xf=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));i=o(t.map(u=>{if(u=_f(u,n),u in cl)return;cl[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const g=a[_];if(g.href===u&&(!h||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":gf,h||(m.as="script"),m.crossOrigin="",m.href=u,l&&m.setAttribute("nonce",l),document.head.appendChild(m),h)return new Promise((_,g)=>{m.addEventListener("load",_),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rc="180",_s={ROTATE:0,DOLLY:1,PAN:2},fs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vf=0,ll=1,yf=2,Cc=1,Mf=2,Kn=3,ei=0,Ft=1,fn=2,gi=0,xs=1,Ia=2,hl=3,ul=4,bf=5,Ni=100,Sf=101,Ef=102,Tf=103,wf=104,Af=200,Rf=201,Cf=202,Pf=203,La=204,Da=205,If=206,Lf=207,Df=208,Nf=209,Uf=210,Ff=211,Of=212,Bf=213,kf=214,Na=0,Ua=1,Fa=2,Ms=3,Oa=4,Ba=5,ka=6,za=7,Jh=0,zf=1,Hf=2,_i=0,Vf=1,Gf=2,Wf=3,Xf=4,qf=5,Yf=6,jf=7,fl="attached",Kf="detached",Qh=300,bs=301,Ss=302,Ha=303,Va=304,To=306,xi=1e3,pi=1001,ho=1002,Wt=1003,eu=1004,Ys=1005,jt=1006,to=1007,Fn=1008,kn=1009,tu=1010,nu=1011,ir=1012,Pc=1013,Bi=1014,Tn=1015,pr=1016,Ic=1017,Lc=1018,sr=1020,iu=35902,su=35899,ru=1021,ou=1022,pn=1023,rr=1026,or=1027,mr=1028,Dc=1029,au=1030,Nc=1031,Uc=1033,no=33776,io=33777,so=33778,ro=33779,Ga=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,ja=37492,Ka=37496,Za=37808,$a=37809,Ja=37810,Qa=37811,ec=37812,tc=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,cc=37820,lc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,mc=36285,gc=36286,Zf=2200,$f=2201,Jf=2202,ar=2300,cr=2301,No=2302,ds=2400,ps=2401,uo=2402,Fc=2500,Qf=2501,ed=0,cu=1,_c=2,td=3200,nd=3201,Oc=0,id=1,di="",yt="srgb",Xt="srgb-linear",fo="linear",ut="srgb",Wi=7680,dl=519,sd=512,rd=513,od=514,lu=515,ad=516,cd=517,ld=518,hd=519,xc=35044,ud=35048,pl="300 es",On=2e3,po=2001;class vi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ml=1234567;const Ks=Math.PI/180,Es=180/Math.PI;function wn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[s&255]+Nt[s>>8&255]+Nt[s>>16&255]+Nt[s>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function Bc(s,e){return(s%e+e)%e}function fd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function dd(s,e,t){return s!==e?(t-s)/(e-s):0}function Zs(s,e,t){return(1-t)*s+t*e}function pd(s,e,t,n){return Zs(s,e,1-Math.exp(-t*n))}function md(s,e=1){return e-Math.abs(Bc(s,e*2)-e)}function gd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function _d(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function xd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function vd(s,e){return s+Math.random()*(e-s)}function yd(s){return s*(.5-Math.random())}function Md(s){s!==void 0&&(ml=s);let e=ml+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bd(s){return s*Ks}function Sd(s){return s*Es}function Ed(s){return(s&s-1)===0&&s!==0}function Td(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ad(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*m,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*m,a*l);break;case"ZYZ":s.set(c*m,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function En(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function lt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const He={DEG2RAD:Ks,RAD2DEG:Es,generateUUID:wn,clamp:Ye,euclideanModulo:Bc,mapLinear:fd,inverseLerp:dd,lerp:Zs,damp:pd,pingpong:md,smoothstep:gd,smootherstep:_d,randInt:xd,randFloat:vd,randFloatSpread:yd,seededRandom:Md,degToRad:bd,radToDeg:Sd,isPowerOfTwo:Ed,ceilPowerOfTwo:Td,floorPowerOfTwo:wd,setQuaternionFromProperEuler:Ad,normalize:lt,denormalize:En};class Me{constructor(e=0,t=0){Me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Lt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const f=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=_;return}if(h!==_||c!==f||l!==d||u!==m){let g=1-a;const p=c*f+l*d+u*m+h*_,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const T=Math.sqrt(b),y=Math.atan2(T,p*x);g=Math.sin(g*y)/T,a=Math.sin(a*y)/T}const v=a*x;if(c=c*g+f*v,l=l*g+d*v,u=u*g+m*v,h=h*g+_*v,g===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*d-l*f,e[t+1]=c*m+u*f+l*h-a*d,e[t+2]=l*m+u*d+a*f-c*h,e[t+3]=u*m-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Uo.copy(this).projectOnVector(e),this.sub(Uo)}reflect(e){return this.sub(Uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uo=new D,gl=new Lt;class je{constructor(e,t,n,i,r,o,a,c,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],_=i[0],g=i[3],p=i[6],x=i[1],b=i[4],v=i[7],T=i[2],y=i[5],E=i[8];return r[0]=o*_+a*x+c*T,r[3]=o*g+a*b+c*y,r[6]=o*p+a*v+c*E,r[1]=l*_+u*x+h*T,r[4]=l*g+u*b+h*y,r[7]=l*p+u*v+h*E,r[2]=f*_+d*x+m*T,r[5]=f*g+d*b+m*y,r[8]=f*p+d*v+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,m=t*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fo=new je;function hu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rd(){const s=lr("canvas");return s.style.display="block",s}const _l={};function hr(s){s in _l||(_l[s]=!0,console.warn(s))}function Cd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const xl=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vl=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pd(){const s={enabled:!0,workingColorSpace:Xt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===di?fo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Xt]:{primaries:e,whitePoint:n,transfer:fo,toXYZ:xl,fromXYZ:vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:xl,fromXYZ:vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),s}const Qe=Pd();function Jn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Xi;class Id{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xi===void 0&&(Xi=lr("canvas")),Xi.width=e.width,Xi.height=e.height;const i=Xi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Jn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Jn(t[n]/255)*255):t[n]=Jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ld=0;class kc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Oo(i[o].image)):r.push(Oo(i[o]))}else r=Oo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Oo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Id.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Dd=0;const Bo=new D;class wt extends vi{constructor(e=wt.DEFAULT_IMAGE,t=wt.DEFAULT_MAPPING,n=pi,i=pi,r=jt,o=Fn,a=pn,c=kn,l=wt.DEFAULT_ANISOTROPY,u=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=wn(),this.name="",this.source=new kc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bo).x}get height(){return this.source.getSize(Bo).y}get depth(){return this.source.getSize(Bo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}wt.DEFAULT_IMAGE=null;wt.DEFAULT_MAPPING=Qh;wt.DEFAULT_ANISOTROPY=1;class rt{constructor(e=0,t=0,n=0,i=1){rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,v=(d+1)/2,T=(p+1)/2,y=(u+f)/4,E=(h+_)/4,R=(m+g)/4;return b>v&&b>T?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=y/n,r=E/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=y/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=E/r,i=R/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nd extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new wt(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new kc(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends Nd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class uu extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ud extends wt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ti{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),br.copy(n.boundingBox)),br.applyMatrix4(e.matrixWorld),this.union(br)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),Sr.subVectors(this.max,Ds),qi.subVectors(e.a,Ds),Yi.subVectors(e.b,Ds),ji.subVectors(e.c,Ds),si.subVectors(Yi,qi),ri.subVectors(ji,Yi),Si.subVectors(qi,ji);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Si.z,Si.y,si.z,0,-si.x,ri.z,0,-ri.x,Si.z,0,-Si.x,-si.y,si.x,0,-ri.y,ri.x,0,-Si.y,Si.x,0];return!ko(t,qi,Yi,ji,Sr)||(t=[1,0,0,0,1,0,0,0,1],!ko(t,qi,Yi,ji,Sr))?!1:(Er.crossVectors(si,ri),t=[Er.x,Er.y,Er.z],ko(t,qi,Yi,ji,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vn=[new D,new D,new D,new D,new D,new D,new D,new D],vn=new D,br=new ti,qi=new D,Yi=new D,ji=new D,si=new D,ri=new D,Si=new D,Ds=new D,Sr=new D,Er=new D,Ei=new D;function ko(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ei.fromArray(s,r);const a=i.x*Math.abs(Ei.x)+i.y*Math.abs(Ei.y)+i.z*Math.abs(Ei.z),c=e.dot(Ei),l=t.dot(Ei),u=n.dot(Ei);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Fd=new ti,Ns=new D,zo=new D;class Rn{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Fd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);const t=Ns.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ns,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(zo)),this.expandByPoint(Ns.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Gn=new D,Ho=new D,Tr=new D,oi=new D,Vo=new D,wr=new D,Go=new D;class gr{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Ho.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(Ho);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Tr),a=oi.dot(this.direction),c=-oi.dot(Tr),l=oi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,m;if(u>0)if(h=o*c-a,f=o*a-c,m=r*u,h>=0)if(f>=-m)if(f<=m){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ho).addScaledVector(Tr,f),d}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,i,r){Vo.subVectors(t,e),wr.subVectors(n,e),Go.crossVectors(Vo,wr);let o=this.direction.dot(Go),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;oi.subVectors(this.origin,e);const c=a*this.direction.dot(wr.crossVectors(oi,wr));if(c<0)return null;const l=a*this.direction.dot(Vo.cross(oi));if(l<0||c+l>o)return null;const u=-a*oi.dot(Go);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,m,_,g){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,m,_,g)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),o=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,m=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+m*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,m=l*u,_=l*h;t[0]=f+_*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,m=l*u,_=l*h;t[0]=f-_*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*h,m=a*u,_=a*h;t[0]=c*u,t[4]=m*l-d,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+m,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*c,d=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Od,e,Bd)}lookAt(e,t,n){const i=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ai.crossVectors(n,$t),ai.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ai.crossVectors(n,$t)),ai.normalize(),Ar.crossVectors($t,ai),i[0]=ai.x,i[4]=Ar.x,i[8]=$t.x,i[1]=ai.y,i[5]=Ar.y,i[9]=$t.y,i[2]=ai.z,i[6]=Ar.z,i[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],b=n[7],v=n[11],T=n[15],y=i[0],E=i[4],R=i[8],M=i[12],S=i[1],C=i[5],O=i[9],F=i[13],U=i[2],B=i[6],N=i[10],k=i[14],A=i[3],G=i[7],$=i[11],ne=i[15];return r[0]=o*y+a*S+c*U+l*A,r[4]=o*E+a*C+c*B+l*G,r[8]=o*R+a*O+c*N+l*$,r[12]=o*M+a*F+c*k+l*ne,r[1]=u*y+h*S+f*U+d*A,r[5]=u*E+h*C+f*B+d*G,r[9]=u*R+h*O+f*N+d*$,r[13]=u*M+h*F+f*k+d*ne,r[2]=m*y+_*S+g*U+p*A,r[6]=m*E+_*C+g*B+p*G,r[10]=m*R+_*O+g*N+p*$,r[14]=m*M+_*F+g*k+p*ne,r[3]=x*y+b*S+v*U+T*A,r[7]=x*E+b*C+v*B+T*G,r[11]=x*R+b*O+v*N+T*$,r[15]=x*M+b*F+v*k+T*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=h*g*l-_*f*l+_*c*d-a*g*d-h*c*p+a*f*p,b=m*f*l-u*g*l-m*c*d+o*g*d+u*c*p-o*f*p,v=u*_*l-m*h*l+m*a*d-o*_*d-u*a*p+o*h*p,T=m*h*c-u*_*c-m*a*f+o*_*f+u*a*g-o*h*g,y=t*x+n*b+i*v+r*T;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/y;return e[0]=x*E,e[1]=(_*f*r-h*g*r-_*i*d+n*g*d+h*i*p-n*f*p)*E,e[2]=(a*g*r-_*c*r+_*i*l-n*g*l-a*i*p+n*c*p)*E,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*E,e[4]=b*E,e[5]=(u*g*r-m*f*r+m*i*d-t*g*d-u*i*p+t*f*p)*E,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*E,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*E,e[8]=v*E,e[9]=(m*h*r-u*_*r-m*n*d+t*_*d+u*n*p-t*h*p)*E,e[10]=(o*_*r-m*a*r+m*n*l-t*_*l-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*E,e[12]=T*E,e[13]=(u*_*i-m*h*i+m*n*f-t*_*f-u*n*g+t*h*g)*E,e[14]=(m*a*i-o*_*i-m*n*c+t*_*c+o*n*g-t*a*g)*E,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,m=r*h,_=o*u,g=o*h,p=a*h,x=c*l,b=c*u,v=c*h,T=n.x,y=n.y,E=n.z;return i[0]=(1-(_+p))*T,i[1]=(d+v)*T,i[2]=(m-b)*T,i[3]=0,i[4]=(d-v)*y,i[5]=(1-(f+p))*y,i[6]=(g+x)*y,i[7]=0,i[8]=(m+b)*E,i[9]=(g-x)*E,i[10]=(1-(f+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ki.set(i[0],i[1],i[2]).length();const o=Ki.set(i[4],i[5],i[6]).length(),a=Ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],yn.copy(this);const l=1/r,u=1/o,h=1/a;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=u,yn.elements[5]*=u,yn.elements[6]*=u,yn.elements[8]*=h,yn.elements[9]*=h,yn.elements[10]*=h,t.setFromRotationMatrix(yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=On,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let m,_;if(c)m=r/(o-r),_=o*r/(o-r);else if(a===On)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===po)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=On,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let m,_;if(c)m=1/(o-r),_=o/(o-r);else if(a===On)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===po)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ki=new D,yn=new Xe,Od=new D(0,0,0),Bd=new D(1,1,1),ai=new D,Ar=new D,$t=new D,yl=new Xe,Ml=new Lt;class An{constructor(e=0,t=0,n=0,i=An.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class fu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kd=0;const bl=new D,Zi=new Lt,Wn=new Xe,Rr=new D,Us=new D,zd=new D,Hd=new Lt,Sl=new D(1,0,0),El=new D(0,1,0),Tl=new D(0,0,1),wl={type:"added"},Vd={type:"removed"},$i={type:"childadded",child:null},Wo={type:"childremoved",child:null};class dt extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dt.DEFAULT_UP.clone();const e=new D,t=new An,n=new Lt,i=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xe},normalMatrix:{value:new je}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(El,e)}rotateZ(e){return this.rotateOnAxis(Tl,e)}translateOnAxis(e,t){return bl.copy(e).applyQuaternion(this.quaternion),this.position.add(bl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(El,e)}translateZ(e){return this.translateOnAxis(Tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rr.copy(e):Rr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Us,Rr,this.up):Wn.lookAt(Rr,Us,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wl),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vd),Wo.child=e,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wl),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Hd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}dt.DEFAULT_UP=new D(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new D,Xn=new D,Xo=new D,qn=new D,Ji=new D,Qi=new D,Al=new D,qo=new D,Yo=new D,jo=new D,Ko=new rt,Zo=new rt,$o=new rt;class dn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Mn.subVectors(e,t),i.cross(Mn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Mn.subVectors(i,t),Xn.subVectors(n,t),Xo.subVectors(e,t);const o=Mn.dot(Mn),a=Mn.dot(Xn),c=Mn.dot(Xo),l=Xn.dot(Xn),u=Xn.dot(Xo),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ko.setScalar(0),Zo.setScalar(0),$o.setScalar(0),Ko.fromBufferAttribute(e,t),Zo.fromBufferAttribute(e,n),$o.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ko,r.x),o.addScaledVector(Zo,r.y),o.addScaledVector($o,r.z),o}static isFrontFacing(e,t,n,i){return Mn.subVectors(n,t),Xn.subVectors(e,t),Mn.cross(Xn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Mn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Ji.subVectors(i,n),Qi.subVectors(r,n),qo.subVectors(e,n);const c=Ji.dot(qo),l=Qi.dot(qo);if(c<=0&&l<=0)return t.copy(n);Yo.subVectors(e,i);const u=Ji.dot(Yo),h=Qi.dot(Yo);if(u>=0&&h<=u)return t.copy(i);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ji,o);jo.subVectors(e,r);const d=Ji.dot(jo),m=Qi.dot(jo);if(m>=0&&d<=m)return t.copy(r);const _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Qi,a);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Al.subVectors(r,i),a=(h-u)/(h-u+(d-m)),t.copy(i).addScaledVector(Al,a);const p=1/(g+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(Ji,o).addScaledVector(Qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Jo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=Bc(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jo(o,r,e+1/3),this.g=Jo(o,r,e),this.b=Jo(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,i),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){const n=du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Jn(e.r),this.g=Jn(e.g),this.b=Jn(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Qe.workingToColorSpace(Ut.copy(this),e),Math.round(Ye(Ut.r*255,0,255))*65536+Math.round(Ye(Ut.g*255,0,255))*256+Math.round(Ye(Ut.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Ut.copy(this),t);const n=Ut.r,i=Ut.g,r=Ut.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Ut.copy(this),t),e.r=Ut.r,e.g=Ut.g,e.b=Ut.b,e}getStyle(e=yt){Qe.workingToColorSpace(Ut.copy(this),e);const t=Ut.r,n=Ut.g,i=Ut.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(Cr);const n=Zs(ci.h,Cr.h,t),i=Zs(ci.s,Cr.s,t),r=Zs(ci.l,Cr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ut=new Le;Le.NAMES=du;let Gd=0;class gn extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=xs,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class mn extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new D,Pr=new Me;let Wd=0;class At{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pr.fromBufferAttribute(this,t),Pr.applyMatrix3(e),this.setXY(t,Pr.x,Pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==xc&&(e.usage=this.usage),e}}class pu extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class mu extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Xd=0;const cn=new Xe,Qo=new dt,es=new D,Jt=new ti,Fs=new ti,Pt=new D;class Et extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hu(e)?mu:pu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Qo.lookAt(e),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(Jt.min,Fs.min),Jt.expandByPoint(Pt),Pt.addVectors(Jt.max,Fs.max),Jt.expandByPoint(Pt)):(Jt.expandByPoint(Fs.min),Jt.expandByPoint(Fs.max))}Jt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pt.fromBufferAttribute(a,l),c&&(es.fromBufferAttribute(e,l),Pt.add(es)),i=Math.max(i,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new D,c[R]=new D;const l=new D,u=new D,h=new D,f=new Me,d=new Me,m=new Me,_=new D,g=new D;function p(R,M,S){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),m.sub(f);const C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),a[R].add(_),a[M].add(_),a[S].add(_),c[R].add(g),c[M].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,M=x.length;R<M;++R){const S=x[R],C=S.start,O=S.count;for(let F=C,U=C+O;F<U;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const b=new D,v=new D,T=new D,y=new D;function E(R){T.fromBufferAttribute(i,R),y.copy(T);const M=a[R];b.copy(M),b.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(y,M);const C=v.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,C)}for(let R=0,M=x.length;R<M;++R){const S=x[R],C=S.start,O=S.count;for(let F=C,U=C+O;F<U;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new D,r=new D,o=new D,a=new D,c=new D,l=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){const m=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new At(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rl=new Xe,Ti=new gr,Ir=new Rn,Cl=new D,Lr=new D,Dr=new D,Nr=new D,ea=new D,Ur=new D,Pl=new D,Fr=new D;class Je extends dt{constructor(e=new Et,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Ur.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(ea.fromBufferAttribute(h,e),o?Ur.addScaledVector(ea,u):Ur.addScaledVector(ea.sub(t),u))}t.add(Ur)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Ti.copy(e.ray).recast(e.near),!(Ir.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Ir,Cl)===null||Ti.origin.distanceToSquared(Cl)>(e.far-e.near)**2))&&(Rl.copy(r).invert(),Ti.copy(e.ray).applyMatrix4(Rl),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,T=b;v<T;v+=3){const y=a.getX(v),E=a.getX(v+1),R=a.getX(v+2);i=Or(this,p,e,n,l,u,h,y,E,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);i=Or(this,o,e,n,l,u,h,x,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=o[g.materialIndex],x=Math.max(g.start,d.start),b=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,T=b;v<T;v+=3){const y=v,E=v+1,R=v+2;i=Or(this,p,e,n,l,u,h,y,E,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const x=g,b=g+1,v=g+2;i=Or(this,o,e,n,l,u,h,x,b,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function qd(s,e,t,n,i,r,o,a){let c;if(e.side===Ft?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ei,a),c===null)return null;Fr.copy(a),Fr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Fr);return l<t.near||l>t.far?null:{distance:l,point:Fr.clone(),object:s}}function Or(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Lr),s.getVertexPosition(c,Dr),s.getVertexPosition(l,Nr);const u=qd(s,e,t,n,Lr,Dr,Nr,Pl);if(u){const h=new D;dn.getBarycoord(Pl,Lr,Dr,Nr,h),i&&(u.uv=dn.getInterpolatedAttribute(i,a,c,l,h,new Me)),r&&(u.uv1=dn.getInterpolatedAttribute(r,a,c,l,h,new Me)),o&&(u.normal=dn.getInterpolatedAttribute(o,a,c,l,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};dn.getNormal(Lr,Dr,Nr,f.normal),u.face=f,u.barycoord=h}return u}class sn extends Et{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(h,2));function m(_,g,p,x,b,v,T,y,E,R,M){const S=v/E,C=T/R,O=v/2,F=T/2,U=y/2,B=E+1,N=R+1;let k=0,A=0;const G=new D;for(let $=0;$<N;$++){const ne=$*C-F;for(let W=0;W<B;W++){const oe=W*S-O;G[_]=oe*x,G[g]=ne*b,G[p]=U,l.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[p]=y>0?1:-1,u.push(G.x,G.y,G.z),h.push(W/E),h.push(1-$/R),k+=1}}for(let $=0;$<R;$++)for(let ne=0;ne<E;ne++){const W=f+ne+B*$,oe=f+ne+B*($+1),ve=f+(ne+1)+B*($+1),Ae=f+(ne+1)+B*$;c.push(W,oe,Ae),c.push(oe,ve,Ae),A+=6}a.addGroup(d,A,M),d+=A,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ts(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function zt(s){const e={};for(let t=0;t<s.length;t++){const n=Ts(s[t]);for(const i in n)e[i]=n[i]}return e}function Yd(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function gu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const jd={clone:Ts,merge:zt};var Kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ts(e.uniforms),this.uniformsGroups=Yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class _u extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const li=new D,Il=new Me,Ll=new Me;class Gt extends _u{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Il,Ll),t.subVectors(Ll,Il)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ts=-90,ns=1;class $d extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Gt(ts,ns,e,t);i.layers=this.layers,this.add(i);const r=new Gt(ts,ns,e,t);r.layers=this.layers,this.add(r);const o=new Gt(ts,ns,e,t);o.layers=this.layers,this.add(o);const a=new Gt(ts,ns,e,t);a.layers=this.layers,this.add(a);const c=new Gt(ts,ns,e,t);c.layers=this.layers,this.add(c);const l=new Gt(ts,ns,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class xu extends wt{constructor(e=[],t=bs,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jd extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sn(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:gi});r.uniforms.tEquirect.value=t;const o=new Je(i,r),a=t.minFilter;return t.minFilter===Fn&&(t.minFilter=jt),new $d(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class gt extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qd={type:"move"};class ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class zc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new zc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ep extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class vu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bt=new D;class ur{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),n=lt(n,this.array),i=lt(i,this.array),r=lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ur(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yu extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let is;const Os=new D,ss=new D,rs=new D,os=new Me,Bs=new Me,Mu=new Xe,Br=new D,ks=new D,kr=new D,Dl=new Me,na=new Me,Nl=new Me;class tp extends dt{constructor(e=new yu){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Et;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vu(t,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new ur(n,3,0,!1)),is.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=is,this.material=e,this.center=new Me(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),Mu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-rs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;zr(Br.set(-.5,-.5,0),rs,o,ss,i,r),zr(ks.set(.5,-.5,0),rs,o,ss,i,r),zr(kr.set(.5,.5,0),rs,o,ss,i,r),Dl.set(0,0),na.set(1,0),Nl.set(1,1);let a=e.ray.intersectTriangle(Br,ks,kr,!1,Os);if(a===null&&(zr(ks.set(-.5,.5,0),rs,o,ss,i,r),na.set(0,1),a=e.ray.intersectTriangle(Br,kr,ks,!1,Os),a===null))return;const c=e.ray.origin.distanceTo(Os);c<e.near||c>e.far||t.push({distance:c,point:Os.clone(),uv:dn.getInterpolation(Os,Br,ks,kr,Dl,na,Nl,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function zr(s,e,t,n,i,r){os.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Bs.x=r*os.x-i*os.y,Bs.y=i*os.x+r*os.y):Bs.copy(os),s.copy(e),s.x+=Bs.x,s.y+=Bs.y,s.applyMatrix4(Mu)}const Ul=new D,Fl=new rt,Ol=new rt,np=new D,Bl=new Xe,Hr=new D,ia=new Rn,kl=new Xe,sa=new gr;class ip extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fl,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hr),this.boundingBox.expandByPoint(Hr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Hr),this.boundingSphere.expandByPoint(Hr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(i),e.ray.intersectsSphere(ia)!==!1&&(kl.copy(i).invert(),sa.copy(e.ray).applyMatrix4(kl),!(this.boundingBox!==null&&sa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new rt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Kf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Fl.fromBufferAttribute(i.attributes.skinIndex,e),Ol.fromBufferAttribute(i.attributes.skinWeight,e),Ul.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Ol.getComponent(r);if(o!==0){const a=Fl.getComponent(r);Bl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(np.copy(Ul).applyMatrix4(Bl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class bu extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class wo extends wt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Wt,u=Wt,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zl=new Xe,sp=new Xe;class Hc{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:sp;zl.multiplyMatrices(a,t[r]),zl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Hc(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new wo(t,e,e,pn,Tn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new bu),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class fr extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const as=new Xe,Hl=new Xe,Vr=[],Vl=new ti,rp=new Xe,zs=new Je,Hs=new Rn;class Vc extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Vl.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(Vl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),Hs.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,as),Hl.multiplyMatrices(n,as),zs.matrixWorld=Hl,zs.raycast(e,Vr);for(let o=0,a=Vr.length;o<a;o++){const c=Vr[o];c.instanceId=r,c.object=this,t.push(c)}Vr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wo(new Float32Array(i*this.count),i,this.count,mr,Tn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ra=new D,op=new D,ap=new je;class fi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ra.subVectors(n,t).cross(op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ra),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ap.getNormalMatrix(e),i=this.coplanarPoint(ra).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const wi=new Rn,cp=new Me(.5,.5),Gr=new D;class Ao{constructor(e=new fi,t=new fi,n=new fi,i=new fi,r=new fi,o=new fi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],b=r[13],v=r[14],T=r[15];if(i[0].setComponents(l-o,d-u,p-m,T-x).normalize(),i[1].setComponents(l+o,d+u,p+m,T+x).normalize(),i[2].setComponents(l+a,d+h,p+_,T+b).normalize(),i[3].setComponents(l-a,d-h,p-_,T-b).normalize(),n)i[4].setComponents(c,f,g,v).normalize(),i[5].setComponents(l-c,d-f,p-g,T-v).normalize();else if(i[4].setComponents(l-c,d-f,p-g,T-v).normalize(),t===On)i[5].setComponents(l+c,d+f,p+g,T+v).normalize();else if(t===po)i[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);const t=cp.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Gr.x=i.normal.x>0?e.max.x:e.min.x,Gr.y=i.normal.y>0?e.max.y:e.min.y,Gr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Gr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Su extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const mo=new D,go=new D,Gl=new Xe,Vs=new gr,Wr=new Rn,oa=new D,Wl=new D;class Gc extends dt{constructor(e=new Et,t=new Su){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)mo.fromBufferAttribute(t,i-1),go.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=mo.distanceTo(go);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(i),Wr.radius+=r,e.ray.intersectsSphere(Wr)===!1)return;Gl.copy(i).invert(),Vs.copy(e.ray).applyMatrix4(Gl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=l){const p=u.getX(_),x=u.getX(_+1),b=Xr(this,e,Vs,c,p,x,_);b&&t.push(b)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(d),p=Xr(this,e,Vs,c,_,g,m-1);p&&t.push(p)}}else{const d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=l){const p=Xr(this,e,Vs,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Xr(this,e,Vs,c,m-1,d,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xr(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(mo.fromBufferAttribute(a,i),go.fromBufferAttribute(a,r),t.distanceSqToSegment(mo,go,oa,Wl)>n)return;oa.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(oa);if(!(l<e.near||l>e.far))return{distance:l,point:Wl.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Xl=new D,ql=new D;class Eu extends Gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Xl.fromBufferAttribute(t,i),ql.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Xl.distanceTo(ql);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lp extends Gc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Tu extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Yl=new Xe,vc=new gr,qr=new Rn,Yr=new D;class hp extends dt{constructor(e=new Et,t=new Tu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,e.ray.intersectsSphere(qr)===!1)return;Yl.copy(i).invert(),vc.copy(e.ray).applyMatrix4(Yl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,_=d;m<_;m++){const g=l.getX(m);Yr.fromBufferAttribute(h,g),jl(Yr,g,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,_=d;m<_;m++)Yr.fromBufferAttribute(h,m),jl(Yr,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function jl(s,e,t,n,i,r,o){const a=vc.distanceSqToPoint(s);if(a<t){const c=new D;vc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class yi extends wt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wu extends wt{constructor(e,t,n=Bi,i,r,o,a=Wt,c=Wt,l,u=rr,h=1){if(u!==rr&&u!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Au extends wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rn extends Et{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],f=[],d=[];let m=0;const _=[],g=n/2;let p=0;x(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function x(){const v=new D,T=new D;let y=0;const E=(t-e)/n;for(let R=0;R<=r;R++){const M=[],S=R/r,C=S*(t-e)+e;for(let O=0;O<=i;O++){const F=O/i,U=F*c+a,B=Math.sin(U),N=Math.cos(U);T.x=C*B,T.y=-S*n+g,T.z=C*N,h.push(T.x,T.y,T.z),v.set(B,E,N).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-S),M.push(m++)}_.push(M)}for(let R=0;R<i;R++)for(let M=0;M<r;M++){const S=_[M][R],C=_[M+1][R],O=_[M+1][R+1],F=_[M][R+1];(e>0||M!==0)&&(u.push(S,C,F),y+=3),(t>0||M!==r-1)&&(u.push(C,O,F),y+=3)}l.addGroup(p,y,0),p+=y}function b(v){const T=m,y=new Me,E=new D;let R=0;const M=v===!0?e:t,S=v===!0?1:-1;for(let O=1;O<=i;O++)h.push(0,g*S,0),f.push(0,S,0),d.push(.5,.5),m++;const C=m;for(let O=0;O<=i;O++){const U=O/i*c+a,B=Math.cos(U),N=Math.sin(U);E.x=M*N,E.y=g*S,E.z=M*B,h.push(E.x,E.y,E.z),f.push(0,S,0),y.x=B*.5+.5,y.y=N*.5*S+.5,d.push(y.x,y.y),m++}for(let O=0;O<i;O++){const F=T+O,U=C+O;v===!0?u.push(U,U+1,F):u.push(U+1,U,F),R+=3}l.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ru extends rn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Ru(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Me:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,i=[],r=[],o=[],a=new D,c=new Xe;for(let d=0;d<=e;d++){const m=d/e;i[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Ye(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ye(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Cu extends ni{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class up extends Cu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wc(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const jr=new D,aa=new Wc,ca=new Wc,la=new Wc;class Xc extends ni{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(jr.subVectors(i[0],i[1]).add(i[0]),l=jr);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(jr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=jr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),aa.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,_,g),ca.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,_,g),la.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ca.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),la.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(aa.calc(c),ca.calc(c),la.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Kl(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function fp(s,e){const t=1-s;return t*t*e}function dp(s,e){return 2*(1-s)*s*e}function pp(s,e){return s*s*e}function $s(s,e,t,n){return fp(s,e)+dp(s,t)+pp(s,n)}function mp(s,e){const t=1-s;return t*t*t*e}function gp(s,e){const t=1-s;return 3*t*t*s*e}function _p(s,e){return 3*(1-s)*s*s*e}function xp(s,e){return s*s*s*e}function Js(s,e,t,n,i){return mp(s,e)+gp(s,t)+_p(s,n)+xp(s,i)}class vp extends ni{constructor(e=new Me,t=new Me,n=new Me,i=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Me){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Js(e,i.x,r.x,o.x,a.x),Js(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yp extends ni{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Js(e,i.x,r.x,o.x,a.x),Js(e,i.y,r.y,o.y,a.y),Js(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Mp extends ni{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bp extends ni{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sp extends ni{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set($s(e,i.x,r.x,o.x),$s(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends ni{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set($s(e,i.x,r.x,o.x),$s(e,i.y,r.y,o.y),$s(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ep extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Kl(a,c.x,l.x,u.x,h.x),Kl(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Me().fromArray(i))}return this}}var Tp=Object.freeze({__proto__:null,ArcCurve:up,CatmullRomCurve3:Xc,CubicBezierCurve:vp,CubicBezierCurve3:yp,EllipseCurve:Cu,LineCurve:Mp,LineCurve3:bp,QuadraticBezierCurve:Sp,QuadraticBezierCurve3:Pu,SplineCurve:Ep});class As extends Et{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ye(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new D,f=new Me,d=new D,m=new D,_=new D;let g=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(m)}for(let x=0;x<=t;x++){const b=n+x*u*i,v=Math.sin(b),T=Math.cos(b);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*v,h.y=e[y].y,h.z=e[y].x*T,o.push(h.x,h.y,h.z),f.x=x/t,f.y=y/(e.length-1),a.push(f.x,f.y);const E=c[3*y+0]*v,R=c[3*y+1],M=c[3*y+0]*T;l.push(E,R,M)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){const v=b+x*e.length,T=v,y=v+e.length,E=v+e.length+1,R=v+1;r.push(T,y,R),r.push(E,R,y)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new As(e.points,e.segments,e.phiStart,e.phiLength)}}class xn extends Et{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const x=p*f-o;for(let b=0;b<l;b++){const v=b*h-r;m.push(v,-x,0),_.push(0,0,1),g.push(b/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const b=x+l*p,v=x+l*(p+1),T=x+1+l*(p+1),y=x+1+l*p;d.push(b,v,y),d.push(v,T,y)}this.setIndex(d),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bn extends Et{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new D,f=new D,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const x=[],b=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const y=T/t;h.x=-e*Math.cos(i+y*r)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(i+y*r)*Math.sin(o+b*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(y+v,1-b),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const b=u[p][x+1],v=u[p][x],T=u[p+1][x],y=u[p+1][x+1];(p!==0||o>0)&&d.push(b,v,y),(p!==n-1||c<Math.PI)&&d.push(v,T,y)}this.setIndex(d),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _r extends Et{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const _=m/i*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const _=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,x=(i+1)*d+m;o.push(_,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ro extends Et{constructor(e=new Pu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new Me;let u=new D;const h=[],f=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(d,2));function _(){for(let b=0;b<t;b++)g(b);g(r===!1?t:0),x(),p()}function g(b){u=e.getPointAt(b/t,u);const v=o.normals[b],T=o.binormals[b];for(let y=0;y<=i;y++){const E=y/i*Math.PI*2,R=Math.sin(E),M=-Math.cos(E);c.x=M*v.x+R*T.x,c.y=M*v.y+R*T.y,c.z=M*v.z+R*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let v=1;v<=i;v++){const T=(i+1)*(b-1)+(v-1),y=(i+1)*b+(v-1),E=(i+1)*b+v,R=(i+1)*(b-1)+v;m.push(T,y,R),m.push(y,E,R)}}function x(){for(let b=0;b<=t;b++)for(let v=0;v<=i;v++)l.x=b/t,l.y=v/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ro(new Tp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Dt extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zn extends Dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class wp extends gn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ap extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Rp extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Kr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Cp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Pp(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Zl(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Iu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class xr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ip extends xr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ds,endingEnd:ds}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ps:r=e,a=2*t-n;break;case uo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ps:o=e,c=2*n-t;break;case uo:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,b=(-1-d)*g+(1.5+d)*_+.5*m,v=d*g-d*_;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+x*o[l+T]+b*o[c+T]+v*o[h+T];return r}}class Lu extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}}class Lp extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Cn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kr(t,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Kr(e.times,Array),values:Kr(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ip(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case cr:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Cp(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===No,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){const _=t[h+m];if(_!==t[f+m]||_!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=cr;class Rs extends Cn{constructor(e,t,n){super(e,t,n)}}Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ar;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;class Du extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}Du.prototype.ValueTypeName="color";class ws extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}ws.prototype.ValueTypeName="number";class Dp extends xr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Lt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class zi extends Cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Dp(this.times,this.values,this.getValueSize(),e)}}zi.prototype.ValueTypeName="quaternion";zi.prototype.InterpolantFactoryMethodSmooth=void 0;class Cs extends Cn{constructor(e,t,n){super(e,t,n)}}Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=ar;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class Hi extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}Hi.prototype.ValueTypeName="vector";class _o{constructor(e="",t=-1,n=[],i=Fc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=wn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Up(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Cn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=Pp(c);c=Zl(c,1,u),l=Zl(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ws(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=i[h];f||(i[h]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,m,_){if(d.length!==0){const g=[],p=[];Iu(d,g,p,m),g.length!==0&&_.push(new h(f,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(const _ in d){const g=[],p=[];for(let x=0;x!==f[m].morphTargets.length;++x){const b=f[m];g.push(b.time),p.push(b.morphTarget===_?1:0)}i.push(new ws(".morphTargetInfluence["+_+"]",g,p))}c=d.length*o}else{const d=".bones["+t[h].name+"]";n(Hi,d+".position",f,"pos",i),n(zi,d+".quaternion",f,"rot",i),n(Hi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function Np(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ws;case"vector":case"vector2":case"vector3":case"vector4":return Hi;case"color":return Du;case"quaternion":return zi;case"bool":case"boolean":return Rs;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Up(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Np(s.type);if(s.times===void 0){const t=[],n=[];Iu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const $n={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Fp{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Op=new Fp;class Ps{constructor(e){this.manager=e!==void 0?e:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yn={};class Bp extends Error{constructor(e,t){super(e),this.response=t}}class Nu extends Ps{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=$n.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Yn[e]!==void 0){Yn[e].push({onLoad:t,onProgress:n,onError:i});return}Yn[e]=[],Yn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Yn[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let _=0;const g=new ReadableStream({start(p){x();function x(){h.read().then(({done:b,value:v})=>{if(b)p.close();else{_+=v.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let y=0,E=u.length;y<E;y++){const R=u[y];R.onProgress&&R.onProgress(T)}p.enqueue(v),x()}},b=>{p.error(b)})}}});return new Response(g)}else throw new Bp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{$n.add(`file:${e}`,l);const u=Yn[e];delete Yn[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=Yn[e];if(u===void 0)throw this.manager.itemError(e),l;delete Yn[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const cs=new WeakMap;class kp extends Ps{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=$n.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=cs.get(o);h===void 0&&(h=[],cs.set(o,h)),h.push({onLoad:t,onError:i})}return o}const a=lr("img");function c(){u(),t&&t(this);const h=cs.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}cs.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),$n.remove(`image:${e}`);const f=cs.get(this)||[];for(let d=0;d<f.length;d++){const m=f[d];m.onError&&m.onError(h)}cs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$n.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class zp extends Ps{constructor(e){super(e)}load(e,t,n,i){const r=new wt,o=new kp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Co extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Hp extends Co{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ha=new Xe,$l=new D,Jl=new D;class qc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;$l.setFromMatrixPosition(e.matrixWorld),t.position.copy($l),Jl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jl),t.updateMatrixWorld(),ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Vp extends qc{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Es*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Gp extends Co{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Ql=new Xe,Gs=new D,ua=new D;class Wp extends qc{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Gs),ua.copy(n.position),ua.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ua),n.updateMatrixWorld(),i.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql,n.coordinateSystem,n.reversedDepth)}}class Uu extends Co{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Wp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Yc extends _u{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Xp extends qc{constructor(){super(new Yc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yc extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Xp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Qs{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const fa=new WeakMap;class qp extends Ps{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=$n.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(fa.has(o)===!0)i&&i(fa.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return $n.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),fa.set(c,l),$n.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});$n.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Yp extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class jp{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Lt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;Lt.multiplyQuaternionsFlat(e,o,e,t,e,n),Lt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const jc="\\[\\]\\.:\\/",Kp=new RegExp("["+jc+"]","g"),Kc="[^"+jc+"]",Zp="[^"+jc.replace("\\.","")+"]",$p=/((?:WC+[\/:])*)/.source.replace("WC",Kc),Jp=/(WCOD+)?/.source.replace("WCOD",Zp),Qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),tm=new RegExp("^"+$p+Jp+Qp+em+"$"),nm=["material","materials","bones","map"];class im{constructor(e,t,n){const i=n||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class at{constructor(e,t,n){this.path=t,this.parsedPath=n||at.parseTrackName(t),this.node=at.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new at.Composite(e,t,n):new at(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){const t=tm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=at.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}at.Composite=im;at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray];at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class sm{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:ds,endingEnd:ds};for(let l=0;l!==o;++l){const u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=$f,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Qf:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Fc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===Jf;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Zf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=ps,i.endingEnd=ps):(e?i.endingStart=this.zeroSlopeAtStart?ps:ds:i.endingStart=uo,t?i.endingEnd=this.zeroSlopeAtEnd?ps:ds:i.endingEnd=uo)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const rm=new Float32Array(1);class om extends vi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const f=i[h],d=f.name;let m=u[d];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}const _=t&&t._propertyBindings[h].binding.parsedPath;m=new jp(at.create(n,d,_),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Lu(new Float32Array(2),new Float32Array(2),1,rm),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?_o.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Fc),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const u=new sm(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?_o.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class eh{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class am extends vi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function th(s,e,t,n){const i=cm(n);switch(t){case ru:return s*e;case mr:return s*e/i.components*i.byteLength;case Dc:return s*e/i.components*i.byteLength;case au:return s*e*2/i.components*i.byteLength;case Nc:return s*e*2/i.components*i.byteLength;case ou:return s*e*3/i.components*i.byteLength;case pn:return s*e*4/i.components*i.byteLength;case Uc:return s*e*4/i.components*i.byteLength;case no:case io:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case so:case ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(s,16)*Math.max(e,8)/4;case Ga:case Xa:return Math.max(s,8)*Math.max(e,8)/2;case Ya:case ja:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ka:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Za:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ja:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case ec:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case tc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case nc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case ic:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case sc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case rc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case oc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ac:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case cc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case lc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case hc:case uc:case fc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case dc:case pc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case mc:case gc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(s){switch(s){case kn:case tu:return{byteLength:1,components:1};case ir:case nu:case pr:return{byteLength:2,components:1};case Ic:case Lc:return{byteLength:2,components:4};case Bi:case Pc:case Tn:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Fu(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function lm(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const _=h[d];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,_m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,c0=`struct PhysicalMaterial {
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
}`,l0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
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
}`,gg=`#if DEPTH_PACKING == 3200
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
}`,_g=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:fm,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:_m,batching_pars_vertex:xm,batching_vertex:vm,begin_vertex:ym,beginnormal_vertex:Mm,bsdfs:bm,iridescence_fragment:Sm,bumpmap_pars_fragment:Em,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Pm,color_pars_vertex:Im,color_vertex:Lm,common:Dm,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Fm,displacementmap_vertex:Om,emissivemap_fragment:Bm,emissivemap_pars_fragment:km,colorspace_fragment:zm,colorspace_pars_fragment:Hm,envmap_fragment:Vm,envmap_common_pars_fragment:Gm,envmap_pars_fragment:Wm,envmap_pars_vertex:Xm,envmap_physical_pars_fragment:n0,envmap_vertex:qm,fog_vertex:Ym,fog_pars_vertex:jm,fog_fragment:Km,fog_pars_fragment:Zm,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Jm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:e0,lights_pars_begin:t0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:o0,lights_physical_fragment:a0,lights_physical_pars_fragment:c0,lights_fragment_begin:l0,lights_fragment_maps:h0,lights_fragment_end:u0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:_0,map_particle_fragment:x0,map_particle_pars_fragment:v0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:M0,morphinstance_vertex:b0,morphcolor_vertex:S0,morphnormal_vertex:E0,morphtarget_pars_vertex:T0,morphtarget_vertex:w0,normal_fragment_begin:A0,normal_fragment_maps:R0,normal_pars_fragment:C0,normal_pars_vertex:P0,normal_vertex:I0,normalmap_pars_fragment:L0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:k0,project_vertex:z0,dithering_fragment:H0,dithering_pars_fragment:V0,roughnessmap_fragment:G0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:j0,skinbase_vertex:K0,skinning_pars_vertex:Z0,skinning_vertex:$0,skinnormal_vertex:J0,specularmap_fragment:Q0,specularmap_pars_fragment:eg,tonemapping_fragment:tg,tonemapping_pars_fragment:ng,transmission_fragment:ig,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:og,uv_vertex:ag,worldpos_vertex:cg,background_vert:lg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:fg,cube_vert:dg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distanceRGBA_vert:_g,distanceRGBA_frag:xg,equirect_vert:vg,equirect_frag:yg,linedashed_vert:Mg,linedashed_frag:bg,meshbasic_vert:Sg,meshbasic_frag:Eg,meshlambert_vert:Tg,meshlambert_frag:wg,meshmatcap_vert:Ag,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Pg,meshphong_vert:Ig,meshphong_frag:Lg,meshphysical_vert:Dg,meshphysical_frag:Ng,meshtoon_vert:Ug,meshtoon_frag:Fg,points_vert:Og,points_frag:Bg,shadow_vert:kg,shadow_frag:zg,sprite_vert:Hg,sprite_frag:Vg},we={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Un={basic:{uniforms:zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:zt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:zt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:zt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Le(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:zt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:zt([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:zt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:zt([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:zt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:zt([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:zt([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:zt([we.lights,we.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Un.physical={uniforms:zt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Zr={r:0,b:0,g:0},Ai=new An,Gg=new Xe;function Wg(s,e,t,n,i,r,o){const a=new Le(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function _(b){let v=!1;const T=m(b);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(b,v){const T=m(v);T&&(T.isCubeTexture||T.mapping===To)?(u===void 0&&(u=new Je(new sn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ts(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ai.copy(v.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(Ai)),u.material.toneMapped=Qe.getTransfer(T.colorSpace)!==ut,(h!==T||f!==T.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=s.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Je(new xn(2,2),new _n({name:"BackgroundMaterial",uniforms:Ts(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(T.colorSpace)!==ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,v){b.getRGB(Zr,gu(s)),n.buffers.color.setClear(Zr.r,Zr.g,Zr.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:g,dispose:x}}function Xg(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(S,C,O,F,U){let B=!1;const N=h(F,O,C);r!==N&&(r=N,l(r.object)),B=d(S,F,O,U),B&&m(S,F,O,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(S,C,O,F),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,C,O){const F=O.wireframe===!0;let U=n[S.id];U===void 0&&(U={},n[S.id]=U);let B=U[C.id];B===void 0&&(B={},U[C.id]=B);let N=B[F];return N===void 0&&(N=f(c()),B[F]=N),N}function f(S){const C=[],O=[],F=[];for(let U=0;U<t;U++)C[U]=0,O[U]=0,F[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,C,O,F){const U=r.attributes,B=C.attributes;let N=0;const k=O.getAttributes();for(const A in k)if(k[A].location>=0){const $=U[A];let ne=B[A];if(ne===void 0&&(A==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),A==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor)),$===void 0||$.attribute!==ne||ne&&$.data!==ne.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function m(S,C,O,F){const U={},B=C.attributes;let N=0;const k=O.getAttributes();for(const A in k)if(k[A].location>=0){let $=B[A];$===void 0&&(A==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),A==="instanceColor"&&S.instanceColor&&($=S.instanceColor));const ne={};ne.attribute=$,$&&$.data&&(ne.data=$.data),U[A]=ne,N++}r.attributes=U,r.attributesNum=N,r.index=F}function _(){const S=r.newAttributes;for(let C=0,O=S.length;C<O;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){const O=r.newAttributes,F=r.enabledAttributes,U=r.attributeDivisors;O[S]=1,F[S]===0&&(s.enableVertexAttribArray(S),F[S]=1),U[S]!==C&&(s.vertexAttribDivisor(S,C),U[S]=C)}function x(){const S=r.newAttributes,C=r.enabledAttributes;for(let O=0,F=C.length;O<F;O++)C[O]!==S[O]&&(s.disableVertexAttribArray(O),C[O]=0)}function b(S,C,O,F,U,B,N){N===!0?s.vertexAttribIPointer(S,C,O,U,B):s.vertexAttribPointer(S,C,O,F,U,B)}function v(S,C,O,F){_();const U=F.attributes,B=O.getAttributes(),N=C.defaultAttributeValues;for(const k in B){const A=B[k];if(A.location>=0){let G=U[k];if(G===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){const $=G.normalized,ne=G.itemSize,W=e.get(G);if(W===void 0)continue;const oe=W.buffer,ve=W.type,Ae=W.bytesPerElement,Z=ve===s.INT||ve===s.UNSIGNED_INT||G.gpuType===Pc;if(G.isInterleavedBufferAttribute){const q=G.data,xe=q.stride,re=G.offset;if(q.isInstancedInterleavedBuffer){for(let j=0;j<A.locationSize;j++)p(A.location+j,q.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<A.locationSize;j++)g(A.location+j);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let j=0;j<A.locationSize;j++)b(A.location+j,ne/A.locationSize,ve,$,xe*Ae,(re+ne/A.locationSize*j)*Ae,Z)}else{if(G.isInstancedBufferAttribute){for(let q=0;q<A.locationSize;q++)p(A.location+q,G.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let q=0;q<A.locationSize;q++)g(A.location+q);s.bindBuffer(s.ARRAY_BUFFER,oe);for(let q=0;q<A.locationSize;q++)b(A.location+q,ne/A.locationSize,ve,$,ne*Ae,ne/A.locationSize*q*Ae,Z)}}else if(N!==void 0){const $=N[k];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(A.location,$);break;case 3:s.vertexAttrib3fv(A.location,$);break;case 4:s.vertexAttrib4fv(A.location,$);break;default:s.vertexAttrib1fv(A.location,$)}}}}x()}function T(){R();for(const S in n){const C=n[S];for(const O in C){const F=C[O];for(const U in F)u(F[U].object),delete F[U];delete C[O]}delete n[S]}}function y(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const O in C){const F=C[O];for(const U in F)u(F[U].object),delete F[U];delete C[O]}delete n[S.id]}function E(S){for(const C in n){const O=n[C];if(O[S.id]===void 0)continue;const F=O[S.id];for(const U in F)u(F[U].object),delete F[U];delete O[S.id]}}function R(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function qg(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*f[_];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Yg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==pn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==kn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Tn&&!R)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:y}}function jg(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new fi,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{const x=r?0:n,b=x*4;let v=p.clippingState||null;c.value=v,v=u(m,f,b,d);for(let T=0;T!==b;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,v=d;b!==_;++b,v+=4)o.copy(h[b]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Kg(s){let e=new WeakMap;function t(o,a){return a===Ha?o.mapping=bs:a===Va&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ha||a===Va)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Jd(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const ms=4,nh=[.125,.215,.35,.446,.526,.582],Ui=20,da=new Yc,ih=new Le;let pa=null,ma=0,ga=0,_a=!1;const Li=(1+Math.sqrt(5))/2,ls=1/Li,sh=[new D(-Li,ls,0),new D(Li,ls,0),new D(-ls,0,Li),new D(ls,0,Li),new D(0,Li,-ls),new D(0,Li,ls),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Zg=new D;class rh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Zg}=r;pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pa,ma,ga),this._renderer.xr.enabled=_a,e.scissorTest=!1,$r(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pa=this._renderer.getRenderTarget(),ma=this._renderer.getActiveCubeFace(),ga=this._renderer.getActiveMipmapLevel(),_a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:pr,format:pn,colorSpace:Xt,depthBuffer:!1},i=oh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$g(r)),this._blurMaterial=Jg(r,e,t)}return i}_compileMaterial(e){const t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,da)}_sceneToCubeUV(e,t,n,i,r){const c=new Gt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(ih),h.toneMapping=_i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const _=new mn({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new Je(new sn,_);let p=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,p=!0):(_.color.copy(ih),p=!0);for(let b=0;b<6;b++){const v=b%3;v===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[b],r.y,r.z)):v===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[b]));const T=this._cubeSize;$r(i,v*T,b>2?T:0,T,T),h.setRenderTarget(i),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===bs||e.mapping===Ss;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ah());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;$r(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,da)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sh[(i-r-1)%sh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Je(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ui-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):Ui;g>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ui}`);const p=[];let x=0;for(let E=0;E<Ui;++E){const R=E/_,M=Math.exp(-R*R/2);p.push(M),E===0?x+=M:E<g&&(x+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-n;const v=this._sizeLods[i],T=3*v*(i>b-ms?i-b+ms:0),y=4*(this._cubeSize-v);$r(t,T,y,3*v,2*v),c.setRenderTarget(t),c.render(h,da)}}function $g(s){const e=[],t=[],n=[];let i=s;const r=s-ms+1+nh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-ms?c=nh[o-s+ms-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*d),b=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let y=0;y<d;y++){const E=y%3*2/3-1,R=y>2?0:-1,M=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];x.set(M,_*m*y),b.set(f,g*m*y);const S=[y,y,y,y,y,y];v.set(S,p*m*y)}const T=new Et;T.setAttribute("position",new At(x,_)),T.setAttribute("uv",new At(b,g)),T.setAttribute("faceIndex",new At(v,p)),e.push(T),i>ms&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function oh(s,e,t){const n=new ki(s,e,t);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $r(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Jg(s,e,t){const n=new Float32Array(Ui),i=new D(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ah(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ch(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function Qg(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ha||c===Va,u=c===bs||c===Ss;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new rh(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new rh(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function e_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function t_(s,e,t,n){const i={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,m=h.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let b=0,v=x.length;b<v;b+=3){const T=x[b+0],y=x[b+1],E=x[b+2];f.push(T,y,y,E,E,T)}}else if(m!==void 0){const x=m.array;_=m.version;for(let b=0,v=x.length/3-1;b<v;b+=3){const T=b+0,y=b+1,E=b+2;f.push(T,y,y,E,E,T)}}else return;const g=new(hu(f)?mu:pu)(f,1);g.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function n_(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=d[x]*_[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function i_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function s_(s,e,t){const n=new WeakMap,i=new rt;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let b=0;d===!0&&(b=1),m===!0&&(b=2),_===!0&&(b=3);let v=a.attributes.position.count*b,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const y=new Float32Array(v*T*4*h),E=new uu(y,v,T,h);E.type=Tn,E.needsUpdate=!0;const R=b*4;for(let S=0;S<h;S++){const C=g[S],O=p[S],F=x[S],U=v*T*4*S;for(let B=0;B<C.count;B++){const N=B*R;d===!0&&(i.fromBufferAttribute(C,B),y[U+N+0]=i.x,y[U+N+1]=i.y,y[U+N+2]=i.z,y[U+N+3]=0),m===!0&&(i.fromBufferAttribute(O,B),y[U+N+4]=i.x,y[U+N+5]=i.y,y[U+N+6]=i.z,y[U+N+7]=0),_===!0&&(i.fromBufferAttribute(F,B),y[U+N+8]=i.x,y[U+N+9]=i.y,y[U+N+10]=i.z,y[U+N+11]=F.itemSize===4?i.w:1)}}f={count:h,texture:E,size:new Me(v,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function r_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Ou=new wt,lh=new wu(1,1),Bu=new uu,ku=new Ud,zu=new xu,hh=[],uh=[],fh=new Float32Array(16),dh=new Float32Array(9),ph=new Float32Array(4);function Is(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=hh[i];if(r===void 0&&(r=new Float32Array(i),hh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Rt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ct(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Po(s,e){let t=uh[e];t===void 0&&(t=new Int32Array(e),uh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function o_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function a_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2fv(this.addr,e),Ct(t,e)}}function c_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;s.uniform3fv(this.addr,e),Ct(t,e)}}function l_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4fv(this.addr,e),Ct(t,e)}}function h_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;ph.set(n),s.uniformMatrix2fv(this.addr,!1,ph),Ct(t,n)}}function u_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;dh.set(n),s.uniformMatrix3fv(this.addr,!1,dh),Ct(t,n)}}function f_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;fh.set(n),s.uniformMatrix4fv(this.addr,!1,fh),Ct(t,n)}}function d_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function p_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2iv(this.addr,e),Ct(t,e)}}function m_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3iv(this.addr,e),Ct(t,e)}}function g_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4iv(this.addr,e),Ct(t,e)}}function __(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function x_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;s.uniform2uiv(this.addr,e),Ct(t,e)}}function v_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;s.uniform3uiv(this.addr,e),Ct(t,e)}}function y_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;s.uniform4uiv(this.addr,e),Ct(t,e)}}function M_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(lh.compareFunction=lu,r=lh):r=Ou,t.setTexture2D(e||r,i)}function b_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ku,i)}function S_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||zu,i)}function E_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Bu,i)}function T_(s){switch(s){case 5126:return o_;case 35664:return a_;case 35665:return c_;case 35666:return l_;case 35674:return h_;case 35675:return u_;case 35676:return f_;case 5124:case 35670:return d_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return g_;case 5125:return __;case 36294:return x_;case 36295:return v_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return M_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return E_}}function w_(s,e){s.uniform1fv(this.addr,e)}function A_(s,e){const t=Is(e,this.size,2);s.uniform2fv(this.addr,t)}function R_(s,e){const t=Is(e,this.size,3);s.uniform3fv(this.addr,t)}function C_(s,e){const t=Is(e,this.size,4);s.uniform4fv(this.addr,t)}function P_(s,e){const t=Is(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function I_(s,e){const t=Is(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function L_(s,e){const t=Is(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function D_(s,e){s.uniform1iv(this.addr,e)}function N_(s,e){s.uniform2iv(this.addr,e)}function U_(s,e){s.uniform3iv(this.addr,e)}function F_(s,e){s.uniform4iv(this.addr,e)}function O_(s,e){s.uniform1uiv(this.addr,e)}function B_(s,e){s.uniform2uiv(this.addr,e)}function k_(s,e){s.uniform3uiv(this.addr,e)}function z_(s,e){s.uniform4uiv(this.addr,e)}function H_(s,e,t){const n=this.cache,i=e.length,r=Po(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ou,r[o])}function V_(s,e,t){const n=this.cache,i=e.length,r=Po(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ku,r[o])}function G_(s,e,t){const n=this.cache,i=e.length,r=Po(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||zu,r[o])}function W_(s,e,t){const n=this.cache,i=e.length,r=Po(t,i);Rt(n,r)||(s.uniform1iv(this.addr,r),Ct(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Bu,r[o])}function X_(s){switch(s){case 5126:return w_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return P_;case 35675:return I_;case 35676:return L_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return O_;case 36294:return B_;case 36295:return k_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return W_}}class q_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=T_(t.type)}}class Y_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=X_(t.type)}}class j_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function mh(s,e){s.seq.push(e),s.map[e.id]=e}function K_(s,e,t){const n=s.name,i=n.length;for(xa.lastIndex=0;;){const r=xa.exec(n),o=xa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){mh(t,l===void 0?new q_(a,s,e):new Y_(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new j_(a),mh(t,h)),t=h}}}class oo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);K_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function gh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Z_=37297;let $_=0;function J_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const _h=new je;function Q_(s){Qe._getMatrix(_h,Qe.workingColorSpace,s);const e=`mat3( ${_h.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(s)){case fo:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function xh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+J_(s.getShaderSource(e),a)}else return r}function e1(s,e){const t=Q_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t1(s,e){let t;switch(e){case Vf:t="Linear";break;case Gf:t="Reinhard";break;case Wf:t="Cineon";break;case Xf:t="ACESFilmic";break;case Yf:t="AgX";break;case jf:t="Neutral";break;case qf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jr=new D;function n1(){Qe.getLuminanceCoefficients(Jr);const s=Jr.x.toFixed(4),e=Jr.y.toFixed(4),t=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function s1(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r1(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function js(s){return s!==""}function vh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(s){return s.replace(o1,c1)}const a1=new Map;function c1(s,e){let t=Ke[e];if(t===void 0){const n=a1.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Mc(t)}const l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mh(s){return s.replace(l1,h1)}function h1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function u1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function f1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case bs:case Ss:e="ENVMAP_TYPE_CUBE";break;case To:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ss:e="ENVMAP_MODE_REFRACTION";break}return e}function p1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Jh:e="ENVMAP_BLENDING_MULTIPLY";break;case zf:e="ENVMAP_BLENDING_MIX";break;case Hf:e="ENVMAP_BLENDING_ADD";break}return e}function m1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function g1(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=u1(t),l=f1(t),u=d1(t),h=p1(t),f=m1(t),d=i1(t),m=s1(r),_=i.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(js).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(js).join(`
`),p.length>0&&(p+=`
`)):(g=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?Ke.tonemapping_pars_fragment:"",t.toneMapping!==_i?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,e1("linearToOutputTexel",t.outputColorSpace),n1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),o=Mc(o),o=vh(o,t),o=yh(o,t),a=Mc(a),a=vh(a,t),a=yh(a,t),o=Mh(o),a=Mh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=x+g+o,v=x+p+a,T=gh(i,i.VERTEX_SHADER,b),y=gh(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,y),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(C){if(s.debug.checkShaderErrors){const O=i.getProgramInfoLog(_)||"",F=i.getShaderInfoLog(T)||"",U=i.getShaderInfoLog(y)||"",B=O.trim(),N=F.trim(),k=U.trim();let A=!0,G=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(A=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,y);else{const $=xh(i,T,"vertex"),ne=xh(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+$+`
`+ne)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||k==="")&&(G=!1);G&&(C.diagnostics={runnable:A,programLog:B,vertexShader:{log:N,prefix:g},fragmentShader:{log:k,prefix:p}})}i.deleteShader(T),i.deleteShader(y),R=new oo(i,_),M=r1(i,_)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,Z_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=y,this}let _1=0;class x1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new v1(e),t.set(e,n)),n}}class v1{constructor(e){this.id=_1++,this.code=e,this.usedTimes=0}}function y1(s,e,t,n,i,r,o){const a=new fu,c=new x1,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,S,C,O,F){const U=O.fog,B=F.geometry,N=M.isMeshStandardMaterial?O.environment:null,k=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),A=k&&k.mapping===To?k.image.height:null,G=m[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ne=$!==void 0?$.length:0;let W=0;B.morphAttributes.position!==void 0&&(W=1),B.morphAttributes.normal!==void 0&&(W=2),B.morphAttributes.color!==void 0&&(W=3);let oe,ve,Ae,Z;if(G){const ot=Un[G];oe=ot.vertexShader,ve=ot.fragmentShader}else oe=M.vertexShader,ve=M.fragmentShader,c.update(M),Ae=c.getVertexShaderID(M),Z=c.getFragmentShaderID(M);const q=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),re=F.isInstancedMesh===!0,j=F.isBatchedMesh===!0,ae=!!M.map,ye=!!M.matcap,L=!!k,Ue=!!M.aoMap,Se=!!M.lightMap,Ie=!!M.bumpMap,Ee=!!M.normalMap,tt=!!M.displacementMap,K=!!M.emissiveMap,H=!!M.metalnessMap,he=!!M.roughnessMap,Pe=M.anisotropy>0,I=M.clearcoat>0,w=M.dispersion>0,V=M.iridescence>0,J=M.sheen>0,ie=M.transmission>0,Q=Pe&&!!M.anisotropyMap,Re=I&&!!M.clearcoatMap,ue=I&&!!M.clearcoatNormalMap,Te=I&&!!M.clearcoatRoughnessMap,se=V&&!!M.iridescenceMap,ce=V&&!!M.iridescenceThicknessMap,be=J&&!!M.sheenColorMap,Be=J&&!!M.sheenRoughnessMap,me=!!M.specularMap,_e=!!M.specularColorMap,We=!!M.specularIntensityMap,z=ie&&!!M.transmissionMap,fe=ie&&!!M.thicknessMap,ge=!!M.gradientMap,De=!!M.alphaMap,de=M.alphaTest>0,le=!!M.alphaHash,Oe=!!M.extensions;let qe=_i;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(qe=s.toneMapping);const mt={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:oe,fragmentShader:ve,defines:M.defines,customVertexShaderID:Ae,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:j,batchingColor:j&&F._colorsTexture!==null,instancing:re,instancingColor:re&&F.instanceColor!==null,instancingMorph:re&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Xt,alphaToCoverage:!!M.alphaToCoverage,map:ae,matcap:ye,envMap:L,envMapMode:L&&k.mapping,envMapCubeUVHeight:A,aoMap:Ue,lightMap:Se,bumpMap:Ie,normalMap:Ee,displacementMap:f&&tt,emissiveMap:K,normalMapObjectSpace:Ee&&M.normalMapType===id,normalMapTangentSpace:Ee&&M.normalMapType===Oc,metalnessMap:H,roughnessMap:he,anisotropy:Pe,anisotropyMap:Q,clearcoat:I,clearcoatMap:Re,clearcoatNormalMap:ue,clearcoatRoughnessMap:Te,dispersion:w,iridescence:V,iridescenceMap:se,iridescenceThicknessMap:ce,sheen:J,sheenColorMap:be,sheenRoughnessMap:Be,specularMap:me,specularColorMap:_e,specularIntensityMap:We,transmission:ie,transmissionMap:z,thicknessMap:fe,gradientMap:ge,opaque:M.transparent===!1&&M.blending===xs&&M.alphaToCoverage===!1,alphaMap:De,alphaTest:de,alphaHash:le,combine:M.combine,mapUv:ae&&_(M.map.channel),aoMapUv:Ue&&_(M.aoMap.channel),lightMapUv:Se&&_(M.lightMap.channel),bumpMapUv:Ie&&_(M.bumpMap.channel),normalMapUv:Ee&&_(M.normalMap.channel),displacementMapUv:tt&&_(M.displacementMap.channel),emissiveMapUv:K&&_(M.emissiveMap.channel),metalnessMapUv:H&&_(M.metalnessMap.channel),roughnessMapUv:he&&_(M.roughnessMap.channel),anisotropyMapUv:Q&&_(M.anisotropyMap.channel),clearcoatMapUv:Re&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:be&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Be&&_(M.sheenRoughnessMap.channel),specularMapUv:me&&_(M.specularMap.channel),specularColorMapUv:_e&&_(M.specularColorMap.channel),specularIntensityMapUv:We&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:fe&&_(M.thicknessMap.channel),alphaMapUv:De&&_(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ee||Pe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!B.attributes.uv&&(ae||De),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:xe,skinning:F.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:W,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:qe,decodeVideoTexture:ae&&M.map.isVideoTexture===!0&&Qe.getTransfer(M.map.colorSpace)===ut,decodeVideoTextureEmissive:K&&M.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(M.emissiveMap.colorSpace)===ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fn,flipSided:M.side===Ft,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(x(S,M),b(S,M),S.push(s.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function x(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function b(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const S=m[M.type];let C;if(S){const O=Un[S];C=jd.clone(O.uniforms)}else C=M.uniforms;return C}function T(M,S){let C;for(let O=0,F=u.length;O<F;O++){const U=u[O];if(U.cacheKey===S){C=U,++C.usedTimes;break}}return C===void 0&&(C=new g1(s,S,M,r),u.push(C)),C}function y(M){if(--M.usedTimes===0){const S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function E(M){c.remove(M)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:y,releaseShaderCache:E,programs:u,dispose:R}}function M1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function b1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Sh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Eh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,m,_,g){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),e++,p}function a(h,f,d,m,_,g){const p=o(h,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function c(h,f,d,m,_,g){const p=o(h,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function l(h,f){t.length>1&&t.sort(h||b1),n.length>1&&n.sort(f||Sh),i.length>1&&i.sort(f||Sh)}function u(){for(let h=e,f=s.length;h<f;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function S1(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Eh,s.set(n,[o])):i>=r.length?(o=new Eh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function E1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Le};break;case"SpotLight":t={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new D,halfWidth:new D,halfHeight:new D};break}return s[e.id]=t,t}}}function T1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let w1=0;function A1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function R1(s){const e=new E1,t=T1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const i=new D,r=new Xe,o=new Xe;function a(l){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,x=0,b=0,v=0,T=0,y=0,E=0;l.sort(A1);for(let M=0,S=l.length;M<S;M++){const C=l[M],O=C.color,F=C.intensity,U=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=O.r*F,h+=O.g*F,f+=O.b*F;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],F);E++}else if(C.isDirectionalLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const k=C.shadow,A=t.get(C);A.shadowIntensity=k.intensity,A.shadowBias=k.bias,A.shadowNormalBias=k.normalBias,A.shadowRadius=k.radius,A.shadowMapSize=k.mapSize,n.directionalShadow[d]=A,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=N,d++}else if(C.isSpotLight){const N=e.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(O).multiplyScalar(F),N.distance=U,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[_]=N;const k=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,k.updateMatrices(C),C.castShadow&&y++),n.spotLightMatrix[_]=k.matrix,C.castShadow){const A=t.get(C);A.shadowIntensity=k.intensity,A.shadowBias=k.bias,A.shadowNormalBias=k.normalBias,A.shadowRadius=k.radius,A.shadowMapSize=k.mapSize,n.spotShadow[_]=A,n.spotShadowMap[_]=B,v++}_++}else if(C.isRectAreaLight){const N=e.get(C);N.color.copy(O).multiplyScalar(F),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=N,g++}else if(C.isPointLight){const N=e.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){const k=C.shadow,A=t.get(C);A.shadowIntensity=k.intensity,A.shadowBias=k.bias,A.shadowNormalBias=k.normalBias,A.shadowRadius=k.radius,A.shadowMapSize=k.mapSize,A.shadowCameraNear=k.camera.near,A.shadowCameraFar=k.camera.far,n.pointShadow[m]=A,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=C.shadow.matrix,b++}n.point[m]=N,m++}else if(C.isHemisphereLight){const N=e.get(C);N.skyColor.copy(C.color).multiplyScalar(F),N.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=N,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==b||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+T-y,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,R.directionalLength=d,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=b,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=E,n.version=w1++)}function c(l,u){let h=0,f=0,d=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const b=l[p];if(b.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),h++}else if(b.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(b.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Th(s){const e=new R1(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function C1(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Th(s),e.set(i,[a])):r>=o.length?(a=new Th(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`;function L1(s,e,t){let n=new Ao;const i=new Me,r=new Me,o=new rt,a=new Ap({depthPacking:nd}),c=new Rp,l={},u=t.maxTextureSize,h={[ei]:Ft,[Ft]:ei,[fn]:fn},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:P1,fragmentShader:I1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Et;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Je(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let p=this.type;this.render=function(y,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const M=s.getRenderTarget(),S=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),O=s.state;O.setBlending(gi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const F=p!==Kn&&this.type===Kn,U=p===Kn&&this.type!==Kn;for(let B=0,N=y.length;B<N;B++){const k=y[B],A=k.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;i.copy(A.mapSize);const G=A.getFrameExtents();if(i.multiply(G),r.copy(A.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/G.x),i.x=r.x*G.x,A.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/G.y),i.y=r.y*G.y,A.mapSize.y=r.y)),A.map===null||F===!0||U===!0){const ne=this.type!==Kn?{minFilter:Wt,magFilter:Wt}:{};A.map!==null&&A.map.dispose(),A.map=new ki(i.x,i.y,ne),A.map.texture.name=k.name+".shadowMap",A.camera.updateProjectionMatrix()}s.setRenderTarget(A.map),s.clear();const $=A.getViewportCount();for(let ne=0;ne<$;ne++){const W=A.getViewport(ne);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(o),A.updateMatrices(k,ne),n=A.getFrustum(),v(E,R,A.camera,k,this.type)}A.isPointLightShadow!==!0&&this.type===Kn&&x(A,R),A.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(M,S,C)};function x(y,E){const R=e.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ki(i.x,i.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(E,null,R,f,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(E,null,R,d,_,null)}function b(y,E,R,M){let S=null;const C=R.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const O=S.uuid,F=E.uuid;let U=l[O];U===void 0&&(U={},l[O]=U);let B=U[F];B===void 0&&(B=S.clone(),U[F]=B,E.addEventListener("dispose",T)),S=B}if(S.visible=E.visible,S.wireframe=E.wireframe,M===Kn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=s.properties.get(S);O.light=R}return S}function v(y,E,R,M,S){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Kn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,y.matrixWorld);const F=e.update(y),U=y.material;if(Array.isArray(U)){const B=F.groups;for(let N=0,k=B.length;N<k;N++){const A=B[N],G=U[A.materialIndex];if(G&&G.visible){const $=b(y,G,M,S);y.onBeforeShadow(s,y,E,R,F,$,A),s.renderBufferDirect(R,null,F,$,y,A),y.onAfterShadow(s,y,E,R,F,$,A)}}}else if(U.visible){const B=b(y,U,M,S);y.onBeforeShadow(s,y,E,R,F,B,null),s.renderBufferDirect(R,null,F,B,y,null),y.onAfterShadow(s,y,E,R,F,B,null)}}const O=y.children;for(let F=0,U=O.length;F<U;F++)v(O[F],E,R,M,S)}function T(y){y.target.removeEventListener("dispose",T);for(const R in l){const M=l[R],S=y.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const D1={[Na]:Ua,[Fa]:ka,[Oa]:za,[Ms]:Ba,[Ua]:Na,[ka]:Fa,[za]:Oa,[Ba]:Ms};function N1(s,e){function t(){let z=!1;const fe=new rt;let ge=null;const De=new rt(0,0,0,0);return{setMask:function(de){ge!==de&&!z&&(s.colorMask(de,de,de,de),ge=de)},setLocked:function(de){z=de},setClear:function(de,le,Oe,qe,mt){mt===!0&&(de*=qe,le*=qe,Oe*=qe),fe.set(de,le,Oe,qe),De.equals(fe)===!1&&(s.clearColor(de,le,Oe,qe),De.copy(fe))},reset:function(){z=!1,ge=null,De.set(-1,0,0,0)}}}function n(){let z=!1,fe=!1,ge=null,De=null,de=null;return{setReversed:function(le){if(fe!==le){const Oe=e.get("EXT_clip_control");le?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),fe=le;const qe=de;de=null,this.setClear(qe)}},getReversed:function(){return fe},setTest:function(le){le?q(s.DEPTH_TEST):xe(s.DEPTH_TEST)},setMask:function(le){ge!==le&&!z&&(s.depthMask(le),ge=le)},setFunc:function(le){if(fe&&(le=D1[le]),De!==le){switch(le){case Na:s.depthFunc(s.NEVER);break;case Ua:s.depthFunc(s.ALWAYS);break;case Fa:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case Oa:s.depthFunc(s.EQUAL);break;case Ba:s.depthFunc(s.GEQUAL);break;case ka:s.depthFunc(s.GREATER);break;case za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}De=le}},setLocked:function(le){z=le},setClear:function(le){de!==le&&(fe&&(le=1-le),s.clearDepth(le),de=le)},reset:function(){z=!1,ge=null,De=null,de=null,fe=!1}}}function i(){let z=!1,fe=null,ge=null,De=null,de=null,le=null,Oe=null,qe=null,mt=null;return{setTest:function(ot){z||(ot?q(s.STENCIL_TEST):xe(s.STENCIL_TEST))},setMask:function(ot){fe!==ot&&!z&&(s.stencilMask(ot),fe=ot)},setFunc:function(ot,Hn,Pn){(ge!==ot||De!==Hn||de!==Pn)&&(s.stencilFunc(ot,Hn,Pn),ge=ot,De=Hn,de=Pn)},setOp:function(ot,Hn,Pn){(le!==ot||Oe!==Hn||qe!==Pn)&&(s.stencilOp(ot,Hn,Pn),le=ot,Oe=Hn,qe=Pn)},setLocked:function(ot){z=ot},setClear:function(ot){mt!==ot&&(s.clearStencil(ot),mt=ot)},reset:function(){z=!1,fe=null,ge=null,De=null,de=null,le=null,Oe=null,qe=null,mt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,b=null,v=null,T=null,y=null,E=new Le(0,0,0),R=0,M=!1,S=null,C=null,O=null,F=null,U=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,k=0;const A=s.getParameter(s.VERSION);A.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(A)[1]),N=k>=1):A.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),N=k>=2);let G=null,$={};const ne=s.getParameter(s.SCISSOR_BOX),W=s.getParameter(s.VIEWPORT),oe=new rt().fromArray(ne),ve=new rt().fromArray(W);function Ae(z,fe,ge,De){const de=new Uint8Array(4),le=s.createTexture();s.bindTexture(z,le),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<ge;Oe++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,De,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(fe+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return le}const Z={};Z[s.TEXTURE_2D]=Ae(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=Ae(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=Ae(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=Ae(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(s.DEPTH_TEST),o.setFunc(Ms),Ie(!1),Ee(ll),q(s.CULL_FACE),Ue(gi);function q(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function xe(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function re(z,fe){return h[z]!==fe?(s.bindFramebuffer(z,fe),h[z]=fe,z===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=fe),z===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function j(z,fe){let ge=d,De=!1;if(z){ge=f.get(fe),ge===void 0&&(ge=[],f.set(fe,ge));const de=z.textures;if(ge.length!==de.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let le=0,Oe=de.length;le<Oe;le++)ge[le]=s.COLOR_ATTACHMENT0+le;ge.length=de.length,De=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,De=!0);De&&s.drawBuffers(ge)}function ae(z){return m!==z?(s.useProgram(z),m=z,!0):!1}const ye={[Ni]:s.FUNC_ADD,[Sf]:s.FUNC_SUBTRACT,[Ef]:s.FUNC_REVERSE_SUBTRACT};ye[Tf]=s.MIN,ye[wf]=s.MAX;const L={[Af]:s.ZERO,[Rf]:s.ONE,[Cf]:s.SRC_COLOR,[La]:s.SRC_ALPHA,[Uf]:s.SRC_ALPHA_SATURATE,[Df]:s.DST_COLOR,[If]:s.DST_ALPHA,[Pf]:s.ONE_MINUS_SRC_COLOR,[Da]:s.ONE_MINUS_SRC_ALPHA,[Nf]:s.ONE_MINUS_DST_COLOR,[Lf]:s.ONE_MINUS_DST_ALPHA,[Ff]:s.CONSTANT_COLOR,[Of]:s.ONE_MINUS_CONSTANT_COLOR,[Bf]:s.CONSTANT_ALPHA,[kf]:s.ONE_MINUS_CONSTANT_ALPHA};function Ue(z,fe,ge,De,de,le,Oe,qe,mt,ot){if(z===gi){_===!0&&(xe(s.BLEND),_=!1);return}if(_===!1&&(q(s.BLEND),_=!0),z!==bf){if(z!==g||ot!==M){if((p!==Ni||v!==Ni)&&(s.blendEquation(s.FUNC_ADD),p=Ni,v=Ni),ot)switch(z){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ia:s.blendFunc(s.ONE,s.ONE);break;case hl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ul:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ia:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case hl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ul:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,b=null,T=null,y=null,E.set(0,0,0),R=0,g=z,M=ot}return}de=de||fe,le=le||ge,Oe=Oe||De,(fe!==p||de!==v)&&(s.blendEquationSeparate(ye[fe],ye[de]),p=fe,v=de),(ge!==x||De!==b||le!==T||Oe!==y)&&(s.blendFuncSeparate(L[ge],L[De],L[le],L[Oe]),x=ge,b=De,T=le,y=Oe),(qe.equals(E)===!1||mt!==R)&&(s.blendColor(qe.r,qe.g,qe.b,mt),E.copy(qe),R=mt),g=z,M=!1}function Se(z,fe){z.side===fn?xe(s.CULL_FACE):q(s.CULL_FACE);let ge=z.side===Ft;fe&&(ge=!ge),Ie(ge),z.blending===xs&&z.transparent===!1?Ue(gi):Ue(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const De=z.stencilWrite;a.setTest(De),De&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),K(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):xe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(z){S!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),S=z)}function Ee(z){z!==vf?(q(s.CULL_FACE),z!==C&&(z===ll?s.cullFace(s.BACK):z===yf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xe(s.CULL_FACE),C=z}function tt(z){z!==O&&(N&&s.lineWidth(z),O=z)}function K(z,fe,ge){z?(q(s.POLYGON_OFFSET_FILL),(F!==fe||U!==ge)&&(s.polygonOffset(fe,ge),F=fe,U=ge)):xe(s.POLYGON_OFFSET_FILL)}function H(z){z?q(s.SCISSOR_TEST):xe(s.SCISSOR_TEST)}function he(z){z===void 0&&(z=s.TEXTURE0+B-1),G!==z&&(s.activeTexture(z),G=z)}function Pe(z,fe,ge){ge===void 0&&(G===null?ge=s.TEXTURE0+B-1:ge=G);let De=$[ge];De===void 0&&(De={type:void 0,texture:void 0},$[ge]=De),(De.type!==z||De.texture!==fe)&&(G!==ge&&(s.activeTexture(ge),G=ge),s.bindTexture(z,fe||Z[z]),De.type=z,De.texture=fe)}function I(){const z=$[G];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{s.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{s.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{s.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(){try{s.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ue(){try{s.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Te(){try{s.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{s.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{s.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(z){oe.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),oe.copy(z))}function Be(z){ve.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),ve.copy(z))}function me(z,fe){let ge=l.get(fe);ge===void 0&&(ge=new WeakMap,l.set(fe,ge));let De=ge.get(z);De===void 0&&(De=s.getUniformBlockIndex(fe,z.name),ge.set(z,De))}function _e(z,fe){const De=l.get(fe).get(z);c.get(fe)!==De&&(s.uniformBlockBinding(fe,De,z.__bindingPointIndex),c.set(fe,De))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},G=null,$={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,x=null,b=null,v=null,T=null,y=null,E=new Le(0,0,0),R=0,M=!1,S=null,C=null,O=null,F=null,U=null,oe.set(0,0,s.canvas.width,s.canvas.height),ve.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:xe,bindFramebuffer:re,drawBuffers:j,useProgram:ae,setBlending:Ue,setMaterial:Se,setFlipSided:Ie,setCullFace:Ee,setLineWidth:tt,setPolygonOffset:K,setScissorTest:H,activeTexture:he,bindTexture:Pe,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:se,texImage3D:ce,updateUBOMapping:me,uniformBlockBinding:_e,texStorage2D:ue,texStorage3D:Te,texSubImage2D:J,texSubImage3D:ie,compressedTexSubImage2D:Q,compressedTexSubImage3D:Re,scissor:be,viewport:Be,reset:We}}function U1(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return d?new OffscreenCanvas(I,w):lr("canvas")}function _(I,w,V){let J=1;const ie=Pe(I);if((ie.width>V||ie.height>V)&&(J=V/Math.max(ie.width,ie.height)),J<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Q=Math.floor(J*ie.width),Re=Math.floor(J*ie.height);h===void 0&&(h=m(Q,Re));const ue=w?m(Q,Re):h;return ue.width=Q,ue.height=Re,ue.getContext("2d").drawImage(I,0,0,Q,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Re+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,w,V,J,ie=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Q=w;if(w===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),w===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RG8UI),V===s.UNSIGNED_SHORT&&(Q=s.RG16UI),V===s.UNSIGNED_INT&&(Q=s.RG32UI),V===s.BYTE&&(Q=s.RG8I),V===s.SHORT&&(Q=s.RG16I),V===s.INT&&(Q=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),V===s.UNSIGNED_INT&&(Q=s.RGB32UI),V===s.BYTE&&(Q=s.RGB8I),V===s.SHORT&&(Q=s.RGB16I),V===s.INT&&(Q=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),V===s.UNSIGNED_INT&&(Q=s.RGBA32UI),V===s.BYTE&&(Q=s.RGBA8I),V===s.SHORT&&(Q=s.RGBA16I),V===s.INT&&(Q=s.RGBA32I)),w===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),w===s.RGBA){const Re=ie?fo:Qe.getTransfer(J);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=Re===ut?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(I,w){let V;return I?w===null||w===Bi||w===sr?V=s.DEPTH24_STENCIL8:w===Tn?V=s.DEPTH32F_STENCIL8:w===ir&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Bi||w===sr?V=s.DEPTH_COMPONENT24:w===Tn?V=s.DEPTH_COMPONENT32F:w===ir&&(V=s.DEPTH_COMPONENT16),V}function T(I,w){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Wt&&I.minFilter!==jt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function y(I){const w=I.target;w.removeEventListener("dispose",y),R(w),w.isVideoTexture&&u.delete(w)}function E(I){const w=I.target;w.removeEventListener("dispose",E),S(w)}function R(I){const w=n.get(I);if(w.__webglInit===void 0)return;const V=I.source,J=f.get(V);if(J){const ie=J[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(I),Object.keys(J).length===0&&f.delete(V)}n.remove(I)}function M(I){const w=n.get(I);s.deleteTexture(w.__webglTexture);const V=I.source,J=f.get(V);delete J[w.__cacheKey],o.memory.textures--}function S(I){const w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let ie=0;ie<w.__webglFramebuffer[J].length;ie++)s.deleteFramebuffer(w.__webglFramebuffer[J][ie]);else s.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)s.deleteFramebuffer(w.__webglFramebuffer[J]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=I.textures;for(let J=0,ie=V.length;J<ie;J++){const Q=n.get(V[J]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[J])}n.remove(I)}let C=0;function O(){C=0}function F(){const I=C;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),C+=1,I}function U(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function B(I,w){const V=n.get(I);if(I.isVideoTexture&&H(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){const J=I.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,I,w);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function N(I,w){const V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Z(V,I,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function k(I,w){const V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){Z(V,I,w);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function A(I,w){const V=n.get(I);if(I.version>0&&V.__version!==I.version){q(V,I,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}const G={[xi]:s.REPEAT,[pi]:s.CLAMP_TO_EDGE,[ho]:s.MIRRORED_REPEAT},$={[Wt]:s.NEAREST,[eu]:s.NEAREST_MIPMAP_NEAREST,[Ys]:s.NEAREST_MIPMAP_LINEAR,[jt]:s.LINEAR,[to]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},ne={[sd]:s.NEVER,[hd]:s.ALWAYS,[rd]:s.LESS,[lu]:s.LEQUAL,[od]:s.EQUAL,[ld]:s.GEQUAL,[ad]:s.GREATER,[cd]:s.NOTEQUAL};function W(I,w){if(w.type===Tn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===jt||w.magFilter===to||w.magFilter===Ys||w.magFilter===Fn||w.minFilter===jt||w.minFilter===to||w.minFilter===Ys||w.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,G[w.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,G[w.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,G[w.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,$[w.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,$[w.minFilter]),w.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ne[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Wt||w.minFilter!==Ys&&w.minFilter!==Fn||w.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function oe(I,w){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",y));const J=w.source;let ie=f.get(J);ie===void 0&&(ie={},f.set(J,ie));const Q=U(w);if(Q!==I.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[Q].usedTimes++;const Re=ie[I.__cacheKey];Re!==void 0&&(ie[I.__cacheKey].usedTimes--,Re.usedTimes===0&&M(w)),I.__cacheKey=Q,I.__webglTexture=ie[Q].texture}return V}function ve(I,w,V){return Math.floor(Math.floor(I/V)/w)}function Ae(I,w,V,J){const Q=I.updateRanges;if(Q.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,V,J,w.data);else{Q.sort((ce,be)=>ce.start-be.start);let Re=0;for(let ce=1;ce<Q.length;ce++){const be=Q[Re],Be=Q[ce],me=be.start+be.count,_e=ve(Be.start,w.width,4),We=ve(be.start,w.width,4);Be.start<=me+1&&_e===We&&ve(Be.start+Be.count-1,w.width,4)===_e?be.count=Math.max(be.count,Be.start+Be.count-be.start):(++Re,Q[Re]=Be)}Q.length=Re+1;const ue=s.getParameter(s.UNPACK_ROW_LENGTH),Te=s.getParameter(s.UNPACK_SKIP_PIXELS),se=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let ce=0,be=Q.length;ce<be;ce++){const Be=Q[ce],me=Math.floor(Be.start/4),_e=Math.ceil(Be.count/4),We=me%w.width,z=Math.floor(me/w.width),fe=_e,ge=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,We),s.pixelStorei(s.UNPACK_SKIP_ROWS,z),t.texSubImage2D(s.TEXTURE_2D,0,We,z,fe,ge,V,J,w.data)}I.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ue),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),s.pixelStorei(s.UNPACK_SKIP_ROWS,se)}}function Z(I,w,V){let J=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=s.TEXTURE_3D);const ie=oe(I,w),Q=w.source;t.bindTexture(J,I.__webglTexture,s.TEXTURE0+V);const Re=n.get(Q);if(Q.version!==Re.__version||ie===!0){t.activeTexture(s.TEXTURE0+V);const ue=Qe.getPrimaries(Qe.workingColorSpace),Te=w.colorSpace===di?null:Qe.getPrimaries(w.colorSpace),se=w.colorSpace===di||ue===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ce=_(w.image,!1,i.maxTextureSize);ce=he(w,ce);const be=r.convert(w.format,w.colorSpace),Be=r.convert(w.type);let me=b(w.internalFormat,be,Be,w.colorSpace,w.isVideoTexture);W(J,w);let _e;const We=w.mipmaps,z=w.isVideoTexture!==!0,fe=Re.__version===void 0||ie===!0,ge=Q.dataReady,De=T(w,ce);if(w.isDepthTexture)me=v(w.format===or,w.type),fe&&(z?t.texStorage2D(s.TEXTURE_2D,1,me,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,me,ce.width,ce.height,0,be,Be,null));else if(w.isDataTexture)if(We.length>0){z&&fe&&t.texStorage2D(s.TEXTURE_2D,De,me,We[0].width,We[0].height);for(let de=0,le=We.length;de<le;de++)_e=We[de],z?ge&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,_e.width,_e.height,be,Be,_e.data):t.texImage2D(s.TEXTURE_2D,de,me,_e.width,_e.height,0,be,Be,_e.data);w.generateMipmaps=!1}else z?(fe&&t.texStorage2D(s.TEXTURE_2D,De,me,ce.width,ce.height),ge&&Ae(w,ce,be,Be)):t.texImage2D(s.TEXTURE_2D,0,me,ce.width,ce.height,0,be,Be,ce.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){z&&fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,me,We[0].width,We[0].height,ce.depth);for(let de=0,le=We.length;de<le;de++)if(_e=We[de],w.format!==pn)if(be!==null)if(z){if(ge)if(w.layerUpdates.size>0){const Oe=th(_e.width,_e.height,w.format,w.type);for(const qe of w.layerUpdates){const mt=_e.data.subarray(qe*Oe/_e.data.BYTES_PER_ELEMENT,(qe+1)*Oe/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,qe,_e.width,_e.height,1,be,mt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,_e.width,_e.height,ce.depth,be,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,de,me,_e.width,_e.height,ce.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ge&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,de,0,0,0,_e.width,_e.height,ce.depth,be,Be,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,de,me,_e.width,_e.height,ce.depth,0,be,Be,_e.data)}else{z&&fe&&t.texStorage2D(s.TEXTURE_2D,De,me,We[0].width,We[0].height);for(let de=0,le=We.length;de<le;de++)_e=We[de],w.format!==pn?be!==null?z?ge&&t.compressedTexSubImage2D(s.TEXTURE_2D,de,0,0,_e.width,_e.height,be,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,de,me,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ge&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,_e.width,_e.height,be,Be,_e.data):t.texImage2D(s.TEXTURE_2D,de,me,_e.width,_e.height,0,be,Be,_e.data)}else if(w.isDataArrayTexture)if(z){if(fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,me,ce.width,ce.height,ce.depth),ge)if(w.layerUpdates.size>0){const de=th(ce.width,ce.height,w.format,w.type);for(const le of w.layerUpdates){const Oe=ce.data.subarray(le*de/ce.data.BYTES_PER_ELEMENT,(le+1)*de/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,le,ce.width,ce.height,1,be,Be,Oe)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,be,Be,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,me,ce.width,ce.height,ce.depth,0,be,Be,ce.data);else if(w.isData3DTexture)z?(fe&&t.texStorage3D(s.TEXTURE_3D,De,me,ce.width,ce.height,ce.depth),ge&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,be,Be,ce.data)):t.texImage3D(s.TEXTURE_3D,0,me,ce.width,ce.height,ce.depth,0,be,Be,ce.data);else if(w.isFramebufferTexture){if(fe)if(z)t.texStorage2D(s.TEXTURE_2D,De,me,ce.width,ce.height);else{let de=ce.width,le=ce.height;for(let Oe=0;Oe<De;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,me,de,le,0,be,Be,null),de>>=1,le>>=1}}else if(We.length>0){if(z&&fe){const de=Pe(We[0]);t.texStorage2D(s.TEXTURE_2D,De,me,de.width,de.height)}for(let de=0,le=We.length;de<le;de++)_e=We[de],z?ge&&t.texSubImage2D(s.TEXTURE_2D,de,0,0,be,Be,_e):t.texImage2D(s.TEXTURE_2D,de,me,be,Be,_e);w.generateMipmaps=!1}else if(z){if(fe){const de=Pe(ce);t.texStorage2D(s.TEXTURE_2D,De,me,de.width,de.height)}ge&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Be,ce)}else t.texImage2D(s.TEXTURE_2D,0,me,be,Be,ce);g(w)&&p(J),Re.__version=Q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function q(I,w,V){if(w.image.length!==6)return;const J=oe(I,w),ie=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+V);const Q=n.get(ie);if(ie.version!==Q.__version||J===!0){t.activeTexture(s.TEXTURE0+V);const Re=Qe.getPrimaries(Qe.workingColorSpace),ue=w.colorSpace===di?null:Qe.getPrimaries(w.colorSpace),Te=w.colorSpace===di||Re===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const se=w.isCompressedTexture||w.image[0].isCompressedTexture,ce=w.image[0]&&w.image[0].isDataTexture,be=[];for(let le=0;le<6;le++)!se&&!ce?be[le]=_(w.image[le],!0,i.maxCubemapSize):be[le]=ce?w.image[le].image:w.image[le],be[le]=he(w,be[le]);const Be=be[0],me=r.convert(w.format,w.colorSpace),_e=r.convert(w.type),We=b(w.internalFormat,me,_e,w.colorSpace),z=w.isVideoTexture!==!0,fe=Q.__version===void 0||J===!0,ge=ie.dataReady;let De=T(w,Be);W(s.TEXTURE_CUBE_MAP,w);let de;if(se){z&&fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,We,Be.width,Be.height);for(let le=0;le<6;le++){de=be[le].mipmaps;for(let Oe=0;Oe<de.length;Oe++){const qe=de[Oe];w.format!==pn?me!==null?z?ge&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,0,0,qe.width,qe.height,me,qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,We,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,0,0,qe.width,qe.height,me,_e,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe,We,qe.width,qe.height,0,me,_e,qe.data)}}}else{if(de=w.mipmaps,z&&fe){de.length>0&&De++;const le=Pe(be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,We,le.width,le.height)}for(let le=0;le<6;le++)if(ce){z?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,be[le].width,be[le].height,me,_e,be[le].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,We,be[le].width,be[le].height,0,me,_e,be[le].data);for(let Oe=0;Oe<de.length;Oe++){const mt=de[Oe].image[le].image;z?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,0,0,mt.width,mt.height,me,_e,mt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,We,mt.width,mt.height,0,me,_e,mt.data)}}else{z?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,me,_e,be[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,We,me,_e,be[le]);for(let Oe=0;Oe<de.length;Oe++){const qe=de[Oe];z?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,0,0,me,_e,qe.image[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,Oe+1,We,me,_e,qe.image[le])}}}g(w)&&p(s.TEXTURE_CUBE_MAP),Q.__version=ie.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function xe(I,w,V,J,ie,Q){const Re=r.convert(V.format,V.colorSpace),ue=r.convert(V.type),Te=b(V.internalFormat,Re,ue,V.colorSpace),se=n.get(w),ce=n.get(V);if(ce.__renderTarget=w,!se.__hasExternalTextures){const be=Math.max(1,w.width>>Q),Be=Math.max(1,w.height>>Q);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,Te,be,Be,w.depth,0,Re,ue,null):t.texImage2D(ie,Q,Te,be,Be,0,Re,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),K(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ie,ce.__webglTexture,0,tt(w)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ie,ce.__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(I,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,I),w.depthBuffer){const J=w.depthTexture,ie=J&&J.isDepthTexture?J.type:null,Q=v(w.stencilBuffer,ie),Re=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=tt(w);K(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,Q,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,Q,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Q,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,I)}else{const J=w.textures;for(let ie=0;ie<J.length;ie++){const Q=J[ie],Re=r.convert(Q.format,Q.colorSpace),ue=r.convert(Q.type),Te=b(Q.internalFormat,Re,ue,Q.colorSpace),se=tt(w);V&&K(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,Te,w.width,w.height):K(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,Te,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Te,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function j(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),B(w.depthTexture,0);const ie=J.__webglTexture,Q=tt(w);if(w.depthTexture.format===rr)K(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else if(w.depthTexture.format===or)K(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ae(I){const w=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const J=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",ie)};J.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=J}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const J=I.texture.mipmaps;J&&J.length>0?j(w.__webglFramebuffer[0],I):j(w.__webglFramebuffer,I)}else if(V){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=s.createRenderbuffer(),re(w.__webglDepthbuffer[J],I,!1);else{const ie=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,Q)}}else{const J=I.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),re(w.__webglDepthbuffer,I,!1);else{const ie=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,Q)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(I,w,V){const J=n.get(I);w!==void 0&&xe(J.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&ae(I)}function L(I){const w=I.texture,V=n.get(I),J=n.get(w);I.addEventListener("dispose",E);const ie=I.textures,Q=I.isWebGLCubeRenderTarget===!0,Re=ie.length>1;if(Re||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=w.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ue]=[];for(let Te=0;Te<w.mipmaps.length;Te++)V.__webglFramebuffer[ue][Te]=s.createFramebuffer()}else V.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ue=0;ue<w.mipmaps.length;ue++)V.__webglFramebuffer[ue]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Re)for(let ue=0,Te=ie.length;ue<Te;ue++){const se=n.get(ie[ue]);se.__webglTexture===void 0&&(se.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&K(I)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ue=0;ue<ie.length;ue++){const Te=ie[ue];V.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ue]);const se=r.convert(Te.format,Te.colorSpace),ce=r.convert(Te.type),be=b(Te.internalFormat,se,ce,Te.colorSpace,I.isXRRenderTarget===!0),Be=tt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,be,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,V.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),re(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),W(s.TEXTURE_CUBE_MAP,w);for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)xe(V.__webglFramebuffer[ue][Te],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te);else xe(V.__webglFramebuffer[ue],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(w)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ue=0,Te=ie.length;ue<Te;ue++){const se=ie[ue],ce=n.get(se);let be=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(be,ce.__webglTexture),W(be,se),xe(V.__webglFramebuffer,I,se,s.COLOR_ATTACHMENT0+ue,be,0),g(se)&&p(be)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),W(ue,w),w.mipmaps&&w.mipmaps.length>0)for(let Te=0;Te<w.mipmaps.length;Te++)xe(V.__webglFramebuffer[Te],I,w,s.COLOR_ATTACHMENT0,ue,Te);else xe(V.__webglFramebuffer,I,w,s.COLOR_ATTACHMENT0,ue,0);g(w)&&p(ue),t.unbindTexture()}I.depthBuffer&&ae(I)}function Ue(I){const w=I.textures;for(let V=0,J=w.length;V<J;V++){const ie=w[V];if(g(ie)){const Q=x(I),Re=n.get(ie).__webglTexture;t.bindTexture(Q,Re),p(Q),t.unbindTexture()}}}const Se=[],Ie=[];function Ee(I){if(I.samples>0){if(K(I)===!1){const w=I.textures,V=I.width,J=I.height;let ie=s.COLOR_BUFFER_BIT;const Q=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(I),ue=w.length>1;if(ue)for(let se=0;se<w.length;se++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Te=I.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let se=0;se<w.length;se++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[se]);const ce=n.get(w[se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ce,0)}s.blitFramebuffer(0,0,V,J,0,0,V,J,ie,s.NEAREST),c===!0&&(Se.length=0,Ie.length=0,Se.push(s.COLOR_ATTACHMENT0+se),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Se.push(Q),Ie.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ie)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Se))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let se=0;se<w.length;se++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,Re.__webglColorRenderbuffer[se]);const ce=n.get(w[se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.TEXTURE_2D,ce,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const w=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function tt(I){return Math.min(i.maxSamples,I.samples)}function K(I){const w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function H(I){const w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function he(I,w){const V=I.colorSpace,J=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==Xt&&V!==di&&(Qe.getTransfer(V)===ut?(J!==pn||ie!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Pe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=A,this.rebindTextures=ye,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=K}function F1(s,e){function t(n,i=di){let r;const o=Qe.getTransfer(i);if(n===kn)return s.UNSIGNED_BYTE;if(n===Ic)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===iu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===su)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return s.BYTE;if(n===nu)return s.SHORT;if(n===ir)return s.UNSIGNED_SHORT;if(n===Pc)return s.INT;if(n===Bi)return s.UNSIGNED_INT;if(n===Tn)return s.FLOAT;if(n===pr)return s.HALF_FLOAT;if(n===ru)return s.ALPHA;if(n===ou)return s.RGB;if(n===pn)return s.RGBA;if(n===rr)return s.DEPTH_COMPONENT;if(n===or)return s.DEPTH_STENCIL;if(n===mr)return s.RED;if(n===Dc)return s.RED_INTEGER;if(n===au)return s.RG;if(n===Nc)return s.RG_INTEGER;if(n===Uc)return s.RGBA_INTEGER;if(n===no||n===io||n===so||n===ro)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===ja||n===Ka)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===ja)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===$a||n===Ja||n===Qa||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ec)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uc||n===fc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===mc||n===gc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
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

}`;class k1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Au(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:O1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class z1 extends vi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null;const _=typeof XRWebGLBinding<"u",g=new k1,p={},x=t.getContextAttributes();let b=null,v=null;const T=[],y=[],E=new Me;let R=null;const M=new Gt;M.viewport=new rt;const S=new Gt;S.viewport=new rt;const C=[M,S],O=new Yp;let F=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let q=T[Z];return q===void 0&&(q=new ta,T[Z]=q),q.getTargetRaySpace()},this.getControllerGrip=function(Z){let q=T[Z];return q===void 0&&(q=new ta,T[Z]=q),q.getGripSpace()},this.getHand=function(Z){let q=T[Z];return q===void 0&&(q=new ta,T[Z]=q),q.getHandSpace()};function B(Z){const q=y.indexOf(Z.inputSource);if(q===-1)return;const xe=T[q];xe!==void 0&&(xe.update(Z.inputSource,Z.frame,l||o),xe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function N(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",k);for(let Z=0;Z<T.length;Z++){const q=y[Z];q!==null&&(y[Z]=null,T[Z].disconnect(q))}F=null,U=null,g.reset();for(const Z in p)delete p[Z];e.setRenderTarget(b),d=null,f=null,h=null,i=null,v=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",N),i.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,re=null,j=null;x.depth&&(j=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=x.stencil?or:rr,re=x.stencil?sr:Bi);const ae={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ae),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ki(f.textureWidth,f.textureHeight,{format:pn,type:kn,depthTexture:new wu(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const xe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ki(d.framebufferWidth,d.framebufferHeight,{format:pn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(Z){for(let q=0;q<Z.removed.length;q++){const xe=Z.removed[q],re=y.indexOf(xe);re>=0&&(y[re]=null,T[re].disconnect(xe))}for(let q=0;q<Z.added.length;q++){const xe=Z.added[q];let re=y.indexOf(xe);if(re===-1){for(let ae=0;ae<T.length;ae++)if(ae>=y.length){y.push(xe),re=ae;break}else if(y[ae]===null){y[ae]=xe,re=ae;break}if(re===-1)break}const j=T[re];j&&j.connect(xe)}}const A=new D,G=new D;function $(Z,q,xe){A.setFromMatrixPosition(q.matrixWorld),G.setFromMatrixPosition(xe.matrixWorld);const re=A.distanceTo(G),j=q.projectionMatrix.elements,ae=xe.projectionMatrix.elements,ye=j[14]/(j[10]-1),L=j[14]/(j[10]+1),Ue=(j[9]+1)/j[5],Se=(j[9]-1)/j[5],Ie=(j[8]-1)/j[0],Ee=(ae[8]+1)/ae[0],tt=ye*Ie,K=ye*Ee,H=re/(-Ie+Ee),he=H*-Ie;if(q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(he),Z.translateZ(H),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),j[10]===-1)Z.projectionMatrix.copy(q.projectionMatrix),Z.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Pe=ye+H,I=L+H,w=tt-he,V=K+(re-he),J=Ue*L/I*Pe,ie=Se*L/I*Pe;Z.projectionMatrix.makePerspective(w,V,J,ie,Pe,I),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ne(Z,q){q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let q=Z.near,xe=Z.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(xe=g.depthFar)),O.near=S.near=M.near=q,O.far=S.far=M.far=xe,(F!==O.near||U!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),F=O.near,U=O.far),O.layers.mask=Z.layers.mask|6,M.layers.mask=O.layers.mask&3,S.layers.mask=O.layers.mask&5;const re=Z.parent,j=O.cameras;ne(O,re);for(let ae=0;ae<j.length;ae++)ne(j[ae],re);j.length===2?$(O,M,S):O.projectionMatrix.copy(M.projectionMatrix),W(Z,O,re)};function W(Z,q,xe){xe===null?Z.matrix.copy(q.matrixWorld):(Z.matrix.copy(xe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(q.projectionMatrix),Z.projectionMatrixInverse.copy(q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Es*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(Z){return p[Z]};let oe=null;function ve(Z,q){if(u=q.getViewerPose(l||o),m=q,u!==null){const xe=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let re=!1;xe.length!==O.cameras.length&&(O.cameras.length=0,re=!0);for(let L=0;L<xe.length;L++){const Ue=xe[L];let Se=null;if(d!==null)Se=d.getViewport(Ue);else{const Ee=h.getViewSubImage(f,Ue);Se=Ee.viewport,L===0&&(e.setRenderTargetTextures(v,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(v))}let Ie=C[L];Ie===void 0&&(Ie=new Gt,Ie.layers.enable(L),Ie.viewport=new rt,C[L]=Ie),Ie.matrix.fromArray(Ue.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Ue.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Se.x,Se.y,Se.width,Se.height),L===0&&(O.matrix.copy(Ie.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),re===!0&&O.cameras.push(Ie)}const j=i.enabledFeatures;if(j&&j.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const L=h.getDepthInformation(xe[0]);L&&L.isValid&&L.texture&&g.init(L,i.renderState)}if(j&&j.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<xe.length;L++){const Ue=xe[L].camera;if(Ue){let Se=p[Ue];Se||(Se=new Au,p[Ue]=Se);const Ie=h.getCameraImage(Ue);Se.sourceTexture=Ie}}}}for(let xe=0;xe<T.length;xe++){const re=y[xe],j=T[xe];re!==null&&j!==void 0&&j.update(re,q,l||o)}oe&&oe(Z,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}const Ae=new Fu;Ae.setAnimationLoop(ve),this.setAnimationLoop=function(Z){oe=Z},this.dispose=function(){}}}const Ri=new An,H1=new Xe;function V1(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,gu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,b,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,x,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ft&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ft&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),b=x.envMap,v=x.envMapRotation;b&&(g.envMap.value=b,Ri.copy(v),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),g.envMapRotation.value.setFromMatrix4(H1.makeRotationFromEuler(Ri)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function G1(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,b){const v=b.program;n.uniformBlockBinding(x,v)}function l(x,b){let v=i[x.id];v===void 0&&(m(x),v=u(x),i[x.id]=v,x.addEventListener("dispose",g));const T=b.program;n.updateUBOMapping(x,T);const y=e.render.frame;r[x.id]!==y&&(f(x),r[x.id]=y)}function u(x){const b=h();x.__bindingPointIndex=b;const v=s.createBuffer(),T=x.__size,y=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const b=i[x.id],v=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,E=v.length;y<E;y++){const R=Array.isArray(v[y])?v[y]:[v[y]];for(let M=0,S=R.length;M<S;M++){const C=R[M];if(d(C,y,M,T)===!0){const O=C.__offset,F=Array.isArray(C.value)?C.value:[C.value];let U=0;for(let B=0;B<F.length;B++){const N=F[B],k=_(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,O+U,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,U),U+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,b,v,T){const y=x.value,E=b+"_"+v;if(T[E]===void 0)return typeof y=="number"||typeof y=="boolean"?T[E]=y:T[E]=y.clone(),!0;{const R=T[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[E]=y,!0}else if(R.equals(y)===!1)return R.copy(y),!0}return!1}function m(x){const b=x.uniforms;let v=0;const T=16;for(let E=0,R=b.length;E<R;E++){const M=Array.isArray(b[E])?b[E]:[b[E]];for(let S=0,C=M.length;S<C;S++){const O=M[S],F=Array.isArray(O.value)?O.value:[O.value];for(let U=0,B=F.length;U<B;U++){const N=F[U],k=_(N),A=v%T,G=A%k.boundary,$=A+G;v+=G,$!==0&&T-$<k.storage&&(v+=T-$),O.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=k.storage}}}const y=v%T;return y>0&&(v+=T-y),x.__size=v,x.__cache={},this}function _(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function g(x){const b=x.target;b.removeEventListener("dispose",g);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class W1{constructor(e={}){const{canvas:t=Rd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=yt;let y=0,E=0,R=null,M=-1,S=null;const C=new rt,O=new rt;let F=null;const U=new Le(0);let B=0,N=t.width,k=t.height,A=1,G=null,$=null;const ne=new rt(0,0,N,k),W=new rt(0,0,N,k);let oe=!1;const ve=new Ao;let Ae=!1,Z=!1;const q=new Xe,xe=new D,re=new rt,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function ye(){return R===null?A:1}let L=n;function Ue(P,X){return t.getContext(P,X)}try{const P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rc}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",de,!1),L===null){const X="webgl2";if(L=Ue(X,P),L===null)throw Ue(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Se,Ie,Ee,tt,K,H,he,Pe,I,w,V,J,ie,Q,Re,ue,Te,se,ce,be,Be,me,_e,We;function z(){Se=new e_(L),Se.init(),me=new F1(L,Se),Ie=new Yg(L,Se,e,me),Ee=new N1(L,Se),Ie.reversedDepthBuffer&&f&&Ee.buffers.depth.setReversed(!0),tt=new i_(L),K=new M1,H=new U1(L,Se,Ee,K,Ie,me,tt),he=new Kg(v),Pe=new Qg(v),I=new lm(L),_e=new Xg(L,I),w=new t_(L,I,tt,_e),V=new r_(L,w,I,tt),ce=new s_(L,Ie,H),ue=new jg(K),J=new y1(v,he,Pe,Se,Ie,_e,ue),ie=new V1(v,K),Q=new S1,Re=new C1(Se),se=new Wg(v,he,Pe,Ee,V,d,c),Te=new L1(v,V,Ie),We=new G1(L,tt,Ie,Ee),be=new qg(L,Se,tt),Be=new n_(L,Se,tt),tt.programs=J.programs,v.capabilities=Ie,v.extensions=Se,v.properties=K,v.renderLists=Q,v.shadowMap=Te,v.state=Ee,v.info=tt}z();const fe=new z1(v,L);this.xr=fe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const P=Se.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=Se.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(P){P!==void 0&&(A=P,this.setSize(N,k,!1))},this.getSize=function(P){return P.set(N,k)},this.setSize=function(P,X,ee=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,k=X,t.width=Math.floor(P*A),t.height=Math.floor(X*A),ee===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(N*A,k*A).floor()},this.setDrawingBufferSize=function(P,X,ee){N=P,k=X,A=ee,t.width=Math.floor(P*ee),t.height=Math.floor(X*ee),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(ne)},this.setViewport=function(P,X,ee,te){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,X,ee,te),Ee.viewport(C.copy(ne).multiplyScalar(A).round())},this.getScissor=function(P){return P.copy(W)},this.setScissor=function(P,X,ee,te){P.isVector4?W.set(P.x,P.y,P.z,P.w):W.set(P,X,ee,te),Ee.scissor(O.copy(W).multiplyScalar(A).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(P){Ee.setScissorTest(oe=P)},this.setOpaqueSort=function(P){G=P},this.setTransparentSort=function(P){$=P},this.getClearColor=function(P){return P.copy(se.getClearColor())},this.setClearColor=function(){se.setClearColor(...arguments)},this.getClearAlpha=function(){return se.getClearAlpha()},this.setClearAlpha=function(){se.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,ee=!0){let te=0;if(P){let Y=!1;if(R!==null){const pe=R.texture.format;Y=pe===Uc||pe===Nc||pe===Dc}if(Y){const pe=R.texture.type,Ce=pe===kn||pe===Bi||pe===ir||pe===sr||pe===Ic||pe===Lc,Fe=se.getClearColor(),Ne=se.getClearAlpha(),Ve=Fe.r,Ge=Fe.g,ke=Fe.b;Ce?(m[0]=Ve,m[1]=Ge,m[2]=ke,m[3]=Ne,L.clearBufferuiv(L.COLOR,0,m)):(_[0]=Ve,_[1]=Ge,_[2]=ke,_[3]=Ne,L.clearBufferiv(L.COLOR,0,_))}else te|=L.COLOR_BUFFER_BIT}X&&(te|=L.DEPTH_BUFFER_BIT),ee&&(te|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",de,!1),se.dispose(),Q.dispose(),Re.dispose(),K.dispose(),he.dispose(),Pe.dispose(),V.dispose(),_e.dispose(),We.dispose(),J.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Pn),fe.removeEventListener("sessionend",tl),Mi.stop()};function ge(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function De(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const P=tt.autoReset,X=Te.enabled,ee=Te.autoUpdate,te=Te.needsUpdate,Y=Te.type;z(),tt.autoReset=P,Te.enabled=X,Te.autoUpdate=ee,Te.needsUpdate=te,Te.type=Y}function de(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function le(P){const X=P.target;X.removeEventListener("dispose",le),Oe(X)}function Oe(P){qe(P),K.remove(P)}function qe(P){const X=K.get(P).programs;X!==void 0&&(X.forEach(function(ee){J.releaseProgram(ee)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,ee,te,Y,pe){X===null&&(X=j);const Ce=Y.isMesh&&Y.matrixWorld.determinant()<0,Fe=cf(P,X,ee,te,Y);Ee.setMaterial(te,Ce);let Ne=ee.index,Ve=1;if(te.wireframe===!0){if(Ne=w.getWireframeAttribute(ee),Ne===void 0)return;Ve=2}const Ge=ee.drawRange,ke=ee.attributes.position;let $e=Ge.start*Ve,ht=(Ge.start+Ge.count)*Ve;pe!==null&&($e=Math.max($e,pe.start*Ve),ht=Math.min(ht,(pe.start+pe.count)*Ve)),Ne!==null?($e=Math.max($e,0),ht=Math.min(ht,Ne.count)):ke!=null&&($e=Math.max($e,0),ht=Math.min(ht,ke.count));const Mt=ht-$e;if(Mt<0||Mt===1/0)return;_e.setup(Y,te,Fe,ee,Ne);let _t,pt=be;if(Ne!==null&&(_t=I.get(Ne),pt=Be,pt.setIndex(_t)),Y.isMesh)te.wireframe===!0?(Ee.setLineWidth(te.wireframeLinewidth*ye()),pt.setMode(L.LINES)):pt.setMode(L.TRIANGLES);else if(Y.isLine){let ze=te.linewidth;ze===void 0&&(ze=1),Ee.setLineWidth(ze*ye()),Y.isLineSegments?pt.setMode(L.LINES):Y.isLineLoop?pt.setMode(L.LINE_LOOP):pt.setMode(L.LINE_STRIP)}else Y.isPoints?pt.setMode(L.POINTS):Y.isSprite&&pt.setMode(L.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))pt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const ze=Y._multiDrawStarts,xt=Y._multiDrawCounts,nt=Y._multiDrawCount,Kt=Ne?I.get(Ne).bytesPerElement:1,Gi=K.get(te).currentProgram.getUniforms();for(let Zt=0;Zt<nt;Zt++)Gi.setValue(L,"_gl_DrawID",Zt),pt.render(ze[Zt]/Kt,xt[Zt])}else if(Y.isInstancedMesh)pt.renderInstances($e,Mt,Y.count);else if(ee.isInstancedBufferGeometry){const ze=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,xt=Math.min(ee.instanceCount,ze);pt.renderInstances($e,Mt,xt)}else pt.render($e,Mt)};function mt(P,X,ee){P.transparent===!0&&P.side===fn&&P.forceSinglePass===!1?(P.side=Ft,P.needsUpdate=!0,Mr(P,X,ee),P.side=ei,P.needsUpdate=!0,Mr(P,X,ee),P.side=fn):Mr(P,X,ee)}this.compile=function(P,X,ee=null){ee===null&&(ee=P),p=Re.get(ee),p.init(X),b.push(p),ee.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),P!==ee&&P.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const te=new Set;return P.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const pe=Y.material;if(pe)if(Array.isArray(pe))for(let Ce=0;Ce<pe.length;Ce++){const Fe=pe[Ce];mt(Fe,ee,Y),te.add(Fe)}else mt(pe,ee,Y),te.add(pe)}),p=b.pop(),te},this.compileAsync=function(P,X,ee=null){const te=this.compile(P,X,ee);return new Promise(Y=>{function pe(){if(te.forEach(function(Ce){K.get(Ce).currentProgram.isReady()&&te.delete(Ce)}),te.size===0){Y(P);return}setTimeout(pe,10)}Se.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ot=null;function Hn(P){ot&&ot(P)}function Pn(){Mi.stop()}function tl(){Mi.start()}const Mi=new Fu;Mi.setAnimationLoop(Hn),typeof self<"u"&&Mi.setContext(self),this.setAnimationLoop=function(P){ot=P,fe.setAnimationLoop(P),P===null?Mi.stop():Mi.start()},fe.addEventListener("sessionstart",Pn),fe.addEventListener("sessionend",tl),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(X),X=fe.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,X,R),p=Re.get(P,b.length),p.init(X),b.push(p),q.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ve.setFromProjectionMatrix(q,On,X.reversedDepth),Z=this.localClippingEnabled,Ae=ue.init(this.clippingPlanes,Z),g=Q.get(P,x.length),g.init(),x.push(g),fe.enabled===!0&&fe.isPresenting===!0){const pe=v.xr.getDepthSensingMesh();pe!==null&&Lo(pe,X,-1/0,v.sortObjects)}Lo(P,X,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(G,$),ae=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,ae&&se.addToRenderList(g,P),this.info.render.frame++,Ae===!0&&ue.beginShadows();const ee=p.state.shadowsArray;Te.render(ee,P,X),Ae===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=g.opaque,Y=g.transmissive;if(p.setupLights(),X.isArrayCamera){const pe=X.cameras;if(Y.length>0)for(let Ce=0,Fe=pe.length;Ce<Fe;Ce++){const Ne=pe[Ce];il(te,Y,P,Ne)}ae&&se.render(P);for(let Ce=0,Fe=pe.length;Ce<Fe;Ce++){const Ne=pe[Ce];nl(g,P,Ne,Ne.viewport)}}else Y.length>0&&il(te,Y,P,X),ae&&se.render(P),nl(g,P,X);R!==null&&E===0&&(H.updateMultisampleRenderTarget(R),H.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(v,P,X),_e.resetDefaultState(),M=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],Ae===!0&&ue.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Lo(P,X,ee,te){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)ee=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ve.intersectsSprite(P)){te&&re.setFromMatrixPosition(P.matrixWorld).applyMatrix4(q);const Ce=V.update(P),Fe=P.material;Fe.visible&&g.push(P,Ce,Fe,ee,re.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ve.intersectsObject(P))){const Ce=V.update(P),Fe=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),re.copy(P.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),re.copy(Ce.boundingSphere.center)),re.applyMatrix4(P.matrixWorld).applyMatrix4(q)),Array.isArray(Fe)){const Ne=Ce.groups;for(let Ve=0,Ge=Ne.length;Ve<Ge;Ve++){const ke=Ne[Ve],$e=Fe[ke.materialIndex];$e&&$e.visible&&g.push(P,Ce,$e,ee,re.z,ke)}}else Fe.visible&&g.push(P,Ce,Fe,ee,re.z,null)}}const pe=P.children;for(let Ce=0,Fe=pe.length;Ce<Fe;Ce++)Lo(pe[Ce],X,ee,te)}function nl(P,X,ee,te){const Y=P.opaque,pe=P.transmissive,Ce=P.transparent;p.setupLightsView(ee),Ae===!0&&ue.setGlobalState(v.clippingPlanes,ee),te&&Ee.viewport(C.copy(te)),Y.length>0&&yr(Y,X,ee),pe.length>0&&yr(pe,X,ee),Ce.length>0&&yr(Ce,X,ee),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function il(P,X,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new ki(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?pr:kn,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const pe=p.state.transmissionRenderTarget[te.id],Ce=te.viewport||C;pe.setSize(Ce.z*v.transmissionResolutionScale,Ce.w*v.transmissionResolutionScale);const Fe=v.getRenderTarget(),Ne=v.getActiveCubeFace(),Ve=v.getActiveMipmapLevel();v.setRenderTarget(pe),v.getClearColor(U),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),ae&&se.render(ee);const Ge=v.toneMapping;v.toneMapping=_i;const ke=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),Ae===!0&&ue.setGlobalState(v.clippingPlanes,te),yr(P,ee,te),H.updateMultisampleRenderTarget(pe),H.updateRenderTargetMipmap(pe),Se.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ht=0,Mt=X.length;ht<Mt;ht++){const _t=X[ht],pt=_t.object,ze=_t.geometry,xt=_t.material,nt=_t.group;if(xt.side===fn&&pt.layers.test(te.layers)){const Kt=xt.side;xt.side=Ft,xt.needsUpdate=!0,sl(pt,ee,te,ze,xt,nt),xt.side=Kt,xt.needsUpdate=!0,$e=!0}}$e===!0&&(H.updateMultisampleRenderTarget(pe),H.updateRenderTargetMipmap(pe))}v.setRenderTarget(Fe,Ne,Ve),v.setClearColor(U,B),ke!==void 0&&(te.viewport=ke),v.toneMapping=Ge}function yr(P,X,ee){const te=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,pe=P.length;Y<pe;Y++){const Ce=P[Y],Fe=Ce.object,Ne=Ce.geometry,Ve=Ce.group;let Ge=Ce.material;Ge.allowOverride===!0&&te!==null&&(Ge=te),Fe.layers.test(ee.layers)&&sl(Fe,X,ee,Ne,Ge,Ve)}}function sl(P,X,ee,te,Y,pe){P.onBeforeRender(v,X,ee,te,Y,pe),P.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Y.onBeforeRender(v,X,ee,te,P,pe),Y.transparent===!0&&Y.side===fn&&Y.forceSinglePass===!1?(Y.side=Ft,Y.needsUpdate=!0,v.renderBufferDirect(ee,X,te,Y,P,pe),Y.side=ei,Y.needsUpdate=!0,v.renderBufferDirect(ee,X,te,Y,P,pe),Y.side=fn):v.renderBufferDirect(ee,X,te,Y,P,pe),P.onAfterRender(v,X,ee,te,Y,pe)}function Mr(P,X,ee){X.isScene!==!0&&(X=j);const te=K.get(P),Y=p.state.lights,pe=p.state.shadowsArray,Ce=Y.state.version,Fe=J.getParameters(P,Y.state,pe,X,ee),Ne=J.getProgramCacheKey(Fe);let Ve=te.programs;te.environment=P.isMeshStandardMaterial?X.environment:null,te.fog=X.fog,te.envMap=(P.isMeshStandardMaterial?Pe:he).get(P.envMap||te.environment),te.envMapRotation=te.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,Ve===void 0&&(P.addEventListener("dispose",le),Ve=new Map,te.programs=Ve);let Ge=Ve.get(Ne);if(Ge!==void 0){if(te.currentProgram===Ge&&te.lightsStateVersion===Ce)return ol(P,Fe),Ge}else Fe.uniforms=J.getUniforms(P),P.onBeforeCompile(Fe,v),Ge=J.acquireProgram(Fe,Ne),Ve.set(Ne,Ge),te.uniforms=Fe.uniforms;const ke=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ke.clippingPlanes=ue.uniform),ol(P,Fe),te.needsLights=hf(P),te.lightsStateVersion=Ce,te.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.lightProbe.value=Y.state.probe,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.directionalShadowMap.value=Y.state.directionalShadowMap,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotShadowMap.value=Y.state.spotShadowMap,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMap.value=Y.state.pointShadowMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),te.currentProgram=Ge,te.uniformsList=null,Ge}function rl(P){if(P.uniformsList===null){const X=P.currentProgram.getUniforms();P.uniformsList=oo.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function ol(P,X){const ee=K.get(P);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.batchingColor=X.batchingColor,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.instancingMorph=X.instancingMorph,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}function cf(P,X,ee,te,Y){X.isScene!==!0&&(X=j),H.resetTextureUnits();const pe=X.fog,Ce=te.isMeshStandardMaterial?X.environment:null,Fe=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xt,Ne=(te.isMeshStandardMaterial?Pe:he).get(te.envMap||Ce),Ve=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ge=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ke=!!ee.morphAttributes.position,$e=!!ee.morphAttributes.normal,ht=!!ee.morphAttributes.color;let Mt=_i;te.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Mt=v.toneMapping);const _t=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,pt=_t!==void 0?_t.length:0,ze=K.get(te),xt=p.state.lights;if(Ae===!0&&(Z===!0||P!==S)){const Ot=P===S&&te.id===M;ue.setState(te,P,Ot)}let nt=!1;te.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==xt.state.version||ze.outputColorSpace!==Fe||Y.isBatchedMesh&&ze.batching===!1||!Y.isBatchedMesh&&ze.batching===!0||Y.isBatchedMesh&&ze.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ze.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ze.instancing===!1||!Y.isInstancedMesh&&ze.instancing===!0||Y.isSkinnedMesh&&ze.skinning===!1||!Y.isSkinnedMesh&&ze.skinning===!0||Y.isInstancedMesh&&ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ze.instancingMorph===!1&&Y.morphTexture!==null||ze.envMap!==Ne||te.fog===!0&&ze.fog!==pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ue.numPlanes||ze.numIntersection!==ue.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==Ge||ze.morphTargets!==ke||ze.morphNormals!==$e||ze.morphColors!==ht||ze.toneMapping!==Mt||ze.morphTargetsCount!==pt)&&(nt=!0):(nt=!0,ze.__version=te.version);let Kt=ze.currentProgram;nt===!0&&(Kt=Mr(te,X,Y));let Gi=!1,Zt=!1,Ls=!1;const vt=Kt.getUniforms(),on=ze.uniforms;if(Ee.useProgram(Kt.program)&&(Gi=!0,Zt=!0,Ls=!0),te.id!==M&&(M=te.id,Zt=!0),Gi||S!==P){Ee.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),vt.setValue(L,"projectionMatrix",P.projectionMatrix),vt.setValue(L,"viewMatrix",P.matrixWorldInverse);const qt=vt.map.cameraPosition;qt!==void 0&&qt.setValue(L,xe.setFromMatrixPosition(P.matrixWorld)),Ie.logarithmicDepthBuffer&&vt.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&vt.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,Zt=!0,Ls=!0)}if(Y.isSkinnedMesh){vt.setOptional(L,Y,"bindMatrix"),vt.setOptional(L,Y,"bindMatrixInverse");const Ot=Y.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),vt.setValue(L,"boneTexture",Ot.boneTexture,H))}Y.isBatchedMesh&&(vt.setOptional(L,Y,"batchingTexture"),vt.setValue(L,"batchingTexture",Y._matricesTexture,H),vt.setOptional(L,Y,"batchingIdTexture"),vt.setValue(L,"batchingIdTexture",Y._indirectTexture,H),vt.setOptional(L,Y,"batchingColorTexture"),Y._colorsTexture!==null&&vt.setValue(L,"batchingColorTexture",Y._colorsTexture,H));const an=ee.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&ce.update(Y,ee,Kt),(Zt||ze.receiveShadow!==Y.receiveShadow)&&(ze.receiveShadow=Y.receiveShadow,vt.setValue(L,"receiveShadow",Y.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(on.envMap.value=Ne,on.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&X.environment!==null&&(on.envMapIntensity.value=X.environmentIntensity),Zt&&(vt.setValue(L,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&lf(on,Ls),pe&&te.fog===!0&&ie.refreshFogUniforms(on,pe),ie.refreshMaterialUniforms(on,te,A,k,p.state.transmissionRenderTarget[P.id]),oo.upload(L,rl(ze),on,H)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(oo.upload(L,rl(ze),on,H),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&vt.setValue(L,"center",Y.center),vt.setValue(L,"modelViewMatrix",Y.modelViewMatrix),vt.setValue(L,"normalMatrix",Y.normalMatrix),vt.setValue(L,"modelMatrix",Y.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const Ot=te.uniformsGroups;for(let qt=0,Do=Ot.length;qt<Do;qt++){const bi=Ot[qt];We.update(bi,Kt),We.bind(bi,Kt)}}return Kt}function lf(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function hf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,X,ee){const te=K.get(P);te.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),K.get(P.texture).__webglTexture=X,K.get(P.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){const ee=K.get(P);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0};const uf=L.createFramebuffer();this.setRenderTarget=function(P,X=0,ee=0){R=P,y=X,E=ee;let te=!0,Y=null,pe=!1,Ce=!1;if(P){const Ne=K.get(P);if(Ne.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(L.FRAMEBUFFER,null),te=!1;else if(Ne.__webglFramebuffer===void 0)H.setupRenderTarget(P);else if(Ne.__hasExternalTextures)H.rebindTextures(P,K.get(P.texture).__webglTexture,K.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const ke=P.depthTexture;if(Ne.__boundDepthTexture!==ke){if(ke!==null&&K.has(ke)&&(P.width!==ke.image.width||P.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");H.setupDepthRenderbuffer(P)}}const Ve=P.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ce=!0);const Ge=K.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ge[X])?Y=Ge[X][ee]:Y=Ge[X],pe=!0):P.samples>0&&H.useMultisampledRTT(P)===!1?Y=K.get(P).__webglMultisampledFramebuffer:Array.isArray(Ge)?Y=Ge[ee]:Y=Ge,C.copy(P.viewport),O.copy(P.scissor),F=P.scissorTest}else C.copy(ne).multiplyScalar(A).floor(),O.copy(W).multiplyScalar(A).floor(),F=oe;if(ee!==0&&(Y=uf),Ee.bindFramebuffer(L.FRAMEBUFFER,Y)&&te&&Ee.drawBuffers(P,Y),Ee.viewport(C),Ee.scissor(O),Ee.setScissorTest(F),pe){const Ne=K.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ne.__webglTexture,ee)}else if(Ce){const Ne=X;for(let Ve=0;Ve<P.textures.length;Ve++){const Ge=K.get(P.textures[Ve]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ve,Ge.__webglTexture,ee,Ne)}}else if(P!==null&&ee!==0){const Ne=K.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,ee)}M=-1},this.readRenderTargetPixels=function(P,X,ee,te,Y,pe,Ce,Fe=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=K.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ne=Ne[Ce]),Ne){Ee.bindFramebuffer(L.FRAMEBUFFER,Ne);try{const Ve=P.textures[Fe],Ge=Ve.format,ke=Ve.type;if(!Ie.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-te&&ee>=0&&ee<=P.height-Y&&(P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe),L.readPixels(X,ee,te,Y,me.convert(Ge),me.convert(ke),pe))}finally{const Ve=R!==null?K.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(P,X,ee,te,Y,pe,Ce,Fe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=K.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ne=Ne[Ce]),Ne)if(X>=0&&X<=P.width-te&&ee>=0&&ee<=P.height-Y){Ee.bindFramebuffer(L.FRAMEBUFFER,Ne);const Ve=P.textures[Fe],Ge=Ve.format,ke=Ve.type;if(!Ie.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,$e),L.bufferData(L.PIXEL_PACK_BUFFER,pe.byteLength,L.STREAM_READ),P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Fe),L.readPixels(X,ee,te,Y,me.convert(Ge),me.convert(ke),0);const ht=R!==null?K.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(L.FRAMEBUFFER,ht);const Mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Cd(L,Mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,$e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pe),L.deleteBuffer($e),L.deleteSync(Mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,ee=0){const te=Math.pow(2,-ee),Y=Math.floor(P.image.width*te),pe=Math.floor(P.image.height*te),Ce=X!==null?X.x:0,Fe=X!==null?X.y:0;H.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,ee,0,0,Ce,Fe,Y,pe),Ee.unbindTexture()};const ff=L.createFramebuffer(),df=L.createFramebuffer();this.copyTextureToTexture=function(P,X,ee=null,te=null,Y=0,pe=null){pe===null&&(Y!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=Y,Y=0):pe=0);let Ce,Fe,Ne,Ve,Ge,ke,$e,ht,Mt;const _t=P.isCompressedTexture?P.mipmaps[pe]:P.image;if(ee!==null)Ce=ee.max.x-ee.min.x,Fe=ee.max.y-ee.min.y,Ne=ee.isBox3?ee.max.z-ee.min.z:1,Ve=ee.min.x,Ge=ee.min.y,ke=ee.isBox3?ee.min.z:0;else{const an=Math.pow(2,-Y);Ce=Math.floor(_t.width*an),Fe=Math.floor(_t.height*an),P.isDataArrayTexture?Ne=_t.depth:P.isData3DTexture?Ne=Math.floor(_t.depth*an):Ne=1,Ve=0,Ge=0,ke=0}te!==null?($e=te.x,ht=te.y,Mt=te.z):($e=0,ht=0,Mt=0);const pt=me.convert(X.format),ze=me.convert(X.type);let xt;X.isData3DTexture?(H.setTexture3D(X,0),xt=L.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(H.setTexture2DArray(X,0),xt=L.TEXTURE_2D_ARRAY):(H.setTexture2D(X,0),xt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment);const nt=L.getParameter(L.UNPACK_ROW_LENGTH),Kt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Gi=L.getParameter(L.UNPACK_SKIP_PIXELS),Zt=L.getParameter(L.UNPACK_SKIP_ROWS),Ls=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,_t.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ve),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke);const vt=P.isDataArrayTexture||P.isData3DTexture,on=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){const an=K.get(P),Ot=K.get(X),qt=K.get(an.__renderTarget),Do=K.get(Ot.__renderTarget);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,qt.__webglFramebuffer),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,Do.__webglFramebuffer);for(let bi=0;bi<Ne;bi++)vt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,K.get(P).__webglTexture,Y,ke+bi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,K.get(X).__webglTexture,pe,Mt+bi)),L.blitFramebuffer(Ve,Ge,Ce,Fe,$e,ht,Ce,Fe,L.DEPTH_BUFFER_BIT,L.NEAREST);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(Y!==0||P.isRenderTargetTexture||K.has(P)){const an=K.get(P),Ot=K.get(X);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,ff),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,df);for(let qt=0;qt<Ne;qt++)vt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,an.__webglTexture,Y,ke+qt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,an.__webglTexture,Y),on?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ot.__webglTexture,pe,Mt+qt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ot.__webglTexture,pe),Y!==0?L.blitFramebuffer(Ve,Ge,Ce,Fe,$e,ht,Ce,Fe,L.COLOR_BUFFER_BIT,L.NEAREST):on?L.copyTexSubImage3D(xt,pe,$e,ht,Mt+qt,Ve,Ge,Ce,Fe):L.copyTexSubImage2D(xt,pe,$e,ht,Ve,Ge,Ce,Fe);Ee.bindFramebuffer(L.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else on?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(xt,pe,$e,ht,Mt,Ce,Fe,Ne,pt,ze,_t.data):X.isCompressedArrayTexture?L.compressedTexSubImage3D(xt,pe,$e,ht,Mt,Ce,Fe,Ne,pt,_t.data):L.texSubImage3D(xt,pe,$e,ht,Mt,Ce,Fe,Ne,pt,ze,_t):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pe,$e,ht,Ce,Fe,pt,ze,_t.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pe,$e,ht,_t.width,_t.height,pt,_t.data):L.texSubImage2D(L.TEXTURE_2D,pe,$e,ht,Ce,Fe,pt,ze,_t);L.pixelStorei(L.UNPACK_ROW_LENGTH,nt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Kt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Gi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ls),pe===0&&X.generateMipmaps&&L.generateMipmap(xt),Ee.unbindTexture()},this.initRenderTarget=function(P){K.get(P).__webglFramebuffer===void 0&&H.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?H.setTextureCube(P,0):P.isData3DTexture?H.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?H.setTexture2DArray(P,0):H.setTexture2D(P,0),Ee.unbindTexture()},this.resetState=function(){y=0,E=0,R=null,Ee.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}function Vt(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Et;let l=0;for(let u=0;u<s.length;++u){const h=s[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=wh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);const m=wh(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function wh(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new At(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){const _=u.getComponent(f,m);a.setComponent(f+h,m,_)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Ah(s,e){if(e===ed)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===_c||e===cu){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===_c)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const X1={skin:`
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
 `},q1={skin:"skin",ear:"skin",nose:"skin",hair:"hair",curl:"hair",hairMike:"hair",hat:"straw",edge:"straw",leather:"leather",linen:"linen",denim:"linen",olive:"linen"};function va(s,e,t=q1[s.material.name]){const n=s.material;!n.isMeshStandardMaterial||!t||n.userData.finished||(n.userData.finished=!0,n.customProgramCacheKey=()=>"stage3-"+t,n.onBeforeCompile=i=>{i.uniforms.latest=e,i.vertexShader=`varying vec3 localPos;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),i.fragmentShader=`varying vec3 localPos; uniform float latest;
`+i.fragmentShader.replace("#include <opaque_fragment>","if(latest>.5){"+X1[t]+`}
#include <opaque_fragment>`)})}const Y1=[[.107,0],[.127,.011],[.132,.055],[.15,.389],[.169,.415],[.175,.445],[.173,.46],[.155,.49],[.161,.61],[.16,.62],[.149,.62],[.148,.608]],j1=new As(Y1.map(([s,e])=>new Me(s,e)),32),K1=new _n({transparent:!0,depthWrite:!1,side:fn,forceSinglePass:!0,vertexShader:`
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
 }`}),Z1=new rn(1,1,1,32,14);function Rh(s,e){return new _n({uniforms:{seconds:s,level:e},vertexShader:`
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
   }`})}function $1(s){const e=Rh(s,{value:.98}),t=[];return{fit(n,i){const r=[];n.traverse(c=>{c.isMesh&&c.material.name!=="skin"&&!c.userData.outline&&r.push(c)});const o=new gt,a={value:1};o.add(new Je(Z1,i?Rh(s,a):e),new Je(j1,K1)),o.children[0].castShadow=!0,i?o.position.y=-.299:n.userData.pint==="counter"?o.scale.setScalar(.49):o.scale.setScalar(1.06),n.add(o),t.push({group:o,old:r,actor:i,level:a})},apply(n){for(const{group:i,old:r,actor:o,level:a}of t){i.visible=n;for(const c of r)c.visible=!n;o&&(a.value=o.pintLevel??.88)}}}}function J1(s){const e=[],t=[];function n(r,o){r=r.toNonIndexed();const a=new Le(o);for(let c=0;c<r.attributes.position.count;c++)t.push(a.r,a.g,a.b);e.push(r)}if(s==="burger"){for(let r=0;r<18;r++){const o=r*2.4;n(new Bn(.054,7,4).scale(1.32,.31,1).rotateZ(.38*Math.sin(o)).translate(.266*Math.cos(o),-.069,.266*Math.sin(o)),r%2?6593326:10140990)}for(let r=0;r<19;r++){const o=r*2.4,a=.216*Math.sqrt((r+1)/20);n(new Bn(.014,6,4).scale(1.45,.45,.74).rotateY(o).translate(a*Math.cos(o),.122+.109*Math.sqrt(1-a*a/.09),a*Math.sin(o)),16770730)}}else if(s==="sausage-roll"){for(let r=-2;r<=2;r++)n(new sn(.235,.013,.025).rotateY(.38).translate(0,.145,r*.109),9913113);for(const r of[-1,1])for(let o=0;o<16;o++){const a=o*2.4,c=.076*Math.sqrt((o+1)/16);n(new Bn(.016,5,3).translate(c*Math.cos(a),c*Math.sin(a),r*.356),o%2?13203786:10374185)}}else if(s==="chips")for(const r of[-1,1]){n(new rn(.096,.096,.012,24).rotateX(Math.PI/2).translate(0,0,.165*r),16039498),n(new rn(.078,.078,.014,24).rotateX(Math.PI/2).translate(0,0,.172*r),10430752);for(let o=-1;o<=1;o++)n(new sn(.022,.087,.009).rotateZ(o*.18).translate(o*.029,.005,.18*r),16768374)}else return;const i=Vt(e);return i.setAttribute("color",new st(t,3)),new Je(i,new Dt({vertexColors:!0,roughness:.81}))}function Q1(s,e,t){var l;const n={value:0},i={value:0},r=$1(n),o=[],a=[],c=new Map;for(const u of e)u.root.traverse(h=>{if(h.isMesh)if(h.material.name==="paint"){let f=!1;h.traverseAncestors(d=>{d===u.rig.sunFrames&&(f=!0)}),va(h,i,f?"lens":"skin")}else va(h,i)}),r.fit(u.cup,u);s.traverse(u=>{(u.userData.pint||u.userData.snack)&&o.push(u)});for(const u of o){if(u.userData.pint){r.fit(u);continue}const h=u.userData.snack;u.traverse(d=>{d.isMesh&&va(d,i,"toast")}),c.has(h)||c.set(h,J1(h));const f=(l=c.get(h))==null?void 0:l.clone();f&&(u.add(f),a.push(f))}return{time:n,apply(u){i.value=Number(u),t.surface.select(u),t.crowdDetail(u),r.apply(u);for(const h of a)h.visible=u}}}function ex(){const e=new Uint8Array(65536);let t=241;const n=new Float32Array(256*256);for(let r=4;r<=128;r*=2){const o=new Float32Array(r*r);for(let l=0;l<o.length;l++)o[l]=(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5;const a=(l,u)=>o[u%r*r+l%r],c=l=>l*l*(3-2*l);for(let l=0;l<256;l++)for(let u=0;u<256;u++){const h=u*r/256,f=l*r/256,d=Math.floor(h),m=Math.floor(f),_=c(h-d),g=c(f-m);n[l*256+u]+=((a(d,m)*(1-_)+a(d+1,m)*_)*(1-g)+(a(d,m+1)*(1-_)+a(d+1,m+1)*_)*g)*Math.pow(4/r,.83)}}for(let r=0;r<e.length;r++)e[r]=Math.max(0,Math.min(255,Math.round(126+n[r]*200)));const i=new wo(e,256,256,mr);return i.wrapS=i.wrapT=xi,i.magFilter=jt,i.minFilter=Fn,i.generateMipmaps=!0,i.needsUpdate=!0,i}function tx(s){const e={cloudMap:{value:ex()},wind:{value:new Me},sunDir:{value:new D},gold:{value:0},night:{value:0},storm:{value:0},wet:{value:0},shower:{value:0},seconds:{value:0},stageTwo:{value:0}},t=new _n({side:Ft,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),n=new Je(new Bn(110,32,16),t);return n.frustumCulled=!1,n.renderOrder=50,s.add(n),{dome:n,uniforms:e}}function nx(s,e){const t=[],n=[];let i=203;const r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let l=0;l<5300;l++){const u=r()*110-55,h=r()*18,f=r()*105-23,d=r();t.push(u,h,f,u,h,f),n.push(d,0,d,1)}const o=new Et;o.setAttribute("position",new st(t,3)),o.setAttribute("drop",new st(n,2));const a=new _n({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),c=new Eu(o,a);return c.frustumCulled=!1,s.add(c),c}const Ci=He.smoothstep,Ch={day:0,afternoon:182,rain:146,clearing:156,sunset:326,night:398};function ix(s){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);for(const[o,a]of[[0,1],[.18,.62],[.42,.21],[.7,.055],[1,0]])n.addColorStop(o,"rgba(255,255,255,"+a+")");t.fillStyle=n,t.fillRect(0,0,128,128);const i=new yu({map:new yi(e),color:16774351,blending:Ia,transparent:!0,depthWrite:!1}),r=new gt;for(let o=0;o<96;o+=8){const a=o*Math.PI/48;if(Math.cos(a)<-.88)continue;const c=new tp(i);c.position.set(Math.sin(a)*40.38,13,34+Math.cos(a)*40.38),c.scale.set(10,5.6,1),r.add(c)}return s.add(r),{group:r,mat:i}}function sx(s,e,t,n,i){const r=new Hp(16775403,16766910,1.85),o=[0,1].map(()=>{const F=new yc(16772308,2.25);return F.castShadow=!0,Object.assign(F.shadow.camera,{left:-21,right:21,bottom:-21,top:21,near:.2,far:84}),F.shadow.normalBias=.018,s.add(F,F.target),F}),a=[-1,1].map(F=>{const U=new yc(14871807,0);return U.position.set(32*F,16,47),U.target.position.set(0,0,32),s.add(U,U.target),U}),c=new Uu(16759918,0,18);c.position.set(-6,5,-6),s.add(c,r);const l=ix(s),{dome:u,uniforms:h}=tx(s),f=nx(s,h);e.surface.weather(h);const d=document.createElement("canvas");d.width=2,d.height=256;const m=new yi(d);m.colorSpace=yt,s.background=m,s.fog=new zc(12971519,105,193);let _,g=0,p=0,x=0,b=!1,v=0,T=0;const y=new Le,E=new Le,R=new D(-.65,.68,.34);if(i){t.replaceChildren();for(const[F,U]of Object.entries({day:"Daylight",afternoon:"Afternoon",rain:"Rain",clearing:"Clearing",sunset:"Sunset",night:"Floodlights"}))t.add(new Option(U,F));Object.hasOwn(Ch,n.get("weather"))&&(t.value=n.get("weather"))}function M(F){var U;for(const B of o)B.shadow.mapSize.x!==F&&((U=B.shadow.map)==null||U.dispose(),B.shadow.map=null,B.shadow.mapSize.set(F,F))}function S(F,U){const{s:B,pending:N,g:k}=F;g=B.minute,b=!!B.rain&&!N,b&&(F.dryAt=g+B.rain.left+26);const A=(F.dryAt??-1)-g;p=b?.25+.75*Ci(B.rain.total-B.rain.left,0,2):Ci(A,0,26);const G=k.ballsToRain,$=G!=null&&G<=3?(4-G)*.24:0,ne=b?1:Math.max($,.63*Ci(A,20,26));x=He.damp(x,ne,2.4,U),v+=U}function C(F,U,B,N){i&&(g=Ch[t.value],b=t.value==="rain",p=b?1:t.value==="clearing"?.75:0,x=b?1:t.value==="clearing"?.22:0,v=F);const k=g>=330;if(_!==k){_=k;const W=d.getContext("2d"),oe=W.createLinearGradient(0,0,0,256);oe.addColorStop(0,k?"#504e96":"#69b9ee"),oe.addColorStop(.42,k?"#ffad76":"#d3f1fb"),oe.addColorStop(1,k?"#e78965":"#98d8f5"),W.fillStyle=oe,W.fillRect(0,0,2,256),m.needsUpdate=!0}u.position.copy(N.position);const A=Ci(g,209,328),G=Ci(g,329,392),$=-.88+1.17*Ci(g,0,365),ne=.76+.49*Math.sin(Math.PI*g/340)-.55*A;h.sunDir.value.set(Math.sin($)*Math.cos(ne),Math.sin(ne),-Math.cos($)*Math.cos(ne)).normalize(),h.wind.value.set(v*.0052,v*.0019+.16),h.gold.value=A,h.night.value=G,h.storm.value=x,h.wet.value=p,h.shower.value=Number(b),h.seconds.value=v,f.visible=b,T++;for(const[W,oe]of o.entries()){const ve=oe.target.position.z!==U;oe.target.position.z=U,W?(oe.position.copy(h.sunDir.value).lerp(R,G).normalize().multiplyScalar(36).add(oe.target.position),oe.color.set(16773078).lerp(y.set(16753235),A).lerp(E.set(16773850),G),oe.intensity=(2.42-.63*A)*(1-.32*G)*(1-.89*x)):(oe.position.set(-15,k?7:24,U+14),oe.color.set(k?16754004:16772308)),(ve||!oe.shadow.map||T%(B===0?2:4)===0)&&(oe.shadow.needsUpdate=!0)}}function O(F,U){const B=_,N=h.gold.value,k=h.night.value,A=F?Ci(g,292,355):Number(B);h.stageTwo.value=Number(F),u.visible=F,l.group.visible=F&&A>0,l.mat.opacity=A*.92,f.geometry.setDrawRange(0,F?10600:4e3),o[0].visible=!F,o[1].visible=F;const G=o[Number(F)].shadow;U.shadowMap.needsUpdate=G.needsUpdate,G.needsUpdate=!1;for(const ne of a)ne.intensity=A*(F?1.22:.86);e.lights(A),c.intensity=A*70;const $=s.fog;if(!F){r.color.set(B?10136570:16775403),r.intensity=B?1.26:1.85,r.groundColor.set(16766910),$.color.set(B?16756086:12971519),$.near=105,$.far=193;return}r.color.set(15202047).lerp(y.set(16766134),N).lerp(E.set(9808877),k).lerp(E.set(12834797),x),r.groundColor.set(16179140).lerp(y.set(14133652),N).lerp(E.set(10267596),x),r.intensity=1.81-.45*N-.21*k+.04*x,$.color.set(13626106).lerp(y.set(16756342),N).lerp(E.set(6771576),k).lerp(E.set(9019313),x),$.near=57-43*x,$.far=164-61*x}return{match:S,resize:M,update:C,apply:O,get raining(){return i?t.value==="rain":b}}}function rx(s,e,t,n,i){let r;const o=i?"v3":n.get("compare");let a=o==="pair",c=a||o==="split"?.5:o==="v2"?1:0;function l(h){r=h;const f=document.createElement("div");f.className="surfaceComparison",f.innerHTML='<div class="surfaceBar" role="group" aria-label="Visual comparison"><button type="button" aria-label="Show v2">V2</button><button type="button" aria-label="Compare versions">Split</button><button type="button" aria-label="Show v3">V3</button><button type="button" aria-label="Side by side">Pair</button></div><div class="seam"><span role="slider" tabindex="0" aria-label="Move comparison divider" aria-valuemin="5" aria-valuemax="95">‹ ›</span></div>';const d=f.querySelectorAll("button"),m=f.querySelector(".seam"),_=m.firstChild;function g(x,b=!1){a=b,f.classList.toggle("paired",b),t.toggleAttribute("data-paired",b),c=x,m.hidden=c===0||c===1,m.style.left=c*100+"%",_.setAttribute("aria-valuenow",Math.round(c*100));const v=b?3:c===1?0:c===0?2:1;d.forEach((T,y)=>T.setAttribute("aria-pressed",String(y===v)))}d.forEach((x,b)=>x.onclick=()=>g(b===3?.5:1-b*.5,b===3));const p=x=>Math.max(.05,Math.min(.95,x));_.onpointerdown=x=>_.setPointerCapture(x.pointerId),_.onpointermove=x=>{_.hasPointerCapture(x.pointerId)&&g(p(x.clientX/t.clientWidth))},_.onkeydown=x=>{["ArrowLeft","ArrowRight"].includes(x.key)&&(x.preventDefault(),g(p(c+(x.key==="ArrowLeft"?-.05:.05))))},g(c,a),h.append(f)}function u(h,f,d){const m=t.clientWidth,_=t.clientHeight,g=x=>{e.apply(x),s.apply(x,h),h.render(f,d)};if(!r||r.classList.contains("arrival"))return g(!0);if(c===0||c===1)return g(c===0);const p=Math.round(m*c);h.setScissorTest(!0);try{a&&h.setViewport(-m/4,0,m,_),h.setScissor(0,0,p,_),g(!1),a&&h.setViewport(m/4,0,m,_),h.setScissor(p,0,m-p,_),g(!0)}finally{h.setScissorTest(!1),h.setViewport(0,0,m,_)}}return{mount:l,render:u}}const xo=typeof matchMedia=="function"?matchMedia("(max-width:600px) and (orientation:portrait), (max-height:520px) and (max-width:1050px) and (orientation:landscape)"):{matches:!1},Ph=typeof matchMedia=="function"?matchMedia("(max-width:600px) and (orientation:portrait)"):{matches:!1},ii={Pints:["#ffb738","Head to The Twelfth Man for drinks",'<path fill="#d4fbff" d="M5 3h22l-3 26H8z"/><path fill="#f69717" d="M7 8h18l-2 18H9Z"/><path fill="#ffd444" stroke="none" d="M9 9h8v16h-6Z"/><path fill="#fffee3" d="M5 10Q1 6 6 4Q9 0 13 3Q17-1 21 3Q30 2 27 10H15v4a2 2 0 0 1-4 0v-4Z"/><path stroke="white" d="M11 17l.5 5M20 13v1m-2 4v1"/>'],"Beefy’s":["#ff8651","Get food at Beefy’s Burgers",'<rect x="3" y="17" width="26" height="11" rx="5" fill="#ffb53b"/><rect x="2" y="14" width="28" height="9" rx="4" fill="#954022"/><path fill="#ffcf32" d="M3 16h26l-9 6-5-4z"/><rect x="3" y="11" width="26" height="6" rx="3" fill="#ff5338"/><path fill="#91e24d" d="M2 11h28v4l-5-1-4 2-6-2-4 2-5-2-4 1Z"/><path fill="#ffa82b" d="M2 12C2-1 30-1 30 12z"/><path stroke="#fff3ab" stroke-width="2" d="M9 8l1-1m5-1h1m5 1 1 1"/>'],Toilets:["#44d3fc","Go to Fine Leg Toilets",'<rect x="2" y="2" width="28" height="28" rx="7" fill="#287be8"/><path d="M16 6v20" stroke="#8cecff"/><g fill="#fff9e8" stroke="none"><circle cx="9.5" cy="9" r="2.6"/><circle cx="22.5" cy="9" r="2.6"/><path d="M7 12h5l2 9h-3v5H8v-5H5zM19 12h7v8h-1.6v6h-4v-6H19z"/></g>'],Save:["#75edcf","Save this match on this device",'<path fill="#49d2bd" d="M3 3h21l5 5v21H3z"/><path fill="#174360" d="M8 3h14v10H8z"/><path fill="#c2e9fc" d="M16 4h4v7h-4z"/><path fill="#fff6db" d="M7 29V17h18v12z"/><path stroke="#fa8050" d="M11 21h10m-10 4h7"/>'],Settings:["#cc96ff","Graphics, lighting and sound",'<path fill="#bd92ff" d="M12 2h8l1 4 3 1 4-1 3 6-4 3v3l3 3-4 6-4-2-2 1-1 4h-7l-1-4-3-2-4 1-3-6 4-3v-3l-2-3 4-5 3 2z"/><circle cx="16" cy="16" r="8" fill="#8764d3"/><circle cx="16" cy="16" r="5" fill="#fff1b4"/>'],Pause:["#ffcf56","Pause play · P",'<rect x="5" y="4" width="9" height="24" rx="3" fill="#ffc332"/><rect x="18" y="4" width="9" height="24" rx="3" fill="#ffc332"/><path d="M8 8v13M21 8v13" stroke="#fff6b5"/>'],Resume:["#62e6a3","Resume play · P",'<path fill="#52e699" d="M6 5q0-4 4-2l18 11q3 2 0 4L10 29q-4 2-4-2Z"/><path stroke="#cdffb5" d="M10 8v14"/>'],speed:["#fc924d","Change match speed",'<path fill="#ff8045" d="M15 5l16 11-16 11Z"/><path fill="#ffdc50" d="M2 5l16 11L2 27Z"/>'],"Find seats":["#a2ed70","Skip the walk to Row A",'<rect fill="#52c392" x="5" y="4" width="22" height="17" rx="5"/><path stroke="#d8fd98" d="M10 9h12m-12 4h12"/><path stroke="#eee4cc" stroke-width="4" d="M7 21v7m18-7v7"/><rect fill="#98df60" x="2" y="17" width="28" height="7" rx="3"/>']};ii.Quit=["#ff9985","Return to the title screen",'<path fill="#ffad83" d="M4 4h15v5h-3V7H7v18h9v-2h3v5H4z"/><path fill="#ffefb7" d="M21 9l8 7-8 7v-5H11v-4h10z"/>'];ii.Water=["#4bd9ff","Water",'<path fill="#72dbff" d="M16 2Q4 16 5 20a11 11 0 0 0 22 0Q27 15 16 2Z"/><path fill="none" stroke="#f2fdff" stroke-width="3" d="M10 19q-1 5 4 6"/>'];ii.Chips=["#ff8757","Chips",'<path fill="#ffc937" d="M4 16V5h5v10V2h5v12l2-9 5 1-1 8 4-11 5 2-5 15z"/><path fill="#f24c34" d="M2 12q14 7 28 0l-4 17H6Z"/><circle fill="#ffdb65" cx="16" cy="22" r="4"/>'];ii.Sausage=["#ffb052","Sausage roll",'<g transform="rotate(-28 16 16)"><rect x="2" y="8" width="28" height="16" rx="7" fill="#ffbd56"/><ellipse cx="25" cy="16" rx="5" ry="7" fill="#ffda7a"/><ellipse cx="25" cy="16" rx="3" ry="5" fill="#b75236"/><path stroke="#bc602b" d="M8 13l3-4m2 4 3-4"/></g>'];ii.Leave=["#ff9283","Leave",'<path fill="#fe8351" d="M3 15 15 4v7h12v9H15v7z"/>'];ii.Bet=["#d185ff","Accept bet and walk to Silly Mid Odds",'<rect x="3" y="5" width="26" height="22" rx="4" fill="#eeeaff"/><path stroke="#6862cb" d="M7 10h16M7 15h10m-10 5h7"/><circle cx="23" cy="21" r="8" fill="#ffcf51"/><path fill="none" d="M26 18q-4-4-5 0l1 5h-2 6m-6-3h4"/>'];const ox={One:"Pints",Two:"Pints",Water:"Water",Burger:"Beefy’s",Chips:"Chips",Sausage:"Sausage",Leave:"Leave",Later:"Leave"},Hu='<path fill="#66defb" d="M2 11h6l9-8v26l-9-8H2Z"/><path d="M8 11v10" stroke="#2963a9"/>';ii.Mute=["#75dbff","Mute all sound",Hu+'<path fill="none" stroke="#84ffff" stroke-width="3" d="M21 11q5 5 0 10m4-15q10 10 0 20"/>'];ii["Sound on"]=["#ff726d","Turn sound back on",Hu+'<path stroke="#ff7b68" stroke-width="4" d="M21 12l8 8m0-8-8 8"/>'];function Vu(s,e){const t=document.createElement("span");t.role="tooltip",t.className="matchTip",t.textContent=e,s.append(t);const n=()=>{var a;const i=s.getBoundingClientRect(),r=t.offsetWidth/2;if(((a=s.parentElement)==null?void 0:a.id)==="strip"){t.style.left=i.right+10+"px",t.style.top=i.top+i.height/2+"px";return}const o=i.left+i.width/2;t.style.left=i.width/2+Math.max(r+6-o,Math.min(0,innerWidth-6-r-o))+"px"};s.addEventListener("pointerenter",n),s.addEventListener("focus",n),s.addEventListener("keydown",i=>{i.key==="Escape"&&(t.hidden=!0)});for(const i of["blur","pointerleave"])s.addEventListener(i,()=>t.hidden=!1)}function vy(s,e){var c;const t=e.endsWith("×"),n=ox[e.split(" ")[0]],i=ii[t?"speed":n||e];if(!i)return;const[r,o,a]=i;if(s.setAttribute("aria-label",e),s.style.setProperty("--accent",r),s.classList.add("symbol"),s.innerHTML='<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" stroke="#102938" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5">'+a+"</svg>",t&&(s.classList.add("speed"),s.append(e)),n){const l=e.startsWith("One")?"1×":e.startsWith("Two")?"2×":"";if(l==="2×"){const h=s.querySelector("svg"),f=document.createElement("div");f.className="pintPair",s.prepend(f),f.append(h,h.cloneNode(!0))}const u=(c=e.match(/£[\d.]+/))==null?void 0:c[0];if(l||u){s.classList.add("priced");const h=document.createElement("small");if(h.textContent=u||"",s.append(h),l){const f=document.createElement("span");f.className="qty",f.textContent=l,s.append(f)}}}Vu(s,n?e:t?o+" · "+e:o)}const Gu=(s,e,t)=>xo.matches?0:s<=e&&t?-24:Math.min(44,e*.05);function yy({camera:s,renderer:e,view:t,el:n}){const i=e.domElement,r=["Match","Follow","Pitch","Seat","Overhead","Crease","Bowler","Stand","The Twelfth Man","Beefy’s","Silly Mid Odds","Fine Leg","Ground"],o=document.createElement("div");o.id="matchCamera",o.innerHTML='<select aria-label="Camera view"></select><button aria-label="Zoom out">−</button><button aria-label="Reset view">↺ 100%</button><button aria-label="Zoom in">+</button>';const[a,c,l,u]=o.children;for(const W of[c,l,u])Vu(W,W.getAttribute("aria-label"));for(const W of r)a.add(new Option(W,W));let h=1,f=.5,d=.5;const m=n("matchLog"),_=[m,n("comment")],g=new Map;let p,x,b,v,T=.5,y=.5,E=1,R=!1;function M(){p=i.clientWidth,x=i.clientHeight,b=p-(m.open&&m.classList.contains("expanded")&&p>x&&!xo.matches?m.offsetWidth+16:0),v=Gu(p,x,m.open),s.zoom=["Pitch","Ground"].includes(a.value)?Math.min(1,b/(1.4*x)):1,xo.matches&&p<x&&(s.zoom=Math.min(s.zoom,.83)),S()}function S(){s.setViewOffset(b,x,(T-E/2)*b,(y-E/2)*x-v*E,p*E,x*E)}function C(){const W=.5/h,oe=Ae=>Math.min(1.22-W,Math.max(W-.22,Ae));f=oe(f),d=oe(d);const ve="↺ "+Math.round(h*100)+"%";l.firstChild.textContent!==ve&&(l.firstChild.textContent=ve),c.disabled!==(h===1)&&(c.disabled=h===1),u.disabled!==(h===4)&&(u.disabled=h===4),R=!0}function O(W,oe=.5,ve=.5){const Ae=h;h=Math.min(4,Math.max(1,h*W)),f+=(oe-.5)*(1/Ae-1/h),d+=(ve-.5)*(1/Ae-1/h),C()}function F(){h=E=1,f=d=T=y=.5,C(),M()}a.onchange=F,l.onclick=()=>{a.value="Match",F()},c.onclick=()=>O(.7),u.onclick=()=>O(1.4);const U=new AbortController,B=(W,oe,ve)=>W.addEventListener(oe,ve,{signal:U.signal,passive:!1});B(window,"resize",M),B(m,"toggle",M),B(m.querySelector("button"),"click",M),B(n("quality"),"change",M);const N=W=>i.hasAttribute("data-paired")?(W+(W<p/2?p/4:-p/4))/b:W/b;B(i,"wheel",W=>{W.preventDefault();const oe=W.deltaMode===1?20:W.deltaMode===2?x:1;if(!W.ctrlKey&&(W.shiftKey||W.altKey||Math.abs(W.deltaX)>Math.abs(W.deltaY))){W.altKey?d+=W.deltaY*oe/(x*h):f+=(W.deltaX||W.deltaY)*oe/(b*h),C();return}O(Math.exp(-W.deltaY*oe*.0035),N(W.clientX),(W.clientY-v)/x)});let k=!1,A=!1;function G(){if(!k)return;k=!1,A=!0;const[W,oe]=g.values(),ve=oe?(W.x-W.px+oe.x-oe.px)/2:W.x-W.px,Ae=oe?(W.y-W.py+oe.y-oe.py)/2:W.y-W.py;if(f-=ve/(b*h),d-=Ae/(x*h),oe){const Z=Math.max(1,Math.hypot(W.x-oe.x,W.y-oe.y)),q=Math.max(1,Math.hypot(W.px-oe.px,W.py-oe.py));O(Z/q,N((W.x+oe.x)/2),((W.y+oe.y)/2-v)/x)}else C();for(const Z of g.values())Z.px=Z.x,Z.py=Z.y}B(i,"pointerdown",W=>{g.size>=2||W.pointerType==="mouse"&&W.button>1||(W.preventDefault(),G(),i.style.cursor="grabbing",i.setPointerCapture(W.pointerId),g.set(W.pointerId,{x:W.clientX,y:W.clientY,px:W.clientX,py:W.clientY}))}),B(i,"pointermove",W=>{const oe=g.get(W.pointerId);oe&&(oe.x=W.clientX,oe.y=W.clientY,k=!0)});for(const W of["pointerup","pointercancel","lostpointercapture"])B(i,W,oe=>{g.has(oe.pointerId)&&(G(),g.delete(oe.pointerId),g.size||(i.style.cursor="grab"))});function $(W){if(G(),!R)return;const oe=1/h,ve=A||Math.max(Math.abs(oe-E),Math.abs(f-T),Math.abs(d-y))<1e-4,Ae=ve?1:1-Math.exp(-24*W);T+=(f-T)*Ae,y+=(d-y)*Ae,E+=(oe-E)*Ae,R=!ve,A=!1,S()}function ne(){a.selectedIndex=(a.selectedIndex+1)%r.length,F()}return B(window,"keydown",W=>{document.querySelector("dialog[open]")||W.ctrlKey||W.metaKey||W.altKey||((W.key==="+"||W.key==="=")&&u.click(),W.key==="-"&&c.click(),W.key==="0"&&l.click())}),i.style.cursor="grab",F(),{next:ne,update:$,get aspect(){return s.aspect},clearBall(W){for(const oe of _){const ve=W&&oe.getBoundingClientRect(),Ae=ve&&W.x>ve.left-20&&W.x<ve.right+20&&W.y>ve.top-20&&W.y<ve.bottom+20;oe.classList.toggle("makeRoom",!!Ae)}},get automatic(){return a.value==="Match"&&h===1&&!m.classList.contains("expanded")},render(W,oe){if(o.isConnected||n("cameraBay").append(o),a.value==="Match")oe();else if(a.value==="Follow")W();else if(a.selectedIndex<8||a.value==="Ground")t(a.value);else{const ve=-12+(a.selectedIndex-8)*8;s.position.set(ve-.6,5.1,2.9),s.lookAt(ve,4.45,-7.65)}},dispose(){U.abort(),o.remove(),s.zoom=1,s.clearViewOffset(),i.style.cursor=""}}}const Oi=[{gents:0,ladies:3},{gents:5,ladies:4},{gents:8,ladies:7},{gents:15,ladies:10},{gents:19,ladies:23},{gents:24,ladies:27}].flatMap(s=>Object.entries(s).map(([e,t])=>({door:e,profile:t}))),vo=new WeakMap,ax={patrons:["fan-1","fan-2"],serving:[]};function $c(s){let e=vo.get(s);e||(e={ids:new Map,next:0},vo.set(s,e));const{ids:t}=e,n=[...(s.serving||[]).map(r=>r.patron),...s.patrons];for(const r of t.keys())n.includes(r)||t.delete(r);const i=new Set(t.values());for(const r of n)if(!(!r.startsWith("fan-")||t.has(r))){if(i.size===Oi.length)throw Error("Fine Leg crowd exceeds queue capacity");for(;i.has(e.next);)e.next=(e.next+1)%Oi.length;t.set(r,e.next),i.add(e.next),e.next=(e.next+1)%Oi.length}return t}function My(s){return{ids:[...$c(s)],next:vo.get(s).next}}function by(s,e){const t=i=>Number.isInteger(i)&&i>=0&&i<Oi.length;if(!t(e==null?void 0:e.next)||!Array.isArray(e.ids)||e.ids.length>Oi.length)return;const n=new Map;for(const i of e.ids){if(!Array.isArray(i)||typeof i[0]!="string"||!i[0].startsWith("fan-")||!t(i[1]))return;n.set(i[0],i[1])}new Set(n.values()).size===n.size&&vo.set(s,{ids:n,next:e.next})}function bc(s){var e;return((e=Oi[s])==null?void 0:e.door)??"gents"}function Wu(s,e="gents"){const t=e==="gents"?-1:1;return s>=6?[t*2.94,3.14-(s-6)]:[t*(s%2?1.94:.84),1.19+Math.floor(s/2)*.99]}function cx(s,e="mike"){const t=$c(s);let n=0;for(const i of s.patrons){if(i===e)break;bc(t.get(i))==="gents"&&n++}return n}function lx(s,e){const t=$c(s);for(const r of s.serving||[]){const o=r.patron,a=t.get(o),c=bc(a)==="gents"?-1:1,l=[.84,1.94].map(f=>c*f),u=l.find(f=>!e.some(d=>d.x===f)),h=l.find(f=>!e.some(d=>d.x===f&&d.dz<0));e.push({id:o,slot:a,x:u??h,dz:u==null?-1:0,activity:r})}const n={gents:0,ladies:0},i=s.patrons.map(r=>{const o=t.get(r),a=bc(o),[c,l]=Wu(n[a]++,a);return{id:r,slot:o,x:c,dz:l}});return{serving:e,waiting:i}}function Xu(s){if(s>=12)return[s%2?2.91:-2.91,3.14];const e=Math.floor(s/4);return[((e%2?3-s%4:s%4)-1.5)*1.15,1.25+e*.99]}function qu(s,e){return e==="toilet"?s==="mike"?-1.94:-.84:s==="mike"?-.62:.62}function hx(s,e){var r;const t=s==null?void 0:s.queues[e],n=[];for(const o of["mike","jb"]){const a=s==null?void 0:s[o];(a==null?void 0:a.place)===e&&!a.travelling&&["ordering","service"].includes((r=a.activity)==null?void 0:r.kind)&&n.push({id:o,x:qu(o,e),activity:a.activity,order:a.barChoice})}if(e==="toilet")return lx(t||ax,n);for(const o of(t==null?void 0:t.serving)||[]){const a=o.patron,c=[-1.86,1.86,-.62,.62];n.some(u=>u.x<0)&&!n.some(u=>u.x>0)&&c.reverse();const l=c.find(u=>!n.some(h=>Math.abs(h.x-u)<1));l!=null&&n.push({id:a,x:l,activity:o})}const i=((t==null?void 0:t.patrons)||["fan-1","fan-2"]).map((o,a)=>{const[c,l]=Xu(a);return{id:o,x:c,dz:l}});return{serving:n,waiting:i}}const hs={seats:0,bar:-12,food:-4,bookies:4,toilet:12},Yu=s=>[-12.6+1.8*s,2.02,-3.05],ju=s=>[(s-.5)*1.14,.015,3.12];function ux(s,e,t){const n=Yu(s),i=ju(s),r=-4.56,o=3.98,a=r-n[0],c=o-n[2],l=i[0]-r,u=a+c+l,h=Math.min(u,e*2.64),f=e-u/2.64,d=Math.min(1,Math.max(0,f/.33)),m=Math.min(1,Math.max(0,(f-.33)/.91));let _;if(h<a)_=[n[0]+h,n[1],n[2],Math.PI/2];else if(h<a+c){const g=n[2]+h-a,p=.015+2.005*Math.max(0,1-(g-n[2])/6.1);_=[r,p,g,0]}else{const g=o+(i[2]+.98*t-o)*d;_=[r+h-a-c,i[1],g,Math.PI/2*(1-d)]}return f>=.33&&(_=[...i,0]),{pos:_,walking:f<.33,sit:m}}function fx(s,e,t,n,i){var R;const r=ju(e),o=M=>M==="seats"?r:[hs[M]+qu(e?"jb":"mike",M),2.025,M==="bar"||M==="food"?-6.64:-6.86],a=s.travelling;if(!a&&t<1)return ux(e,t*9,.49).pos;if(!a)return[...o(s.place),s.place==="seats"?0:Math.PI];const{from:c,to:l}=a,u=(hs[c]||hs[l])<0?-4.56:4.56,h=c==="seats"?l:c,f=M=>[hs[M]+(M==="toilet"?-2.72:e?2.72:-2.72),2.02,-3.05],d=Math.max(0,Math.min(1,1-(a.left-i*.28)/a.total)),m=l!=="seats";if(m&&d>=.8){const[M,S]=l==="toilet"?Wu(cx(n[l],null)):Xu(((R=n[l])==null?void 0:R.patrons.length)||0),C=f(l),O=(d-.8)*5,F=hs[l]+M,U=-6.86+S,B=Math.min(1,O/.5),N=Math.max(0,2*O-1);return[C[0]+(F-C[0])*B,2.025,C[2]+(U-C[2])*N,O<.5?Math.sign(F-C[0])*Math.PI/2:Math.PI]}const _=a.redirectedFrom,g=_&&fx({...s,travelling:_},e,1,n,0).slice(0,3);if(a.spilled&&a.left>a.total)return[...g,.16];const p=g?[g,...g[2]>-3.05?[[hs[c]<0?-4.56:4.56,2.02,-3.05]]:[],f(l)]:c!=="seats"&&l!=="seats"?[o(c),f(c),f(l)]:[r,[r[0],.02,3.94],[u,.02,3.94],[u,2.02,-3.05],f(h)];l==="seats"&&(p.push(o(h)),p.reverse());const x=p.slice(1).map((M,S)=>Math.hypot(M[0]-p[S][0],M[2]-p[S][2]));let b=Math.min(1,m?d/.8:d)*x.reduce((M,S)=>M+S,0),v=0;for(;v<x.length-1&&b>x[v];)b-=x[v++];const T=p[v],y=p[v+1],E=x[v]?Math.min(1,b/x[v]):1;return[...T.map((M,S)=>M+(y[S]-M)*E),Math.atan2(y[0]-T[0],y[2]-T[2])]}function Sy({camera:s,world:e,pose:t,el:n},i){e.players.forEach(o=>o.g.visible=!1),e.clock(0),n("caption").textContent="Riverside  •  England v "+i.s.opponent;let r=0;return o=>{r+=Math.min(o,1/30),e.update(0,"waiting",r),Ku(s,r);for(let a=0;a<2;a++)t(a,"Idle",r,...Yu(a),Math.PI/2);return r>=3.2}}const Ih=new D,dx=new D(-9,5.38,4.25),px=new D(-11.25,3.12,-2.5);function Ku(s,e,t=innerWidth,n=innerHeight){const i=-Math.PI*.24*(1-He.smoothstep(e,0,2.1)),r=He.smoothstep(e,.55,3.2),o=(1-.2**r)/.8;s.setViewOffset(t,n,0,-Gu(t,n,!0)*r,t,n),s.position.set(36*Math.sin(i),23+5*Math.sin(i/2),34+36*Math.cos(i)).lerp(dx,o),Ih.set(0,2,34).lerp(px,o),s.lookAt(Ih)}const Ws=new D;function ln(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Ws.copy(e),Ws[n]=0,Ws.normalize();const l=.5*o/(o+a),u=1-Ws.angleTo(s)/c;return Math.sign(Ws[t])===1?u*l:a/(o+a)+l+l*(1-u)}class vr extends sn{constructor(e=1,t=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new D,l=new D,u=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,_=new D,g=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/m)){case 0:_.set(1,0,0),d[x+0]=ln(_,l,"z","y",r,n),d[x+1]=1-ln(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[x+0]=1-ln(_,l,"z","y",r,n),d[x+1]=1-ln(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[x+0]=1-ln(_,l,"x","z",r,e),d[x+1]=ln(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[x+0]=1-ln(_,l,"x","z",r,e),d[x+1]=1-ln(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[x+0]=1-ln(_,l,"x","y",r,e),d[x+1]=1-ln(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[x+0]=ln(_,l,"x","y",r,e),d[x+1]=1-ln(_,l,"y","x",r,t);break}}static fromJSON(e){return new vr(e.width,e.height,e.depth,e.segments,e.radius)}}const tn=D,Lh=new tn(0,-1,0),Sn=(s,e,t)=>He.smootherstep(s,e,t),nn=new vr(1,1,1,2,.09),Sc=16773583,ao=15182921,ya=1197369;function Fi(s,e,t){const n=s["arm"+e],i=s["fore"+e],r=t.clone().sub(n.position),o=Math.min(1.23,r.length());r.normalize();const a=new tn(e*.74,-1,-.35);a.addScaledVector(r,-a.dot(r)).normalize();const c=r.clone().multiplyScalar(o/2).addScaledVector(a,Math.sqrt(.619**2-(o/2)**2));n.quaternion.setFromUnitVectors(Lh,c.clone().normalize()),i.quaternion.copy(n.quaternion).invert().multiply(new Lt().setFromUnitVectors(Lh,r.multiplyScalar(o).sub(c).normalize())),s["fist"+e].visible=!0;for(let l=0;l<4;l++)s["digit"+e+"_"+l].rotation.z=e*.58}function yo(s,e,t){const n=s.localToWorld(e.position.clone());n.z-t>=-7.44||(n.z=-7.44+t,s.worldToLocal(n),e.position.copy(n))}function Dh(s,e,t,n){const i=new gt;e.add(i),i.position.set(t,0,n),i.userData.pint="carry";const r=[[0,0],[.124,0],[.13,.04],[.15,.39],[.171,.415],[.174,.461],[.153,.493],[.157,.566],[0,.566]],o=new As(r.map(([c,l])=>new Me(c,l)),24);s(i,14910483,0,.045,0,1,1,1,o);const a=new rn(1,1,1,24);for(const[c,l,u,h]of[[.056,.132,.03,16765814],[.515,.164,.014,16756775],[.61,.16,.083,Sc],[.656,.166,.014,16776433]])s(i,h,0,c,0,l,u,l,a);s(i,16768650,-.066,.29,.126,.025,.329,.017,nn).rotation.x=.05;for(let c=0;c<4;c++)s(i,16765291,.05+.028*Math.sin(c*4),.14+c*.078,.132,.019,.025,.019);return i}function mx(s,e){const t=new gt,n=s.rig;n.body.add(t),e(t,ya,0,0,0,1.21,.09,1.02,nn);for(const o of[-1,1])e(t,ya,0,.09,o*.49,1.22,.16,.06,nn),e(t,ao,0,.18,o*.49,1.23,.028,.067,nn),e(t,ya,.583*o,.084,0,.063,.15,.96,nn),e(t,ao,.62*o,.087,0,.14,.068,.56,nn);const i=[];for(const o of[-.263,.263])for(const a of[-.221,.221])e(t,ao,o,.063,a,1,1,1,new _r(.177,.024,8,24)).rotation.x=Math.PI/2,i.push(Dh(e,t,o,a));const r=[-1,1].map(o=>Dh(e,n.body,.53*o,.82));return t.visible=!1,r.forEach(o=>o.visible=!1),(o,a,c)=>{const l=o.travelling,u=(l==null?void 0:l.from)==="bar"&&l.to==="seats"?o.carriedPints+o.heldPints:0,h=(l==null?void 0:l.spilled)&&l.left>l.total;if(t.visible=h||u>=3,r.forEach((d,m)=>d.visible=u===2||u===1&&m===0),h){const d=Math.max(0,1.5-(l.left-l.total)/.28+c),m=Math.min(1,d/.5)**2,_=Math.max(0,1-Math.abs(d-.59)/.09);t.position.set(0,.4-2.41*m+.16*_,.91+.55*m),t.rotation.set(.65*Math.sin(m*Math.PI),.32*m,.21*Math.sin(m*Math.PI)),i.forEach((g,p)=>{g.visible=!0;const x=Sn(d,.18+p*.028,.66+p*.035);g.rotation.set(x*1.52,0,(p<2?1:-1)*x*.38),g.position.set((p<2?-1:1)*(.263+.21*x),.14*x+.24*Math.sin(x*Math.PI),(p%2?1:-1)*(.221+.26*x)+.37*x)}),n.head.rotation.set(.46*Sn(d,0,.46),.19*Math.sin(d*13)*Sn(d,.46,.65),0);for(const g of[-1,1])Fi(n,g,new tn(g*(.65+.27*Sn(d,.14,.7)),.4+.19*Math.sin(d*3),.83-.48*Sn(d,.12,.65)));return}if(!u)return;s.cup.visible=!1;const f=1-Sn((l.total-l.left)/.28+c,.16,.58);if(t.visible){i.forEach((d,m)=>{d.visible=m<u,d.position.set(m<2?-.263:.263,0,m%2?.221:-.221),d.rotation.set(0,0,0)}),t.position.set(0,.4+.48*f+.016*Math.sin(a*9),.91),yo(n.body,t,.43),t.rotation.set(-.02,.012*Math.sin(a*4),.021*Math.sin(a*6));for(const d of[-1,1])Fi(n,d,new tn(.655*d,.065,-.08).applyQuaternion(t.quaternion).add(t.position))}else for(const[d,m]of r.entries()){if(!m.visible)continue;m.position.z=.82,m.position.x=d?.53:-.53,m.position.y=.29+.53*f+.033*Math.sin(a*6+d*Math.PI),yo(n.body,m,.11);const _=d?1:-1;Fi(n,_,m.position.clone().add(new tn(_*.146,.26,-.074)))}}}function gx(s,e){const t=s.rig,n=new gt,i={};t.body.add(n);for(const h of["burger","chips","sausage-roll"]){const f=new gt;n.add(f),i[h]=f,f.userData.snack=h}const r=i.burger;for(const[h,f,d,m]of[[-.155,.122,.6,14981698],[-.085,.085,.64,7908676],[-.025,.115,.63,7812886],[.045,.065,.63,14956321],[.123,.216,.6,15838024]])e(r,m,0,h,0,d,f,d);e(r,16762155,0,.022,0,.5,.037,.5,nn).rotation.y=.28;for(let h=0;h<10;h++)e(r,Sc,.178*Math.cos(h*2.4),.215,.15*Math.sin(h*2.4),.038,.016,.021);const o=i["sausage-roll"];e(o,14719549,0,0,0,.318,.292,.698,new vr(1,1,1,4,.24));for(const h of[-1,1])e(o,9782825,0,0,h*.34,.21,.188,.044);for(let h=-2;h<=2;h++)e(o,10967325,0,.136,h*.109,.176,.014,.021,nn).rotation.y=.38;const a=i.chips;e(a,12661286,0,0,0,.48,.42,.31,nn);for(let h=-2;h<=2;h+=2)e(a,Sc,h*.08,0,.156,.058,.38,.009,nn);e(a,ao,0,.19,0,.49,.044,.32,nn);const c=[];for(let h=0;h<8;h++){const f=e(a,h%2?16764237:16756523,(h%4-1.5)*.094,.272+.046*Math.sin(2*h),h<4?.072:-.06,.076,.34,.076,nn);f.rotation.z=(1.5-h%4)*.16,c.push(f)}const l=e(t.body,16760893,0,0,0,.075,.075,.36,nn);l.userData.snack="chip",n.visible=l.visible=!1;function u(h,f){if(n.visible=(h==null?void 0:h.kind)==="eating",l.visible=!1,!n.visible)return;const d=h.purchase,m=He.clamp(1-(h.left-f)/h.total,0,.99999);for(const E in i)i[E].visible=E===d;const _=d==="chips",g=d==="burger",p=m*(_?8:g?5:4),x=p%1,b=Math.floor(p)+(x>.49?1:0),v=Sn(x,.09,.36)*(1-Sn(x,.49,.79));s.cup.visible=!1,t.body.rotation.set(.035,0,0),t.head.rotation.set(-.044+.025*v,-.016,.006),t.head.updateMatrix();const T=new tn(.012,s.mike?-.236:-.259,.512).applyMatrix4(t.head.matrix),y=Sn(x,.24,.35)*(1-Sn(x,.43,.52));for(const E of s.mouths)E.morphTargetInfluences[0]=y+.24*Math.sin(6*Math.PI*x)**2*(1-y);if(n.rotation.set(0,0,0),n.scale.setScalar(1),_){n.position.set(-.39,.675,.797),yo(t.body,n,.21),Fi(t,-1,n.position.clone().add(new tn(-.222,-.065,-.053)));const E=Math.floor(p);c.forEach((S,C)=>S.visible=C>E||C===E&&x<.09);const R=c[E].position.clone().add(n.position),M=T.clone().add(new tn(.144,-.018,.106));l.position.copy(R).lerp(M,v),l.position.z+=.18*Math.sin(Math.PI*v),l.rotation.set(-Math.PI/2*(1-v),1.03*v,0,"YXZ"),l.visible=x>=.09&&x<.48,l.scale.z=.36*(1-.9*Sn(x,.36,.48)),Fi(t,1,l.position.clone().add(new tn(.079+.117*v,-.09,.077)))}else{const E=1-b*(g?.13:.19);n.visible=b<(g?5:4)||x<.5,n.scale.set(g?.6+.4*E:1,g?.7+.3*E:1,E);const R=new tn(g?0:-.41,.69,.83);if(n.position.copy(R).lerp(T.add(new tn(0,-.06,(g?.245:.32)*E)),v),n.position.z+=.13*Math.sin(Math.PI*v),yo(t.body,n,.21),g)for(const M of[-1,1])Fi(t,M,n.position.clone().add(new tn(M*.293*n.scale.x,-.1,-.045)));else n.rotation.x=.23,Fi(t,-1,n.position.clone().add(new tn(-.124,-.085,.064)))}}return{meals:i,eat:u}}const _x=[{skin:"e9a16d",hair:"512919",shirt:"c43c35",trim:"fff2c9",accent:"1f4273",trouser:"293957",shoe:"f4efe2",hairStyle:"quiff",hat:"none",acc:["squareSpecs","stubble"],expr:"laugh",outfit:"supporter",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"905132",hair:"231b21",shirt:"f3a529",trim:"0c5747",accent:"fff3d1",trouser:"2f394a",shoe:"eee8da",hairStyle:"coils",hat:"none",acc:["hoops"],expr:"smile",outfit:"polo",build:"slim",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"f4c18d",hair:"c6b9a1",shirt:"1f3b61",trim:"f5e8cc",accent:"9b2d3b",trouser:"91836f",shoe:"543c2c",hairStyle:"swept",hat:"none",acc:["moustache","ageLines","halfMoon"],expr:"grin",outfit:"blazer",build:"broad",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"b66a43",hair:"322022",shirt:"1e8b82",trim:"ffeac2",accent:"e9724c",trouser:"3b4858",shoe:"ede6d8",hairStyle:"bob",hat:"none",acc:["shades","studs"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"button",prop:"phone",personality:"chatter"},{skin:"ffd09f",hair:"af5125",shirt:"fff3da",trim:"bd4437",accent:"254979",trouser:"394558",shoe:"dcd4c4",hairStyle:"bun",hat:"none",acc:["hoops","freckles"],expr:"smile",outfit:"sweater",build:"slim",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"73402c",hair:"201921",shirt:"2d5f9e",trim:"9ce0f0",accent:"f6be58",trouser:"2e3540",shoe:"2c2528",hairStyle:"crop",hat:"none",acc:["beard"],expr:"grin",outfit:"supporter",build:"broad",age:"mid",nose:"wide",prop:"pint",personality:"cheerful"},{skin:"d28a58",hair:"30232b",shirt:"8f2e42",trim:"f6bd5a",accent:"1d3654",trouser:"3a3c45",shoe:"4f3829",hairStyle:"crop",hat:"flatcap",acc:["specs","ageLines","moustache"],expr:"smile",outfit:"blazer",build:"stout",age:"senior",nose:"wide",prop:"paper",personality:"relaxed"},{skin:"f0b37d",hair:"d49046",shirt:"4d7a47",trim:"ffe58a",accent:"f7f1de",trouser:"4b463d",shoe:"ece4d5",hairStyle:"ponytail",hat:"visor",acc:["freckles","aviators"],expr:"laugh",outfit:"polo",build:"slim",age:"young",nose:"straight",prop:"none",personality:"keen"},{skin:"ad6642",hair:"241c20",shirt:"f7e4c0",trim:"294674",accent:"bd4437",trouser:"5e5444",shoe:"5e422e",hairStyle:"curly",hat:"none",acc:["beard","stubble"],expr:"smile",outfit:"linen",build:"avg",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f9c899",hair:"8a5841",shirt:"2f7f99",trim:"f5d593",accent:"1a485e",trouser:"3a4856",shoe:"e5dfd1",hairStyle:"part",hat:"bucket",acc:["shades","stubble"],expr:"grin",outfit:"supporter",build:"avg",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"80472e",hair:"24151c",shirt:"e3a73b",trim:"8c2b3b",accent:"fff1cf",trouser:"3c3340",shoe:"ece5d6",hairStyle:"bob",hat:"none",acc:["specs","hoops"],expr:"smile",outfit:"floral",build:"avg",age:"mid",nose:"button",prop:"phone",personality:"chatter"},{skin:"e69b69",hair:"d9cfb9",shirt:"1f634c",trim:"f8eed1",accent:"d99d3b",trouser:"8d826e",shoe:"463326",hairStyle:"receding",hat:"none",acc:["handlebar","ageLines","halfMoon"],expr:"laugh",outfit:"blazer",build:"stout",age:"senior",nose:"roman",prop:"paper",personality:"sleepy"},{skin:"edb685",hair:"472519",shirt:"f4d8ba",trim:"483b75",accent:"c44b3b",trouser:"354259",shoe:"ebe5d9",hairStyle:"curly",hat:"cricketcap",acc:["freckles","facePaint"],expr:"grin",outfit:"supporter",build:"avg",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"ab6241",hair:"302025",shirt:"dd6648",trim:"fff0a3",accent:"1f6c78",trouser:"2c3947",shoe:"e8e0cf",hairStyle:"coils",hat:"none",acc:["shades","studs"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"wide",prop:"none",personality:"chatter"},{skin:"f9c08b",hair:"e1ae54",shirt:"7e5386",trim:"f7d9ba",accent:"294674",trouser:"3d3a4f",shoe:"efe8dc",hairStyle:"ponytail",hat:"none",acc:["hoops"],expr:"smile",outfit:"polo",build:"slim",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"955438",hair:"211921",shirt:"23385f",trim:"e47735",accent:"fff1cf",trouser:"343942",shoe:"2e282a",hairStyle:"quiff",hat:"none",acc:["beard","squareSpecs"],expr:"grin",outfit:"sweater",build:"broad",age:"mid",nose:"wide",prop:"binoculars",personality:"keen"},{skin:"ecad81",hair:"755038",shirt:"c9443a",trim:"f5b94a",accent:"254979",trouser:"4c4e46",shoe:"4a3527",hairStyle:"waves",hat:"none",acc:["handlebar","ageLines"],expr:"smile",outfit:"blazer",build:"broad",age:"senior",nose:"roman",prop:"none",personality:"stoic"},{skin:"c58252",hair:"312028",shirt:"358c82",trim:"ffc890",accent:"f6f0e0",trouser:"394754",shoe:"e6dfd1",hairStyle:"bob",hat:"none",acc:["specs","studs"],expr:"grin",outfit:"sweater",build:"avg",age:"mid",nose:"button",prop:"phone",personality:"relaxed"},{skin:"f3bf8f",hair:"b6632d",shirt:"485e99",trim:"fff1cf",accent:"e08b36",trouser:"615a4d",shoe:"e6dece",hairStyle:"curly",hat:"none",acc:["freckles","stubble"],expr:"laugh",outfit:"supporter",build:"slim",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"714130",hair:"181623",shirt:"ebb84d",trim:"2f6b57",accent:"7e2f30",trouser:"2f3542",shoe:"2c2629",hairStyle:"crop",hat:"cricketcap",acc:["beard"],expr:"smile",outfit:"polo",build:"stout",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"fbcb9f",hair:"8c8280",shirt:"b54b5c",trim:"f3ddc1",accent:"2a4569",trouser:"4f494f",shoe:"513b2c",hairStyle:"waves",hat:"none",acc:["halfMoon","ageLines","studs"],expr:"laugh",outfit:"floral",build:"avg",age:"senior",nose:"button",prop:"none",personality:"chatter"},{skin:"ce8855",hair:"393433",shirt:"35604a",trim:"f4b133",accent:"e84c3d",trouser:"4d483b",shoe:"e8e1d2",hairStyle:"crop",hat:"none",acc:["aviators","stubble"],expr:"grin",outfit:"linen",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"relaxed"},{skin:"f4ad76",hair:"5d3322",shirt:"fff6db",trim:"2e6c84",accent:"c43e35",trouser:"354961",shoe:"dfd8c9",hairStyle:"quiff",hat:"none",acc:["moustache"],expr:"smile",outfit:"sweater",build:"slim",age:"young",nose:"roman",prop:"paper",personality:"relaxed"},{skin:"9a5e3f",hair:"291a18",shirt:"c44038",trim:"f7dea6",accent:"1f4a45",trouser:"313847",shoe:"eae3d5",hairStyle:"braids",hat:"none",acc:["hoops"],expr:"laugh",outfit:"supporter",build:"slim",age:"young",nose:"wide",prop:"none",personality:"keen"},{skin:"f6c89d",hair:"c2bdb2",shirt:"f4efe2",trim:"164f42",accent:"b83636",trouser:"58544c",shoe:"463428",hairStyle:"receding",hat:"flatcap",acc:["ageLines","goatee","specs"],expr:"smirk",outfit:"sweater",build:"stout",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"a8613c",hair:"281d22",shirt:"237b59",trim:"ffd85c",accent:"f5f1e4",trouser:"2b3545",shoe:"e8e1d2",hairStyle:"braids",hat:"none",acc:["shades","facePaint"],expr:"laugh",outfit:"supporter",build:"avg",age:"young",nose:"wide",prop:"none",personality:"keen"},{skin:"eab083",hair:"8c5838",shirt:"2589a6",trim:"ffdf6b",accent:"ef5d4a",trouser:"706554",shoe:"543d2d",hairStyle:"part",hat:"none",acc:["aviators","stubble"],expr:"grin",outfit:"floral",build:"broad",age:"mid",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"f8cfa6",hair:"e3d8c4",shirt:"4a2c40",trim:"f2c15a",accent:"fff1cf",trouser:"69645b",shoe:"3f3127",hairStyle:"bun",hat:"none",acc:["ageLines","halfMoon","studs"],expr:"smile",outfit:"blazer",build:"slim",age:"senior",nose:"straight",prop:"paper",personality:"sleepy"},{skin:"6d3c28",hair:"18141c",shirt:"f7efe0",trim:"1f5e48",accent:"e09c34",trouser:"2c3645",shoe:"ebe5d8",hairStyle:"coils",hat:"none",acc:["squareSpecs","beard"],expr:"grin",outfit:"linen",build:"broad",age:"mid",nose:"wide",prop:"phone",personality:"relaxed"},{skin:"e69f70",hair:"b9a692",shirt:"274775",trim:"e6aa42",accent:"b83636",trouser:"8d8272",shoe:"4d3829",hairStyle:"receding",hat:"none",acc:["handlebar","ageLines"],expr:"laugh",outfit:"blazer",build:"stout",age:"senior",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f2be90",hair:"6c3923",shirt:"e55b6b",trim:"fff3d4",accent:"1f6070",trouser:"3b4859",shoe:"ece5d7",hairStyle:"bob",hat:"headband",acc:["freckles","specs"],expr:"grin",outfit:"polo",build:"slim",age:"young",nose:"button",prop:"none",personality:"chatter"},{skin:"c88352",hair:"291d22",shirt:"264b5c",trim:"f0b649",accent:"c43e35",trouser:"3d3a3a",shoe:"463428",hairStyle:"coils",hat:"none",acc:["goatee","shades"],expr:"smirk",outfit:"sweater",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"relaxed"},{skin:"fbd0a5",hair:"b08d58",shirt:"f5c842",trim:"1b4b75",accent:"d13838",trouser:"1f3c68",shoe:"eee8dc",hairStyle:"swept",hat:"none",acc:["facePaint","aviators"],expr:"laugh",outfit:"fancy",build:"avg",age:"young",nose:"button",prop:"pint",personality:"cheerful"},{skin:"854c33",hair:"22181d",shirt:"336b58",trim:"f5e8cc",accent:"e5923c",trouser:"4a433d",shoe:"e9e2d4",hairStyle:"braids",hat:"none",acc:["hoops","specs"],expr:"smile",outfit:"linen",build:"avg",age:"mid",nose:"wide",prop:"none",personality:"keen"},{skin:"ebaa7a",hair:"594c48",shirt:"d94c38",trim:"fff0c2",accent:"1e426e",trouser:"2f394a",shoe:"4d3a2c",hairStyle:"receding",hat:"cricketcap",acc:["stubble","ageLines","moustache"],expr:"serious",outfit:"supporter",build:"stout",age:"senior",nose:"roman",prop:"paper",personality:"stoic"},{skin:"f4c295",hair:"c9763c",shirt:"46827c",trim:"f9e0a6",accent:"bf4437",trouser:"424d59",shoe:"ece5d7",hairStyle:"ponytail",hat:"none",acc:["freckles","shades"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"button",prop:"none",personality:"chatter"},{skin:"be7a4e",hair:"2b1e23",shirt:"1e497a",trim:"f4c14e",accent:"c73838",trouser:"f0e8d4",shoe:"4f3829",hairStyle:"quiff",hat:"none",acc:["facePaint","stubble"],expr:"laugh",outfit:"fancy",build:"broad",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"f7cc9e",hair:"d9d1c2",shirt:"7d3a3a",trim:"f3e4c4",accent:"1c5448",trouser:"484440",shoe:"3f2f26",hairStyle:"receding",hat:"none",acc:["beard","halfMoon","ageLines"],expr:"smile",outfit:"sweater",build:"avg",age:"senior",nose:"wide",prop:"none",personality:"sleepy"},{skin:"9c5b3b",hair:"23191d",shirt:"e98934",trim:"1e3b5c",accent:"fff1cf",trouser:"343942",shoe:"e9e2d4",hairStyle:"waves",hat:"none",acc:["goatee","specs"],expr:"grin",outfit:"polo",build:"broad",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f0ba8c",hair:"4a2e22",shirt:"588f4c",trim:"ffe9a8",accent:"c43e35",trouser:"3d4754",shoe:"ece5d7",hairStyle:"bun",hat:"none",acc:["studs","aviators"],expr:"grin",outfit:"linen",build:"slim",age:"young",nose:"straight",prop:"phone",personality:"chatter"},{skin:"d79161",hair:"7b6c63",shirt:"872d3c",trim:"f3cf7a",accent:"1c4260",trouser:"2d3642",shoe:"2f2421",hairStyle:"swept",hat:"none",acc:["handlebar","ageLines","shades"],expr:"smirk",outfit:"fancy",build:"broad",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"f3b888",hair:"a84826",shirt:"26758f",trim:"ffedbd",accent:"d9533f",trouser:"3a4352",shoe:"eee7d9",hairStyle:"curly",hat:"none",acc:["freckles","stubble"],expr:"laugh",outfit:"supporter",build:"avg",age:"young",nose:"button",prop:"pint",personality:"cheerful"}],Qn=_x.map((s,e)=>({index:e,...s,skin:parseInt(s.skin,16),hair:parseInt(s.hair,16),shirt:parseInt(s.shirt,16),trim:parseInt(s.trim,16),accent:parseInt(s.accent,16),trouser:parseInt(s.trouser,16),shoe:parseInt(s.shoe,16)}));function Nh(s){const e=s>>16&255,t=s>>8&255,n=s&255,i=Math.max(e,t,n),r=Math.min(e,t,n);return i-r<32?i>180?"cream":i<75?"dark":"grey":e>=t&&e>=n?t>145?"gold":n>130?"pink":"red":t>=e&&t>=n?n>135?"teal":"green":e>125?"purple":"blue"}const xx=Qn.filter(s=>s.outfit==="fancy").map(s=>s.index),vx=Qn.filter(s=>s.outfit!=="fancy").map(s=>s.index);function yx(s){const e=[];return s.forEach(([i,r,o,a],c)=>{const l=[];for(let R=e.length-1;R>=0&&R>=e.length-96;R--){const M=e[R],S=(i-M.x)**2+(o-M.z)**2;S<18&&l.push({m:M,d2:S})}const u=new Set(l.map(R=>R.m.id)),h=new Set,f=new Set,d=new Set;let m=0;for(const{m:R,d2:M}of l){const S=Qn[R.id];S.outfit==="fancy"&&m++,M<3.2&&(h.add(Nh(S.shirt)),S.hat!=="none"&&f.add(S.hat),d.add(S.outfit))}const _=Math.imul(c+73,2654435761)>>>0,p=(_&15)===0&&m===0?xx:vx;let x=p[(_>>>12)%p.length],b=1/0;const v=(_>>>8)%p.length;for(let R=0;R<p.length;R++){const M=p[(v+R*5)%p.length],S=Qn[M];let C=0;if(u.has(M)&&(C+=100),h.has(Nh(S.shirt))&&(C+=22),S.hat!=="none"&&f.has(S.hat)&&(C+=16),d.has(S.outfit)&&(C+=16),C+=(_+M*31&7)*.05,C<b&&(b=C,x=M,C<1))break}const T=Qn[x],E=(T.age==="senior"?.92:T.build==="broad"?.97:T.build==="stout"?.96:.91)+.11*(.5+.5*Math.sin(c*2.37+x*.7));e.push({x:i,y:r,z:o,angle:a,id:x,phase:c*3.174+_%17*.41,scale:E,personality:T.personality,prop:T.prop,handed:(_>>>4)%7===0?-1:1})}),e}const Uh={slim:{torsoX:.9,torsoZ:.88,belly:0,shoulderX:.232,neck:.172,leg:.195,arm:.178},avg:{torsoX:1,torsoZ:1,belly:.015,shoulderX:.252,neck:.19,leg:.215,arm:.196},broad:{torsoX:1.09,torsoZ:1.04,belly:.025,shoulderX:.27,neck:.206,leg:.228,arm:.214},stout:{torsoX:1.11,torsoZ:1.13,belly:.068,shoulderX:.264,neck:.208,leg:.236,arm:.208}},jn=2365988,kt=16775398,bn=15777369,Fh=7055048,Mx=new D(0,1,0),Ma=new Map;function Oh(s){return Ma.has(s)||Ma.set(s,new Bn(.5,s,Math.max(4,s*.65|0))),Ma.get(s)}function hn(s,e){return new Le(s).multiplyScalar(e)}function Mo(s,e,t=!1,n=!1,i=null,r={}){const o=Qn[s%Qn.length];let a=i?i.skin:o.skin,c=o.hair,l=i?i.cap:n?16183522:o.shirt,u=i?kt:n?1201220:o.trim,h=n?bn:o.accent,f=n?2503230:o.trouser,d=n?2761765:o.shoe,m=i?"crop":o.hairStyle,_=i?"none":n?"cricketcap":o.hat,g=i||n?"smile":o.expr,p=n?"staff":o.outfit,x=n?Uh.avg:Uh[o.build],b=t||n||i?"none":r.prop??o.prop,v=r.handed??1,T=i?o.acc.filter(K=>["beard","moustache","handlebar","goatee","freckles","stubble"].includes(K)):n?o.acc.filter(K=>["specs","hoops","studs","moustache","freckles"].includes(K)):o.acc;const y=e===0,E=e===2,R=y?14:E?5:8,M={head:[],body:[],left:[],right:[]};let S=M.head,C=!1,O=!1;const F=new Le(a).lerp(new Le(13193787),.28),U=new Le(a).lerp(new Le(12077622),.34),B=new Le(a).lerp(new Le(10107445),.48),N=new Le(a).multiplyScalar(.76);function k(K,H,he=null){K.deleteAttribute("uv");const Pe=K.attributes.position,I=Pe.count,w=new Le(H),V=new Float32Array(I*3);if(he)for(let ie=0;ie<I;ie++){const Q=he(Pe.getX(ie),Pe.getY(ie),Pe.getZ(ie));V[ie*3]=Math.min(1,w.r*Q),V[ie*3+1]=Math.min(1,w.g*Q),V[ie*3+2]=Math.min(1,w.b*Q)}else for(let ie=0;ie<V.length;ie+=3)w.toArray(V,ie);K.setAttribute("color",new At(V,3));const J=new Float32Array(I);C&&J.fill(1),O&&J.fill(-1),K.setAttribute("eyelid",new At(J,1)),S.push(K)}function A(K,H,he,Pe,I,w,V,J=0,ie=R,Q=0,Re=0,ue=null){const Te=Oh(ie).clone().scale(I,w,V);Q&&Te.rotateX(Q),Re&&Te.rotateY(Re),J&&Te.rotateZ(J),k(Te.translate(H,he,Pe),K,ue)}function G(K,H,he,Pe,I,w,V,J=0,ie=0,Q=0,Re=null){const ue=new sn(I,w,V);J&&ue.rotateX(J),ie&&ue.rotateY(ie),Q&&ue.rotateZ(Q),k(ue.translate(H,he,Pe),K,Re)}function $(K,H,he,Pe,I,w,V,J=y?12:7,ie=0,Q=0,Re=0,ue=null){const Te=new rn(H,he,Pe,J);ie&&Te.rotateX(ie),Q&&Te.rotateY(Q),Re&&Te.rotateZ(Re),k(Te.translate(I,w,V),K,ue)}function ne(K,H,he,Pe=y?6:4){const I=new Xc(H.map(w=>new D(...w)));k(new Ro(I,y?10:5,he,Pe,!1),K)}function W(K,H,he,Pe,I=Pe){const w=new D(...H),V=new D(...he),J=V.clone().sub(w),ie=J.length();if(ie<.001)return;const Q=new Lt().setFromUnitVectors(Mx,J.normalize()),Re=Oh(R).clone().scale(Pe,ie+Pe*.52,I).applyQuaternion(Q);w.lerp(V,.5),k(Re.translate(w.x,w.y,w.z),K)}function oe(K,H,he,Pe,I,w,V,J=0,ie=0,Q=y?20:10){const Re=new _r(I,V,5,Q).scale(1,w/I,1);J&&Re.rotateX(J),ie&&Re.rotateY(ie),k(Re.translate(H,he,Pe),K)}function ve(K,H,he,Pe=y?24:E?8:14,I=1,w=null){const V=new As(H.map(([J,ie])=>new Me(ie,J)),Pe);k(V.scale(I,1,he),K,w)}const Z=[.178,.205,.162,.194,.168,.212][s%6]+(o.build==="stout"?.015:o.build==="slim"?-.008:0),q=(i?1:[1,.975,1.025,.96,1.015][s%5])*(o.build==="broad"?1.03:o.build==="stout"?1.05:o.build==="slim"?.96:1),xe=y?(K,H,he)=>{const Pe=He.smoothstep(-H,.16,.3)*.14,I=He.smoothstep(-he,.05,.25)*.08;return 1.04-Pe-I}:null;if(ve(a,[[-.301,.001],[-.295,.088],[-.265,Z*.82],[-.212,Z],[-.128,.233],[-.044,.26],[.042,.26],[.135,.249],[.212,.22],[.27,.168],[.307,.072],[.315,.001]],.94,y?26:E?8:14,q,xe),E){for(const K of[-1,1])A(jn,K*.094,.017,.226,.058,.078,.036);A(jn,0,-.141,.213,.136,.044,.03)}else{const K=T.includes("specs"),H=T.includes("squareSpecs"),he=T.includes("halfMoon"),Pe=T.includes("shades"),I=T.includes("aviators"),w=K||H||he||Pe||I,V=[7224612,3893365,4943936,5399155,8079910],J=V[s%V.length];for(const se of[-1,1]){A(a,se*(.252*q),-.04,-.014,.112,.162,.104,.15*se),y&&A(U,se*(.266*q),-.044,.025,.058,.095,.036,.14*se),T.includes("hoops")&&oe(bn,se*(.272*q),-.126,.038,.032,.044,.008),T.includes("studs")&&A(bn,se*(.268*q),-.102,.028,.022,.022,.02,0,6),y&&(A(F,se*(.148*q),-.072,.188,.102,.068,.042,0,8),T.includes("facePaint")&&(G(se<0?14234156:1985174,se*(.148*q),-.075,.214,.075,.019,.014,.08,-se*.42,se*.12),G(kt,se*(.148*q),-.097,.211,.072,.017,.014,.08,-se*.42,se*.12))),C=y;const ce=se*.098;A(kt,ce,.016,.219,.138,.158,.072,-se*.08),A(jn,ce-se*.01,.016,.252,.076,.098,.024),A(J,ce-se*.01,.014,.259,.064,.086,.022),A(jn,ce-se*.01,.019,.269,.044,.065,.016),A(16777215,ce-se*.01-.01,.036,.278,.018,.022,.008,0,7),y&&A(16777215,ce-se*.01+.014,.001,.277,.009,.011,.005,0,6),C=!1;const be=o.age==="senior"?.008:.015*(s%3),Be=o.build==="broad"||o.age==="senior"?.017:.013;if(ne(hn(c,.72),[[se*.033,.118+be*.4,.222],[se*.1,.144+be,.208],[se*.178,.116+be*.3,.165]],Be),y){if(ne(jn,[[se*.036,.058,.24],[se*.098,.097,.224],[se*.168,.05,.212]],.005),T.includes("freckles"))for(let me=0;me<4;me++)A(11425849,se*(.118+me*.016),-.068+.008*Math.sin(5*me),.212-me*.011,.008,.008,.007,0,6);T.includes("ageLines")&&(ne(N,[[se*.165,.005,.205],[se*.195,-.008,.184]],.003,4),ne(N,[[se*.115,-.088,.22],[se*.145,-.125,.198],[se*.132,-.165,.196]],.004,4))}if(w){const me=he?-.016:.018,_e=I?bn:H?1972254:he?7227180:jn;H?(G(_e,se*.105,me+.054,.285,.178,.018,.018),G(_e,se*.105,me-.05,.285,.178,.014,.016),G(_e,se*.02,me+.002,.285,.016,.118,.016),G(_e,se*.19,me+.002,.285,.016,.118,.016)):he?(ne(_e,[[se*.024,me+.014,.286],[se*.105,me+.018,.292],[se*.186,me+.012,.282]],.008,4),ne(_e,[[se*.024,me+.014,.286],[se*.068,me-.045,.287],[se*.145,me-.045,.284],[se*.186,me+.012,.282]],.007,4)):oe(_e,se*.106,me,.286,I?.094:.09,I?.078:.072,I?.007:.009),(Pe||I)&&(A(I?1716283:1451061,se*.106,me,.284,I?.184:.178,I?.152:.14,.028),ne(Fh,[[se*.06,me+.042,.3],[se*.104,me+.056,.297],[se*.136,me+.044,.299]],.005,4)),ne(_e,[[se*.194,me+.015,.284],[se*.246*q,me+.012,.15],[se*.262*q,me+.01,-.05]],.007,4)}}if(w){const se=I?bn:he?7227180:jn,ce=he?-.016:.018;ne(se,[[-.022,ce+.018,.286],[0,ce+.026,.29],[.022,ce+.018,.286]],.007,4),I&&ne(se,[[-.026,ce+.052,.286],[0,ce+.058,.288],[.026,ce+.052,.286]],.006,4)}y&&T.includes("ageLines")&&ne(N,[[-.088,.195,.214],[0,.204,.222],[.088,.195,.214]],.003,4);const ie=i?["straight","roman","wide","button"][s%4]:o.nose;if(ie==="roman"?(A(a,0,-.016,.246,.068,.172,.106,0,R,.22),A(F,0,-.078,.278,.095,.074,.095)):ie==="wide"?(A(a,0,-.028,.236,.088,.142,.088),A(F,0,-.066,.264,.142,.086,.094)):ie==="button"?(A(a,0,-.026,.228,.064,.118,.072),A(F,0,-.058,.258,.098,.078,.082)):(A(a,0,-.024,.234,.074,.154,.088),A(F,0,-.066,.266,.108,.084,.092)),y)for(const se of[-1,1])A(U,se*.028,-.092,.274,.022,.011,.015,0,6);O=!0;const Q=g==="smile"?.026:g==="grin"?.058:g==="laugh"?.092:g==="smirk"?.018:.012,Re=g==="smirk"?.024:.008,ue=g==="serious"?-.01:.032,Te=[];for(let se=0;se<=14;se++){const ce=se/7-1;Te.push([ce*.118,-.148+ue*ce*ce+Re*ce,.22-.042*ce*ce])}if(g==="serious"||g==="smirk")ne(B,[Te[0],Te[7],Te[14]],.007,4);else{for(const[se,ce,be]of[[5382186,1,0],[kt,.44,.003]]){const Be=[],me=[];Te.forEach(([We,z,fe],ge)=>{const De=Q*(1-((ge-7)/7)**2)*ce;Be.push(We,z,fe+be,We,z-De,fe+be-.022*De/Q),ge&&me.push(2*ge-2,2*ge-1,2*ge,2*ge,2*ge-1,2*ge+1)});const _e=new Et;_e.setAttribute("position",new st(Be,3)),_e.setIndex(me),_e.computeVertexNormals(),k(_e,se)}ne(B,[Te[0],Te[7],Te[14]],.005,4)}if(O=!1,T.includes("moustache")||T.includes("beard")||T.includes("handlebar")){for(const se of[-1,1])A(c,.052*se,-.12,.226,.124,.042,.038,.12*se),T.includes("handlebar")&&ne(c,[[se*.085,-.124,.222],[se*.132,-.118,.206],[se*.158,-.092,.188]],.015,5);T.includes("beard")&&ve(c,[[-.32,.001],[-.308,.095],[-.274,Z*.87],[-.214,Z+.01],[-.194,Z+.012]],.96,y?20:12,q)}if(T.includes("goatee")&&!T.includes("beard")&&A(c,0,-.232,.202,.105,.126,.068,0,y?10:6),y&&T.includes("stubble")&&!T.includes("beard")){const se=hn(c,.78);for(let ce=0;ce<14;ce++){const be=(ce/13-.5)*1.9,Be=-.188-ce*7%4*.028,me=Z*.92+(Be+.21)*.42;A(se,Math.sin(be)*me*q,Be,Math.cos(be)*me*.95,.011,.013,.008,0,5)}}}if(m==="receding"){A(c,0,.035,-.145,.545*q,.34,.355);for(const K of[-1,1])A(c,K*.225*q,.05,-.025,.105,.195,.28)}else A(c,0,.104,-.084,.558*q,.502,.457),A(c,0,.234,.004,.535*q,.248,.501);if(m==="swept"||m==="waves"){const K=s%2?-1:1,H=m==="waves";for(let he=0;he<(E?3:6);he++){const Pe=he/(E?2:5),I=Math.sin(Math.PI*Pe),w=hn(c,1+.18*I);A(w,K*(Pe-.5)*.39*q,.21+.085*I,.136-.064*Math.abs(2*Pe-1),H?.155:.185,.163+(H?.03*Math.cos(he*3):0),.184,K*(H?.42:-.58),E?5:9)}for(const he of[-1,1])A(c,he*.231*q,.103,-.024,.091,.212,.254,he*.12)}else if(m==="bob"){A(c,0,-.082,-.172,.568*q,.585,.292);for(const K of[-1,1])A(c,K*.236*q,.018,.052,.102,.39,.165,K*.095)}else if(m==="bun")A(c,0,-.045,-.165,.54*q,.48,.28),A(c,.012,.345,-.145,.29,.28,.29);else if(m==="ponytail")A(c,0,-.02,-.255,.22,.38,.21,0,R,.32),A(h,0,.135,-.228,.138,.052,.12,0,8);else if(m==="braids")for(const K of[-1,1])ne(c,[[K*.21*q,.06,-.04],[K*.245*q,-.12,-.02],[K*.235*q,-.29,.03]],.048,y?6:4),A(h,K*.235*q,-.26,.025,.068,.038,.068,0,6);else if(m==="coils"){const K=y?11:E?5:7;for(let H=0;H<K;H++){const he=2*Math.PI*H/K;A(c,.228*q*Math.sin(he),.218+.038*Math.cos(3*he),.206*Math.cos(he),.184,.194,.186,0,y?10:5)}A(c,0,.304,0,.44*q,.26,.42)}else if(m==="curly"){const K=E?3:7;for(let H=0;H<K;H++){const he=H/Math.max(1,K-1)-.5;A(H%2?c:hn(c,1.15),he*.4*q,.24+.03*Math.cos(H*2),.145-.05*Math.abs(he),.15,.14,.14,he*.3,y?8:5)}}else if((m==="quiff"||m==="part")&&_==="none"){const K=E?2:5;for(let H=0;H<K;H++){const he=H/K;A(H%2?c:hn(c,1.16),(-.19+.38*he)*q,.21+(m==="quiff"?.075:.045)*Math.sin(he*3),.148-.04*Math.abs(.5-he),.158,.208,.136,-.72+.28*he)}}if(i){if(i.hat==="umpire")A(kt,0,.283,0,.619,.354,.571),A(jn,0,.233,0,.634,.128,.598),A(kt,0,.192,0,.948,.061,.92);else if(A(l,0,.231,0,.617,.369,.588),A(l,0,.171,.241,.524,.046,.381),A(bn,0,.267,.292,.083,.096,.022),i.hat==="helmet"){for(const K of[-1,1])A(l,K*.272,.025,-.012,.152,.442,.339),A(jn,K*.345,.011,.005,.013,.075,.082),ne(3424596,[[K*.31,-.022,.082],[K*.263,-.164,.231],[K*.144,-.248,.291]],.013);for(let K=0;K<3;K++){const H=-.044-K*.082;ne(3753556,[[-.307,H,.055],[-.234,H-.026,.249],[0,H-.047,.356],[.234,H-.026,.249],[.307,H,.055]],.011)}}return Vt(M.head)}const re=y?(K,H,he)=>H<0?.86:1.03:null;if(_==="cricketcap")A(n?1201220:l,0,.235,0,.595*q,.332,.556),A(u,0,.18,.232,.515*q,.044,.435),E||(A(bn,0,.285,.268,.076,.076,.022,0,7),A(u,0,.402,0,.062,.036,.062,0,6));else if(_==="visor")A(l,0,.205,0,.588*q,.115,.552),A(u,0,.175,.234,.518*q,.044,.425);else if(_==="bucket")$(l,.24*q,.29*q,.18,0,.285,0,y?16:9),$(u,.286*q,.296*q,.048,0,.225,0,y?16:9),$(l,.3*q,.36*q,.075,0,.172,0,y?18:10,0,0,0,re);else if(_==="flatcap"){const K=hn(l,.78).lerp(new Le(7233609),.55);A(K,0,.262,-.028,.61*q,.215,.635,0,R,.09),A(K,0,.185,.242,.485*q,.05,.365,0,R,.14),E||A(hn(K,.75),0,.355,.06,.055,.025,.055,0,6)}else _==="headband"&&oe(u,0,.185,0,.28*q,.262,.028,Math.PI/2,0,y?18:10);S=M.body;const j=x.torsoX,ae=x.torsoZ*.75,ye=x.belly,L=x.shoulderX,Ue=y?(K,H,he)=>.9+.14*He.smoothstep(H,.02,.56):null;if(A(a,0,.622,0,x.neck,.222,x.neck*.95),ve(l,[[-.054,.184],[.028,.244+ye*.7],[.22,.246+ye],[.42,.258+ye*.2],[.515,.239],[.566,.16],[.592,.098]],ae,y?22:E?8:12,j,Ue),E)if(t)for(const K of[-1,1])W(f,[K*.109*j,0,0],[K*.14*j,-.94,0],x.leg),A(d,K*.14*j,-.94,.054,.196,.156,.336);else for(const K of[-1,1])W(f,[K*.108*j,0,.012],[K*.124*j,-.019,.422],x.leg),W(f,[K*.124*j,-.019,.422],[K*.14*j,-.435,.465],x.leg*.77),A(d,K*.14*j,-.425,.506,.184,.144,.316);else{if(p==="blazer"){const H=ae/.75;$(kt,.106*j,.118*j,.044,0,.556,0,y?12:8),$(kt,.072*j,.024*j,.25,0,.425,.158*H+ye*.48,4,0,Math.PI/4,0),A(h,0,.512,.194*H+ye*.48,.044,.04,.026,0,6),G(h,0,.395,.196*H+ye*.5,.04,.21,.014),y&&G(bn,0,.402,.205*H+ye*.5,.044,.012,.006,0,0,0);for(const he of[-1,1])G(hn(l,.86),he*.078*j,.448,.184*H+ye*.48,.068,.255,.032,-.06,he*.24,-he*.28);for(let he=0;he<2;he++)A(bn,.046,.245-he*.072,.222*H+ye*.9,.024,.024,.014,0,6);G(hn(l,.78),-.135*j,.415,.178*H,.074,.016,.018),G(kt,-.135*j,.434,.178*H,.048,.032,.012,0,0,.18)}else if(p==="sweater"){$(kt,.105*j,.118*j,.052,0,.562,0,y?14:8);for(const H of[-1,1])ne(u,[[H*.098*j,.558,.08],[H*.066*j,.495,.168*ae/.75],[0,.415,.194*ae/.75+ye*.3]],.02,4),ne(h,[[H*.078*j,.556,.086],[H*.048*j,.502,.172*ae/.75],[0,.435,.198*ae/.75+ye*.3]],.01,4);ve(u,[[.032,.246+ye*.7],[.062,.252+ye*.75]],ae*1.01,y?18:10,j),ve(h,[[.068,.253+ye*.75],[.086,.254+ye*.75]],ae*1.01,y?18:10,j)}else if(p==="supporter")$(u,.108*j,.118*j,.04,0,.562,0,y?14:8),ve(u,[[.255,.252+ye*.9],[.335,.258+ye*.6]],ae*1.01,y?18:10,j),ve(h,[[.338,.258+ye*.6],[.368,.26+ye*.5]],ae*1.01,y?18:10,j),A(h,-.122*j,.425,.186*ae/.75+ye*.3,.066,.078,.022,0,7),A(kt,-.122*j,.425,.196*ae/.75+ye*.3,.034,.04,.012,0,6);else if(p==="linen"){for(const H of[-1,1])G(u,H*.082*j,.545,.118*ae/.75,.095,.036,.095,.35,H*.32,-H*.25);G(hn(l,.88),0,.3,.192*ae/.75+ye*.85,.038,.42,.018);for(let H=0;H<4;H++)A(9333578,0,.455-H*.095,.203*ae/.75+ye*(.4+H*.15),.016,.016,.01,0,6);G(hn(l,.9),-.13*j,.395,.182*ae/.75+ye*.4,.088,.098,.018)}else if(p==="floral"){$(u,.11*j,.12*j,.036,0,.558,0,y?14:8);const H=y?10:7;for(let he=0;he<H;he++){const Pe=he*2.39996%(Math.PI*2),I=.09+he*.087%.4,w=Math.sin(Pe)*.245*j,V=Math.cos(Pe)*.245*ae;A(he%2?u:h,w,I,V+ye*.35,.062,.062,.028,0,6,0,Pe)}}else if(p==="fancy"){for(const H of[-.14,-.07,.07,.14])G(H>0?h:u,H*j,.29,.185*ae/.75+ye*.65,.036,.44,.038);$(kt,.108*j,.118*j,.044,0,.562,0,y?14:8),A(h,0,.515,.188*ae/.75,.038,.036,.026,0,6);for(const H of[-1,1])A(h,H*.048,.515,.186*ae/.75,.064,.048,.022,H*.2,6)}else if(p==="staff"){$(u,.108*j,.118*j,.04,0,.56,0,y?14:8),G(u,0,.195,.184,.375,.425,.046),G(bn,-.11,.345,.212,.088,.032,.012);for(const H of[-1,1])ne(u,[[H*.14,.39,.18],[H*.1,.55,.08]],.016,4)}else{$(u,.112*j,.125*j,.048,0,.562,0,y?14:8);for(const H of[-1,1])G(u,H*.082*j,.538,.116*ae/.75,.088,.034,.072,.38,H*.35,-H*.32);G(u,0,.44,.188*ae/.75+ye*.3,.04,.17,.018);for(let H=0;H<3;H++)A(kt,0,.492-H*.046,.198*ae/.75+ye*.3,.018,.018,.01,0,6);A(h,-.125*j,.418,.18*ae/.75+ye*.3,.056,.068,.018,0,7)}if(!n&&b==="binoculars"){ne(2629924,[[-.095*j,.545,.05],[-.115*j,.415,.195*ae/.75],[-.05,.315,.228*ae/.75+ye*.8]],.008,4),ne(2629924,[[.095*j,.545,.05],[.115*j,.415,.195*ae/.75],[.05,.315,.228*ae/.75+ye*.8]],.008,4);for(const H of[-1,1])$(2303274,.036,.044,.135,H*.044,.285,.232*ae/.75+ye*.85,8,Math.PI/2-.18),$(bn,.046,.046,.016,H*.044,.274,.292*ae/.75+ye*.85,8,Math.PI/2-.18),A(Fh,H*.044,.272,.3*ae/.75+ye*.85,.068,.068,.014,0,7);G(2303274,0,.285,.236*ae/.75+ye*.85,.045,.028,.055)}else if(!n&&p==="supporter"&&s%3===0){oe(h,0,.545,.01,.148*j,.148*ae/.75,.038,Math.PI/2,0,y?14:9),G(h,.088*j,.375,.194*ae/.75+ye*.6,.072,.29,.026,-.06,0,.06);for(let H=0;H<2;H++)G(u,.088*j,.31+H*.095,.205*ae/.75+ye*.6,.074,.028,.012,-.06,0,.06)}const K=2827818;for(const H of[-1,1])if(t)W(f,[H*.109*j,.024,0],[H*.129*j,-.48,.022],x.leg),W(f,[H*.129*j,-.46,.022],[H*.14*j,-.941,0],x.leg*.82),A(d,H*.14*j,-.94,.054,.196,.156,.336),A(K,H*.14*j,-1.004,.058,.194,.044,.326);else if(S=M.thighs??(M.thighs=[]),W(f,[H*.108*j,0,.012],[H*.124*j,-.019,.422],x.leg),S=M.feet??(M.feet=[]),W(f,[H*.124*j,-.019,.422],[H*.14*j,-.435,.465],x.leg*.77),A(d,H*.14*j,-.425,.506,.184,.144,.316),A(K,H*.14*j,-.482,.51,.176,.038,.3),y&&d>10526880)for(let he=0;he<3;he++)A(h,H*.14*j,-.365-he*.008,.52+he*.028,.088,.014,.018,0,6)}const Se=p==="blazer"||p==="sweater",Ie=!t&&!E;Ie&&(S=M.upper=[],A(l,0,0,0,x.arm,1.24,x.arm,0,9),$(Se?u:l,x.arm*.46,x.arm*.45,.14,0,.33,0,8),S=M.lower=[],A(Se?l:a,0,0,0,x.arm*.72,1.19,x.arm*.72,0,9),A(Se?l:a,0,-.49,0,.13,.42,.13,0,8),Se&&$(u,.064,.066,.105,0,.36,0,8));for(const K of[-1,1])if(S=K<0?M.left:M.right,Ie||W(l,[0,0,0],[K*.032,-.229,.065],x.arm),E)W(Se?l:a,[K*.034,-.22,.06],[-K*.056,-.352,.31],x.arm*.74);else{if(Ie||(A(Se?l:a,K*.03,-.229,.065,.138,.142,.142),A(Se?p==="sweater"?u:hn(l,.85):u,K*.03,-.21,.057,x.arm*.94,.048,x.arm*.9),W(Se?l:a,[K*.034,-.227,.071],[-K*.056,-.352,.293],x.arm*.68)),A(a,-K*.064,-.35,.316,.136,.12,.14),y){A(a,-K*.122,-.342,.335,.044,.078,.048,-K*.42,7);for(let H=0;H<4;H++)A(a,-K*(.032+H*.021),-.358,.362,.03,.082,.044,.15*K,6)}if(!t&&!n&&K===v){const H=-K*.105,he=-.32,Pe=.348;if(b==="pint")$(15374882,.075,.054,.224,H,he+.015,Pe,y?12:8),$(kt,.079,.075,.048,H,he+.138,Pe,y?12:8),y&&(A(16776693,H,he+.162,Pe,.152,.026,.152,0,8),$(16774877,.068,.062,.028,H,he+.098,Pe,10));else if(b==="paper")for(const I of[-1,1]){const w=-K*.256+I*.108,V=I*.26;if(G(13880507,w,he,Pe,.222,.255,.012,0,V),y)for(let J=0;J<7;J++)for(const ie of[-1,1]){const Q=ie*.048;G(J===0?3683374:9670276,w+Q,he+.095-J*.031,Pe+.008-Math.sin(V)*Q,.082,J===0?.022:.009,.004,0,V)}}else b==="phone"?(G(2171947,H,he+.05,Pe+.02,.095,.165,.018,-.52,K*.22),G(10935295,H,he+.043,Pe+.006,.08,.135,.008,-.52,K*.22)):b==="pie"&&($(13140540,.082,.068,.085,H,he+.025,Pe,y?10:7),$(kt,.072,.06,.06,H,he-.002,Pe,y?10:7))}}const Ee=Vt(M.left),tt=Vt(M.right);return Ie&&(Ee.translate(-.064,.35,-.316),tt.translate(.064,.35,-.316)),{head:Vt(M.head),body:Vt(M.body),left:Ee,right:tt,thighs:Ie?Vt(M.thighs).translate(0,.019,-.422):null,feet:Ie?Vt(M.feet):null,upper:Ie?Vt(M.upper):null,lower:Ie?Vt(M.lower):null,shoulderX:L,prop:b,hat:_}}const{smoothstep:Ec,lerp:Qr}=He;function In(s,e,t,n,i){return Ec(s,e,t)*(1-Ec(s,n,i))}function bx(s){const e=s.filter(m=>m.angle===0).sort((m,_)=>Math.abs(m.x)-Math.abs(_.x)),t=e.filter(m=>m.prop==="paper"&&m.personality!=="sleepy"),n=e.filter(m=>m.personality==="sleepy"),i=e.filter(m=>m.personality==="keen"&&m.prop==="none"),r=e.filter(m=>m.partner&&m.talkDir===1&&m.prop==="none"&&m.partner.prop!=="paper"),o=s.filter(m=>m.prop==="pint");let a=0,c=null,l=null,u=null,h=null;function f(m,_){const g=Math.floor(_/16),p=t[g%t.length],x=n[Math.floor(_/23)%n.length];if(a!==m.serial){if(a=m.serial,l=null,c=null,u=null,h=null,m.kind==="six"){l=x;let b=1/0;for(const v of o){const T=(v.x-m.ballX)**2+(v.z-m.ballZ)**2;T<b&&(b=T,c=v)}}m.kind==="run"&&a%3!==0&&m.runs===1&&(u=i[a%i.length]),m.kind==="dot"&&a%2===0&&(h=r[a%r.length])}m.reader=p,m.snoozer=x}function d(m,_,g,p){if(m.gag="",m.amount=0,m.closed=m.activity==="sleep"?m.env:0,g.rain)return;const x=g.age;if(_===l&&x<3.2){const b=1-Ec(x,1.48,1.68),v=In(x,1.48,1.71,1.89,2.25);m.gag="late",m.amount=In(x,1.48,1.7,2.6,3.2),m.stand=m.cheer=m.clap=m.dismay=0,m.headRx=.48*b-.32*v,m.headRz=.25*b,m.headRy=.65*Math.sin((x-1.65)*6)*m.amount,m.bodyRx=.15*b-.18*v,m.closed=b}else if(_===c&&x<2.15)m.gag="save",m.amount=In(x,0,.23,1.24,2.15),m.stand=m.cheer=m.dismay=0,m.bodyRx+=.28*m.amount,m.bodyRz+=.16*m.amount,m.headRx=Qr(m.headRx,x<.88?-.27:.53,m.amount);else if(_===u&&x<2.62)m.gag="encore",m.amount=In(x,.12,.46,1.31,1.7),m.cheer=m.stand=m.amount,m.headRy+=.84*Math.sin((x-1.25)*5)*In(x,1.15,1.44,2.25,2.62);else if(h&&(_===h||_===h.partner)&&x<3.1){m.gag="appeal";const b=_===h;m.amount=b?In(x,.1,.39,1.21,1.62):In(x,1.14,1.5,2.55,3);const v=In(x,.36,.87,2.4,3.1);m.headRy=Qr(m.headRy,_.talkDir*.69,v)+(b?0:.34*Math.sin(12*x)*m.amount),m.bodyRy+=_.talkDir*.31*v,m.headRx+=(b?-.16:.11)*m.amount}else if(_===g.snoozer&&_!==l){const b=In(p%23,0,1.3,20,23);m.closed=b,m.headRx=Qr(m.headRx,.47+.04*Math.sin(p*3),b),m.headRz=.25*b,m.bodyRx=Qr(m.bodyRx,.15,b)}else _===g.reader&&x>1.85&&(m.gag="gust",m.amount=In(p%16,1.2,1.66,3.02,3.84),m.headRx+=.22*m.amount,m.headRz+=.16*Math.sin(p*11)*m.amount,m.bodyRx-=.17*m.amount)}return{prepare:f,perform:d}}const{smoothstep:Pi,lerp:Sx}=He;function Ex(s,e,t){const n=new D,i=new D,r=new D,o=new D(0,1,0),a=new D,c=new D,l=new D,u=new D,h=new D;function f(_){s.updateMatrix(),_.setMatrixAt(_.count++,t.multiplyMatrices(e.matrix,s.matrix))}function d(_,g,p){s.position.lerpVectors(g,p,.5),h.subVectors(p,g),s.scale.set(1,h.length(),1),s.quaternion.setFromUnitVectors(o,h.normalize()),f(_)}function m(_,g,p,x){r.lerp(l.set(_,g,p),x)}return function(g,p,x,b,v,T){const y=p.prop==="none"||p.prop==="binoculars",E=v===g._handed&&!y,R=E&&p.prop==="pint",M=x.env*x.blend,S=x.u*p.cycleLen,C=x.cheer,O=p.phase;n.set(v*g._shoulderX,.483,0),r.set(v*.204,E?.229:.16,.324);let F=0;switch(x.activity){case"talk":E||m(v*.21,.36+.062*Math.sin(b*5+O),.42,M*x.speaking);break;case"eat":case"sip":if(E){const A=Pi(S,.6,1.45)*(1-Pi(S,2.35,3.24))*x.blend;F=(R?-.76:-.28)*A,u.set(.016*v,-.164,.239).applyQuaternion(T),u.y+=.866,h.set(-.041*v,R?.192:.093,R?-.039:-.036),h.applyAxisAngle(a.set(1,0,0),F),r.lerp(u.sub(h),A)}break;case"phone":E&&m(v*.11,.48+.012*Math.sin(b*4+O),.416,M);break;case"applaud":{const A=Math.abs(Math.sin((S-.75)*(7.8+.6*Math.sin(O)))),G=Pi(S,.18,.69)*(1-Pi(S,2.28,2.86))*x.blend;m(v*(.061+.148*A),.414+.017*A,.36,G);break}case"adjustHat":case"adjustShades":if(v===-g._handed){const A=Pi(S,.35,1.12)*(1-Pi(S,1.52,2.15))*x.blend;m(.246*v,x.activity==="adjustHat"?1.008:.884,.194,A)}break;case"stretch":E||m(.406*v,.963,.122,M);break;case"leanForward":E||m(.153*v,.173,.433,M);break}const U=!E&&(v===1||p.energy>.72),B=.036*Math.sin(b*9+O);if(y&&p.energy<.85){const A=Math.abs(Math.sin(b*8.6+O));m(v*(.061+.14*A),.42+.023*A,.36,Pi(C,0,.29))}else m(v*(U?.403:.236),(U?.972:R?.573:.409)+B,U?.114:.369,C);if(x.clap){const A=Math.abs(Math.sin(b*9+O));y?m(v*(.061+.14*A),.43,.36,x.clap):E||m(-v*.048,.33+.075*A,.35,x.clap)}if(E||(m(v*.225,.96,.235,x.dismay),!p.open&&v===-g._handed&&m(v*.19,1.018,.272,x.shield),p.shelter===v&&m(v*.332,.553,.16,p.open)),F*=1-Math.max(C,x.clap,x.dismay,x.shield),p.prop==="paper"){const A=x.activity==="read"?M*(1-Math.max(C,x.dismay,x.shield)):0;m(v*.194,.142+.26*A,.365+.044*A,1),E&&(F=-1.45+.92*A)}let N=0;if(x.gag==="gust"){const A=x.amount,G=Math.sin(b*17)*.08;m(v*.194,.755+G+v*.064*Math.sin(b*11),.355,A),E&&(F=Sx(F,-.13+G*3,A),N=.33*Math.sin(b*11)*A)}else x.gag==="save"?E?(m(v*.132,.307,.34,x.amount),F*=1-x.amount):m(-v*.065,.545,.339,x.amount):x.gag==="appeal"&&!E?p.talkDir===1?m(v*.39,.94,.14,x.amount):m(v*.29+.095*Math.sin(b*16),.63,.386,x.amount):x.gag==="late"&&!E&&p.prop!=="paper"&&m(v*.28,.88,.22,x.amount);a.subVectors(r,n);const k=Math.min(.617,a.length());a.normalize(),r.copy(n).addScaledVector(a,k),c.set(v*.55,-1,-.34),c.addScaledVector(a,-a.dot(c)).normalize(),i.lerpVectors(n,r,.5).addScaledVector(c,Math.sqrt(.31**2-k**2/4)),d(g.upper,n,i),d(g.lower,i,r),s.position.copy(r),s.scale.setScalar(1),s.rotation.set(F,0,N),f(v<0?g.left:g.right)}}const Tx=s=>s<0?0:s>1?1:s,en=(s,e,t)=>{const n=Tx((t-s)/(e-s));return n*n*(3-2*n)};function Bh(s,e=.22,t=.76){return en(0,e,s)*(1-en(t,1,s))}function Zn(s,e){let t=Math.imul(s|0,668265261)^Math.imul(e|0,374761393);return t=Math.imul(t^t>>>15,2246822507),t=(t^t>>>13)>>>0,(t&1048575)/1048576}function wx(s){for(let e=0;e<s.length;e++){const t=s[e];t.talkDir=0,t.cos=Math.cos(t.angle),t.sin=Math.sin(t.angle),t.home=Zn(e,91)<.64,t.shelter=Zn(e,7)<.24&&(t.angle!==0||Math.abs(t.x)>2.8)?t.id%7===3?1:-1:0,t.open=0,t.cycleLen=6.8+Zn(e+11,7)*5.8,t.timeOffset=Zn(e+29,13)*19.3,t.delay=.045+.42*Zn(e,53),t.energy=(t.personality==="keen"?1:t.personality==="stoic"?.48:.79)*(.54+.58*Zn(e,31))}for(let e=0;e<s.length;e++){const t=s[e];if(t.talkDir)continue;const n=Math.cos(t.angle),i=Math.sin(t.angle);let r=1.45,o=null,a=0;for(let l=e+1;l<s.length;l++){const u=s[l];if(u.talkDir||Math.abs(u.y-t.y)>.13)continue;const h=u.x-t.x,f=u.z-t.z,d=h*n-f*i;Math.abs(h*i+f*n)>.26||Math.abs(d)<.45||Math.abs(d)>=r||(r=Math.abs(d),o=u,a=Math.sign(d))}if(!o)continue;t.talkDir=a,o.talkDir=-a,a===1?t.partner=o:o.partner=t;const c=[t,o].some(l=>l.personality==="chatter");t.period=o.period=(c?18:32)+Zn(e,47)*13,t.offset=o.offset=Zn(e,18)*t.period}}function Ax(s,e){const t=e-s.delay;return t<0||t>2.4?0:Math.min(1,s.energy)*en(0,.27,t)*(1-en(.51+s.energy*.56,1.85,t))}const kh=["watch","leanForward","distracted","stretch","watch","watch"];function Rx(s,e,t){const n=Zn(s.id*37+Math.round(s.x*13),t),i=s.prop,r=e.hat!=="none",o=e.acc.some(c=>c==="specs"||c==="squareSpecs"||c==="halfMoon"||c==="shades"||c==="aviators"),a=s.personality;if(n<.24)return"watch";if(n<.49){if(i==="pint")return"sip";if(i==="pie")return"eat";if(i==="phone")return"phone";if(i==="paper")return"read"}if(n<.59){if(a==="sleepy")return"sleep";if(a==="keen")return"leanForward";if(a==="gourmand"&&i==="pint")return"sip";if(a==="gourmand"&&i==="pie")return"eat";if(a==="stoic"&&i==="paper")return"read";if(a==="relaxed")return"stretch"}return n<.67&&r?"adjustHat":n<.74&&o?"adjustShades":n<.81&&(e.age==="senior"||a==="relaxed")?"sleep":n<.83&&i==="none"?"applaud":n<.94?"leanForward":kh[t%kh.length]}function Cx(){return{bodyY:0,bodyRx:0,bodyRy:0,bodyRz:0,headRx:0,headRy:0,headRz:0,activity:"watch",env:0}}function Px(s,e,t,n,i,r=1,o=!0){const a=e.phase,c=n+e.timeOffset,l=Math.floor(c/e.cycleLen),u=c%e.cycleLen/e.cycleLen,h=e.talkDir?(n+e.offset)%e.period:1/0,f=Rx(e,t,l),d=h<4.8?"talk":f,m=d==="talk"?Bh(h/4.8,.14,.84):Bh(u,.2,.78),_=d==="talk"?en(1.8,2.55,h):0,g=e.talkDir===1?1-_:_;s.speaking=g,s.u=u,s.blend=d==="talk"?1:e.talkDir?en(4.8,5.3,h)*en(0,.5,e.period-h):1;const p=Math.sin(n*1.45+a),x=.028*Math.sin(n*1.15+a),b=.16*Math.sin(n*.58+a*.7);s.activity=d,s.env=m,s.bodyY=.008*p,s.bodyRx=.022*p,s.bodyRy=x*.8,s.bodyRz=x;const v=d==="sleep"?1-.85*m*s.blend:1,T=i*v;if(s.cheer=T,s.bodyY+=.045*T,s.bodyRx+=.04*T,!o)return d==="leanForward"?s.bodyRx+=.11*m*(1-T):d==="talk"?s.bodyRy+=.14*e.talkDir*m*(1-T):d==="sleep"?s.bodyRx+=.08*m*(1-T):d==="stretch"&&(s.bodyRx-=.06*m*(1-T)),s;let y=.032*Math.sin(n*1.9+a),E=b,R=x*1.3;const M=m*(1-T)*s.blend;switch(d){case"talk":{const S=e.talkDir||1,C=Math.sin(h*5.1+a)*(.098-.07*g);s.bodyRy+=.15*S*M,s.bodyRz-=.05*S*M,E=.52*S*M+b*(1-M),y+=C*M;break}case"sip":case"eat":{const S=d==="sip",C=u*e.cycleLen,O=en(.6,1.45,C)*(1-en(2.35,3.24,C));y+=(S?-.13:.07)*O*s.blend*(1-T),S||(y+=.036*Math.sin(10*C)*M);break}case"phone":case"read":y+=.32*M,E=.1*Math.sin(n*1.9)*M;break;case"adjustHat":case"adjustShades":y+=.06*M;break;case"sleep":{const S=en(.08,.45,u)*(1-en(.79,.85,u))*(1-T)*s.blend,C=en(.79,.84,u)*(1-en(.88,.98,u))*(1-T)*s.blend,O=Math.sin(n*.9+a)*.04*S;s.bodyRx+=.09*S,y+=.36*S+O-.16*C,R+=.24*Math.sign(Math.cos(a))*S,E=C*Math.sin(n*9+a)*.22+b*(1-S-C);break}case"applaud":s.bodyRx+=.055*M;break;case"stretch":s.bodyRx-=.09*M,y-=.12*M;break;case"leanForward":s.bodyRx+=.14*M,y-=.1*M;break;case"distracted":E=Math.sign(Math.sin(a*1.7))*.62*M+b*(1-M);break}return s.headRx=y*(1-T)-.12*T,s.headRy=E*(1-T),s.headRz=R,s}const{smoothstep:er,clamp:zh,lerp:Hh}=He;function Ix(){let s,e,t=0;const n={kind:"waiting",serial:0,quiet:0,onset:-1/0,rain:!1,weatherAt:-1/0};return(i,r,o)=>{var h;const a=!!(o!=null&&o.rain);a!==n.rain&&(n.rain=a,n.weatherAt=i,a&&(n.onset=-1/0));const c=o==null?void 0:o.result,l=(c==null?void 0:c.deliveryId)??(c==null?void 0:c.id),u=!o&&r>0&&!t;return t=r,!a&&(u||l!=null&&l!==s)&&(s=l,e!==(c==null?void 0:c.innings)&&(n.quiet=0),e=c==null?void 0:c.innings,n.kind=(c==null?void 0:c.kind)??"four",n.runs=(c==null?void 0:c.runs)??(n.kind==="run"?1:0),n.dismissal=c==null?void 0:c.dismissal,n.home=(((h=c==null?void 0:c.before)==null?void 0:h.team)??"England")==="England",n.serial++,n.onset=i,n.quiet=n.kind==="dot"?n.quiet+1:0),n.age=i-n.onset,n.track=o!=null&&o.visible&&!a?er(o.u,1.9,2.6)*(1-er(o.u,5.85,6.5)):0,n.ballX=(o==null?void 0:o.ballX)??0,n.ballZ=(o==null?void 0:o.ballZ)??32,n.ballY=(o==null?void 0:o.ballY)??0,n}}function Lx(s,e,t,n,i){const{kind:r,age:o,quiet:a,rain:c}=t,l=Ax(e,o),u=e.home===t.home,h=r==="wicket",f=r==="four"||r==="six",d=h?!u:u;if(s.stand=0,s.cheer=0,s.clap=0,s.dismay=0,s.shield=0,s.brolly=0,c){const m=er(n-t.weatherAt-e.delay*2,0,.72),_=.5+.5*Math.sin(n*1.6+e.phase);s.bodyRx+=m*(.06+.13*_),i&&(s.headRx+=m*(.38*_-.2)),s.shield=m*(e.open?.2:.45+.5*_);return}if(t.track&&i&&s.activity!=="sleep"){const m=t.ballX-e.x,_=t.ballZ-e.z,g=Math.atan2(m*e.cos-_*e.sin,m*e.sin+_*e.cos),p=Math.atan2(e.y+.86-t.ballY,Math.hypot(m,_)),x=t.track*(s.activity==="watch"||e.personality==="keen"?.92:.48);s.headRy=Hh(s.headRy,zh(g,-.85,.85),x),s.headRx=Hh(s.headRx,zh(p,-.58,.32),x)}if(r==="dot"&&(s.bodyRx+=.22*l,i&&(s.headRx-=.13*l),a>=3&&e.energy<.65)){const m=er(o,.7,1.65)*Math.min(1,a/6);s.bodyRx+=m*.12,i&&(s.headRx+=m*.28,s.headRy+=m*.32*Math.sin(e.phase+n*.9))}!l||!(h||f)||(d?(r==="four"?s.cheer=.39*l:(s.cheer=Math.min(1,l*1.42),i&&e.energy>.61&&(s.stand=er(l,.08,.56)),s.bodyRy+=.12*l*Math.sin(n*7+e.phase)),s.bodyY+=.035*l,i&&(s.headRx-=.16*l)):(s.dismay=Math.min(1,l*(h?1.65:.48)),s.bodyRx+=.19*s.dismay,i&&(s.headRx+=.32*s.dismay,s.headRy+=.28*Math.sin(10*n+e.phase)*s.dismay)))}function Dx(){const s=[],e=[],t=new Le(16772555),n=new Le(16777215);for(let o=0;o<10;o++){let c=function(l,u){const h=(o+l/4)*Math.PI/5,f=u/4,d=.24*(1-f*f)-.046*f*f*Math.sin(l*Math.PI/4);s.push(.53*f*Math.cos(h),d,.53*f*Math.sin(h)),e.push(a.r,a.g,a.b)};const a=o%2?t:n;for(let l=0;l<4;l++)for(let u=0;u<4;u++)c(l,u),c(l,u+1),c(l+1,u+1),c(l,u),c(l+1,u+1),c(l+1,u)}const i=new Et;i.setAttribute("position",new st(s,3)),i.setAttribute("color",new st(e,3)),i.computeVertexNormals();const r=new rn(.012,.012,1.25,6).translate(0,-.32,0).toNonIndexed();return r.deleteAttribute("uv"),r.setAttribute("color",new st(new Float32Array(r.attributes.position.count*3).fill(.26),3)),Vt([i,r])}function Nx(s,e){const t=e.filter(a=>a.shelter),n=new dt,i=new Le,r=[2387059,13060931,14064434,3696033,6633827];let o;return(a,c)=>{if(!(!o&&!c.rain)){o||(o=new Vc(Dx(),new Dt({side:fn,vertexColors:!0}),t.length),o.frustumCulled=!1,s.add(o)),o.count=0;for(const l of t){const u=a-c.weatherAt-l.delay*3,h=He.smoothstep(u,0,.54),f=c.rain?h:1-h;if(l.open=f,f<=0)continue;const d=l.shelter*.335*l.scale;n.position.set(l.x+l.cos*d+l.sin*.16,l.y+(1.13+.27*f)*l.scale,l.z-l.sin*d+l.cos*.16),n.rotation.set(0,l.angle,.05*Math.sin(a*2+l.phase)),n.scale.set(f*l.scale,Math.sqrt(f)*l.scale,f*l.scale),n.updateMatrix(),o.setMatrixAt(o.count,n.matrix),o.setColorAt(o.count++,i.set(r[l.id%r.length]))}o.visible=o.count>0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}}}const Vi=new Dt({vertexColors:!0,roughness:.72}),Zu={value:0};Vi.onBeforeCompile=s=>{s.uniforms.seconds=Zu,s.vertexShader=`attribute float eyelid; uniform float seconds;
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
 `)};const $u={value:0};function Ux(s){$u.value=Number(s)}const Jc=Vi.clone();Jc.customProgramCacheKey=()=>"crowdFaces";Jc.onBeforeCompile=s=>{Vi.onBeforeCompile(s),s.uniforms.follow=$u,s.vertexShader=`attribute vec2 gaze; uniform float follow; attribute vec2 expression;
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
 `)};function Fx(s,e,t,n){return new Je(Mo(s,0,!1,!1,{skin:e,cap:t,hat:n}),Vi)}function Ju(s,e){const t=Vt([s.body,s.head.translate(0,.87,0),s.left.translate(-e,.483,0),s.right.translate(e,.483,0)]);for(const n of["head","body","left","right"])s[n].dispose();return t}const ba=new Map;function Ox(s,e,t){const n=e?[6,19,12][s%3]:t??(s*11+3)%Qn.length,i=e?"staff"+n:n;if(ba.has(i))return ba.get(i).clone();const r=new gt,o=Mo(n,0,!0,e),a=o.shoulderX??.254;for(const l of["head","body","left","right"]){const u=o[l],h=new Je(u,Vi);h.name=l,h.castShadow=!0,l==="head"&&(h.position.y=.866),(l==="left"||l==="right")&&(h.position.set(l==="left"?-a:a,.483,0),h.rotation.x=e?-.68:-.08),r.add(h)}const c=new gt;return c.add(r,new Je(Ju(Mo(n,2,!0,e),a),Vi)),ba.set(i,c),c.clone()}function Bx(s,e,t){const n=new Ao,i=new Xe,r=new Rn(new D,1.56),o=new dt,a=new dt,c=new Xe,l=new Map,u=yx(e);wx(u);const h=bx(u),f=Cx(),d=Ex(a,o,c),m=new Lt,_=Ix(),g=Nx(s,u);function p(v,T){const y=v%7===3?-1:1,E=Mo(v,T,!1,!1,null,{handed:y}),R=E.shoulderX??.254,M=E.prop,S={};T===2?S.body=Ju(E,R):(S.feet=E.feet,S.thighs=E.thighs,S.upper=E.upper,S.lower=E.lower,S.head=E.head,S.body=E.body,S.left=E.left,S.right=E.right);const C={_shoulderX:R,_prop:M,_handed:y},O=u.filter(F=>F.id===v).length;for(const[F,U]of Object.entries(S)){F==="head"&&U.setAttribute("gaze",new fr(new Float32Array(O*2),2)),F==="head"&&U.setAttribute("expression",new fr(new Float32Array(O*2),2));const B=new Vc(U,F==="head"?Jc:Vi,F==="upper"||F==="lower"?2*O:O);B.instanceMatrix.setUsage(ud),B.castShadow=T===0,B.receiveShadow=T!==2,B.frustumCulled=!1,B.count=0,s.add(B),C[F]=B}return C}function x(v,T,y,E,R,M,S,C=1){a.position.set(T,y,E),a.rotation.set(R,M,S),a.scale.set(C,C,C),a.updateMatrix(),v.setMatrixAt(v.count++,c.multiplyMatrices(o.matrix,a.matrix))}for(const v of new Set(u.map(T=>T.id)))l.set(v*3+2,p(v,2));let b=0;return(v,T,y,E=0)=>{var U;const R=Math.min(.1,Math.max(0,v-b));b=v;let M=1;const S=(U=t.view)!=null&&U.enabled?t.view.fullHeight/t.view.height:1,C=Math.min(22,[10.5,6,4][E]*S),O=Math.min(68,[29,15,10][E]*S);Zu.value=v;const F=_(v,T,y);g(v,F),h.prepare(F,v),t.updateMatrixWorld(),n.setFromProjectionMatrix(i.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const B of l.values())for(const[N,k]of Object.entries(B))N[0]!=="_"&&(k.count=0);for(let B=0;B<u.length;B++){const N=u[B],{x:k,y:A,z:G,angle:$,id:ne,phase:W,scale:oe}=N;if(r.center.set(k,A+.46,G),!n.intersectsSphere(r))continue;const ve=t.position.distanceToSquared(r.center);let Ae=ve<C*C?0:ve<O*O?1:2;const Z=ne*3+Ae;for(!l.has(Z)&&M>0&&(l.set(Z,p(ne,Ae)),M--);!l.has(ne*3+Ae);)Ae++;const q=l.get(ne*3+Ae);if(Px(f,N,Qn[ne],v,0,q._handed,Ae<2),Lx(f,N,F,v,Ae<2),Ae<2&&h.perform(f,N,F,v),o.position.set(k,A,G),o.scale.setScalar(oe),o.rotation.set(0,$,0),Ae<2){o.updateMatrix();const Se=f.stand*1.32;x(q.feet,0,0,0,0,0,0),x(q.thighs,0,-.019,.422,Se,0,0);const Ie=.41*(1-Math.cos(Se))*oe;o.position.x+=N.sin*Ie,o.position.z+=N.cos*Ie,o.position.y+=.41*Math.sin(Se)*oe}if(o.position.y+=f.bodyY,o.rotation.set(f.bodyRx,$+f.bodyRy,f.bodyRz),o.scale.set(oe,oe,oe),o.updateMatrix(),q.body.setMatrixAt(q.body.count++,o.matrix),Ae===2)continue;const xe=f.activity==="watch"||f.activity==="leanForward",re=xe&&y.visible&&y.u>2,j=y.ballX-k,ae=y.ballZ-G,ye=1-Math.exp(-R*(4+ne%6)),L=re?Math.atan2(j*N.cos-ae*N.sin,j*N.sin+ae*N.cos):.095*Math.tanh(3*Math.sin(v*(.32+.017*(ne%7))+W)),Ue=re?-Math.atan2(y.ballY-1-A,Math.hypot(j,ae)):.044*Math.sin(W+v*(1.18+.054*(ne%5)));N.yaw=He.lerp(N.yaw||0,xe?He.clamp(L,-.55,.55):0,ye),N.nod=He.lerp(N.nod||0,xe?He.clamp(Ue,-.32,.2):0,ye),q.head.geometry.attributes.gaze.setXY(q.head.count,N.yaw,N.nod),q.head.geometry.attributes.expression.setXY(q.head.count,f.dismay,f.closed),x(q.head,0,.866,0,f.headRx,f.headRy,f.headRz,1+.04*Math.sin(ne*7)),m.copy(a.quaternion),d(q,N,f,v,-1,m),d(q,N,f,v,1,m)}for(const B of l.values())for(const[N,k]of Object.entries(B))N[0]!=="_"&&(k.visible=!!k.count,k.visible&&(k.instanceMatrix.needsUpdate=!0),k.visible&&N==="head"&&(k.geometry.attributes.expression.needsUpdate=!0,k.geometry.attributes.gaze.needsUpdate=!0))}}const co=.66,Vh=s=>He.smootherstep(s,co,.94);function kx(s,e){const t=new Bn(.5,12,8),n=new sn;function i(_,g,p,x,b,v,T,y,E=t){const R=new Je(E,new Dt({color:g}));return R.position.set(p,x,b),R.scale.set(v,T,y),R.castShadow=!0,_.add(R),R}const r=[],o=16772555;function a(_,g,p,x,b,v){const T=Ox(x,b,v);return s.add(T),T.position.set(_,g+1.03,p),b||(T.rotation.y=Math.PI),r.push({g:T,staff:b,head:T.getObjectByName("head"),hand:T.getObjectByName("right")}),T}const c={},l={};for(const[_,g]of["bar","food","bookies","toilet"].entries()){const p=-12+8*_;_!==3&&(l[g]=[-1,1].map((x,b)=>a(p+x,g==="bar"?2.33:2.18,-8.75,(_+b)%3,!0))),c[g]=Array.from({length:12},(x,b)=>a(p+b*.72,2.025,-6.94+b*.64,4*_+b,!1,g==="toilet"?Oi[b].profile:void 0))}const u=new Map(e.map(_=>[_,mx(_,i)])),h=new Map(e.map(_=>[_,gx(_,i)])),f={};for(const[_,g]of Object.entries(l))for(const[p,x]of g.entries()){const b=new gt;s.add(b);const v={};for(const[T,y]of Object.entries(h.get(e[0]).meals))v[T]=y.clone(),v[T].scale.setScalar(.52),v[T].position.y=.106,b.add(v[T]);for(const T of["water","beer","ticket"]){const y=v[T]=new gt;b.add(y),T==="ticket"?(i(y,16773068,0,0,0,.31,.21,.02,n),i(y,12923682,0,.06,.013,.28,.035,.01,n)):(i(y,T==="water"?9293050:15306516,0,.143,0,1,1,1,new rn(.079,.064,.286,16)),i(y,o,0,.286,0,1,1,1,new rn(.08,.079,.028,16)),i(y,16768650,-.064,.14,.029,.009,.184,.01,n))}if(v.beer.userData.pint="counter",_==="bar")for(const T of[2,4]){const y=v["pint-"+T]=new gt;b.add(y),i(y,1197369,0,-.02,0,.49,.04,T===4?.415:.25,n);for(let E=0;E<T;E++){const R=v.beer.clone();R.position.set(E%2?.114:-.114,0,T===2?0:E<2?-.093:.093),y.add(R)}}f[_+p]={server:x,item:b,options:v}}function d(_,g,p,x,b,v){const T=f[_+b];if(!T)return;const{server:y,item:E,options:R}=T,M=p==null?void 0:p.activity,S=M!=null&&M.total?He.clamp(1-(M.left-v)/M.total,0,1):0,C=((p==null?void 0:p.id)==="mike"||(p==null?void 0:p.id)==="jb")&&(_==="bar"||_==="food"),O=(p==null?void 0:p.x)??(b?1:-1),F=Math.min(.15,Math.max(0,x-(T.last??x)));T.last=x;const U=($,ne)=>He.damp($,ne,7,F),B=T.reach=U(T.reach??0,He.smootherstep(S,.17,.75)),N=y.getObjectByName("head"),k=y.getObjectByName("left");y.position.x=U(y.position.x,g+O-(C?.09:.18)),y.rotation.y=U(y.rotation.y,C?-.23:p?.12:Math.sin(x)*.22),N.rotation.x=U(N.rotation.x,p?.25*(1-B):0),N.rotation.y=U(N.rotation.y,C?-.12:p?.08:Math.sin(x)*.35);const A=y.getObjectByName("right");if(A.scale.setScalar(1),k.scale.setScalar(1),A.rotation.set(U(A.rotation.x,C?-.38-.49*B:-.34-.83*B),0,0),k.rotation.y=k.rotation.z=0,k.rotation.x=U(k.rotation.x,-.22-.38*Math.sin(S*Math.PI)),y.position.z=T.z=U(T.z??-8.75,-8.75+(C?.56:.35)*B),E.visible=!!(M!=null&&M.total),!E.visible)return;const G=_==="bar"&&M.purchase==="jb-round"?p.order||"beer":_==="bookies"?"ticket":_==="food"?M.purchase||"burger":R[M.purchase]?M.purchase:"beer";for(const $ in R)R[$].visible=$===G;if(_==="bar"||_==="food"){const $=He.smootherstep(S,0,.22),ne=He.smootherstep(S,.22,C?co:.75),W=C?Vh(S):He.smootherstep(S,.75,1),oe=Math.sign(O),ve=C?oe*.41:O,Ae=C?3.43:4.19,Z=C?_==="bar"?3.34:3.24:3.4,q=He.lerp(C?3.39:3.52,Ae,$);if(E.position.set(g+He.lerp(ve,O,W),He.lerp(q,Z,W),-8.51+1.31*ne),C){const xe=$*(1-He.smootherstep(S,co,.87));y.position.z+=.19*xe;const re=y.worldToLocal(E.position.clone());for(const j of[-1,1]){const ae=j===1?A:k,ye=new D(-j*.064,-.35,.316),L=re.clone().sub(ae.position);L.x+=j*(_==="bar"?.17:.085),L.y-=.07,ae.scale.setScalar(He.lerp(1,Math.min(1.36,L.length()/ye.length()),xe)),ae.quaternion.slerp(new Lt().setFromUnitVectors(ye.normalize(),L.normalize()),xe)}}}else{const $=He.smootherstep(S,.13,.92),ne=He.smootherstep(S,.06,.38)*(1-He.smootherstep(S,.39,.8));E.position.set(He.lerp(y.position.x+.15,g+O,$),3.32+.07*ne,-8.13+.55*$)}E.scale.setScalar(.64+.36*He.smoothstep(S,0,.14))}function m(_,g,p,x=0,b=0){r.forEach(({g:v,staff:T,head:y,hand:E},R)=>{T||(v.rotation.y=Math.PI+Math.sin(R+g*2)*.1,y.rotation.y=Math.sin(g*1.1+R)*.3,y.rotation.x=.065*Math.cos(g*3+R),E.rotation.x=-.08)});for(const[v,T]of Object.entries(c)){const y={bar:-12,food:-4,bookies:4,toilet:12}[v],{serving:E,waiting:R}=(p==null?void 0:p[v])||hx(_,v),M=[...E,...R].filter(C=>C.id.startsWith("fan-"));for(const C of[0,1]){const O=E.filter(F=>+(F.x>0)===C);d(v,y,O.find(F=>F.id==="mike"||F.id==="jb")||O.find(F=>F.activity.total)||O[0],g,C,x)}const S=new Set(M.map(C=>C.id));for(const C of T)S.has(C.name)||(C.visible=!1,C.name="");for(const C of M){const O=C.slot!=null?T[C.slot]:T.find(F=>F.name===C.id)||T.find(F=>!F.name);O&&(O.name=C.id,O.visible=!0,O.position.x=y+C.x,O.position.z=-6.86+(C.dz||0),C.activity&&(O.getObjectByName("right").rotation.x=-.19-.86*He.smootherstep(1-(C.activity.left-x)/C.activity.total,.15,.9)))}}if(_)for(const[v,T]of[_.mike,_.jb].entries()){const y=T.activity,E=(T.place==="bar"||T.place==="food")&&((y==null?void 0:y.kind)==="ordering"||(y==null?void 0:y.kind)==="service");if(E){const R=y.total?He.smootherstep(1-(y.left-x)/y.total,.48,.9):0;e[v].rig.head.rotation.set(-.14+.23*R,.31-.18*R,.012*Math.sin(g*2))}if((y==null?void 0:y.kind)==="service"&&y.facility!=="toilet"){const R=1-(y.left-x)/y.total,M=He.smootherstep(R,.24,E?co:.78),S=E?He.lerp(1.18,T.place==="bar"?.97:.81,Vh(R)):1.02;if(T.place==="bar"&&y.purchase!=="water"){const C=He.smootherstep(R,.32,.68);e[v].rig.arm1.rotation.set(-S*C,0,.16),e[v].rig.fore1.rotation.set(-.23-.47*C,-.13,-.096)}e[v].rig["arm-1"].rotation.set(-S*M,0,-.16),e[v].rig["fore-1"].rotation.set(-.23-(E?.47:.6)*M,.13,.096)}u.get(e[v])(T,g,b),h.get(e[v]).eat(y,x)}}return m.detail=_=>{var x;const p=22*((x=_.view)!=null&&x.enabled?_.view.fullHeight/_.view.height:1);for(const{g:b}of r){if(!b.visible)continue;const[v,T]=b.children;v.visible=_.position.distanceToSquared(b.position)<p*p,T.visible=!v.visible}},m}const Gh={type:"change"},Qc={type:"start"},Qu={type:"end"},eo=new gr,Wh=new fi,zx=Math.cos(70*He.DEG2RAD),Tt=new D,Yt=2*Math.PI,ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sa=1e-6;class Hx extends am{constructor(e,t=null){super(e,t),this.state=ft.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:fs.ROTATE,TWO:fs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Lt,this._lastTargetPosition=new D,this._quat=new Lt().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new eh,this._sphericalDelta=new eh,this._scale=1,this._panOffset=new D,this._rotateStart=new Me,this._rotateEnd=new Me,this._rotateDelta=new Me,this._panStart=new Me,this._panEnd=new Me,this._panDelta=new Me,this._dollyStart=new Me,this._dollyEnd=new Me,this._dollyDelta=new Me,this._dollyDirection=new D,this._mouse=new Me,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gx.bind(this),this._onPointerDown=Vx.bind(this),this._onPointerUp=Wx.bind(this),this._onContextMenu=$x.bind(this),this._onMouseWheel=Yx.bind(this),this._onKeyDown=jx.bind(this),this._onTouchStart=Kx.bind(this),this._onTouchMove=Zx.bind(this),this._onMouseDown=Xx.bind(this),this._onMouseMove=qx.bind(this),this._interceptControlDown=Jx.bind(this),this._interceptControlUp=Qx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Gh),this.update(),this.state=ft.NONE}update(e=null){const t=this.object.position;Tt.copy(t).sub(this.target),Tt.applyQuaternion(this._quat),this._spherical.setFromVector3(Tt),this.autoRotate&&this.state===ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Yt:n>Math.PI&&(n-=Yt),i<-Math.PI?i+=Yt:i>Math.PI&&(i-=Yt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Tt.setFromSpherical(this._spherical),Tt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Tt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new D(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(eo.origin.copy(this.object.position),eo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(eo.direction))<zx?this.object.lookAt(this.target):(Wh.setFromNormalAndCoplanarPoint(this.object.up,this.target),eo.intersectPlane(Wh,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Sa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sa||this._lastTargetPosition.distanceToSquared(this.target)>Sa?(this.dispatchEvent(Gh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yt/60*this.autoRotateSpeed*e:Yt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tt.setFromMatrixColumn(t,0),Tt.multiplyScalar(-e),this._panOffset.add(Tt)}_panUp(e,t){this.screenSpacePanning===!0?Tt.setFromMatrixColumn(t,1):(Tt.setFromMatrixColumn(t,0),Tt.crossVectors(this.object.up,Tt)),Tt.multiplyScalar(e),this._panOffset.add(Tt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Tt.copy(i).sub(this.target);let r=Tt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Me,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Vx(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Gx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Wx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qu),this.state=ft.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Xx(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=ft.DOLLY;break;case _s.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ft.ROTATE}break;case _s.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=ft.PAN}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(Qc)}function qx(s){switch(this.state){case ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Yx(s){this.enabled===!1||this.enableZoom===!1||this.state!==ft.NONE||(s.preventDefault(),this.dispatchEvent(Qc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Qu))}function jx(s){this.enabled!==!1&&this._handleKeyDown(s)}function Kx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case fs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=ft.TOUCH_ROTATE;break;case fs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=ft.TOUCH_PAN;break;default:this.state=ft.NONE}break;case 2:switch(this.touches.TWO){case fs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=ft.TOUCH_DOLLY_PAN;break;case fs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=ft.TOUCH_DOLLY_ROTATE;break;default:this.state=ft.NONE}break;default:this.state=ft.NONE}this.state!==ft.NONE&&this.dispatchEvent(Qc)}function Zx(s){switch(this._trackPointer(s),this.state){case ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=ft.NONE}}function $x(s){this.enabled!==!1&&s.preventDefault()}function Jx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qx(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class ef extends Ps{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sv(t)}),this.register(function(t){return new rv(t)}),this.register(function(t){return new pv(t)}),this.register(function(t){return new mv(t)}),this.register(function(t){return new gv(t)}),this.register(function(t){return new av(t)}),this.register(function(t){return new cv(t)}),this.register(function(t){return new lv(t)}),this.register(function(t){return new hv(t)}),this.register(function(t){return new iv(t)}),this.register(function(t){return new uv(t)}),this.register(function(t){return new ov(t)}),this.register(function(t){return new dv(t)}),this.register(function(t){return new fv(t)}),this.register(function(t){return new tv(t)}),this.register(function(t){return new _v(t)}),this.register(function(t){return new xv(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Qs.extractUrlBase(e);o=Qs.resolveURL(l,this.path)}else o=Qs.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Nu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===tf){try{o[Ze.KHR_BINARY_GLTF]=new vv(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Lv(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Ze.KHR_MATERIALS_UNLIT:o[h]=new nv;break;case Ze.KHR_DRACO_MESH_COMPRESSION:o[h]=new yv(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:o[h]=new Mv;break;case Ze.KHR_MESH_QUANTIZATION:o[h]=new bv;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function ev(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class tv{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Le(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Xt);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new yc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Uu(u),l.distance=h;break;case"spot":l=new Gp(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Dn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class nv{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return mn}extendParams(e,t,n){const i=[];e.color=new Le(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Xt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,yt))}return Promise.all(i)}}class iv{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class sv{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(a,a)}return Promise.all(r)}}class rv{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class ov{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class av{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Xt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,yt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class cv{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class lv{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(a[0],a[1],a[2],Xt),Promise.all(r)}}class hv{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class uv{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(a[0],a[1],a[2],Xt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,yt)),Promise.all(r)}}class fv{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class dv{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class pv{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class mv{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class gv{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class _v{constructor(e){this.name=Ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}}class xv{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==un.TRIANGLES&&l.mode!==un.TRIANGLE_STRIP&&l.mode!==un.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const m of h){const _=new Xe,g=new D,p=new Lt,x=new D(1,1,1),b=new Vc(m.geometry,m.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&x.fromBufferAttribute(c.SCALE,v),b.setMatrixAt(v,_.compose(g,p,x));for(const v in c)if(v==="_COLOR_0"){const T=c[v];b.instanceColor=new fr(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);dt.prototype.copy.call(b,m),this.parser.assignFinalMaterial(b),d.push(b)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const tf="glTF",Xs=12,Xh={JSON:1313821514,BIN:5130562};class vv{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Xs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Xs,r=new DataView(e,Xs);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Xh.JSON){const l=new Uint8Array(e,Xs+o,a);this.content=n.decode(l)}else if(c===Xh.BIN){const l=Xs+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class yv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=Tc[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=Tc[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=ys[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(const m in d.attributes){const _=d.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}h(d)},a,l,Xt,f)})})}}class Mv{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class bv{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}}class nf extends xr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,m=e*l,_=m-l,g=-2*d+3*f,p=d-f,x=1-g,b=p-f+h;for(let v=0;v!==a;v++){const T=o[_+v+a],y=o[_+v+c]*u,E=o[m+v+a],R=o[m+v]*u;r[v]=x*T+b*y+g*E+p*R}return r}}const Sv=new Lt;class Ev extends nf{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Sv.fromArray(r).normalize().toArray(r),r}}const un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ys={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qh={9728:Wt,9729:jt,9984:eu,9985:to,9986:Ys,9987:Fn},Yh={33071:pi,33648:ho,10497:xi},Ea={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Tc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},hi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tv={CUBICSPLINE:void 0,LINEAR:cr,STEP:ar},Ta={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Dt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),s.DefaultMaterial}function Ii(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Dn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Av(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Rv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Cv(s){let e;const t=s.extensions&&s.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wa(t.attributes):e=s.indices+":"+wa(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+wa(s.targets[n]);return e}function wa(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function wc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Pv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Iv=new Xe;class Lv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ev,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new zp(this.options.manager):this.textureLoader=new qp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ii(r,a,i),Dn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Qs.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ea[i.type],a=ys[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new At(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Ea[i.type],l=ys[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(d&&d!==h){const p=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let b=t.cache.get(x);b||(_=new l(a,p*d,i.count*d/u),b=new vu(_,d/u),t.cache.add(x,b)),g=new ur(b,c,f%d/u,m)}else a===null?_=new l(i.count*c):_=new l(a,f,i.count*c),g=new At(_,c,m);if(i.sparse!==void 0){const p=Ea.SCALAR,x=ys[i.sparse.indices.componentType],b=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,T=new x(o[1],b,i.sparse.count*p),y=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,R=T.length;E<R;E++){const M=T[E];if(g.setX(M,y[E*c]),c>=2&&g.setY(M,y[E*c+1]),c>=3&&g.setZ(M,y[E*c+2]),c>=4&&g.setW(M,y[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=qh[f.magFilter]||jt,u.minFilter=qh[f.minFilter]||Fn,u.wrapS=Yh[f.wrapS]||xi,u.wrapT=Yh[f.wrapT]||xi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Wt&&u.minFilter!==jt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(_){const g=new wt(_);g.needsUpdate=!0,f(g)}),t.load(Qs.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Dn(h,o),h.userData.mimeType=o.mimeType||Pv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Tu,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Su,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Dt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Ze.KHR_MATERIALS_UNLIT]){const h=i[Ze.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Le(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Xt),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,yt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=fn);const u=r.alphaMode||Ta.OPAQUE;if(u===Ta.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ta.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==mn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==mn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==mn){const h=r.emissiveFactor;a.emissive=new Le().setRGB(h[0],h[1],h[2],Xt)}return r.emissiveTexture!==void 0&&o!==mn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,yt)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Dn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ii(i,h,r),h})}createUniqueName(e){const t=at.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return jh(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=Cv(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=jh(new Et,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?wv(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){const _=u[d],g=o[d];let p;const x=l[d];if(g.mode===un.TRIANGLES||g.mode===un.TRIANGLE_STRIP||g.mode===un.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ip(_,x):new Je(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===un.TRIANGLE_STRIP?p.geometry=Ah(p.geometry,cu):g.mode===un.TRIANGLE_FAN&&(p.geometry=Ah(p.geometry,_c));else if(g.mode===un.LINES)p=new Eu(_,x);else if(g.mode===un.LINE_STRIP)p=new Gc(_,x);else if(g.mode===un.LINE_LOOP)p=new lp(_,x);else if(g.mode===un.POINTS)p=new hp(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Rv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Dn(p,r),g.extensions&&Ii(i,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ii(i,h[0],r),h[0];const f=new gt;r.extensions&&Ii(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Gt(He.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Yc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Dn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const f=new Xe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Hc(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){const d=i.channels[h],m=i.samplers[d.sampler],_=d.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],m=h[2],_=h[3],g=h[4],p=[];for(let b=0,v=f.length;b<v;b++){const T=f[b],y=d[b],E=m[b],R=_[b],M=g[b];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();const S=n._createAnimationTracks(T,y,E,R,M);if(S)for(let C=0;C<S.length;C++)p.push(S[C])}const x=new _o(r,void 0,p);return Dn(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Iv)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new bu:l.length>1?u=new gt:l.length===1?u=l[0]:u=new dt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Dn(u,r),r.extensions&&Ii(n,u,r),r.matrix!==void 0){const h=new Xe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new gt;n.name&&(r.name=i.createUniqueName(n.name)),Dn(r,n),n.extensions&&Ii(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[f,d]of i.associations)(f instanceof gn||f instanceof wt)&&h.set(f,d);return u.traverse(f=>{const d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];hi[r.path]===hi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(hi[r.path]){case hi.weights:l=ws;break;case hi.rotation:l=zi;break;case hi.translation:case hi.scale:l=Hi;break;default:switch(n.itemSize){case 1:l=ws;break;case 2:case 3:default:l=Hi;break}break}const u=i.interpolation!==void 0?Tv[i.interpolation]:cr,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const m=new l(c[f]+"."+hi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=wc(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof zi?Ev:nf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Dv(s,e,t){const n=e.attributes,i=new ti;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),a.normalized){const u=wc(ys[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new D,c=new D;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const _=wc(ys[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Rn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function jh(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Tc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Qe.workingColorSpace!==Xt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Qe.workingColorSpace}" not supported.`),Dn(s,e),Dv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Av(s,e.targets,t):s})}const bo=document.createElement("canvas");bo.width=bo.height=128;const el=bo.getContext("2d"),Io=el.createRadialGradient(64,64,0,64,64,64);Io.addColorStop(0,"#fff");Io.addColorStop(.45,"#ffffff80");Io.addColorStop(1,"#ffffff00");el.fillStyle=Io;el.fillRect(0,0,128,128);const Nv=new yi(bo);function Aa(s,e,t){const n=new Je(new xn(e,t),new mn({color:2824471,map:Nv,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,s.add(n),n}const sf=new wo(new Uint8Array([58,85,175,175,240,255]),6,1,mr);sf.needsUpdate=!0;const Uv=new mn({side:Ft,color:2364714});function Fv(s,e,t,{jb:n,mikeModel:i,pint:r}){const o=new gt,a=(t?i:n).scene.clone();t&&o.scale.setScalar(.944),s.add(o),o.add(a);const c={};a.traverse(_=>{c[_.name]=_}),c["fist-1"].visible=!1;const l=r.scene.clone();c.body.add(l);const u=[];a.traverse(_=>{_.isMesh&&u.push(_)});for(const _ of u){const g=_.material;if(t&&g.name==="skin"&&_.parent.parent===c.head){const p=_.geometry.attributes.position,x=[];for(let b=0;b<p.count;b++){const v=Math.abs(p.getX(b)),T=p.getY(b),y=p.getZ(b),E=(C,O,F,U)=>Math.exp(-(((v-C)/F)**2+((T-O)/U)**2))*He.smoothstep(y,.03,.27),R=E(.284,-.113,.147,.109),M=E(.34,-.225,.092,.084),S=He.smoothstep(-T,.295,.504)*.14;x.push(1+.08*R-.19*M-S,1-.074*R-.25*M-S*.53,1-.13*R-.22*M)}_.geometry.setAttribute("color",new st(x,3))}if(e){const p=g.color.clone().offsetHSL(0,.09,0);if(_.material=new wp({color:p,gradientMap:sf}),!_.morphTargetInfluences&&!["ink","black","beard","shadow","white","iris","lip","fold","trim","lace","grey","ash"].includes(g.name)){const x=_.geometry.clone(),{position:b,normal:v}=x.attributes,T=["hair","curl","linen","olive","skin","shoe","hat","edge"].includes(g.name)?.011:.005;for(let E=0;E<b.count;E++)b.setXYZ(E,b.getX(E)+v.getX(E)*T,b.getY(E)+v.getY(E)*T,b.getZ(E)+v.getZ(E)*T);const y=new Je(x,Uv);y.userData.outline=!0,_.add(y)}}else _.material=g.clone(),_.material.roughness=["black","iris","white","shade"].includes(g.name)?.27:g.name==="leather"?.47:.74;_.material.vertexColors=!!_.geometry.attributes.color}c.head.scale.setScalar(e?1:1.19),t?c.head.scale.x*=.965:c.head.scale.multiplyScalar(.92),c.body.scale.set(e?.94:1.04,e?1.02:.95,1),Aa(o,2.25,1.66).material.opacity=.23;const h=[Aa(o,.56,1.12),Aa(o,.56,1.12)],f=Ov();o.add(f);const d=u.filter(_=>_.morphTargetInfluences),m=new om(o);return{group:o,rig:c,comic:e,feet:h,mike:t,splash:!!c.tousled,cup:l,chair:f,mouths:d,mixer:m,clips:new Map,root:t?c.Mike:c.JB}}function Ov(){const s=new gt,e=new Dt({color:1271635}),t=new Dt({color:14000213}),n=new Dt({color:1653568});function i(r,o,a,c,l,u,h){const f=new Je(new vr(l,u,h,3,.035),r);f.position.set(o,a,c),s.add(f)}i(e,0,.81,0,1.14,.14,.93);for(const r of[-1,1])i(n,.472*r,.42,.33,.068,.84,.068),i(n,.472*r,1.05,-.39,.068,2.1,.068),i(t,.472*r,2.11,-.39,.082,.082,.082);for(let r=0;r<4;r++)i(e,0,1.31+r*.212,-.416,1.04,.18,.097);return s}const dr={Idle:5,Walking:11.76,Laughing:3.6,Drinking:5.88,Cheering:3.2,Sitting:6,Talking:5,Eating:3,"Tipsy walk":6},{sin:it,cos:It,PI:tr}=Math,gs=tr*2,Kh=s=>He.smoothstep(s,0,1),St=(s,e,t,n,i)=>Kh((s-e)/(t-e))*Kh((i-s)/(i-n)),Di=D,Zh=new Di(0,-1,0);function Bv({rig:s,cup:e,mike:t},n,i,r,o=!1){const a=s["arm-1"],c=s["fore-1"],l=new Di(-.55,.58+.044*it(n*2-.6),.726+.055*It(n)),u=new Di(t?.015:.02,t?-.236:-.259,t?.504:.516);s.head.updateMatrix(),u.applyMatrix4(s.head.matrix),e.rotation.set(.023*it(2*n)*(1-i)-.26*i-.86*r,0,.031*It(n)*(1-i));const h=o?u.clone().add(new Di(0,-.13,-.03)):u.sub(new Di(0,.32,-.171).applyQuaternion(e.quaternion));e.position.copy(l).lerp(h,i),e.position.z+=.155*it(tr*i);const d=new Di(-.166,-.075,-.164).applyQuaternion(e.quaternion).add(e.position).sub(a.position),m=Math.min(1.225,d.length()),_=d.normalize(),g=new Di(-.64,-1,-.29);g.addScaledVector(_,-g.dot(_)).normalize();const p=_.clone().multiplyScalar(m/2).addScaledVector(g,Math.sqrt(.619**2-(m/2)**2));a.quaternion.setFromUnitVectors(Zh,p.normalize());const x=_.multiplyScalar(m).addScaledVector(p,-.619);c.quaternion.copy(a.quaternion).invert().multiply(new Lt().setFromUnitVectors(Zh,x.normalize()))}function rf(s,e){return s?St(e,.01,.055,.38,.46):St(e,.47,.52,.89,.98)}function kv(s,e,t){const{rig:n,mike:i,comic:r,root:o,feet:a,cup:c}=s,l=t/dr[e],u=gs*l,h=(r?1.16:1)*(i?.85:1),f=e==="Walking",d=e==="Tipsy walk",m=f||d,_=m?gs*(l*(d?5:i?13:12)+(i?.33:0)):u,g=it(_*2-.73),p=s.seated?1:e==="Sitting"?St(l,.02,.22,.78,.98):0,x=e==="Cheering"?St(l,.12,.28,.74,.94):0,b=e==="Cheering"?St(l,.01,.085,.12,.22):0,v=e==="Cheering"?St(l,.2,.285,.306,.403)*.29:0,T=e==="Laughing"?St(l,.04,.18,.77,.97):0,y=it(u*6+(i?0:1.4))*T,E=e==="Talking"?rf(i,l):0,R=(t+(i?0:2.94))%5.88,M=e==="Eating"?St(l,.08,.27,.47,.66):e==="Drinking"?St(R,.54,1.33,2.53,3.34):0,S=e==="Drinking"?St(R,1.34,1.93,2.1,2.52):0,C=e==="Talking"?St(l,.03,.13,.89,.995)*(.88-.17*E):e==="Drinking"?St(R,3.52,4.11,5.21,5.74):St(l,.09,.23,.39,.57)*.56,O=d?.142*it(u*3)+.068*it(_):0,F=(m?2.062+.038*g*h:2.106+.009*it(u*2))-.93*p-.17*b+v-.045*d,U=e==="Sitting"?.98*(1-p):0;o.position.set((m?.03*it(_+.14):.021*it(u))+O,F,U);const B=it(tr*p);n.body.rotation.set(.028+.011*it(u*2)+.23*B+.15*b-.09*T+.076*y+.065*E*it(u*3)+.078*d,(m?.096*It(_-.18)*h:0)+(i?1:-1)*(.14*C+.065*E*It(u*2)),(m?.041*it(_+.16)*h:.012*it(u))-.94*O),n.head.rotation.set((s.splash?-.174:i?-.088:-.051)+(m?.031*it(2*_-1.41):.028*it(u*2))-.213*S-.2*x-.166*T+.09*y+.08*E*it(u*4)+.09*d,(m?-.103*It(_-.26):0)+(i?.58:-.51)*C-.091*M+.133*d*it(u*2),.036*It(_+.5)+(i?.075:-.093)*C-.47*O+.08*T),i||n.panama.rotation.set(-.035+.03*it(2*_-2)+.034*y+.053*v,0,.056+.024*it(_-.82)-.42*O);for(const N of[-1,1]){const k=(_/gs+(N<0?.5:0))%1,A=k*gs,G=Math.max(0,(k-.5)*2),$=m?it(tr*G):0,ne=d?.96:i?1.18*12/(13*.944):1.18,W=m?ne*(.5-2*k+2*G*G*(3-2*G)):p?.98*p:.083*N,oe=m?.23*Math.max(0,It(A))**9-.9*Math.max(0,it(tr*G*1.4))**2-.18*Math.max(0,-It(A))**10:0,ve=.196*It(oe)+(oe>0?.15:-.42)*it(oe)+.047*$+v,Ae=F-ve,Z=Math.acos(Math.min(.999999,Math.hypot(Ae,W)/1.96)),q=-Math.atan2(W,Ae)-Z;n["thigh"+N].rotation.set(q,0,d?.078*N*$:0),n["shin"+N].rotation.x=2*Z,n["foot"+N].rotation.set(-oe-q-2*Z,N*.074,0),a[(N+1)/2].position.set(o.position.x+N*.219,.001,W+.123+U);const re=E*(N===(i?1:-1)?.5+.5*It(u*3):.33),j=x*(.972+.028*It(u*5+N));n["arm"+N].rotation.set((m?.4*h*It(A-.16)+.157:.054*it(u+N))-.93*re-.46*p-.42*T-.16*b,-.19*N*re,N*(.16+.036*It(A)+((i?N<0:N>0)?.5:.023)*d+.082*d*it(2*_+N)+2.71*j+.17*re+.12*p+.13*T)),n["fore"+N].rotation.set(-.23+(m?.17*It(A-.61)*h:0)-1.22*re-1.28*T-.67*j-.1*p,-N*.13,-N*(.096+.37*T+.1*re));for(let ae=0;ae<4;ae++)n["digit"+N+"_"+ae].rotation.z=N*(.4*j+.37*re+.2*d)}e==="Drinking"||e==="Eating"||s.carrying?Bv(s,u,M,S,e==="Eating"):(c.position.set(0,0,0),c.quaternion.identity())}function zv(s,e){const{rig:t,root:n,cup:i,feet:r,mike:o}=s,a=[n,t.body,t.head,i,...r];o||a.push(t.panama);for(const d of[-1,1]){for(const m of["arm","fore","thigh","shin","foot"])a.push(t[m+d]);for(let m=0;m<4;m++)a.push(t["digit"+d+"_"+m])}const c=dr[e],l=Math.ceil(c*36),u=[],h=a.map(()=>({p:[],q:[]}));for(let d=0;d<=l;d++){const m=d/l*c;kv(s,e,m),u.push(m),a.forEach((_,g)=>{h[g].p.push(..._.position.toArray()),h[g].q.push(..._.quaternion.toArray())})}const f=a.flatMap((d,m)=>[new Hi(d.uuid+".position",u,h[m].p),new zi(d.uuid+".quaternion",u,h[m].q)]);return new _o(e,c,f)}function Hv(s,e,t,n){const{mixer:i,mike:r,rig:o,cup:a,chair:c,feet:l,clips:u}=s,h=s.seated?"seat-"+e:s.carrying?"carry-"+e:e;h!==s.current&&(i.stopAllAction(),u.has(h)||u.set(h,zv(s,e)),i.clipAction(u.get(h)).reset().play(),s.current=h,a.visible=e==="Drinking"||!!s.carrying,o["fist-1"].visible=!a.visible,c.visible=s.seated||e==="Sitting"),i.setTime(t);for(const C of l)C.material.opacity=.37;const f=t/dr[e],d=gs*f,m=e==="Laughing"?St(f,.04,.18,.77,.97):0,_=e==="Talking"?rf(r,f):0,g=e==="Drinking"?St((t+(r?0:2.94))%5.88,.94,1.29,2.57,2.98):0,p=.5+.5*it(d*9),x={Relaxed:[1,0,0,0],Grinning:[0,0,0,0],Delighted:[0,0,0,1],Surprised:[0,1,0,0],Disappointed:[0,0,1,0],Suspicious:[.78,0,.2,0]},v={Laughing:[0,0,0,St(f,.04,.18,.77,.97)*(.63+.37*it(6*d+(r?0:1.4)))],Talking:[.25*(1-_)+_*(1-p),_*p*(.5+.5*It(d*3)),0,0],Cheering:[0,0,0,St(f,.11,.25,.78,.95)],Idle:[.19+.14*it(d),0,0,0],Drinking:[g,0,0,0],Eating:[St(f,.15,.3,.45,.56)+.25*St(f,.6,.7,.9,.98)*(1+it(f*30)),0,0,0],Sitting:[.14,0,0,0]},T=s.splash&&["Idle","Walking","Sitting"].includes(e),y=T&&o.headMesh&&!x[n]?St(f,.32,.43,.51,.67):0,E=x[n]||(T?[.52*(1-y),0,0,.18*y]:v[e])||x.Grinning;for(const C of s.mouths)E.forEach((O,F)=>C.morphTargetInfluences[F]=O);const R=n==="Suspicious"?.45:n==="Delighted"?.28:.32*m,M=n==="Surprised"?1:0,S=Math.pow(Math.max(0,It(gs*Math.round(dr[e]/2.7)*f+(r?1:2.25))),118);for(const C of[-1,1]){o["eye"+C].scale.y=(s.splash?.91:r?.84:1)*(1-R+.08*M)*(1-.98*S),o["look"+C].position.x=(s.splash?C*.015:-C*.015)-.063*o.head.rotation.y+.008*it(d*2),o["look"+C].position.y=.013*It(d*2)+.019*M;const O=(n==="Suspicious"?C*.045:0)+(C===-1?.041*y:0)+.054*M+.018*_*it(d*4+C);o["brows"+C].position.y=(s.splash?.229:r?.293:.325)+O+.014*It(d+C),o["brows"+C].rotation.z=C*(n==="Disappointed"?-.36:n==="Suspicious"?.18:-.066)}}const Vv="howzat.cast.1";function Gv(){try{return JSON.parse(localStorage.getItem(Vv)||"null")}catch{return null}}function Wv(s,e,t){const n=(s.comic?1:1.19)*(s.mike?1:.92)*e/100,i=s.rig.head;i.scale.y!==n&&(i.scale.set(n*(s.mike?.965:1),n,n),s.mixer.stopAllAction(),s.mixer.uncacheRoot(s.group),s.clips.clear(),s.current=null),s.mike&&(s.rig.sunFrames.visible=t==="sun",s.rig.clearFrames.visible=!s.rig.sunFrames.visible)}const Xv=""+new URL("terrace-CAz7GjFA.glb",import.meta.url).href,qv=[{x:-12,y:-.602,z:4.04,w:5.96,h:.755,text:"THE TWELFTH MAN",sub:"RIVERSIDE   •   REAL ALE   •   EST. 1892",kind:"title",bg:"#063632",fg:"#fff1cd"},{x:-12,y:.805,z:2.225,w:1.79,h:1.51,text:"ON TAP",sub:"Duck Ale   £6.20|Yorker   £6.20|The Googly   £6.20",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:-12,y:-.472,z:.634,w:.401,h:.293,text:"XII",sub:"",kind:"badge",bg:"#063632",fg:"#ffcf66"},{x:-4,y:-.602,z:4.04,w:5.96,h:.755,text:"BEEFY’S BURGERS",sub:"HOT OFF THE GRILL   •   SINCE 1977",kind:"title",bg:"#79201c",fg:"#fff1cd"},{x:-4,y:-.472,z:.634,w:.401,h:.293,text:"B",sub:"",kind:"badge",bg:"#79201c",fg:"#ffcf66"},{x:-4,y:.81,z:2.85,w:5.25,h:.41,text:"BURGERS    •    CHIPS    •    SAUSAGE ROLLS",sub:"",kind:"label",bg:"#79201c",fg:"#fff1cd"},{x:-5.79,y:.73,z:2,w:1.49,h:1.07,text:"THE XI",sub:"Burger   £7.50|Chips   £3.50|Roll   £5.00",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:-2.21,y:.73,z:2,w:1.49,h:1.07,text:"TEA BREAK",sub:"Extra sauce|No appeals|Mind the gulls",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:4,y:-.602,z:4.04,w:5.96,h:.755,text:"SILLY MID ODDS",sub:"THE TURF ACCOUNTANTS   •   EST. 1901",kind:"title",bg:"#132949",fg:"#fff1cd"},{x:.6200000000000001,y:-.68,z:4.04,w:.41,h:.31,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:7.38,y:-.68,z:4.04,w:.41,h:.31,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:4,y:-.472,z:.634,w:.401,h:.293,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:2.2199999999999998,y:.73,z:2.75,w:1.56,h:.49,text:"FOUR",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:2.2199999999999998,y:.73,z:2.06,w:1.55,h:.78,text:"5 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:2.2199999999999998,y:-.22,z:2.95,w:1.32,h:.19,text:"PLACE BETS",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:4,y:.73,z:2.75,w:1.56,h:.49,text:"SIX",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:4,y:.73,z:2.06,w:1.55,h:.78,text:"9 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:4,y:-.22,z:2.95,w:1.32,h:.19,text:"PAY HERE",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:5.78,y:.73,z:2.75,w:1.56,h:.49,text:"OUT",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:5.78,y:.73,z:2.06,w:1.55,h:.78,text:"3 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:5.78,y:-.22,z:2.95,w:1.32,h:.19,text:"COLLECT",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:12,y:-.602,z:4.04,w:5.96,h:.755,text:"FINE LEG TOILETS",sub:"RELIEF AT BOTH ENDS   •   EST. 1892",kind:"title",bg:"#124151",fg:"#fff1cd"},{x:8.620000000000001,y:-.68,z:4.04,w:.41,h:.31,text:"WC",sub:"",kind:"badge",bg:"#124151",fg:"#ffcf66"},{x:15.379999999999999,y:-.68,z:4.04,w:.41,h:.31,text:"WC",sub:"",kind:"badge",bg:"#124151",fg:"#ffcf66"},{x:10.61,y:-.302,z:2.695,w:1.8,h:.31,text:"GENTS",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"},{x:13.39,y:-.302,z:2.695,w:1.8,h:.31,text:"LADIES",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"},{x:12,y:-.33,z:1.87,w:.49,h:.37,text:"WC",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"}];async function Yv(s){const{scene:e}=await new ef().loadAsync(Xv);e.position.set(0,2.02,-8),e.traverse(t=>{if(!t.isMesh)return;t.geometry.computeVertexNormals(),t.castShadow=t.receiveShadow=!0;const n=t.material.color;n.r>.95&&n.g>.65&&n.b>.24&&n.b<.49&&t.material.emissive.copy(n).multiplyScalar(.45)}),qv.forEach(t=>jv(e,t)),s.add(e)}function jv(s,{x:e,y:t,z:n,w:i,h:r,text:o,sub:a,kind:c,bg:l,fg:u}){const h=document.createElement("canvas");h.width=i<1?192:i<3?512:1536,h.height=Math.round(h.width*r/i);const f=h.getContext("2d"),d=h.height*1536/h.width;f.scale(h.width/1536,h.width/1536),f.fillStyle=l,f.fillRect(0,0,1536,d),f.textAlign="center",f.textBaseline="middle";function m(p,x,b,v,T="Georgia"){f.fillStyle=v,f.font="bold "+d*b+"px "+T,f.fillText(p,768,d*x,1490)}if(c==="title"){m(o,.38,.68,u),m(a,.826,.179,"#f9c25d","system-ui"),f.fillStyle="#cf9e49";for(const p of[67,1118])f.fillRect(p,d*.815,350,2)}else c==="menu"?(m(o,.17,.16,"#ffd379"),a.split("|").forEach((p,x)=>m(p,.41+x*.19,.108,u)),f.fillStyle="#deb065",f.fillRect(280,.283*d,976,6)):m(o,.53,.72,u);const _=new yi(h);_.colorSpace=yt,_.anisotropy=8;const g=new Je(new xn(i,r),new mn({map:_}));g.position.set(e,n,-t),s.add(g)}function Kv(s,e,t){for(let a=0;a<96;a++){const c=a*Math.PI/48,l=Math.sin(c),u=Math.cos(c),h=(f,d,m,_,g,p)=>{const x=s(f,l*d,m,34+u*d,_,g,p);return x.rotation.order="YXZ",x.rotation.y=c,x};if(Math.abs(u)<.72&&(h(1201478,39.7,7.35,2.87,.24,7.45).rotation.x=.14,h(a%3===0?3376244:1201478,39.7,7.48,2.87,.1,7.45).rotation.x=.14,h(16772555,36,7.68,2.43,.56,.21),h(13801278,35.95,7.97,2.43,.12,.36),h(1201478,35.85,7.5,2.41,.11,.11),h(13801278,36.74,2.05,2.52,.1,.23),h(16772555,41.6,4.26,2.9,4.72,.23),h(2374727,41.38,5.34,2.43,1.62,.18),a%3===0)){h(16772555,36.6,4.7,.15,5.8,.15),h(1201478,36.6,6.98,.37,.41,.34),h(13801278,36.6,7.22,.57,.11,.51);for(const f of[-1,1]){const d=h(16772555,36.5,6.83,.11,1.72,.12);d.rotation.z=f*.86,d.position.x+=f*.66*u,d.position.z-=f*.66*l}}for(let f=0;f<3;f++){const d=c+f*.028,m=(u<-.78?59:50)+f*8+3*Math.sin(a*17);s([4352827,6589254,3497798][(a+f)%3],Math.sin(d)*m,3+f*1.8,34+Math.cos(d)*m,10,9+5*Math.sin(a*11+f),10,t)}}for(let a=0;a<7;a++)s(13089183,0,2.021,-3-a*.94,40,.005,.024);for(let a=-19;a<=19;a++)s(12431002,a,2.021,-6,.012,.005,6.7);for(const a of[-18,18])s(1201478,a,2.56,-7,1.75,1.05,1.57),s(13801278,a,3.07,-7,1.86,.12,1.68),s(4220983,a,3.74,-7,1.87,1.86,1.79,t),s(6326079,a,4.58,-7,1.28,1.45,1.24,t);for(let a=-16;a<=16;a+=4)s(1201478,a,6.1,-10,.09,5.5,.09),s(13801278,a,8.85,-10,.22,.22,.22,t),s(a%8?15052100:11876900,a+.61,8.37,-10,1.23,.77,.064);e("RIVERSIDE   •   MEMBERS’ END",0,7.63,-9.73,13,1.17);for(const a of[-16,16]){for(const c of[4.5,8.3,8.56,9.2])s(c===8.56?13801278:1201478,a,c,68.07,9.54,.13,1.04);for(let c=-11;c<=11;c++)s(16772555,a+c*.39,4.99,66.82,.077,1.13,.1);s(13801278,a,5.57,66.82,9.35,.1,.15);for(const c of[-4.28,4.28])s(16772555,a+c,6.76,66.96,.24,4.78,.26),s(1201478,a+c,9.01,66.96,.46,.28,.54)}for(const a of[11.54,13.91,14.28])s(13801278,0,a,69.48,4.63,.12,.52);for(const a of[-1.75,1.75])s(1201478,a,12.71,69.39,.19,2.35,.28);s(13801278,0,12.67,69.32,2.23,2.23,.19,t),s(13801278,0,16,71,.15,1.27,.15),s(13801278,0,16.66,71,.41,.41,.41,t)}function Ra(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e;let i=9301;const r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;t(n.getContext("2d"),r);const o=new yi(n);return o.wrapS=o.wrapT=xi,o.anisotropy=4,o}function Zv(s,e){s.fillStyle="#888",s.fillRect(0,0,512,512);for(let n=0;n<41e3;n++){const i=e()*512,r=e()*512,o=e()*4-2,a=2+e()*8,c=40+Math.floor(174*e());s.fillStyle="rgb("+c+","+c+","+c+")";for(const l of[i,i<3?i+512:i-512])if(!(l<-3||l>515))for(const u of r<a?[r,r+512]:[r])s.beginPath(),s.moveTo(l-1,u),s.lineTo(l+o,u-a),s.lineTo(l+1,u),s.fill(),s.fillStyle="rgba(255,255,255,.25)",s.fillRect(l,u-2,.75,2)}}function $v(s,e){s.fillStyle="#800000",s.fillRect(0,0,2048,320);for(let t=0;t<48e3;t++)s.fillStyle=e()<.5?"#ff00005c":"#00000068",s.fillRect(e()*2048,e()*320,1+e()*6,.5+e()*1.8);s.globalCompositeOperation="lighter";for(let t=0;t<2;t++){s.save(),t&&(s.translate(2048,320),s.rotate(Math.PI));for(let n=0;n<150;n++){const i=226+(e()+e()-1)*147,r=160+(e()+e()-1)*114;s.save(),s.translate(i,r),s.rotate((e()-.5)*2.4),s.fillStyle="#002500";for(let o=0;o<7;o++)s.fillRect(o*3-10,-4+e(),2,7+e()*3);s.restore()}for(let n=0;n<5500;n++){const i=215+(e()+e()-1)*161,r=160+(e()+e()-1)*141;s.fillStyle="#003000",s.fillRect(i,r,1+e()*9,1+e()*3)}for(let n=0;n<32;n++){let i=45+e()*950,r=12+e()*296;s.strokeStyle="#0000db",s.lineWidth=.6+e()*1.3,s.beginPath(),s.moveTo(i,r);for(let o=0;o<10;o++)i+=e()*8,r+=e()*14-7,s.lineTo(i,r),e()<.15&&(s.lineTo(i-3,r+8),s.moveTo(i,r));s.stroke()}s.restore()}}const Jv=`
 uniform float wear, stageTwo, storm, wet, shower, seconds, night;
 uniform vec3 sunDir;
 uniform vec2 wind;
 uniform sampler2D cloudMap;
 float band(float d,float radius,float aa){
  return 1.-smoothstep(radius-aa,radius+aa,abs(d));
 }
`,Qv=`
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
`,ey=`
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
`;function ty(s){const e={value:0},t={};function n(c,l){c.map=l?Ra(2048,320,$v):Ra(512,512,Zv),c.customProgramCacheKey=()=>l?"clay-v3":"grass-v3",c.onBeforeCompile=u=>{Object.assign(u.uniforms,t,{wear:e}),u.fragmentShader=Jv+u.fragmentShader.replace("#include <map_fragment>",`{
      ${l?ey:Qv}
      if(stageTwo>.5){
       vec2 field=${l?"vec2(-p.y,-p.x)":"p"}+vec2(0.,32.);
       vec2 uvCloud=(field+sunDir.xz*32./max(.15,sunDir.y))/148.+wind;
       float shadeMask=smoothstep(.43,.71,texture2D(cloudMap,uvCloud).r);
       diffuseColor.rgb*=1.-.27*shadeMask*(1.-storm)*(1.-night);
       vec2 poolUV=field/20.;
       float pools=smoothstep(.56,.78,texture2D(cloudMap,poolUV).r);
       float damp=wet*(.53+.47*pools);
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
      if(stageTwo>.5)roughnessFactor=mix(roughnessFactor,.39,wet);`)}}const i=[];for(let c=0;c<96;c++){const l=c*Math.PI/48;i.push(new D(32*Math.sin(l),.065,34+30*Math.cos(l)))}const r=new Ro(new Xc(i,!0),576,.072,8,!0),o=Ra(256,64,c=>{c.fillStyle="#fffbea",c.fillRect(0,0,256,64),c.fillStyle="#156453",c.fillRect(0,0,22,64),c.fillRect(29,0,6,64),c.strokeStyle="#492d1640",c.lineWidth=2;for(let l=-48;l<256;l+=8)c.beginPath(),c.moveTo(l,0),c.lineTo(l+48,64),c.stroke()});o.colorSpace=yt,o.repeat.x=96;const a=new Je(r,new Dt({color:16775130,roughness:.91,map:o}));return a.receiveShadow=!0,s.add(a),{enhance:n,weather:c=>Object.assign(t,c),setWear(c){e.value=Math.min(1,Math.sqrt(c/600))}}}function ny(s){let e=1892;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function n(r,o,a,c,l,u){const h=document.createElement("canvas");h.width=r,h.height=o;const f=h.getContext("2d");u(f);const d=f.getImageData(0,0,r,o);for(let g=0;g<d.data.length;g+=4){const p=24*(t()-.5);for(let x=0;x<3;x++)d.data[g+x]+=p}f.putImageData(d,0,0);const m=new yi(h);m.colorSpace=yt,m.anisotropy=8;const _=new Je(new xn(a,c),new Dt({map:m,roughness:.97}));_.rotation.x=-Math.PI/2,a!==c&&_.rotateOnWorldAxis(new D(0,1,0),Math.PI/2),_.position.set(0,l,32),_.receiveShadow=!0,s.add(_)}const i=new Je(new xn(420,420),new Dt({color:5539138}));i.rotation.x=-Math.PI/2,i.position.y=-.11,s.add(i),n(1536,1536,96,96,-.009,r=>{r.fillStyle="#579745",r.fillRect(0,0,1536,1536);for(let o=0;o<24;o++)r.fillStyle="#d0eb7336",r.fillRect(o*128+32,0,64,1536),r.fillStyle="#fff79813",r.fillRect(0,o*128,1536,64);for(let o=0;o<5e4;o++)r.fillStyle=o%2?"#b1cb662b":"#144e2824",r.fillRect(t()*1536,t()*1536,.7,1+t()*3);for(let o=0;o<7;o++)r.beginPath(),r.ellipse(768,800,497-o*10,465-o*10,0,0,2*Math.PI),r.lineWidth=o===0?4:10,r.strokeStyle=o===0?"#fbf3cb":"#163f2226",r.stroke();r.save(),r.translate(768,768),r.rotate(-Math.PI/2),r.translate(-768,-768),r.fillStyle="#c4ab5266",r.fillRect(566,680,404,176);for(const o of[685,799])r.fillStyle="#ffe8a634",r.fillRect(583,o,370,52);r.beginPath(),r.ellipse(768,768,383,273,0,0,2*Math.PI),r.setLineDash([4,19]),r.lineWidth=2,r.strokeStyle="#fffbe8d9",r.stroke(),r.restore()}),n(2048,320,23,3.6,.028,r=>{r.fillStyle="#ddb678",r.fillRect(0,0,2048,320);for(let o=0;o<18e3;o++)r.fillStyle=o%2?"#8c59341c":"#fff4b834",r.fillRect(t()*2048,t()*320,t()*10,t()*2);for(const o of[0,1]){r.save(),o&&(r.translate(2048,320),r.rotate(Math.PI));for(let a=0;a<1100;a++){const c=199+(t()+t()-1)*158,l=160+(t()+t()-1)*143;r.fillStyle=a%3?"#89553221":"#fff3bb1e",r.beginPath(),r.ellipse(c,l,2+t()*11,t()*4,t()-.5,0,7),r.fill()}r.fillStyle="#fffbee",r.fillRect(229,0,7,320),r.fillRect(131,43,6,234);for(const a of[43,271])r.fillRect(0,a,235,5);for(let a=0;a<13;a++){let c=t()*780,l=t()*320;r.strokeStyle="#77512c77",r.lineWidth=.9,r.beginPath(),r.moveTo(c,l);for(let u=0;u<7;u++)r.lineTo(c+=t()*9,l+=t()*15-7);r.stroke()}r.restore()}})}function iy(){const s=new gt,e=[];ny(s);for(let n=0;n<96;n++){const i=n*Math.PI/48;e.push(new sn(2.13,.1,.1).rotateY(i).translate(32*Math.sin(i),.06,34+30*Math.cos(i)))}const t=new Je(Vt(e),new Dt({color:16773068,roughness:.78}));return t.receiveShadow=t.castShadow=!0,s.add(t),s}function sy(s){const e=new gt;s.add(e);let t;const n=ty(e),i=new Je(new xn(420,420),new Dt({color:5539138}));i.rotation.x=-Math.PI/2,i.position.y=-.11,e.add(i);for(const[r,o,a,c]of[[96,96,-.009,!1],[23,3.6,.028,!0]]){const l=new Dt({roughness:.97});n.enhance(l,c);const u=new Je(new xn(r,o),l);u.rotation.x=-Math.PI/2,c&&u.rotateOnWorldAxis(new D(0,1,0),Math.PI/2),u.position.set(0,a,32),u.receiveShadow=!0,e.add(u)}return{...n,select(r){!r&&!t&&(t=iy(),s.add(t)),t&&(t.visible=!r),e.visible=r}}}function ry(s,e,t,n,i,r){for(const y of[-4.56,4.56]){for(let E=0;E<15;E++)e(E%3===0?15191703:13483173,y,.065+E*.134,3.31-E*.414,1.15,.137,.415);for(let E=0;E<6;E++)e(2111819,y+.54,.48+E*.399,3.32-1.24*E,.048,.89,.048);e(1461312,y+.54,1.884,.22,.068,.067,6.55).rotation.x=.312}for(const y of[-1,1]){const E=y*16;e(16773068,E,5,71,9,8,5),e(11553335,E,9.5,71,10,.57,6);for(let R=-2;R<=2;R++)e(2111819,E+R*1.57,6.8,68.44,1.27,2.69,.11),e(16773068,E+R*1.57,6.8,68.35,.073,2.69,.1),e(16773068,E+R*1.57,7,68.34,1.28,.073,.13)}e(16773068,0,5,71,23,9,6),e(11553335,0,9.9,71,24,.77,7),e(1461312,0,10.9,71,6,1.33,5),e(16773068,0,12.65,71,4,2.54,3),e(11553335,0,14.1,71,4.62,.43,3.61);for(let y=-11;y<=11;y+=2)e(1461312,y,6.43,67.82,1.61,4.8,.23),e(16773068,y-.83,6.4,67.41,.22,5.4,.34);e(16773068,0,4.2,67,23.5,.35,2.47),e(1461312,0,5.12,66.05,23.5,.08,.11);for(let y=-30;y<=30;y++)e(16773068,y*.38,4.69,66.05,.11,.85,.11);for(let y=-10;y<=10;y++){const E=y*1.9;e(y%2?9518893:10570550,E,2.03,67.79,1.9,4.03,.4),e(1461312,E,2.32,67.53,1.28,2.87,.12),e(16773068,E,3.77,67.41,1.54,.13,.24),e(16773068,E,2.32,67.43,.084,2.87,.09),e(16773068,E,2.91,67.43,1.3,.08,.09),e(16773068,E+.91,2.26,67.49,.17,3.64,.24)}for(const y of[-1,1]){for(let E=0;E<5;E++)e(E%2?11553335:9778979,y*16,9.93+E*.29,71,9.7-E*1.39,.32,5.6-E*.88);for(let E=0;E<3;E++)e(16773068,y*(6.95+E*1.93),6.63,67.59,.074,4.12,.13);e(1461312,y*15.95,4.24,67.6,9.25,.26,1.92)}for(let y=0;y<5;y++)e(11553335,0,14.4+y*.27,71,4.6-y*.8,.31,3.65-y*.61);e(2111819,0,12.67,69.39,2.34,2.34,.24,r),e(16773068,0,12.67,69.25,2.06,2.06,.16,r);for(let y=0;y<12;y++){const E=y*Math.PI/6;e(2111819,.86*Math.sin(E),12.67+.86*Math.cos(E),69.14,.071,.164,.054).rotation.z=-E}const u=n(s,0,12.67,69.075),h=n(s,0,12.67,69.006);i(u,2111819,0,.27,0,.134,.64,.045),i(h,2111819,0,.38,0,.085,.88,.046),i(h,11553335,0,0,-.04,.2,.2,.085,r);function f(y){const E=660+y;u.rotation.z=E*Math.PI/360,h.rotation.z=E*Math.PI/30}f(-2);const d=t("RIVERSIDE   •   1892",0,9.35,67.36,15,1.14);d.rotation.y=Math.PI;for(const[y,E]of["SILLY MID ODDS","MIND THE GULLS","BEEFY’S","THE TWELFTH MAN","HOWZAT!","FINE LEG"].entries()){const R=(y-2.5)*.32,M=t(E,36.4*Math.sin(R),1.15,34+36.4*Math.cos(R),10.8,1.56,["#983933","#204b66","#166057"][y%3]);M.rotation.y=R+Math.PI}const m=document.createElement("canvas");m.width=1024,m.height=384;const _=new yi(m);_.colorSpace=yt,_.anisotropy=4;const g=new Je(new xn(11,4.125),new mn({map:_}));g.position.set(0,6.69,66.66),g.rotation.y=Math.PI,s.add(g);const p=m.getContext("2d");let x="";function b(y,E=""){const R=y?y.team.toUpperCase()+"   "+y.runs+" – "+y.wickets:"HOWZAT!",M=y?"OVERS  "+Math.floor(y.balls/6)+"."+y.balls%6+"     "+(y.target?"TARGET  "+y.target:"FIRST INNINGS"):"JB & MIKE AT THE CRICKET";x!==R+M+E&&(x=R+M+E,p.fillStyle="#0e312a",p.fillRect(0,0,1024,384),p.strokeStyle="#f3c764",p.lineWidth=7,p.strokeRect(10,10,1004,364),p.textAlign="center",p.fillStyle="#fffbdd",p.font="bold 105px Georgia",p.fillText(R,512,E?139:181,953),p.fillStyle="#ffd072",p.font="bold 54px monospace",p.fillText(M,512,E?230:300,931),E&&(p.fillStyle="#a9f6da",p.fillText(E.toUpperCase(),512,323,930)),_.needsUpdate=!0)}b();const v=[];for(let y=0;y<7;y++){const E=n(s,y*23-66,14+y%3*3,85);for(let R=-2;R<=2;R++)i(E,16777215,R*3.43,1.3*Math.cos(R),0,8,5.5-Math.abs(R),5,r);v.push(E)}const T=i(s,11553335,1.44,16.83,71,2.94,1.43,.055);return e(2111819,0,16.34,71,.092,2.8,.092),{score:b,clock:f,animate(y){v.forEach((E,R)=>E.position.x=(R*23+y*.37)%161-80),T.rotation.x=.15*Math.sin(y*3)}}}function Ey(s){return s.find(e=>e.role==="batter")??s[0]}function Ty(s,e,t){const n=s.innings[e],i=n.xi,r=s.innings[1-e].xi,o=r.find(c=>c.role==="keeper")??r[0],a=r.find(c=>c!==o&&c.name===((t==null?void 0:t.bowler)??n.currentBowler))??r.find(c=>c!==o);return{striker:i.find(c=>c.name===(t==null?void 0:t.batter))??i[n.striker],partner:i.find(c=>c.name===(t==null?void 0:t.partner))??i[n.nonStriker],bowler:a,keeper:o,fielders:r.filter(c=>c!==a&&c!==o)}}const oy={England:"#304f88",Australia:"#356346",India:"#35458e","New Zealand":"#333842",Pakistan:"#35764e","South Africa":"#527b36","Sri Lanka":"#335fc3","West Indies":"#843752",Bangladesh:"#20835d",Afghanistan:"#2d71a9",Ireland:"#4d8251",Zimbabwe:"#b84241"},$h=["#eab28d","#cd946c","#b47c55","#956044","#754735","#59382d"];function ay(s){let e=2166136261;for(const t of s.name)e=Math.imul(e^t.charCodeAt(0),16777619);return{cap:oy[s.nation],skin:$h[(e>>>0)%$h.length]}}const Nn=16775139,Ln=1583937,Ca=16102979,cy=new D(0,1,0),Ac=new Bn(.5,16,10),mi=new sn,us=new Dt({vertexColors:!0,roughness:.76}),ui=(...s)=>new D(...s);function Qt(s,e,t=us){const n=[];function i(o,a,c,l,u,h,f,d=Ac,m=0){const _=d.clone().scale(u,h,f).rotateZ(m).translate(a,c,l);_.deleteAttribute("uv");const g=new Float32Array(3*_.attributes.position.count),p=new Le(o);for(let x=0;x<g.length;x+=3)p.toArray(g,x);_.setAttribute("color",new At(g,3)),n.push(_)}e(i);const r=new Je(Vt(n),t);return r.castShadow=r.receiveShadow=!0,s.add(r),r}function qs(s,e,t){s.position.lerpVectors(e,t,.5),s.scale.y=e.distanceTo(t)+.085,s.quaternion.setFromUnitVectors(cy,ui().subVectors(t,e).normalize())}function ly(s){return Qt(s,t=>{t(2252887,0,.016,0,.061,.481,.061,new rn(.5,.5,1,12));for(let n=0;n<9;n++)t(Nn,0,.141+n*.012,0,.064,.005,.064,new rn(.5,.5,1,12));t(16241814,0,-.545,0,.194,.699,.091,mi),t(16769704,0,-.192,0,.194,.128,.092),t(14194254,0,-.528,-.047,.077,.68,.076);for(const n of[-1,1])t(12139823,0,-.341,n*.047,.158,.214,.005,mi),t(Nn,0,-.357,n*.051,.162,.036,.005,mi,.36);t(1657929,0,-.896,0,.196,.025,.093,mi)})}const Pa=[18,5,22,12,2,15,8,0,6,16,11,21,19,9];function hy(s,e,t,n){const i=e<2,r=e===3,o=e===4,a=new gt;s.add(a),a.position.set(t,0,n);const c=a.position.clone(),l=new gt;a.add(l);const u=us.clone(),h=us.clone(),f=o?"umpire":i?"helmet":"cap";let d="",m=Pa[e],_,g;function p(R){const M=l.children[0];M&&(l.remove(M),M.geometry.dispose());const S=Fx(m,_,g,R);S.castShadow=S.receiveShadow=!0,S.scale.setScalar(.897),l.add(S)}function x(R){const M=R?R.nation+"-"+R.name:"preview";if(M===d)return;d=M;const S=R?ay(R):{cap:o?Nn:i?2573694:2318405,skin:[14259302,9852725,15051377,9983800,13142361][e%5]};if(R){let C=0;for(const O of R.name)C=31*C+O.charCodeAt(0)>>>0;m=Pa[C%Pa.length]}_=new Le(S.skin),g=new Le(S.cap),h.color.copy(_),u.color.copy(g),p(f)}x();const b=new gt;a.add(b),Qt(b,R=>{const M=[[.186,-.06],[.228,.028],[.214,.21],[.272,.451],[.254,.512],[.107,.59]];R(16777215,0,0,0,1,1,.765,new As(M.map(S=>new Me(...S)),24))},u),Qt(b,R=>{R(Ln,0,.006,0,.466,.077,.368),R(Ca,0,.005,.184,.085,.052,.012,mi);for(const M of[-1,1])R(o?Ln:Nn,M*.077,.52,.142,.092,.165,.057,Ac,-M*.62),R(o?Ln:Ca,M*.214,.504,0,.143,.058,.28,Ac,-M*.31);for(let M=0;M<3;M++)R(o?Ln:Nn,0,.451-M*.042,.214-M*.009,.02,.02,.018);R(o?Ln:Ca,-.128,.39,.17,.077,.091,.032),R(Nn,-.128,.402,.19,.044,.015,.007,mi)}),Qt(b,R=>R(16777215,0,.595,0,.191,.208,.184),h);const v=i?ly(a):null,T=[-1,1].map(R=>{const M=Qt(a,A=>A(16777215,0,0,0,.187,1,.19),u),S=Qt(a,A=>A(16777215,0,0,0,.135,1,.139),h),C=Qt(a,A=>{const G=r?.211:.146;if(A(16777215,0,0,0,G,.161,.144),A(16777215,-.056*R,.026,.049,.061,.104,.071),i||r){for(let $=-1.5;$<=1.5;$++)A(Nn,$*G*.22,.003,.048,.049,.148,.067);A(Ln,0,.057,0,G*1.07,.049,.149)}},i||r?us:h),O=o&&R===1?Qt(a,A=>A(16777215,0,.097,0,.053,.173,.055),h):null,F=i?Qt(a,A=>A(16777215,0,0,0,.142,.168,.14),h):null;F&&(F.visible=!1);const U=Qt(a,A=>A(o?Ln:16777215,0,0,0,.216,1,.238),o?us:u),B=Qt(a,A=>A(o?Ln:16777215,0,0,0,.19,1,.207),o?us:u),N=i||r?Qt(a,A=>{A(Nn,0,0,.091,.231,1,.136);for(let G=-2;G<=2;G++)A(15196108,G*.04,0,.15,.032,.86,.031);A(Nn,0,.319,.114,.237,.302,.119),A(Ln,0,.312,.176,.082,.061,.016,mi)}):null,k=Qt(a,A=>{A(Nn,0,.105,.04,.213,.188,.39),A(Ln,0,.046,.05,.214,.063,.389);for(let G=0;G<3;G++)A(12174030,0,.185-G*.008,.06+.029*G,.091,.012,.02,mi)});return{s:R,upper:M,lower:S,glove:C,finger:O,bare:F,leg:U,shin:B,pad:N,shoe:k}});function y({height:R=.924,lean:M=0,turn:S=0,nod:C=0,stride:O=0,spread:F=.148,grip:U,reach:B,step:N=0,point:k=!1}={}){b.position.y=R,b.rotation.x=M,l.position.set(0,R+.828*Math.cos(M),.828*Math.sin(M)),l.rotation.set(C,S,0),v&&U&&(v.position.copy(U.p),v.rotation.set(U.x,0,U.z,"ZXY"));for(const{s:A,leg:G,shin:$,shoe:ne,pad:W,upper:oe,lower:ve,glove:Ae,finger:Z,bare:q}of T){const xe=ui(.112*A,R,0),re=ui(A*F,.122+Math.max(0,A*N)*.26,A*O),j=ui().lerpVectors(xe,re,.49);j.z+=Math.sqrt(Math.max(.002,.409**2-xe.distanceToSquared(re)*.25)),j.x+=A*(.925-R)*.38,qs(G,xe,j),qs($,j,re),ne.position.set(re.x,re.y-.122,re.z),ne.rotation.y=A*.15,W&&(qs(W,re,j),W.visible=!!U||r);const ae=ui(.253*A,R+.48*Math.cos(M),.48*Math.sin(M)),ye=U?ui(0,A*.086,0).applyQuaternion(v.quaternion).add(v.position):B?B(A):ui(.293*A,R-.094,.177),L=ui().lerpVectors(ae,ye,.49),Ue=Math.sqrt(Math.max(0,.338**2-.25*ye.distanceToSquared(ae)));L.x+=A*Ue*.56,L.z-=Ue*.54,L.y-=Ue*.54,qs(oe,ae,L),qs(ve,L,ye),Ae.position.copy(ye),q&&q.position.copy(ye),Z&&(Z.visible=ye.y>1.92&&k,Z.position.copy(ye)),U?Ae.quaternion.copy(v.quaternion):Ae.rotation.set(0,0,0)}}y();function E(R){v&&(v.visible=!R,p(R?"cap":f));for(const{bare:M,glove:S}of T)M&&(M.visible=R,S.visible=!R);y()}return{g:a,home:c,stance:y,dress:x,ceremony:E}}const uy=[[9.37,32.22],[-9,33.48],[-17,32.54],[11.68,32],[-11.5,33.5],[13,24],[-5,22],[5,15],[1,47],[-17,39],[20,45],[-21,16],[21,28],[8,54]],et=(...s)=>new D(...s),Ht=(s,e,t)=>Math.min(1,Math.max(0,(s-e)/(t-e))),ct=(s,e,t)=>He.smoothstep(s,e,t),lo=(s,e,t)=>Math.exp(-(((s-e)/t)**2)),nr=(s,e)=>({stride:.312*Math.sin(s)*e,step:Math.cos(s)*e,height:.919-.035*e*Math.abs(Math.cos(s)),lean:.14*e,reach:t=>et(.308*t,1.01+.086*t*Math.cos(s)*e,.123-.42*t*Math.sin(s)*e)});function fy(s,e,t,n,i){i&&(s=3.4+(s-3.4)*3.54/2.72);const{g:r,home:o,stance:a}=e,c=n?et(15,0,20):et(3,0,18),l=ct(s,3.48,5.13),u=et(i?10:11.68,0,32),h=Math.atan2(u.x-c.x,u.z-c.z),f=lo(s,5.13,.225),d=ct(s,5.13,5.68),m=ct(s,5.68,5.95),_=et(.191,.206,.577).lerp(et(.32,1.91,-.219),d).lerp(et(.255,1.62,.545),m),g=et(.191,.206,.577).applyAxisAngle(et(0,1,0),h).add(c),p=et(.255,1.62,.545).applyAxisAngle(et(0,1,0),h).add(c);r.position.lerp(c,l),r.rotation.y=Math.atan2(8.8-o.x,32-o.z)*(1-l)+h*l;const x=nr(s*13,Math.sin(l*Math.PI)),b=ct(s,4.76,5.13)*(1-ct(s,5.95,6.54));if(a({...x,height:x.height-.365*f,lean:.12+.685*f,nod:.32*f,reach:v=>x.reach(v).lerp(v===1?_:et(-.3,1.14,.401),b)}),s<5.13){const v=Ht(s,3.4,5.13);t.position.set(8.8,.5,32).lerp(g,v),t.position.y+=2.3*v*(1-v)}else if(s<5.95)t.position.copy(_).applyQuaternion(r.quaternion).add(r.position);else{const v=Ht(s,5.95,6.94);if(t.position.copy(p).lerp(i?et(10,.78,32):et(11.68-.492*Math.sin(h),1.12,32-.492*Math.cos(h)),v),t.position.y+=3*v*(1-v),i&&s>6.94){const T=Ht(s,6.94,7.92);t.position.add(et(.65*T,-.63*T+.19*Math.sin(T*Math.PI),.66*T))}}return h-Math.PI}function dy(s,e,t){const{g:n,home:i,stance:r}=e,o=i.x>9?1:-1,a=et(i.x+o*2.05,0,i.z+1.4),c=Math.atan2(o,.5),l=ct(s,4.21,5.08),u=ct(s,5.57,6.82),h=l*(1-u),f=ct(s,3.46,4.62),d=1.1*ct(s,4.62,5.47),m=(x,b,v)=>{n.rotation.set(x,c,0,"YXZ"),n.position.copy(i).lerp(a,f),n.position.x+=Math.sin(c)*b,n.position.z+=Math.cos(c)*b,n.position.y=v},_=.14*h+.3*Math.sin(Math.PI*l);m(1.37*h,d,_);const g=nr(s*14,Math.sin(Math.PI*f)),p=et(0,2.016,.176);if(r({...g,lean:.08*(1-h),nod:-.55*h,reach:x=>g.reach(x).lerp(p.clone().add(et(.081*x,0,0)),ct(s,4.15,4.98))}),s>=5.08)t.position.copy(p).applyQuaternion(n.quaternion).add(n.position);else{const x=1.1*ct(5.08,4.62,5.47),b=p.applyEuler(new An(1.37,c,0,"YXZ")).add(a);b.add(et(Math.sin(c)*x,.14,Math.cos(c)*x));const v=Ht(s,3.4,5.08);t.position.set(8.8,.5,32).lerp(b,v),t.position.y+=5.4*v*(1-v)}}function py(s,e,t,n,i){const r=et(-2+31*Math.sin(n),t?1.85:.156,32+i*33*Math.cos(n)),o=t?e:1.32*e-.32*e*e;if(s.position.set(8.8,.5,32).lerp(r,o),t)s.position.y+=28*e*(1-e);else{const a=e*3.6,c=a%1;s.position.y=.156+.344*Math.max(0,1-a)+2.7*c*(1-c)*Math.pow(.35,Math.floor(a))}}function my(s,e,t){const n=uy.map(([_,g],p)=>hy(s,p,_,g)),[,,i,r,o]=n,a=e(s,11736356,0,0,0,.156,.156,.156,t),c=e(a,16772307,0,0,0,1,1,1,new _r(.5,.023,6,24));c.rotation.y=1.2;const l=[-1,1].map(_=>e(s,16036943,10,.865,32+_*.072,.048,.042,.165)),u=_=>{const g=ct(_,1.12,2.81)*2*Math.PI;return et(.28,1.43-.67*Math.cos(g),-.67*Math.sin(g))},h=u(2),f=et(-10.25+h.z,h.y,32.54-h.x);let d;function m(_,g,p){if(p&&d!==p){d=p;const L=p.lineup;[L.striker,L.partner,L.bowler,L.keeper,null,...L.fielders].forEach((Ue,Se)=>{Ue&&n[Se].dress(Ue)})}const x=(p==null?void 0:p.dismissal)==="caught",b=(p==null?void 0:p.dismissal)==="run out",v=g==="wicket",T=v&&!x&&!b,y=T||g==="dot",E=g==="six",R=(p==null?void 0:p.cue)??(v?3.5:5.93),M=v?ct(_,R,R+.46):0,S=g==="dot"?-.383:0,C=g==="run"?(p==null?void 0:p.runs)||1:0,O=p!=null&&p.defender?p.defender===5:(p==null?void 0:p.shot)==="cut",F=(C||b||x)&&_>=3.4?O?5:7:-1;let U=0;const B=Ht(_,3.68,6.82)*C,N=b?.35*ct(_,3.62,4.88)-.32*ct(_,5,6.85):1-Math.abs(1-B%2),k=b?_>3.62:!!C&&B>0,A=b?Math.sin(Math.PI*Ht(_,3.62,6.8)):k?Math.min(1,Math.abs(Math.sin(Math.PI*B))*4):0;for(const{g:L,home:Ue}of n)L.position.copy(Ue),L.rotation.set(0,Math.PI,0);const G=Ht(_,0,2),$=Ht(_,2,3.3);i.g.position.x=-17+6.75*G+2.1*$*(2-$),i.g.rotation.y=Math.PI/2;const ne=nr(_*13.2,g==="waiting"?0:1-ct(_,2.1,3.24)),W=ct(_,1.02,1.39)*(1-ct(_,2.53,3.13)),oe=u(_),ve=ne.reach(1).lerp(oe,W);if(i.stance({...ne,lean:.11+.24*lo(_,2.33,.28),turn:-.07,reach:L=>L===1?ve:ne.reach(L).lerp(et(-.29,1.03+.92*lo(_,1.48,.25),.26),W)}),M&&(i.g.rotation.y+=.63*M,i.stance({nod:-.22*M,reach:L=>et(.35*L,.92+1.1*M,.12)})),_<=2)a.position.copy(ve).applyQuaternion(i.g.quaternion).add(i.g.position);else if(_<3.4){const L=Ht(_,2,3.4);a.position.set(He.lerp(f.x,8.8,L),L<.75?f.y-(f.y-.113)*(L/.75)**2:.113+1.55*(L-.75),He.lerp(f.z,32+S,L))}else{const L=Ht(_,3.4,6);if(y){const Ue=Ht(_,3.4,v?3.5:3.65);if(a.position.set(8.8+(v?1.2:2.36)*Ue,.5+.18*Ue,32+S),v){const Se=Ht(_,3.5,4.48);a.position.add(et(-.79*Se,-.565*Se+.36*Math.abs(Math.sin(Se*6.28))*(1-Se),.71*Se))}}else F>=0?x?dy(_,n[F],a):U=fy(_,n[F],a,O,b):py(a,L,E,(p==null?void 0:p.angle)??0,(p==null?void 0:p.hand)??-1)}a.visible=g!=="waiting"&&!(g==="dot"&&_>3.65)&&!(E&&_>6),a.rotation.x=_*18,l.forEach((L,Ue)=>{const Se=T||b?Ht(_,R,R+.73):0;L.position.set(10+(1+Ue*.35)*Se,.865+4.8*Se*(1-Se)-.806*Se,32+(Ue?1:-1)*(.072+Se*.64)),L.rotation.set(3*Math.PI*Se,Math.PI*Se,0)});const Ae=lo(_,3.01,.27),Z=ct(_,3.36,E?3.86:3.74)*(1-ct(_,4.06,5.31)),q=ct(_,3.34,3.46),xe=ct(_,3.53,3.91)*(C||b?1:0);for(let L=0;L<2;L++){const{g:Ue,home:Se,stance:Ie}=n[L];let Ee=b?ct(_,4.8,5.16):0;for(let he=1;he<C;he++)Ee+=ct(B,he-.085,he+.085);const tt=(L?1:-1)*Math.PI/2+Ee*Math.PI;Ue.position.x=He.lerp(Se.x,-Se.x,N),Ue.position.z=Se.z-(L?0:.99)*Math.min(1,N*4),Ue.rotation.y=k?tt:L?Math.PI/2:-Math.PI/2;const K=nr(b?_*14:B*31.42,A),H={p:et(.293,1.045,.24),x:.47,z:.095};L||(H.p.set(-.203-.049*Z,1.014+.111*Ae+(y?.012:.36)*Z,.432+.027*Ae+.099*Z),H.x=-.206+1.21*Ae-(y?.26:E?2.25:1.66)*Z,H.z=y?-.15*q:-.05-.25*Z,y&&(H.p.x+=.42*q),((p==null?void 0:p.stroke)==="cut"||(p==null?void 0:p.stroke)==="pull")&&(H.z+=1.15*Z,H.p.x+=.48*Z,H.x+=.51*Z),(p==null?void 0:p.stroke)==="sweep"&&(H.p.y-=.31*Z,H.z-=.95*Z),b&&(H.x-=.6*ct(_,5.85,6.4)),H.p.lerp(et(.293,1.045,.24),xe),H.x=He.lerp(H.x,.47,xe),H.z*=1-xe),Ie({...K,grip:H,lean:L?K.lean:.17+.091*Ae-.1*Z,turn:L?-.2:-.19+(.11-.55*q)*(1-xe),nod:v?.37*M:E?-.5*Z:.104,spread:L?.144:.197})}const re=1-ct(_,3.67,4.41),j=M;r.g.position.z+=S*ct(_,2.72,3.57);const ae=C?ct(_,5.09,6.27):0;r.g.rotation.y=He.lerp(-Math.PI/2,U,ae),r.stance({height:.913-.263*re,lean:.51*re,spread:.234,nod:.139*re,reach:L=>et(L*(.28-.186*re+.159*j),.97-.29*re+1.04*j,.193+.328*re).lerp(et(L*.091,1.12,.492),ae)}),o.g.rotation.y=Math.PI/2;const ye=ct(_,R,R+.38);o.stance({point:v,turn:-.19,reach:L=>{const Ue=et(.31*L,.903,.176);return(E||v&&L===1)&&Ue.lerp(et(.312*L,2.053,.114),ye),g==="four"&&L===1&&Ue.lerp(et(.258+.518*Math.sin((_-4)*5),1.397,.39),ye),Ue}});for(let L=5;L<n.length;L++){if(L===F)continue;const{g:Ue,stance:Se,home:Ie}=n[L],tt=!!C||b||x||g==="four"?Math.sin(Math.PI*Ht(_,3.5,6.95))*(C?.28:1):0,K=a.position.x-Ie.x,H=a.position.z-Ie.z,he=Math.max(1,Math.hypot(K,H)),Pe=Math.min(he*.87,3.25)*tt;Ue.position.x+=K/he*Pe,Ue.position.z+=H/he*Pe,Ue.rotation.y=Math.atan2(K,H);const I=nr(_*12+L,tt);if(j&&(I.reach=w=>et(w*.411,1+j*(L%2||w===1?.98:0),.154)),v){const w=Math.sin(Math.PI*Ht(_,R+L%3*.07,R+.67));Ue.position.y=.28*w,Ue.rotation.y+=.44*j*Math.sin(L+_*5)}Se({...I,nod:E?-.52*Z:0,lean:.16-.15*j})}}return{players:n,red:a,update:m}}function gy(s,e){const t=(U=s,B=0,N=0,k=0)=>{const A=new gt;return U.add(A),A.position.set(B,N,k),A},n=t(),i=new Map,r=new Bn(.5,12,8),o=new sn;function a(U,B,N,k,A,G,$,ne,W=o){i.has(B)||i.set(B,new Dt({color:B,roughness:.78}));const oe=new Je(W,i.get(B));return oe.position.set(N,k,A),oe.scale.set(G,$,ne),oe.castShadow=oe.receiveShadow=!0,U.add(oe),oe}const c=(...U)=>a(n,...U),l=1068100,u=16170838,h=16773068,f=2508371,d=11033398;function m(U,B,N,k,A,G,$="#104c44"){const ne=document.createElement("canvas");ne.width=1024,ne.height=Math.round(1024*G/A);const W=ne.getContext("2d");W.fillStyle=$,W.fillRect(0,0,ne.width,ne.height),W.strokeStyle="#ecba62",W.lineWidth=5,W.strokeRect(9,9,1006,ne.height-18),W.fillStyle="#fff4d5",W.font="900 "+ne.height*.64+"px Georgia",W.textAlign="center",W.textBaseline="middle",W.fillText(U,512,ne.height*.54,956);const oe=new yi(ne);oe.colorSpace=yt,oe.anisotropy=4;const ve=new Je(new xn(A,G),new mn({map:oe}));return ve.position.set(B,N,k),s.add(ve),ve}const _=[],g=[];let p=0;const x={rain:!1,result:null},b={id:0,kind:"waiting"},v=new D,T=sy(s);for(const U of[-10,10]){for(const B of[-.13,0,.13])c(d,B,.44,32-U,.045,.82,.045);U<0&&c(u,0,.86,32-U,.38,.04,.055)}for(let U=0;U<96;U++){const B=U*Math.PI/48,N=Math.sin(B),k=Math.cos(B);if(!(k<-.88)){c(U%2?l:f,N*37,1,34+37*k,2.5,2,.4).rotation.y=B;for(let A=0;A<3;A++)c(A%2?4746616:6720659,N*(38+A),2+A*.65,34+(38+A)*k,2.8,.68,1.2).rotation.y=B;for(let A=0;A<3;A++)for(let G=-1;G<=1;G++){const $=B+G*.021,ne=38+A,W=2.72+A*.65;k>.89&&A>0||_.push([Math.sin($)*ne,W-.36,34+Math.cos($)*ne,$+Math.PI])}if(U%8===0){c(f,N*41,7,34+k*41,.19,13,.19),c(f,N*41,13,34+k*41,5,2,.5).rotation.y=B;for(let A=-3;A<=3;A++)for(let G=0;G<2;G++)c(h,N*40.68+k*A*.66,12.6+G*.8,34+k*40.68-N*A*.66,.52,.52,.34,r)}c(d,N*44,3,34+44*k,.7,7,.7),c([4552008,7050053,3762247][U%3],N*44,7,34+44*k,6,5+3*Math.sin(U*76)**2,6,r)}}c(11969677,0,1.02,-6,40,2,6.8);for(let U=0;U<5;U++){const B=1.6-U*.4,N=-2+U*1.24;c(13878958,0,B-.26,N,39,.52,1.25);for(let k=-16;k<=16;k++){if(Math.abs(k)==4||U===4&&k===0)continue;const A=(U===4&&Math.abs(k)===1?k*.5:k)*1.14;c(l,A,B+.45,N,.94,.14,.75);for(let G=0;G<3;G++)c(G===2?3310451:2450775,A,B+.65+G*.18,N-.35,.97,.16,.1);for(const G of[-1,1])c(f,A+.37*G,B+.235,N,.07,.47,.11);(k*17+U*7)%5===0||U===4&&Math.abs(k)<=1||_.push([A,B+.53,N,0])}}Kv(c,m,r);const y=i.get(h).clone();y.emissive.set(16772551);for(const U of n.children)U.position.y>=12.6&&U.geometry===r&&U.material===i.get(h)&&(U.material=y);const E=ry(s,c,m,t,a,r),R=new Map,M=new Set;n.updateMatrixWorld();for(const U of n.children){const B=U.geometry.clone().applyMatrix4(U.matrixWorld),{x:N,y:k,z:A}=U.position,$=N>23&&(k>4.5||Math.hypot(N,A-34)>42)?"east":A<5?"stand":A<52?"pitch":"far",ne=$+U.material.uuid;R.has(ne)||R.set(ne,{mat:U.material,region:$,geos:[]}),R.get(ne).geos.push(B)}n.clear();for(const{mat:U,geos:B,region:N}of R.values()){const k=new Je(Vt(B),U);k.castShadow=N!=="far",k.receiveShadow=N!=="far",n.add(k),N==="east"&&M.add(k)}const S=Bx(s,_,e),C=t(s,-32,0,32);C.rotation.y=Math.PI/2;const O=my(C,a,r);function F(U,B="six",N=U,k,A=!1,G=null){const $=U%8;p=["four","six","wicket"].includes(B)?Math.max(0,Math.min(1,($-((k==null?void 0:k.cue)??3.7))*4,(7.24-$)*2)):0,E.animate(N),g.forEach(W=>W(N)),O.update($,B,k),x.rain=A,x.u=$,x.visible=O.red.visible,v.copy(O.red.position).applyQuaternion(C.quaternion).add(C.position),x.ballX=v.x,x.ballZ=v.z,x.ballY=v.y;const ne=(k==null?void 0:k.cue)??(B==="wicket"?3.5:B==="dot"?3.65:5.93);b.id="tour-"+Math.floor(U/8),b.kind=B,x.result=B!=="waiting"&&$>=ne?k||b:G}return{surface:T,crowdDetail:Ux,square:C,update:F,lights:U=>y.emissiveIntensity=U*2,red:O.red,players:O.players,clock:E.clock,score:E.score,drawCrowd:(U,B)=>{for(const N of M)N.visible=e.position.x<40;S(U,p,x,B)}}}async function _y(s,e){var xe;document.title="HOWZAT! v3 • Riverside",document.onkeydown=document.oninput=document.onchange=null,document.body.innerHTML='<canvas id="park"></canvas><div id="tools"><b>HOWZAT!</b> <strong>RIVERSIDE</strong><select aria-label="Light" id="light"><option>Daylight</option><option>Evening</option></select><select aria-label="Quality" id="quality"><option>High</option><option>Balanced</option><option>Low</option></select><a href="./">Play match ↗</a></div><div id="nav"></div><div id="stats">Opening Riverside…</div><div id="story"></div>';const t=re=>document.getElementById(re),n=new W1({canvas:t("park"),antialias:!0}),i=new URLSearchParams(location.search),r=i.get("guideScene"),o=i.get("guideId"),a=r&&o?"riverside.guide."+o:null,c=r&&i.get("guideMotion")==="off";let l=!1;function u(){l||(l=!0,n.domElement.dataset.released="",n.setAnimationLoop(null),n.forceContextLoss(),n.dispose())}r&&(addEventListener("howzat-guide-release",u,{once:!0}),addEventListener("pagehide",u,{once:!0}));const h=new ep,f=new Gt(41,1,.06,220),d=new Hx(f,n.domElement);if(d.maxPolarAngle=Math.PI*.498,d.maxDistance=152,d.minDistance=1.8,d.enableDamping=!0,await Yv(h),l)return;const m=gy(h,f),_=sx(h,m,t("light"),i,s===3);function g(){const re=t("quality").selectedIndex,j=re===0?2048:1024;_.resize(j);const ae=xo.matches;n.shadowMap.enabled=re!==2&&(!ae||re===0),n.shadowMap.type=Cc;const ye=ae?[2,1.5,1]:[1.6,1,.7];n.setPixelRatio(Math.min(devicePixelRatio,ye[re])),n.setSize(innerWidth,innerHeight),f.aspect=innerWidth/innerHeight,f.updateProjectionMatrix()}const p=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1,x=t("quality");x.selectedIndex=p?1:0;try{const re=localStorage.getItem("riverside.quality");["0","1","2"].includes(re)&&(x.selectedIndex=Number(re))}catch{}addEventListener("resize",g),t("quality").onchange=()=>{if(!r)try{localStorage.setItem("riverside.quality",String(t("quality").selectedIndex))}catch{}g()},g();const b={Pitch:[4.8,7.6,61,0,1.1,36],Ground:[0,84,84,0,0,37],Stand:[0,8,19,0,3.9,-6],Mates:[-1.55,1.66,7.86,0,1.16,3],Pavilion:[0,10,34,0,7.5,69],...Object.fromEntries(["Twelfth Man","Beefy’s","Silly Mid Odds","Fine Leg"].map((re,j)=>{const ae=-12+8*j;return[re,[ae-.75,5.1,2.4,ae,4.45,-7.7]]})),Round:[0,1.58,8.33,0,1.58,3.4],Skies:[-4,3.65,54,3,6.3,22],Seat:[.22,1.51,3.82,0,2.1,35],Overhead:[0,84,34.01,0,0,34],Crease:[-3.29,1.62,25.84,.12,1.09,22.42],Bowler:[-5.38,1.97,37.85,.25,1.14,42.25]};s===3&&(t("stats").style.display="none");function v(re){const j=b[re];if(f.position.fromArray(j),d.target.fromArray(j,3),s===3?d.update():f.lookAt(d.target),s===3)for(const ae of t("nav").children)ae.classList.toggle("active",ae.getAttribute("aria-label")===re)}const T=["🏏","🏟️","🎟️","👬","🕰️","🍺","🍔","🎲","🚾"];for(const[re,j]of Object.keys(b).slice(0,9).entries()){const ae=document.createElement("button");ae.title=j,ae.setAttribute("aria-label",j),ae.textContent=T[re],t("nav").append(ae),ae.onclick=()=>v(j)}const y=(xe=new URLSearchParams(location.search).get("view"))==null?void 0:xe.toLowerCase();v(s===3?Object.keys(b).find(re=>re.toLowerCase()===y)||"Pitch":"Mates");const E=new ef,R=Gv()||{},[M,S,C]=await Promise.all([e[0],e[R.model==="studio"?1:3],e[2]].map(re=>E.loadAsync(re)));if(l)return;const O=[!0,!1].map((re,j)=>{const ae=Fv(h,R.style==="comic",re,{jb:M,mikeModel:S,pint:C});return Wv(ae,+(R[re?"mh":"jh"]||100),R.glasses??"sun"),ae.group.scale.multiplyScalar(.49),ae.group.traverse(ye=>{ye.isMesh&&!ye.material.transparent&&(ye.castShadow=!0)}),ae.group.remove(ae.chair),ae});function F(re,j,ae,ye,L,Ue,Se=0,Ie="Automatic"){const Ee=O[re];Hv(Ee,j,ae%dr[j],Ie),Ee.group.position.set(ye,L,Ue),Ee.group.rotation.y=Se}const U=new D;let B=0,N=performance.now(),k=0,A=N;const G=kx(h,O),$=Q1(h,O,m),ne=rx(_,$,n.domElement,i,r);if(r&&(document.documentElement.dataset.guideMotion=c?"off":"on"),s===3){ne.mount(document.body);const re=document.createElement("select");re.setAttribute("aria-label","Pitch wear");for(const[j,ae]of[["Fresh",0],["50 overs",300],["100 overs",600]])re.add(new Option(j,ae));re.onchange=()=>m.surface.setWear(Number(re.value)),t("tools").append(re)}const W={compare:ne,demo:r,demoSaveKey:a,weather:_,stalls:G,scene:h,camera:f,controls:d,pair:O,pose:F,world:m,view:v,el:t,stage:s,renderer:n},oe=s>3?(await xf(async()=>{const{opening:re}=await import("./opening-D581fHhU.js");return{opening:re}},__vite__mapDeps([0,1]),import.meta.url)).opening(W):null,ve=document.createElement("dialog");ve.id="phoneRotate",ve.setAttribute("aria-labelledby","phoneRotateTitle"),ve.innerHTML='<strong id="phoneRotateTitle">Turn your phone sideways</strong><p>HOWZAT resumes in landscape.</p>',ve.addEventListener("cancel",re=>re.preventDefault()),document.body.append(ve);function Ae(){var re;s<=3||(Ph.matches?(ve.open||ve.showModal(),(re=W.audio)==null||re.music(!1)):ve.open&&ve.close())}Ph.addEventListener("change",Ae),Ae(),document.addEventListener("visibilitychange",()=>{A=N=performance.now(),B=0});let Z=0,q=!1;n.setAnimationLoop(re=>{if(!n.domElement.isConnected){n.setAnimationLoop(null);return}if(document.hidden||ve.open){A=N=re,B=0;return}const j=t("story").classList.contains("splash"),ae=q&&!j;q=j;const ye=ae?0:Math.max(0,(re-A)/1e3),L=Math.min(.1,ye);if(A=ae?performance.now():re,c||(k+=L),j&&Z>=2)return;if(W.day||G(null,k),j)Z++===0?v("Mates"):Ku(f,0);else if(oe)oe(L,ye);else{d.update(),m.update(k,["six","wicket","four","dot","run"][Math.floor(k/8)%5],k,null,_.raining);for(let Ee=0;Ee<2;Ee++)F(Ee,y==="round"||k%16<6?"Drinking":k%16<10?"Talking":k%16<13?"Laughing":"Idle",k,(Ee-.5)*1.1,.015,3.35,(.5-Ee)*.57)}G.detail(f),m.drawCrowd(k,x.selectedIndex),n.shadowMap.autoUpdate=!1;const Ue=f.getWorldDirection(U).z>.68;for(const Ee of O)Ee.group.visible=!Ue||f.position.distanceToSquared(Ee.group.position)<144;const Ie=f.position.z>14||f.position.y>18?32:0;_.update(k,Ie,x.selectedIndex,f),$.time.value=k,ne.render(n,h,f),B++,re-N>750&&(t("stats").textContent=Math.round(B*1e3/(re-N))+" fps   ·   "+n.info.render.calls+" draws   ·   "+Math.round(n.info.render.triangles/1e3)+"k triangles",N=re,B=0)})}const So=document.createElement("main");So.innerHTML='<h1>HOWZAT!</h1><p></p><button type="button">Reload game</button>';So.querySelector("button").onclick=()=>location.reload();function xy(s){So.querySelector("p").textContent=s,document.body.replaceChildren(So)}function of(s){const e=new URL(location.href),t=Number(e.searchParams.get("retry"));if(Date.now()-t<6e4){xy(s);return}e.searchParams.set("retry",Date.now()),location.replace(e)}let Eo;function af(){if(document.querySelector("#playGuide[open]")){Eo=setTimeout(af,1e3);return}of("The game’s graphics stopped. Reload to return to the title screen.")}window.addEventListener("webglcontextlost",s=>{var e,t;(t=(e=s.target)==null?void 0:e.hasAttribute)!=null&&t.call(e,"data-released")||(clearTimeout(Eo),Eo=setTimeout(af,3e3))},!0);window.addEventListener("webglcontextrestored",()=>clearTimeout(Eo),!0);_y(new URLSearchParams(location.search).has("tour")?3:6,[pf,al,mf,al]).catch(s=>{console.error(s),of("Riverside could not open. Check your connection, then reload the game.")});export{Et as B,rn as C,ud as D,gt as G,Je as M,Bn as S,D as V,Dt as a,He as b,Ey as c,xo as d,At as e,mn as f,fn as g,Ru as h,sn as i,hs as j,ux as k,hx as l,yy as m,fx as n,vy as o,Ty as p,cx as q,by as r,My as s,Sy as t};
