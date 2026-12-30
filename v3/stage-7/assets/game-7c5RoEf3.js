const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./opening-BHeze0Xh.js","./opening-Czcpmocz.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Lf=""+new URL("JB-CTPu6--1.glb",import.meta.url).href,bl=""+new URL("MikeMatch-BrWFRKZH.glb",import.meta.url).href,Df=""+new URL("Pint-BUICrCBr.glb",import.meta.url).href,Nf="modulepreload",Uf=function(s,e){return new URL(s,e).href},Sl={},Ff=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));i=o(t.map(u=>{if(u=Uf(u,n),u in Sl)return;Sl[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(!!n)for(let _=a.length-1;_>=0;_--){const g=a[_];if(g.href===u&&(!h||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":Nf,h||(p.as="script"),p.crossOrigin="",p.href=u,l&&p.setAttribute("nonce",l),document.head.appendChild(p),h)return new Promise((_,g)=>{p.addEventListener("load",_),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gc="180",Es={ROTATE:0,DOLLY:1,PAN:2},vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Of=0,El=1,Bf=2,Wc=1,kf=2,Jn=3,ii=0,kt=1,$t=2,Mi=0,ws=1,Wa=2,wl=3,Tl=4,zf=5,ki=100,Hf=101,Vf=102,Gf=103,Wf=104,Xf=200,qf=201,jf=202,Yf=203,Xa=204,qa=205,Kf=206,Zf=207,$f=208,Jf=209,Qf=210,ed=211,td=212,nd=213,id=214,ja=0,Ya=1,Ka=2,Rs=3,Za=4,$a=5,Ja=6,Qa=7,Xc=0,sd=1,rd=2,bi=0,od=1,ad=2,cd=3,ld=4,hd=5,ud=6,fd=7,Al="attached",dd="detached",mu=300,Cs=301,Ps=302,ec=303,tc=304,Uo=306,si=1e3,vi=1001,yo=1002,jt=1003,gu=1004,tr=1005,Jt=1006,ho=1007,kn=1008,Hn=1009,_u=1010,xu=1011,ur=1012,qc=1013,Gi=1014,Cn=1015,Sr=1016,jc=1017,Yc=1018,fr=1020,vu=35902,yu=35899,Mu=1021,bu=1022,vn=1023,dr=1026,pr=1027,Er=1028,Kc=1029,Su=1030,Zc=1031,$c=1033,uo=33776,fo=33777,po=33778,mo=33779,nc=35840,ic=35841,sc=35842,rc=35843,oc=36196,ac=37492,cc=37496,lc=37808,hc=37809,uc=37810,fc=37811,dc=37812,pc=37813,mc=37814,gc=37815,_c=37816,xc=37817,vc=37818,yc=37819,Mc=37820,bc=37821,Sc=36492,Ec=36494,wc=36495,Tc=36283,Ac=36284,Rc=36285,Cc=36286,pd=2200,md=2201,gd=2202,mr=2300,gr=2301,qo=2302,ys=2400,Ms=2401,Mo=2402,Jc=2500,_d=2501,xd=0,Eu=1,Pc=2,vd=3200,yd=3201,Fo=0,Md=1,xi="",Mt="srgb",Yt="srgb-linear",bo="linear",dt="srgb",$i=7680,Rl=519,bd=512,Sd=513,Ed=514,wu=515,wd=516,Td=517,Ad=518,Rd=519,Ic=35044,Cd=35048,Cl="300 es",zn=2e3,So=2001;class wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pl=1234567;const ir=Math.PI/180,Is=180/Math.PI;function Pn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ot[s&255]+Ot[s>>8&255]+Ot[s>>16&255]+Ot[s>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function Qc(s,e){return(s%e+e)%e}function Pd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Id(s,e,t){return s!==e?(t-s)/(e-s):0}function sr(s,e,t){return(1-t)*s+t*e}function Ld(s,e,t,n){return sr(s,e,1-Math.exp(-t*n))}function Dd(s,e=1){return e-Math.abs(Qc(s,e*2)-e)}function Nd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ud(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Fd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Od(s,e){return s+Math.random()*(e-s)}function Bd(s){return s*(.5-Math.random())}function kd(s){s!==void 0&&(Pl=s);let e=Pl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zd(s){return s*ir}function Hd(s){return s*Is}function Vd(s){return(s&s-1)===0&&s!==0}function Gd(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xd(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*f,a*l);break;case"YZY":s.set(c*f,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*f,a*u,a*l);break;case"XZX":s.set(a*u,c*p,c*d,a*l);break;case"YXY":s.set(c*d,a*u,c*p,a*l);break;case"ZYZ":s.set(c*p,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ut(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ze={DEG2RAD:ir,RAD2DEG:Is,generateUUID:Pn,clamp:Ye,euclideanModulo:Qc,mapLinear:Pd,inverseLerp:Id,lerp:sr,damp:Ld,pingpong:Dd,smoothstep:Nd,smootherstep:Ud,randInt:Fd,randFloat:Od,randFloatSpread:Bd,seededRandom:kd,degToRad:zd,radToDeg:Hd,isPowerOfTwo:Vd,ceilPowerOfTwo:Gd,floorPowerOfTwo:Wd,setQuaternionFromProperEuler:Xd,normalize:ut,denormalize:An};class Ee{constructor(e=0,t=0){Ee.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ft{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(h!==_||c!==f||l!==d||u!==p){let g=1-a;const m=c*f+l*d+u*p+h*_,x=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const E=Math.sqrt(M),y=Math.atan2(E,m*x);g=Math.sin(g*y)/E,a=Math.sin(a*y)/E}const v=a*x;if(c=c*g+f*v,l=l*g+d*v,u=u*g+p*v,h=h*g+_*v,g===1-a){const E=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=E,l*=E,u*=E,h*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),f=c(n/2),d=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Il.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jo=new L,Il=new Ft;class Ke{constructor(e,t,n,i,r,o,a,c,l){Ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],_=i[0],g=i[3],m=i[6],x=i[1],M=i[4],v=i[7],E=i[2],y=i[5],w=i[8];return r[0]=o*_+a*x+c*E,r[3]=o*g+a*M+c*y,r[6]=o*m+a*v+c*w,r[1]=l*_+u*x+h*E,r[4]=l*g+u*M+h*y,r[7]=l*m+u*v+h*w,r[2]=f*_+d*x+p*E,r[5]=f*g+d*M+p*y,r[8]=f*m+d*v+p*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=h*_,e[1]=(i*l-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yo.makeScale(e,t)),this}rotate(e){return this.premultiply(Yo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Yo=new Ke;function Tu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _r(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qd(){const s=_r("canvas");return s.style.display="block",s}const Ll={};function xr(s){s in Ll||(Ll[s]=!0,console.warn(s))}function jd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Dl=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nl=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yd(){const s={enabled:!0,workingColorSpace:Yt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(i.r=ti(i.r),i.g=ti(i.g),i.b=ti(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===xi?bo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return xr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return xr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Yt]:{primaries:e,whitePoint:n,transfer:bo,toXYZ:Dl,fromXYZ:Nl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Dl,fromXYZ:Nl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),s}const et=Yd();function ti(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ji;class Kd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ji===void 0&&(Ji=_r("canvas")),Ji.width=e.width,Ji.height=e.height;const i=Ji.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ji}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_r("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ti(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zd=0;class el{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ko(i[o].image)):r.push(Ko(i[o]))}else r=Ko(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ko(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Kd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $d=0;const Zo=new L;class Pt extends wi{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,n=vi,i=vi,r=Jt,o=kn,a=vn,c=Hn,l=Pt.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Pn(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Zo).x}get height(){return this.source.getSize(Zo).y}get depth(){return this.source.getSize(Zo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=mu;Pt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,n=0,i=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],_=c[2],g=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,v=(d+1)/2,E=(m+1)/2,y=(u+f)/4,w=(h+_)/4,R=(p+g)/4;return M>v&&M>E?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=y/n,r=w/n):v>E?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=y/i,r=R/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=w/r,i=R/r),this.set(n,i,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jd extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new Pt(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new el(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends Jd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Au extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qd extends Pt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=jt,this.minFilter=jt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),Ir.subVectors(this.max,Hs),Qi.subVectors(e.a,Hs),es.subVectors(e.b,Hs),ts.subVectors(e.c,Hs),ci.subVectors(es,Qi),li.subVectors(ts,es),Ri.subVectors(Qi,ts);let t=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ri.z,Ri.y,ci.z,0,-ci.x,li.z,0,-li.x,Ri.z,0,-Ri.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ri.y,Ri.x,0];return!$o(t,Qi,es,ts,Ir)||(t=[1,0,0,0,1,0,0,0,1],!$o(t,Qi,es,ts,Ir))?!1:(Lr.crossVectors(ci,li),t=[Lr.x,Lr.y,Lr.z],$o(t,Qi,es,ts,Ir))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Xn=[new L,new L,new L,new L,new L,new L,new L,new L],bn=new L,Pr=new ri,Qi=new L,es=new L,ts=new L,ci=new L,li=new L,Ri=new L,Hs=new L,Ir=new L,Lr=new L,Ci=new L;function $o(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ci.fromArray(s,r);const a=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),u=n.dot(Ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const ep=new ri,Vs=new L,Jo=new L;class In{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ep.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);const t=Vs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(Jo)),this.expandByPoint(Vs.copy(e.center).sub(Jo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const qn=new L,Qo=new L,Dr=new L,hi=new L,ea=new L,Nr=new L,ta=new L;class wr{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Qo.copy(e).add(t).multiplyScalar(.5),Dr.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(Qo);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Dr),a=hi.dot(this.direction),c=-hi.dot(Dr),l=hi.lengthSq(),u=Math.abs(1-o*o);let h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){const _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Qo).addScaledVector(Dr,f),d}intersectSphere(e,t){qn.subVectors(e.center,this.origin);const n=qn.dot(this.direction),i=qn.dot(qn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,i,r){ea.subVectors(t,e),Nr.subVectors(n,e),ta.crossVectors(ea,Nr);let o=this.direction.dot(ta),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,e);const c=a*this.direction.dot(Nr.crossVectors(hi,Nr));if(c<0)return null;const l=a*this.direction.dot(ea.cross(hi));if(l<0||c+l>o)return null;const u=-a*hi.dot(ta);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(e,t,n,i,r,o,a,c,l,u,h,f,d,p,_,g){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,f,d,p,_,g)}set(e,t,n,i,r,o,a,c,l,u,h,f,d,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const f=o*u,d=o*h,p=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,d=c*h,p=l*u,_=l*h;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,d=c*h,p=l*u,_=l*h;t[0]=f-_*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,d=o*h,p=a*u,_=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-_*h}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tp,e,np)}lookAt(e,t,n){const i=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ui.crossVectors(n,sn),ui.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ui.crossVectors(n,sn)),ui.normalize(),Ur.crossVectors(sn,ui),i[0]=ui.x,i[4]=Ur.x,i[8]=sn.x,i[1]=ui.y,i[5]=Ur.y,i[9]=sn.y,i[2]=ui.z,i[6]=Ur.z,i[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],x=n[3],M=n[7],v=n[11],E=n[15],y=i[0],w=i[4],R=i[8],S=i[12],b=i[1],A=i[5],D=i[9],O=i[13],G=i[2],B=i[6],U=i[10],K=i[14],I=i[3],J=i[7],F=i[11],q=i[15];return r[0]=o*y+a*b+c*G+l*I,r[4]=o*w+a*A+c*B+l*J,r[8]=o*R+a*D+c*U+l*F,r[12]=o*S+a*O+c*K+l*q,r[1]=u*y+h*b+f*G+d*I,r[5]=u*w+h*A+f*B+d*J,r[9]=u*R+h*D+f*U+d*F,r[13]=u*S+h*O+f*K+d*q,r[2]=p*y+_*b+g*G+m*I,r[6]=p*w+_*A+g*B+m*J,r[10]=p*R+_*D+g*U+m*F,r[14]=p*S+_*O+g*K+m*q,r[3]=x*y+M*b+v*G+E*I,r[7]=x*w+M*A+v*B+E*J,r[11]=x*R+M*D+v*U+E*F,r[15]=x*S+M*O+v*K+E*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*c*h-i*l*h-r*a*f+n*l*f+i*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-i*o*d+i*l*u-r*c*u)+g*(+t*l*h-t*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+m*(-i*a*u-t*c*h+t*a*f+i*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],_=e[13],g=e[14],m=e[15],x=h*g*l-_*f*l+_*c*d-a*g*d-h*c*m+a*f*m,M=p*f*l-u*g*l-p*c*d+o*g*d+u*c*m-o*f*m,v=u*_*l-p*h*l+p*a*d-o*_*d-u*a*m+o*h*m,E=p*h*c-u*_*c-p*a*f+o*_*f+u*a*g-o*h*g,y=t*x+n*M+i*v+r*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/y;return e[0]=x*w,e[1]=(_*f*r-h*g*r-_*i*d+n*g*d+h*i*m-n*f*m)*w,e[2]=(a*g*r-_*c*r+_*i*l-n*g*l-a*i*m+n*c*m)*w,e[3]=(h*c*r-a*f*r-h*i*l+n*f*l+a*i*d-n*c*d)*w,e[4]=M*w,e[5]=(u*g*r-p*f*r+p*i*d-t*g*d-u*i*m+t*f*m)*w,e[6]=(p*c*r-o*g*r-p*i*l+t*g*l+o*i*m-t*c*m)*w,e[7]=(o*f*r-u*c*r+u*i*l-t*f*l-o*i*d+t*c*d)*w,e[8]=v*w,e[9]=(p*h*r-u*_*r-p*n*d+t*_*d+u*n*m-t*h*m)*w,e[10]=(o*_*r-p*a*r+p*n*l-t*_*l-o*n*m+t*a*m)*w,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*d-t*a*d)*w,e[12]=E*w,e[13]=(u*_*i-p*h*i+p*n*f-t*_*f-u*n*g+t*h*g)*w,e[14]=(p*a*i-o*_*i-p*n*c+t*_*c+o*n*g-t*a*g)*w,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*f+t*a*f)*w,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,_=o*u,g=o*h,m=a*h,x=c*l,M=c*u,v=c*h,E=n.x,y=n.y,w=n.z;return i[0]=(1-(_+m))*E,i[1]=(d+v)*E,i[2]=(p-M)*E,i[3]=0,i[4]=(d-v)*y,i[5]=(1-(f+m))*y,i[6]=(g+x)*y,i[7]=0,i[8]=(p+M)*w,i[9]=(g-x)*w,i[10]=(1-(f+_))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=ns.set(i[0],i[1],i[2]).length();const o=ns.set(i[4],i[5],i[6]).length(),a=ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);const l=1/r,u=1/o,h=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=zn,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i);let p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===zn)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===So)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=zn,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i);let p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===zn)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===So)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ns=new L,Sn=new qe,tp=new L(0,0,0),np=new L(1,1,1),ui=new L,Ur=new L,sn=new L,Ul=new qe,Fl=new Ft;class yn{constructor(e=0,t=0,n=0,i=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ul.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ul,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Ru{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ip=0;const Ol=new L,is=new Ft,jn=new qe,Fr=new L,Gs=new L,sp=new L,rp=new Ft,Bl=new L(1,0,0),kl=new L(0,1,0),zl=new L(0,0,1),Hl={type:"added"},op={type:"removed"},ss={type:"childadded",child:null},na={type:"childremoved",child:null};class at extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=at.DEFAULT_UP.clone();const e=new L,t=new yn,n=new Ft,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ke}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=at.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(Bl,e)}rotateY(e){return this.rotateOnAxis(kl,e)}rotateZ(e){return this.rotateOnAxis(zl,e)}translateOnAxis(e,t){return Ol.copy(e).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bl,e)}translateY(e){return this.translateOnAxis(kl,e)}translateZ(e){return this.translateOnAxis(zl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Gs,Fr,this.up):jn.lookAt(Fr,Gs,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(jn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hl),ss.child=e,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(op),na.child=e,this.dispatchEvent(na),na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hl),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,e,sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}at.DEFAULT_UP=new L(0,1,0);at.DEFAULT_MATRIX_AUTO_UPDATE=!0;at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new L,Yn=new L,ia=new L,Kn=new L,rs=new L,os=new L,Vl=new L,sa=new L,ra=new L,oa=new L,aa=new ot,ca=new ot,la=new ot;class xn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),En.subVectors(e,t),i.cross(En);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){En.subVectors(i,t),Yn.subVectors(n,t),ia.subVectors(e,t);const o=En.dot(En),a=En.dot(Yn),c=En.dot(ia),l=Yn.dot(Yn),u=Yn.dot(ia),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return aa.setScalar(0),ca.setScalar(0),la.setScalar(0),aa.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),la.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(aa,r.x),o.addScaledVector(ca,r.y),o.addScaledVector(la,r.z),o}static isFrontFacing(e,t,n,i){return En.subVectors(n,t),Yn.subVectors(e,t),En.cross(Yn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),En.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;rs.subVectors(i,n),os.subVectors(r,n),sa.subVectors(e,n);const c=rs.dot(sa),l=os.dot(sa);if(c<=0&&l<=0)return t.copy(n);ra.subVectors(e,i);const u=rs.dot(ra),h=os.dot(ra);if(u>=0&&h<=u)return t.copy(i);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(rs,o);oa.subVectors(e,r);const d=rs.dot(oa),p=os.dot(oa);if(p>=0&&d<=p)return t.copy(r);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(os,a);const g=u*p-d*h;if(g<=0&&h-u>=0&&d-p>=0)return Vl.subVectors(r,i),a=(h-u)/(h-u+(d-p)),t.copy(i).addScaledVector(Vl,a);const m=1/(g+_+f);return o=_*m,a=f*m,t.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function ha(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=Qc(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ha(o,r,e+1/3),this.g=ha(o,r,e),this.b=ha(o,r,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=Mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){const n=Cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return et.workingToColorSpace(Bt.copy(this),e),Math.round(Ye(Bt.r*255,0,255))*65536+Math.round(Ye(Bt.g*255,0,255))*256+Math.round(Ye(Bt.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Bt.copy(this),t);const n=Bt.r,i=Bt.g,r=Bt.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Mt){et.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,n=Bt.g,i=Bt.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Or);const n=sr(fi.h,Or.h,t),i=sr(fi.s,Or.s,t),r=sr(fi.l,Or.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Ie;Ie.NAMES=Cu;let ap=0;class hn extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=ws,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ws&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Qt extends hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new L,Br=new Ee;let cp=0;class At{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ic,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ic&&(e.usage=this.usage),e}}class Pu extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Iu extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $e extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}let lp=0;const pn=new qe,ua=new at,as=new L,rn=new ri,Ws=new ri,Nt=new L;class St extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tu(e)?Iu:Pu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,n){return pn.makeTranslation(e,t,n),this.applyMatrix4(pn),this}scale(e,t,n){return pn.makeScale(e,t,n),this.applyMatrix4(pn),this}lookAt(e){return ua.lookAt(e),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ws.setFromBufferAttribute(a),this.morphTargetsRelative?(Nt.addVectors(rn.min,Ws.min),rn.expandByPoint(Nt),Nt.addVectors(rn.max,Ws.max),rn.expandByPoint(Nt)):(rn.expandByPoint(Ws.min),rn.expandByPoint(Ws.max))}rn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Nt.fromBufferAttribute(a,l),c&&(as.fromBufferAttribute(e,l),Nt.add(as)),i=Math.max(i,n.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;const l=new L,u=new L,h=new L,f=new Ee,d=new Ee,p=new Ee,_=new L,g=new L;function m(R,S,b){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,b),u.sub(l),h.sub(l),d.sub(f),p.sub(f);const A=1/(d.x*p.y-p.x*d.y);isFinite(A)&&(_.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(A),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(A),a[R].add(_),a[S].add(_),a[b].add(_),c[R].add(g),c[S].add(g),c[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,S=x.length;R<S;++R){const b=x[R],A=b.start,D=b.count;for(let O=A,G=A+D;O<G;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const M=new L,v=new L,E=new L,y=new L;function w(R){E.fromBufferAttribute(i,R),y.copy(E);const S=a[R];M.copy(S),M.sub(E.multiplyScalar(E.dot(S))).normalize(),v.crossVectors(y,S);const A=v.dot(c[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,A)}for(let R=0,S=x.length;R<S;++R){const b=x[R],A=b.start,D=b.count;for(let O=A,G=A+D;O<G;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u);let d=0,p=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let m=0;m<u;m++)f[p++]=l[d++]}return new At(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gl=new qe,Pi=new wr,kr=new In,Wl=new L,zr=new L,Hr=new L,Vr=new L,fa=new L,Gr=new L,Xl=new L,Wr=new L;class Xe extends at{constructor(e=new St,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(fa.fromBufferAttribute(h,e),o?Gr.addScaledVector(fa,u):Gr.addScaledVector(fa.sub(t),u))}t.add(Gr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(kr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(kr,Wl)===null||Pi.origin.distanceToSquared(Wl)>(e.far-e.near)**2))&&(Gl.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Gl),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,E=M;v<E;v+=3){const y=a.getX(v),w=a.getX(v+1),R=a.getX(v+2);i=Xr(this,m,e,n,l,u,h,y,w,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const x=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);i=Xr(this,o,e,n,l,u,h,x,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const g=f[p],m=o[g.materialIndex],x=Math.max(g.start,d.start),M=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=x,E=M;v<E;v+=3){const y=v,w=v+1,R=v+2;i=Xr(this,m,e,n,l,u,h,y,w,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){const x=g,M=g+1,v=g+2;i=Xr(this,o,e,n,l,u,h,x,M,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function hp(s,e,t,n,i,r,o,a){let c;if(e.side===kt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===ii,a),c===null)return null;Wr.copy(a),Wr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Wr);return l<t.near||l>t.far?null:{distance:l,point:Wr.clone(),object:s}}function Xr(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,zr),s.getVertexPosition(c,Hr),s.getVertexPosition(l,Vr);const u=hp(s,e,t,n,zr,Hr,Vr,Xl);if(u){const h=new L;xn.getBarycoord(Xl,zr,Hr,Vr,h),i&&(u.uv=xn.getInterpolatedAttribute(i,a,c,l,h,new Ee)),r&&(u.uv1=xn.getInterpolatedAttribute(r,a,c,l,h,new Ee)),o&&(u.normal=xn.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};xn.getNormal(zr,Hr,Vr,f.normal),u.face=f,u.barycoord=h}return u}class Tt extends St{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function p(_,g,m,x,M,v,E,y,w,R,S){const b=v/w,A=E/R,D=v/2,O=E/2,G=y/2,B=w+1,U=R+1;let K=0,I=0;const J=new L;for(let F=0;F<U;F++){const q=F*A-O;for(let z=0;z<B;z++){const te=z*b-D;J[_]=te*x,J[g]=q*M,J[m]=G,l.push(J.x,J.y,J.z),J[_]=0,J[g]=0,J[m]=y>0?1:-1,u.push(J.x,J.y,J.z),h.push(z/w),h.push(1-F/R),K+=1}}for(let F=0;F<R;F++)for(let q=0;q<w;q++){const z=f+q+B*F,te=f+q+B*(F+1),oe=f+(q+1)+B*(F+1),fe=f+(q+1)+B*F;c.push(z,te,fe),c.push(te,oe,fe),I+=6}a.addGroup(d,I,S),d+=I,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ls(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Gt(s){const e={};for(let t=0;t<s.length;t++){const n=Ls(s[t]);for(const i in n)e[i]=n[i]}return e}function up(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Lu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const fp={clone:Ls,merge:Gt};var dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ls(e.uniforms),this.uniformsGroups=up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Du extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new L,ql=new Ee,jl=new Ee;class qt extends Du{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,ql,jl),t.subVectors(jl,ql)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ir*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const cs=-90,ls=1;class mp extends at{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new qt(cs,ls,e,t);i.layers=this.layers,this.add(i);const r=new qt(cs,ls,e,t);r.layers=this.layers,this.add(r);const o=new qt(cs,ls,e,t);o.layers=this.layers,this.add(o);const a=new qt(cs,ls,e,t);a.layers=this.layers,this.add(a);const c=new qt(cs,ls,e,t);c.layers=this.layers,this.add(c);const l=new qt(cs,ls,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Nu extends Pt{constructor(e=[],t=Cs,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class gp extends Wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Nu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Tt(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:Mi});r.uniforms.tEquirect.value=t;const o=new Xe(i,r),a=t.minFilter;return t.minFilter===kn&&(t.minFilter=Jt),new mp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class st extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _p={type:"move"};class da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(l,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class tl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new tl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class xp extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Uu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ic,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ht=new L;class vr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ut(t,this.array),n=ut(n,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new vr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nl extends hn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let hs;const Xs=new L,us=new L,fs=new L,ds=new Ee,qs=new Ee,Fu=new qe,qr=new L,js=new L,jr=new L,Yl=new Ee,pa=new Ee,Kl=new Ee;class Ou extends at{constructor(e=new nl){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new St;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Uu(t,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new vr(n,3,0,!1)),hs.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=hs,this.material=e,this.center=new Ee(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),Fu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-fs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Yr(qr.set(-.5,-.5,0),fs,o,us,i,r),Yr(js.set(.5,-.5,0),fs,o,us,i,r),Yr(jr.set(.5,.5,0),fs,o,us,i,r),Yl.set(0,0),pa.set(1,0),Kl.set(1,1);let a=e.ray.intersectTriangle(qr,js,jr,!1,Xs);if(a===null&&(Yr(js.set(-.5,.5,0),fs,o,us,i,r),pa.set(0,1),a=e.ray.intersectTriangle(qr,jr,js,!1,Xs),a===null))return;const c=e.ray.origin.distanceTo(Xs);c<e.near||c>e.far||t.push({distance:c,point:Xs.clone(),uv:xn.getInterpolation(Xs,qr,js,jr,Yl,pa,Kl,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Yr(s,e,t,n,i,r){ds.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(qs.x=r*ds.x-i*ds.y,qs.y=i*ds.x+r*ds.y):qs.copy(ds),s.copy(e),s.x+=qs.x,s.y+=qs.y,s.applyMatrix4(Fu)}const Zl=new L,$l=new ot,Jl=new ot,vp=new L,Ql=new qe,Kr=new L,ma=new In,eh=new qe,ga=new wr;class yp extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Al,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kr),this.boundingBox.expandByPoint(Kr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kr),this.boundingSphere.expandByPoint(Kr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(i),e.ray.intersectsSphere(ma)!==!1&&(eh.copy(i).invert(),ga.copy(e.ray).applyMatrix4(eh),!(this.boundingBox!==null&&ga.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ga)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;$l.fromBufferAttribute(i.attributes.skinIndex,e),Jl.fromBufferAttribute(i.attributes.skinWeight,e),Zl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Jl.getComponent(r);if(o!==0){const a=$l.getComponent(r);Ql.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(vp.copy(Zl).applyMatrix4(Ql),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Bu extends at{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Oo extends Pt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=jt,u=jt,h,f){super(null,o,a,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const th=new qe,Mp=new qe;class il{constructor(e=[],t=[]){this.uuid=Pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Mp;th.multiplyMatrices(a,t[r]),th.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new il(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Oo(t,e,e,vn,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Bu),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class yr extends At{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ps=new qe,nh=new qe,Zr=[],ih=new ri,bp=new qe,Ys=new Xe,Ks=new In;class Ns extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,bp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),ih.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(ih)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),Ks.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Ks)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),e.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ps),nh.multiplyMatrices(n,ps),Ys.matrixWorld=nh,Ys.raycast(e,Zr);for(let o=0,a=Zr.length;o<a;o++){const c=Zr[o];c.instanceId=r,c.object=this,t.push(c)}Zr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oo(new Float32Array(i*this.count),i,this.count,Er,Cn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const _a=new L,Sp=new L,Ep=new Ke;class _i{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=_a.subVectors(n,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(_a),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ep.getNormalMatrix(e),i=this.coplanarPoint(_a).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new In,wp=new Ee(.5,.5),$r=new L;class Bo{constructor(e=new _i,t=new _i,n=new _i,i=new _i,r=new _i,o=new _i){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],x=r[12],M=r[13],v=r[14],E=r[15];if(i[0].setComponents(l-o,d-u,m-p,E-x).normalize(),i[1].setComponents(l+o,d+u,m+p,E+x).normalize(),i[2].setComponents(l+a,d+h,m+_,E+M).normalize(),i[3].setComponents(l-a,d-h,m-_,E-M).normalize(),n)i[4].setComponents(c,f,g,v).normalize(),i[5].setComponents(l-c,d-f,m-g,E-v).normalize();else if(i[4].setComponents(l-c,d-f,m-g,E-v).normalize(),t===zn)i[5].setComponents(l+c,d+f,m+g,E+v).normalize();else if(t===So)i[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);const t=wp.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if($r.x=i.normal.x>0?e.max.x:e.min.x,$r.y=i.normal.y>0?e.max.y:e.min.y,$r.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ku extends hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Eo=new L,wo=new L,sh=new qe,Zs=new wr,Jr=new In,xa=new L,rh=new L;class sl extends at{constructor(e=new St,t=new ku){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Eo.fromBufferAttribute(t,i-1),wo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Eo.distanceTo(wo);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(i),Jr.radius+=r,e.ray.intersectsSphere(Jr)===!1)return;sh.copy(i).invert(),Zs.copy(e.ray).applyMatrix4(sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=l){const m=u.getX(_),x=u.getX(_+1),M=Qr(this,e,Zs,c,m,x,_);M&&t.push(M)}if(this.isLineLoop){const _=u.getX(p-1),g=u.getX(d),m=Qr(this,e,Zs,c,_,g,p-1);m&&t.push(m)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,g=p-1;_<g;_+=l){const m=Qr(this,e,Zs,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=Qr(this,e,Zs,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qr(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Eo.fromBufferAttribute(a,i),wo.fromBufferAttribute(a,r),t.distanceSqToSegment(Eo,wo,xa,rh)>n)return;xa.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(xa);if(!(l<e.near||l>e.far))return{distance:l,point:rh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const oh=new L,ah=new L;class zu extends sl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)oh.fromBufferAttribute(t,i),ah.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+oh.distanceTo(ah);e.setAttribute("lineDistance",new $e(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Tp extends sl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Hu extends hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ch=new qe,Lc=new wr,eo=new In,to=new L;class Ap extends at{constructor(e=new St,t=new Hu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=r,e.ray.intersectsSphere(eo)===!1)return;ch.copy(i).invert(),Lc.copy(e.ray).applyMatrix4(ch);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const g=l.getX(p);to.fromBufferAttribute(h,g),lh(to,g,c,i,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,_=d;p<_;p++)to.fromBufferAttribute(h,p),lh(to,p,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function lh(s,e,t,n,i,r,o){const a=Lc.distanceSqToPoint(s);if(a<t){const c=new L;Lc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Vn extends Pt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vu extends Pt{constructor(e,t,n=Gi,i,r,o,a=jt,c=jt,l,u=dr,h=1){if(u!==dr&&u!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new el(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Gu extends Pt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class It extends St{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],f=[],d=[];let p=0;const _=[],g=n/2;let m=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function x(){const v=new L,E=new L;let y=0;const w=(t-e)/n;for(let R=0;R<=r;R++){const S=[],b=R/r,A=b*(t-e)+e;for(let D=0;D<=i;D++){const O=D/i,G=O*c+a,B=Math.sin(G),U=Math.cos(G);E.x=A*B,E.y=-b*n+g,E.z=A*U,h.push(E.x,E.y,E.z),v.set(B,w,U).normalize(),f.push(v.x,v.y,v.z),d.push(O,1-b),S.push(p++)}_.push(S)}for(let R=0;R<i;R++)for(let S=0;S<r;S++){const b=_[S][R],A=_[S+1][R],D=_[S+1][R+1],O=_[S][R+1];(e>0||S!==0)&&(u.push(b,A,O),y+=3),(t>0||S!==r-1)&&(u.push(A,D,O),y+=3)}l.addGroup(m,y,0),m+=y}function M(v){const E=p,y=new Ee,w=new L;let R=0;const S=v===!0?e:t,b=v===!0?1:-1;for(let D=1;D<=i;D++)h.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),p++;const A=p;for(let D=0;D<=i;D++){const G=D/i*c+a,B=Math.cos(G),U=Math.sin(G);w.x=S*U,w.y=g*b,w.z=S*B,h.push(w.x,w.y,w.z),f.push(0,b,0),y.x=B*.5+.5,y.y=U*.5*b+.5,d.push(y.x,y.y),p++}for(let D=0;D<i;D++){const O=E+D,G=A+D;v===!0?u.push(G,G+1,O):u.push(G+1,G,O),R+=3}l.addGroup(m,R,v===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wu extends It{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Wu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rl extends St{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new L,v=new L,E=new L;for(let y=0;y<t.length;y+=3)d(t[y+0],M),d(t[y+1],v),d(t[y+2],E),c(M,v,E,x)}function c(x,M,v,E){const y=E+1,w=[];for(let R=0;R<=y;R++){w[R]=[];const S=x.clone().lerp(v,R/y),b=M.clone().lerp(v,R/y),A=y-R;for(let D=0;D<=A;D++)D===0&&R===y?w[R][D]=S:w[R][D]=S.clone().lerp(b,D/A)}for(let R=0;R<y;R++)for(let S=0;S<2*(y-R)-1;S++){const b=Math.floor(S/2);S%2===0?(f(w[R][b+1]),f(w[R+1][b]),f(w[R][b])):(f(w[R][b+1]),f(w[R+1][b+1]),f(w[R+1][b]))}}function l(x){const M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){const x=new L;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=g(x)/2/Math.PI+.5,E=m(x)/Math.PI+.5;o.push(v,1-E)}p(),h()}function h(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],E=o[x+4],y=Math.max(M,v,E),w=Math.min(M,v,E);y>.9&&w<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),E<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,M){const v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function p(){const x=new L,M=new L,v=new L,E=new L,y=new Ee,w=new Ee,R=new Ee;for(let S=0,b=0;S<r.length;S+=9,b+=6){x.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),y.set(o[b+0],o[b+1]),w.set(o[b+2],o[b+3]),R.set(o[b+4],o[b+5]),E.copy(x).add(M).add(v).divideScalar(3);const A=g(E);_(y,b+0,x,A),_(w,b+2,M,A),_(R,b+4,v,A)}}function _(x,M,v,E){E<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=E/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.vertices,e.indices,e.radius,e.details)}}class oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Ee:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,i=[],r=[],o=[],a=new L,c=new qe;for(let d=0;d<=e;d++){const p=d/e;i[d]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Ye(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(Ye(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],d*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Xu extends oi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ee){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Rp extends Xu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ol(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const no=new L,va=new ol,ya=new ol,Ma=new ol;class ko extends oi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(no.subVectors(i[0],i[1]).add(i[0]),l=no);const h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(no.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=no),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),va.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,_,g),ya.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,_,g),Ma.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(va.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),ya.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ma.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(va.calc(c),ya.calc(c),Ma.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function hh(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Cp(s,e){const t=1-s;return t*t*e}function Pp(s,e){return 2*(1-s)*s*e}function Ip(s,e){return s*s*e}function rr(s,e,t,n){return Cp(s,e)+Pp(s,t)+Ip(s,n)}function Lp(s,e){const t=1-s;return t*t*t*e}function Dp(s,e){const t=1-s;return 3*t*t*s*e}function Np(s,e){return 3*(1-s)*s*s*e}function Up(s,e){return s*s*s*e}function or(s,e,t,n,i){return Lp(s,e)+Dp(s,t)+Np(s,n)+Up(s,i)}class Fp extends oi{constructor(e=new Ee,t=new Ee,n=new Ee,i=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ee){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(e,i.x,r.x,o.x,a.x),or(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Op extends oi{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(or(e,i.x,r.x,o.x,a.x),or(e,i.y,r.y,o.y,a.y),or(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bp extends oi{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kp extends oi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zp extends oi{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(rr(e,i.x,r.x,o.x),rr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qu extends oi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(rr(e,i.x,r.x,o.x),rr(e,i.y,r.y,o.y),rr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hp extends oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(hh(a,c.x,l.x,u.x,h.x),hh(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Ee().fromArray(i))}return this}}var Vp=Object.freeze({__proto__:null,ArcCurve:Rp,CatmullRomCurve3:ko,CubicBezierCurve:Fp,CubicBezierCurve3:Op,EllipseCurve:Xu,LineCurve:Bp,LineCurve3:kp,QuadraticBezierCurve:zp,QuadraticBezierCurve3:qu,SplineCurve:Hp});class zo extends rl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zo(e.radius,e.detail)}}class Yi extends St{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ye(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,f=new Ee,d=new L,p=new L,_=new L;let g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let x=0;x<=t;x++){const M=n+x*u*i,v=Math.sin(M),E=Math.cos(M);for(let y=0;y<=e.length-1;y++){h.x=e[y].x*v,h.y=e[y].y,h.z=e[y].x*E,o.push(h.x,h.y,h.z),f.x=x/t,f.y=y/(e.length-1),a.push(f.x,f.y);const w=c[3*y+0]*v,R=c[3*y+1],S=c[3*y+0]*E;l.push(w,R,S)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const v=M+x*e.length,E=v,y=v+e.length,w=v+e.length+1,R=v+1;r.push(E,y,R),r.push(w,R,y)}this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.points,e.segments,e.phiStart,e.phiLength)}}class en extends St{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){const x=m*f-o;for(let M=0;M<l;M++){const v=M*h-r;p.push(v,-x,0),_.push(0,0,1),g.push(M/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const M=x+l*m,v=x+l*(m+1),E=x+1+l*(m+1),y=x+1+l*m;d.push(M,v,y),d.push(v,E,y)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.width,e.height,e.widthSegments,e.heightSegments)}}class un extends St{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new L,f=new L,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){const x=[],M=m/n;let v=0;m===0&&o===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){const y=E/t;h.x=-e*Math.cos(i+y*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(i+y*r)*Math.sin(o+M*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(y+v,1-M),x.push(l++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){const M=u[m][x+1],v=u[m][x],E=u[m+1][x],y=u[m+1][x+1];(m!==0||o>0)&&d.push(M,v,y),(m!==n-1||c<Math.PI)&&d.push(v,E,y)}this.setIndex(d),this.setAttribute("position",new $e(p,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ki extends St{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){const _=p/i*r,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(p/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){const _=(i+1)*d+p-1,g=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,x=(i+1)*d+p;o.push(_,g,x),o.push(g,m,x)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ki(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Tr extends St{constructor(e=new qu(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new Ee;let u=new L;const h=[],f=[],d=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function _(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),x(),m()}function g(M){u=e.getPointAt(M/t,u);const v=o.normals[M],E=o.binormals[M];for(let y=0;y<=i;y++){const w=y/i*Math.PI*2,R=Math.sin(w),S=-Math.cos(w);c.x=S*v.x+R*E.x,c.y=S*v.y+R*E.y,c.z=S*v.z+R*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let v=1;v<=i;v++){const E=(i+1)*(M-1)+(v-1),y=(i+1)*M+(v-1),w=(i+1)*M+v,R=(i+1)*(M-1)+v;p.push(E,y,R),p.push(y,w,R)}}function x(){for(let M=0;M<=t;M++)for(let v=0;v<=i;v++)l.x=M/t,l.y=v/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Tr(new Vp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class xt extends hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gn extends xt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Gp extends hn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ie(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class To extends hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wp extends hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Xp extends hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function io(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function qp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function jp(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function uh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function ju(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Ar{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Yp extends Ar{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ys,endingEnd:ys}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ms:r=e,a=2*t-n;break;case Mo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ms:o=e,c=2*n-t;break;case Mo:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),_=p*p,g=_*p,m=-f*g+2*f*_-f*p,x=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let E=0;E!==a;++E)r[E]=m*o[u+E]+x*o[l+E]+M*o[c+E]+v*o[h+E];return r}}class Yu extends Ar{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}}class Kp extends Ar{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ln{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=io(t,this.TimeBufferType),this.values=io(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:io(e.times,Array),values:io(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mr:t=this.InterpolantFactoryMethodDiscrete;break;case gr:t=this.InterpolantFactoryMethodLinear;break;case qo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mr;case this.InterpolantFactoryMethodLinear:return gr;case this.InterpolantFactoryMethodSmooth:return qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&qp(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qo,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){const _=t[h+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=gr;class Us extends Ln{constructor(e,t,n){super(e,t,n)}}Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=mr;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;class Ku extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}Ku.prototype.ValueTypeName="color";class Ds extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}Ds.prototype.ValueTypeName="number";class Zp extends Ar{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)Ft.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Xi extends Ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Zp(this.times,this.values,this.getValueSize(),e)}}Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;class Fs extends Ln{constructor(e,t,n){super(e,t,n)}}Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=mr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class qi extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}qi.prototype.ValueTypeName="vector";class Ao{constructor(e="",t=-1,n=[],i=Jc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Jp(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Ln.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=jp(c);c=uh(c,1,u),l=uh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ds(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=i[h];f||(i[h]=f=[]),f.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,p,_){if(d.length!==0){const g=[],m=[];ju(d,g,m,p),g.length!==0&&_.push(new h(f,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let _=0;_<f[p].morphTargets.length;_++)d[f[p].morphTargets[_]]=-1;for(const _ in d){const g=[],m=[];for(let x=0;x!==f[p].morphTargets.length;++x){const M=f[p];g.push(M.time),m.push(M.morphTarget===_?1:0)}i.push(new Ds(".morphTargetInfluence["+_+"]",g,m))}c=d.length*o}else{const d=".bones["+t[h].name+"]";n(qi,d+".position",f,"pos",i),n(Xi,d+".quaternion",f,"rot",i),n(qi,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function $p(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ds;case"vector":case"vector2":case"vector3":case"vector4":return qi;case"color":return Ku;case"quaternion":return Xi;case"bool":case"boolean":return Us;case"string":return Fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Jp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=$p(s.type);if(s.times===void 0){const t=[],n=[];ju(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ei={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Qp{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const e0=new Qp;class Os{constructor(e){this.manager=e!==void 0?e:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Os.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zn={};class t0 extends Error{constructor(e,t){super(e),this.response=t}}class Zu extends Os{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ei.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Zn[e]!==void 0){Zn[e].push({onLoad:t,onProgress:n,onError:i});return}Zn[e]=[],Zn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Zn[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const g=new ReadableStream({start(m){x();function x(){h.read().then(({done:M,value:v})=>{if(M)m.close();else{_+=v.byteLength;const E=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let y=0,w=u.length;y<w;y++){const R=u[y];R.onProgress&&R.onProgress(E)}m.enqueue(v),x()}},M=>{m.error(M)})}}});return new Response(g)}else throw new t0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{ei.add(`file:${e}`,l);const u=Zn[e];delete Zn[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=Zn[e];if(u===void 0)throw this.manager.itemError(e),l;delete Zn[e];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ms=new WeakMap;class n0 extends Os{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ei.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=ms.get(o);h===void 0&&(h=[],ms.set(o,h)),h.push({onLoad:t,onError:i})}return o}const a=_r("img");function c(){u(),t&&t(this);const h=ms.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}ms.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),ei.remove(`image:${e}`);const f=ms.get(this)||[];for(let d=0;d<f.length;d++){const p=f[d];p.onError&&p.onError(h)}ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ei.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class i0 extends Os{constructor(e){super(e)}load(e,t,n,i){const r=new Pt,o=new n0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Ho extends at{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class s0 extends Ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ba=new qe,fh=new L,dh=new L;class al{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;fh.setFromMatrixPosition(e.matrixWorld),t.position.copy(fh),dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dh),t.updateMatrixWorld(),ba.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ba,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class r0 extends al{constructor(){super(new qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Is*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class o0 extends Ho{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new r0}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ph=new qe,$s=new L,Sa=new L;class a0 extends al{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$s.setFromMatrixPosition(e.matrixWorld),n.position.copy($s),Sa.copy(n.position),Sa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sa),n.updateMatrixWorld(),i.makeTranslation(-$s.x,-$s.y,-$s.z),ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph,n.coordinateSystem,n.reversedDepth)}}class $u extends Ho{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new a0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class cl extends Du{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class c0 extends al{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Dc extends Ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new c0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ar{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Ea=new WeakMap;class l0 extends Os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ei.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Ea.has(o)===!0)i&&i(Ea.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ei.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ea.set(c,l),ei.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ei.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class h0 extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class u0{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Ft.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;Ft.multiplyQuaternionsFlat(e,o,e,t,e,n),Ft.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const ll="\\[\\]\\.:\\/",f0=new RegExp("["+ll+"]","g"),hl="[^"+ll+"]",d0="[^"+ll.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",hl),m0=/(WCOD+)?/.source.replace("WCOD",d0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hl),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hl),x0=new RegExp("^"+p0+m0+g0+_0+"$"),v0=["material","materials","bones","map"];class y0{constructor(e,t,n){const i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class lt{constructor(e,t,n){this.path=t,this.parsedPath=n||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new lt.Composite(e,t,n):new lt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f0,"")}static parseTrackName(e){const t=x0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);v0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=lt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=y0;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class M0{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:ys,endingEnd:ys};for(let l=0;l!==o;++l){const u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=md,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case _d:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case Jc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===gd;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===pd){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=Ms,i.endingEnd=Ms):(e?i.endingStart=this.zeroSlopeAtStart?Ms:ys:i.endingStart=Mo,t?i.endingEnd=this.zeroSlopeAtEnd?Ms:ys:i.endingEnd=Mo)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const b0=new Float32Array(1);class S0 extends wi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const f=i[h],d=f.name;let p=u[d];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}const _=t&&t._propertyBindings[h].binding.parsedPath;p=new u0(lt.create(n,d,_),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Yu(new Float32Array(2),new Float32Array(2),1,b0),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?Ao.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Jc),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const u=new M0(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Ao.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class mh{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class E0 extends wi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function gh(s,e,t,n){const i=w0(n);switch(t){case Mu:return s*e;case Er:return s*e/i.components*i.byteLength;case Kc:return s*e/i.components*i.byteLength;case Su:return s*e*2/i.components*i.byteLength;case Zc:return s*e*2/i.components*i.byteLength;case bu:return s*e*3/i.components*i.byteLength;case vn:return s*e*4/i.components*i.byteLength;case $c:return s*e*4/i.components*i.byteLength;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ic:case rc:return Math.max(s,16)*Math.max(e,8)/4;case nc:case sc:return Math.max(s,8)*Math.max(e,8)/2;case oc:case ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case dc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case pc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case mc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case gc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case vc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case yc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Mc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Sc:case Ec:case wc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Tc:case Ac:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Rc:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w0(s){switch(s){case Hn:case _u:return{byteLength:1,components:1};case ur:case xu:case Sr:return{byteLength:2,components:1};case jc:case Yc:return{byteLength:2,components:4};case Gi:case qc:case Cn:return{byteLength:4,components:1};case vu:case yu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ju(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function T0(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){const p=h[f],_=h[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){const _=h[d];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var A0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z0=`#ifdef USE_IRIDESCENCE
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
#endif`,H0=`#ifdef USE_BUMPMAP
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J0=`vec3 transformedNormal = objectNormal;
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
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,em=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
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
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#endif`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Em=`PhysicalMaterial material;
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
#endif`,wm=`struct PhysicalMaterial {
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
}`,Tm=`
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
#endif`,Am=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fm=`#if defined( USE_POINTS_UV )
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
#endif`,Om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Km=`#ifdef USE_NORMALMAP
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
#endif`,Zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ug=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Yg=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,Qg=`#define TOON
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
}`,e_=`uniform float size;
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
}`,t_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 color;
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
}`,s_=`uniform float rotation;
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
}`,r_=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:A0,alphahash_pars_fragment:R0,alphamap_fragment:C0,alphamap_pars_fragment:P0,alphatest_fragment:I0,alphatest_pars_fragment:L0,aomap_fragment:D0,aomap_pars_fragment:N0,batching_pars_vertex:U0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:k0,iridescence_fragment:z0,bumpmap_pars_fragment:H0,clipping_planes_fragment:V0,clipping_planes_pars_fragment:G0,clipping_planes_pars_vertex:W0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:j0,color_pars_vertex:Y0,color_vertex:K0,common:Z0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:J0,displacementmap_pars_vertex:Q0,displacementmap_vertex:em,emissivemap_fragment:tm,emissivemap_pars_fragment:nm,colorspace_fragment:im,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:om,envmap_pars_fragment:am,envmap_pars_vertex:cm,envmap_physical_pars_fragment:vm,envmap_vertex:lm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:fm,fog_pars_fragment:dm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:_m,lights_pars_begin:xm,lights_toon_fragment:ym,lights_toon_pars_fragment:Mm,lights_phong_fragment:bm,lights_phong_pars_fragment:Sm,lights_physical_fragment:Em,lights_physical_pars_fragment:wm,lights_fragment_begin:Tm,lights_fragment_maps:Am,lights_fragment_end:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Im,logdepthbuf_vertex:Lm,map_fragment:Dm,map_pars_fragment:Nm,map_particle_fragment:Um,map_particle_pars_fragment:Fm,metalnessmap_fragment:Om,metalnessmap_pars_fragment:Bm,morphinstance_vertex:km,morphcolor_vertex:zm,morphnormal_vertex:Hm,morphtarget_pars_vertex:Vm,morphtarget_vertex:Gm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:qm,normal_pars_vertex:jm,normal_vertex:Ym,normalmap_pars_fragment:Km,clearcoat_normal_fragment_begin:Zm,clearcoat_normal_fragment_maps:$m,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Qm,opaque_fragment:eg,packing:tg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:sg,dithering_pars_fragment:rg,roughnessmap_fragment:og,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:lg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:fg,skinning_pars_vertex:dg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:_g,tonemapping_fragment:xg,tonemapping_pars_fragment:vg,transmission_fragment:yg,transmission_pars_fragment:Mg,uv_pars_fragment:bg,uv_pars_vertex:Sg,uv_vertex:Eg,worldpos_vertex:wg,background_vert:Tg,background_frag:Ag,backgroundCube_vert:Rg,backgroundCube_frag:Cg,cube_vert:Pg,cube_frag:Ig,depth_vert:Lg,depth_frag:Dg,distanceRGBA_vert:Ng,distanceRGBA_frag:Ug,equirect_vert:Fg,equirect_frag:Og,linedashed_vert:Bg,linedashed_frag:kg,meshbasic_vert:zg,meshbasic_frag:Hg,meshlambert_vert:Vg,meshlambert_frag:Gg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:qg,meshnormal_frag:jg,meshphong_vert:Yg,meshphong_frag:Kg,meshphysical_vert:Zg,meshphysical_frag:$g,meshtoon_vert:Jg,meshtoon_frag:Qg,points_vert:e_,points_frag:t_,shadow_vert:n_,shadow_frag:i_,sprite_vert:s_,sprite_frag:r_},Pe={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Bn={basic:{uniforms:Gt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Gt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Gt([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Gt([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Gt([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Gt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Gt([Pe.points,Pe.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Gt([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Gt([Pe.common,Pe.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Gt([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Gt([Pe.sprite,Pe.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Gt([Pe.common,Pe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Gt([Pe.lights,Pe.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Bn.physical={uniforms:Gt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const so={r:0,b:0,g:0},Li=new yn,o_=new qe;function a_(s,e,t,n,i,r,o){const a=new Ie(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function p(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1;const E=p(M);E===null?m(a,c):E&&E.isColor&&(m(E,1),v=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,v){const E=p(v);E&&(E.isCubeTexture||E.mapping===Uo)?(u===void 0&&(u=new Xe(new Tt(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:Ls(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Li.copy(v.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(o_.makeRotationFromEuler(Li)),u.material.toneMapped=et.getTransfer(E.colorSpace)!==dt,(h!==E||f!==E.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Xe(new en(2,2),new Mn({name:"BackgroundMaterial",uniforms:Ls(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=et.getTransfer(E.colorSpace)!==dt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=E,f=E.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,v){M.getRGB(so,Lu(s)),n.buffers.color.setClear(so.r,so.g,so.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:_,addToRenderList:g,dispose:x}}function c_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(b,A,D,O,G){let B=!1;const U=h(O,D,A);r!==U&&(r=U,l(r.object)),B=d(b,O,D,G),B&&p(b,O,D,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(b,A,D,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,A,D){const O=D.wireframe===!0;let G=n[b.id];G===void 0&&(G={},n[b.id]=G);let B=G[A.id];B===void 0&&(B={},G[A.id]=B);let U=B[O];return U===void 0&&(U=f(c()),B[O]=U),U}function f(b){const A=[],D=[],O=[];for(let G=0;G<t;G++)A[G]=0,D[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:O,object:b,attributes:{},index:null}}function d(b,A,D,O){const G=r.attributes,B=A.attributes;let U=0;const K=D.getAttributes();for(const I in K)if(K[I].location>=0){const F=G[I];let q=B[I];if(q===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),F===void 0||F.attribute!==q||q&&F.data!==q.data)return!0;U++}return r.attributesNum!==U||r.index!==O}function p(b,A,D,O){const G={},B=A.attributes;let U=0;const K=D.getAttributes();for(const I in K)if(K[I].location>=0){let F=B[I];F===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(F=b.instanceColor));const q={};q.attribute=F,F&&F.data&&(q.data=F.data),G[I]=q,U++}r.attributes=G,r.attributesNum=U,r.index=O}function _(){const b=r.newAttributes;for(let A=0,D=b.length;A<D;A++)b[A]=0}function g(b){m(b,0)}function m(b,A){const D=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;D[b]=1,O[b]===0&&(s.enableVertexAttribArray(b),O[b]=1),G[b]!==A&&(s.vertexAttribDivisor(b,A),G[b]=A)}function x(){const b=r.newAttributes,A=r.enabledAttributes;for(let D=0,O=A.length;D<O;D++)A[D]!==b[D]&&(s.disableVertexAttribArray(D),A[D]=0)}function M(b,A,D,O,G,B,U){U===!0?s.vertexAttribIPointer(b,A,D,G,B):s.vertexAttribPointer(b,A,D,O,G,B)}function v(b,A,D,O){_();const G=O.attributes,B=D.getAttributes(),U=A.defaultAttributeValues;for(const K in B){const I=B[K];if(I.location>=0){let J=G[K];if(J===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){const F=J.normalized,q=J.itemSize,z=e.get(J);if(z===void 0)continue;const te=z.buffer,oe=z.type,fe=z.bytesPerElement,$=oe===s.INT||oe===s.UNSIGNED_INT||J.gpuType===qc;if(J.isInterleavedBufferAttribute){const k=J.data,de=k.stride,ce=J.offset;if(k.isInstancedInterleavedBuffer){for(let j=0;j<I.locationSize;j++)m(I.location+j,k.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let j=0;j<I.locationSize;j++)g(I.location+j);s.bindBuffer(s.ARRAY_BUFFER,te);for(let j=0;j<I.locationSize;j++)M(I.location+j,q/I.locationSize,oe,F,de*fe,(ce+q/I.locationSize*j)*fe,$)}else{if(J.isInstancedBufferAttribute){for(let k=0;k<I.locationSize;k++)m(I.location+k,J.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let k=0;k<I.locationSize;k++)g(I.location+k);s.bindBuffer(s.ARRAY_BUFFER,te);for(let k=0;k<I.locationSize;k++)M(I.location+k,q/I.locationSize,oe,F,q*fe,q/I.locationSize*k*fe,$)}}else if(U!==void 0){const F=U[K];if(F!==void 0)switch(F.length){case 2:s.vertexAttrib2fv(I.location,F);break;case 3:s.vertexAttrib3fv(I.location,F);break;case 4:s.vertexAttrib4fv(I.location,F);break;default:s.vertexAttrib1fv(I.location,F)}}}}x()}function E(){R();for(const b in n){const A=n[b];for(const D in A){const O=A[D];for(const G in O)u(O[G].object),delete O[G];delete A[D]}delete n[b]}}function y(b){if(n[b.id]===void 0)return;const A=n[b.id];for(const D in A){const O=A[D];for(const G in O)u(O[G].object),delete O[G];delete A[D]}delete n[b.id]}function w(b){for(const A in n){const D=n[A];if(D[b.id]===void 0)continue;const O=D[b.id];for(const G in O)u(O[G].object),delete O[G];delete D[b.id]}}function R(){S(),o=!0,r!==i&&(r=i,l(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function l_(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_]*f[_];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function h_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(w){return!(w!==vn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const R=w===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Hn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Cn&&!R)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:E,maxSamples:y}}function u_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new _i,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const p=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?u(null):l();else{const x=r?0:n,M=x*4;let v=m.clippingState||null;c.value=v,v=u(p,f,M,d);for(let E=0;E!==M;++E)v[E]=t[E];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,p!==!0||g===null){const m=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function f_(s){let e=new WeakMap;function t(o,a){return a===ec?o.mapping=Cs:a===tc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ec||a===tc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new gp(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const bs=4,_h=[.125,.215,.35,.446,.526,.582],zi=20,wa=new cl,xh=new Ie;let Ta=null,Aa=0,Ra=0,Ca=!1;const Oi=(1+Math.sqrt(5))/2,gs=1/Oi,vh=[new L(-Oi,gs,0),new L(Oi,gs,0),new L(-gs,0,Oi),new L(gs,0,Oi),new L(0,Oi,-gs),new L(0,Oi,gs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],d_=new L;class yh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=d_}=r;Ta=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ta,Aa,Ra),this._renderer.xr.enabled=Ca,e.scissorTest=!1,ro(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ta=this._renderer.getRenderTarget(),Aa=this._renderer.getActiveCubeFace(),Ra=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Jt,minFilter:Jt,generateMipmaps:!1,type:Sr,format:vn,colorSpace:Yt,depthBuffer:!1},i=Mh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p_(r)),this._blurMaterial=m_(r,e,t)}return i}_compileMaterial(e){const t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,wa)}_sceneToCubeUV(e,t,n,i,r){const c=new qt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(xh),h.toneMapping=bi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const _=new Qt({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new Xe(new Tt,_);let m=!1;const x=e.background;x?x.isColor&&(_.color.copy(x),e.background=null,m=!0):(_.color.copy(xh),m=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):v===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));const E=this._cubeSize;ro(i,v*E,M>2?E:0,E,E),h.setRenderTarget(i),m&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Cs||e.mapping===Ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;ro(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,wa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vh[(i-r-1)%vh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Xe(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*zi-1),_=r/p,g=isFinite(r)?1+Math.floor(u*_):zi;g>zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${zi}`);const m=[];let x=0;for(let w=0;w<zi;++w){const R=w/_,S=Math.exp(-R*R/2);m.push(S),w===0?x+=S:w<g&&(x+=2*S)}for(let w=0;w<m.length;w++)m[w]=m[w]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=p,f.mipInt.value=M-n;const v=this._sizeLods[i],E=3*v*(i>M-bs?i-M+bs:0),y=4*(this._cubeSize-v);ro(t,E,y,3*v,2*v),c.setRenderTarget(t),c.render(h,wa)}}function p_(s){const e=[],t=[],n=[];let i=s;const r=s-bs+1+_h.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-bs?c=_h[o-s+bs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,_=3,g=2,m=1,x=new Float32Array(_*p*d),M=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let y=0;y<d;y++){const w=y%3*2/3-1,R=y>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];x.set(S,_*p*y),M.set(f,g*p*y);const b=[y,y,y,y,y,y];v.set(b,m*p*y)}const E=new St;E.setAttribute("position",new At(x,_)),E.setAttribute("uv",new At(M,g)),E.setAttribute("faceIndex",new At(v,m)),e.push(E),i>bs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mh(s,e,t){const n=new Wi(s,e,t);return n.texture.mapping=Uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function m_(s,e,t){const n=new Float32Array(zi),i=new L(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function bh(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Sh(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function ul(){return`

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
	`}function g_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ec||c===tc,u=c===Cs||c===Ps;if(l||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new yh(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new yh(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function __(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function x_(s,e,t,n){const i={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete i[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const d in f)e.update(f[d],s.ARRAY_BUFFER)}function l(h){const f=[],d=h.index,p=h.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let M=0,v=x.length;M<v;M+=3){const E=x[M+0],y=x[M+1],w=x[M+2];f.push(E,y,y,w,w,E)}}else if(p!==void 0){const x=p.array;_=p.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const E=M+0,y=M+1,w=M+2;f.push(E,y,y,w,w,E)}}else return;const g=new(Tu(f)?Iu:Pu)(f,1);g.version=_;const m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function v_(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(s.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function h(f,d,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let m=0;for(let x=0;x<p;x++)m+=d[x]*_[x];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function y_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function M_(s,e,t){const n=new WeakMap,i=new ot;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const y=new Float32Array(v*E*4*h),w=new Au(y,v,E,h);w.type=Cn,w.needsUpdate=!0;const R=M*4;for(let b=0;b<h;b++){const A=g[b],D=m[b],O=x[b],G=v*E*4*b;for(let B=0;B<A.count;B++){const U=B*R;d===!0&&(i.fromBufferAttribute(A,B),y[G+U+0]=i.x,y[G+U+1]=i.y,y[G+U+2]=i.z,y[G+U+3]=0),p===!0&&(i.fromBufferAttribute(D,B),y[G+U+4]=i.x,y[G+U+5]=i.y,y[G+U+6]=i.z,y[G+U+7]=0),_===!0&&(i.fromBufferAttribute(O,B),y[G+U+8]=i.x,y[G+U+9]=i.y,y[G+U+10]=i.z,y[G+U+11]=O.itemSize===4?i.w:1)}}f={count:h,texture:w,size:new Ee(v,E)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function b_(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Qu=new Pt,Eh=new Vu(1,1),ef=new Au,tf=new Qd,nf=new Nu,wh=[],Th=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function Bs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=wh[i];if(r===void 0&&(r=new Float32Array(i),wh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Lt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Vo(s,e){let t=Th[e];t===void 0&&(t=new Int32Array(e),Th[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function S_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function E_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function w_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function T_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function A_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Ch.set(n),s.uniformMatrix2fv(this.addr,!1,Ch),Dt(t,n)}}function R_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Rh.set(n),s.uniformMatrix3fv(this.addr,!1,Rh),Dt(t,n)}}function C_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Ah.set(n),s.uniformMatrix4fv(this.addr,!1,Ah),Dt(t,n)}}function P_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function I_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function L_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function D_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function N_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function U_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function F_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function O_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function B_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Eh.compareFunction=wu,r=Eh):r=Qu,t.setTexture2D(e||r,i)}function k_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||tf,i)}function z_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||nf,i)}function H_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ef,i)}function V_(s){switch(s){case 5126:return S_;case 35664:return E_;case 35665:return w_;case 35666:return T_;case 35674:return A_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return F_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return H_}}function G_(s,e){s.uniform1fv(this.addr,e)}function W_(s,e){const t=Bs(e,this.size,2);s.uniform2fv(this.addr,t)}function X_(s,e){const t=Bs(e,this.size,3);s.uniform3fv(this.addr,t)}function q_(s,e){const t=Bs(e,this.size,4);s.uniform4fv(this.addr,t)}function j_(s,e){const t=Bs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Y_(s,e){const t=Bs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function K_(s,e){const t=Bs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Z_(s,e){s.uniform1iv(this.addr,e)}function $_(s,e){s.uniform2iv(this.addr,e)}function J_(s,e){s.uniform3iv(this.addr,e)}function Q_(s,e){s.uniform4iv(this.addr,e)}function e1(s,e){s.uniform1uiv(this.addr,e)}function t1(s,e){s.uniform2uiv(this.addr,e)}function n1(s,e){s.uniform3uiv(this.addr,e)}function i1(s,e){s.uniform4uiv(this.addr,e)}function s1(s,e,t){const n=this.cache,i=e.length,r=Vo(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Qu,r[o])}function r1(s,e,t){const n=this.cache,i=e.length,r=Vo(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||tf,r[o])}function o1(s,e,t){const n=this.cache,i=e.length,r=Vo(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||nf,r[o])}function a1(s,e,t){const n=this.cache,i=e.length,r=Vo(t,i);Lt(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||ef,r[o])}function c1(s){switch(s){case 5126:return G_;case 35664:return W_;case 35665:return X_;case 35666:return q_;case 35674:return j_;case 35675:return Y_;case 35676:return K_;case 5124:case 35670:return Z_;case 35667:case 35671:return $_;case 35668:case 35672:return J_;case 35669:case 35673:return Q_;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return a1}}class l1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V_(t.type)}}class h1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c1(t.type)}}class u1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Pa=/(\w+)(\])?(\[|\.)?/g;function Ph(s,e){s.seq.push(e),s.map[e.id]=e}function f1(s,e,t){const n=s.name,i=n.length;for(Pa.lastIndex=0;;){const r=Pa.exec(n),o=Pa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ph(t,l===void 0?new l1(a,s,e):new h1(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new u1(a),Ph(t,h)),t=h}}}class go{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);f1(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Ih(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const d1=37297;let p1=0;function m1(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Lh=new Ke;function g1(s){et._getMatrix(Lh,et.workingColorSpace,s);const e=`mat3( ${Lh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case bo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Dh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+m1(s.getShaderSource(e),a)}else return r}function _1(s,e){const t=g1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x1(s,e){let t;switch(e){case od:t="Linear";break;case ad:t="Reinhard";break;case cd:t="Cineon";break;case ld:t="ACESFilmic";break;case ud:t="AgX";break;case fd:t="Neutral";break;case hd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oo=new L;function v1(){et.getLuminanceCoefficients(oo);const s=oo.x.toFixed(4),e=oo.y.toFixed(4),t=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function M1(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b1(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function nr(s){return s!==""}function Nh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(s){return s.replace(S1,w1)}const E1=new Map;function w1(s,e){let t=Ze[e];if(t===void 0){const n=E1.get(e);if(n!==void 0)t=Ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nc(t)}const T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(s){return s.replace(T1,A1)}function A1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Oh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function R1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Wc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===kf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Jn&&(e="SHADOWMAP_TYPE_VSM"),e}function C1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Cs:case Ps:e="ENVMAP_TYPE_CUBE";break;case Uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ps:e="ENVMAP_MODE_REFRACTION";break}return e}function I1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Xc:e="ENVMAP_BLENDING_MULTIPLY";break;case sd:e="ENVMAP_BLENDING_MIX";break;case rd:e="ENVMAP_BLENDING_ADD";break}return e}function L1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function D1(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=R1(t),l=C1(t),u=P1(t),h=I1(t),f=L1(t),d=y1(t),p=M1(r),_=i.createProgram();let g,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(nr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(nr).join(`
`),m.length>0&&(m+=`
`)):(g=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),m=[Oh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==bi?x1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,_1("linearToOutputTexel",t.outputColorSpace),v1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),o=Nc(o),o=Nh(o,t),o=Uh(o,t),a=Nc(a),a=Nh(a,t),a=Uh(a,t),o=Fh(o),a=Fh(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=x+g+o,v=x+m+a,E=Ih(i,i.VERTEX_SHADER,M),y=Ih(i,i.FRAGMENT_SHADER,v);i.attachShader(_,E),i.attachShader(_,y),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function w(A){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(E)||"",G=i.getShaderInfoLog(y)||"",B=D.trim(),U=O.trim(),K=G.trim();let I=!0,J=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(I=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,y);else{const F=Dh(i,E,"vertex"),q=Dh(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+F+`
`+q)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||K==="")&&(J=!1);J&&(A.diagnostics={runnable:I,programLog:B,vertexShader:{log:U,prefix:g},fragmentShader:{log:K,prefix:m}})}i.deleteShader(E),i.deleteShader(y),R=new go(i,_),S=b1(i,_)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,d1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=y,this}let N1=0;class U1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new F1(e),t.set(e,n)),n}}class F1{constructor(e){this.id=N1++,this.code=e,this.usedTimes=0}}function O1(s,e,t,n,i,r,o){const a=new Ru,c=new U1,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,b,A,D,O){const G=D.fog,B=O.geometry,U=S.isMeshStandardMaterial?D.environment:null,K=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),I=K&&K.mapping===Uo?K.image.height:null,J=p[S.type];S.precision!==null&&(d=i.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const F=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,q=F!==void 0?F.length:0;let z=0;B.morphAttributes.position!==void 0&&(z=1),B.morphAttributes.normal!==void 0&&(z=2),B.morphAttributes.color!==void 0&&(z=3);let te,oe,fe,$;if(J){const ct=Bn[J];te=ct.vertexShader,oe=ct.fragmentShader}else te=S.vertexShader,oe=S.fragmentShader,c.update(S),fe=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);const k=s.getRenderTarget(),de=s.state.buffers.depth.getReversed(),ce=O.isInstancedMesh===!0,j=O.isBatchedMesh===!0,ae=!!S.map,Te=!!S.matcap,N=!!K,pe=!!S.aoMap,ve=!!S.lightMap,ye=!!S.bumpMap,Ae=!!S.normalMap,rt=!!S.displacementMap,Z=!!S.emissiveMap,W=!!S.metalnessMap,le=!!S.roughnessMap,Ce=S.anisotropy>0,P=S.clearcoat>0,T=S.dispersion>0,V=S.iridescence>0,Q=S.sheen>0,se=S.transmission>0,ee=Ce&&!!S.anisotropyMap,Le=P&&!!S.clearcoatMap,me=P&&!!S.clearcoatNormalMap,Re=P&&!!S.clearcoatRoughnessMap,re=V&&!!S.iridescenceMap,he=V&&!!S.iridescenceThicknessMap,we=Q&&!!S.sheenColorMap,Be=Q&&!!S.sheenRoughnessMap,Me=!!S.specularMap,Se=!!S.specularColorMap,We=!!S.specularIntensityMap,H=se&&!!S.transmissionMap,ge=se&&!!S.thicknessMap,be=!!S.gradientMap,Ne=!!S.alphaMap,_e=S.alphaTest>0,ue=!!S.alphaHash,Oe=!!S.extensions;let je=bi;S.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(je=s.toneMapping);const gt={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:oe,defines:S.defines,customVertexShaderID:fe,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:j,batchingColor:j&&O._colorsTexture!==null,instancing:ce,instancingColor:ce&&O.instanceColor!==null,instancingMorph:ce&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:k===null?s.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Yt,alphaToCoverage:!!S.alphaToCoverage,map:ae,matcap:Te,envMap:N,envMapMode:N&&K.mapping,envMapCubeUVHeight:I,aoMap:pe,lightMap:ve,bumpMap:ye,normalMap:Ae,displacementMap:f&&rt,emissiveMap:Z,normalMapObjectSpace:Ae&&S.normalMapType===Md,normalMapTangentSpace:Ae&&S.normalMapType===Fo,metalnessMap:W,roughnessMap:le,anisotropy:Ce,anisotropyMap:ee,clearcoat:P,clearcoatMap:Le,clearcoatNormalMap:me,clearcoatRoughnessMap:Re,dispersion:T,iridescence:V,iridescenceMap:re,iridescenceThicknessMap:he,sheen:Q,sheenColorMap:we,sheenRoughnessMap:Be,specularMap:Me,specularColorMap:Se,specularIntensityMap:We,transmission:se,transmissionMap:H,thicknessMap:ge,gradientMap:be,opaque:S.transparent===!1&&S.blending===ws&&S.alphaToCoverage===!1,alphaMap:Ne,alphaTest:_e,alphaHash:ue,combine:S.combine,mapUv:ae&&_(S.map.channel),aoMapUv:pe&&_(S.aoMap.channel),lightMapUv:ve&&_(S.lightMap.channel),bumpMapUv:ye&&_(S.bumpMap.channel),normalMapUv:Ae&&_(S.normalMap.channel),displacementMapUv:rt&&_(S.displacementMap.channel),emissiveMapUv:Z&&_(S.emissiveMap.channel),metalnessMapUv:W&&_(S.metalnessMap.channel),roughnessMapUv:le&&_(S.roughnessMap.channel),anisotropyMapUv:ee&&_(S.anisotropyMap.channel),clearcoatMapUv:Le&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:me&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Be&&_(S.sheenRoughnessMap.channel),specularMapUv:Me&&_(S.specularMap.channel),specularColorMapUv:Se&&_(S.specularColorMap.channel),specularIntensityMapUv:We&&_(S.specularIntensityMap.channel),transmissionMapUv:H&&_(S.transmissionMap.channel),thicknessMapUv:ge&&_(S.thicknessMap.channel),alphaMapUv:Ne&&_(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ae||Ce),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(ae||Ne),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:O.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:je,decodeVideoTexture:ae&&S.map.isVideoTexture===!0&&et.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:Z&&S.emissiveMap.isVideoTexture===!0&&et.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===$t,flipSided:S.side===kt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function m(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const A in S.defines)b.push(A),b.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(x(b,S),M(b,S),b.push(s.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function x(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const b=p[S.type];let A;if(b){const D=Bn[b];A=fp.clone(D.uniforms)}else A=S.uniforms;return A}function E(S,b){let A;for(let D=0,O=u.length;D<O;D++){const G=u[D];if(G.cacheKey===b){A=G,++A.usedTimes;break}}return A===void 0&&(A=new D1(s,b,S,r),u.push(A)),A}function y(S){if(--S.usedTimes===0){const b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function w(S){c.remove(S)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:w,programs:u,dispose:R}}function B1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function k1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Bh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function kh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,p,_,g){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:_,group:g},s[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=_,m.group=g),e++,m}function a(h,f,d,p,_,g){const m=o(h,f,d,p,_,g);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function c(h,f,d,p,_,g){const m=o(h,f,d,p,_,g);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||k1),n.length>1&&n.sort(f||Bh),i.length>1&&i.sort(f||Bh)}function u(){for(let h=e,f=s.length;h<f;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function z1(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new kh,s.set(n,[o])):i>=r.length?(o=new kh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function H1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function V1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let G1=0;function W1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function X1(s){const e=new H1,t=V1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new qe,o=new qe;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,p=0,_=0,g=0,m=0,x=0,M=0,v=0,E=0,y=0,w=0;l.sort(W1);for(let S=0,b=l.length;S<b;S++){const A=l[S],D=A.color,O=A.intensity,G=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=D.r*O,h+=D.g*O,f+=D.b*O;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],O);w++}else if(A.isDirectionalLight){const U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const K=A.shadow,I=t.get(A);I.shadowIntensity=K.intensity,I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,n.directionalShadow[d]=I,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=A.shadow.matrix,x++}n.directional[d]=U,d++}else if(A.isSpotLight){const U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(D).multiplyScalar(O),U.distance=G,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[_]=U;const K=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,K.updateMatrices(A),A.castShadow&&y++),n.spotLightMatrix[_]=K.matrix,A.castShadow){const I=t.get(A);I.shadowIntensity=K.intensity,I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,n.spotShadow[_]=I,n.spotShadowMap[_]=B,v++}_++}else if(A.isRectAreaLight){const U=e.get(A);U.color.copy(D).multiplyScalar(O),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=U,g++}else if(A.isPointLight){const U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){const K=A.shadow,I=t.get(A);I.shadowIntensity=K.intensity,I.shadowBias=K.bias,I.shadowNormalBias=K.normalBias,I.shadowRadius=K.radius,I.shadowMapSize=K.mapSize,I.shadowCameraNear=K.camera.near,I.shadowCameraFar=K.camera.far,n.pointShadow[p]=I,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=A.shadow.matrix,M++}n.point[p]=U,p++}else if(A.isHemisphereLight){const U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(O),U.groundColor.copy(A.groundColor).multiplyScalar(O),n.hemi[m]=U,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==E||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+E-y,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=w,R.directionalLength=d,R.pointLength=p,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=E,R.numLightProbes=w,n.version=G1++)}function c(l,u){let h=0,f=0,d=0,p=0,_=0;const g=u.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const M=l[m];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),h++}else if(M.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(M.isRectAreaLight){const v=n.rectArea[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function zh(s){const e=new X1(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function q1(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new zh(s),e.set(i,[a])):r>=o.length?(a=new zh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const j1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Y1=`uniform sampler2D shadow_pass;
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
}`;function K1(s,e,t){let n=new Bo;const i=new Ee,r=new Ee,o=new ot,a=new Wp({depthPacking:yd}),c=new Xp,l={},u=t.maxTextureSize,h={[ii]:kt,[kt]:ii,[$t]:$t},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:j1,fragmentShader:Y1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new St;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Xe(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wc;let m=this.type;this.render=function(y,w,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const S=s.getRenderTarget(),b=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Mi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const O=m!==Jn&&this.type===Jn,G=m===Jn&&this.type!==Jn;for(let B=0,U=y.length;B<U;B++){const K=y[B],I=K.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;i.copy(I.mapSize);const J=I.getFrameExtents();if(i.multiply(J),r.copy(I.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/J.x),i.x=r.x*J.x,I.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/J.y),i.y=r.y*J.y,I.mapSize.y=r.y)),I.map===null||O===!0||G===!0){const q=this.type!==Jn?{minFilter:jt,magFilter:jt}:{};I.map!==null&&I.map.dispose(),I.map=new Wi(i.x,i.y,q),I.map.texture.name=K.name+".shadowMap",I.camera.updateProjectionMatrix()}s.setRenderTarget(I.map),s.clear();const F=I.getViewportCount();for(let q=0;q<F;q++){const z=I.getViewport(q);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),D.viewport(o),I.updateMatrices(K,q),n=I.getFrustum(),v(w,R,I.camera,K,this.type)}I.isPointLightShadow!==!0&&this.type===Jn&&x(I,R),I.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(S,b,A)};function x(y,w){const R=e.update(_);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Wi(i.x,i.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(w,null,R,f,_,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(w,null,R,d,_,null)}function M(y,w,R,S){let b=null;const A=R.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(A!==void 0)b=A;else if(b=R.isPointLight===!0?c:a,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const D=b.uuid,O=w.uuid;let G=l[D];G===void 0&&(G={},l[D]=G);let B=G[O];B===void 0&&(B=b.clone(),G[O]=B,w.addEventListener("dispose",E)),b=B}if(b.visible=w.visible,b.wireframe=w.wireframe,S===Jn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:h[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=s.properties.get(b);D.light=R}return b}function v(y,w,R,S,b){if(y.visible===!1)return;if(y.layers.test(w.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&b===Jn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,y.matrixWorld);const O=e.update(y),G=y.material;if(Array.isArray(G)){const B=O.groups;for(let U=0,K=B.length;U<K;U++){const I=B[U],J=G[I.materialIndex];if(J&&J.visible){const F=M(y,J,S,b);y.onBeforeShadow(s,y,w,R,O,F,I),s.renderBufferDirect(R,null,O,F,y,I),y.onAfterShadow(s,y,w,R,O,F,I)}}}else if(G.visible){const B=M(y,G,S,b);y.onBeforeShadow(s,y,w,R,O,B,null),s.renderBufferDirect(R,null,O,B,y,null),y.onAfterShadow(s,y,w,R,O,B,null)}}const D=y.children;for(let O=0,G=D.length;O<G;O++)v(D[O],w,R,S,b)}function E(y){y.target.removeEventListener("dispose",E);for(const R in l){const S=l[R],b=y.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Z1={[ja]:Ya,[Ka]:Ja,[Za]:Qa,[Rs]:$a,[Ya]:ja,[Ja]:Ka,[Qa]:Za,[$a]:Rs};function $1(s,e){function t(){let H=!1;const ge=new ot;let be=null;const Ne=new ot(0,0,0,0);return{setMask:function(_e){be!==_e&&!H&&(s.colorMask(_e,_e,_e,_e),be=_e)},setLocked:function(_e){H=_e},setClear:function(_e,ue,Oe,je,gt){gt===!0&&(_e*=je,ue*=je,Oe*=je),ge.set(_e,ue,Oe,je),Ne.equals(ge)===!1&&(s.clearColor(_e,ue,Oe,je),Ne.copy(ge))},reset:function(){H=!1,be=null,Ne.set(-1,0,0,0)}}}function n(){let H=!1,ge=!1,be=null,Ne=null,_e=null;return{setReversed:function(ue){if(ge!==ue){const Oe=e.get("EXT_clip_control");ue?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ge=ue;const je=_e;_e=null,this.setClear(je)}},getReversed:function(){return ge},setTest:function(ue){ue?k(s.DEPTH_TEST):de(s.DEPTH_TEST)},setMask:function(ue){be!==ue&&!H&&(s.depthMask(ue),be=ue)},setFunc:function(ue){if(ge&&(ue=Z1[ue]),Ne!==ue){switch(ue){case ja:s.depthFunc(s.NEVER);break;case Ya:s.depthFunc(s.ALWAYS);break;case Ka:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case Za:s.depthFunc(s.EQUAL);break;case $a:s.depthFunc(s.GEQUAL);break;case Ja:s.depthFunc(s.GREATER);break;case Qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ne=ue}},setLocked:function(ue){H=ue},setClear:function(ue){_e!==ue&&(ge&&(ue=1-ue),s.clearDepth(ue),_e=ue)},reset:function(){H=!1,be=null,Ne=null,_e=null,ge=!1}}}function i(){let H=!1,ge=null,be=null,Ne=null,_e=null,ue=null,Oe=null,je=null,gt=null;return{setTest:function(ct){H||(ct?k(s.STENCIL_TEST):de(s.STENCIL_TEST))},setMask:function(ct){ge!==ct&&!H&&(s.stencilMask(ct),ge=ct)},setFunc:function(ct,Wn,Dn){(be!==ct||Ne!==Wn||_e!==Dn)&&(s.stencilFunc(ct,Wn,Dn),be=ct,Ne=Wn,_e=Dn)},setOp:function(ct,Wn,Dn){(ue!==ct||Oe!==Wn||je!==Dn)&&(s.stencilOp(ct,Wn,Dn),ue=ct,Oe=Wn,je=Dn)},setLocked:function(ct){H=ct},setClear:function(ct){gt!==ct&&(s.clearStencil(ct),gt=ct)},reset:function(){H=!1,ge=null,be=null,Ne=null,_e=null,ue=null,Oe=null,je=null,gt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,x=null,M=null,v=null,E=null,y=null,w=new Ie(0,0,0),R=0,S=!1,b=null,A=null,D=null,O=null,G=null;const B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,K=0;const I=s.getParameter(s.VERSION);I.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(I)[1]),U=K>=1):I.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),U=K>=2);let J=null,F={};const q=s.getParameter(s.SCISSOR_BOX),z=s.getParameter(s.VIEWPORT),te=new ot().fromArray(q),oe=new ot().fromArray(z);function fe(H,ge,be,Ne){const _e=new Uint8Array(4),ue=s.createTexture();s.bindTexture(H,ue),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Oe=0;Oe<be;Oe++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,Ne,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(ge+Oe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return ue}const $={};$[s.TEXTURE_2D]=fe(s.TEXTURE_2D,s.TEXTURE_2D,1),$[s.TEXTURE_CUBE_MAP]=fe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[s.TEXTURE_2D_ARRAY]=fe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),$[s.TEXTURE_3D]=fe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(s.DEPTH_TEST),o.setFunc(Rs),ye(!1),Ae(El),k(s.CULL_FACE),pe(Mi);function k(H){u[H]!==!0&&(s.enable(H),u[H]=!0)}function de(H){u[H]!==!1&&(s.disable(H),u[H]=!1)}function ce(H,ge){return h[H]!==ge?(s.bindFramebuffer(H,ge),h[H]=ge,H===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ge),H===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function j(H,ge){let be=d,Ne=!1;if(H){be=f.get(ge),be===void 0&&(be=[],f.set(ge,be));const _e=H.textures;if(be.length!==_e.length||be[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,Oe=_e.length;ue<Oe;ue++)be[ue]=s.COLOR_ATTACHMENT0+ue;be.length=_e.length,Ne=!0}}else be[0]!==s.BACK&&(be[0]=s.BACK,Ne=!0);Ne&&s.drawBuffers(be)}function ae(H){return p!==H?(s.useProgram(H),p=H,!0):!1}const Te={[ki]:s.FUNC_ADD,[Hf]:s.FUNC_SUBTRACT,[Vf]:s.FUNC_REVERSE_SUBTRACT};Te[Gf]=s.MIN,Te[Wf]=s.MAX;const N={[Xf]:s.ZERO,[qf]:s.ONE,[jf]:s.SRC_COLOR,[Xa]:s.SRC_ALPHA,[Qf]:s.SRC_ALPHA_SATURATE,[$f]:s.DST_COLOR,[Kf]:s.DST_ALPHA,[Yf]:s.ONE_MINUS_SRC_COLOR,[qa]:s.ONE_MINUS_SRC_ALPHA,[Jf]:s.ONE_MINUS_DST_COLOR,[Zf]:s.ONE_MINUS_DST_ALPHA,[ed]:s.CONSTANT_COLOR,[td]:s.ONE_MINUS_CONSTANT_COLOR,[nd]:s.CONSTANT_ALPHA,[id]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(H,ge,be,Ne,_e,ue,Oe,je,gt,ct){if(H===Mi){_===!0&&(de(s.BLEND),_=!1);return}if(_===!1&&(k(s.BLEND),_=!0),H!==zf){if(H!==g||ct!==S){if((m!==ki||v!==ki)&&(s.blendEquation(s.FUNC_ADD),m=ki,v=ki),ct)switch(H){case ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFunc(s.ONE,s.ONE);break;case wl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,M=null,E=null,y=null,w.set(0,0,0),R=0,g=H,S=ct}return}_e=_e||ge,ue=ue||be,Oe=Oe||Ne,(ge!==m||_e!==v)&&(s.blendEquationSeparate(Te[ge],Te[_e]),m=ge,v=_e),(be!==x||Ne!==M||ue!==E||Oe!==y)&&(s.blendFuncSeparate(N[be],N[Ne],N[ue],N[Oe]),x=be,M=Ne,E=ue,y=Oe),(je.equals(w)===!1||gt!==R)&&(s.blendColor(je.r,je.g,je.b,gt),w.copy(je),R=gt),g=H,S=!1}function ve(H,ge){H.side===$t?de(s.CULL_FACE):k(s.CULL_FACE);let be=H.side===kt;ge&&(be=!be),ye(be),H.blending===ws&&H.transparent===!1?pe(Mi):pe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const Ne=H.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Z(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?k(s.SAMPLE_ALPHA_TO_COVERAGE):de(s.SAMPLE_ALPHA_TO_COVERAGE)}function ye(H){b!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),b=H)}function Ae(H){H!==Of?(k(s.CULL_FACE),H!==A&&(H===El?s.cullFace(s.BACK):H===Bf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):de(s.CULL_FACE),A=H}function rt(H){H!==D&&(U&&s.lineWidth(H),D=H)}function Z(H,ge,be){H?(k(s.POLYGON_OFFSET_FILL),(O!==ge||G!==be)&&(s.polygonOffset(ge,be),O=ge,G=be)):de(s.POLYGON_OFFSET_FILL)}function W(H){H?k(s.SCISSOR_TEST):de(s.SCISSOR_TEST)}function le(H){H===void 0&&(H=s.TEXTURE0+B-1),J!==H&&(s.activeTexture(H),J=H)}function Ce(H,ge,be){be===void 0&&(J===null?be=s.TEXTURE0+B-1:be=J);let Ne=F[be];Ne===void 0&&(Ne={type:void 0,texture:void 0},F[be]=Ne),(Ne.type!==H||Ne.texture!==ge)&&(J!==be&&(s.activeTexture(be),J=be),s.bindTexture(H,ge||$[H]),Ne.type=H,Ne.texture=ge)}function P(){const H=F[J];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{s.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function se(){try{s.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ee(){try{s.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Le(){try{s.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{s.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{s.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{s.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function he(){try{s.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function we(H){te.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),te.copy(H))}function Be(H){oe.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function Me(H,ge){let be=l.get(ge);be===void 0&&(be=new WeakMap,l.set(ge,be));let Ne=be.get(H);Ne===void 0&&(Ne=s.getUniformBlockIndex(ge,H.name),be.set(H,Ne))}function Se(H,ge){const Ne=l.get(ge).get(H);c.get(ge)!==Ne&&(s.uniformBlockBinding(ge,Ne,H.__bindingPointIndex),c.set(ge,Ne))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},J=null,F={},h={},f=new WeakMap,d=[],p=null,_=!1,g=null,m=null,x=null,M=null,v=null,E=null,y=null,w=new Ie(0,0,0),R=0,S=!1,b=null,A=null,D=null,O=null,G=null,te.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:k,disable:de,bindFramebuffer:ce,drawBuffers:j,useProgram:ae,setBlending:pe,setMaterial:ve,setFlipSided:ye,setCullFace:Ae,setLineWidth:rt,setPolygonOffset:Z,setScissorTest:W,activeTexture:le,bindTexture:Ce,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:V,texImage2D:re,texImage3D:he,updateUBOMapping:Me,uniformBlockBinding:Se,texStorage2D:me,texStorage3D:Re,texSubImage2D:Q,texSubImage3D:se,compressedTexSubImage2D:ee,compressedTexSubImage3D:Le,scissor:we,viewport:Be,reset:We}}function J1(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,T){return d?new OffscreenCanvas(P,T):_r("canvas")}function _(P,T,V){let Q=1;const se=Ce(P);if((se.width>V||se.height>V)&&(Q=V/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ee=Math.floor(Q*se.width),Le=Math.floor(Q*se.height);h===void 0&&(h=p(ee,Le));const me=T?p(ee,Le):h;return me.width=ee,me.height=Le,me.getContext("2d").drawImage(P,0,0,ee,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+ee+"x"+Le+")."),me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(P,T,V,Q,se=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ee=T;if(T===s.RED&&(V===s.FLOAT&&(ee=s.R32F),V===s.HALF_FLOAT&&(ee=s.R16F),V===s.UNSIGNED_BYTE&&(ee=s.R8)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.R8UI),V===s.UNSIGNED_SHORT&&(ee=s.R16UI),V===s.UNSIGNED_INT&&(ee=s.R32UI),V===s.BYTE&&(ee=s.R8I),V===s.SHORT&&(ee=s.R16I),V===s.INT&&(ee=s.R32I)),T===s.RG&&(V===s.FLOAT&&(ee=s.RG32F),V===s.HALF_FLOAT&&(ee=s.RG16F),V===s.UNSIGNED_BYTE&&(ee=s.RG8)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RG8UI),V===s.UNSIGNED_SHORT&&(ee=s.RG16UI),V===s.UNSIGNED_INT&&(ee=s.RG32UI),V===s.BYTE&&(ee=s.RG8I),V===s.SHORT&&(ee=s.RG16I),V===s.INT&&(ee=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),V===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),V===s.UNSIGNED_INT&&(ee=s.RGB32UI),V===s.BYTE&&(ee=s.RGB8I),V===s.SHORT&&(ee=s.RGB16I),V===s.INT&&(ee=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),V===s.UNSIGNED_INT&&(ee=s.RGBA32UI),V===s.BYTE&&(ee=s.RGBA8I),V===s.SHORT&&(ee=s.RGBA16I),V===s.INT&&(ee=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),T===s.RGBA){const Le=se?bo:et.getTransfer(Q);V===s.FLOAT&&(ee=s.RGBA32F),V===s.HALF_FLOAT&&(ee=s.RGBA16F),V===s.UNSIGNED_BYTE&&(ee=Le===dt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(P,T){let V;return P?T===null||T===Gi||T===fr?V=s.DEPTH24_STENCIL8:T===Cn?V=s.DEPTH32F_STENCIL8:T===ur&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gi||T===fr?V=s.DEPTH_COMPONENT24:T===Cn?V=s.DEPTH_COMPONENT32F:T===ur&&(V=s.DEPTH_COMPONENT16),V}function E(P,T){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==jt&&P.minFilter!==Jt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function y(P){const T=P.target;T.removeEventListener("dispose",y),R(T),T.isVideoTexture&&u.delete(T)}function w(P){const T=P.target;T.removeEventListener("dispose",w),b(T)}function R(P){const T=n.get(P);if(T.__webglInit===void 0)return;const V=P.source,Q=f.get(V);if(Q){const se=Q[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(P),Object.keys(Q).length===0&&f.delete(V)}n.remove(P)}function S(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const V=P.source,Q=f.get(V);delete Q[T.__cacheKey],o.memory.textures--}function b(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let se=0;se<T.__webglFramebuffer[Q].length;se++)s.deleteFramebuffer(T.__webglFramebuffer[Q][se]);else s.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)s.deleteFramebuffer(T.__webglFramebuffer[Q]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const V=P.textures;for(let Q=0,se=V.length;Q<se;Q++){const ee=n.get(V[Q]);ee.__webglTexture&&(s.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(V[Q])}n.remove(P)}let A=0;function D(){A=0}function O(){const P=A;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),A+=1,P}function G(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function B(P,T){const V=n.get(P);if(P.isVideoTexture&&W(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){const Q=P.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,P,T);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function U(P,T){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){$(V,P,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function K(P,T){const V=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){$(V,P,T);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function I(P,T){const V=n.get(P);if(P.version>0&&V.__version!==P.version){k(V,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}const J={[si]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[yo]:s.MIRRORED_REPEAT},F={[jt]:s.NEAREST,[gu]:s.NEAREST_MIPMAP_NEAREST,[tr]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[ho]:s.LINEAR_MIPMAP_NEAREST,[kn]:s.LINEAR_MIPMAP_LINEAR},q={[bd]:s.NEVER,[Rd]:s.ALWAYS,[Sd]:s.LESS,[wu]:s.LEQUAL,[Ed]:s.EQUAL,[Ad]:s.GEQUAL,[wd]:s.GREATER,[Td]:s.NOTEQUAL};function z(P,T){if(T.type===Cn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Jt||T.magFilter===ho||T.magFilter===tr||T.magFilter===kn||T.minFilter===Jt||T.minFilter===ho||T.minFilter===tr||T.minFilter===kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,J[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,J[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,J[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,F[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,F[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,q[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===jt||T.minFilter!==tr&&T.minFilter!==kn||T.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function te(P,T){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",y));const Q=T.source;let se=f.get(Q);se===void 0&&(se={},f.set(Q,se));const ee=G(T);if(ee!==P.__cacheKey){se[ee]===void 0&&(se[ee]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),se[ee].usedTimes++;const Le=se[P.__cacheKey];Le!==void 0&&(se[P.__cacheKey].usedTimes--,Le.usedTimes===0&&S(T)),P.__cacheKey=ee,P.__webglTexture=se[ee].texture}return V}function oe(P,T,V){return Math.floor(Math.floor(P/V)/T)}function fe(P,T,V,Q){const ee=P.updateRanges;if(ee.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,Q,T.data);else{ee.sort((he,we)=>he.start-we.start);let Le=0;for(let he=1;he<ee.length;he++){const we=ee[Le],Be=ee[he],Me=we.start+we.count,Se=oe(Be.start,T.width,4),We=oe(we.start,T.width,4);Be.start<=Me+1&&Se===We&&oe(Be.start+Be.count-1,T.width,4)===Se?we.count=Math.max(we.count,Be.start+Be.count-we.start):(++Le,ee[Le]=Be)}ee.length=Le+1;const me=s.getParameter(s.UNPACK_ROW_LENGTH),Re=s.getParameter(s.UNPACK_SKIP_PIXELS),re=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let he=0,we=ee.length;he<we;he++){const Be=ee[he],Me=Math.floor(Be.start/4),Se=Math.ceil(Be.count/4),We=Me%T.width,H=Math.floor(Me/T.width),ge=Se,be=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,We),s.pixelStorei(s.UNPACK_SKIP_ROWS,H),t.texSubImage2D(s.TEXTURE_2D,0,We,H,ge,be,V,Q,T.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,me),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Re),s.pixelStorei(s.UNPACK_SKIP_ROWS,re)}}function $(P,T,V){let Q=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=s.TEXTURE_3D);const se=te(P,T),ee=T.source;t.bindTexture(Q,P.__webglTexture,s.TEXTURE0+V);const Le=n.get(ee);if(ee.version!==Le.__version||se===!0){t.activeTexture(s.TEXTURE0+V);const me=et.getPrimaries(et.workingColorSpace),Re=T.colorSpace===xi?null:et.getPrimaries(T.colorSpace),re=T.colorSpace===xi||me===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let he=_(T.image,!1,i.maxTextureSize);he=le(T,he);const we=r.convert(T.format,T.colorSpace),Be=r.convert(T.type);let Me=M(T.internalFormat,we,Be,T.colorSpace,T.isVideoTexture);z(Q,T);let Se;const We=T.mipmaps,H=T.isVideoTexture!==!0,ge=Le.__version===void 0||se===!0,be=ee.dataReady,Ne=E(T,he);if(T.isDepthTexture)Me=v(T.format===pr,T.type),ge&&(H?t.texStorage2D(s.TEXTURE_2D,1,Me,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,Me,he.width,he.height,0,we,Be,null));else if(T.isDataTexture)if(We.length>0){H&&ge&&t.texStorage2D(s.TEXTURE_2D,Ne,Me,We[0].width,We[0].height);for(let _e=0,ue=We.length;_e<ue;_e++)Se=We[_e],H?be&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Se.width,Se.height,we,Be,Se.data):t.texImage2D(s.TEXTURE_2D,_e,Me,Se.width,Se.height,0,we,Be,Se.data);T.generateMipmaps=!1}else H?(ge&&t.texStorage2D(s.TEXTURE_2D,Ne,Me,he.width,he.height),be&&fe(T,he,we,Be)):t.texImage2D(s.TEXTURE_2D,0,Me,he.width,he.height,0,we,Be,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){H&&ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,Me,We[0].width,We[0].height,he.depth);for(let _e=0,ue=We.length;_e<ue;_e++)if(Se=We[_e],T.format!==vn)if(we!==null)if(H){if(be)if(T.layerUpdates.size>0){const Oe=gh(Se.width,Se.height,T.format,T.type);for(const je of T.layerUpdates){const gt=Se.data.subarray(je*Oe/Se.data.BYTES_PER_ELEMENT,(je+1)*Oe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,je,Se.width,Se.height,1,we,gt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Se.width,Se.height,he.depth,we,Se.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,Me,Se.width,Se.height,he.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?be&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,Se.width,Se.height,he.depth,we,Be,Se.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,Me,Se.width,Se.height,he.depth,0,we,Be,Se.data)}else{H&&ge&&t.texStorage2D(s.TEXTURE_2D,Ne,Me,We[0].width,We[0].height);for(let _e=0,ue=We.length;_e<ue;_e++)Se=We[_e],T.format!==vn?we!==null?H?be&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,Se.width,Se.height,we,Se.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,Me,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?be&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Se.width,Se.height,we,Be,Se.data):t.texImage2D(s.TEXTURE_2D,_e,Me,Se.width,Se.height,0,we,Be,Se.data)}else if(T.isDataArrayTexture)if(H){if(ge&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,Me,he.width,he.height,he.depth),be)if(T.layerUpdates.size>0){const _e=gh(he.width,he.height,T.format,T.type);for(const ue of T.layerUpdates){const Oe=he.data.subarray(ue*_e/he.data.BYTES_PER_ELEMENT,(ue+1)*_e/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ue,he.width,he.height,1,we,Be,Oe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,we,Be,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Me,he.width,he.height,he.depth,0,we,Be,he.data);else if(T.isData3DTexture)H?(ge&&t.texStorage3D(s.TEXTURE_3D,Ne,Me,he.width,he.height,he.depth),be&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,we,Be,he.data)):t.texImage3D(s.TEXTURE_3D,0,Me,he.width,he.height,he.depth,0,we,Be,he.data);else if(T.isFramebufferTexture){if(ge)if(H)t.texStorage2D(s.TEXTURE_2D,Ne,Me,he.width,he.height);else{let _e=he.width,ue=he.height;for(let Oe=0;Oe<Ne;Oe++)t.texImage2D(s.TEXTURE_2D,Oe,Me,_e,ue,0,we,Be,null),_e>>=1,ue>>=1}}else if(We.length>0){if(H&&ge){const _e=Ce(We[0]);t.texStorage2D(s.TEXTURE_2D,Ne,Me,_e.width,_e.height)}for(let _e=0,ue=We.length;_e<ue;_e++)Se=We[_e],H?be&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,we,Be,Se):t.texImage2D(s.TEXTURE_2D,_e,Me,we,Be,Se);T.generateMipmaps=!1}else if(H){if(ge){const _e=Ce(he);t.texStorage2D(s.TEXTURE_2D,Ne,Me,_e.width,_e.height)}be&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we,Be,he)}else t.texImage2D(s.TEXTURE_2D,0,Me,we,Be,he);g(T)&&m(Q),Le.__version=ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function k(P,T,V){if(T.image.length!==6)return;const Q=te(P,T),se=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);const ee=n.get(se);if(se.version!==ee.__version||Q===!0){t.activeTexture(s.TEXTURE0+V);const Le=et.getPrimaries(et.workingColorSpace),me=T.colorSpace===xi?null:et.getPrimaries(T.colorSpace),Re=T.colorSpace===xi||Le===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const re=T.isCompressedTexture||T.image[0].isCompressedTexture,he=T.image[0]&&T.image[0].isDataTexture,we=[];for(let ue=0;ue<6;ue++)!re&&!he?we[ue]=_(T.image[ue],!0,i.maxCubemapSize):we[ue]=he?T.image[ue].image:T.image[ue],we[ue]=le(T,we[ue]);const Be=we[0],Me=r.convert(T.format,T.colorSpace),Se=r.convert(T.type),We=M(T.internalFormat,Me,Se,T.colorSpace),H=T.isVideoTexture!==!0,ge=ee.__version===void 0||Q===!0,be=se.dataReady;let Ne=E(T,Be);z(s.TEXTURE_CUBE_MAP,T);let _e;if(re){H&&ge&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,We,Be.width,Be.height);for(let ue=0;ue<6;ue++){_e=we[ue].mipmaps;for(let Oe=0;Oe<_e.length;Oe++){const je=_e[Oe];T.format!==vn?Me!==null?H?be&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,0,0,je.width,je.height,Me,je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,We,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,0,0,je.width,je.height,Me,Se,je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe,We,je.width,je.height,0,Me,Se,je.data)}}}else{if(_e=T.mipmaps,H&&ge){_e.length>0&&Ne++;const ue=Ce(we[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ne,We,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(he){H?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,we[ue].width,we[ue].height,Me,Se,we[ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,We,we[ue].width,we[ue].height,0,Me,Se,we[ue].data);for(let Oe=0;Oe<_e.length;Oe++){const gt=_e[Oe].image[ue].image;H?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,0,0,gt.width,gt.height,Me,Se,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,We,gt.width,gt.height,0,Me,Se,gt.data)}}else{H?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Me,Se,we[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,We,Me,Se,we[ue]);for(let Oe=0;Oe<_e.length;Oe++){const je=_e[Oe];H?be&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,0,0,Me,Se,je.image[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe+1,We,Me,Se,je.image[ue])}}}g(T)&&m(s.TEXTURE_CUBE_MAP),ee.__version=se.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function de(P,T,V,Q,se,ee){const Le=r.convert(V.format,V.colorSpace),me=r.convert(V.type),Re=M(V.internalFormat,Le,me,V.colorSpace),re=n.get(T),he=n.get(V);if(he.__renderTarget=T,!re.__hasExternalTextures){const we=Math.max(1,T.width>>ee),Be=Math.max(1,T.height>>ee);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,Re,we,Be,T.depth,0,Le,me,null):t.texImage2D(se,ee,Re,we,Be,0,Le,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Z(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,se,he.__webglTexture,0,rt(T)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,se,he.__webglTexture,ee),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(P,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const Q=T.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,ee=v(T.stencilBuffer,se),Le=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=rt(T);Z(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,ee,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,ee,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ee,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,P)}else{const Q=T.textures;for(let se=0;se<Q.length;se++){const ee=Q[se],Le=r.convert(ee.format,ee.colorSpace),me=r.convert(ee.type),Re=M(ee.internalFormat,Le,me,ee.colorSpace),re=rt(T);V&&Z(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,re,Re,T.width,T.height):Z(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,re,Re,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Re,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function j(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);const se=Q.__webglTexture,ee=rt(T);if(T.depthTexture.format===dr)Z(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(T.depthTexture.format===pr)Z(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ae(P){const T=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Q=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){const se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=Q}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Q=P.texture.mipmaps;Q&&Q.length>0?j(T.__webglFramebuffer[0],P):j(T.__webglFramebuffer,P)}else if(V){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=s.createRenderbuffer(),ce(T.__webglDepthbuffer[Q],P,!1);else{const se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ee)}}else{const Q=P.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ce(T.__webglDepthbuffer,P,!1);else{const se=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ee=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ee),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,ee)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(P,T,V){const Q=n.get(P);T!==void 0&&de(Q.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&ae(P)}function N(P){const T=P.texture,V=n.get(P),Q=n.get(T);P.addEventListener("dispose",w);const se=P.textures,ee=P.isWebGLCubeRenderTarget===!0,Le=se.length>1;if(Le||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=T.version,o.memory.textures++),ee){V.__webglFramebuffer=[];for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer[me]=[];for(let Re=0;Re<T.mipmaps.length;Re++)V.__webglFramebuffer[me][Re]=s.createFramebuffer()}else V.__webglFramebuffer[me]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){V.__webglFramebuffer=[];for(let me=0;me<T.mipmaps.length;me++)V.__webglFramebuffer[me]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Le)for(let me=0,Re=se.length;me<Re;me++){const re=n.get(se[me]);re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Z(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let me=0;me<se.length;me++){const Re=se[me];V.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[me]);const re=r.convert(Re.format,Re.colorSpace),he=r.convert(Re.type),we=M(Re.internalFormat,re,he,Re.colorSpace,P.isXRRenderTarget===!0),Be=rt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,we,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,V.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(V.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ee){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),z(s.TEXTURE_CUBE_MAP,T);for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)de(V.__webglFramebuffer[me][Re],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,Re);else de(V.__webglFramebuffer[me],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(T)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let me=0,Re=se.length;me<Re;me++){const re=se[me],he=n.get(re);let we=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(we=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(we,he.__webglTexture),z(we,re),de(V.__webglFramebuffer,P,re,s.COLOR_ATTACHMENT0+me,we,0),g(re)&&m(we)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,Q.__webglTexture),z(me,T),T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)de(V.__webglFramebuffer[Re],P,T,s.COLOR_ATTACHMENT0,me,Re);else de(V.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,me,0);g(T)&&m(me),t.unbindTexture()}P.depthBuffer&&ae(P)}function pe(P){const T=P.textures;for(let V=0,Q=T.length;V<Q;V++){const se=T[V];if(g(se)){const ee=x(P),Le=n.get(se).__webglTexture;t.bindTexture(ee,Le),m(ee),t.unbindTexture()}}}const ve=[],ye=[];function Ae(P){if(P.samples>0){if(Z(P)===!1){const T=P.textures,V=P.width,Q=P.height;let se=s.COLOR_BUFFER_BIT;const ee=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(P),me=T.length>1;if(me)for(let re=0;re<T.length;re++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);const Re=P.texture.mipmaps;Re&&Re.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let re=0;re<T.length;re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[re]);const he=n.get(T[re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,V,Q,0,0,V,Q,se,s.NEAREST),c===!0&&(ve.length=0,ye.length=0,ve.push(s.COLOR_ATTACHMENT0+re),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ve.push(ee),ye.push(ee),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ye)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let re=0;re<T.length;re++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.RENDERBUFFER,Le.__webglColorRenderbuffer[re]);const he=n.get(T[re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+re,s.TEXTURE_2D,he,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function rt(P){return Math.min(i.maxSamples,P.samples)}function Z(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function W(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function le(P,T){const V=P.colorSpace,Q=P.format,se=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Yt&&V!==xi&&(et.getTransfer(V)===dt?(Q!==vn||se!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),T}function Ce(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=U,this.setTexture3D=K,this.setTextureCube=I,this.rebindTextures=Te,this.setupRenderTarget=N,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Z}function Q1(s,e){function t(n,i=xi){let r;const o=et.getTransfer(i);if(n===Hn)return s.UNSIGNED_BYTE;if(n===jc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===yu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===_u)return s.BYTE;if(n===xu)return s.SHORT;if(n===ur)return s.UNSIGNED_SHORT;if(n===qc)return s.INT;if(n===Gi)return s.UNSIGNED_INT;if(n===Cn)return s.FLOAT;if(n===Sr)return s.HALF_FLOAT;if(n===Mu)return s.ALPHA;if(n===bu)return s.RGB;if(n===vn)return s.RGBA;if(n===dr)return s.DEPTH_COMPONENT;if(n===pr)return s.DEPTH_STENCIL;if(n===Er)return s.RED;if(n===Kc)return s.RED_INTEGER;if(n===Su)return s.RG;if(n===Zc)return s.RG_INTEGER;if(n===$c)return s.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oc||n===ac||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oc||n===ac)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===yc||n===Mc||n===bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_c)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sc||n===Ec||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sc)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`;class nx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Gu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Mn({vertexShader:ex,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ix extends wi{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null;const _=typeof XRWebGLBinding<"u",g=new nx,m={},x=t.getContextAttributes();let M=null,v=null;const E=[],y=[],w=new Ee;let R=null;const S=new qt;S.viewport=new ot;const b=new qt;b.viewport=new ot;const A=[S,b],D=new h0;let O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let k=E[$];return k===void 0&&(k=new da,E[$]=k),k.getTargetRaySpace()},this.getControllerGrip=function($){let k=E[$];return k===void 0&&(k=new da,E[$]=k),k.getGripSpace()},this.getHand=function($){let k=E[$];return k===void 0&&(k=new da,E[$]=k),k.getHandSpace()};function B($){const k=y.indexOf($.inputSource);if(k===-1)return;const de=E[k];de!==void 0&&(de.update($.inputSource,$.frame,l||o),de.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",K);for(let $=0;$<E.length;$++){const k=y[$];k!==null&&(y[$]=null,E[$].disconnect(k))}O=null,G=null,g.reset();for(const $ in m)delete m[$];e.setRenderTarget(M),d=null,f=null,h=null,i=null,v=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",U),i.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ce=null,j=null;x.depth&&(j=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=x.stencil?pr:dr,ce=x.stencil?fr:Gi);const ae={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ae),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Wi(f.textureWidth,f.textureHeight,{format:vn,type:Hn,depthTexture:new Vu(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const de={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Wi(d.framebufferWidth,d.framebufferHeight,{format:vn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K($){for(let k=0;k<$.removed.length;k++){const de=$.removed[k],ce=y.indexOf(de);ce>=0&&(y[ce]=null,E[ce].disconnect(de))}for(let k=0;k<$.added.length;k++){const de=$.added[k];let ce=y.indexOf(de);if(ce===-1){for(let ae=0;ae<E.length;ae++)if(ae>=y.length){y.push(de),ce=ae;break}else if(y[ae]===null){y[ae]=de,ce=ae;break}if(ce===-1)break}const j=E[ce];j&&j.connect(de)}}const I=new L,J=new L;function F($,k,de){I.setFromMatrixPosition(k.matrixWorld),J.setFromMatrixPosition(de.matrixWorld);const ce=I.distanceTo(J),j=k.projectionMatrix.elements,ae=de.projectionMatrix.elements,Te=j[14]/(j[10]-1),N=j[14]/(j[10]+1),pe=(j[9]+1)/j[5],ve=(j[9]-1)/j[5],ye=(j[8]-1)/j[0],Ae=(ae[8]+1)/ae[0],rt=Te*ye,Z=Te*Ae,W=ce/(-ye+Ae),le=W*-ye;if(k.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(le),$.translateZ(W),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),j[10]===-1)$.projectionMatrix.copy(k.projectionMatrix),$.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const Ce=Te+W,P=N+W,T=rt-le,V=Z+(ce-le),Q=pe*N/P*Ce,se=ve*N/P*Ce;$.projectionMatrix.makePerspective(T,V,Q,se,Ce,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function q($,k){k===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(k.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let k=$.near,de=$.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(de=g.depthFar)),D.near=b.near=S.near=k,D.far=b.far=S.far=de,(O!==D.near||G!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,G=D.far),D.layers.mask=$.layers.mask|6,S.layers.mask=D.layers.mask&3,b.layers.mask=D.layers.mask&5;const ce=$.parent,j=D.cameras;q(D,ce);for(let ae=0;ae<j.length;ae++)q(j[ae],ce);j.length===2?F(D,S,b):D.projectionMatrix.copy(S.projectionMatrix),z($,D,ce)};function z($,k,de){de===null?$.matrix.copy(k.matrixWorld):($.matrix.copy(de.matrixWorld),$.matrix.invert(),$.matrix.multiply(k.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(k.projectionMatrix),$.projectionMatrixInverse.copy(k.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Is*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return m[$]};let te=null;function oe($,k){if(u=k.getViewerPose(l||o),p=k,u!==null){const de=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let ce=!1;de.length!==D.cameras.length&&(D.cameras.length=0,ce=!0);for(let N=0;N<de.length;N++){const pe=de[N];let ve=null;if(d!==null)ve=d.getViewport(pe);else{const Ae=h.getViewSubImage(f,pe);ve=Ae.viewport,N===0&&(e.setRenderTargetTextures(v,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(v))}let ye=A[N];ye===void 0&&(ye=new qt,ye.layers.enable(N),ye.viewport=new ot,A[N]=ye),ye.matrix.fromArray(pe.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(pe.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(ve.x,ve.y,ve.width,ve.height),N===0&&(D.matrix.copy(ye.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ce===!0&&D.cameras.push(ye)}const j=i.enabledFeatures;if(j&&j.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const N=h.getDepthInformation(de[0]);N&&N.isValid&&N.texture&&g.init(N,i.renderState)}if(j&&j.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let N=0;N<de.length;N++){const pe=de[N].camera;if(pe){let ve=m[pe];ve||(ve=new Gu,m[pe]=ve);const ye=h.getCameraImage(pe);ve.sourceTexture=ye}}}}for(let de=0;de<E.length;de++){const ce=y[de],j=E[de];ce!==null&&j!==void 0&&j.update(ce,k,l||o)}te&&te($,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),p=null}const fe=new Ju;fe.setAnimationLoop(oe),this.setAnimationLoop=function($){te=$},this.dispose=function(){}}}const Di=new yn,sx=new qe;function rx(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Lu(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,x,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,x,M):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const x=e.get(m),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,Di.copy(v),Di.x*=-1,Di.y*=-1,Di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),g.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler(Di)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=M*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,x){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ox(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=i[x.id];v===void 0&&(p(x),v=u(x),i[x.id]=v,x.addEventListener("dispose",g));const E=M.program;n.updateUBOMapping(x,E);const y=e.render.frame;r[x.id]!==y&&(f(x),r[x.id]=y)}function u(x){const M=h();x.__bindingPointIndex=M;const v=s.createBuffer(),E=x.__size,y=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,E,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=i[x.id],v=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let y=0,w=v.length;y<w;y++){const R=Array.isArray(v[y])?v[y]:[v[y]];for(let S=0,b=R.length;S<b;S++){const A=R[S];if(d(A,y,S,E)===!0){const D=A.__offset,O=Array.isArray(A.value)?A.value:[A.value];let G=0;for(let B=0;B<O.length;B++){const U=O[B],K=_(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,D+G,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(x,M,v,E){const y=x.value,w=M+"_"+v;if(E[w]===void 0)return typeof y=="number"||typeof y=="boolean"?E[w]=y:E[w]=y.clone(),!0;{const R=E[w];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return E[w]=y,!0}else if(R.equals(y)===!1)return R.copy(y),!0}return!1}function p(x){const M=x.uniforms;let v=0;const E=16;for(let w=0,R=M.length;w<R;w++){const S=Array.isArray(M[w])?M[w]:[M[w]];for(let b=0,A=S.length;b<A;b++){const D=S[b],O=Array.isArray(D.value)?D.value:[D.value];for(let G=0,B=O.length;G<B;G++){const U=O[G],K=_(U),I=v%E,J=I%K.boundary,F=I+J;v+=J,F!==0&&E-F<K.storage&&(v+=E-F),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=K.storage}}}const y=v%E;return y>0&&(v+=E-y),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class ax{constructor(e={}){const{canvas:t=qd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let E=!1;this._outputColorSpace=Mt;let y=0,w=0,R=null,S=-1,b=null;const A=new ot,D=new ot;let O=null;const G=new Ie(0);let B=0,U=t.width,K=t.height,I=1,J=null,F=null;const q=new ot(0,0,U,K),z=new ot(0,0,U,K);let te=!1;const oe=new Bo;let fe=!1,$=!1;const k=new qe,de=new L,ce=new ot,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ae=!1;function Te(){return R===null?I:1}let N=n;function pe(C,X){return t.getContext(C,X)}try{const C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gc}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",_e,!1),N===null){const X="webgl2";if(N=pe(X,C),N===null)throw pe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ve,ye,Ae,rt,Z,W,le,Ce,P,T,V,Q,se,ee,Le,me,Re,re,he,we,Be,Me,Se,We;function H(){ve=new __(N),ve.init(),Me=new Q1(N,ve),ye=new h_(N,ve,e,Me),Ae=new $1(N,ve),ye.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),rt=new y_(N),Z=new B1,W=new J1(N,ve,Ae,Z,ye,Me,rt),le=new f_(v),Ce=new g_(v),P=new T0(N),Se=new c_(N,P),T=new x_(N,P,rt,Se),V=new b_(N,T,P,rt),he=new M_(N,ye,W),me=new u_(Z),Q=new O1(v,le,Ce,ve,ye,Se,me),se=new rx(v,Z),ee=new z1,Le=new q1(ve),re=new a_(v,le,Ce,Ae,V,d,c),Re=new K1(v,V,ye),We=new ox(N,rt,ye,Ae),we=new l_(N,ve,rt),Be=new v_(N,ve,rt),rt.programs=Q.programs,v.capabilities=ye,v.extensions=ve,v.properties=Z,v.renderLists=ee,v.shadowMap=Re,v.state=Ae,v.info=rt}H();const ge=new ix(v,N);this.xr=ge,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const C=ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(C){C!==void 0&&(I=C,this.setSize(U,K,!1))},this.getSize=function(C){return C.set(U,K)},this.setSize=function(C,X,ne=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,K=X,t.width=Math.floor(C*I),t.height=Math.floor(X*I),ne===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(U*I,K*I).floor()},this.setDrawingBufferSize=function(C,X,ne){U=C,K=X,I=ne,t.width=Math.floor(C*ne),t.height=Math.floor(X*ne),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(q)},this.setViewport=function(C,X,ne,ie){C.isVector4?q.set(C.x,C.y,C.z,C.w):q.set(C,X,ne,ie),Ae.viewport(A.copy(q).multiplyScalar(I).round())},this.getScissor=function(C){return C.copy(z)},this.setScissor=function(C,X,ne,ie){C.isVector4?z.set(C.x,C.y,C.z,C.w):z.set(C,X,ne,ie),Ae.scissor(D.copy(z).multiplyScalar(I).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(C){Ae.setScissorTest(te=C)},this.setOpaqueSort=function(C){J=C},this.setTransparentSort=function(C){F=C},this.getClearColor=function(C){return C.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,ne=!0){let ie=0;if(C){let Y=!1;if(R!==null){const xe=R.texture.format;Y=xe===$c||xe===Zc||xe===Kc}if(Y){const xe=R.texture.type,De=xe===Hn||xe===Gi||xe===ur||xe===fr||xe===jc||xe===Yc,Fe=re.getClearColor(),Ue=re.getClearAlpha(),Ve=Fe.r,Ge=Fe.g,ke=Fe.b;De?(p[0]=Ve,p[1]=Ge,p[2]=ke,p[3]=Ue,N.clearBufferuiv(N.COLOR,0,p)):(_[0]=Ve,_[1]=Ge,_[2]=ke,_[3]=Ue,N.clearBufferiv(N.COLOR,0,_))}else ie|=N.COLOR_BUFFER_BIT}X&&(ie|=N.DEPTH_BUFFER_BIT),ne&&(ie|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),re.dispose(),ee.dispose(),Le.dispose(),Z.dispose(),le.dispose(),Ce.dispose(),V.dispose(),Se.dispose(),We.dispose(),Q.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Dn),ge.removeEventListener("sessionend",gl),Ti.stop()};function be(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=rt.autoReset,X=Re.enabled,ne=Re.autoUpdate,ie=Re.needsUpdate,Y=Re.type;H(),rt.autoReset=C,Re.enabled=X,Re.autoUpdate=ne,Re.needsUpdate=ie,Re.type=Y}function _e(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const X=C.target;X.removeEventListener("dispose",ue),Oe(X)}function Oe(C){je(C),Z.remove(C)}function je(C){const X=Z.get(C).programs;X!==void 0&&(X.forEach(function(ne){Q.releaseProgram(ne)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,ne,ie,Y,xe){X===null&&(X=j);const De=Y.isMesh&&Y.matrixWorld.determinant()<0,Fe=Tf(C,X,ne,ie,Y);Ae.setMaterial(ie,De);let Ue=ne.index,Ve=1;if(ie.wireframe===!0){if(Ue=T.getWireframeAttribute(ne),Ue===void 0)return;Ve=2}const Ge=ne.drawRange,ke=ne.attributes.position;let Qe=Ge.start*Ve,ft=(Ge.start+Ge.count)*Ve;xe!==null&&(Qe=Math.max(Qe,xe.start*Ve),ft=Math.min(ft,(xe.start+xe.count)*Ve)),Ue!==null?(Qe=Math.max(Qe,0),ft=Math.min(ft,Ue.count)):ke!=null&&(Qe=Math.max(Qe,0),ft=Math.min(ft,ke.count));const bt=ft-Qe;if(bt<0||bt===1/0)return;Se.setup(Y,ie,Fe,ne,Ue);let _t,mt=we;if(Ue!==null&&(_t=P.get(Ue),mt=Be,mt.setIndex(_t)),Y.isMesh)ie.wireframe===!0?(Ae.setLineWidth(ie.wireframeLinewidth*Te()),mt.setMode(N.LINES)):mt.setMode(N.TRIANGLES);else if(Y.isLine){let He=ie.linewidth;He===void 0&&(He=1),Ae.setLineWidth(He*Te()),Y.isLineSegments?mt.setMode(N.LINES):Y.isLineLoop?mt.setMode(N.LINE_LOOP):mt.setMode(N.LINE_STRIP)}else Y.isPoints?mt.setMode(N.POINTS):Y.isSprite&&mt.setMode(N.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)xr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const He=Y._multiDrawStarts,vt=Y._multiDrawCounts,nt=Y._multiDrawCount,tn=Ue?P.get(Ue).bytesPerElement:1,Zi=Z.get(ie).currentProgram.getUniforms();for(let nn=0;nn<nt;nn++)Zi.setValue(N,"_gl_DrawID",nn),mt.render(He[nn]/tn,vt[nn])}else if(Y.isInstancedMesh)mt.renderInstances(Qe,bt,Y.count);else if(ne.isInstancedBufferGeometry){const He=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,vt=Math.min(ne.instanceCount,He);mt.renderInstances(Qe,bt,vt)}else mt.render(Qe,bt)};function gt(C,X,ne){C.transparent===!0&&C.side===$t&&C.forceSinglePass===!1?(C.side=kt,C.needsUpdate=!0,Cr(C,X,ne),C.side=ii,C.needsUpdate=!0,Cr(C,X,ne),C.side=$t):Cr(C,X,ne)}this.compile=function(C,X,ne=null){ne===null&&(ne=C),m=Le.get(ne),m.init(X),M.push(m),ne.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),C!==ne&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights();const ie=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const xe=Y.material;if(xe)if(Array.isArray(xe))for(let De=0;De<xe.length;De++){const Fe=xe[De];gt(Fe,ne,Y),ie.add(Fe)}else gt(xe,ne,Y),ie.add(xe)}),m=M.pop(),ie},this.compileAsync=function(C,X,ne=null){const ie=this.compile(C,X,ne);return new Promise(Y=>{function xe(){if(ie.forEach(function(De){Z.get(De).currentProgram.isReady()&&ie.delete(De)}),ie.size===0){Y(C);return}setTimeout(xe,10)}ve.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let ct=null;function Wn(C){ct&&ct(C)}function Dn(){Ti.stop()}function gl(){Ti.start()}const Ti=new Ju;Ti.setAnimationLoop(Wn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(C){ct=C,ge.setAnimationLoop(C),C===null?Ti.stop():Ti.start()},ge.addEventListener("sessionstart",Dn),ge.addEventListener("sessionend",gl),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(X),X=ge.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,X,R),m=Le.get(C,M.length),m.init(X),M.push(m),k.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),oe.setFromProjectionMatrix(k,zn,X.reversedDepth),$=this.localClippingEnabled,fe=me.init(this.clippingPlanes,$),g=ee.get(C,x.length),g.init(),x.push(g),ge.enabled===!0&&ge.isPresenting===!0){const xe=v.xr.getDepthSensingMesh();xe!==null&&Wo(xe,X,-1/0,v.sortObjects)}Wo(C,X,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(J,F),ae=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,ae&&re.addToRenderList(g,C),this.info.render.frame++,fe===!0&&me.beginShadows();const ne=m.state.shadowsArray;Re.render(ne,C,X),fe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const ie=g.opaque,Y=g.transmissive;if(m.setupLights(),X.isArrayCamera){const xe=X.cameras;if(Y.length>0)for(let De=0,Fe=xe.length;De<Fe;De++){const Ue=xe[De];xl(ie,Y,C,Ue)}ae&&re.render(C);for(let De=0,Fe=xe.length;De<Fe;De++){const Ue=xe[De];_l(g,C,Ue,Ue.viewport)}}else Y.length>0&&xl(ie,Y,C,X),ae&&re.render(C),_l(g,C,X);R!==null&&w===0&&(W.updateMultisampleRenderTarget(R),W.updateRenderTargetMipmap(R)),C.isScene===!0&&C.onAfterRender(v,C,X),Se.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(m=M[M.length-1],fe===!0&&me.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Wo(C,X,ne,ie){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||oe.intersectsSprite(C)){ie&&ce.setFromMatrixPosition(C.matrixWorld).applyMatrix4(k);const De=V.update(C),Fe=C.material;Fe.visible&&g.push(C,De,Fe,ne,ce.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||oe.intersectsObject(C))){const De=V.update(C),Fe=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ce.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),ce.copy(De.boundingSphere.center)),ce.applyMatrix4(C.matrixWorld).applyMatrix4(k)),Array.isArray(Fe)){const Ue=De.groups;for(let Ve=0,Ge=Ue.length;Ve<Ge;Ve++){const ke=Ue[Ve],Qe=Fe[ke.materialIndex];Qe&&Qe.visible&&g.push(C,De,Qe,ne,ce.z,ke)}}else Fe.visible&&g.push(C,De,Fe,ne,ce.z,null)}}const xe=C.children;for(let De=0,Fe=xe.length;De<Fe;De++)Wo(xe[De],X,ne,ie)}function _l(C,X,ne,ie){const Y=C.opaque,xe=C.transmissive,De=C.transparent;m.setupLightsView(ne),fe===!0&&me.setGlobalState(v.clippingPlanes,ne),ie&&Ae.viewport(A.copy(ie)),Y.length>0&&Rr(Y,X,ne),xe.length>0&&Rr(xe,X,ne),De.length>0&&Rr(De,X,ne),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function xl(C,X,ne,ie){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ie.id]===void 0&&(m.state.transmissionRenderTarget[ie.id]=new Wi(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Sr:Hn,minFilter:kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const xe=m.state.transmissionRenderTarget[ie.id],De=ie.viewport||A;xe.setSize(De.z*v.transmissionResolutionScale,De.w*v.transmissionResolutionScale);const Fe=v.getRenderTarget(),Ue=v.getActiveCubeFace(),Ve=v.getActiveMipmapLevel();v.setRenderTarget(xe),v.getClearColor(G),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),ae&&re.render(ne);const Ge=v.toneMapping;v.toneMapping=bi;const ke=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),m.setupLightsView(ie),fe===!0&&me.setGlobalState(v.clippingPlanes,ie),Rr(C,ne,ie),W.updateMultisampleRenderTarget(xe),W.updateRenderTargetMipmap(xe),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ft=0,bt=X.length;ft<bt;ft++){const _t=X[ft],mt=_t.object,He=_t.geometry,vt=_t.material,nt=_t.group;if(vt.side===$t&&mt.layers.test(ie.layers)){const tn=vt.side;vt.side=kt,vt.needsUpdate=!0,vl(mt,ne,ie,He,vt,nt),vt.side=tn,vt.needsUpdate=!0,Qe=!0}}Qe===!0&&(W.updateMultisampleRenderTarget(xe),W.updateRenderTargetMipmap(xe))}v.setRenderTarget(Fe,Ue,Ve),v.setClearColor(G,B),ke!==void 0&&(ie.viewport=ke),v.toneMapping=Ge}function Rr(C,X,ne){const ie=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,xe=C.length;Y<xe;Y++){const De=C[Y],Fe=De.object,Ue=De.geometry,Ve=De.group;let Ge=De.material;Ge.allowOverride===!0&&ie!==null&&(Ge=ie),Fe.layers.test(ne.layers)&&vl(Fe,X,ne,Ue,Ge,Ve)}}function vl(C,X,ne,ie,Y,xe){C.onBeforeRender(v,X,ne,ie,Y,xe),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(v,X,ne,ie,C,xe),Y.transparent===!0&&Y.side===$t&&Y.forceSinglePass===!1?(Y.side=kt,Y.needsUpdate=!0,v.renderBufferDirect(ne,X,ie,Y,C,xe),Y.side=ii,Y.needsUpdate=!0,v.renderBufferDirect(ne,X,ie,Y,C,xe),Y.side=$t):v.renderBufferDirect(ne,X,ie,Y,C,xe),C.onAfterRender(v,X,ne,ie,Y,xe)}function Cr(C,X,ne){X.isScene!==!0&&(X=j);const ie=Z.get(C),Y=m.state.lights,xe=m.state.shadowsArray,De=Y.state.version,Fe=Q.getParameters(C,Y.state,xe,X,ne),Ue=Q.getProgramCacheKey(Fe);let Ve=ie.programs;ie.environment=C.isMeshStandardMaterial?X.environment:null,ie.fog=X.fog,ie.envMap=(C.isMeshStandardMaterial?Ce:le).get(C.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,Ve===void 0&&(C.addEventListener("dispose",ue),Ve=new Map,ie.programs=Ve);let Ge=Ve.get(Ue);if(Ge!==void 0){if(ie.currentProgram===Ge&&ie.lightsStateVersion===De)return Ml(C,Fe),Ge}else Fe.uniforms=Q.getUniforms(C),C.onBeforeCompile(Fe,v),Ge=Q.acquireProgram(Fe,Ue),Ve.set(Ue,Ge),ie.uniforms=Fe.uniforms;const ke=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=me.uniform),Ml(C,Fe),ie.needsLights=Rf(C),ie.lightsStateVersion=De,ie.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.lightProbe.value=Y.state.probe,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.directionalShadowMap.value=Y.state.directionalShadowMap,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotShadowMap.value=Y.state.spotShadowMap,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMap.value=Y.state.pointShadowMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),ie.currentProgram=Ge,ie.uniformsList=null,Ge}function yl(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=go.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function Ml(C,X){const ne=Z.get(C);ne.outputColorSpace=X.outputColorSpace,ne.batching=X.batching,ne.batchingColor=X.batchingColor,ne.instancing=X.instancing,ne.instancingColor=X.instancingColor,ne.instancingMorph=X.instancingMorph,ne.skinning=X.skinning,ne.morphTargets=X.morphTargets,ne.morphNormals=X.morphNormals,ne.morphColors=X.morphColors,ne.morphTargetsCount=X.morphTargetsCount,ne.numClippingPlanes=X.numClippingPlanes,ne.numIntersection=X.numClipIntersection,ne.vertexAlphas=X.vertexAlphas,ne.vertexTangents=X.vertexTangents,ne.toneMapping=X.toneMapping}function Tf(C,X,ne,ie,Y){X.isScene!==!0&&(X=j),W.resetTextureUnits();const xe=X.fog,De=ie.isMeshStandardMaterial?X.environment:null,Fe=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Yt,Ue=(ie.isMeshStandardMaterial?Ce:le).get(ie.envMap||De),Ve=ie.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Ge=!!ne.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),ke=!!ne.morphAttributes.position,Qe=!!ne.morphAttributes.normal,ft=!!ne.morphAttributes.color;let bt=bi;ie.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(bt=v.toneMapping);const _t=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,mt=_t!==void 0?_t.length:0,He=Z.get(ie),vt=m.state.lights;if(fe===!0&&($===!0||C!==b)){const zt=C===b&&ie.id===S;me.setState(ie,C,zt)}let nt=!1;ie.version===He.__version?(He.needsLights&&He.lightsStateVersion!==vt.state.version||He.outputColorSpace!==Fe||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==Ue||ie.fog===!0&&He.fog!==xe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==me.numPlanes||He.numIntersection!==me.numIntersection)||He.vertexAlphas!==Ve||He.vertexTangents!==Ge||He.morphTargets!==ke||He.morphNormals!==Qe||He.morphColors!==ft||He.toneMapping!==bt||He.morphTargetsCount!==mt)&&(nt=!0):(nt=!0,He.__version=ie.version);let tn=He.currentProgram;nt===!0&&(tn=Cr(ie,X,Y));let Zi=!1,nn=!1,zs=!1;const yt=tn.getUniforms(),fn=He.uniforms;if(Ae.useProgram(tn.program)&&(Zi=!0,nn=!0,zs=!0),ie.id!==S&&(S=ie.id,nn=!0),Zi||b!==C){Ae.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),yt.setValue(N,"projectionMatrix",C.projectionMatrix),yt.setValue(N,"viewMatrix",C.matrixWorldInverse);const Kt=yt.map.cameraPosition;Kt!==void 0&&Kt.setValue(N,de.setFromMatrixPosition(C.matrixWorld)),ye.logarithmicDepthBuffer&&yt.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&yt.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,nn=!0,zs=!0)}if(Y.isSkinnedMesh){yt.setOptional(N,Y,"bindMatrix"),yt.setOptional(N,Y,"bindMatrixInverse");const zt=Y.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),yt.setValue(N,"boneTexture",zt.boneTexture,W))}Y.isBatchedMesh&&(yt.setOptional(N,Y,"batchingTexture"),yt.setValue(N,"batchingTexture",Y._matricesTexture,W),yt.setOptional(N,Y,"batchingIdTexture"),yt.setValue(N,"batchingIdTexture",Y._indirectTexture,W),yt.setOptional(N,Y,"batchingColorTexture"),Y._colorsTexture!==null&&yt.setValue(N,"batchingColorTexture",Y._colorsTexture,W));const dn=ne.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&he.update(Y,ne,tn),(nn||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,yt.setValue(N,"receiveShadow",Y.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(fn.envMap.value=Ue,fn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&X.environment!==null&&(fn.envMapIntensity.value=X.environmentIntensity),nn&&(yt.setValue(N,"toneMappingExposure",v.toneMappingExposure),He.needsLights&&Af(fn,zs),xe&&ie.fog===!0&&se.refreshFogUniforms(fn,xe),se.refreshMaterialUniforms(fn,ie,I,K,m.state.transmissionRenderTarget[C.id]),go.upload(N,yl(He),fn,W)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(go.upload(N,yl(He),fn,W),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&yt.setValue(N,"center",Y.center),yt.setValue(N,"modelViewMatrix",Y.modelViewMatrix),yt.setValue(N,"normalMatrix",Y.normalMatrix),yt.setValue(N,"modelMatrix",Y.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){const zt=ie.uniformsGroups;for(let Kt=0,Xo=zt.length;Kt<Xo;Kt++){const Ai=zt[Kt];We.update(Ai,tn),We.bind(Ai,tn)}}return tn}function Af(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function Rf(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(C,X,ne){const ie=Z.get(C);ie.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Z.get(C.texture).__webglTexture=X,Z.get(C.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ne,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){const ne=Z.get(C);ne.__webglFramebuffer=X,ne.__useDefaultFramebuffer=X===void 0};const Cf=N.createFramebuffer();this.setRenderTarget=function(C,X=0,ne=0){R=C,y=X,w=ne;let ie=!0,Y=null,xe=!1,De=!1;if(C){const Ue=Z.get(C);if(Ue.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(N.FRAMEBUFFER,null),ie=!1;else if(Ue.__webglFramebuffer===void 0)W.setupRenderTarget(C);else if(Ue.__hasExternalTextures)W.rebindTextures(C,Z.get(C.texture).__webglTexture,Z.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ke=C.depthTexture;if(Ue.__boundDepthTexture!==ke){if(ke!==null&&Z.has(ke)&&(C.width!==ke.image.width||C.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(C)}}const Ve=C.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(De=!0);const Ge=Z.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ge[X])?Y=Ge[X][ne]:Y=Ge[X],xe=!0):C.samples>0&&W.useMultisampledRTT(C)===!1?Y=Z.get(C).__webglMultisampledFramebuffer:Array.isArray(Ge)?Y=Ge[ne]:Y=Ge,A.copy(C.viewport),D.copy(C.scissor),O=C.scissorTest}else A.copy(q).multiplyScalar(I).floor(),D.copy(z).multiplyScalar(I).floor(),O=te;if(ne!==0&&(Y=Cf),Ae.bindFramebuffer(N.FRAMEBUFFER,Y)&&ie&&Ae.drawBuffers(C,Y),Ae.viewport(A),Ae.scissor(D),Ae.setScissorTest(O),xe){const Ue=Z.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ue.__webglTexture,ne)}else if(De){const Ue=X;for(let Ve=0;Ve<C.textures.length;Ve++){const Ge=Z.get(C.textures[Ve]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ve,Ge.__webglTexture,ne,Ue)}}else if(C!==null&&ne!==0){const Ue=Z.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ue.__webglTexture,ne)}S=-1},this.readRenderTargetPixels=function(C,X,ne,ie,Y,xe,De,Fe=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ue=Ue[De]),Ue){Ae.bindFramebuffer(N.FRAMEBUFFER,Ue);try{const Ve=C.textures[Fe],Ge=Ve.format,ke=Ve.type;if(!ye.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-ie&&ne>=0&&ne<=C.height-Y&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(X,ne,ie,Y,Me.convert(Ge),Me.convert(ke),xe))}finally{const Ve=R!==null?Z.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(C,X,ne,ie,Y,xe,De,Fe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Z.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&De!==void 0&&(Ue=Ue[De]),Ue)if(X>=0&&X<=C.width-ie&&ne>=0&&ne<=C.height-Y){Ae.bindFramebuffer(N.FRAMEBUFFER,Ue);const Ve=C.textures[Fe],Ge=Ve.format,ke=Ve.type;if(!ye.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Qe),N.bufferData(N.PIXEL_PACK_BUFFER,xe.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Fe),N.readPixels(X,ne,ie,Y,Me.convert(Ge),Me.convert(ke),0);const ft=R!==null?Z.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,ft);const bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await jd(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Qe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xe),N.deleteBuffer(Qe),N.deleteSync(bt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,ne=0){const ie=Math.pow(2,-ne),Y=Math.floor(C.image.width*ie),xe=Math.floor(C.image.height*ie),De=X!==null?X.x:0,Fe=X!==null?X.y:0;W.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,ne,0,0,De,Fe,Y,xe),Ae.unbindTexture()};const Pf=N.createFramebuffer(),If=N.createFramebuffer();this.copyTextureToTexture=function(C,X,ne=null,ie=null,Y=0,xe=null){xe===null&&(Y!==0?(xr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=Y,Y=0):xe=0);let De,Fe,Ue,Ve,Ge,ke,Qe,ft,bt;const _t=C.isCompressedTexture?C.mipmaps[xe]:C.image;if(ne!==null)De=ne.max.x-ne.min.x,Fe=ne.max.y-ne.min.y,Ue=ne.isBox3?ne.max.z-ne.min.z:1,Ve=ne.min.x,Ge=ne.min.y,ke=ne.isBox3?ne.min.z:0;else{const dn=Math.pow(2,-Y);De=Math.floor(_t.width*dn),Fe=Math.floor(_t.height*dn),C.isDataArrayTexture?Ue=_t.depth:C.isData3DTexture?Ue=Math.floor(_t.depth*dn):Ue=1,Ve=0,Ge=0,ke=0}ie!==null?(Qe=ie.x,ft=ie.y,bt=ie.z):(Qe=0,ft=0,bt=0);const mt=Me.convert(X.format),He=Me.convert(X.type);let vt;X.isData3DTexture?(W.setTexture3D(X,0),vt=N.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(W.setTexture2DArray(X,0),vt=N.TEXTURE_2D_ARRAY):(W.setTexture2D(X,0),vt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,X.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,X.unpackAlignment);const nt=N.getParameter(N.UNPACK_ROW_LENGTH),tn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Zi=N.getParameter(N.UNPACK_SKIP_PIXELS),nn=N.getParameter(N.UNPACK_SKIP_ROWS),zs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,_t.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,_t.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ve),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ge),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ke);const yt=C.isDataArrayTexture||C.isData3DTexture,fn=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){const dn=Z.get(C),zt=Z.get(X),Kt=Z.get(dn.__renderTarget),Xo=Z.get(zt.__renderTarget);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,Kt.__webglFramebuffer),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,Xo.__webglFramebuffer);for(let Ai=0;Ai<Ue;Ai++)yt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Z.get(C).__webglTexture,Y,ke+Ai),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Z.get(X).__webglTexture,xe,bt+Ai)),N.blitFramebuffer(Ve,Ge,De,Fe,Qe,ft,De,Fe,N.DEPTH_BUFFER_BIT,N.NEAREST);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Y!==0||C.isRenderTargetTexture||Z.has(C)){const dn=Z.get(C),zt=Z.get(X);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,Pf),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,If);for(let Kt=0;Kt<Ue;Kt++)yt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,dn.__webglTexture,Y,ke+Kt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dn.__webglTexture,Y),fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.__webglTexture,xe,bt+Kt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zt.__webglTexture,xe),Y!==0?N.blitFramebuffer(Ve,Ge,De,Fe,Qe,ft,De,Fe,N.COLOR_BUFFER_BIT,N.NEAREST):fn?N.copyTexSubImage3D(vt,xe,Qe,ft,bt+Kt,Ve,Ge,De,Fe):N.copyTexSubImage2D(vt,xe,Qe,ft,Ve,Ge,De,Fe);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fn?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(vt,xe,Qe,ft,bt,De,Fe,Ue,mt,He,_t.data):X.isCompressedArrayTexture?N.compressedTexSubImage3D(vt,xe,Qe,ft,bt,De,Fe,Ue,mt,_t.data):N.texSubImage3D(vt,xe,Qe,ft,bt,De,Fe,Ue,mt,He,_t):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xe,Qe,ft,De,Fe,mt,He,_t.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xe,Qe,ft,_t.width,_t.height,mt,_t.data):N.texSubImage2D(N.TEXTURE_2D,xe,Qe,ft,De,Fe,mt,He,_t);N.pixelStorei(N.UNPACK_ROW_LENGTH,nt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,tn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Zi),N.pixelStorei(N.UNPACK_SKIP_ROWS,nn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,zs),xe===0&&X.generateMipmaps&&N.generateMipmap(vt),Ae.unbindTexture()},this.initRenderTarget=function(C){Z.get(C).__webglFramebuffer===void 0&&W.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?W.setTextureCube(C,0):C.isData3DTexture?W.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?W.setTexture2DArray(C,0):W.setTexture2D(C,0),Ae.unbindTexture()},this.resetState=function(){y=0,w=0,R=null,Ae.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}function Ct(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new St;let l=0;for(let u=0;u<s.length;++u){const h=s[u];let f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0;const h=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)h.push(d.getX(p)+u);u+=s[f].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Hh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);const p=Hh(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Hh(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new At(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let f=0,d=u.count;f<d;f++)for(let p=0;p<t;p++){const _=u.getComponent(f,p);a.setComponent(f+h,p,_)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Vh(s,e){if(e===xd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Pc||e===Eu){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Pc)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}const cx={skin:`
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
 `},lx={skin:"skin",ear:"skin",nose:"skin",hair:"hair",curl:"hair",hairMike:"hair",hat:"straw",edge:"straw",leather:"leather",linen:"linen",denim:"linen",olive:"linen"};function Ia(s,e,t=lx[s.material.name]){const n=s.material;!n.isMeshStandardMaterial||!t||n.userData.finished||(n.userData.finished=!0,n.customProgramCacheKey=()=>"stage3-"+t,n.onBeforeCompile=i=>{i.uniforms.latest=e,i.vertexShader=`varying vec3 localPos;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPos=position;`),i.fragmentShader=`varying vec3 localPos; uniform float latest;
`+i.fragmentShader.replace("#include <opaque_fragment>","if(latest>.5){"+cx[t]+`}
#include <opaque_fragment>`)})}const hx=[[.107,0],[.127,.011],[.132,.055],[.15,.389],[.169,.415],[.175,.445],[.173,.46],[.155,.49],[.161,.61],[.16,.62],[.149,.62],[.148,.608]],ux=new Yi(hx.map(([s,e])=>new Ee(s,e)),32),fx=new Mn({transparent:!0,depthWrite:!1,side:$t,forceSinglePass:!0,vertexShader:`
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
 }`}),dx=new It(1,1,1,32,14);function Gh(s,e){return new Mn({uniforms:{seconds:s,level:e},vertexShader:`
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
   }`})}function px(s){const e=Gh(s,{value:.98}),t=[];return{fit(n,i){const r=[];n.traverse(c=>{c.isMesh&&c.material.name!=="skin"&&!c.userData.outline&&r.push(c)});const o=new st,a={value:1};o.add(new Xe(dx,i?Gh(s,a):e),new Xe(ux,fx)),o.children[0].castShadow=!0,i?o.position.y=-.299:n.userData.pint==="counter"?o.scale.setScalar(.49):o.scale.setScalar(1.06),n.add(o),t.push({group:o,old:r,actor:i,level:a})},apply(n){for(const{group:i,old:r,actor:o,level:a}of t){i.visible=n;for(const c of r)c.visible=!n;o&&(a.value=o.pintLevel??.88)}}}}function mx(s){const e=[],t=[];function n(r,o){r=r.toNonIndexed();const a=new Ie(o);for(let c=0;c<r.attributes.position.count;c++)t.push(a.r,a.g,a.b);e.push(r)}if(s==="burger"){for(let r=0;r<18;r++){const o=r*2.4;n(new un(.054,7,4).scale(1.32,.31,1).rotateZ(.38*Math.sin(o)).translate(.266*Math.cos(o),-.069,.266*Math.sin(o)),r%2?6593326:10140990)}for(let r=0;r<19;r++){const o=r*2.4,a=.216*Math.sqrt((r+1)/20);n(new un(.014,6,4).scale(1.45,.45,.74).rotateY(o).translate(a*Math.cos(o),.122+.109*Math.sqrt(1-a*a/.09),a*Math.sin(o)),16770730)}}else if(s==="sausage-roll"){for(let r=-2;r<=2;r++)n(new Tt(.235,.013,.025).rotateY(.38).translate(0,.145,r*.109),9913113);for(const r of[-1,1])for(let o=0;o<16;o++){const a=o*2.4,c=.076*Math.sqrt((o+1)/16);n(new un(.016,5,3).translate(c*Math.cos(a),c*Math.sin(a),r*.356),o%2?13203786:10374185)}}else if(s==="chips")for(const r of[-1,1]){n(new It(.096,.096,.012,24).rotateX(Math.PI/2).translate(0,0,.165*r),16039498),n(new It(.078,.078,.014,24).rotateX(Math.PI/2).translate(0,0,.172*r),10430752);for(let o=-1;o<=1;o++)n(new Tt(.022,.087,.009).rotateZ(o*.18).translate(o*.029,.005,.18*r),16768374)}else return;const i=Ct(e);return i.setAttribute("color",new $e(t,3)),new Xe(i,new xt({vertexColors:!0,roughness:.81}))}function gx(s,e,t){var l;const n={value:0},i={value:0},r=px(n),o=[],a=[],c=new Map;for(const u of e)u.root.traverse(h=>{if(h.isMesh)if(h.material.name==="paint"){let f=!1;h.traverseAncestors(d=>{d===u.rig.sunFrames&&(f=!0)}),Ia(h,i,f?"lens":"skin")}else Ia(h,i)}),r.fit(u.cup,u);s.traverse(u=>{(u.userData.pint||u.userData.snack)&&o.push(u)});for(const u of o){if(u.userData.pint){r.fit(u);continue}const h=u.userData.snack;u.traverse(d=>{d.isMesh&&Ia(d,i,"toast")}),c.has(h)||c.set(h,mx(h));const f=(l=c.get(h))==null?void 0:l.clone();f&&(u.add(f),a.push(f))}return{time:n,apply(u){i.value=Number(u),t.surface.select(u),t.venues.select(u),t.selectAction(u);for(const h of t.players)h.selectKit(u);t.crowdDetail(u),r.apply(u);for(const h of a)h.visible=u}}}function sf(){let s=1892;return()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296}function _x(){const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d"),t=sf();e.fillStyle="#aaa",e.fillRect(0,0,256,256);for(let i=0;i<480;i++){const r=t()*256,o=t()*256,a=3+t()*6,c=175+Math.floor(t()*81);e.fillStyle="rgb("+c+","+c+","+c+")";for(let l=0;l<4;l++){const u=t()*Math.PI*2,h=r+a*Math.sin(u),f=o+a*Math.cos(u);for(const d of[0,h<128?256:-256])for(const p of[0,f<128?256:-256])e.beginPath(),e.ellipse(h+d,f+p,a*.71,a*.48,u,0,Math.PI*2),e.fill()}}const n=new Vn(s);return n.wrapS=n.wrapT=si,n}function rf(s,e,t){return s.customProgramCacheKey=()=>t?"riverside-cloth":"riverside-crown",s.onBeforeCompile=n=>{n.uniforms.breezeTime=e.seconds,n.uniforms.squall=e.storm,n.vertexShader=`uniform float breezeTime, squall;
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
   `}`)},s}function Uc(s,e,t,n){if(!n.length)return;const i=new Ns(e,t,n.length),r=new at,o=new Ie;n.forEach(([a,c,l,u,h,f,d,p=0,_=0],g)=>{r.position.set(c,l,u),r.rotation.set(0,p,_,"YXZ"),r.scale.set(h,f,d),r.updateMatrix(),i.setMatrixAt(g,r.matrix),i.setColorAt(g,o.set(a))}),i.computeBoundingSphere(),i.boundingSphere.radius+=1,s.add(i)}function xx(s,e){const t=new en(1,1,20,5).translate(.5,0,0),n=[];for(let a=0;a<t.attributes.uv.count;a++){const c=t.attributes.uv.getX(a),l=c>.76&&c<.89;n.push(l?.52:1,l?.55:1,1)}t.setAttribute("color",new $e(n,3));const i=rf(new To({side:$t,vertexColors:!0}),e,!0),r=[],o=Math.PI-Math.atan(.365);for(let a=-16;a<=16;a+=4)r.push([a%8?16763977:15288616,a,8.4,-10,1.32,.73,1,o]);r.push([15021863,0,16.83,71,3,1.38,1.75,o]),Uc(s,t,i,r)}function vx(s){const e=[],t=[],n=[];for(let r=0;r<4;r++)for(let o=0;o<=128;o++){const a=o*Math.PI/64,c=[55,74,92,115][r],l=3.6*Math.sin(5*a+.6*r)+2.3*Math.sin(9*a)+1.7*Math.cos(13*a),u=r===0?-1:7+r*3.45+l;e.push(c*Math.sin(a),u,34+c*Math.cos(a));const h=new Ie([3762507,8296783,5799521,5666424][r]);n.push(h.r,h.g,h.b);const f=r*129+o;o&&r&&t.push(f-130,f-1,f,f-130,f,f-129)}const i=new St;i.setAttribute("position",new $e(e,3)),i.setAttribute("color",new $e(n,3)),i.setIndex(t),i.computeVertexNormals(),s.add(new Xe(i,new To({vertexColors:!0,side:$t})))}function yx(s,e){const t=new st,n=new st;s.add(t),t.add(n);const i=sf(),r=new To,o=rf(new To({vertexColors:!0,map:_x()}),e,!1),a=new It(.57,1,1,6),c=new zo(1,1),l=c.attributes.position,u=[];for(let d=0;d<l.count;d++){const p=l.getX(d),_=l.getY(d),g=l.getZ(d),m=1+.105*Math.sin(p*12+_*6)*Math.cos(g*14+p*5);l.setXYZ(d,p*m,_*m,g*m);const x=.91+_*.39+.065*Math.sin(p*14+g*18);u.push(x,x,.92*x)}c.setAttribute("color",new $e(u,3));const h=[0,1].map(()=>({wood:[],leaf:[]})),f=[5407286,7443771,4355671,6262852,3500357,7836471];for(const[d,p]of[[46,68],[56,76],[66,83]])for(let _=0;_<p;_++){const g=(_+.45*i())*Math.PI*2/p,m=d+i()*3+(Math.cos(g)<-.78?7:0),x=Math.sin(g)*m,M=34+Math.cos(g)*m;if(M>65&&M<77&&Math.abs(x)<23)continue;const{wood:v,leaf:E}=h[+(x>23)],y=i()<.19,w=5+i()*4+(d-46)*.19+1.35*Math.sin(g*7),R=y?1.4+i()*.6:2.55+i()*1.51,S=new Ie(f[Math.floor(i()*f.length)]);if(v.push([6834738,x,w*.48,M,.34,w,.34]),d===46){E.push([3959617,x,1.28,M,3.9,2.45,3.7,g]);for(const D of[-1,1])v.push([6374450,x+D*.66,w*.64,M,.16,w*.53,.16,0,-D*.48])}const b=y?5:R*.96;E.push([S.clone().multiplyScalar(.7),x,w,M,R,b,R,g]);const A=d===46?7:4;for(let D=0;D<A;D++){const O=D*2.4+g,G=R*(.51+.24*i()),B=(D/A-.26)*b,U=S.clone().multiplyScalar(.84+i()*.29+D*.045);E.push([U,x+.7*R*Math.cos(O),w+B,M+.7*R*Math.sin(O),G,y?G*1.87:G*.92,G,O])}}return h.forEach(({wood:d,leaf:p},_)=>{Uc(_?n:t,a,r,d),Uc(_?n:t,c,o,p)}),vx(t),xx(t,e),{select(d){t.visible=d},set eastVisible(d){n.visible=d}}}function Mx(s){const e=[],t=[];function n(a,c){const l=a.toNonIndexed(),u=new Ie(c);for(let h=0;h<l.attributes.position.count;h++)t.push(u.r,u.g,u.b);e.push(l)}const i=1199184;for(const a of[24,32,40]){for(let c=0;c<8;c++){const l=(c-3.5)*.55,u=1.27-.103*l*l,h=Math.atan(-.206*l);n(new Tt(.55/Math.cos(h)+.017,.06,7.98).rotateZ(h).translate(l,u,a),c===0||c===7?1476242:c===1||c===6?7784389:15856869);for(const f of[-1,1])n(new Tt(.55/Math.cos(h)+.026,.095,.094).rotateZ(h).translate(l,u,a+f*3.955),i)}for(const c of[-1,1]){n(new Tt(.09,.22,8).translate(c*2.2,.7,a),i);for(const l of[-3.4,0,3.4])n(new Tt(.09,.5,.089).translate(c*2.2,.45,a+l),12175303),n(new It(.21,.21,.14,12).rotateZ(Math.PI/2).translate(c*2.24,.21,a+l),1517875)}}const r=Ct(e);r.setAttribute("color",new $e(t,3));const o=new Xe(r,new xt({vertexColors:!0,roughness:.45}));return o.visible=!1,o.receiveShadow=!0,s.add(o),o}function bx(){const e=new Uint8Array(65536);let t=241;const n=new Float32Array(256*256);for(let r=4;r<=128;r*=2){const o=new Float32Array(r*r);for(let l=0;l<o.length;l++)o[l]=(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296-.5;const a=(l,u)=>o[u%r*r+l%r],c=l=>l*l*(3-2*l);for(let l=0;l<256;l++)for(let u=0;u<256;u++){const h=u*r/256,f=l*r/256,d=Math.floor(h),p=Math.floor(f),_=c(h-d),g=c(f-p);n[l*256+u]+=((a(d,p)*(1-_)+a(d+1,p)*_)*(1-g)+(a(d,p+1)*(1-_)+a(d+1,p+1)*_)*g)*Math.pow(4/r,.83)}}for(let r=0;r<e.length;r++)e[r]=Math.max(0,Math.min(255,Math.round(126+n[r]*200)));const i=new Oo(e,256,256,Er);return i.wrapS=i.wrapT=si,i.magFilter=Jt,i.minFilter=kn,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Sx(s){const e={cloudMap:{value:bx()},wind:{value:new Ee},sunDir:{value:new L},gold:{value:0},night:{value:0},storm:{value:0},wet:{value:0},shower:{value:0},seconds:{value:0},stageTwo:{value:0}},t=new Mn({side:kt,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),n=new Xe(new un(110,32,16),t);return n.frustumCulled=!1,n.renderOrder=50,s.add(n),{dome:n,uniforms:e}}function Ex(s,e){const t=[],n=[];let i=203;const r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;for(let l=0;l<5300;l++){const u=r()*110-55,h=r()*18,f=r()*105-23,d=r();t.push(u,h,f,u,h,f),n.push(d,0,d,1)}const o=new St;o.setAttribute("position",new $e(t,3)),o.setAttribute("drop",new $e(n,2));const a=new Mn({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),c=new zu(o,a);return c.frustumCulled=!1,s.add(c),c}const Ni=ze.smoothstep,ao=3,Wh={day:0,afternoon:182,rain:146,clearing:156,sunset:326,night:398};function wx(s){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);for(const[o,a]of[[0,1],[.18,.62],[.42,.21],[.7,.055],[1,0]])n.addColorStop(o,"rgba(255,255,255,"+a+")");t.fillStyle=n,t.fillRect(0,0,128,128);const i=new nl({map:new Vn(e),color:16774351,blending:Wa,transparent:!0,depthWrite:!1}),r=new st;for(let o=0;o<96;o+=8){const a=o*Math.PI/48;if(Math.cos(a)<-.88)continue;const c=new Ou(i);c.position.set(Math.sin(a)*40.38,13,34+Math.cos(a)*40.38),c.scale.set(10,5.6,1),r.add(c)}return s.add(r),{group:r,mat:i}}function Tx(s,e,t,n,i){const r=new s0(16775403,16766910,1.85),o=[0,1].map(()=>{const B=new Dc(16772308,2.25);return B.castShadow=!0,Object.assign(B.shadow.camera,{left:-21,right:21,bottom:-21,top:21,near:.2,far:84}),B.shadow.normalBias=.018,s.add(B,B.target),B}),a=[-1,1].map(B=>{const U=new Dc(14871807,0);return U.position.set(32*B,16,47),U.target.position.set(0,0,32),s.add(U,U.target),U}),c=new $u(16759918,0,18);c.position.set(-6,5,-6),s.add(c,r);const l=wx(s),{dome:u,uniforms:h}=Sx(s),f=yx(s,h),d=Ex(s,h),p=Mx(s);e.surface.weather(h);const _=document.createElement("canvas");_.width=2,_.height=256;const g=new Vn(_);g.colorSpace=Mt,s.background=g,s.fog=new tl(12971519,105,193);let m,x=0,M=0,v=0,E=!1,y=0,w=0;const R=new Ie,S=new Ie,b=new L(-.65,.68,.34);if(i){t.replaceChildren();for(const[B,U]of Object.entries({day:"Daylight",afternoon:"Afternoon",rain:"Rain",clearing:"Clearing",sunset:"Sunset",night:"Floodlights"}))t.add(new Option(U,B));Object.hasOwn(Wh,n.get("weather"))&&(t.value=n.get("weather"))}function A(B){var U;for(const K of o)K.shadow.mapSize.x!==B&&((U=K.shadow.map)==null||U.dispose(),K.shadow.map=null,K.shadow.mapSize.set(B,B))}function D(B,U){const{s:K,pending:I,g:J}=B;x=K.minute,E=!!K.rain&&!I,E?B.dryAt=x+K.rain.left+ao:B.dryAt>x+ao+.001&&delete B.dryAt;const F=(B.dryAt??-1)-x;M=E?.25+.75*Ni(K.rain.total-K.rain.left,0,2):.48*Ni(F,0,ao);const q=J.ballsToRain,z=q!=null&&q<=3?(4-q)*.24:0,te=E?1:Math.max(z,.38*Ni(F,1,ao));v=ze.damp(v,te,2.4,U),y+=U}function O(B,U,K,I){i&&(x=Wh[t.value],E=t.value==="rain",M=E?1:t.value==="clearing"?.24:0,v=E?1:t.value==="clearing"?.22:0,y=B);const J=x>=330;if(m!==J){m=J;const oe=_.getContext("2d"),fe=oe.createLinearGradient(0,0,0,256);fe.addColorStop(0,J?"#504e96":"#69b9ee"),fe.addColorStop(.42,J?"#ffad76":"#d3f1fb"),fe.addColorStop(1,J?"#e78965":"#98d8f5"),oe.fillStyle=fe,oe.fillRect(0,0,2,256),g.needsUpdate=!0}u.position.copy(I.position);const F=Ni(x,209,328),q=Ni(x,329,392),z=-.88+1.17*Ni(x,0,365),te=.76+.49*Math.sin(Math.PI*x/340)-.55*F;h.sunDir.value.set(Math.sin(z)*Math.cos(te),Math.sin(te),-Math.cos(z)*Math.cos(te)).normalize(),h.wind.value.set(y*.0052,y*.0019+.16),f.eastVisible=I.position.x<40,h.gold.value=F,h.night.value=q,h.storm.value=v,h.wet.value=M,h.shower.value=Number(E),h.seconds.value=y,d.visible=E,w++;for(const[oe,fe]of o.entries()){const $=fe.target.position.z!==U;fe.target.position.z=U,oe?(fe.position.copy(h.sunDir.value).lerp(b,q).normalize().multiplyScalar(36).add(fe.target.position),fe.color.set(16773078).lerp(R.set(16753235),F).lerp(S.set(16773850),q),fe.intensity=(2.42-.63*F)*(1-.32*q)*(1-.89*v)):(fe.position.set(-15,J?7:24,U+14),fe.color.set(J?16754004:16772308)),($||!fe.shadow.map||w%(K===0?2:4)===0)&&(fe.shadow.needsUpdate=!0)}}function G(B,U){const K=m,I=h.gold.value,J=h.night.value,F=B?Ni(x,292,355):Number(K);h.stageTwo.value=Number(B),u.visible=B,e.selectBackdrop(B),f.select(B),l.group.visible=B&&F>0,l.mat.opacity=F*.92,p.visible=B&&E&&(i||e.players.every(te=>!te.g.visible)),i&&(e.square.visible=!p.visible),d.geometry.setDrawRange(0,B?10600:4e3),o[0].visible=!B,o[1].visible=B;const q=o[Number(B)].shadow;U.shadowMap.needsUpdate=q.needsUpdate,q.needsUpdate=!1;for(const te of a)te.intensity=F*(B?1.22:.86);e.lights(F),c.intensity=F*70;const z=s.fog;if(!B){r.color.set(K?10136570:16775403),r.intensity=K?1.26:1.85,r.groundColor.set(16766910),z.color.set(K?16756086:12971519),z.near=105,z.far=193;return}r.color.set(15202047).lerp(R.set(16766134),I).lerp(S.set(9808877),J).lerp(S.set(12834797),v),r.groundColor.set(16179140).lerp(R.set(14133652),I).lerp(S.set(10267596),v),r.intensity=1.81-.45*I-.21*J+.04*v,z.color.set(13626106).lerp(R.set(16756342),I).lerp(S.set(6771576),J).lerp(S.set(9019313),v),z.near=57-43*v,z.far=164-61*v}return{match:D,resize:A,update:O,apply:G,get raining(){return i?t.value==="rain":E}}}function Ax(s,e,t,n,i){let r;const o=i?"v3":n.get("compare");let a=o==="pair",c=a||o==="split"?.5:o==="v2"?1:0;function l(h){r=h;const f=document.createElement("div");f.className="surfaceComparison",f.innerHTML='<div class="surfaceBar" role="group" aria-label="Visual comparison"><button type="button" aria-label="Show v2">V2</button><button type="button" aria-label="Compare versions">Split</button><button type="button" aria-label="Show v3">V3</button><button type="button" aria-label="Side by side">Pair</button></div><div class="seam"><span role="slider" tabindex="0" aria-label="Move comparison divider" aria-valuemin="5" aria-valuemax="95">‹ ›</span></div>';const d=f.querySelectorAll("button"),p=f.querySelector(".seam"),_=p.firstChild;function g(x,M=!1){a=M,f.classList.toggle("paired",M),t.toggleAttribute("data-paired",M),c=x,p.hidden=c===0||c===1,p.style.left=c*100+"%",_.setAttribute("aria-valuenow",Math.round(c*100));const v=M?3:c===1?0:c===0?2:1;d.forEach((E,y)=>E.setAttribute("aria-pressed",String(y===v)))}d.forEach((x,M)=>x.onclick=()=>g(M===3?.5:1-M*.5,M===3));const m=x=>Math.max(.05,Math.min(.95,x));_.onpointerdown=x=>_.setPointerCapture(x.pointerId),_.onpointermove=x=>{_.hasPointerCapture(x.pointerId)&&g(m(x.clientX/t.clientWidth))},_.onkeydown=x=>{["ArrowLeft","ArrowRight"].includes(x.key)&&(x.preventDefault(),g(m(c+(x.key==="ArrowLeft"?-.05:.05))))},g(c,a),h.append(f)}function u(h,f,d){const p=t.clientWidth,_=t.clientHeight,g=x=>{e.apply(x),s.apply(x,h),h.render(f,d)};if(!r||r.classList.contains("arrival"))return g(!0);if(c===0||c===1)return g(c===0);const m=Math.round(p*c);h.setScissorTest(!0);try{a&&h.setViewport(-p/4,0,p,_),h.setScissor(0,0,m,_),g(!1),a&&h.setViewport(p/4,0,p,_),h.setScissor(m,0,p-m,_),g(!0)}finally{h.setScissorTest(!1),h.setViewport(0,0,p,_)}}return{mount:l,render:u}}const Ro=typeof matchMedia=="function"?matchMedia("(max-width:600px) and (orientation:portrait), (max-height:520px) and (max-width:1050px) and (orientation:landscape)"):{matches:!1},Xh=typeof matchMedia=="function"?matchMedia("(max-width:600px) and (orientation:portrait)"):{matches:!1},ai={Pints:["#ffb738","Head to The Twelfth Man for drinks",'<path fill="#d4fbff" d="M5 3h22l-3 26H8z"/><path fill="#f69717" d="M7 8h18l-2 18H9Z"/><path fill="#ffd444" stroke="none" d="M9 9h8v16h-6Z"/><path fill="#fffee3" d="M5 10Q1 6 6 4Q9 0 13 3Q17-1 21 3Q30 2 27 10H15v4a2 2 0 0 1-4 0v-4Z"/><path stroke="white" d="M11 17l.5 5M20 13v1m-2 4v1"/>'],"Beefy’s":["#ff8651","Get food at Beefy’s Burgers",'<rect x="3" y="17" width="26" height="11" rx="5" fill="#ffb53b"/><rect x="2" y="14" width="28" height="9" rx="4" fill="#954022"/><path fill="#ffcf32" d="M3 16h26l-9 6-5-4z"/><rect x="3" y="11" width="26" height="6" rx="3" fill="#ff5338"/><path fill="#91e24d" d="M2 11h28v4l-5-1-4 2-6-2-4 2-5-2-4 1Z"/><path fill="#ffa82b" d="M2 12C2-1 30-1 30 12z"/><path stroke="#fff3ab" stroke-width="2" d="M9 8l1-1m5-1h1m5 1 1 1"/>'],Toilets:["#44d3fc","Go to Fine Leg Toilets",'<rect x="2" y="2" width="28" height="28" rx="7" fill="#287be8"/><path d="M16 6v20" stroke="#8cecff"/><g fill="#fff9e8" stroke="none"><circle cx="9.5" cy="9" r="2.6"/><circle cx="22.5" cy="9" r="2.6"/><path d="M7 12h5l2 9h-3v5H8v-5H5zM19 12h7v8h-1.6v6h-4v-6H19z"/></g>'],Save:["#75edcf","Save this match on this device",'<path fill="#49d2bd" d="M3 3h21l5 5v21H3z"/><path fill="#174360" d="M8 3h14v10H8z"/><path fill="#c2e9fc" d="M16 4h4v7h-4z"/><path fill="#fff6db" d="M7 29V17h18v12z"/><path stroke="#fa8050" d="M11 21h10m-10 4h7"/>'],Settings:["#cc96ff","Graphics, lighting and sound",'<path fill="#bd92ff" d="M12 2h8l1 4 3 1 4-1 3 6-4 3v3l3 3-4 6-4-2-2 1-1 4h-7l-1-4-3-2-4 1-3-6 4-3v-3l-2-3 4-5 3 2z"/><circle cx="16" cy="16" r="8" fill="#8764d3"/><circle cx="16" cy="16" r="5" fill="#fff1b4"/>'],Pause:["#ffcf56","Pause play · P",'<rect x="5" y="4" width="9" height="24" rx="3" fill="#ffc332"/><rect x="18" y="4" width="9" height="24" rx="3" fill="#ffc332"/><path d="M8 8v13M21 8v13" stroke="#fff6b5"/>'],Resume:["#62e6a3","Resume play · P",'<path fill="#52e699" d="M6 5q0-4 4-2l18 11q3 2 0 4L10 29q-4 2-4-2Z"/><path stroke="#cdffb5" d="M10 8v14"/>'],speed:["#fc924d","Change match speed",'<path fill="#ff8045" d="M15 5l16 11-16 11Z"/><path fill="#ffdc50" d="M2 5l16 11L2 27Z"/>'],"Find seats":["#a2ed70","Skip the walk to Row A",'<rect fill="#52c392" x="5" y="4" width="22" height="17" rx="5"/><path stroke="#d8fd98" d="M10 9h12m-12 4h12"/><path stroke="#eee4cc" stroke-width="4" d="M7 21v7m18-7v7"/><rect fill="#98df60" x="2" y="17" width="28" height="7" rx="3"/>']};ai.Quit=["#ff9985","Return to the title screen",'<path fill="#ffad83" d="M4 4h15v5h-3V7H7v18h9v-2h3v5H4z"/><path fill="#ffefb7" d="M21 9l8 7-8 7v-5H11v-4h10z"/>'];ai.Water=["#4bd9ff","Water",'<path fill="#72dbff" d="M16 2Q4 16 5 20a11 11 0 0 0 22 0Q27 15 16 2Z"/><path fill="none" stroke="#f2fdff" stroke-width="3" d="M10 19q-1 5 4 6"/>'];ai.Chips=["#ff8757","Chips",'<path fill="#ffc937" d="M4 16V5h5v10V2h5v12l2-9 5 1-1 8 4-11 5 2-5 15z"/><path fill="#f24c34" d="M2 12q14 7 28 0l-4 17H6Z"/><circle fill="#ffdb65" cx="16" cy="22" r="4"/>'];ai.Sausage=["#ffb052","Sausage roll",'<g transform="rotate(-28 16 16)"><rect x="2" y="8" width="28" height="16" rx="7" fill="#ffbd56"/><ellipse cx="25" cy="16" rx="5" ry="7" fill="#ffda7a"/><ellipse cx="25" cy="16" rx="3" ry="5" fill="#b75236"/><path stroke="#bc602b" d="M8 13l3-4m2 4 3-4"/></g>'];ai.Leave=["#ff9283","Leave",'<path fill="#fe8351" d="M3 15 15 4v7h12v9H15v7z"/>'];ai.Bet=["#d185ff","Accept bet and walk to Silly Mid Odds",'<rect x="3" y="5" width="26" height="22" rx="4" fill="#eeeaff"/><path stroke="#6862cb" d="M7 10h16M7 15h10m-10 5h7"/><circle cx="23" cy="21" r="8" fill="#ffcf51"/><path fill="none" d="M26 18q-4-4-5 0l1 5h-2 6m-6-3h4"/>'];const Rx={One:"Pints",Two:"Pints",Water:"Water",Burger:"Beefy’s",Chips:"Chips",Sausage:"Sausage",Leave:"Leave",Later:"Leave"},of='<path fill="#66defb" d="M2 11h6l9-8v26l-9-8H2Z"/><path d="M8 11v10" stroke="#2963a9"/>';ai.Mute=["#75dbff","Mute all sound",of+'<path fill="none" stroke="#84ffff" stroke-width="3" d="M21 11q5 5 0 10m4-15q10 10 0 20"/>'];ai["Sound on"]=["#ff726d","Turn sound back on",of+'<path stroke="#ff7b68" stroke-width="4" d="M21 12l8 8m0-8-8 8"/>'];function af(s,e){const t=document.createElement("span");t.role="tooltip",t.className="matchTip",t.textContent=e,s.append(t);const n=()=>{var a;const i=s.getBoundingClientRect(),r=t.offsetWidth/2;if(((a=s.parentElement)==null?void 0:a.id)==="strip"){t.style.left=i.right+10+"px",t.style.top=i.top+i.height/2+"px";return}const o=i.left+i.width/2;t.style.left=i.width/2+Math.max(r+6-o,Math.min(0,innerWidth-6-r-o))+"px"};s.addEventListener("pointerenter",n),s.addEventListener("focus",n),s.addEventListener("keydown",i=>{i.key==="Escape"&&(t.hidden=!0)});for(const i of["blur","pointerleave"])s.addEventListener(i,()=>t.hidden=!1)}function tM(s,e){var c;const t=e.endsWith("×"),n=Rx[e.split(" ")[0]],i=ai[t?"speed":n||e];if(!i)return;const[r,o,a]=i;if(s.setAttribute("aria-label",e),s.style.setProperty("--accent",r),s.classList.add("symbol"),s.innerHTML='<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" stroke="#102938" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.5">'+a+"</svg>",t&&(s.classList.add("speed"),s.append(e)),n){const l=e.startsWith("One")?"1×":e.startsWith("Two")?"2×":"";if(l==="2×"){const h=s.querySelector("svg"),f=document.createElement("div");f.className="pintPair",s.prepend(f),f.append(h,h.cloneNode(!0))}const u=(c=e.match(/£[\d.]+/))==null?void 0:c[0];if(l||u){s.classList.add("priced");const h=document.createElement("small");if(h.textContent=u||"",s.append(h),l){const f=document.createElement("span");f.className="qty",f.textContent=l,s.append(f)}}}af(s,n?e:t?o+" · "+e:o)}const cf=(s,e,t)=>Ro.matches?0:s<=e&&t?-24:Math.min(44,e*.05);function nM({camera:s,renderer:e,view:t,el:n}){const i=e.domElement,r=["Match","Follow","Pitch","Seat","Overhead","Crease","Bowler","Stand","The Twelfth Man","Beefy’s","Silly Mid Odds","Fine Leg","Ground"],o=document.createElement("div");o.id="matchCamera",o.innerHTML='<select aria-label="Camera view"></select><button aria-label="Zoom out">−</button><button aria-label="Reset view">↺ 100%</button><button aria-label="Zoom in">+</button>';const[a,c,l,u]=o.children;for(const z of[c,l,u])af(z,z.getAttribute("aria-label"));for(const z of r)a.add(new Option(z,z));let h=1,f=.5,d=.5;const p=n("matchLog"),_=[p,n("comment")],g=new Map;let m,x,M,v,E=.5,y=.5,w=1,R=!1;function S(){m=i.clientWidth,x=i.clientHeight,M=m-(p.open&&p.classList.contains("expanded")&&m>x&&!Ro.matches?p.offsetWidth+16:0),v=cf(m,x,p.open),s.zoom=["Pitch","Ground"].includes(a.value)?Math.min(1,M/(1.4*x)):1,Ro.matches&&m<x&&(s.zoom=Math.min(s.zoom,.83)),b()}function b(){s.setViewOffset(M,x,(E-w/2)*M,(y-w/2)*x-v*w,m*w,x*w)}function A(){const z=.5/h,te=fe=>Math.min(1.22-z,Math.max(z-.22,fe));f=te(f),d=te(d);const oe="↺ "+Math.round(h*100)+"%";l.firstChild.textContent!==oe&&(l.firstChild.textContent=oe),c.disabled!==(h===1)&&(c.disabled=h===1),u.disabled!==(h===4)&&(u.disabled=h===4),R=!0}function D(z,te=.5,oe=.5){const fe=h;h=Math.min(4,Math.max(1,h*z)),f+=(te-.5)*(1/fe-1/h),d+=(oe-.5)*(1/fe-1/h),A()}function O(){h=w=1,f=d=E=y=.5,A(),S()}a.onchange=O,l.onclick=()=>{a.value="Match",O()},c.onclick=()=>D(.7),u.onclick=()=>D(1.4);const G=new AbortController,B=(z,te,oe)=>z.addEventListener(te,oe,{signal:G.signal,passive:!1});B(window,"resize",S),B(p,"toggle",S),B(p.querySelector("button"),"click",S),B(n("quality"),"change",S);const U=z=>i.hasAttribute("data-paired")?(z+(z<m/2?m/4:-m/4))/M:z/M;B(i,"wheel",z=>{z.preventDefault();const te=z.deltaMode===1?20:z.deltaMode===2?x:1;if(!z.ctrlKey&&(z.shiftKey||z.altKey||Math.abs(z.deltaX)>Math.abs(z.deltaY))){z.altKey?d+=z.deltaY*te/(x*h):f+=(z.deltaX||z.deltaY)*te/(M*h),A();return}D(Math.exp(-z.deltaY*te*.0035),U(z.clientX),(z.clientY-v)/x)});let K=!1,I=!1;function J(){if(!K)return;K=!1,I=!0;const[z,te]=g.values(),oe=te?(z.x-z.px+te.x-te.px)/2:z.x-z.px,fe=te?(z.y-z.py+te.y-te.py)/2:z.y-z.py;if(f-=oe/(M*h),d-=fe/(x*h),te){const $=Math.max(1,Math.hypot(z.x-te.x,z.y-te.y)),k=Math.max(1,Math.hypot(z.px-te.px,z.py-te.py));D($/k,U((z.x+te.x)/2),((z.y+te.y)/2-v)/x)}else A();for(const $ of g.values())$.px=$.x,$.py=$.y}B(i,"pointerdown",z=>{g.size>=2||z.pointerType==="mouse"&&z.button>1||(z.preventDefault(),J(),i.style.cursor="grabbing",i.setPointerCapture(z.pointerId),g.set(z.pointerId,{x:z.clientX,y:z.clientY,px:z.clientX,py:z.clientY}))}),B(i,"pointermove",z=>{const te=g.get(z.pointerId);te&&(te.x=z.clientX,te.y=z.clientY,K=!0)});for(const z of["pointerup","pointercancel","lostpointercapture"])B(i,z,te=>{g.has(te.pointerId)&&(J(),g.delete(te.pointerId),g.size||(i.style.cursor="grab"))});function F(z){if(J(),!R)return;const te=1/h,oe=I||Math.max(Math.abs(te-w),Math.abs(f-E),Math.abs(d-y))<1e-4,fe=oe?1:1-Math.exp(-24*z);E+=(f-E)*fe,y+=(d-y)*fe,w+=(te-w)*fe,R=!oe,I=!1,b()}function q(){a.selectedIndex=(a.selectedIndex+1)%r.length,O()}return B(window,"keydown",z=>{document.querySelector("dialog[open]")||z.ctrlKey||z.metaKey||z.altKey||((z.key==="+"||z.key==="=")&&u.click(),z.key==="-"&&c.click(),z.key==="0"&&l.click())}),i.style.cursor="grab",O(),{next:q,update:F,get aspect(){return s.aspect},clearBall(z){for(const te of _){const oe=z&&te.getBoundingClientRect(),fe=oe&&z.x>oe.left-20&&z.x<oe.right+20&&z.y>oe.top-20&&z.y<oe.bottom+20;te.classList.toggle("makeRoom",!!fe)}},get automatic(){return a.value==="Match"&&h===1&&!p.classList.contains("expanded")},render(z,te){if(o.isConnected||n("cameraBay").append(o),a.value==="Match")te();else if(a.value==="Follow")z();else if(a.selectedIndex<8||a.value==="Ground")t(a.value);else{const oe=-12+(a.selectedIndex-8)*8;s.position.set(oe-.6,5.1,2.9),s.lookAt(oe,4.45,-7.65)}},dispose(){G.abort(),o.remove(),s.zoom=1,s.clearViewOffset(),i.style.cursor=""}}}const Vi=[{gents:0,ladies:3},{gents:5,ladies:4},{gents:8,ladies:7},{gents:15,ladies:10},{gents:19,ladies:23},{gents:24,ladies:27}].flatMap(s=>Object.entries(s).map(([e,t])=>({door:e,profile:t}))),Co=new WeakMap,Cx={patrons:["fan-1","fan-2"],serving:[]};function fl(s){let e=Co.get(s);e||(e={ids:new Map,next:0},Co.set(s,e));const{ids:t}=e,n=[...(s.serving||[]).map(r=>r.patron),...s.patrons];for(const r of t.keys())n.includes(r)||t.delete(r);const i=new Set(t.values());for(const r of n)if(!(!r.startsWith("fan-")||t.has(r))){if(i.size===Vi.length)throw Error("Fine Leg crowd exceeds queue capacity");for(;i.has(e.next);)e.next=(e.next+1)%Vi.length;t.set(r,e.next),i.add(e.next),e.next=(e.next+1)%Vi.length}return t}function iM(s){return{ids:[...fl(s)],next:Co.get(s).next}}function sM(s,e){const t=i=>Number.isInteger(i)&&i>=0&&i<Vi.length;if(!t(e==null?void 0:e.next)||!Array.isArray(e.ids)||e.ids.length>Vi.length)return;const n=new Map;for(const i of e.ids){if(!Array.isArray(i)||typeof i[0]!="string"||!i[0].startsWith("fan-")||!t(i[1]))return;n.set(i[0],i[1])}new Set(n.values()).size===n.size&&Co.set(s,{ids:n,next:e.next})}function Fc(s){var e;return((e=Vi[s])==null?void 0:e.door)??"gents"}function lf(s,e="gents"){const t=e==="gents"?-1:1;return s>=6?[t*2.94,3.14-(s-6)]:[t*(s%2?1.94:.84),1.19+Math.floor(s/2)*.99]}function Px(s,e="mike"){const t=fl(s);let n=0;for(const i of s.patrons){if(i===e)break;Fc(t.get(i))==="gents"&&n++}return n}function Ix(s,e){const t=fl(s);for(const r of s.serving||[]){const o=r.patron,a=t.get(o),c=Fc(a)==="gents"?-1:1,l=[.84,1.94].map(f=>c*f),u=l.find(f=>!e.some(d=>d.x===f)),h=l.find(f=>!e.some(d=>d.x===f&&d.dz<0));e.push({id:o,slot:a,x:u??h,dz:u==null?-1:0,activity:r})}const n={gents:0,ladies:0},i=s.patrons.map(r=>{const o=t.get(r),a=Fc(o),[c,l]=lf(n[a]++,a);return{id:r,slot:o,x:c,dz:l}});return{serving:e,waiting:i}}function hf(s){if(s>=12)return[s%2?2.91:-2.91,3.14];const e=Math.floor(s/4);return[((e%2?3-s%4:s%4)-1.5)*1.15,1.25+e*.99]}function uf(s,e){return e==="toilet"?s==="mike"?-1.94:-.84:s==="mike"?-.62:.62}function Lx(s,e){var r;const t=s==null?void 0:s.queues[e],n=[];for(const o of["mike","jb"]){const a=s==null?void 0:s[o];(a==null?void 0:a.place)===e&&!a.travelling&&["ordering","service"].includes((r=a.activity)==null?void 0:r.kind)&&n.push({id:o,x:uf(o,e),activity:a.activity,order:a.barChoice})}if(e==="toilet")return Ix(t||Cx,n);for(const o of(t==null?void 0:t.serving)||[]){const a=o.patron,c=[-1.86,1.86,-.62,.62];n.some(u=>u.x<0)&&!n.some(u=>u.x>0)&&c.reverse();const l=c.find(u=>!n.some(h=>Math.abs(h.x-u)<1));l!=null&&n.push({id:a,x:l,activity:o})}const i=((t==null?void 0:t.patrons)||["fan-1","fan-2"]).map((o,a)=>{const[c,l]=hf(a);return{id:o,x:c,dz:l}});return{serving:n,waiting:i}}const _s={seats:0,bar:-12,food:-4,bookies:4,toilet:12},ff=s=>[-12.6+1.8*s,2.02,-3.05],df=s=>[(s-.5)*1.14,.015,3.12];function Dx(s,e,t){const n=ff(s),i=df(s),r=-4.56,o=3.98,a=r-n[0],c=o-n[2],l=i[0]-r,u=a+c+l,h=Math.min(u,e*2.64),f=e-u/2.64,d=Math.min(1,Math.max(0,f/.33)),p=Math.min(1,Math.max(0,(f-.33)/.91));let _;if(h<a)_=[n[0]+h,n[1],n[2],Math.PI/2];else if(h<a+c){const g=n[2]+h-a,m=.015+2.005*Math.max(0,1-(g-n[2])/6.1);_=[r,m,g,0]}else{const g=o+(i[2]+.98*t-o)*d;_=[r+h-a-c,i[1],g,Math.PI/2*(1-d)]}return f>=.33&&(_=[...i,0]),{pos:_,walking:f<.33,sit:p}}function Nx(s,e,t,n,i){var R;const r=df(e),o=S=>S==="seats"?r:[_s[S]+uf(e?"jb":"mike",S),2.025,S==="bar"||S==="food"?-6.64:-6.86],a=s.travelling;if(!a&&t<1)return Dx(e,t*9,.49).pos;if(!a)return[...o(s.place),s.place==="seats"?0:Math.PI];const{from:c,to:l}=a,u=(_s[c]||_s[l])<0?-4.56:4.56,h=c==="seats"?l:c,f=S=>[_s[S]+(S==="toilet"?-2.72:e?2.72:-2.72),2.02,-3.05],d=Math.max(0,Math.min(1,1-(a.left-i*.28)/a.total)),p=l!=="seats";if(p&&d>=.8){const[S,b]=l==="toilet"?lf(Px(n[l],null)):hf(((R=n[l])==null?void 0:R.patrons.length)||0),A=f(l),D=(d-.8)*5,O=_s[l]+S,G=-6.86+b,B=Math.min(1,D/.5),U=Math.max(0,2*D-1);return[A[0]+(O-A[0])*B,2.025,A[2]+(G-A[2])*U,D<.5?Math.sign(O-A[0])*Math.PI/2:Math.PI]}const _=a.redirectedFrom,g=_&&Nx({...s,travelling:_},e,1,n,0).slice(0,3);if(a.spilled&&a.left>a.total)return[...g,.16];const m=g?[g,...g[2]>-3.05?[[_s[c]<0?-4.56:4.56,2.02,-3.05]]:[],f(l)]:c!=="seats"&&l!=="seats"?[o(c),f(c),f(l)]:[r,[r[0],.02,3.94],[u,.02,3.94],[u,2.02,-3.05],f(h)];l==="seats"&&(m.push(o(h)),m.reverse());const x=m.slice(1).map((S,b)=>Math.hypot(S[0]-m[b][0],S[2]-m[b][2]));let M=Math.min(1,p?d/.8:d)*x.reduce((S,b)=>S+b,0),v=0;for(;v<x.length-1&&M>x[v];)M-=x[v++];const E=m[v],y=m[v+1],w=x[v]?Math.min(1,M/x[v]):1;return[...E.map((S,b)=>S+(y[b]-S)*w),Math.atan2(y[0]-E[0],y[2]-E[2])]}function rM({camera:s,world:e,pose:t,el:n},i){e.players.forEach(o=>o.g.visible=!1),e.clock(0),n("caption").textContent="Riverside  •  England v "+i.s.opponent;let r=0;return o=>{r+=Math.min(o,1/30),e.update(0,"waiting",r),pf(s,r);for(let a=0;a<2;a++)t(a,"Idle",r,...ff(a),Math.PI/2);return r>=3.2}}const qh=new L,Ux=new L(-9,5.38,4.25),Fx=new L(-11.25,3.12,-2.5);function pf(s,e,t=innerWidth,n=innerHeight){const i=-Math.PI*.24*(1-ze.smoothstep(e,0,2.1)),r=ze.smoothstep(e,.55,3.2),o=(1-.2**r)/.8;s.setViewOffset(t,n,0,-cf(t,n,!0)*r,t,n),s.position.set(36*Math.sin(i),23+5*Math.sin(i/2),34+36*Math.cos(i)).lerp(Ux,o),qh.set(0,2,34).lerp(Fx,o),s.lookAt(qh)}const Js=new L;function mn(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;Js.copy(e),Js[n]=0,Js.normalize();const l=.5*o/(o+a),u=1-Js.angleTo(s)/c;return Math.sign(Js[t])===1?u*l:a/(o+a)+l+l*(1-u)}class ks extends Tt{constructor(e=1,t=1,n=1,i=2,r=.1){const o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const c=new L,l=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,_=new L,g=.5/o;for(let m=0,x=0;m<h.length;m+=3,x+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/p)){case 0:_.set(1,0,0),d[x+0]=mn(_,l,"z","y",r,n),d[x+1]=1-mn(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[x+0]=1-mn(_,l,"z","y",r,n),d[x+1]=1-mn(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[x+0]=1-mn(_,l,"x","z",r,e),d[x+1]=mn(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[x+0]=1-mn(_,l,"x","z",r,e),d[x+1]=1-mn(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[x+0]=1-mn(_,l,"x","y",r,e),d[x+1]=1-mn(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[x+0]=mn(_,l,"x","y",r,e),d[x+1]=1-mn(_,l,"y","x",r,t);break}}static fromJSON(e){return new ks(e.width,e.height,e.depth,e.segments,e.radius)}}const cn=L,jh=new cn(0,-1,0),Tn=(s,e,t)=>ze.smootherstep(s,e,t),ln=new ks(1,1,1,2,.09),Oc=16773583,_o=15182921,La=1197369;function Hi(s,e,t){const n=s["arm"+e],i=s["fore"+e],r=t.clone().sub(n.position),o=Math.min(1.23,r.length());r.normalize();const a=new cn(e*.74,-1,-.35);a.addScaledVector(r,-a.dot(r)).normalize();const c=r.clone().multiplyScalar(o/2).addScaledVector(a,Math.sqrt(.619**2-(o/2)**2));n.quaternion.setFromUnitVectors(jh,c.clone().normalize()),i.quaternion.copy(n.quaternion).invert().multiply(new Ft().setFromUnitVectors(jh,r.multiplyScalar(o).sub(c).normalize())),s["fist"+e].visible=!0;for(let l=0;l<4;l++)s["digit"+e+"_"+l].rotation.z=e*.58}function Po(s,e,t){const n=s.localToWorld(e.position.clone());n.z-t>=-7.44||(n.z=-7.44+t,s.worldToLocal(n),e.position.copy(n))}function Yh(s,e,t,n){const i=new st;e.add(i),i.position.set(t,0,n),i.userData.pint="carry";const r=[[0,0],[.124,0],[.13,.04],[.15,.39],[.171,.415],[.174,.461],[.153,.493],[.157,.566],[0,.566]],o=new Yi(r.map(([c,l])=>new Ee(c,l)),24);s(i,14910483,0,.045,0,1,1,1,o);const a=new It(1,1,1,24);for(const[c,l,u,h]of[[.056,.132,.03,16765814],[.515,.164,.014,16756775],[.61,.16,.083,Oc],[.656,.166,.014,16776433]])s(i,h,0,c,0,l,u,l,a);s(i,16768650,-.066,.29,.126,.025,.329,.017,ln).rotation.x=.05;for(let c=0;c<4;c++)s(i,16765291,.05+.028*Math.sin(c*4),.14+c*.078,.132,.019,.025,.019);return i}function Ox(s,e){const t=new st,n=s.rig;n.body.add(t),e(t,La,0,0,0,1.21,.09,1.02,ln);for(const o of[-1,1])e(t,La,0,.09,o*.49,1.22,.16,.06,ln),e(t,_o,0,.18,o*.49,1.23,.028,.067,ln),e(t,La,.583*o,.084,0,.063,.15,.96,ln),e(t,_o,.62*o,.087,0,.14,.068,.56,ln);const i=[];for(const o of[-.263,.263])for(const a of[-.221,.221])e(t,_o,o,.063,a,1,1,1,new Ki(.177,.024,8,24)).rotation.x=Math.PI/2,i.push(Yh(e,t,o,a));const r=[-1,1].map(o=>Yh(e,n.body,.53*o,.82));return t.visible=!1,r.forEach(o=>o.visible=!1),(o,a,c)=>{const l=o.travelling,u=(l==null?void 0:l.from)==="bar"&&l.to==="seats"?o.carriedPints+o.heldPints:0,h=(l==null?void 0:l.spilled)&&l.left>l.total;if(t.visible=h||u>=3,r.forEach((d,p)=>d.visible=u===2||u===1&&p===0),h){const d=Math.max(0,1.5-(l.left-l.total)/.28+c),p=Math.min(1,d/.5)**2,_=Math.max(0,1-Math.abs(d-.59)/.09);t.position.set(0,.4-2.41*p+.16*_,.91+.55*p),t.rotation.set(.65*Math.sin(p*Math.PI),.32*p,.21*Math.sin(p*Math.PI)),i.forEach((g,m)=>{g.visible=!0;const x=Tn(d,.18+m*.028,.66+m*.035);g.rotation.set(x*1.52,0,(m<2?1:-1)*x*.38),g.position.set((m<2?-1:1)*(.263+.21*x),.14*x+.24*Math.sin(x*Math.PI),(m%2?1:-1)*(.221+.26*x)+.37*x)}),n.head.rotation.set(.46*Tn(d,0,.46),.19*Math.sin(d*13)*Tn(d,.46,.65),0);for(const g of[-1,1])Hi(n,g,new cn(g*(.65+.27*Tn(d,.14,.7)),.4+.19*Math.sin(d*3),.83-.48*Tn(d,.12,.65)));return}if(!u)return;s.cup.visible=!1;const f=1-Tn((l.total-l.left)/.28+c,.16,.58);if(t.visible){i.forEach((d,p)=>{d.visible=p<u,d.position.set(p<2?-.263:.263,0,p%2?.221:-.221),d.rotation.set(0,0,0)}),t.position.set(0,.4+.48*f+.016*Math.sin(a*9),.91),Po(n.body,t,.43),t.rotation.set(-.02,.012*Math.sin(a*4),.021*Math.sin(a*6));for(const d of[-1,1])Hi(n,d,new cn(.655*d,.065,-.08).applyQuaternion(t.quaternion).add(t.position))}else for(const[d,p]of r.entries()){if(!p.visible)continue;p.position.z=.82,p.position.x=d?.53:-.53,p.position.y=.29+.53*f+.033*Math.sin(a*6+d*Math.PI),Po(n.body,p,.11);const _=d?1:-1;Hi(n,_,p.position.clone().add(new cn(_*.146,.26,-.074)))}}}function Bx(s,e){const t=s.rig,n=new st,i={};t.body.add(n);for(const h of["burger","chips","sausage-roll"]){const f=new st;n.add(f),i[h]=f,f.userData.snack=h}const r=i.burger;for(const[h,f,d,p]of[[-.155,.122,.6,14981698],[-.085,.085,.64,7908676],[-.025,.115,.63,7812886],[.045,.065,.63,14956321],[.123,.216,.6,15838024]])e(r,p,0,h,0,d,f,d);e(r,16762155,0,.022,0,.5,.037,.5,ln).rotation.y=.28;for(let h=0;h<10;h++)e(r,Oc,.178*Math.cos(h*2.4),.215,.15*Math.sin(h*2.4),.038,.016,.021);const o=i["sausage-roll"];e(o,14719549,0,0,0,.318,.292,.698,new ks(1,1,1,4,.24));for(const h of[-1,1])e(o,9782825,0,0,h*.34,.21,.188,.044);for(let h=-2;h<=2;h++)e(o,10967325,0,.136,h*.109,.176,.014,.021,ln).rotation.y=.38;const a=i.chips;e(a,12661286,0,0,0,.48,.42,.31,ln);for(let h=-2;h<=2;h+=2)e(a,Oc,h*.08,0,.156,.058,.38,.009,ln);e(a,_o,0,.19,0,.49,.044,.32,ln);const c=[];for(let h=0;h<8;h++){const f=e(a,h%2?16764237:16756523,(h%4-1.5)*.094,.272+.046*Math.sin(2*h),h<4?.072:-.06,.076,.34,.076,ln);f.rotation.z=(1.5-h%4)*.16,c.push(f)}const l=e(t.body,16760893,0,0,0,.075,.075,.36,ln);l.userData.snack="chip",n.visible=l.visible=!1;function u(h,f){if(n.visible=(h==null?void 0:h.kind)==="eating",l.visible=!1,!n.visible)return;const d=h.purchase,p=ze.clamp(1-(h.left-f)/h.total,0,.99999);for(const w in i)i[w].visible=w===d;const _=d==="chips",g=d==="burger",m=p*(_?8:g?5:4),x=m%1,M=Math.floor(m)+(x>.49?1:0),v=Tn(x,.09,.36)*(1-Tn(x,.49,.79));s.cup.visible=!1,t.body.rotation.set(.035,0,0),t.head.rotation.set(-.044+.025*v,-.016,.006),t.head.updateMatrix();const E=new cn(.012,s.mike?-.236:-.259,.512).applyMatrix4(t.head.matrix),y=Tn(x,.24,.35)*(1-Tn(x,.43,.52));for(const w of s.mouths)w.morphTargetInfluences[0]=y+.24*Math.sin(6*Math.PI*x)**2*(1-y);if(n.rotation.set(0,0,0),n.scale.setScalar(1),_){n.position.set(-.39,.675,.797),Po(t.body,n,.21),Hi(t,-1,n.position.clone().add(new cn(-.222,-.065,-.053)));const w=Math.floor(m);c.forEach((b,A)=>b.visible=A>w||A===w&&x<.09);const R=c[w].position.clone().add(n.position),S=E.clone().add(new cn(.144,-.018,.106));l.position.copy(R).lerp(S,v),l.position.z+=.18*Math.sin(Math.PI*v),l.rotation.set(-Math.PI/2*(1-v),1.03*v,0,"YXZ"),l.visible=x>=.09&&x<.48,l.scale.z=.36*(1-.9*Tn(x,.36,.48)),Hi(t,1,l.position.clone().add(new cn(.079+.117*v,-.09,.077)))}else{const w=1-M*(g?.13:.19);n.visible=M<(g?5:4)||x<.5,n.scale.set(g?.6+.4*w:1,g?.7+.3*w:1,w);const R=new cn(g?0:-.41,.69,.83);if(n.position.copy(R).lerp(E.add(new cn(0,-.06,(g?.245:.32)*w)),v),n.position.z+=.13*Math.sin(Math.PI*v),Po(t.body,n,.21),g)for(const S of[-1,1])Hi(t,S,n.position.clone().add(new cn(S*.293*n.scale.x,-.1,-.045)));else n.rotation.x=.23,Hi(t,-1,n.position.clone().add(new cn(-.124,-.085,.064)))}}return{meals:i,eat:u}}const kx=[{skin:"e9a16d",hair:"512919",shirt:"c43c35",trim:"fff2c9",accent:"1f4273",trouser:"293957",shoe:"f4efe2",hairStyle:"quiff",hat:"none",acc:["squareSpecs","stubble"],expr:"laugh",outfit:"supporter",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"905132",hair:"231b21",shirt:"f3a529",trim:"0c5747",accent:"fff3d1",trouser:"2f394a",shoe:"eee8da",hairStyle:"coils",hat:"none",acc:["hoops"],expr:"smile",outfit:"polo",build:"slim",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"f4c18d",hair:"c6b9a1",shirt:"1f3b61",trim:"f5e8cc",accent:"9b2d3b",trouser:"91836f",shoe:"543c2c",hairStyle:"swept",hat:"none",acc:["moustache","ageLines","halfMoon"],expr:"grin",outfit:"blazer",build:"broad",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"b66a43",hair:"322022",shirt:"1e8b82",trim:"ffeac2",accent:"e9724c",trouser:"3b4858",shoe:"ede6d8",hairStyle:"bob",hat:"none",acc:["shades","studs"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"button",prop:"phone",personality:"chatter"},{skin:"ffd09f",hair:"af5125",shirt:"fff3da",trim:"bd4437",accent:"254979",trouser:"394558",shoe:"dcd4c4",hairStyle:"bun",hat:"none",acc:["hoops","freckles"],expr:"smile",outfit:"sweater",build:"slim",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"73402c",hair:"201921",shirt:"2d5f9e",trim:"9ce0f0",accent:"f6be58",trouser:"2e3540",shoe:"2c2528",hairStyle:"crop",hat:"none",acc:["beard"],expr:"grin",outfit:"supporter",build:"broad",age:"mid",nose:"wide",prop:"pint",personality:"cheerful"},{skin:"d28a58",hair:"30232b",shirt:"8f2e42",trim:"f6bd5a",accent:"1d3654",trouser:"3a3c45",shoe:"4f3829",hairStyle:"crop",hat:"flatcap",acc:["specs","ageLines","moustache"],expr:"smile",outfit:"blazer",build:"stout",age:"senior",nose:"wide",prop:"paper",personality:"relaxed"},{skin:"f0b37d",hair:"d49046",shirt:"4d7a47",trim:"ffe58a",accent:"f7f1de",trouser:"4b463d",shoe:"ece4d5",hairStyle:"ponytail",hat:"visor",acc:["freckles","aviators"],expr:"laugh",outfit:"polo",build:"slim",age:"young",nose:"straight",prop:"none",personality:"keen"},{skin:"ad6642",hair:"241c20",shirt:"f7e4c0",trim:"294674",accent:"bd4437",trouser:"5e5444",shoe:"5e422e",hairStyle:"curly",hat:"none",acc:["beard","stubble"],expr:"smile",outfit:"linen",build:"avg",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f9c899",hair:"8a5841",shirt:"2f7f99",trim:"f5d593",accent:"1a485e",trouser:"3a4856",shoe:"e5dfd1",hairStyle:"part",hat:"bucket",acc:["shades","stubble"],expr:"grin",outfit:"supporter",build:"avg",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"80472e",hair:"24151c",shirt:"e3a73b",trim:"8c2b3b",accent:"fff1cf",trouser:"3c3340",shoe:"ece5d6",hairStyle:"bob",hat:"none",acc:["specs","hoops"],expr:"smile",outfit:"floral",build:"avg",age:"mid",nose:"button",prop:"phone",personality:"chatter"},{skin:"e69b69",hair:"d9cfb9",shirt:"1f634c",trim:"f8eed1",accent:"d99d3b",trouser:"8d826e",shoe:"463326",hairStyle:"receding",hat:"none",acc:["handlebar","ageLines","halfMoon"],expr:"laugh",outfit:"blazer",build:"stout",age:"senior",nose:"roman",prop:"paper",personality:"sleepy"},{skin:"edb685",hair:"472519",shirt:"f4d8ba",trim:"483b75",accent:"c44b3b",trouser:"354259",shoe:"ebe5d9",hairStyle:"curly",hat:"cricketcap",acc:["freckles","facePaint"],expr:"grin",outfit:"supporter",build:"avg",age:"young",nose:"button",prop:"none",personality:"keen"},{skin:"ab6241",hair:"302025",shirt:"dd6648",trim:"fff0a3",accent:"1f6c78",trouser:"2c3947",shoe:"e8e0cf",hairStyle:"coils",hat:"none",acc:["shades","studs"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"wide",prop:"none",personality:"chatter"},{skin:"f9c08b",hair:"e1ae54",shirt:"7e5386",trim:"f7d9ba",accent:"294674",trouser:"3d3a4f",shoe:"efe8dc",hairStyle:"ponytail",hat:"none",acc:["hoops"],expr:"smile",outfit:"polo",build:"slim",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"955438",hair:"211921",shirt:"23385f",trim:"e47735",accent:"fff1cf",trouser:"343942",shoe:"2e282a",hairStyle:"quiff",hat:"none",acc:["beard","squareSpecs"],expr:"grin",outfit:"sweater",build:"broad",age:"mid",nose:"wide",prop:"binoculars",personality:"keen"},{skin:"ecad81",hair:"755038",shirt:"c9443a",trim:"f5b94a",accent:"254979",trouser:"4c4e46",shoe:"4a3527",hairStyle:"waves",hat:"none",acc:["handlebar","ageLines"],expr:"smile",outfit:"blazer",build:"broad",age:"senior",nose:"roman",prop:"none",personality:"stoic"},{skin:"c58252",hair:"312028",shirt:"358c82",trim:"ffc890",accent:"f6f0e0",trouser:"394754",shoe:"e6dfd1",hairStyle:"bob",hat:"none",acc:["specs","studs"],expr:"grin",outfit:"sweater",build:"avg",age:"mid",nose:"button",prop:"phone",personality:"relaxed"},{skin:"f3bf8f",hair:"b6632d",shirt:"485e99",trim:"fff1cf",accent:"e08b36",trouser:"615a4d",shoe:"e6dece",hairStyle:"curly",hat:"none",acc:["freckles","stubble"],expr:"laugh",outfit:"supporter",build:"slim",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"714130",hair:"181623",shirt:"ebb84d",trim:"2f6b57",accent:"7e2f30",trouser:"2f3542",shoe:"2c2629",hairStyle:"crop",hat:"cricketcap",acc:["beard"],expr:"smile",outfit:"polo",build:"stout",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"fbcb9f",hair:"8c8280",shirt:"b54b5c",trim:"f3ddc1",accent:"2a4569",trouser:"4f494f",shoe:"513b2c",hairStyle:"waves",hat:"none",acc:["halfMoon","ageLines","studs"],expr:"laugh",outfit:"floral",build:"avg",age:"senior",nose:"button",prop:"none",personality:"chatter"},{skin:"ce8855",hair:"393433",shirt:"35604a",trim:"f4b133",accent:"e84c3d",trouser:"4d483b",shoe:"e8e1d2",hairStyle:"crop",hat:"none",acc:["aviators","stubble"],expr:"grin",outfit:"linen",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"relaxed"},{skin:"f4ad76",hair:"5d3322",shirt:"fff6db",trim:"2e6c84",accent:"c43e35",trouser:"354961",shoe:"dfd8c9",hairStyle:"quiff",hat:"none",acc:["moustache"],expr:"smile",outfit:"sweater",build:"slim",age:"young",nose:"roman",prop:"paper",personality:"relaxed"},{skin:"9a5e3f",hair:"291a18",shirt:"c44038",trim:"f7dea6",accent:"1f4a45",trouser:"313847",shoe:"eae3d5",hairStyle:"braids",hat:"none",acc:["hoops"],expr:"laugh",outfit:"supporter",build:"slim",age:"young",nose:"wide",prop:"none",personality:"keen"},{skin:"f6c89d",hair:"c2bdb2",shirt:"f4efe2",trim:"164f42",accent:"b83636",trouser:"58544c",shoe:"463428",hairStyle:"receding",hat:"flatcap",acc:["ageLines","goatee","specs"],expr:"smirk",outfit:"sweater",build:"stout",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"a8613c",hair:"281d22",shirt:"237b59",trim:"ffd85c",accent:"f5f1e4",trouser:"2b3545",shoe:"e8e1d2",hairStyle:"braids",hat:"none",acc:["shades","facePaint"],expr:"laugh",outfit:"supporter",build:"avg",age:"young",nose:"wide",prop:"none",personality:"keen"},{skin:"eab083",hair:"8c5838",shirt:"2589a6",trim:"ffdf6b",accent:"ef5d4a",trouser:"706554",shoe:"543d2d",hairStyle:"part",hat:"none",acc:["aviators","stubble"],expr:"grin",outfit:"floral",build:"broad",age:"mid",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"f8cfa6",hair:"e3d8c4",shirt:"4a2c40",trim:"f2c15a",accent:"fff1cf",trouser:"69645b",shoe:"3f3127",hairStyle:"bun",hat:"none",acc:["ageLines","halfMoon","studs"],expr:"smile",outfit:"blazer",build:"slim",age:"senior",nose:"straight",prop:"paper",personality:"sleepy"},{skin:"6d3c28",hair:"18141c",shirt:"f7efe0",trim:"1f5e48",accent:"e09c34",trouser:"2c3645",shoe:"ebe5d8",hairStyle:"coils",hat:"none",acc:["squareSpecs","beard"],expr:"grin",outfit:"linen",build:"broad",age:"mid",nose:"wide",prop:"phone",personality:"relaxed"},{skin:"e69f70",hair:"b9a692",shirt:"274775",trim:"e6aa42",accent:"b83636",trouser:"8d8272",shoe:"4d3829",hairStyle:"receding",hat:"none",acc:["handlebar","ageLines"],expr:"laugh",outfit:"blazer",build:"stout",age:"senior",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f2be90",hair:"6c3923",shirt:"e55b6b",trim:"fff3d4",accent:"1f6070",trouser:"3b4859",shoe:"ece5d7",hairStyle:"bob",hat:"headband",acc:["freckles","specs"],expr:"grin",outfit:"polo",build:"slim",age:"young",nose:"button",prop:"none",personality:"chatter"},{skin:"c88352",hair:"291d22",shirt:"264b5c",trim:"f0b649",accent:"c43e35",trouser:"3d3a3a",shoe:"463428",hairStyle:"coils",hat:"none",acc:["goatee","shades"],expr:"smirk",outfit:"sweater",build:"avg",age:"mid",nose:"straight",prop:"pint",personality:"relaxed"},{skin:"fbd0a5",hair:"b08d58",shirt:"f5c842",trim:"1b4b75",accent:"d13838",trouser:"1f3c68",shoe:"eee8dc",hairStyle:"swept",hat:"none",acc:["facePaint","aviators"],expr:"laugh",outfit:"fancy",build:"avg",age:"young",nose:"button",prop:"pint",personality:"cheerful"},{skin:"854c33",hair:"22181d",shirt:"336b58",trim:"f5e8cc",accent:"e5923c",trouser:"4a433d",shoe:"e9e2d4",hairStyle:"braids",hat:"none",acc:["hoops","specs"],expr:"smile",outfit:"linen",build:"avg",age:"mid",nose:"wide",prop:"none",personality:"keen"},{skin:"ebaa7a",hair:"594c48",shirt:"d94c38",trim:"fff0c2",accent:"1e426e",trouser:"2f394a",shoe:"4d3a2c",hairStyle:"receding",hat:"cricketcap",acc:["stubble","ageLines","moustache"],expr:"serious",outfit:"supporter",build:"stout",age:"senior",nose:"roman",prop:"paper",personality:"stoic"},{skin:"f4c295",hair:"c9763c",shirt:"46827c",trim:"f9e0a6",accent:"bf4437",trouser:"424d59",shoe:"ece5d7",hairStyle:"ponytail",hat:"none",acc:["freckles","shades"],expr:"laugh",outfit:"floral",build:"slim",age:"young",nose:"button",prop:"none",personality:"chatter"},{skin:"be7a4e",hair:"2b1e23",shirt:"1e497a",trim:"f4c14e",accent:"c73838",trouser:"f0e8d4",shoe:"4f3829",hairStyle:"quiff",hat:"none",acc:["facePaint","stubble"],expr:"laugh",outfit:"fancy",build:"broad",age:"young",nose:"straight",prop:"pint",personality:"cheerful"},{skin:"f7cc9e",hair:"d9d1c2",shirt:"7d3a3a",trim:"f3e4c4",accent:"1c5448",trouser:"484440",shoe:"3f2f26",hairStyle:"receding",hat:"none",acc:["beard","halfMoon","ageLines"],expr:"smile",outfit:"sweater",build:"avg",age:"senior",nose:"wide",prop:"none",personality:"sleepy"},{skin:"9c5b3b",hair:"23191d",shirt:"e98934",trim:"1e3b5c",accent:"fff1cf",trouser:"343942",shoe:"e9e2d4",hairStyle:"waves",hat:"none",acc:["goatee","specs"],expr:"grin",outfit:"polo",build:"broad",age:"mid",nose:"wide",prop:"pie",personality:"gourmand"},{skin:"f0ba8c",hair:"4a2e22",shirt:"588f4c",trim:"ffe9a8",accent:"c43e35",trouser:"3d4754",shoe:"ece5d7",hairStyle:"bun",hat:"none",acc:["studs","aviators"],expr:"grin",outfit:"linen",build:"slim",age:"young",nose:"straight",prop:"phone",personality:"chatter"},{skin:"d79161",hair:"7b6c63",shirt:"872d3c",trim:"f3cf7a",accent:"1c4260",trouser:"2d3642",shoe:"2f2421",hairStyle:"swept",hat:"none",acc:["handlebar","ageLines","shades"],expr:"smirk",outfit:"fancy",build:"broad",age:"senior",nose:"roman",prop:"binoculars",personality:"stoic"},{skin:"f3b888",hair:"a84826",shirt:"26758f",trim:"ffedbd",accent:"d9533f",trouser:"3a4352",shoe:"eee7d9",hairStyle:"curly",hat:"none",acc:["freckles","stubble"],expr:"laugh",outfit:"supporter",build:"avg",age:"young",nose:"button",prop:"pint",personality:"cheerful"}],ni=kx.map((s,e)=>({index:e,...s,skin:parseInt(s.skin,16),hair:parseInt(s.hair,16),shirt:parseInt(s.shirt,16),trim:parseInt(s.trim,16),accent:parseInt(s.accent,16),trouser:parseInt(s.trouser,16),shoe:parseInt(s.shoe,16)}));function Kh(s){const e=s>>16&255,t=s>>8&255,n=s&255,i=Math.max(e,t,n),r=Math.min(e,t,n);return i-r<32?i>180?"cream":i<75?"dark":"grey":e>=t&&e>=n?t>145?"gold":n>130?"pink":"red":t>=e&&t>=n?n>135?"teal":"green":e>125?"purple":"blue"}const zx=ni.filter(s=>s.outfit==="fancy").map(s=>s.index),Hx=ni.filter(s=>s.outfit!=="fancy").map(s=>s.index);function Vx(s){const e=[];return s.forEach(([i,r,o,a],c)=>{const l=[];for(let R=e.length-1;R>=0&&R>=e.length-96;R--){const S=e[R],b=(i-S.x)**2+(o-S.z)**2;b<18&&l.push({m:S,d2:b})}const u=new Set(l.map(R=>R.m.id)),h=new Set,f=new Set,d=new Set;let p=0;for(const{m:R,d2:S}of l){const b=ni[R.id];b.outfit==="fancy"&&p++,S<3.2&&(h.add(Kh(b.shirt)),b.hat!=="none"&&f.add(b.hat),d.add(b.outfit))}const _=Math.imul(c+73,2654435761)>>>0,m=(_&15)===0&&p===0?zx:Hx;let x=m[(_>>>12)%m.length],M=1/0;const v=(_>>>8)%m.length;for(let R=0;R<m.length;R++){const S=m[(v+R*5)%m.length],b=ni[S];let A=0;if(u.has(S)&&(A+=100),h.has(Kh(b.shirt))&&(A+=22),b.hat!=="none"&&f.has(b.hat)&&(A+=16),d.has(b.outfit)&&(A+=16),A+=(_+S*31&7)*.05,A<M&&(M=A,x=S,A<1))break}const E=ni[x],w=(E.age==="senior"?.92:E.build==="broad"?.97:E.build==="stout"?.96:.91)+.11*(.5+.5*Math.sin(c*2.37+x*.7));e.push({x:i,y:r,z:o,angle:a,id:x,phase:c*3.174+_%17*.41,scale:w,personality:E.personality,prop:E.prop,handed:(_>>>4)%7===0?-1:1})}),e}const Zh={slim:{torsoX:.9,torsoZ:.88,belly:0,shoulderX:.232,neck:.172,leg:.195,arm:.178},avg:{torsoX:1,torsoZ:1,belly:.015,shoulderX:.252,neck:.19,leg:.215,arm:.196},broad:{torsoX:1.09,torsoZ:1.04,belly:.025,shoulderX:.27,neck:.206,leg:.228,arm:.214},stout:{torsoX:1.11,torsoZ:1.13,belly:.068,shoulderX:.264,neck:.208,leg:.236,arm:.208}},$n=2365988,Vt=16775398,wn=15777369,$h=7055048,Gx=new L(0,1,0),Da=new Map;function Jh(s){return Da.has(s)||Da.set(s,new un(.5,s,Math.max(4,s*.65|0))),Da.get(s)}function gn(s,e){return new Ie(s).multiplyScalar(e)}function Io(s,e,t=!1,n=!1,i=null,r={}){const o=ni[s%ni.length];let a=i?i.skin:o.skin,c=o.hair,l=i?i.cap:n?16183522:o.shirt,u=i?Vt:n?1201220:o.trim,h=n?wn:o.accent,f=n?2503230:o.trouser,d=n?2761765:o.shoe,p=i?"crop":o.hairStyle,_=i?"none":n?"cricketcap":o.hat,g=i||n?"smile":o.expr,m=n?"staff":o.outfit,x=n?Zh.avg:Zh[o.build],M=t||n||i?"none":r.prop??o.prop,v=r.handed??1,E=i?o.acc.filter(Z=>["beard","moustache","handlebar","goatee","freckles","stubble"].includes(Z)):n?o.acc.filter(Z=>["specs","hoops","studs","moustache","freckles"].includes(Z)):o.acc;const y=e===0,w=e===2,R=y?14:w?5:8,S={head:[],body:[],left:[],right:[]};let b=S.head,A=!1,D=!1;const O=new Ie(a).lerp(new Ie(13193787),.28),G=new Ie(a).lerp(new Ie(12077622),.34),B=new Ie(a).lerp(new Ie(10107445),.48),U=new Ie(a).multiplyScalar(.76);function K(Z,W,le=null){Z.deleteAttribute("uv");const Ce=Z.attributes.position,P=Ce.count,T=new Ie(W),V=new Float32Array(P*3);if(le)for(let se=0;se<P;se++){const ee=le(Ce.getX(se),Ce.getY(se),Ce.getZ(se));V[se*3]=Math.min(1,T.r*ee),V[se*3+1]=Math.min(1,T.g*ee),V[se*3+2]=Math.min(1,T.b*ee)}else for(let se=0;se<V.length;se+=3)T.toArray(V,se);Z.setAttribute("color",new At(V,3));const Q=new Float32Array(P);A&&Q.fill(1),D&&Q.fill(-1),Z.setAttribute("eyelid",new At(Q,1)),b.push(Z)}function I(Z,W,le,Ce,P,T,V,Q=0,se=R,ee=0,Le=0,me=null){const Re=Jh(se).clone().scale(P,T,V);ee&&Re.rotateX(ee),Le&&Re.rotateY(Le),Q&&Re.rotateZ(Q),K(Re.translate(W,le,Ce),Z,me)}function J(Z,W,le,Ce,P,T,V,Q=0,se=0,ee=0,Le=null){const me=new Tt(P,T,V);Q&&me.rotateX(Q),se&&me.rotateY(se),ee&&me.rotateZ(ee),K(me.translate(W,le,Ce),Z,Le)}function F(Z,W,le,Ce,P,T,V,Q=y?12:7,se=0,ee=0,Le=0,me=null){const Re=new It(W,le,Ce,Q);se&&Re.rotateX(se),ee&&Re.rotateY(ee),Le&&Re.rotateZ(Le),K(Re.translate(P,T,V),Z,me)}function q(Z,W,le,Ce=y?6:4){const P=new ko(W.map(T=>new L(...T)));K(new Tr(P,y?10:5,le,Ce,!1),Z)}function z(Z,W,le,Ce,P=Ce){const T=new L(...W),V=new L(...le),Q=V.clone().sub(T),se=Q.length();if(se<.001)return;const ee=new Ft().setFromUnitVectors(Gx,Q.normalize()),Le=Jh(R).clone().scale(Ce,se+Ce*.52,P).applyQuaternion(ee);T.lerp(V,.5),K(Le.translate(T.x,T.y,T.z),Z)}function te(Z,W,le,Ce,P,T,V,Q=0,se=0,ee=y?20:10){const Le=new Ki(P,V,5,ee).scale(1,T/P,1);Q&&Le.rotateX(Q),se&&Le.rotateY(se),K(Le.translate(W,le,Ce),Z)}function oe(Z,W,le,Ce=y?24:w?8:14,P=1,T=null){const V=new Yi(W.map(([Q,se])=>new Ee(se,Q)),Ce);K(V.scale(P,1,le),Z,T)}const $=[.178,.205,.162,.194,.168,.212][s%6]+(o.build==="stout"?.015:o.build==="slim"?-.008:0),k=(i?1:[1,.975,1.025,.96,1.015][s%5])*(o.build==="broad"?1.03:o.build==="stout"?1.05:o.build==="slim"?.96:1),de=y?(Z,W,le)=>{const Ce=ze.smoothstep(-W,.16,.3)*.14,P=ze.smoothstep(-le,.05,.25)*.08;return 1.04-Ce-P}:null;if(oe(a,[[-.301,.001],[-.295,.088],[-.265,$*.82],[-.212,$],[-.128,.233],[-.044,.26],[.042,.26],[.135,.249],[.212,.22],[.27,.168],[.307,.072],[.315,.001]],.94,y?26:w?8:14,k,de),w){for(const Z of[-1,1])I($n,Z*.094,.017,.226,.058,.078,.036);I($n,0,-.141,.213,.136,.044,.03)}else{const Z=E.includes("specs"),W=E.includes("squareSpecs"),le=E.includes("halfMoon"),Ce=E.includes("shades"),P=E.includes("aviators"),T=Z||W||le||Ce||P,V=[7224612,3893365,4943936,5399155,8079910],Q=V[s%V.length];for(const re of[-1,1]){I(a,re*(.252*k),-.04,-.014,.112,.162,.104,.15*re),y&&I(G,re*(.266*k),-.044,.025,.058,.095,.036,.14*re),E.includes("hoops")&&te(wn,re*(.272*k),-.126,.038,.032,.044,.008),E.includes("studs")&&I(wn,re*(.268*k),-.102,.028,.022,.022,.02,0,6),y&&(I(O,re*(.148*k),-.072,.188,.102,.068,.042,0,8),E.includes("facePaint")&&(J(re<0?14234156:1985174,re*(.148*k),-.075,.214,.075,.019,.014,.08,-re*.42,re*.12),J(Vt,re*(.148*k),-.097,.211,.072,.017,.014,.08,-re*.42,re*.12))),A=y;const he=re*.098;I(Vt,he,.016,.219,.138,.158,.072,-re*.08),I($n,he-re*.01,.016,.252,.076,.098,.024),I(Q,he-re*.01,.014,.259,.064,.086,.022),I($n,he-re*.01,.019,.269,.044,.065,.016),I(16777215,he-re*.01-.01,.036,.278,.018,.022,.008,0,7),y&&I(16777215,he-re*.01+.014,.001,.277,.009,.011,.005,0,6),A=!1;const we=o.age==="senior"?.008:.015*(s%3),Be=o.build==="broad"||o.age==="senior"?.017:.013;if(q(gn(c,.72),[[re*.033,.118+we*.4,.222],[re*.1,.144+we,.208],[re*.178,.116+we*.3,.165]],Be),y){if(q($n,[[re*.036,.058,.24],[re*.098,.097,.224],[re*.168,.05,.212]],.005),E.includes("freckles"))for(let Me=0;Me<4;Me++)I(11425849,re*(.118+Me*.016),-.068+.008*Math.sin(5*Me),.212-Me*.011,.008,.008,.007,0,6);E.includes("ageLines")&&(q(U,[[re*.165,.005,.205],[re*.195,-.008,.184]],.003,4),q(U,[[re*.115,-.088,.22],[re*.145,-.125,.198],[re*.132,-.165,.196]],.004,4))}if(T){const Me=le?-.016:.018,Se=P?wn:W?1972254:le?7227180:$n;W?(J(Se,re*.105,Me+.054,.285,.178,.018,.018),J(Se,re*.105,Me-.05,.285,.178,.014,.016),J(Se,re*.02,Me+.002,.285,.016,.118,.016),J(Se,re*.19,Me+.002,.285,.016,.118,.016)):le?(q(Se,[[re*.024,Me+.014,.286],[re*.105,Me+.018,.292],[re*.186,Me+.012,.282]],.008,4),q(Se,[[re*.024,Me+.014,.286],[re*.068,Me-.045,.287],[re*.145,Me-.045,.284],[re*.186,Me+.012,.282]],.007,4)):te(Se,re*.106,Me,.286,P?.094:.09,P?.078:.072,P?.007:.009),(Ce||P)&&(I(P?1716283:1451061,re*.106,Me,.284,P?.184:.178,P?.152:.14,.028),q($h,[[re*.06,Me+.042,.3],[re*.104,Me+.056,.297],[re*.136,Me+.044,.299]],.005,4)),q(Se,[[re*.194,Me+.015,.284],[re*.246*k,Me+.012,.15],[re*.262*k,Me+.01,-.05]],.007,4)}}if(T){const re=P?wn:le?7227180:$n,he=le?-.016:.018;q(re,[[-.022,he+.018,.286],[0,he+.026,.29],[.022,he+.018,.286]],.007,4),P&&q(re,[[-.026,he+.052,.286],[0,he+.058,.288],[.026,he+.052,.286]],.006,4)}y&&E.includes("ageLines")&&q(U,[[-.088,.195,.214],[0,.204,.222],[.088,.195,.214]],.003,4);const se=i?["straight","roman","wide","button"][s%4]:o.nose;if(se==="roman"?(I(a,0,-.016,.246,.068,.172,.106,0,R,.22),I(O,0,-.078,.278,.095,.074,.095)):se==="wide"?(I(a,0,-.028,.236,.088,.142,.088),I(O,0,-.066,.264,.142,.086,.094)):se==="button"?(I(a,0,-.026,.228,.064,.118,.072),I(O,0,-.058,.258,.098,.078,.082)):(I(a,0,-.024,.234,.074,.154,.088),I(O,0,-.066,.266,.108,.084,.092)),y)for(const re of[-1,1])I(G,re*.028,-.092,.274,.022,.011,.015,0,6);D=!0;const ee=g==="smile"?.026:g==="grin"?.058:g==="laugh"?.092:g==="smirk"?.018:.012,Le=g==="smirk"?.024:.008,me=g==="serious"?-.01:.032,Re=[];for(let re=0;re<=14;re++){const he=re/7-1;Re.push([he*.118,-.148+me*he*he+Le*he,.22-.042*he*he])}if(g==="serious"||g==="smirk")q(B,[Re[0],Re[7],Re[14]],.007,4);else{for(const[re,he,we]of[[5382186,1,0],[Vt,.44,.003]]){const Be=[],Me=[];Re.forEach(([We,H,ge],be)=>{const Ne=ee*(1-((be-7)/7)**2)*he;Be.push(We,H,ge+we,We,H-Ne,ge+we-.022*Ne/ee),be&&Me.push(2*be-2,2*be-1,2*be,2*be,2*be-1,2*be+1)});const Se=new St;Se.setAttribute("position",new $e(Be,3)),Se.setIndex(Me),Se.computeVertexNormals(),K(Se,re)}q(B,[Re[0],Re[7],Re[14]],.005,4)}if(D=!1,E.includes("moustache")||E.includes("beard")||E.includes("handlebar")){for(const re of[-1,1])I(c,.052*re,-.12,.226,.124,.042,.038,.12*re),E.includes("handlebar")&&q(c,[[re*.085,-.124,.222],[re*.132,-.118,.206],[re*.158,-.092,.188]],.015,5);E.includes("beard")&&oe(c,[[-.32,.001],[-.308,.095],[-.274,$*.87],[-.214,$+.01],[-.194,$+.012]],.96,y?20:12,k)}if(E.includes("goatee")&&!E.includes("beard")&&I(c,0,-.232,.202,.105,.126,.068,0,y?10:6),y&&E.includes("stubble")&&!E.includes("beard")){const re=gn(c,.78);for(let he=0;he<14;he++){const we=(he/13-.5)*1.9,Be=-.188-he*7%4*.028,Me=$*.92+(Be+.21)*.42;I(re,Math.sin(we)*Me*k,Be,Math.cos(we)*Me*.95,.011,.013,.008,0,5)}}}if(p==="receding"){I(c,0,.035,-.145,.545*k,.34,.355);for(const Z of[-1,1])I(c,Z*.225*k,.05,-.025,.105,.195,.28)}else I(c,0,.104,-.084,.558*k,.502,.457),I(c,0,.234,.004,.535*k,.248,.501);if(p==="swept"||p==="waves"){const Z=s%2?-1:1,W=p==="waves";for(let le=0;le<(w?3:6);le++){const Ce=le/(w?2:5),P=Math.sin(Math.PI*Ce),T=gn(c,1+.18*P);I(T,Z*(Ce-.5)*.39*k,.21+.085*P,.136-.064*Math.abs(2*Ce-1),W?.155:.185,.163+(W?.03*Math.cos(le*3):0),.184,Z*(W?.42:-.58),w?5:9)}for(const le of[-1,1])I(c,le*.231*k,.103,-.024,.091,.212,.254,le*.12)}else if(p==="bob"){I(c,0,-.082,-.172,.568*k,.585,.292);for(const Z of[-1,1])I(c,Z*.236*k,.018,.052,.102,.39,.165,Z*.095)}else if(p==="bun")I(c,0,-.045,-.165,.54*k,.48,.28),I(c,.012,.345,-.145,.29,.28,.29);else if(p==="ponytail")I(c,0,-.02,-.255,.22,.38,.21,0,R,.32),I(h,0,.135,-.228,.138,.052,.12,0,8);else if(p==="braids")for(const Z of[-1,1])q(c,[[Z*.21*k,.06,-.04],[Z*.245*k,-.12,-.02],[Z*.235*k,-.29,.03]],.048,y?6:4),I(h,Z*.235*k,-.26,.025,.068,.038,.068,0,6);else if(p==="coils"){const Z=y?11:w?5:7;for(let W=0;W<Z;W++){const le=2*Math.PI*W/Z;I(c,.228*k*Math.sin(le),.218+.038*Math.cos(3*le),.206*Math.cos(le),.184,.194,.186,0,y?10:5)}I(c,0,.304,0,.44*k,.26,.42)}else if(p==="curly"){const Z=w?3:7;for(let W=0;W<Z;W++){const le=W/Math.max(1,Z-1)-.5;I(W%2?c:gn(c,1.15),le*.4*k,.24+.03*Math.cos(W*2),.145-.05*Math.abs(le),.15,.14,.14,le*.3,y?8:5)}}else if((p==="quiff"||p==="part")&&_==="none"){const Z=w?2:5;for(let W=0;W<Z;W++){const le=W/Z;I(W%2?c:gn(c,1.16),(-.19+.38*le)*k,.21+(p==="quiff"?.075:.045)*Math.sin(le*3),.148-.04*Math.abs(.5-le),.158,.208,.136,-.72+.28*le)}}if(i){if(i.hat==="umpire")I(Vt,0,.283,0,.619,.354,.571),I($n,0,.233,0,.634,.128,.598),I(Vt,0,.192,0,.948,.061,.92);else if(I(l,0,.231,0,.617,.369,.588),I(l,0,.171,.241,.524,.046,.381),I(wn,0,.267,.292,.083,.096,.022),i.hat==="helmet"){for(const Z of[-1,1])I(l,Z*.272,.025,-.012,.152,.442,.339),I($n,Z*.345,.011,.005,.013,.075,.082),q(3424596,[[Z*.31,-.022,.082],[Z*.263,-.164,.231],[Z*.144,-.248,.291]],.013);for(let Z=0;Z<3;Z++){const W=-.044-Z*.082;q(3753556,[[-.307,W,.055],[-.234,W-.026,.249],[0,W-.047,.356],[.234,W-.026,.249],[.307,W,.055]],.011)}}return Ct(S.head)}const ce=y?(Z,W,le)=>W<0?.86:1.03:null;if(_==="cricketcap")I(n?1201220:l,0,.235,0,.595*k,.332,.556),I(u,0,.18,.232,.515*k,.044,.435),w||(I(wn,0,.285,.268,.076,.076,.022,0,7),I(u,0,.402,0,.062,.036,.062,0,6));else if(_==="visor")I(l,0,.205,0,.588*k,.115,.552),I(u,0,.175,.234,.518*k,.044,.425);else if(_==="bucket")F(l,.24*k,.29*k,.18,0,.285,0,y?16:9),F(u,.286*k,.296*k,.048,0,.225,0,y?16:9),F(l,.3*k,.36*k,.075,0,.172,0,y?18:10,0,0,0,ce);else if(_==="flatcap"){const Z=gn(l,.78).lerp(new Ie(7233609),.55);I(Z,0,.262,-.028,.61*k,.215,.635,0,R,.09),I(Z,0,.185,.242,.485*k,.05,.365,0,R,.14),w||I(gn(Z,.75),0,.355,.06,.055,.025,.055,0,6)}else _==="headband"&&te(u,0,.185,0,.28*k,.262,.028,Math.PI/2,0,y?18:10);b=S.body;const j=x.torsoX,ae=x.torsoZ*.75,Te=x.belly,N=x.shoulderX,pe=y?(Z,W,le)=>.9+.14*ze.smoothstep(W,.02,.56):null;if(I(a,0,.622,0,x.neck,.222,x.neck*.95),oe(l,[[-.054,.184],[.028,.244+Te*.7],[.22,.246+Te],[.42,.258+Te*.2],[.515,.239],[.566,.16],[.592,.098]],ae,y?22:w?8:12,j,pe),w)if(t)for(const Z of[-1,1])z(f,[Z*.109*j,0,0],[Z*.14*j,-.94,0],x.leg),I(d,Z*.14*j,-.94,.054,.196,.156,.336);else for(const Z of[-1,1])z(f,[Z*.108*j,0,.012],[Z*.124*j,-.019,.422],x.leg),z(f,[Z*.124*j,-.019,.422],[Z*.14*j,-.435,.465],x.leg*.77),I(d,Z*.14*j,-.425,.506,.184,.144,.316);else{if(m==="blazer"){const W=ae/.75;F(Vt,.106*j,.118*j,.044,0,.556,0,y?12:8),F(Vt,.072*j,.024*j,.25,0,.425,.158*W+Te*.48,4,0,Math.PI/4,0),I(h,0,.512,.194*W+Te*.48,.044,.04,.026,0,6),J(h,0,.395,.196*W+Te*.5,.04,.21,.014),y&&J(wn,0,.402,.205*W+Te*.5,.044,.012,.006,0,0,0);for(const le of[-1,1])J(gn(l,.86),le*.078*j,.448,.184*W+Te*.48,.068,.255,.032,-.06,le*.24,-le*.28);for(let le=0;le<2;le++)I(wn,.046,.245-le*.072,.222*W+Te*.9,.024,.024,.014,0,6);J(gn(l,.78),-.135*j,.415,.178*W,.074,.016,.018),J(Vt,-.135*j,.434,.178*W,.048,.032,.012,0,0,.18)}else if(m==="sweater"){F(Vt,.105*j,.118*j,.052,0,.562,0,y?14:8);for(const W of[-1,1])q(u,[[W*.098*j,.558,.08],[W*.066*j,.495,.168*ae/.75],[0,.415,.194*ae/.75+Te*.3]],.02,4),q(h,[[W*.078*j,.556,.086],[W*.048*j,.502,.172*ae/.75],[0,.435,.198*ae/.75+Te*.3]],.01,4);oe(u,[[.032,.246+Te*.7],[.062,.252+Te*.75]],ae*1.01,y?18:10,j),oe(h,[[.068,.253+Te*.75],[.086,.254+Te*.75]],ae*1.01,y?18:10,j)}else if(m==="supporter")F(u,.108*j,.118*j,.04,0,.562,0,y?14:8),oe(u,[[.255,.252+Te*.9],[.335,.258+Te*.6]],ae*1.01,y?18:10,j),oe(h,[[.338,.258+Te*.6],[.368,.26+Te*.5]],ae*1.01,y?18:10,j),I(h,-.122*j,.425,.186*ae/.75+Te*.3,.066,.078,.022,0,7),I(Vt,-.122*j,.425,.196*ae/.75+Te*.3,.034,.04,.012,0,6);else if(m==="linen"){for(const W of[-1,1])J(u,W*.082*j,.545,.118*ae/.75,.095,.036,.095,.35,W*.32,-W*.25);J(gn(l,.88),0,.3,.192*ae/.75+Te*.85,.038,.42,.018);for(let W=0;W<4;W++)I(9333578,0,.455-W*.095,.203*ae/.75+Te*(.4+W*.15),.016,.016,.01,0,6);J(gn(l,.9),-.13*j,.395,.182*ae/.75+Te*.4,.088,.098,.018)}else if(m==="floral"){F(u,.11*j,.12*j,.036,0,.558,0,y?14:8);const W=y?10:7;for(let le=0;le<W;le++){const Ce=le*2.39996%(Math.PI*2),P=.09+le*.087%.4,T=Math.sin(Ce)*.245*j,V=Math.cos(Ce)*.245*ae;I(le%2?u:h,T,P,V+Te*.35,.062,.062,.028,0,6,0,Ce)}}else if(m==="fancy"){for(const W of[-.14,-.07,.07,.14])J(W>0?h:u,W*j,.29,.185*ae/.75+Te*.65,.036,.44,.038);F(Vt,.108*j,.118*j,.044,0,.562,0,y?14:8),I(h,0,.515,.188*ae/.75,.038,.036,.026,0,6);for(const W of[-1,1])I(h,W*.048,.515,.186*ae/.75,.064,.048,.022,W*.2,6)}else if(m==="staff"){F(u,.108*j,.118*j,.04,0,.56,0,y?14:8),J(u,0,.195,.184,.375,.425,.046),J(wn,-.11,.345,.212,.088,.032,.012);for(const W of[-1,1])q(u,[[W*.14,.39,.18],[W*.1,.55,.08]],.016,4)}else{F(u,.112*j,.125*j,.048,0,.562,0,y?14:8);for(const W of[-1,1])J(u,W*.082*j,.538,.116*ae/.75,.088,.034,.072,.38,W*.35,-W*.32);J(u,0,.44,.188*ae/.75+Te*.3,.04,.17,.018);for(let W=0;W<3;W++)I(Vt,0,.492-W*.046,.198*ae/.75+Te*.3,.018,.018,.01,0,6);I(h,-.125*j,.418,.18*ae/.75+Te*.3,.056,.068,.018,0,7)}if(!n&&M==="binoculars"){q(2629924,[[-.095*j,.545,.05],[-.115*j,.415,.195*ae/.75],[-.05,.315,.228*ae/.75+Te*.8]],.008,4),q(2629924,[[.095*j,.545,.05],[.115*j,.415,.195*ae/.75],[.05,.315,.228*ae/.75+Te*.8]],.008,4);for(const W of[-1,1])F(2303274,.036,.044,.135,W*.044,.285,.232*ae/.75+Te*.85,8,Math.PI/2-.18),F(wn,.046,.046,.016,W*.044,.274,.292*ae/.75+Te*.85,8,Math.PI/2-.18),I($h,W*.044,.272,.3*ae/.75+Te*.85,.068,.068,.014,0,7);J(2303274,0,.285,.236*ae/.75+Te*.85,.045,.028,.055)}else if(!n&&m==="supporter"&&s%3===0){te(h,0,.545,.01,.148*j,.148*ae/.75,.038,Math.PI/2,0,y?14:9),J(h,.088*j,.375,.194*ae/.75+Te*.6,.072,.29,.026,-.06,0,.06);for(let W=0;W<2;W++)J(u,.088*j,.31+W*.095,.205*ae/.75+Te*.6,.074,.028,.012,-.06,0,.06)}const Z=2827818;for(const W of[-1,1])if(t)z(f,[W*.109*j,.024,0],[W*.129*j,-.48,.022],x.leg),z(f,[W*.129*j,-.46,.022],[W*.14*j,-.941,0],x.leg*.82),I(d,W*.14*j,-.94,.054,.196,.156,.336),I(Z,W*.14*j,-1.004,.058,.194,.044,.326);else if(b=S.thighs??(S.thighs=[]),z(f,[W*.108*j,0,.012],[W*.124*j,-.019,.422],x.leg),b=S.feet??(S.feet=[]),z(f,[W*.124*j,-.019,.422],[W*.14*j,-.435,.465],x.leg*.77),I(d,W*.14*j,-.425,.506,.184,.144,.316),I(Z,W*.14*j,-.482,.51,.176,.038,.3),y&&d>10526880)for(let le=0;le<3;le++)I(h,W*.14*j,-.365-le*.008,.52+le*.028,.088,.014,.018,0,6)}const ve=m==="blazer"||m==="sweater",ye=!t&&!w;ye&&(b=S.upper=[],I(l,0,0,0,x.arm,1.24,x.arm,0,9),F(ve?u:l,x.arm*.46,x.arm*.45,.14,0,.33,0,8),b=S.lower=[],I(ve?l:a,0,0,0,x.arm*.72,1.19,x.arm*.72,0,9),I(ve?l:a,0,-.49,0,.13,.42,.13,0,8),ve&&F(u,.064,.066,.105,0,.36,0,8));for(const Z of[-1,1])if(b=Z<0?S.left:S.right,ye||z(l,[0,0,0],[Z*.032,-.229,.065],x.arm),w)z(ve?l:a,[Z*.034,-.22,.06],[-Z*.056,-.352,.31],x.arm*.74);else{if(ye||(I(ve?l:a,Z*.03,-.229,.065,.138,.142,.142),I(ve?m==="sweater"?u:gn(l,.85):u,Z*.03,-.21,.057,x.arm*.94,.048,x.arm*.9),z(ve?l:a,[Z*.034,-.227,.071],[-Z*.056,-.352,.293],x.arm*.68)),I(a,-Z*.064,-.35,.316,.136,.12,.14),y){I(a,-Z*.122,-.342,.335,.044,.078,.048,-Z*.42,7);for(let W=0;W<4;W++)I(a,-Z*(.032+W*.021),-.358,.362,.03,.082,.044,.15*Z,6)}if(!t&&!n&&Z===v){const W=-Z*.105,le=-.32,Ce=.348;if(M==="pint")F(15374882,.075,.054,.224,W,le+.015,Ce,y?12:8),F(Vt,.079,.075,.048,W,le+.138,Ce,y?12:8),y&&(I(16776693,W,le+.162,Ce,.152,.026,.152,0,8),F(16774877,.068,.062,.028,W,le+.098,Ce,10));else if(M==="paper")for(const P of[-1,1]){const T=-Z*.256+P*.108,V=P*.26;if(J(13880507,T,le,Ce,.222,.255,.012,0,V),y)for(let Q=0;Q<7;Q++)for(const se of[-1,1]){const ee=se*.048;J(Q===0?3683374:9670276,T+ee,le+.095-Q*.031,Ce+.008-Math.sin(V)*ee,.082,Q===0?.022:.009,.004,0,V)}}else M==="phone"?(J(2171947,W,le+.05,Ce+.02,.095,.165,.018,-.52,Z*.22),J(10935295,W,le+.043,Ce+.006,.08,.135,.008,-.52,Z*.22)):M==="pie"&&(F(13140540,.082,.068,.085,W,le+.025,Ce,y?10:7),F(Vt,.072,.06,.06,W,le-.002,Ce,y?10:7))}}const Ae=Ct(S.left),rt=Ct(S.right);return ye&&(Ae.translate(-.064,.35,-.316),rt.translate(.064,.35,-.316)),{head:Ct(S.head),body:Ct(S.body),left:Ae,right:rt,thighs:ye?Ct(S.thighs).translate(0,.019,-.422):null,feet:ye?Ct(S.feet):null,upper:ye?Ct(S.upper):null,lower:ye?Ct(S.lower):null,shoulderX:N,prop:M,hat:_}}const{smoothstep:Bc,lerp:co}=ze;function Nn(s,e,t,n,i){return Bc(s,e,t)*(1-Bc(s,n,i))}function Wx(s){const e=s.filter(p=>p.angle===0).sort((p,_)=>Math.abs(p.x)-Math.abs(_.x)),t=e.filter(p=>p.prop==="paper"&&p.personality!=="sleepy"),n=e.filter(p=>p.personality==="sleepy"),i=e.filter(p=>p.personality==="keen"&&p.prop==="none"),r=e.filter(p=>p.partner&&p.talkDir===1&&p.prop==="none"&&p.partner.prop!=="paper"),o=s.filter(p=>p.prop==="pint");let a=0,c=null,l=null,u=null,h=null;function f(p,_){const g=Math.floor(_/16),m=t[g%t.length],x=n[Math.floor(_/23)%n.length];if(a!==p.serial){if(a=p.serial,l=null,c=null,u=null,h=null,p.kind==="six"){l=x;let M=1/0;for(const v of o){const E=(v.x-p.ballX)**2+(v.z-p.ballZ)**2;E<M&&(M=E,c=v)}}p.kind==="run"&&a%3!==0&&p.runs===1&&(u=i[a%i.length]),p.kind==="dot"&&a%2===0&&(h=r[a%r.length])}p.reader=m,p.snoozer=x}function d(p,_,g,m){if(p.gag="",p.amount=0,p.closed=p.activity==="sleep"?p.env:0,g.rain)return;const x=g.age;if(_===l&&x<3.2){const M=1-Bc(x,1.48,1.68),v=Nn(x,1.48,1.71,1.89,2.25);p.gag="late",p.amount=Nn(x,1.48,1.7,2.6,3.2),p.stand=p.cheer=p.clap=p.dismay=0,p.headRx=.48*M-.32*v,p.headRz=.25*M,p.headRy=.65*Math.sin((x-1.65)*6)*p.amount,p.bodyRx=.15*M-.18*v,p.closed=M}else if(_===c&&x<2.15)p.gag="save",p.amount=Nn(x,0,.23,1.24,2.15),p.stand=p.cheer=p.dismay=0,p.bodyRx+=.28*p.amount,p.bodyRz+=.16*p.amount,p.headRx=co(p.headRx,x<.88?-.27:.53,p.amount);else if(_===u&&x<2.62)p.gag="encore",p.amount=Nn(x,.12,.46,1.31,1.7),p.cheer=p.stand=p.amount,p.headRy+=.84*Math.sin((x-1.25)*5)*Nn(x,1.15,1.44,2.25,2.62);else if(h&&(_===h||_===h.partner)&&x<3.1){p.gag="appeal";const M=_===h;p.amount=M?Nn(x,.1,.39,1.21,1.62):Nn(x,1.14,1.5,2.55,3);const v=Nn(x,.36,.87,2.4,3.1);p.headRy=co(p.headRy,_.talkDir*.69,v)+(M?0:.34*Math.sin(12*x)*p.amount),p.bodyRy+=_.talkDir*.31*v,p.headRx+=(M?-.16:.11)*p.amount}else if(_===g.snoozer&&_!==l){const M=Nn(m%23,0,1.3,20,23);p.closed=M,p.headRx=co(p.headRx,.47+.04*Math.sin(m*3),M),p.headRz=.25*M,p.bodyRx=co(p.bodyRx,.15,M)}else _===g.reader&&x>1.85&&(p.gag="gust",p.amount=Nn(m%16,1.2,1.66,3.02,3.84),p.headRx+=.22*p.amount,p.headRz+=.16*Math.sin(m*11)*p.amount,p.bodyRx-=.17*p.amount)}return{prepare:f,perform:d}}const{smoothstep:Ui,lerp:Xx}=ze;function qx(s,e,t){const n=new L,i=new L,r=new L,o=new L(0,1,0),a=new L,c=new L,l=new L,u=new L,h=new L;function f(_){s.updateMatrix(),_.setMatrixAt(_.count++,t.multiplyMatrices(e.matrix,s.matrix))}function d(_,g,m){s.position.lerpVectors(g,m,.5),h.subVectors(m,g),s.scale.set(1,h.length(),1),s.quaternion.setFromUnitVectors(o,h.normalize()),f(_)}function p(_,g,m,x){r.lerp(l.set(_,g,m),x)}return function(g,m,x,M,v,E){const y=m.prop==="none"||m.prop==="binoculars",w=v===g._handed&&!y,R=w&&m.prop==="pint",S=x.env*x.blend,b=x.u*m.cycleLen,A=x.cheer,D=m.phase;n.set(v*g._shoulderX,.483,0),r.set(v*.204,w?.229:.16,.324);let O=0;switch(x.activity){case"talk":w||p(v*.21,.36+.062*Math.sin(M*5+D),.42,S*x.speaking);break;case"eat":case"sip":if(w){const I=Ui(b,.6,1.45)*(1-Ui(b,2.35,3.24))*x.blend;O=(R?-.76:-.28)*I,u.set(.016*v,-.164,.239).applyQuaternion(E),u.y+=.866,h.set(-.041*v,R?.192:.093,R?-.039:-.036),h.applyAxisAngle(a.set(1,0,0),O),r.lerp(u.sub(h),I)}break;case"phone":w&&p(v*.11,.48+.012*Math.sin(M*4+D),.416,S);break;case"applaud":{const I=Math.abs(Math.sin((b-.75)*(7.8+.6*Math.sin(D)))),J=Ui(b,.18,.69)*(1-Ui(b,2.28,2.86))*x.blend;p(v*(.061+.148*I),.414+.017*I,.36,J);break}case"adjustHat":case"adjustShades":if(v===-g._handed){const I=Ui(b,.35,1.12)*(1-Ui(b,1.52,2.15))*x.blend;p(.246*v,x.activity==="adjustHat"?1.008:.884,.194,I)}break;case"stretch":w||p(.406*v,.963,.122,S);break;case"leanForward":w||p(.153*v,.173,.433,S);break}const G=!w&&(v===1||m.energy>.72),B=.036*Math.sin(M*9+D);if(y&&m.energy<.85){const I=Math.abs(Math.sin(M*8.6+D));p(v*(.061+.14*I),.42+.023*I,.36,Ui(A,0,.29))}else p(v*(G?.403:.236),(G?.972:R?.573:.409)+B,G?.114:.369,A);if(x.clap){const I=Math.abs(Math.sin(M*9+D));y?p(v*(.061+.14*I),.43,.36,x.clap):w||p(-v*.048,.33+.075*I,.35,x.clap)}if(w||(p(v*.225,.96,.235,x.dismay),!m.open&&v===-g._handed&&p(v*.19,1.018,.272,x.shield),m.shelter===v&&p(v*.332,.553,.16,m.open)),O*=1-Math.max(A,x.clap,x.dismay,x.shield),m.prop==="paper"){const I=x.activity==="read"?S*(1-Math.max(A,x.dismay,x.shield)):0;p(v*.194,.142+.26*I,.365+.044*I,1),w&&(O=-1.45+.92*I)}let U=0;if(x.gag==="gust"){const I=x.amount,J=Math.sin(M*17)*.08;p(v*.194,.755+J+v*.064*Math.sin(M*11),.355,I),w&&(O=Xx(O,-.13+J*3,I),U=.33*Math.sin(M*11)*I)}else x.gag==="save"?w?(p(v*.132,.307,.34,x.amount),O*=1-x.amount):p(-v*.065,.545,.339,x.amount):x.gag==="appeal"&&!w?m.talkDir===1?p(v*.39,.94,.14,x.amount):p(v*.29+.095*Math.sin(M*16),.63,.386,x.amount):x.gag==="late"&&!w&&m.prop!=="paper"&&p(v*.28,.88,.22,x.amount);a.subVectors(r,n);const K=Math.min(.617,a.length());a.normalize(),r.copy(n).addScaledVector(a,K),c.set(v*.55,-1,-.34),c.addScaledVector(a,-a.dot(c)).normalize(),i.lerpVectors(n,r,.5).addScaledVector(c,Math.sqrt(.31**2-K**2/4)),d(g.upper,n,i),d(g.lower,i,r),s.position.copy(r),s.scale.setScalar(1),s.rotation.set(O,0,U),f(v<0?g.left:g.right)}}const jx=s=>s<0?0:s>1?1:s,an=(s,e,t)=>{const n=jx((t-s)/(e-s));return n*n*(3-2*n)};function Qh(s,e=.22,t=.76){return an(0,e,s)*(1-an(t,1,s))}function Qn(s,e){let t=Math.imul(s|0,668265261)^Math.imul(e|0,374761393);return t=Math.imul(t^t>>>15,2246822507),t=(t^t>>>13)>>>0,(t&1048575)/1048576}function Yx(s){for(let e=0;e<s.length;e++){const t=s[e];t.talkDir=0,t.cos=Math.cos(t.angle),t.sin=Math.sin(t.angle),t.home=Qn(e,91)<.64,t.shelter=Qn(e,7)<.24&&(t.angle!==0||Math.abs(t.x)>2.8)?t.id%7===3?1:-1:0,t.open=0,t.cycleLen=6.8+Qn(e+11,7)*5.8,t.timeOffset=Qn(e+29,13)*19.3,t.delay=.045+.42*Qn(e,53),t.energy=(t.personality==="keen"?1:t.personality==="stoic"?.48:.79)*(.54+.58*Qn(e,31))}for(let e=0;e<s.length;e++){const t=s[e];if(t.talkDir)continue;const n=Math.cos(t.angle),i=Math.sin(t.angle);let r=1.45,o=null,a=0;for(let l=e+1;l<s.length;l++){const u=s[l];if(u.talkDir||Math.abs(u.y-t.y)>.13)continue;const h=u.x-t.x,f=u.z-t.z,d=h*n-f*i;Math.abs(h*i+f*n)>.26||Math.abs(d)<.45||Math.abs(d)>=r||(r=Math.abs(d),o=u,a=Math.sign(d))}if(!o)continue;t.talkDir=a,o.talkDir=-a,a===1?t.partner=o:o.partner=t;const c=[t,o].some(l=>l.personality==="chatter");t.period=o.period=(c?18:32)+Qn(e,47)*13,t.offset=o.offset=Qn(e,18)*t.period}}function Kx(s,e){const t=e-s.delay;return t<0||t>2.4?0:Math.min(1,s.energy)*an(0,.27,t)*(1-an(.51+s.energy*.56,1.85,t))}const eu=["watch","leanForward","distracted","stretch","watch","watch"];function Zx(s,e,t){const n=Qn(s.id*37+Math.round(s.x*13),t),i=s.prop,r=e.hat!=="none",o=e.acc.some(c=>c==="specs"||c==="squareSpecs"||c==="halfMoon"||c==="shades"||c==="aviators"),a=s.personality;if(n<.24)return"watch";if(n<.49){if(i==="pint")return"sip";if(i==="pie")return"eat";if(i==="phone")return"phone";if(i==="paper")return"read"}if(n<.59){if(a==="sleepy")return"sleep";if(a==="keen")return"leanForward";if(a==="gourmand"&&i==="pint")return"sip";if(a==="gourmand"&&i==="pie")return"eat";if(a==="stoic"&&i==="paper")return"read";if(a==="relaxed")return"stretch"}return n<.67&&r?"adjustHat":n<.74&&o?"adjustShades":n<.81&&(e.age==="senior"||a==="relaxed")?"sleep":n<.83&&i==="none"?"applaud":n<.94?"leanForward":eu[t%eu.length]}function $x(){return{bodyY:0,bodyRx:0,bodyRy:0,bodyRz:0,headRx:0,headRy:0,headRz:0,activity:"watch",env:0}}function Jx(s,e,t,n,i,r=1,o=!0){const a=e.phase,c=n+e.timeOffset,l=Math.floor(c/e.cycleLen),u=c%e.cycleLen/e.cycleLen,h=e.talkDir?(n+e.offset)%e.period:1/0,f=Zx(e,t,l),d=h<4.8?"talk":f,p=d==="talk"?Qh(h/4.8,.14,.84):Qh(u,.2,.78),_=d==="talk"?an(1.8,2.55,h):0,g=e.talkDir===1?1-_:_;s.speaking=g,s.u=u,s.blend=d==="talk"?1:e.talkDir?an(4.8,5.3,h)*an(0,.5,e.period-h):1;const m=Math.sin(n*1.45+a),x=.028*Math.sin(n*1.15+a),M=.16*Math.sin(n*.58+a*.7);s.activity=d,s.env=p,s.bodyY=.008*m,s.bodyRx=.022*m,s.bodyRy=x*.8,s.bodyRz=x;const v=d==="sleep"?1-.85*p*s.blend:1,E=i*v;if(s.cheer=E,s.bodyY+=.045*E,s.bodyRx+=.04*E,!o)return d==="leanForward"?s.bodyRx+=.11*p*(1-E):d==="talk"?s.bodyRy+=.14*e.talkDir*p*(1-E):d==="sleep"?s.bodyRx+=.08*p*(1-E):d==="stretch"&&(s.bodyRx-=.06*p*(1-E)),s;let y=.032*Math.sin(n*1.9+a),w=M,R=x*1.3;const S=p*(1-E)*s.blend;switch(d){case"talk":{const b=e.talkDir||1,A=Math.sin(h*5.1+a)*(.098-.07*g);s.bodyRy+=.15*b*S,s.bodyRz-=.05*b*S,w=.52*b*S+M*(1-S),y+=A*S;break}case"sip":case"eat":{const b=d==="sip",A=u*e.cycleLen,D=an(.6,1.45,A)*(1-an(2.35,3.24,A));y+=(b?-.13:.07)*D*s.blend*(1-E),b||(y+=.036*Math.sin(10*A)*S);break}case"phone":case"read":y+=.32*S,w=.1*Math.sin(n*1.9)*S;break;case"adjustHat":case"adjustShades":y+=.06*S;break;case"sleep":{const b=an(.08,.45,u)*(1-an(.79,.85,u))*(1-E)*s.blend,A=an(.79,.84,u)*(1-an(.88,.98,u))*(1-E)*s.blend,D=Math.sin(n*.9+a)*.04*b;s.bodyRx+=.09*b,y+=.36*b+D-.16*A,R+=.24*Math.sign(Math.cos(a))*b,w=A*Math.sin(n*9+a)*.22+M*(1-b-A);break}case"applaud":s.bodyRx+=.055*S;break;case"stretch":s.bodyRx-=.09*S,y-=.12*S;break;case"leanForward":s.bodyRx+=.14*S,y-=.1*S;break;case"distracted":w=Math.sign(Math.sin(a*1.7))*.62*S+M*(1-S);break}return s.headRx=y*(1-E)-.12*E,s.headRy=w*(1-E),s.headRz=R,s}const{smoothstep:cr,clamp:tu,lerp:nu}=ze;function Qx(){let s,e,t=0;const n={kind:"waiting",serial:0,quiet:0,onset:-1/0,rain:!1,weatherAt:-1/0};return(i,r,o)=>{var h;const a=!!(o!=null&&o.rain);a!==n.rain&&(n.rain=a,n.weatherAt=i,a&&(n.onset=-1/0));const c=o==null?void 0:o.result,l=(c==null?void 0:c.deliveryId)??(c==null?void 0:c.id),u=!o&&r>0&&!t;return t=r,!a&&(u||l!=null&&l!==s)&&(s=l,e!==(c==null?void 0:c.innings)&&(n.quiet=0),e=c==null?void 0:c.innings,n.kind=(c==null?void 0:c.kind)??"four",n.runs=(c==null?void 0:c.runs)??(n.kind==="run"?1:0),n.dismissal=c==null?void 0:c.dismissal,n.home=(((h=c==null?void 0:c.before)==null?void 0:h.team)??"England")==="England",n.serial++,n.onset=i,n.quiet=n.kind==="dot"?n.quiet+1:0),n.age=i-n.onset,n.track=o!=null&&o.visible&&!a?cr(o.u,1.9,2.6)*(1-cr(o.u,5.85,6.5)):0,n.ballX=(o==null?void 0:o.ballX)??0,n.ballZ=(o==null?void 0:o.ballZ)??32,n.ballY=(o==null?void 0:o.ballY)??0,n}}function ev(s,e,t,n,i){const{kind:r,age:o,quiet:a,rain:c}=t,l=Kx(e,o),u=e.home===t.home,h=r==="wicket",f=r==="four"||r==="six",d=h?!u:u;if(s.stand=0,s.cheer=0,s.clap=0,s.dismay=0,s.shield=0,s.brolly=0,c){const p=cr(n-t.weatherAt-e.delay*2,0,.72),_=.5+.5*Math.sin(n*1.6+e.phase);s.bodyRx+=p*(.06+.13*_),i&&(s.headRx+=p*(.38*_-.2)),s.shield=p*(e.open?.2:.45+.5*_);return}if(t.track&&i&&s.activity!=="sleep"){const p=t.ballX-e.x,_=t.ballZ-e.z,g=Math.atan2(p*e.cos-_*e.sin,p*e.sin+_*e.cos),m=Math.atan2(e.y+.86-t.ballY,Math.hypot(p,_)),x=t.track*(s.activity==="watch"||e.personality==="keen"?.92:.48);s.headRy=nu(s.headRy,tu(g,-.85,.85),x),s.headRx=nu(s.headRx,tu(m,-.58,.32),x)}if(r==="dot"&&(s.bodyRx+=.22*l,i&&(s.headRx-=.13*l),a>=3&&e.energy<.65)){const p=cr(o,.7,1.65)*Math.min(1,a/6);s.bodyRx+=p*.12,i&&(s.headRx+=p*.28,s.headRy+=p*.32*Math.sin(e.phase+n*.9))}!l||!(h||f)||(d?(r==="four"?s.cheer=.39*l:(s.cheer=Math.min(1,l*1.42),i&&e.energy>.61&&(s.stand=cr(l,.08,.56)),s.bodyRy+=.12*l*Math.sin(n*7+e.phase)),s.bodyY+=.035*l,i&&(s.headRx-=.16*l)):(s.dismay=Math.min(1,l*(h?1.65:.48)),s.bodyRx+=.19*s.dismay,i&&(s.headRx+=.32*s.dismay,s.headRy+=.28*Math.sin(10*n+e.phase)*s.dismay)))}function tv(){const s=[],e=[],t=new Ie(16772555),n=new Ie(16777215);for(let o=0;o<10;o++){let c=function(l,u){const h=(o+l/4)*Math.PI/5,f=u/4,d=.24*(1-f*f)-.046*f*f*Math.sin(l*Math.PI/4);s.push(.53*f*Math.cos(h),d,.53*f*Math.sin(h)),e.push(a.r,a.g,a.b)};const a=o%2?t:n;for(let l=0;l<4;l++)for(let u=0;u<4;u++)c(l,u),c(l,u+1),c(l+1,u+1),c(l,u),c(l+1,u+1),c(l+1,u)}const i=new St;i.setAttribute("position",new $e(s,3)),i.setAttribute("color",new $e(e,3)),i.computeVertexNormals();const r=new It(.012,.012,1.25,6).translate(0,-.32,0).toNonIndexed();return r.deleteAttribute("uv"),r.setAttribute("color",new $e(new Float32Array(r.attributes.position.count*3).fill(.26),3)),Ct([i,r])}function nv(s,e){const t=e.filter(a=>a.shelter),n=new at,i=new Ie,r=[2387059,13060931,14064434,3696033,6633827];let o;return(a,c)=>{if(!(!o&&!c.rain)){o||(o=new Ns(tv(),new xt({side:$t,vertexColors:!0}),t.length),o.frustumCulled=!1,s.add(o)),o.count=0;for(const l of t){const u=a-c.weatherAt-l.delay*3,h=ze.smoothstep(u,0,.54),f=c.rain?h:1-h;if(l.open=f,f<=0)continue;const d=l.shelter*.335*l.scale;n.position.set(l.x+l.cos*d+l.sin*.16,l.y+(1.13+.27*f)*l.scale,l.z-l.sin*d+l.cos*.16),n.rotation.set(0,l.angle,.05*Math.sin(a*2+l.phase)),n.scale.set(f*l.scale,Math.sqrt(f)*l.scale,f*l.scale),n.updateMatrix(),o.setMatrixAt(o.count,n.matrix),o.setColorAt(o.count++,i.set(r[l.id%r.length]))}o.visible=o.count>0,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}}}const ji=new xt({vertexColors:!0,roughness:.72}),mf={value:0};ji.onBeforeCompile=s=>{s.uniforms.seconds=mf,s.vertexShader=`attribute float eyelid; uniform float seconds;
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
 `)};const gf={value:0};function iv(s){gf.value=Number(s)}const dl=ji.clone();dl.customProgramCacheKey=()=>"crowdFaces";dl.onBeforeCompile=s=>{ji.onBeforeCompile(s),s.uniforms.follow=gf,s.vertexShader=`attribute vec2 gaze; uniform float follow; attribute vec2 expression;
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
 `)};function sv(s,e,t,n){return new Xe(Io(s,0,!1,!1,{skin:e,cap:t,hat:n}),ji)}function _f(s,e){const t=Ct([s.body,s.head.translate(0,.87,0),s.left.translate(-e,.483,0),s.right.translate(e,.483,0)]);for(const n of["head","body","left","right"])s[n].dispose();return t}const Na=new Map;function rv(s,e,t){const n=e?[6,19,12][s%3]:t??(s*11+3)%ni.length,i=e?"staff"+n:n;if(Na.has(i))return Na.get(i).clone();const r=new st,o=Io(n,0,!0,e),a=o.shoulderX??.254;for(const l of["head","body","left","right"]){const u=o[l],h=new Xe(u,ji);h.name=l,h.castShadow=!0,l==="head"&&(h.position.y=.866),(l==="left"||l==="right")&&(h.position.set(l==="left"?-a:a,.483,0),h.rotation.x=e?-.68:-.08),r.add(h)}const c=new st;return c.add(r,new Xe(_f(Io(n,2,!0,e),a),ji)),Na.set(i,c),c.clone()}function ov(s,e,t){const n=new Bo,i=new qe,r=new In(new L,1.56),o=new at,a=new at,c=new qe,l=new Map,u=Vx(e);Yx(u);const h=Wx(u),f=$x(),d=qx(a,o,c),p=new Ft,_=Qx(),g=nv(s,u);function m(v,E){const y=v%7===3?-1:1,w=Io(v,E,!1,!1,null,{handed:y}),R=w.shoulderX??.254,S=w.prop,b={};E===2?b.body=_f(w,R):(b.feet=w.feet,b.thighs=w.thighs,b.upper=w.upper,b.lower=w.lower,b.head=w.head,b.body=w.body,b.left=w.left,b.right=w.right);const A={_shoulderX:R,_prop:S,_handed:y},D=u.filter(O=>O.id===v).length;for(const[O,G]of Object.entries(b)){O==="head"&&G.setAttribute("gaze",new yr(new Float32Array(D*2),2)),O==="head"&&G.setAttribute("expression",new yr(new Float32Array(D*2),2));const B=new Ns(G,O==="head"?dl:ji,O==="upper"||O==="lower"?2*D:D);B.instanceMatrix.setUsage(Cd),B.castShadow=E===0,B.receiveShadow=E!==2,B.frustumCulled=!1,B.count=0,s.add(B),A[O]=B}return A}function x(v,E,y,w,R,S,b,A=1){a.position.set(E,y,w),a.rotation.set(R,S,b),a.scale.set(A,A,A),a.updateMatrix(),v.setMatrixAt(v.count++,c.multiplyMatrices(o.matrix,a.matrix))}for(const v of new Set(u.map(E=>E.id)))l.set(v*3+2,m(v,2));let M=0;return(v,E,y,w=0)=>{var G;const R=Math.min(.1,Math.max(0,v-M));M=v;let S=1;const b=(G=t.view)!=null&&G.enabled?t.view.fullHeight/t.view.height:1,A=Math.min(22,[10.5,6,4][w]*b),D=Math.min(68,[29,15,10][w]*b);mf.value=v;const O=_(v,E,y);g(v,O),h.prepare(O,v),t.updateMatrixWorld(),n.setFromProjectionMatrix(i.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const B of l.values())for(const[U,K]of Object.entries(B))U[0]!=="_"&&(K.count=0);for(let B=0;B<u.length;B++){const U=u[B],{x:K,y:I,z:J,angle:F,id:q,phase:z,scale:te}=U;if(r.center.set(K,I+.46,J),!n.intersectsSphere(r))continue;const oe=t.position.distanceToSquared(r.center);let fe=oe<A*A?0:oe<D*D?1:2;const $=q*3+fe;for(!l.has($)&&S>0&&(l.set($,m(q,fe)),S--);!l.has(q*3+fe);)fe++;const k=l.get(q*3+fe);if(Jx(f,U,ni[q],v,0,k._handed,fe<2),ev(f,U,O,v,fe<2),fe<2&&h.perform(f,U,O,v),o.position.set(K,I,J),o.scale.setScalar(te),o.rotation.set(0,F,0),fe<2){o.updateMatrix();const ve=f.stand*1.32;x(k.feet,0,0,0,0,0,0),x(k.thighs,0,-.019,.422,ve,0,0);const ye=.41*(1-Math.cos(ve))*te;o.position.x+=U.sin*ye,o.position.z+=U.cos*ye,o.position.y+=.41*Math.sin(ve)*te}if(o.position.y+=f.bodyY,o.rotation.set(f.bodyRx,F+f.bodyRy,f.bodyRz),o.scale.set(te,te,te),o.updateMatrix(),k.body.setMatrixAt(k.body.count++,o.matrix),fe===2)continue;const de=f.activity==="watch"||f.activity==="leanForward",ce=de&&y.visible&&y.u>2,j=y.ballX-K,ae=y.ballZ-J,Te=1-Math.exp(-R*(4+q%6)),N=ce?Math.atan2(j*U.cos-ae*U.sin,j*U.sin+ae*U.cos):.095*Math.tanh(3*Math.sin(v*(.32+.017*(q%7))+z)),pe=ce?-Math.atan2(y.ballY-1-I,Math.hypot(j,ae)):.044*Math.sin(z+v*(1.18+.054*(q%5)));U.yaw=ze.lerp(U.yaw||0,de?ze.clamp(N,-.55,.55):0,Te),U.nod=ze.lerp(U.nod||0,de?ze.clamp(pe,-.32,.2):0,Te),k.head.geometry.attributes.gaze.setXY(k.head.count,U.yaw,U.nod),k.head.geometry.attributes.expression.setXY(k.head.count,f.dismay,f.closed),x(k.head,0,.866,0,f.headRx,f.headRy,f.headRz,1+.04*Math.sin(q*7)),p.copy(a.quaternion),d(k,U,f,v,-1,p),d(k,U,f,v,1,p)}for(const B of l.values())for(const[U,K]of Object.entries(B))U[0]!=="_"&&(K.visible=!!K.count,K.visible&&(K.instanceMatrix.needsUpdate=!0),K.visible&&U==="head"&&(K.geometry.attributes.expression.needsUpdate=!0,K.geometry.attributes.gaze.needsUpdate=!0))}}const xo=.66,iu=s=>ze.smootherstep(s,xo,.94);function av(s,e){const t=new un(.5,12,8),n=new Tt;function i(_,g,m,x,M,v,E,y,w=t){const R=new Xe(w,new xt({color:g}));return R.position.set(m,x,M),R.scale.set(v,E,y),R.castShadow=!0,_.add(R),R}const r=[],o=16772555;function a(_,g,m,x,M,v){const E=rv(x,M,v);return s.add(E),E.position.set(_,g+1.03,m),M||(E.rotation.y=Math.PI),r.push({g:E,staff:M,head:E.getObjectByName("head"),hand:E.getObjectByName("right")}),E}const c={},l={};for(const[_,g]of["bar","food","bookies","toilet"].entries()){const m=-12+8*_;_!==3&&(l[g]=[-1,1].map((x,M)=>a(m+x,g==="bar"?2.33:2.18,-8.75,(_+M)%3,!0))),c[g]=Array.from({length:12},(x,M)=>a(m+M*.72,2.025,-6.94+M*.64,4*_+M,!1,g==="toilet"?Vi[M].profile:void 0))}const u=new Map(e.map(_=>[_,Ox(_,i)])),h=new Map(e.map(_=>[_,Bx(_,i)])),f={};for(const[_,g]of Object.entries(l))for(const[m,x]of g.entries()){const M=new st;s.add(M);const v={};for(const[E,y]of Object.entries(h.get(e[0]).meals))v[E]=y.clone(),v[E].scale.setScalar(.52),v[E].position.y=.106,M.add(v[E]);for(const E of["water","beer","ticket"]){const y=v[E]=new st;M.add(y),E==="ticket"?(i(y,16773068,0,0,0,.31,.21,.02,n),i(y,12923682,0,.06,.013,.28,.035,.01,n)):(i(y,E==="water"?9293050:15306516,0,.143,0,1,1,1,new It(.079,.064,.286,16)),i(y,o,0,.286,0,1,1,1,new It(.08,.079,.028,16)),i(y,16768650,-.064,.14,.029,.009,.184,.01,n))}if(v.beer.userData.pint="counter",_==="bar")for(const E of[2,4]){const y=v["pint-"+E]=new st;M.add(y),i(y,1197369,0,-.02,0,.49,.04,E===4?.415:.25,n);for(let w=0;w<E;w++){const R=v.beer.clone();R.position.set(w%2?.114:-.114,0,E===2?0:w<2?-.093:.093),y.add(R)}}f[_+m]={server:x,item:M,options:v}}function d(_,g,m,x,M,v){const E=f[_+M];if(!E)return;const{server:y,item:w,options:R}=E,S=m==null?void 0:m.activity,b=S!=null&&S.total?ze.clamp(1-(S.left-v)/S.total,0,1):0,A=((m==null?void 0:m.id)==="mike"||(m==null?void 0:m.id)==="jb")&&(_==="bar"||_==="food"),D=(m==null?void 0:m.x)??(M?1:-1),O=Math.min(.15,Math.max(0,x-(E.last??x)));E.last=x;const G=(F,q)=>ze.damp(F,q,7,O),B=E.reach=G(E.reach??0,ze.smootherstep(b,.17,.75)),U=y.getObjectByName("head"),K=y.getObjectByName("left");y.position.x=G(y.position.x,g+D-(A?.09:.18)),y.rotation.y=G(y.rotation.y,A?-.23:m?.12:Math.sin(x)*.22),U.rotation.x=G(U.rotation.x,m?.25*(1-B):0),U.rotation.y=G(U.rotation.y,A?-.12:m?.08:Math.sin(x)*.35);const I=y.getObjectByName("right");if(I.scale.setScalar(1),K.scale.setScalar(1),I.rotation.set(G(I.rotation.x,A?-.38-.49*B:-.34-.83*B),0,0),K.rotation.y=K.rotation.z=0,K.rotation.x=G(K.rotation.x,-.22-.38*Math.sin(b*Math.PI)),y.position.z=E.z=G(E.z??-8.75,-8.75+(A?.56:.35)*B),w.visible=!!(S!=null&&S.total),!w.visible)return;const J=_==="bar"&&S.purchase==="jb-round"?m.order||"beer":_==="bookies"?"ticket":_==="food"?S.purchase||"burger":R[S.purchase]?S.purchase:"beer";for(const F in R)R[F].visible=F===J;if(_==="bar"||_==="food"){const F=ze.smootherstep(b,0,.22),q=ze.smootherstep(b,.22,A?xo:.75),z=A?iu(b):ze.smootherstep(b,.75,1),te=Math.sign(D),oe=A?te*.41:D,fe=A?3.43:4.19,$=A?_==="bar"?3.34:3.24:3.4,k=ze.lerp(A?3.39:3.52,fe,F);if(w.position.set(g+ze.lerp(oe,D,z),ze.lerp(k,$,z),-8.51+1.31*q),A){const de=F*(1-ze.smootherstep(b,xo,.87));y.position.z+=.19*de;const ce=y.worldToLocal(w.position.clone());for(const j of[-1,1]){const ae=j===1?I:K,Te=new L(-j*.064,-.35,.316),N=ce.clone().sub(ae.position);N.x+=j*(_==="bar"?.17:.085),N.y-=.07,ae.scale.setScalar(ze.lerp(1,Math.min(1.36,N.length()/Te.length()),de)),ae.quaternion.slerp(new Ft().setFromUnitVectors(Te.normalize(),N.normalize()),de)}}}else{const F=ze.smootherstep(b,.13,.92),q=ze.smootherstep(b,.06,.38)*(1-ze.smootherstep(b,.39,.8));w.position.set(ze.lerp(y.position.x+.15,g+D,F),3.32+.07*q,-8.13+.55*F)}w.scale.setScalar(.64+.36*ze.smoothstep(b,0,.14))}function p(_,g,m,x=0,M=0){r.forEach(({g:v,staff:E,head:y,hand:w},R)=>{E||(v.rotation.y=Math.PI+Math.sin(R+g*2)*.1,y.rotation.y=Math.sin(g*1.1+R)*.3,y.rotation.x=.065*Math.cos(g*3+R),w.rotation.x=-.08)});for(const[v,E]of Object.entries(c)){const y={bar:-12,food:-4,bookies:4,toilet:12}[v],{serving:w,waiting:R}=(m==null?void 0:m[v])||Lx(_,v),S=[...w,...R].filter(A=>A.id.startsWith("fan-"));for(const A of[0,1]){const D=w.filter(O=>+(O.x>0)===A);d(v,y,D.find(O=>O.id==="mike"||O.id==="jb")||D.find(O=>O.activity.total)||D[0],g,A,x)}const b=new Set(S.map(A=>A.id));for(const A of E)b.has(A.name)||(A.visible=!1,A.name="");for(const A of S){const D=A.slot!=null?E[A.slot]:E.find(O=>O.name===A.id)||E.find(O=>!O.name);D&&(D.name=A.id,D.visible=!0,D.position.x=y+A.x,D.position.z=-6.86+(A.dz||0),A.activity&&(D.getObjectByName("right").rotation.x=-.19-.86*ze.smootherstep(1-(A.activity.left-x)/A.activity.total,.15,.9)))}}if(_)for(const[v,E]of[_.mike,_.jb].entries()){const y=E.activity,w=(E.place==="bar"||E.place==="food")&&((y==null?void 0:y.kind)==="ordering"||(y==null?void 0:y.kind)==="service");if(w){const R=y.total?ze.smootherstep(1-(y.left-x)/y.total,.48,.9):0;e[v].rig.head.rotation.set(-.14+.23*R,.31-.18*R,.012*Math.sin(g*2))}if((y==null?void 0:y.kind)==="service"&&y.facility!=="toilet"){const R=1-(y.left-x)/y.total,S=ze.smootherstep(R,.24,w?xo:.78),b=w?ze.lerp(1.18,E.place==="bar"?.97:.81,iu(R)):1.02;if(E.place==="bar"&&y.purchase!=="water"){const A=ze.smootherstep(R,.32,.68);e[v].rig.arm1.rotation.set(-b*A,0,.16),e[v].rig.fore1.rotation.set(-.23-.47*A,-.13,-.096)}e[v].rig["arm-1"].rotation.set(-b*S,0,-.16),e[v].rig["fore-1"].rotation.set(-.23-(w?.47:.6)*S,.13,.096)}u.get(e[v])(E,g,M),h.get(e[v]).eat(y,x)}}return p.detail=_=>{var x;const m=22*((x=_.view)!=null&&x.enabled?_.view.fullHeight/_.view.height:1);for(const{g:M}of r){if(!M.visible)continue;const[v,E]=M.children;v.visible=_.position.distanceToSquared(M.position)<m*m,E.visible=!v.visible}},p}const su={type:"change"},pl={type:"start"},xf={type:"end"},lo=new wr,ru=new _i,cv=Math.cos(70*ze.DEG2RAD),Rt=new L,Zt=2*Math.PI,pt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ua=1e-6;class lv extends E0{constructor(e,t=null){super(e,t),this.state=pt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Es.ROTATE,MIDDLE:Es.DOLLY,RIGHT:Es.PAN},this.touches={ONE:vs.ROTATE,TWO:vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Ft,this._lastTargetPosition=new L,this._quat=new Ft().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mh,this._sphericalDelta=new mh,this._scale=1,this._panOffset=new L,this._rotateStart=new Ee,this._rotateEnd=new Ee,this._rotateDelta=new Ee,this._panStart=new Ee,this._panEnd=new Ee,this._panDelta=new Ee,this._dollyStart=new Ee,this._dollyEnd=new Ee,this._dollyDelta=new Ee,this._dollyDirection=new L,this._mouse=new Ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uv.bind(this),this._onPointerDown=hv.bind(this),this._onPointerUp=fv.bind(this),this._onContextMenu=vv.bind(this),this._onMouseWheel=mv.bind(this),this._onKeyDown=gv.bind(this),this._onTouchStart=_v.bind(this),this._onTouchMove=xv.bind(this),this._onMouseDown=dv.bind(this),this._onMouseMove=pv.bind(this),this._interceptControlDown=yv.bind(this),this._interceptControlUp=Mv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(su),this.update(),this.state=pt.NONE}update(e=null){const t=this.object.position;Rt.copy(t).sub(this.target),Rt.applyQuaternion(this._quat),this._spherical.setFromVector3(Rt),this.autoRotate&&this.state===pt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Zt:n>Math.PI&&(n-=Zt),i<-Math.PI?i+=Zt:i>Math.PI&&(i-=Zt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Rt.setFromSpherical(this._spherical),Rt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Rt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Rt.length();o=this._clampDistance(a*this._scale);const c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){const a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;const l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Rt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(lo.origin.copy(this.object.position),lo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lo.direction))<cv?this.object.lookAt(this.target):(ru.setFromNormalAndCoplanarPoint(this.object.up,this.target),lo.intersectPlane(ru,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ua||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ua||this._lastTargetPosition.distanceToSquared(this.target)>Ua?(this.dispatchEvent(su),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zt/60*this.autoRotateSpeed*e:Zt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Rt.setFromMatrixColumn(t,0),Rt.multiplyScalar(-e),this._panOffset.add(Rt)}_panUp(e,t){this.screenSpacePanning===!0?Rt.setFromMatrixColumn(t,1):(Rt.setFromMatrixColumn(t,0),Rt.crossVectors(this.object.up,Rt)),Rt.multiplyScalar(e),this._panOffset.add(Rt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;Rt.copy(i).sub(this.target);let r=Rt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Zt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Zt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Zt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function hv(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function uv(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function fv(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xf),this.state=pt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function dv(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Es.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=pt.DOLLY;break;case Es.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=pt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=pt.ROTATE}break;case Es.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=pt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=pt.PAN}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(pl)}function pv(s){switch(this.state){case pt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case pt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case pt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function mv(s){this.enabled===!1||this.enableZoom===!1||this.state!==pt.NONE||(s.preventDefault(),this.dispatchEvent(pl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(xf))}function gv(s){this.enabled!==!1&&this._handleKeyDown(s)}function _v(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=pt.TOUCH_ROTATE;break;case vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=pt.TOUCH_PAN;break;default:this.state=pt.NONE}break;case 2:switch(this.touches.TWO){case vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=pt.TOUCH_DOLLY_PAN;break;case vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=pt.TOUCH_DOLLY_ROTATE;break;default:this.state=pt.NONE}break;default:this.state=pt.NONE}this.state!==pt.NONE&&this.dispatchEvent(pl)}function xv(s){switch(this._trackPointer(s),this.state){case pt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case pt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case pt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case pt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=pt.NONE}}function vv(s){this.enabled!==!1&&s.preventDefault()}function yv(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Mv(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class vf extends Os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Tv(t)}),this.register(function(t){return new Av(t)}),this.register(function(t){return new Fv(t)}),this.register(function(t){return new Ov(t)}),this.register(function(t){return new Bv(t)}),this.register(function(t){return new Cv(t)}),this.register(function(t){return new Pv(t)}),this.register(function(t){return new Iv(t)}),this.register(function(t){return new Lv(t)}),this.register(function(t){return new wv(t)}),this.register(function(t){return new Dv(t)}),this.register(function(t){return new Rv(t)}),this.register(function(t){return new Uv(t)}),this.register(function(t){return new Nv(t)}),this.register(function(t){return new Sv(t)}),this.register(function(t){return new kv(t)}),this.register(function(t){return new zv(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=ar.extractUrlBase(e);o=ar.resolveURL(l,this.path)}else o=ar.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Zu(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===yf){try{o[Je.KHR_BINARY_GLTF]=new Hv(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new ey(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Je.KHR_MATERIALS_UNLIT:o[h]=new Ev;break;case Je.KHR_DRACO_MESH_COMPRESSION:o[h]=new Vv(r,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:o[h]=new Gv;break;case Je.KHR_MESH_QUANTIZATION:o[h]=new Wv;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function bv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Sv{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new Ie(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Yt);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Dc(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $u(u),l.distance=h;break;case"spot":l=new o0(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Fn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Ev{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return Qt}extendParams(e,t,n){const i=[];e.color=new Ie(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Yt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Mt))}return Promise.all(i)}}class wv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Tv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(a,a)}return Promise.all(r)}}class Av{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Rv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Cv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Yt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Pv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Iv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(a[0],a[1],a[2],Yt),Promise.all(r)}}class Lv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Dv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(a[0],a[1],a[2],Yt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(r)}}class Nv{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Uv{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Fv{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Ov{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Bv{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class kv{constructor(e){this.name=Je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}}class zv{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==_n.TRIANGLES&&l.mode!==_n.TRIANGLE_STRIP&&l.mode!==_n.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const p of h){const _=new qe,g=new L,m=new Ft,x=new L(1,1,1),M=new Ns(p.geometry,p.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,v),c.SCALE&&x.fromBufferAttribute(c.SCALE,v),M.setMatrixAt(v,_.compose(g,m,x));for(const v in c)if(v==="_COLOR_0"){const E=c[v];M.instanceColor=new yr(E.array,E.itemSize,E.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,c[v]);at.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const yf="glTF",Qs=12,ou={JSON:1313821514,BIN:5130562};class Hv{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Qs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Qs,r=new DataView(e,Qs);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===ou.JSON){const l=new Uint8Array(e,Qs+o,a);this.content=n.decode(l)}else if(c===ou.BIN){const l=Qs+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Vv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=kc[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=kc[u]||u.toLowerCase();if(o[u]!==void 0){const f=n.accessors[e.attributes[u]],d=As[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(const p in d.attributes){const _=d.attributes[p],g=c[p];g!==void 0&&(_.normalized=g)}h(d)},a,l,Yt,f)})})}}class Gv{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Wv{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}}class Mf extends Ar{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,p=e*l,_=p-l,g=-2*d+3*f,m=d-f,x=1-g,M=m-f+h;for(let v=0;v!==a;v++){const E=o[_+v+a],y=o[_+v+c]*u,w=o[p+v+a],R=o[p+v]*u;r[v]=x*E+M*y+g*w+m*R}return r}}const Xv=new Ft;class qv extends Mf{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Xv.fromArray(r).normalize().toArray(r),r}}const _n={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},As={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},au={9728:jt,9729:Jt,9984:gu,9985:ho,9986:tr,9987:kn},cu={33071:vi,33648:yo,10497:si},Fa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},pi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jv={CUBICSPLINE:void 0,LINEAR:gr,STEP:mr},Oa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new xt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),s.DefaultMaterial}function Fi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Kv(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){const f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){const f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function Zv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function $v(s){let e;const t=s.extensions&&s.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ba(t.attributes):e=s.indices+":"+Ba(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ba(s.targets[n]);return e}function Ba(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function zc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Jv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Qv=new qe;class ey{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new bv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new i0(this.options.manager):this.textureLoader=new l0(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zu(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Fi(r,a,i),Fn(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(ar.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Fa[i.type],a=As[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new At(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Fa[i.type],l=As[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let _,g;if(d&&d!==h){const m=Math.floor(f/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(x);M||(_=new l(a,m*d,i.count*d/u),M=new Uu(_,d/u),t.cache.add(x,M)),g=new vr(M,c,f%d/u,p)}else a===null?_=new l(i.count*c):_=new l(a,f,i.count*c),g=new At(_,c,p);if(i.sparse!==void 0){const m=Fa.SCALAR,x=As[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,E=new x(o[1],M,i.sparse.count*m),y=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let w=0,R=E.length;w<R;w++){const S=E[w];if(g.setX(S,y[w*c]),c>=2&&g.setY(S,y[w*c+1]),c>=3&&g.setZ(S,y[w*c+2]),c>=4&&g.setW(S,y[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return u.magFilter=au[f.magFilter]||Jt,u.minFilter=au[f.minFilter]||kn,u.wrapS=cu[f.wrapS]||si,u.wrapT=cu[f.wrapT]||si,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==Jt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(_){const g=new Pt(_);g.needsUpdate=!0,f(g)}),t.load(ar.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Fn(h,o),h.userData.mimeType=o.mimeType||Jv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Je.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Hu,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new ku,hn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return xt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Je.KHR_MATERIALS_UNLIT]){const h=i[Je.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Yt),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Mt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=$t);const u=r.alphaMode||Oa.OPAQUE;if(u===Oa.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Oa.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Qt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Qt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Qt){const h=r.emissiveFactor;a.emissive=new Ie().setRGB(h[0],h[1],h[2],Yt)}return r.emissiveTexture!==void 0&&o!==Qt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Mt)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Fn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Fi(i,h,r),h})}createUniqueName(e){const t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return lu(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=$v(l),h=i[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=lu(new St,l,t),i[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?Yv(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,p=u.length;d<p;d++){const _=u[d],g=o[d];let m;const x=l[d];if(g.mode===_n.TRIANGLES||g.mode===_n.TRIANGLE_STRIP||g.mode===_n.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new yp(_,x):new Xe(_,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===_n.TRIANGLE_STRIP?m.geometry=Vh(m.geometry,Eu):g.mode===_n.TRIANGLE_FAN&&(m.geometry=Vh(m.geometry,Pc));else if(g.mode===_n.LINES)m=new zu(_,x);else if(g.mode===_n.LINE_STRIP)m=new sl(_,x);else if(g.mode===_n.LINE_LOOP)m=new Tp(_,x);else if(g.mode===_n.POINTS)m=new Ap(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Zv(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Fn(m,r),g.extensions&&Fi(i,m,g),t.assignFinalMaterial(m),h.push(m)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Fi(i,h[0],r),h[0];const f=new st;r.extensions&&Fi(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new qt(ze.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new cl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const f=new qe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new il(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){const d=i.channels[h],p=i.samplers[d.sampler],_=d.target,g=_.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,x=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(p),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],p=h[2],_=h[3],g=h[4],m=[];for(let M=0,v=f.length;M<v;M++){const E=f[M],y=d[M],w=p[M],R=_[M],S=g[M];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();const b=n._createAnimationTracks(E,y,w,R,S);if(b)for(let A=0;A<b.length;A++)m.push(b[A])}const x=new Ao(r,void 0,m);return Fn(x,i),x})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Qv)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Bu:l.length>1?u=new st:l.length===1?u=l[0]:u=new at,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Fn(u,r),r.extensions&&Fi(n,u,r),r.matrix!==void 0){const h=new qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new st;n.name&&(r.name=i.createUniqueName(n.name)),Fn(r,n),n.extensions&&Fi(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[f,d]of i.associations)(f instanceof hn||f instanceof Pt)&&h.set(f,d);return u.traverse(f=>{const d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];pi[r.path]===pi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(pi[r.path]){case pi.weights:l=Ds;break;case pi.rotation:l=Xi;break;case pi.translation:case pi.scale:l=qi;break;default:switch(n.itemSize){case 1:l=Ds;break;case 2:case 3:default:l=qi;break}break}const u=i.interpolation!==void 0?jv[i.interpolation]:gr,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+pi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=zc(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Xi?qv:Mf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ty(s,e,t){const n=e.attributes,i=new ri;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){const u=zc(As[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new L,c=new L;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=zc(As[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new In;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function lu(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=kc[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return et.workingColorSpace!==Yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Fn(s,e),ty(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Kv(s,e.targets,t):s})}const Lo=document.createElement("canvas");Lo.width=Lo.height=128;const ml=Lo.getContext("2d"),Go=ml.createRadialGradient(64,64,0,64,64,64);Go.addColorStop(0,"#fff");Go.addColorStop(.45,"#ffffff80");Go.addColorStop(1,"#ffffff00");ml.fillStyle=Go;ml.fillRect(0,0,128,128);const ny=new Vn(Lo);function ka(s,e,t){const n=new Xe(new en(e,t),new Qt({color:2824471,map:ny,transparent:!0,depthWrite:!1}));return n.rotation.x=-Math.PI/2,s.add(n),n}const bf=new Oo(new Uint8Array([58,85,175,175,240,255]),6,1,Er);bf.needsUpdate=!0;const iy=new Qt({side:kt,color:2364714});function sy(s,e,t,{jb:n,mikeModel:i,pint:r}){const o=new st,a=(t?i:n).scene.clone();t&&o.scale.setScalar(.944),s.add(o),o.add(a);const c={};a.traverse(_=>{c[_.name]=_}),c["fist-1"].visible=!1;const l=r.scene.clone();c.body.add(l);const u=[];a.traverse(_=>{_.isMesh&&u.push(_)});for(const _ of u){const g=_.material;if(t&&g.name==="skin"&&_.parent.parent===c.head){const m=_.geometry.attributes.position,x=[];for(let M=0;M<m.count;M++){const v=Math.abs(m.getX(M)),E=m.getY(M),y=m.getZ(M),w=(A,D,O,G)=>Math.exp(-(((v-A)/O)**2+((E-D)/G)**2))*ze.smoothstep(y,.03,.27),R=w(.284,-.113,.147,.109),S=w(.34,-.225,.092,.084),b=ze.smoothstep(-E,.295,.504)*.14;x.push(1+.08*R-.19*S-b,1-.074*R-.25*S-b*.53,1-.13*R-.22*S)}_.geometry.setAttribute("color",new $e(x,3))}if(e){const m=g.color.clone().offsetHSL(0,.09,0);if(_.material=new Gp({color:m,gradientMap:bf}),!_.morphTargetInfluences&&!["ink","black","beard","shadow","white","iris","lip","fold","trim","lace","grey","ash"].includes(g.name)){const x=_.geometry.clone(),{position:M,normal:v}=x.attributes,E=["hair","curl","linen","olive","skin","shoe","hat","edge"].includes(g.name)?.011:.005;for(let w=0;w<M.count;w++)M.setXYZ(w,M.getX(w)+v.getX(w)*E,M.getY(w)+v.getY(w)*E,M.getZ(w)+v.getZ(w)*E);const y=new Xe(x,iy);y.userData.outline=!0,_.add(y)}}else _.material=g.clone(),_.material.roughness=["black","iris","white","shade"].includes(g.name)?.27:g.name==="leather"?.47:.74;_.material.vertexColors=!!_.geometry.attributes.color}c.head.scale.setScalar(e?1:1.19),t?c.head.scale.x*=.965:c.head.scale.multiplyScalar(.92),c.body.scale.set(e?.94:1.04,e?1.02:.95,1),ka(o,2.25,1.66).material.opacity=.23;const h=[ka(o,.56,1.12),ka(o,.56,1.12)],f=ry();o.add(f);const d=u.filter(_=>_.morphTargetInfluences),p=new S0(o);return{group:o,rig:c,comic:e,feet:h,mike:t,splash:!!c.tousled,cup:l,chair:f,mouths:d,mixer:p,clips:new Map,root:t?c.Mike:c.JB}}function ry(){const s=new st,e=new xt({color:1271635}),t=new xt({color:14000213}),n=new xt({color:1653568});function i(r,o,a,c,l,u,h){const f=new Xe(new ks(l,u,h,3,.035),r);f.position.set(o,a,c),s.add(f)}i(e,0,.81,0,1.14,.14,.93);for(const r of[-1,1])i(n,.472*r,.42,.33,.068,.84,.068),i(n,.472*r,1.05,-.39,.068,2.1,.068),i(t,.472*r,2.11,-.39,.082,.082,.082);for(let r=0;r<4;r++)i(e,0,1.31+r*.212,-.416,1.04,.18,.097);return s}const Mr={Idle:5,Walking:11.76,Laughing:3.6,Drinking:5.88,Cheering:3.2,Sitting:6,Talking:5,Eating:3,"Tipsy walk":6},{sin:it,cos:Ut,PI:lr}=Math,Ss=lr*2,hu=s=>ze.smoothstep(s,0,1),wt=(s,e,t,n,i)=>hu((s-e)/(t-e))*hu((i-s)/(i-n)),Bi=L,uu=new Bi(0,-1,0);function oy({rig:s,cup:e,mike:t},n,i,r,o=!1){const a=s["arm-1"],c=s["fore-1"],l=new Bi(-.55,.58+.044*it(n*2-.6),.726+.055*Ut(n)),u=new Bi(t?.015:.02,t?-.236:-.259,t?.504:.516);s.head.updateMatrix(),u.applyMatrix4(s.head.matrix),e.rotation.set(.023*it(2*n)*(1-i)-.26*i-.86*r,0,.031*Ut(n)*(1-i));const h=o?u.clone().add(new Bi(0,-.13,-.03)):u.sub(new Bi(0,.32,-.171).applyQuaternion(e.quaternion));e.position.copy(l).lerp(h,i),e.position.z+=.155*it(lr*i);const d=new Bi(-.166,-.075,-.164).applyQuaternion(e.quaternion).add(e.position).sub(a.position),p=Math.min(1.225,d.length()),_=d.normalize(),g=new Bi(-.64,-1,-.29);g.addScaledVector(_,-g.dot(_)).normalize();const m=_.clone().multiplyScalar(p/2).addScaledVector(g,Math.sqrt(.619**2-(p/2)**2));a.quaternion.setFromUnitVectors(uu,m.normalize());const x=_.multiplyScalar(p).addScaledVector(m,-.619);c.quaternion.copy(a.quaternion).invert().multiply(new Ft().setFromUnitVectors(uu,x.normalize()))}function Sf(s,e){return s?wt(e,.01,.055,.38,.46):wt(e,.47,.52,.89,.98)}function ay(s,e,t){const{rig:n,mike:i,comic:r,root:o,feet:a,cup:c}=s,l=t/Mr[e],u=Ss*l,h=(r?1.16:1)*(i?.85:1),f=e==="Walking",d=e==="Tipsy walk",p=f||d,_=p?Ss*(l*(d?5:i?13:12)+(i?.33:0)):u,g=it(_*2-.73),m=s.seated?1:e==="Sitting"?wt(l,.02,.22,.78,.98):0,x=e==="Cheering"?wt(l,.12,.28,.74,.94):0,M=e==="Cheering"?wt(l,.01,.085,.12,.22):0,v=e==="Cheering"?wt(l,.2,.285,.306,.403)*.29:0,E=e==="Laughing"?wt(l,.04,.18,.77,.97):0,y=it(u*6+(i?0:1.4))*E,w=e==="Talking"?Sf(i,l):0,R=(t+(i?0:2.94))%5.88,S=e==="Eating"?wt(l,.08,.27,.47,.66):e==="Drinking"?wt(R,.54,1.33,2.53,3.34):0,b=e==="Drinking"?wt(R,1.34,1.93,2.1,2.52):0,A=e==="Talking"?wt(l,.03,.13,.89,.995)*(.88-.17*w):e==="Drinking"?wt(R,3.52,4.11,5.21,5.74):wt(l,.09,.23,.39,.57)*.56,D=d?.142*it(u*3)+.068*it(_):0,O=(p?2.062+.038*g*h:2.106+.009*it(u*2))-.93*m-.17*M+v-.045*d,G=e==="Sitting"?.98*(1-m):0;o.position.set((p?.03*it(_+.14):.021*it(u))+D,O,G);const B=it(lr*m);n.body.rotation.set(.028+.011*it(u*2)+.23*B+.15*M-.09*E+.076*y+.065*w*it(u*3)+.078*d,(p?.096*Ut(_-.18)*h:0)+(i?1:-1)*(.14*A+.065*w*Ut(u*2)),(p?.041*it(_+.16)*h:.012*it(u))-.94*D),n.head.rotation.set((s.splash?-.174:i?-.088:-.051)+(p?.031*it(2*_-1.41):.028*it(u*2))-.213*b-.2*x-.166*E+.09*y+.08*w*it(u*4)+.09*d,(p?-.103*Ut(_-.26):0)+(i?.58:-.51)*A-.091*S+.133*d*it(u*2),.036*Ut(_+.5)+(i?.075:-.093)*A-.47*D+.08*E),i||n.panama.rotation.set(-.035+.03*it(2*_-2)+.034*y+.053*v,0,.056+.024*it(_-.82)-.42*D);for(const U of[-1,1]){const K=(_/Ss+(U<0?.5:0))%1,I=K*Ss,J=Math.max(0,(K-.5)*2),F=p?it(lr*J):0,q=d?.96:i?1.18*12/(13*.944):1.18,z=p?q*(.5-2*K+2*J*J*(3-2*J)):m?.98*m:.083*U,te=p?.23*Math.max(0,Ut(I))**9-.9*Math.max(0,it(lr*J*1.4))**2-.18*Math.max(0,-Ut(I))**10:0,oe=.196*Ut(te)+(te>0?.15:-.42)*it(te)+.047*F+v,fe=O-oe,$=Math.acos(Math.min(.999999,Math.hypot(fe,z)/1.96)),k=-Math.atan2(z,fe)-$;n["thigh"+U].rotation.set(k,0,d?.078*U*F:0),n["shin"+U].rotation.x=2*$,n["foot"+U].rotation.set(-te-k-2*$,U*.074,0),a[(U+1)/2].position.set(o.position.x+U*.219,.001,z+.123+G);const ce=w*(U===(i?1:-1)?.5+.5*Ut(u*3):.33),j=x*(.972+.028*Ut(u*5+U));n["arm"+U].rotation.set((p?.4*h*Ut(I-.16)+.157:.054*it(u+U))-.93*ce-.46*m-.42*E-.16*M,-.19*U*ce,U*(.16+.036*Ut(I)+((i?U<0:U>0)?.5:.023)*d+.082*d*it(2*_+U)+2.71*j+.17*ce+.12*m+.13*E)),n["fore"+U].rotation.set(-.23+(p?.17*Ut(I-.61)*h:0)-1.22*ce-1.28*E-.67*j-.1*m,-U*.13,-U*(.096+.37*E+.1*ce));for(let ae=0;ae<4;ae++)n["digit"+U+"_"+ae].rotation.z=U*(.4*j+.37*ce+.2*d)}e==="Drinking"||e==="Eating"||s.carrying?oy(s,u,S,b,e==="Eating"):(c.position.set(0,0,0),c.quaternion.identity())}function cy(s,e){const{rig:t,root:n,cup:i,feet:r,mike:o}=s,a=[n,t.body,t.head,i,...r];o||a.push(t.panama);for(const d of[-1,1]){for(const p of["arm","fore","thigh","shin","foot"])a.push(t[p+d]);for(let p=0;p<4;p++)a.push(t["digit"+d+"_"+p])}const c=Mr[e],l=Math.ceil(c*36),u=[],h=a.map(()=>({p:[],q:[]}));for(let d=0;d<=l;d++){const p=d/l*c;ay(s,e,p),u.push(p),a.forEach((_,g)=>{h[g].p.push(..._.position.toArray()),h[g].q.push(..._.quaternion.toArray())})}const f=a.flatMap((d,p)=>[new qi(d.uuid+".position",u,h[p].p),new Xi(d.uuid+".quaternion",u,h[p].q)]);return new Ao(e,c,f)}function ly(s,e,t,n){const{mixer:i,mike:r,rig:o,cup:a,chair:c,feet:l,clips:u}=s,h=s.seated?"seat-"+e:s.carrying?"carry-"+e:e;h!==s.current&&(i.stopAllAction(),u.has(h)||u.set(h,cy(s,e)),i.clipAction(u.get(h)).reset().play(),s.current=h,a.visible=e==="Drinking"||!!s.carrying,o["fist-1"].visible=!a.visible,c.visible=s.seated||e==="Sitting"),i.setTime(t);for(const A of l)A.material.opacity=.37;const f=t/Mr[e],d=Ss*f,p=e==="Laughing"?wt(f,.04,.18,.77,.97):0,_=e==="Talking"?Sf(r,f):0,g=e==="Drinking"?wt((t+(r?0:2.94))%5.88,.94,1.29,2.57,2.98):0,m=.5+.5*it(d*9),x={Relaxed:[1,0,0,0],Grinning:[0,0,0,0],Delighted:[0,0,0,1],Surprised:[0,1,0,0],Disappointed:[0,0,1,0],Suspicious:[.78,0,.2,0]},v={Laughing:[0,0,0,wt(f,.04,.18,.77,.97)*(.63+.37*it(6*d+(r?0:1.4)))],Talking:[.25*(1-_)+_*(1-m),_*m*(.5+.5*Ut(d*3)),0,0],Cheering:[0,0,0,wt(f,.11,.25,.78,.95)],Idle:[.19+.14*it(d),0,0,0],Drinking:[g,0,0,0],Eating:[wt(f,.15,.3,.45,.56)+.25*wt(f,.6,.7,.9,.98)*(1+it(f*30)),0,0,0],Sitting:[.14,0,0,0]},E=s.splash&&["Idle","Walking","Sitting"].includes(e),y=E&&o.headMesh&&!x[n]?wt(f,.32,.43,.51,.67):0,w=x[n]||(E?[.52*(1-y),0,0,.18*y]:v[e])||x.Grinning;for(const A of s.mouths)w.forEach((D,O)=>A.morphTargetInfluences[O]=D);const R=n==="Suspicious"?.45:n==="Delighted"?.28:.32*p,S=n==="Surprised"?1:0,b=Math.pow(Math.max(0,Ut(Ss*Math.round(Mr[e]/2.7)*f+(r?1:2.25))),118);for(const A of[-1,1]){o["eye"+A].scale.y=(s.splash?.91:r?.84:1)*(1-R+.08*S)*(1-.98*b),o["look"+A].position.x=(s.splash?A*.015:-A*.015)-.063*o.head.rotation.y+.008*it(d*2),o["look"+A].position.y=.013*Ut(d*2)+.019*S;const D=(n==="Suspicious"?A*.045:0)+(A===-1?.041*y:0)+.054*S+.018*_*it(d*4+A);o["brows"+A].position.y=(s.splash?.229:r?.293:.325)+D+.014*Ut(d+A),o["brows"+A].rotation.z=A*(n==="Disappointed"?-.36:n==="Suspicious"?.18:-.066)}}const hy="howzat.cast.1";function uy(){try{return JSON.parse(localStorage.getItem(hy)||"null")}catch{return null}}function fy(s,e,t){const n=(s.comic?1:1.19)*(s.mike?1:.92)*e/100,i=s.rig.head;i.scale.y!==n&&(i.scale.set(n*(s.mike?.965:1),n,n),s.mixer.stopAllAction(),s.mixer.uncacheRoot(s.group),s.clips.clear(),s.current=null),s.mike&&(s.rig.sunFrames.visible=t==="sun",s.rig.clearFrames.visible=!s.rig.sunFrames.visible)}const dy=""+new URL("terrace-CAz7GjFA.glb",import.meta.url).href,py=[{x:-12,y:-.602,z:4.04,w:5.96,h:.755,text:"THE TWELFTH MAN",sub:"RIVERSIDE   •   REAL ALE   •   EST. 1892",kind:"title",bg:"#063632",fg:"#fff1cd"},{x:-12,y:.805,z:2.225,w:1.79,h:1.51,text:"ON TAP",sub:"Duck Ale   £6.20|Yorker   £6.20|The Googly   £6.20",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:-12,y:-.472,z:.634,w:.401,h:.293,text:"XII",sub:"",kind:"badge",bg:"#063632",fg:"#ffcf66"},{x:-4,y:-.602,z:4.04,w:5.96,h:.755,text:"BEEFY’S BURGERS",sub:"HOT OFF THE GRILL   •   SINCE 1977",kind:"title",bg:"#79201c",fg:"#fff1cd"},{x:-4,y:-.472,z:.634,w:.401,h:.293,text:"B",sub:"",kind:"badge",bg:"#79201c",fg:"#ffcf66"},{x:-4,y:.81,z:2.85,w:5.25,h:.41,text:"BURGERS    •    CHIPS    •    SAUSAGE ROLLS",sub:"",kind:"label",bg:"#79201c",fg:"#fff1cd"},{x:-5.79,y:.73,z:2,w:1.49,h:1.07,text:"THE XI",sub:"Burger   £7.50|Chips   £3.50|Roll   £5.00",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:-2.21,y:.73,z:2,w:1.49,h:1.07,text:"TEA BREAK",sub:"Extra sauce|No appeals|Mind the gulls",kind:"menu",bg:"#10272a",fg:"#fff1cd"},{x:4,y:-.602,z:4.04,w:5.96,h:.755,text:"SILLY MID ODDS",sub:"THE TURF ACCOUNTANTS   •   EST. 1901",kind:"title",bg:"#132949",fg:"#fff1cd"},{x:.6200000000000001,y:-.68,z:4.04,w:.41,h:.31,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:7.38,y:-.68,z:4.04,w:.41,h:.31,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:4,y:-.472,z:.634,w:.401,h:.293,text:"£",sub:"",kind:"badge",bg:"#132949",fg:"#ffcf66"},{x:2.2199999999999998,y:.73,z:2.75,w:1.56,h:.49,text:"FOUR",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:2.2199999999999998,y:.73,z:2.06,w:1.55,h:.78,text:"5 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:2.2199999999999998,y:-.22,z:2.95,w:1.32,h:.19,text:"PLACE BETS",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:4,y:.73,z:2.75,w:1.56,h:.49,text:"SIX",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:4,y:.73,z:2.06,w:1.55,h:.78,text:"9 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:4,y:-.22,z:2.95,w:1.32,h:.19,text:"PAY HERE",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:5.78,y:.73,z:2.75,w:1.56,h:.49,text:"OUT",sub:"",kind:"label",bg:"#254e80",fg:"#fff1cd"},{x:5.78,y:.73,z:2.06,w:1.55,h:.78,text:"3 / 1",sub:"",kind:"label",bg:"#10272a",fg:"#ffcf66"},{x:5.78,y:-.22,z:2.95,w:1.32,h:.19,text:"COLLECT",sub:"",kind:"label",bg:"#132949",fg:"#fff1cd"},{x:12,y:-.602,z:4.04,w:5.96,h:.755,text:"FINE LEG TOILETS",sub:"RELIEF AT BOTH ENDS   •   EST. 1892",kind:"title",bg:"#124151",fg:"#fff1cd"},{x:8.620000000000001,y:-.68,z:4.04,w:.41,h:.31,text:"WC",sub:"",kind:"badge",bg:"#124151",fg:"#ffcf66"},{x:15.379999999999999,y:-.68,z:4.04,w:.41,h:.31,text:"WC",sub:"",kind:"badge",bg:"#124151",fg:"#ffcf66"},{x:10.61,y:-.302,z:2.695,w:1.8,h:.31,text:"GENTS",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"},{x:13.39,y:-.302,z:2.695,w:1.8,h:.31,text:"LADIES",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"},{x:12,y:-.33,z:1.87,w:.49,h:.37,text:"WC",sub:"",kind:"label",bg:"#124151",fg:"#fff1cd"}];async function my(s){const{scene:e}=await new vf().loadAsync(dy);e.position.set(0,2.02,-8),e.traverse(t=>{if(!t.isMesh)return;t.geometry.computeVertexNormals(),t.castShadow=t.receiveShadow=!0;const n=t.material.color;n.r>.95&&n.g>.65&&n.b>.24&&n.b<.49&&t.material.emissive.copy(n).multiplyScalar(.45)}),py.forEach(t=>gy(e,t)),s.add(e)}function gy(s,{x:e,y:t,z:n,w:i,h:r,text:o,sub:a,kind:c,bg:l,fg:u}){const h=document.createElement("canvas");h.width=i<1?192:i<3?512:1536,h.height=Math.round(h.width*r/i);const f=h.getContext("2d"),d=h.height*1536/h.width;f.scale(h.width/1536,h.width/1536),f.fillStyle=l,f.fillRect(0,0,1536,d),f.textAlign="center",f.textBaseline="middle";function p(m,x,M,v,E="Georgia"){f.fillStyle=v,f.font="bold "+d*M+"px "+E,f.fillText(m,768,d*x,1490)}if(c==="title"){p(o,.38,.68,u),p(a,.826,.179,"#f9c25d","system-ui"),f.fillStyle="#cf9e49";for(const m of[67,1118])f.fillRect(m,d*.815,350,2)}else c==="menu"?(p(o,.17,.16,"#ffd379"),a.split("|").forEach((m,x)=>p(m,.41+x*.19,.108,u)),f.fillStyle="#deb065",f.fillRect(280,.283*d,976,6)):p(o,.53,.72,u);const _=new Vn(h);_.colorSpace=Mt,_.anisotropy=8;const g=new Xe(new en(i,r),new Qt({map:_}));g.position.set(e,n,-t),s.add(g)}const Xt=15052375,mi=16772553,Rn=1390392,_y=2638928;function xy(s,e,t){const n=t.position.y,i=new st;s.add(i);const r=new Tt,o=new un(.5,10,6),a=new xt({roughness:.71}),c=new xt({emissive:16756046,roughness:.34}),l=new at,u=new Ie;function h(d){const p=new st,_=[[],[],[]];i.add(p);function g(m,x,M,v,E,y,w,R=0,S=0,b=0,A=0){l.position.set(x,M,v),l.rotation.set(R,S,b,"YXZ"),l.scale.set(E,y,w),l.updateMatrix(),_[A].push([l.matrix.clone(),m])}return d(g),_.forEach((m,x)=>{if(!m.length)return;const M=new Ns(x===1?o:r,x?c:a,m.length);m.forEach(([v,E],y)=>{M.setMatrixAt(y,v),M.setColorAt(y,u.setHex(E))}),M.receiveShadow=!0,p.add(M)}),p}h(vy),h(yy),h(d=>fu(d,-1));const f=h(d=>fu(d,1));return{select(d){i.visible=d,t.position.y=n+(d?.48:0),f.visible=e.position.x<40},lights(d){c.emissiveIntensity=.05+d*1.18}}}function vy(s){const e=[614480,11874336,1721189,2125429];for(const[t,n]of e.entries()){const i=t*8-12,r=t===0||t===3?1.22:.43;for(const o of[-1,1]){const a=o*Math.atan(r/2.16),c=Math.hypot(r,2.16);s(_y,i,6.82+r/2,-9.35+o*1.08,7.98,.1,c,a);for(let l=-5;l<=5;l++)s(5469051,i+l*.74,6.88+r/2,-9.35+o*1.08,.055,.055,c,a)}s(Xt,i,6.89+r,-9.35,8,.12,.2),s(Rn,i,6.8,-7.15,8,.19,.18),s(Xt,i,6.86,-7.04,8,.045,.08);for(let o=-9;o<=9;o++)s(Rn,i+o*.409,6.65,-7.16,.11,.13,.12),s(16772524,i+o*.409,6.59,-7.115,.098,.115,.098,0,0,0,1);for(const o of[-1,1]){const a=i+o*3.86;s(n,a,4.4,-7.26,.19,4.38,.18),s(Xt,a,4.4,-7.15,.046,4.3,.06);for(const c of[2.36,5.44,5.61,6.49])s(Xt,a,c,-7.21,.26,.077,.27);s(Xt,i,6.06+o*.407,-7.33,6.07,.049,.06),s(Xt,i+o*3.024,6.06,-7.33,.046,.83,.06),s(Rn,i+3.38*o,5.08,-7.07,.065,.8,.065,.82),s(Xt,i+3.38*o,5.34,-6.96,.092,.07,.66)}if(r>1)for(const o of[-2.16,2.16]){const a=i+o;s(n,a,7.25,-7.99,1.29,.8,1.14);for(let c=0;c<4;c++)s(Rn,a,7.04+.154*c,-7.39,1,.089,.12,.27);for(const c of[-1,1])s(mi,a+c*.61,7.27,-7.38,.085,.78,.11),s(Rn,a+c*.36,7.81,-7.9,.87,.13,1.36,0,0,-c*.5),s(Xt,a+c*.36,7.81,-7.19,.87,.071,.07,0,0,-c*.5)}}}function yy(s){for(const e of[-1,1]){for(let t=0;t<3;t++){const n=e*(7+2*t);s(Rn,n,6.66,67.53,1.69,4.42,.18);for(const i of[-1,1])s(t%2?2643045:4286835,n+i*.369,6.77,67.411,.666,3.84,.075,0,0,0,2),s(mi,n+i*.786,6.69,67.31,.118,4.48,.18);for(const i of[4.76,6.95,8.05,8.73])s(mi,n,i,67.32,1.59,.1,.17);s(Xt,n,8.93,67.26,1.86,.125,.28)}for(let t=-2;t<=2;t++){const n=e*16+t*1.57;s(3496557,n,6.8,68.384,1.24,2.64,.033,0,0,0,2),s(mi,n,8.17,68.18,1.54,.15,.42),s(mi,n,5.47,68.18,1.54,.15,.42)}for(let t=0;t<5;t++)s(7810601,e*16,9.8+t*.29,68.16+t*.44,9.82-t*1.39,.1,.18);for(const t of[e*9.72,e*18.85]){s(9388081,t,10.62,71,.87,2.74,.93);for(const n of[11.58,11.94])s(16766109,t,n,71,1.12,.13,1.14);for(const n of[-1,1])s(7812138,t+n*.23,12.19,71,.31,.43,.43)}for(let t=0;t<4;t++){const n=e*(12.4+2.4*t);s(Rn,n,9.15,67.27,.22,1.14,.22),s(Xt,n,9.68,67.27,.34,.12,.36)}for(let t=0;t<21;t++){const n=e*16+(t-10)*.434;s(t%2?mi:1336403,n,8.53,67.46,.435,.094,1.81,-.34),s(t%2?mi:1336403,n,8.12,66.61,.435,.235,.09)}for(let t=0;t<6;t++){const n=e*(1+t*1.9);s(Rn,n,4.03,66.24,.23,.24,.58),s(Xt,n,3.65,66.62,.144,1.1,.14,-.82)}}for(const e of[-1,1]){s(10369321,0,10.93,71+e*1.78,23.81,.15,3.82,e*.35);for(let t=-11;t<=11;t++)s(12672576,t,11.02,71+e*1.78,.073,.085,3.8,e*.35)}s(6826790,0,11.64,71,23.9,.2,.34);for(let e=-10;e<=10;e++){const t=e*1.9;s(6302243,t,3.94,67.34,1.89,.13,.25),s(mi,t,3.74,67.27,.27,.34,.26);for(const n of[-1,1])s(2245196,t+n*.33,3.32,67.453,.54,.61,.04,0,0,0,2)}for(let e=-28;e<=28;e++)s(Rn,e*.38,4.69,65.96,.048,.86,.073,0,0,e%2?.42:-.42);for(const e of[4.28,5.14])s(Xt,0,e,65.93,23.57,.076,.17);for(let e=0;e<60;e++){const t=e*Math.PI/30;s(Xt,1.12*Math.sin(t),12.67+1.12*Math.cos(t),69.19,.126,.085,.075,0,0,-t)}for(const e of[-2.26,2.26])s(Rn,e,12.69,69.3,.24,2.64,.28),s(Xt,e,13.86,69.29,.38,.19,.4)}function fu(s,e){for(let t=12;t<=36;t++){let o=function(a,c,l,u,h,f,d=0,p=0,_=0){s(a,i*c+r*p,l,34+r*c-i*p,u,h,f,d,n,_)};const n=e*t*Math.PI/48,i=Math.sin(n),r=Math.cos(n);o(5343096,39.7,7.577,.085,.105,7.47,.14),o(Rn,36,7.25,2.44,.11,.15);for(const a of[-1,1])o(Xt,35.86,7.645,.09,.62,.109,0,a*.64,a*.86)}}function My(s,e,t,n){for(let c=0;c<96;c++){const l=c*Math.PI/48,u=Math.sin(l),h=Math.cos(l),f=(d,p,_,g,m,x)=>{const M=s(d,u*p,_,34+h*p,g,m,x);return M.rotation.order="YXZ",M.rotation.y=l,M};if(Math.abs(h)<.72&&(f(1201478,39.7,7.35,2.87,.24,7.45).rotation.x=.14,f(c%3===0?3376244:1201478,39.7,7.48,2.87,.1,7.45).rotation.x=.14,f(16772555,36,7.68,2.43,.56,.21),f(13801278,35.95,7.97,2.43,.12,.36),f(1201478,35.85,7.5,2.41,.11,.11),f(13801278,36.74,2.05,2.52,.1,.23),f(16772555,41.6,4.26,2.9,4.72,.23),f(2374727,41.38,5.34,2.43,1.62,.18),c%3===0)){f(16772555,36.6,4.7,.15,5.8,.15),f(1201478,36.6,6.98,.37,.41,.34),f(13801278,36.6,7.22,.57,.11,.51);for(const d of[-1,1]){const p=f(16772555,36.5,6.83,.11,1.72,.12);p.rotation.z=d*.86,p.position.x+=d*.66*h,p.position.z-=d*.66*u}}for(let d=0;d<3;d++){const p=l+d*.028,_=(h<-.78?59:50)+d*8+3*Math.sin(c*17);n([4352827,6589254,3497798][(c+d)%3],Math.sin(p)*_,3+d*1.8,34+Math.cos(p)*_,10,9+5*Math.sin(c*11+d),10,t)}}for(let c=0;c<7;c++)s(13089183,0,2.021,-3-c*.94,40,.005,.024);for(let c=-19;c<=19;c++)s(12431002,c,2.021,-6,.012,.005,6.7);for(const c of[-18,18])s(1201478,c,2.56,-7,1.75,1.05,1.57),s(13801278,c,3.07,-7,1.86,.12,1.68),s(4220983,c,3.74,-7,1.87,1.86,1.79,t),s(6326079,c,4.58,-7,1.28,1.45,1.24,t);for(let c=-16;c<=16;c+=4)s(1201478,c,6.1,-10,.09,5.5,.09),s(13801278,c,8.85,-10,.22,.22,.22,t),n(c%8?15052100:11876900,c+.61,8.37,-10,1.23,.77,.064);e("RIVERSIDE   •   MEMBERS’ END",0,7.63,-9.73,13,1.17);for(const c of[-16,16]){for(const l of[4.5,8.3,8.56,9.2])s(l===8.56?13801278:1201478,c,l,68.07,9.54,.13,1.04);for(let l=-11;l<=11;l++)s(16772555,c+l*.39,4.99,66.82,.077,1.13,.1);s(13801278,c,5.57,66.82,9.35,.1,.15);for(const l of[-4.28,4.28])s(16772555,c+l,6.76,66.96,.24,4.78,.26),s(1201478,c+l,9.01,66.96,.46,.28,.54)}for(const c of[11.54,13.91,14.28])s(13801278,0,c,69.48,4.63,.12,.52);for(const c of[-1.75,1.75])s(1201478,c,12.71,69.39,.19,2.35,.28);s(13801278,0,12.67,69.32,2.23,2.23,.19,t),s(13801278,0,16,71,.15,1.27,.15),s(13801278,0,16.66,71,.41,.41,.41,t)}function za(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e;let i=9301;const r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296;t(n.getContext("2d"),r);const o=new Vn(n);return o.wrapS=o.wrapT=si,o.anisotropy=4,o}function by(s,e){s.fillStyle="#888",s.fillRect(0,0,512,512);for(let n=0;n<41e3;n++){const i=e()*512,r=e()*512,o=e()*4-2,a=2+e()*8,c=40+Math.floor(174*e());s.fillStyle="rgb("+c+","+c+","+c+")";for(const l of[i,i<3?i+512:i-512])if(!(l<-3||l>515))for(const u of r<a?[r,r+512]:[r])s.beginPath(),s.moveTo(l-1,u),s.lineTo(l+o,u-a),s.lineTo(l+1,u),s.fill(),s.fillStyle="rgba(255,255,255,.25)",s.fillRect(l,u-2,.75,2)}}function Sy(s,e){s.fillStyle="#800000",s.fillRect(0,0,2048,320);for(let t=0;t<48e3;t++)s.fillStyle=e()<.5?"#ff00005c":"#00000068",s.fillRect(e()*2048,e()*320,1+e()*6,.5+e()*1.8);s.globalCompositeOperation="lighter";for(let t=0;t<2;t++){s.save(),t&&(s.translate(2048,320),s.rotate(Math.PI));for(let n=0;n<150;n++){const i=226+(e()+e()-1)*147,r=160+(e()+e()-1)*114;s.save(),s.translate(i,r),s.rotate((e()-.5)*2.4),s.fillStyle="#002500";for(let o=0;o<7;o++)s.fillRect(o*3-10,-4+e(),2,7+e()*3);s.restore()}for(let n=0;n<5500;n++){const i=215+(e()+e()-1)*161,r=160+(e()+e()-1)*141;s.fillStyle="#003000",s.fillRect(i,r,1+e()*9,1+e()*3)}for(let n=0;n<32;n++){let i=45+e()*950,r=12+e()*296;s.strokeStyle="#0000db",s.lineWidth=.6+e()*1.3,s.beginPath(),s.moveTo(i,r);for(let o=0;o<10;o++)i+=e()*8,r+=e()*14-7,s.lineTo(i,r),e()<.15&&(s.lineTo(i-3,r+8),s.moveTo(i,r));s.stroke()}s.restore()}}const Ey=`
 uniform float wear, stageTwo, storm, wet, shower, seconds, night;
 uniform vec3 sunDir;
 uniform vec2 wind;
 uniform sampler2D cloudMap;
 float band(float d,float radius,float aa){
  return 1.-smoothstep(radius-aa,radius+aa,abs(d));
 }
`,wy=`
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
`,Ty=`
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
`;function Ay(s){const e={value:0},t={};function n(c,l){c.map=l?za(2048,320,Sy):za(512,512,by),c.customProgramCacheKey=()=>l?"clay-v3":"grass-v3",c.onBeforeCompile=u=>{Object.assign(u.uniforms,t,{wear:e}),u.fragmentShader=Ey+u.fragmentShader.replace("#include <map_fragment>",`{
      ${l?Ty:wy}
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
      ${l?"":"if(stageTwo>.5)roughnessFactor=mix(roughnessFactor,.39,wet);"}`)}}const i=[];for(let c=0;c<96;c++){const l=c*Math.PI/48;i.push(new L(32*Math.sin(l),.065,34+30*Math.cos(l)))}const r=new Tr(new ko(i,!0),576,.072,8,!0),o=za(256,64,c=>{c.fillStyle="#fffbea",c.fillRect(0,0,256,64),c.fillStyle="#156453",c.fillRect(0,0,22,64),c.fillRect(29,0,6,64),c.strokeStyle="#492d1640",c.lineWidth=2;for(let l=-48;l<256;l+=8)c.beginPath(),c.moveTo(l,0),c.lineTo(l+48,64),c.stroke()});o.colorSpace=Mt,o.repeat.x=96;const a=new Xe(r,new xt({color:16775130,roughness:.91,map:o}));return a.receiveShadow=!0,s.add(a),{enhance:n,weather:c=>Object.assign(t,c),setWear(c){e.value=Math.min(1,Math.sqrt(c/600))}}}function Ry(s){let e=1892;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296;function n(r,o,a,c,l,u){const h=document.createElement("canvas");h.width=r,h.height=o;const f=h.getContext("2d");u(f);const d=f.getImageData(0,0,r,o);for(let g=0;g<d.data.length;g+=4){const m=24*(t()-.5);for(let x=0;x<3;x++)d.data[g+x]+=m}f.putImageData(d,0,0);const p=new Vn(h);p.colorSpace=Mt,p.anisotropy=8;const _=new Xe(new en(a,c),new xt({map:p,roughness:.97}));_.rotation.x=-Math.PI/2,a!==c&&_.rotateOnWorldAxis(new L(0,1,0),Math.PI/2),_.position.set(0,l,32),_.receiveShadow=!0,s.add(_)}const i=new Xe(new en(420,420),new xt({color:5539138}));i.rotation.x=-Math.PI/2,i.position.y=-.11,s.add(i),n(1536,1536,96,96,-.009,r=>{r.fillStyle="#579745",r.fillRect(0,0,1536,1536);for(let o=0;o<24;o++)r.fillStyle="#d0eb7336",r.fillRect(o*128+32,0,64,1536),r.fillStyle="#fff79813",r.fillRect(0,o*128,1536,64);for(let o=0;o<5e4;o++)r.fillStyle=o%2?"#b1cb662b":"#144e2824",r.fillRect(t()*1536,t()*1536,.7,1+t()*3);for(let o=0;o<7;o++)r.beginPath(),r.ellipse(768,800,497-o*10,465-o*10,0,0,2*Math.PI),r.lineWidth=o===0?4:10,r.strokeStyle=o===0?"#fbf3cb":"#163f2226",r.stroke();r.save(),r.translate(768,768),r.rotate(-Math.PI/2),r.translate(-768,-768),r.fillStyle="#c4ab5266",r.fillRect(566,680,404,176);for(const o of[685,799])r.fillStyle="#ffe8a634",r.fillRect(583,o,370,52);r.beginPath(),r.ellipse(768,768,383,273,0,0,2*Math.PI),r.setLineDash([4,19]),r.lineWidth=2,r.strokeStyle="#fffbe8d9",r.stroke(),r.restore()}),n(2048,320,23,3.6,.028,r=>{r.fillStyle="#ddb678",r.fillRect(0,0,2048,320);for(let o=0;o<18e3;o++)r.fillStyle=o%2?"#8c59341c":"#fff4b834",r.fillRect(t()*2048,t()*320,t()*10,t()*2);for(const o of[0,1]){r.save(),o&&(r.translate(2048,320),r.rotate(Math.PI));for(let a=0;a<1100;a++){const c=199+(t()+t()-1)*158,l=160+(t()+t()-1)*143;r.fillStyle=a%3?"#89553221":"#fff3bb1e",r.beginPath(),r.ellipse(c,l,2+t()*11,t()*4,t()-.5,0,7),r.fill()}r.fillStyle="#fffbee",r.fillRect(229,0,7,320),r.fillRect(131,43,6,234);for(const a of[43,271])r.fillRect(0,a,235,5);for(let a=0;a<13;a++){let c=t()*780,l=t()*320;r.strokeStyle="#77512c77",r.lineWidth=.9,r.beginPath(),r.moveTo(c,l);for(let u=0;u<7;u++)r.lineTo(c+=t()*9,l+=t()*15-7);r.stroke()}r.restore()}})}function Cy(){const s=new st,e=[];Ry(s);for(let n=0;n<96;n++){const i=n*Math.PI/48;e.push(new Tt(2.13,.1,.1).rotateY(i).translate(32*Math.sin(i),.06,34+30*Math.cos(i)))}const t=new Xe(Ct(e),new xt({color:16773068,roughness:.78}));return t.receiveShadow=t.castShadow=!0,s.add(t),s}function Py(s){const e=new st;s.add(e);let t;const n=Ay(e),i=new Xe(new en(420,420),new xt({color:5539138}));i.rotation.x=-Math.PI/2,i.position.y=-.11,e.add(i);for(const[r,o,a,c]of[[96,96,-.009,!1],[23,3.6,.028,!0]]){const l=new xt({roughness:.97});n.enhance(l,c);const u=new Xe(new en(r,o),l);u.rotation.x=-Math.PI/2,c&&u.rotateOnWorldAxis(new L(0,1,0),Math.PI/2),u.position.set(0,a,32),u.receiveShadow=!0,e.add(u)}return{...n,select(r){!r&&!t&&(t=Cy(),s.add(t)),t&&(t.visible=!r),e.visible=r}}}function Iy(s,e,t,n,i,r){for(const y of[-4.56,4.56]){for(let w=0;w<15;w++)e(w%3===0?15191703:13483173,y,.065+w*.134,3.31-w*.414,1.15,.137,.415);for(let w=0;w<6;w++)e(2111819,y+.54,.48+w*.399,3.32-1.24*w,.048,.89,.048);e(1461312,y+.54,1.884,.22,.068,.067,6.55).rotation.x=.312}for(const y of[-1,1]){const w=y*16;e(16773068,w,5,71,9,8,5),e(11553335,w,9.5,71,10,.57,6);for(let R=-2;R<=2;R++)e(2111819,w+R*1.57,6.8,68.44,1.27,2.69,.11),e(16773068,w+R*1.57,6.8,68.35,.073,2.69,.1),e(16773068,w+R*1.57,7,68.34,1.28,.073,.13)}e(16773068,0,5,71,23,9,6),e(11553335,0,9.9,71,24,.77,7),e(1461312,0,10.9,71,6,1.33,5),e(16773068,0,12.65,71,4,2.54,3),e(11553335,0,14.1,71,4.62,.43,3.61);for(let y=-11;y<=11;y+=2)e(1461312,y,6.43,67.82,1.61,4.8,.23),e(16773068,y-.83,6.4,67.41,.22,5.4,.34);e(16773068,0,4.2,67,23.5,.35,2.47),e(1461312,0,5.12,66.05,23.5,.08,.11);for(let y=-30;y<=30;y++)e(16773068,y*.38,4.69,66.05,.11,.85,.11);for(let y=-10;y<=10;y++){const w=y*1.9;e(y%2?9518893:10570550,w,2.03,67.79,1.9,4.03,.4),e(1461312,w,2.32,67.53,1.28,2.87,.12),e(16773068,w,3.77,67.41,1.54,.13,.24),e(16773068,w,2.32,67.43,.084,2.87,.09),e(16773068,w,2.91,67.43,1.3,.08,.09),e(16773068,w+.91,2.26,67.49,.17,3.64,.24)}for(const y of[-1,1]){for(let w=0;w<5;w++)e(w%2?11553335:9778979,y*16,9.93+w*.29,71,9.7-w*1.39,.32,5.6-w*.88);for(let w=0;w<3;w++)e(16773068,y*(6.95+w*1.93),6.63,67.59,.074,4.12,.13);e(1461312,y*15.95,4.24,67.6,9.25,.26,1.92)}for(let y=0;y<5;y++)e(11553335,0,14.4+y*.27,71,4.6-y*.8,.31,3.65-y*.61);e(2111819,0,12.67,69.39,2.34,2.34,.24,r),e(16773068,0,12.67,69.25,2.06,2.06,.16,r);for(let y=0;y<12;y++){const w=y*Math.PI/6;e(2111819,.86*Math.sin(w),12.67+.86*Math.cos(w),69.14,.071,.164,.054).rotation.z=-w}const u=n(s,0,12.67,69.075),h=n(s,0,12.67,69.006);i(u,2111819,0,.27,0,.134,.64,.045),i(h,2111819,0,.38,0,.085,.88,.046),i(h,11553335,0,0,-.04,.2,.2,.085,r);function f(y){const w=660+y;u.rotation.z=w*Math.PI/360,h.rotation.z=w*Math.PI/30}f(-2);const d=t("RIVERSIDE   •   1892",0,9.35,67.36,15,1.14);d.rotation.y=Math.PI;for(const[y,w]of["SILLY MID ODDS","MIND THE GULLS","BEEFY’S","THE TWELFTH MAN","HOWZAT!","FINE LEG"].entries()){const R=(y-2.5)*.32,S=t(w,36.4*Math.sin(R),1.15,34+36.4*Math.cos(R),10.8,1.56,["#983933","#204b66","#166057"][y%3]);S.rotation.y=R+Math.PI}const p=document.createElement("canvas");p.width=1024,p.height=384;const _=new Vn(p);_.colorSpace=Mt,_.anisotropy=4;const g=new Xe(new en(11,4.125),new Qt({map:_}));g.position.set(0,6.69,66.66),g.rotation.y=Math.PI,s.add(g);const m=p.getContext("2d");let x="";function M(y,w=""){const R=y?y.team.toUpperCase()+"   "+y.runs+" – "+y.wickets:"HOWZAT!",S=y?"OVERS  "+Math.floor(y.balls/6)+"."+y.balls%6+"     "+(y.target?"TARGET  "+y.target:"FIRST INNINGS"):"JB & MIKE AT THE CRICKET";x!==R+S+w&&(x=R+S+w,m.fillStyle="#0e312a",m.fillRect(0,0,1024,384),m.strokeStyle="#f3c764",m.lineWidth=7,m.strokeRect(10,10,1004,364),m.textAlign="center",m.fillStyle="#fffbdd",m.font="bold 105px Georgia",m.fillText(R,512,w?139:181,953),m.fillStyle="#ffd072",m.font="bold 54px monospace",m.fillText(S,512,w?230:300,931),w&&(m.fillStyle="#a9f6da",m.fillText(w.toUpperCase(),512,323,930)),_.needsUpdate=!0)}M();const v=[];for(let y=0;y<7;y++){const w=n(s,y*23-66,14+y%3*3,85);for(let R=-2;R<=2;R++)i(w,16777215,R*3.43,1.3*Math.cos(R),0,8,5.5-Math.abs(R),5,r);v.push(w)}const E=i(s,11553335,1.44,16.83,71,2.94,1.43,.055);return e(2111819,0,16.34,71,.092,2.8,.092),{label:d,score:M,clock:f,showBackdrop(y){E.visible=y;for(const w of v)w.visible=y},animate(y){v.forEach((w,R)=>w.position.x=(R*23+y*.37)%161-80),E.rotation.x=.15*Math.sin(y*3)}}}function Ly(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"white"),t.addColorStop(.48,"rgba(255,255,255,.48)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Vn(s)}function Dy(s,e){const t=s.material,n=t.clone();n.color.setHex(13635875),n.emissive.setHex(6619147),n.roughness=.32;const i=new xt({color:16772561,roughness:.69}),r=[];for(const a of[-1,1]){r.push(new Ki(.499,.012,6,40).translate(0,0,a*.038));for(let c=0;c<32;c++){const l=c*Math.PI/16;r.push(new Tt(.017,.024,.067).rotateX(a*.48).translate(.493,0,a*.083).rotateZ(l))}}const o=new Xe(Ct(r),i);return o.rotation.copy(e.rotation),s.add(o),a=>{s.material=a?n:t,o.visible=a,e.visible=!a}}function Ny(s,e){const t=new xt({color:15910532,roughness:.59}),n=new xt({color:479303}),i=[],r=new It(.029,.031,.824,10),o=Ct([.27,.63,.73].map(l=>new It(.032,.032,l===.27?.28:.04,10).translate(0,l,0)));for(const l of[-10,10])for(const u of[-.13,0,.13]){const h=new st;h.position.set(l,.03,32+u);const f=new Xe(r,t);f.position.y=.412,f.castShadow=!0;const d=new Xe(o,n);h.add(f,d),s.add(h),l===10&&i.push(h)}const a=new Yi([[0,-.5],[.132,-.5],[.132,-.3],[.22,-.26],[.22,.26],[.132,.3],[.132,.5],[0,.5]].map(([l,u])=>new Ee(l,u)),12);a.rotateX(Math.PI/2).scale(.157,.157,.165);const c=e.map(()=>{const l=new Xe(a,t);return s.add(l),l});return l=>{const u=l>0&&l<.58?.16*Math.sin(31*l)*Math.exp(-6*l):0;for(let h=0;h<3;h++)i[h].rotation.z=-u*(h===1?1:.42);for(let h=0;h<c.length;h++)c[h].position.copy(e[h].position),c[h].quaternion.copy(e[h].quaternion)}}function Uy(s,e,t,n,i){const r=new st;s.add(r);const o=Dy(e,t),a=Ny(r,n),c=Ly(),l=new Xe(new en,new Qt({map:c,color:3151886,transparent:!0,depthWrite:!1}));l.rotation.x=-Math.PI/2,r.add(l);function u(x){const M=new Ou(new nl({map:c,color:x,transparent:!0,depthWrite:!1}));return r.add(M),M}const h=u(16768673),f=u(16773052),d=new Ns(new zo(.019,0),new Qt({color:14265452}),10);d.frustumCulled=!1,r.add(d);const p=new at,_=ze.lerp(i.x,8.8,.75);function g(x,M,v,E,y,w){a(y?x-w:0);const R=M!=="waiting"&&x>=2,S=e.position;if(l.visible=R&&e.visible&&S.y<4.5&&x<6.94,l.visible){const D=Math.abs(S.x)<11.5&&Math.abs(S.z-32)<1.8;l.position.set(S.x,D?.036:.005,S.z),l.scale.setScalar(.43+S.y*.25),l.material.opacity=.68/(1+S.y)}const b=(x-3.05)/.48;if(h.visible=d.visible=R&&b>=0&&b<1,h.visible){const D=ze.lerp(i.z,32+v,.75);h.position.set(_+.27*b,.11+b*.24,D),h.scale.set(.33+1.08*b,.2+.51*b,1),h.material.opacity=.7*(1-b)**2;for(let O=0;O<10;O++){const G=O*2.4;p.position.set(_+(.33+.39*Math.cos(G))*b,.064+(1+O%4*.33)*b*(1-b),D+.47*Math.sin(G)*b),p.scale.setScalar(1.6*(1-b)),p.updateMatrix(),d.setMatrixAt(O,p.matrix)}d.instanceMatrix.needsUpdate=!0}const A=(x-3.4)/.21;f.visible=R&&!E&&A>=0&&A<1,f.visible&&(f.position.set(8.8,.5,32),f.scale.setScalar(.45+A*.56),f.material.opacity=.85*(1-A)**2)}function m(x){r.visible=x,o(x);for(const M of n)M.visible=!x}return g(0,"waiting",0,!0,!1,0),{update:g,select:m}}const Si=1322825,Ei=16775395,br=16759872,Hc=1141084,Ha=new Map;function du(s,e){if(Ha.has(s))return Ha.get(s);const t=[];function n(a,c){c.index&&(c=c.toNonIndexed()),c.deleteAttribute("uv");const l=new Ie(a),u=new Float32Array(c.attributes.position.count*3);for(let h=0;h<u.length;h+=3)l.toArray(u,h);c.setAttribute("color",new At(u,3)),t.push(c)}function i(a,c,l,u,h,f,d,p=.004,_=0){n(a,new ks(h,f,d,1,p).rotateZ(_).translate(c,l,u))}function r(a,c,l){const u=new ko(c.map(h=>new L(...h)));n(a,new Tr(u,12,l,6))}e(n,i,r);const o=Ct(t);return Ha.set(s,o),o}function Fy(s,e){const t=(n,i,r,o)=>s(n,new It(i,i,o,14).translate(0,r,0));t(Hc,.031,.016,.481);for(let n=0;n<8;n++)t(n===7?br:Ei,.032,.136+n*.015,.006);e(16109715,0,-.545,0,.194,.699,.091,.015),e(16176798,0,-.198,0,.186,.064,.083,.031),e(13272904,0,-.534,-.056,.062,.636,.045,.021),e(Si,0,-.896,0,.196,.025,.093,.009);for(const n of[-1,1]){for(let r=-4;r<=4;r++){const o=r*.018;s(r%2?15054710:16638379,new Tt(.0028,.386,.001).rotateZ(.006*Math.sin(r)).translate(o,-.669,n*.046))}const i=n===1?.049:-.079;e(Si,0,-.332,i,.154,.228,.007);for(let r=0;r<3;r++)e([br,Ei,15291446][r],0,-.286-r*.046,i+n*.006,.136,.033,.006,.32);e(Hc,0,-.82,.047*n,.145,.032,.004)}}function Oy(s,e){for(const t of[-.26,.18])s(Si,new It(1,1,.088,18).scale(.116,1,.125).translate(0,t,.004));e(14014925,0,-.045,.093,.22,.87,.108,.042);for(let t=-3;t<=3;t++){const n=.032*t;e(Ei,n,-.076,.154-t*t*.003,.03,.625,.05,.014)}e(Si,0,.263,.139,.243,.113,.074,.029),e(Ei,0,.364,.122,.238,.194,.108,.043);for(let t=-1;t<=1;t++)e(16776691,t*.073,.369,.171,.07,.144,.032,.015);e(br,0,.266,.179,.063,.045,.008),e(Si,0,-.409,.111,.224,.055,.104,.023),e(Ei,0,-.451,.115,.219,.047,.094,.016)}function By(s,e){return(t,n)=>{const i=e?.211:.146;n(e?Hc:Ei,0,0,0,i,.151,.132,.041),n(Si,0,.065,0,i*1.09,.057,.152,.018),n(br,0,.076,0,i*1.1,.012,.156),n(Ei,-.45*i*s,.002,.05,.067,.114,.075,.026,-s*.36);for(let r=-1.5;r<=1.5;r++)for(let o=0;o<2;o++)n(o?Ei:14804703,r*i*.232,-.053+o*.059,.059,i*.212,.054,.059,.011)}}function ky(s){return(e,t,n)=>{if(s){for(const i of[.228,.252])e(15382347,new Ki(.315,.007,6,36).rotateX(Math.PI/2).scale(1,1,.94).translate(0,i,0));return}for(const i of[-1,1]){for(let r=0;r<3;r++)e(Si,new un(.016,8,6).scale(.5,1,1.3).translate(i*.341,.083,.039-.045*r));n(10135215,[[i*.309,-.029,.091],[i*.246,-.099,.25],[i*.137,-.244,.303]],.012),n(Si,[[i*.283,.169,.115],[i*.236,.178,.288],[0,.168,.428]],.012),e(br,new un(.021,8,6).translate(i*.336,-.036,.083))}}}function zy(s,e){const t=s.clone();return t.roughness=.91,t.customProgramCacheKey=()=>e?"official-kit":"match-kit",t.onBeforeCompile=n=>{n.vertexShader=`varying vec3 jersey;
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
  `)},t}function Hy({blade:s,limbs:e,jersey:t,head:n,official:i,keeper:r}){const o=[];function a(h,f,d){o.push([h,h.geometry,du(f,d)])}s&&a(s,"willow",Fy);for(const{s:h,pad:f,glove:d}of e)f&&(a(f,"guards",Oy),a(d,"glove"+r+h,By(h,r)));const c=t.material,l=zy(c,i),u=s||i?new Xe(du(i?"hat":"helmet",ky(i)),new xt({vertexColors:!0,roughness:.31})):null;return h=>{t.material=h?l:c,h&&l.color.copy(c.color);for(const[f,d,p]of o)f.geometry=h?p:d;u&&(u.parent!==n.children[0]&&n.children[0].add(u),u.visible=h&&(i||s.visible))}}function oM(s){return s.find(e=>e.role==="batter")??s[0]}function aM(s,e,t){const n=s.innings[e],i=n.xi,r=s.innings[1-e].xi,o=r.find(c=>c.role==="keeper")??r[0],a=r.find(c=>c!==o&&c.name===((t==null?void 0:t.bowler)??n.currentBowler))??r.find(c=>c!==o);return{striker:i.find(c=>c.name===(t==null?void 0:t.batter))??i[n.striker],partner:i.find(c=>c.name===(t==null?void 0:t.partner))??i[n.nonStriker],bowler:a,keeper:o,fielders:r.filter(c=>c!==a&&c!==o)}}const Vy={England:"#304f88",Australia:"#356346",India:"#35458e","New Zealand":"#333842",Pakistan:"#35764e","South Africa":"#527b36","Sri Lanka":"#335fc3","West Indies":"#843752",Bangladesh:"#20835d",Afghanistan:"#2d71a9",Ireland:"#4d8251",Zimbabwe:"#b84241"},pu=["#eab28d","#cd946c","#b47c55","#956044","#754735","#59382d"];function Gy(s){let e=2166136261;for(const t of s.name)e=Math.imul(e^t.charCodeAt(0),16777619);return{cap:Vy[s.nation],skin:pu[(e>>>0)%pu.length]}}const On=16775139,Un=1583937,Va=16102979,Wy=new L(0,1,0),Vc=new un(.5,16,10),yi=new Tt,xs=new xt({vertexColors:!0,roughness:.76}),gi=(...s)=>new L(...s);function on(s,e,t=xs){const n=[];function i(o,a,c,l,u,h,f,d=Vc,p=0){const _=d.clone().scale(u,h,f).rotateZ(p).translate(a,c,l);_.deleteAttribute("uv");const g=new Float32Array(3*_.attributes.position.count),m=new Ie(o);for(let x=0;x<g.length;x+=3)m.toArray(g,x);_.setAttribute("color",new At(g,3)),n.push(_)}e(i);const r=new Xe(Ct(n),t);return r.castShadow=r.receiveShadow=!0,s.add(r),r}function er(s,e,t){s.position.lerpVectors(e,t,.5),s.scale.y=e.distanceTo(t)+.085,s.quaternion.setFromUnitVectors(Wy,gi().subVectors(t,e).normalize())}function Xy(s){return on(s,t=>{t(2252887,0,.016,0,.061,.481,.061,new It(.5,.5,1,12));for(let n=0;n<9;n++)t(On,0,.141+n*.012,0,.064,.005,.064,new It(.5,.5,1,12));t(16241814,0,-.545,0,.194,.699,.091,yi),t(16769704,0,-.192,0,.194,.128,.092),t(14194254,0,-.528,-.047,.077,.68,.076);for(const n of[-1,1])t(12139823,0,-.341,n*.047,.158,.214,.005,yi),t(On,0,-.357,n*.051,.162,.036,.005,yi,.36);t(1657929,0,-.896,0,.196,.025,.093,yi)})}const Ga=[18,5,22,12,2,15,8,0,6,16,11,21,19,9];function qy(s,e,t,n){const i=e<2,r=e===3,o=e===4,a=new st;s.add(a),a.position.set(t,0,n);const c=a.position.clone(),l=new st;a.add(l);const u=xs.clone(),h=xs.clone(),f=o?"umpire":i?"helmet":"cap";let d="",p=Ga[e],_,g;function m(b){const A=l.children[0];A&&(l.remove(A),A.geometry.dispose());const D=sv(p,_,g,b);D.castShadow=D.receiveShadow=!0,D.scale.setScalar(.897),l.add(D)}function x(b){const A=b?b.nation+"-"+b.name:"preview";if(A===d)return;d=A;const D=b?Gy(b):{cap:o?On:i?2573694:2318405,skin:[14259302,9852725,15051377,9983800,13142361][e%5]};if(b){let O=0;for(const G of b.name)O=31*O+G.charCodeAt(0)>>>0;p=Ga[O%Ga.length]}_=new Ie(D.skin),g=new Ie(D.cap),h.color.copy(_),u.color.copy(g),m(f)}x();const M=new st;a.add(M);const v=on(M,b=>{const A=[[.186,-.06],[.228,.028],[.214,.21],[.272,.451],[.254,.512],[.107,.59]];b(16777215,0,0,0,1,1,.765,new Yi(A.map(D=>new Ee(...D)),24))},u);on(M,b=>{b(Un,0,.006,0,.466,.077,.368),b(Va,0,.005,.184,.085,.052,.012,yi);for(const A of[-1,1])b(o?Un:On,A*.077,.52,.142,.092,.165,.057,Vc,-A*.62),b(o?Un:Va,A*.214,.504,0,.143,.058,.28,Vc,-A*.31);for(let A=0;A<3;A++)b(o?Un:On,0,.451-A*.042,.214-A*.009,.02,.02,.018);b(o?Un:Va,-.128,.39,.17,.077,.091,.032),b(On,-.128,.402,.19,.044,.015,.007,yi)}),on(M,b=>b(16777215,0,.595,0,.191,.208,.184),h);const E=i?Xy(a):null,y=[-1,1].map(b=>{const A=on(a,F=>F(16777215,0,0,0,.187,1,.19),u),D=on(a,F=>F(16777215,0,0,0,.135,1,.139),h),O=on(a,F=>{const q=r?.211:.146;if(F(16777215,0,0,0,q,.161,.144),F(16777215,-.056*b,.026,.049,.061,.104,.071),i||r){for(let z=-1.5;z<=1.5;z++)F(On,z*q*.22,.003,.048,.049,.148,.067);F(Un,0,.057,0,q*1.07,.049,.149)}},i||r?xs:h),G=o&&b===1?on(a,F=>F(16777215,0,.097,0,.053,.173,.055),h):null,B=i?on(a,F=>F(16777215,0,0,0,.142,.168,.14),h):null;B&&(B.visible=!1);const U=on(a,F=>F(o?Un:16777215,0,0,0,.216,1,.238),o?xs:u),K=on(a,F=>F(o?Un:16777215,0,0,0,.19,1,.207),o?xs:u),I=i||r?on(a,F=>{F(On,0,0,.091,.231,1,.136);for(let q=-2;q<=2;q++)F(15196108,q*.04,0,.15,.032,.86,.031);F(On,0,.319,.114,.237,.302,.119),F(Un,0,.312,.176,.082,.061,.016,yi)}):null,J=on(a,F=>{F(On,0,.105,.04,.213,.188,.39),F(Un,0,.046,.05,.214,.063,.389);for(let q=0;q<3;q++)F(12174030,0,.185-q*.008,.06+.029*q,.091,.012,.02,yi)});return{s:b,upper:A,lower:D,glove:O,finger:G,bare:B,leg:U,shin:K,pad:I,shoe:J}});function w({height:b=.924,lean:A=0,turn:D=0,nod:O=0,stride:G=0,spread:B=.148,grip:U,reach:K,step:I=0,point:J=!1}={}){M.position.y=b,M.rotation.x=A,l.position.set(0,b+.828*Math.cos(A),.828*Math.sin(A)),l.rotation.set(O,D,0),E&&U&&(E.position.copy(U.p),E.rotation.set(U.x,0,U.z,"ZXY"));for(const{s:F,leg:q,shin:z,shoe:te,pad:oe,upper:fe,lower:$,glove:k,finger:de,bare:ce}of y){const j=gi(.112*F,b,0),ae=gi(F*B,.122+Math.max(0,F*I)*.26,F*G),Te=gi().lerpVectors(j,ae,.49);Te.z+=Math.sqrt(Math.max(.002,.409**2-j.distanceToSquared(ae)*.25)),Te.x+=F*(.925-b)*.38,er(q,j,Te),er(z,Te,ae),te.position.set(ae.x,ae.y-.122,ae.z),te.rotation.y=F*.15,oe&&(er(oe,ae,Te),oe.visible=!!U||r);const N=gi(.253*F,b+.48*Math.cos(A),.48*Math.sin(A)),pe=U?gi(0,F*.086,0).applyQuaternion(E.quaternion).add(E.position):K?K(F):gi(.293*F,b-.094,.177),ve=gi().lerpVectors(N,pe,.49),ye=Math.sqrt(Math.max(0,.338**2-.25*pe.distanceToSquared(N)));ve.x+=F*ye*.56,ve.z-=ye*.54,ve.y-=ye*.54,er(fe,N,ve),er($,ve,pe),k.position.copy(pe),ce&&ce.position.copy(pe),de&&(de.visible=pe.y>1.92&&J,de.position.copy(pe)),U?k.quaternion.copy(E.quaternion):k.rotation.set(0,0,0)}}w();function R(b){E&&(E.visible=!b,m(b?"cap":f));for(const{bare:A,glove:D}of y)A&&(A.visible=b,D.visible=!b);w()}const S=Hy({blade:E,limbs:y,jersey:v,head:l,official:o,keeper:r});return{g:a,home:c,stance:w,dress:x,ceremony:R,selectKit:S}}const jy=[[9.37,32.22],[-9,33.48],[-17,32.54],[11.68,32],[-11.5,33.5],[13,24],[-5,22],[5,15],[1,47],[-17,39],[20,45],[-21,16],[21,28],[8,54]],tt=(...s)=>new L(...s),Wt=(s,e,t)=>Math.min(1,Math.max(0,(s-e)/(t-e))),ht=(s,e,t)=>ze.smoothstep(s,e,t),vo=(s,e,t)=>Math.exp(-(((s-e)/t)**2)),hr=(s,e)=>({stride:.312*Math.sin(s)*e,step:Math.cos(s)*e,height:.919-.035*e*Math.abs(Math.cos(s)),lean:.14*e,reach:t=>tt(.308*t,1.01+.086*t*Math.cos(s)*e,.123-.42*t*Math.sin(s)*e)});function Yy(s,e,t,n,i){i&&(s=3.4+(s-3.4)*3.54/2.72);const{g:r,home:o,stance:a}=e,c=n?tt(15,0,20):tt(3,0,18),l=ht(s,3.48,5.13),u=tt(i?10:11.68,0,32),h=Math.atan2(u.x-c.x,u.z-c.z),f=vo(s,5.13,.225),d=ht(s,5.13,5.68),p=ht(s,5.68,5.95),_=tt(.191,.206,.577).lerp(tt(.32,1.91,-.219),d).lerp(tt(.255,1.62,.545),p),g=tt(.191,.206,.577).applyAxisAngle(tt(0,1,0),h).add(c),m=tt(.255,1.62,.545).applyAxisAngle(tt(0,1,0),h).add(c);r.position.lerp(c,l),r.rotation.y=Math.atan2(8.8-o.x,32-o.z)*(1-l)+h*l;const x=hr(s*13,Math.sin(l*Math.PI)),M=ht(s,4.76,5.13)*(1-ht(s,5.95,6.54));if(a({...x,height:x.height-.365*f,lean:.12+.685*f,nod:.32*f,reach:v=>x.reach(v).lerp(v===1?_:tt(-.3,1.14,.401),M)}),s<5.13){const v=Wt(s,3.4,5.13);t.position.set(8.8,.5,32).lerp(g,v),t.position.y+=2.3*v*(1-v)}else if(s<5.95)t.position.copy(_).applyQuaternion(r.quaternion).add(r.position);else{const v=Wt(s,5.95,6.94);if(t.position.copy(m).lerp(i?tt(10,.78,32):tt(11.68-.492*Math.sin(h),1.12,32-.492*Math.cos(h)),v),t.position.y+=3*v*(1-v),i&&s>6.94){const E=Wt(s,6.94,7.92);t.position.add(tt(.65*E,-.63*E+.19*Math.sin(E*Math.PI),.66*E))}}return h-Math.PI}function Ky(s,e,t){const{g:n,home:i,stance:r}=e,o=i.x>9?1:-1,a=tt(i.x+o*2.05,0,i.z+1.4),c=Math.atan2(o,.5),l=ht(s,4.21,5.08),u=ht(s,5.57,6.82),h=l*(1-u),f=ht(s,3.46,4.62),d=1.1*ht(s,4.62,5.47),p=(x,M,v)=>{n.rotation.set(x,c,0,"YXZ"),n.position.copy(i).lerp(a,f),n.position.x+=Math.sin(c)*M,n.position.z+=Math.cos(c)*M,n.position.y=v},_=.14*h+.3*Math.sin(Math.PI*l);p(1.37*h,d,_);const g=hr(s*14,Math.sin(Math.PI*f)),m=tt(0,2.016,.176);if(r({...g,lean:.08*(1-h),nod:-.55*h,reach:x=>g.reach(x).lerp(m.clone().add(tt(.081*x,0,0)),ht(s,4.15,4.98))}),s>=5.08)t.position.copy(m).applyQuaternion(n.quaternion).add(n.position);else{const x=1.1*ht(5.08,4.62,5.47),M=m.applyEuler(new yn(1.37,c,0,"YXZ")).add(a);M.add(tt(Math.sin(c)*x,.14,Math.cos(c)*x));const v=Wt(s,3.4,5.08);t.position.set(8.8,.5,32).lerp(M,v),t.position.y+=5.4*v*(1-v)}}function Zy(s,e,t,n,i){const r=tt(-2+31*Math.sin(n),t?1.85:.156,32+i*33*Math.cos(n)),o=t?e:1.32*e-.32*e*e;if(s.position.set(8.8,.5,32).lerp(r,o),t)s.position.y+=28*e*(1-e);else{const a=e*3.6,c=a%1;s.position.y=.156+.344*Math.max(0,1-a)+2.7*c*(1-c)*Math.pow(.35,Math.floor(a))}}function $y(s,e,t){const n=jy.map(([g,m],x)=>qy(s,x,g,m)),[,,i,r,o]=n,a=e(s,11736356,0,0,0,.156,.156,.156,t),c=e(a,16772307,0,0,0,1,1,1,new Ki(.5,.023,6,24));c.rotation.y=1.2;const l=[-1,1].map(g=>e(s,16036943,10,.865,32+g*.072,.048,.042,.165)),u=g=>{const m=ht(g,1.12,2.81)*2*Math.PI;return tt(.28,1.43-.67*Math.cos(m),-.67*Math.sin(m))},h=u(2),f=tt(-10.25+h.z,h.y,32.54-h.x),d=Uy(s,a,c,l,f);let p;function _(g,m,x){if(x&&p!==x){p=x;const pe=x.lineup;[pe.striker,pe.partner,pe.bowler,pe.keeper,null,...pe.fielders].forEach((ve,ye)=>{ve&&n[ye].dress(ve)})}const M=(x==null?void 0:x.dismissal)==="caught",v=(x==null?void 0:x.dismissal)==="run out",E=m==="wicket",y=E&&!M&&!v,w=y||m==="dot",R=m==="six",S=(x==null?void 0:x.cue)??(E?3.5:5.93),b=E?ht(g,S,S+.46):0,A=m==="dot"?-.383:0,D=m==="run"?(x==null?void 0:x.runs)||1:0,O=x!=null&&x.defender?x.defender===5:(x==null?void 0:x.shot)==="cut",G=(D||v||M)&&g>=3.4?O?5:7:-1;let B=0;const U=Wt(g,3.68,6.82)*D,K=v?.35*ht(g,3.62,4.88)-.32*ht(g,5,6.85):1-Math.abs(1-U%2),I=v?g>3.62:!!D&&U>0,J=v?Math.sin(Math.PI*Wt(g,3.62,6.8)):I?Math.min(1,Math.abs(Math.sin(Math.PI*U))*4):0;for(const{g:pe,home:ve}of n)pe.position.copy(ve),pe.rotation.set(0,Math.PI,0);const F=Wt(g,0,2),q=Wt(g,2,3.3);i.g.position.x=-17+6.75*F+2.1*q*(2-q),i.g.rotation.y=Math.PI/2;const z=hr(g*13.2,m==="waiting"?0:1-ht(g,2.1,3.24)),te=ht(g,1.02,1.39)*(1-ht(g,2.53,3.13)),oe=u(g),fe=z.reach(1).lerp(oe,te);if(i.stance({...z,lean:.11+.24*vo(g,2.33,.28),turn:-.07,reach:pe=>pe===1?fe:z.reach(pe).lerp(tt(-.29,1.03+.92*vo(g,1.48,.25),.26),te)}),b&&(i.g.rotation.y+=.63*b,i.stance({nod:-.22*b,reach:pe=>tt(.35*pe,.92+1.1*b,.12)})),g<=2)a.position.copy(fe).applyQuaternion(i.g.quaternion).add(i.g.position);else if(g<3.4){const pe=Wt(g,2,3.4);a.position.set(ze.lerp(f.x,8.8,pe),pe<.75?f.y-(f.y-.113)*(pe/.75)**2:.113+1.55*(pe-.75),ze.lerp(f.z,32+A,pe))}else{const pe=Wt(g,3.4,6);if(w){const ve=Wt(g,3.4,E?3.5:3.65);if(a.position.set(8.8+(E?1.2:2.36)*ve,.5+.18*ve,32+A),E){const ye=Wt(g,3.5,4.48);a.position.add(tt(-.79*ye,-.565*ye+.36*Math.abs(Math.sin(ye*6.28))*(1-ye),.71*ye))}}else G>=0?M?Ky(g,n[G],a):B=Yy(g,n[G],a,O,v):Zy(a,pe,R,(x==null?void 0:x.angle)??0,(x==null?void 0:x.hand)??-1)}a.visible=m!=="waiting"&&!(m==="dot"&&g>3.65)&&!(R&&g>6),a.rotation.x=g*18,l.forEach((pe,ve)=>{const ye=y||v?Wt(g,S,S+.73):0;pe.position.set(10+(1+ve*.35)*ye,.865+4.8*ye*(1-ye)-.806*ye,32+(ve?1:-1)*(.072+ye*.64)),pe.rotation.set(3*Math.PI*ye,Math.PI*ye,0)}),d.update(g,m,A,w,y||v,S);const $=vo(g,3.01,.27),k=ht(g,3.36,R?3.86:3.74)*(1-ht(g,4.06,5.31)),de=ht(g,3.34,3.46),ce=ht(g,3.53,3.91)*(D||v?1:0);for(let pe=0;pe<2;pe++){const{g:ve,home:ye,stance:Ae}=n[pe];let rt=v?ht(g,4.8,5.16):0;for(let Ce=1;Ce<D;Ce++)rt+=ht(U,Ce-.085,Ce+.085);const Z=(pe?1:-1)*Math.PI/2+rt*Math.PI;ve.position.x=ze.lerp(ye.x,-ye.x,K),ve.position.z=ye.z-(pe?0:.99)*Math.min(1,K*4),ve.rotation.y=I?Z:pe?Math.PI/2:-Math.PI/2;const W=hr(v?g*14:U*31.42,J),le={p:tt(.293,1.045,.24),x:.47,z:.095};pe||(le.p.set(-.203-.049*k,1.014+.111*$+(w?.012:.36)*k,.432+.027*$+.099*k),le.x=-.206+1.21*$-(w?.26:R?2.25:1.66)*k,le.z=w?-.15*de:-.05-.25*k,w&&(le.p.x+=.42*de),((x==null?void 0:x.stroke)==="cut"||(x==null?void 0:x.stroke)==="pull")&&(le.z+=1.15*k,le.p.x+=.48*k,le.x+=.51*k),(x==null?void 0:x.stroke)==="sweep"&&(le.p.y-=.31*k,le.z-=.95*k),v&&(le.x-=.6*ht(g,5.85,6.4)),le.p.lerp(tt(.293,1.045,.24),ce),le.x=ze.lerp(le.x,.47,ce),le.z*=1-ce),Ae({...W,grip:le,lean:pe?W.lean:.17+.091*$-.1*k,turn:pe?-.2:-.19+(.11-.55*de)*(1-ce),nod:E?.37*b:R?-.5*k:.104,spread:pe?.144:.197})}const j=1-ht(g,3.67,4.41),ae=b;r.g.position.z+=A*ht(g,2.72,3.57);const Te=D?ht(g,5.09,6.27):0;r.g.rotation.y=ze.lerp(-Math.PI/2,B,Te),r.stance({height:.913-.263*j,lean:.51*j,spread:.234,nod:.139*j,reach:pe=>tt(pe*(.28-.186*j+.159*ae),.97-.29*j+1.04*ae,.193+.328*j).lerp(tt(pe*.091,1.12,.492),Te)}),o.g.rotation.y=Math.PI/2;const N=ht(g,S,S+.38);o.stance({point:E,turn:-.19,reach:pe=>{const ve=tt(.31*pe,.903,.176);return(R||E&&pe===1)&&ve.lerp(tt(.312*pe,2.053,.114),N),m==="four"&&pe===1&&ve.lerp(tt(.258+.518*Math.sin((g-4)*5),1.397,.39),N),ve}});for(let pe=5;pe<n.length;pe++){if(pe===G)continue;const{g:ve,stance:ye,home:Ae}=n[pe],Z=!!D||v||M||m==="four"?Math.sin(Math.PI*Wt(g,3.5,6.95))*(D?.28:1):0,W=a.position.x-Ae.x,le=a.position.z-Ae.z,Ce=Math.max(1,Math.hypot(W,le)),P=Math.min(Ce*.87,3.25)*Z;ve.position.x+=W/Ce*P,ve.position.z+=le/Ce*P,ve.rotation.y=Math.atan2(W,le);const T=hr(g*12+pe,Z);if(ae&&(T.reach=V=>tt(V*.411,1+ae*(pe%2||V===1?.98:0),.154)),E){const V=Math.sin(Math.PI*Wt(g,S+pe%3*.07,S+.67));ve.position.y=.28*V,ve.rotation.y+=.44*ae*Math.sin(pe+g*5)}ye({...T,nod:R?-.52*k:0,lean:.16-.15*ae})}}return{players:n,red:a,update:_,detail:d}}function Jy(s,e){const t=(F=s,q=0,z=0,te=0)=>{const oe=new st;return F.add(oe),oe.position.set(q,z,te),oe},n=t(),i=new Map,r=new un(.5,12,8),o=new Tt;function a(F,q,z,te,oe,fe,$,k,de=o){i.has(q)||i.set(q,new xt({color:q,roughness:.78}));const ce=new Xe(de,i.get(q));return ce.position.set(z,te,oe),ce.scale.set(fe,$,k),ce.castShadow=ce.receiveShadow=!0,F.add(ce),ce}const c=(...F)=>a(n,...F),l=t();function u(...F){const q=c(...F);return q.userData.legacy=!0,q}const h=1068100,f=16170838,d=16773068,p=2508371,_=11033398;function g(F,q,z,te,oe,fe,$="#104c44"){const k=document.createElement("canvas");k.width=1024,k.height=Math.round(1024*fe/oe);const de=k.getContext("2d");de.fillStyle=$,de.fillRect(0,0,k.width,k.height),de.strokeStyle="#ecba62",de.lineWidth=5,de.strokeRect(9,9,1006,k.height-18),de.fillStyle="#fff4d5",de.font="900 "+k.height*.64+"px Georgia",de.textAlign="center",de.textBaseline="middle",de.fillText(F,512,k.height*.54,956);const ce=new Vn(k);ce.colorSpace=Mt,ce.anisotropy=4;const j=new Xe(new en(oe,fe),new Qt({map:ce}));return j.position.set(q,z,te),s.add(j),j}const m=[],x=[];let M=0;const v={rain:!1,result:null},E={id:0,kind:"waiting"},y=new L,w=Py(s),R=t();for(const F of[-10,10]){for(const q of[-.13,0,.13])a(R,_,q,.44,32-F,.045,.82,.045);F<0&&c(f,0,.86,32-F,.38,.04,.055)}for(let F=0;F<96;F++){const q=F*Math.PI/48,z=Math.sin(q),te=Math.cos(q);if(!(te<-.88)){c(F%2?h:p,z*37,1,34+37*te,2.5,2,.4).rotation.y=q;for(let oe=0;oe<3;oe++)c(oe%2?4746616:6720659,z*(38+oe),2+oe*.65,34+(38+oe)*te,2.8,.68,1.2).rotation.y=q;for(let oe=0;oe<3;oe++)for(let fe=-1;fe<=1;fe++){const $=q+fe*.021,k=38+oe,de=2.72+oe*.65;te>.89&&oe>0||m.push([Math.sin($)*k,de-.36,34+Math.cos($)*k,$+Math.PI])}if(F%8===0){c(p,z*41,7,34+te*41,.19,13,.19),c(p,z*41,13,34+te*41,5,2,.5).rotation.y=q;for(let oe=-3;oe<=3;oe++)for(let fe=0;fe<2;fe++)c(d,z*40.68+te*oe*.66,12.6+fe*.8,34+te*40.68-z*oe*.66,.52,.52,.34,r)}u(_,z*44,3,34+44*te,.7,7,.7),u([4552008,7050053,3762247][F%3],z*44,7,34+44*te,6,5+3*Math.sin(F*76)**2,6,r)}}c(11969677,0,1.02,-6,40,2,6.8);for(let F=0;F<5;F++){const q=1.6-F*.4,z=-2+F*1.24;c(13878958,0,q-.26,z,39,.52,1.25);for(let te=-16;te<=16;te++){if(Math.abs(te)==4||F===4&&te===0)continue;const oe=(F===4&&Math.abs(te)===1?te*.5:te)*1.14;c(h,oe,q+.45,z,.94,.14,.75);for(let fe=0;fe<3;fe++)c(fe===2?3310451:2450775,oe,q+.65+fe*.18,z-.35,.97,.16,.1);for(const fe of[-1,1])c(p,oe+.37*fe,q+.235,z,.07,.47,.11);(te*17+F*7)%5===0||F===4&&Math.abs(te)<=1||m.push([oe,q+.53,z,0])}}My(c,g,r,u);const S=i.get(d).clone();S.emissive.set(16772551);for(const F of n.children)F.position.y>=12.6&&F.geometry===r&&F.material===i.get(d)&&(F.material=S);const b=Iy(s,c,g,t,a,r),A=new Map,D=new Set;n.updateMatrixWorld();for(const F of n.children){const q=F.geometry.clone().applyMatrix4(F.matrixWorld),{x:z,y:te,z:oe}=F.position,$=z>23&&(te>4.5||Math.hypot(z,oe-34)>42)?"east":oe<5?"stand":oe<52?"pitch":"far",k=F.userData.legacy?l:n,de=k.id+$+F.material.uuid;A.has(de)||A.set(de,{mat:F.material,region:$,parent:k,geos:[]}),A.get(de).geos.push(q)}n.clear();for(const{mat:F,geos:q,region:z,parent:te}of A.values()){const oe=new Xe(Ct(q),F);oe.castShadow=z!=="far",oe.receiveShadow=z!=="far",te.add(oe),z==="east"&&D.add(oe)}const O=xy(s,e,b.label),G=ov(s,m,e),B=t(s,-32,0,32);B.rotation.y=Math.PI/2;const U=$y(B,a,r);function K(F,q="six",z=F,te,oe=!1,fe=null){const $=F%8;M=["four","six","wicket"].includes(q)?Math.max(0,Math.min(1,($-((te==null?void 0:te.cue)??3.7))*4,(7.24-$)*2)):0,b.animate(z),x.forEach(de=>de(z)),U.update($,q,te),v.rain=oe,v.u=$,v.visible=U.red.visible,y.copy(U.red.position).applyQuaternion(B.quaternion).add(B.position),v.ballX=y.x,v.ballZ=y.z,v.ballY=y.y;const k=(te==null?void 0:te.cue)??(q==="wicket"?3.5:q==="dot"?3.65:5.93);E.id="tour-"+Math.floor(F/8),E.kind=q,v.result=q!=="waiting"&&$>=k?te||E:fe}function I(F){R.visible=!F,U.detail.select(F)}function J(F){l.visible=!F,b.showBackdrop(!F)}return{selectBackdrop:J,selectAction:I,venues:O,surface:w,crowdDetail:iv,square:B,update:K,lights:F=>{S.emissiveIntensity=F*2,O.lights(F)},red:U.red,players:U.players,clock:b.clock,score:b.score,drawCrowd:(F,q)=>{for(const z of D)z.visible=e.position.x<40;G(F,M,v,q)}}}async function Qy(s,e){var de;document.title="HOWZAT! v3 • Riverside",document.onkeydown=document.oninput=document.onchange=null,document.body.innerHTML='<canvas id="park"></canvas><div id="tools"><b>HOWZAT!</b> <strong>RIVERSIDE</strong><select aria-label="Light" id="light"><option>Daylight</option><option>Evening</option></select><select aria-label="Quality" id="quality"><option>High</option><option>Balanced</option><option>Low</option></select><a href="./">Play match ↗</a></div><div id="nav"></div><div id="stats">Opening Riverside…</div><div id="story"></div>';const t=ce=>document.getElementById(ce),n=new ax({canvas:t("park"),antialias:!0}),i=new URLSearchParams(location.search),r=i.get("guideScene"),o=i.get("guideId"),a=r&&o?"riverside.guide."+o:null,c=r&&i.get("guideMotion")==="off";let l=!1;function u(){l||(l=!0,n.domElement.dataset.released="",n.setAnimationLoop(null),n.forceContextLoss(),n.dispose())}r&&(addEventListener("howzat-guide-release",u,{once:!0}),addEventListener("pagehide",u,{once:!0}));const h=new xp,f=new qt(41,1,.06,220),d=new lv(f,n.domElement);if(d.maxPolarAngle=Math.PI*.498,d.maxDistance=152,d.minDistance=1.8,d.enableDamping=!0,await my(h),l)return;const p=Jy(h,f),_=Tx(h,p,t("light"),i,s===3);function g(){const ce=t("quality").selectedIndex,j=ce===0?2048:1024;_.resize(j);const ae=Ro.matches;n.shadowMap.enabled=ce!==2&&(!ae||ce===0),n.shadowMap.type=Wc;const Te=ae?[2,1.5,1]:[1.6,1,.7];n.setPixelRatio(Math.min(devicePixelRatio,Te[ce])),n.setSize(innerWidth,innerHeight),f.aspect=innerWidth/innerHeight,f.updateProjectionMatrix()}const m=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1,x=t("quality");x.selectedIndex=m?1:0;try{const ce=localStorage.getItem("riverside.quality");["0","1","2"].includes(ce)&&(x.selectedIndex=Number(ce))}catch{}addEventListener("resize",g),t("quality").onchange=()=>{if(!r)try{localStorage.setItem("riverside.quality",String(t("quality").selectedIndex))}catch{}g()},g();const M={Pitch:[4.8,7.6,61,0,1.1,36],Ground:[0,84,84,0,0,37],Stand:[0,8,19,0,3.9,-6],Mates:[-1.55,1.66,7.86,0,1.16,3],Pavilion:[0,10,34,0,7.5,69],...Object.fromEntries(["Twelfth Man","Beefy’s","Silly Mid Odds","Fine Leg"].map((ce,j)=>{const ae=-12+8*j;return[ce,[ae-.75,5.1,2.4,ae,4.45,-7.7]]})),Round:[0,1.58,8.33,0,1.58,3.4],Skies:[-4,3.65,54,3,6.3,22],Seat:[.22,1.51,3.82,0,2.1,35],Overhead:[0,84,34.01,0,0,34],Crease:[-3.29,1.62,25.84,.12,1.09,22.42],Bowler:[-5.38,1.97,37.85,.25,1.14,42.25]};s===3&&(t("stats").style.display="none");function v(ce){const j=M[ce];if(f.position.fromArray(j),d.target.fromArray(j,3),s===3?d.update():f.lookAt(d.target),s===3)for(const ae of t("nav").children)ae.classList.toggle("active",ae.getAttribute("aria-label")===ce)}const E=["🏏","🏟️","🎟️","👬","🕰️","🍺","🍔","🎲","🚾"];for(const[ce,j]of Object.keys(M).slice(0,9).entries()){const ae=document.createElement("button");ae.title=j,ae.setAttribute("aria-label",j),ae.textContent=E[ce],t("nav").append(ae),ae.onclick=()=>v(j)}const y=(de=new URLSearchParams(location.search).get("view"))==null?void 0:de.toLowerCase();v(s===3?Object.keys(M).find(ce=>ce.toLowerCase()===y)||"Pitch":"Mates");const w=new vf,R=uy()||{},[S,b,A]=await Promise.all([e[0],e[R.model==="studio"?1:3],e[2]].map(ce=>w.loadAsync(ce)));if(l)return;const D=[!0,!1].map((ce,j)=>{const ae=sy(h,R.style==="comic",ce,{jb:S,mikeModel:b,pint:A});return fy(ae,+(R[ce?"mh":"jh"]||100),R.glasses??"sun"),ae.group.scale.multiplyScalar(.49),ae.group.traverse(Te=>{Te.isMesh&&!Te.material.transparent&&(Te.castShadow=!0)}),ae.group.remove(ae.chair),ae});function O(ce,j,ae,Te,N,pe,ve=0,ye="Automatic"){const Ae=D[ce];ly(Ae,j,ae%Mr[j],ye),Ae.group.position.set(Te,N,pe),Ae.group.rotation.y=ve}const G=new L;let B=0,U=performance.now(),K=0,I=U;const J=av(h,D),F=gx(h,D,p),q=Ax(_,F,n.domElement,i,r);if(r&&(document.documentElement.dataset.guideMotion=c?"off":"on"),s===3){q.mount(document.body);const ce=document.createElement("select");ce.setAttribute("aria-label","Pitch wear");for(const[j,ae]of[["Fresh",0],["50 overs",300],["100 overs",600]])ce.add(new Option(j,ae));ce.onchange=()=>p.surface.setWear(Number(ce.value)),t("tools").append(ce)}const z={compare:q,demo:r,demoSaveKey:a,weather:_,stalls:J,scene:h,camera:f,controls:d,pair:D,pose:O,world:p,view:v,el:t,stage:s,renderer:n},te=s>3?(await Ff(async()=>{const{opening:ce}=await import("./opening-BHeze0Xh.js");return{opening:ce}},__vite__mapDeps([0,1]),import.meta.url)).opening(z):null,oe=document.createElement("dialog");oe.id="phoneRotate",oe.setAttribute("aria-labelledby","phoneRotateTitle"),oe.innerHTML='<strong id="phoneRotateTitle">Turn your phone sideways</strong><p>HOWZAT resumes in landscape.</p>',oe.addEventListener("cancel",ce=>ce.preventDefault()),document.body.append(oe);function fe(){var ce;s<=3||(Xh.matches?(oe.open||oe.showModal(),(ce=z.audio)==null||ce.music(!1)):oe.open&&oe.close())}Xh.addEventListener("change",fe),fe(),document.addEventListener("visibilitychange",()=>{I=U=performance.now(),B=0});let $=0,k=!1;n.setAnimationLoop(ce=>{if(!n.domElement.isConnected){n.setAnimationLoop(null);return}if(document.hidden||oe.open){I=U=ce,B=0;return}const j=t("story").classList.contains("splash"),ae=k&&!j;k=j;const Te=ae?0:Math.max(0,(ce-I)/1e3),N=Math.min(.1,Te);if(I=ae?performance.now():ce,c||(K+=N),j&&$>=2)return;if(z.day||J(null,K),j)$++===0?v("Mates"):pf(f,0);else if(te)te(N,Te);else{d.update(),p.update(K,["six","wicket","four","dot","run"][Math.floor(K/8)%5],K,null,_.raining);for(let Ae=0;Ae<2;Ae++)O(Ae,y==="round"||K%16<6?"Drinking":K%16<10?"Talking":K%16<13?"Laughing":"Idle",K,(Ae-.5)*1.1,.015,3.35,(.5-Ae)*.57)}J.detail(f),p.drawCrowd(K,x.selectedIndex),n.shadowMap.autoUpdate=!1;const pe=f.getWorldDirection(G).z>.68;for(const Ae of D)Ae.group.visible=!pe||f.position.distanceToSquared(Ae.group.position)<144;const ye=f.position.z>14||f.position.y>18?32:0;_.update(K,ye,x.selectedIndex,f),F.time.value=K,q.render(n,h,f),B++,ce-U>750&&(t("stats").textContent=Math.round(B*1e3/(ce-U))+" fps   ·   "+n.info.render.calls+" draws   ·   "+Math.round(n.info.render.triangles/1e3)+"k triangles",U=ce,B=0)})}const Do=document.createElement("main");Do.innerHTML='<h1>HOWZAT!</h1><p></p><button type="button">Reload game</button>';Do.querySelector("button").onclick=()=>location.reload();function eM(s){Do.querySelector("p").textContent=s,document.body.replaceChildren(Do)}function Ef(s){const e=new URL(location.href),t=Number(e.searchParams.get("retry"));if(Date.now()-t<6e4){eM(s);return}e.searchParams.set("retry",Date.now()),location.replace(e)}let No;function wf(){if(document.querySelector("#playGuide[open]")){No=setTimeout(wf,1e3);return}Ef("The game’s graphics stopped. Reload to return to the title screen.")}window.addEventListener("webglcontextlost",s=>{var e,t;(t=(e=s.target)==null?void 0:e.hasAttribute)!=null&&t.call(e,"data-released")||(clearTimeout(No),No=setTimeout(wf,3e3))},!0);window.addEventListener("webglcontextrestored",()=>clearTimeout(No),!0);Qy(new URLSearchParams(location.search).has("tour")?3:6,[Lf,bl,Df,bl]).catch(s=>{console.error(s),Ef("Riverside could not open. Check your connection, then reload the game.")});export{St as B,It as C,Cd as D,st as G,Xe as M,un as S,L as V,xt as a,ze as b,oM as c,Ro as d,At as e,Qt as f,$t as g,Wu as h,Tt as i,_s as j,Dx as k,Lx as l,nM as m,Nx as n,tM as o,aM as p,Px as q,sM as r,iM as s,rM as t};
