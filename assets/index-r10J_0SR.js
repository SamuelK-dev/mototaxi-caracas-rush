var Dl=Object.defineProperty;var Ul=(i,t,e)=>t in i?Dl(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var D=(i,t,e)=>Ul(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ir="172",Nl=0,oo=1,Fl=2,Uc=1,Ol=2,gn=3,Nn=0,Fe=1,_n=2,Dn=0,Ei=1,co=2,lo=3,ho=4,Bl=5,jn=100,kl=101,zl=102,Gl=103,Hl=104,Vl=200,Wl=201,Xl=202,ql=203,Va=204,Wa=205,$l=206,Yl=207,jl=208,Zl=209,Kl=210,Jl=211,Ql=212,th=213,eh=214,Xa=0,qa=1,$a=2,Ci=3,Ya=4,ja=5,Za=6,Ka=7,Dr=0,nh=1,ih=2,Un=0,sh=1,ah=2,rh=3,Nc=4,oh=5,ch=6,lh=7,Fc=300,Pi=301,Li=302,Ja=303,Qa=304,js=306,Ii=1e3,Ln=1001,tr=1002,sn=1003,hh=1004,ls=1005,cn=1006,oa=1007,Qn=1008,Sn=1009,Oc=1010,Bc=1011,ts=1012,Ur=1013,ti=1014,vn=1015,is=1016,Nr=1017,Fr=1018,Di=1020,kc=35902,zc=1021,Gc=1022,nn=1023,Hc=1024,Vc=1025,wi=1026,Ui=1027,Wc=1028,Or=1029,Xc=1030,Br=1031,kr=1033,Ns=33776,Fs=33777,Os=33778,Bs=33779,er=35840,nr=35841,ir=35842,sr=35843,ar=36196,rr=37492,or=37496,cr=37808,lr=37809,hr=37810,dr=37811,ur=37812,fr=37813,pr=37814,mr=37815,gr=37816,_r=37817,vr=37818,xr=37819,Mr=37820,Sr=37821,ks=36492,yr=36494,br=36495,qc=36283,Er=36284,wr=36285,Tr=36286,dh=3200,uh=3201,zr=0,fh=1,Pn="",fe="srgb",Ni="srgb-linear",Hs="linear",oe="srgb",si=7680,uo=519,ph=512,mh=513,gh=514,$c=515,_h=516,vh=517,xh=518,Mh=519,fo=35044,po="300 es",xn=2e3,Vs=2001;class Bi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}}const Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mo=1234567;const Ji=Math.PI/180,Fi=180/Math.PI;function ki(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Gr(i,t){return(i%t+t)%t}function Sh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yh(i,t,e){return i!==t?(e-i)/(t-i):0}function Qi(i,t,e){return(1-e)*i+e*t}function bh(i,t,e,n){return Qi(i,t,1-Math.exp(-e*n))}function Eh(i,t=1){return t-Math.abs(Gr(i,t*2)-t)}function wh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Th(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ah(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rh(i,t){return i+Math.random()*(t-i)}function Ch(i){return i*(.5-Math.random())}function Ph(i){i!==void 0&&(mo=i);let t=mo+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lh(i){return i*Ji}function Ih(i){return i*Fi}function Dh(i){return(i&i-1)===0&&i!==0}function Uh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fh(i,t,e,n,s){const a=Math.cos,r=Math.sin,o=a(e/2),c=r(e/2),l=a((t+n)/2),h=r((t+n)/2),d=a((t-n)/2),u=r((t-n)/2),f=a((n-t)/2),_=r((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*_,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*_,o*l);break;case"ZYZ":i.set(c*_,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ie(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ne={DEG2RAD:Ji,RAD2DEG:Fi,generateUUID:ki,clamp:Yt,euclideanModulo:Gr,mapLinear:Sh,inverseLerp:yh,lerp:Qi,damp:bh,pingpong:Eh,smoothstep:wh,smootherstep:Th,randInt:Ah,randFloat:Rh,randFloatSpread:Ch,seededRandom:Ph,degToRad:Lh,radToDeg:Ih,isPowerOfTwo:Dh,ceilPowerOfTwo:Uh,floorPowerOfTwo:Nh,setQuaternionFromProperEuler:Fh,normalize:Ie,denormalize:xi};class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*n-r*s+t.x,this.y=a*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,n,s,a,r,o,c,l){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l)}set(t,e,n,s,a,r,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=a,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],_=n[8],m=s[0],g=s[3],p=s[6],E=s[1],b=s[4],M=s[7],L=s[2],R=s[5],A=s[8];return a[0]=r*m+o*E+c*L,a[3]=r*g+o*b+c*R,a[6]=r*p+o*M+c*A,a[1]=l*m+h*E+d*L,a[4]=l*g+h*b+d*R,a[7]=l*p+h*M+d*A,a[2]=u*m+f*E+_*L,a[5]=u*g+f*b+_*R,a[8]=u*p+f*M+_*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*o*l-n*a*h+n*o*c+s*a*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*r-o*l,u=o*c-h*a,f=l*a-r*c,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/_;return t[0]=d*m,t[1]=(s*l-h*n)*m,t[2]=(o*n-s*r)*m,t[3]=u*m,t[4]=(h*e-s*c)*m,t[5]=(s*a-o*e)*m,t[6]=f*m,t[7]=(n*c-l*e)*m,t[8]=(r*e-n*a)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,r,o){const c=Math.cos(a),l=Math.sin(a);return this.set(n*c,n*l,-n*(c*r+l*o)+r+t,-s*l,s*c,-s*(-l*r+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ca.makeScale(t,e)),this}rotate(t){return this.premultiply(ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ca=new zt;function Yc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Oh(){const i=Ws("canvas");return i.style.display="block",i}const go={};function Mi(i){i in go||(go[i]=!0,console.warn(i))}function Bh(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function kh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const _o=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vo=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gh(){const i={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===oe&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===oe&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b))),s},fromWorkingColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},toWorkingColorSpace:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Hs:this.spaces[s].transfer},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ni]:{primaries:t,whitePoint:n,transfer:Hs,toXYZ:_o,fromXYZ:vo,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:_o,fromXYZ:vo,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}}),i}const ie=Gh();function Mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ti(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ai;class Hh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ai===void 0&&(ai=Ws("canvas")),ai.width=t.width,ai.height=t.height;const n=ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Mn(a[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mn(e[n]/255)*255):e[n]=Mn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vh=0;class jc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(la(s[r].image)):a.push(la(s[r]))}else a=la(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function la(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Wh=0;class Oe extends Bi{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,n=Ln,s=Ln,a=cn,r=Qn,o=nn,c=Sn,l=Oe.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=ki(),this.name="",this.source=new jc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case tr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case tr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Fc;Oe.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,s=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],_=c[9],m=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-m)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+m)<.1&&Math.abs(_+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,M=(f+1)/2,L=(p+1)/2,R=(h+u)/4,A=(d+m)/4,C=(_+g)/4;return b>M&&b>L?b<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(b),s=R/n,a=A/n):M>L?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=R/s,a=C/s):L<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(L),n=A/a,s=C/a),this.set(n,s,a,e),this}let E=Math.sqrt((g-_)*(g-_)+(d-m)*(d-m)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-_)/E,this.y=(d-m)/E,this.z=(u-h)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xh extends Bi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Oe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new jc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends Xh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Zc extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qh extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ss{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,r,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=a[r+0],f=a[r+1],_=a[r+2],m=a[r+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=_,t[e+3]=m;return}if(d!==m||c!==u||l!==f||h!==_){let g=1-o;const p=c*u+l*f+h*_+d*m,E=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const L=Math.sqrt(b),R=Math.atan2(L,p*E);g=Math.sin(g*R)/L,o=Math.sin(o*R)/L}const M=o*E;if(c=c*g+u*M,l=l*g+f*M,h=h*g+_*M,d=d*g+m*M,g===1-o){const L=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=L,l*=L,h*=L,d*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,a,r){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=a[r],u=a[r+1],f=a[r+2],_=a[r+3];return t[e]=o*_+h*d+c*f-l*u,t[e+1]=c*_+h*u+l*d-o*f,t[e+2]=l*_+h*f+o*u-c*d,t[e+3]=h*_-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(a/2),u=c(n/2),f=c(s/2),_=c(a/2);switch(r){case"XYZ":this._x=u*h*d+l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d+u*f*_;break;case"YZX":this._x=u*h*d+l*f*_,this._y=l*f*d+u*h*_,this._z=l*h*_-u*f*d,this._w=l*h*d-u*f*_;break;case"XZY":this._x=u*h*d-l*f*_,this._y=l*f*d-u*h*_,this._z=l*h*_+u*f*d,this._w=l*h*d+u*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],r=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(a-l)*f,this._z=(r-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(a+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(a-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(r-s)/f,this._x=(a+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,r=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*o+s*l-a*c,this._y=s*h+r*c+a*o-n*l,this._z=a*h+r*l+n*c-s*o,this._w=r*h-n*o-s*c-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,r=this._w;let o=r*t._w+n*t._x+s*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=s,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,r=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,r=t.y,o=t.z,c=t.w,l=2*(r*s-o*n),h=2*(o*e-a*s),d=2*(a*n-r*e);return this.x=e+c*l+r*d-o*h,this.y=n+c*h+o*l-a*d,this.z=s+c*d+a*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,r=e.x,o=e.y,c=e.z;return this.x=s*c-a*o,this.y=a*r-n*c,this.z=n*o-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ha.copy(this).projectOnVector(t),this.sub(ha)}reflect(t){return this.sub(ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ha=new N,xo=new ss;class as{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Je):Je.fromBufferAttribute(a,r),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hs.copy(n.boundingBox)),hs.applyMatrix4(t.matrixWorld),this.union(hs)}const s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hi),ds.subVectors(this.max,Hi),ri.subVectors(t.a,Hi),oi.subVectors(t.b,Hi),ci.subVectors(t.c,Hi),bn.subVectors(oi,ri),En.subVectors(ci,oi),zn.subVectors(ri,ci);let e=[0,-bn.z,bn.y,0,-En.z,En.y,0,-zn.z,zn.y,bn.z,0,-bn.x,En.z,0,-En.x,zn.z,0,-zn.x,-bn.y,bn.x,0,-En.y,En.x,0,-zn.y,zn.x,0];return!da(e,ri,oi,ci,ds)||(e=[1,0,0,0,1,0,0,0,1],!da(e,ri,oi,ci,ds))?!1:(us.crossVectors(bn,En),e=[us.x,us.y,us.z],da(e,ri,oi,ci,ds))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const dn=[new N,new N,new N,new N,new N,new N,new N,new N],Je=new N,hs=new as,ri=new N,oi=new N,ci=new N,bn=new N,En=new N,zn=new N,Hi=new N,ds=new N,us=new N,Gn=new N;function da(i,t,e,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){Gn.fromArray(i,a);const o=s.x*Math.abs(Gn.x)+s.y*Math.abs(Gn.y)+s.z*Math.abs(Gn.z),c=t.dot(Gn),l=e.dot(Gn),h=n.dot(Gn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const $h=new as,Vi=new N,ua=new N;class rs{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$h.setFromPoints(t).getCenter(n);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vi.subVectors(t,this.center);const e=Vi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ua.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vi.copy(t.center).add(ua)),this.expandByPoint(Vi.copy(t.center).sub(ua))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const un=new N,fa=new N,fs=new N,wn=new N,pa=new N,ps=new N,ma=new N;class Hr{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fa.copy(t).add(e).multiplyScalar(.5),fs.copy(e).sub(t).normalize(),wn.copy(this.origin).sub(fa);const a=t.distanceTo(e)*.5,r=-this.direction.dot(fs),o=wn.dot(this.direction),c=-wn.dot(fs),l=wn.lengthSq(),h=Math.abs(1-r*r);let d,u,f,_;if(h>0)if(d=r*c-o,u=r*o-c,_=a*h,d>=0)if(u>=-_)if(u<=_){const m=1/h;d*=m,u*=m,f=d*(d+r*u+2*o)+u*(r*d+u+2*c)+l}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-_?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l):u<=_?(d=0,u=Math.min(Math.max(-a,-c),a),f=u*(u+2*c)+l):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-c),a),f=-d*d+u*(u+2*c)+l);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fa).addScaledVector(fs,u),f}intersectSphere(t,e){un.subVectors(t.center,this.origin);const n=un.dot(this.direction),s=un.dot(un)-n*n,a=t.radius*t.radius;if(s>a)return null;const r=Math.sqrt(a-s),o=n-r,c=n+r;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,r,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(a=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(a=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,n,s,a){pa.subVectors(e,t),ps.subVectors(n,t),ma.crossVectors(pa,ps);let r=this.direction.dot(ma),o;if(r>0){if(s)return null;o=1}else if(r<0)o=-1,r=-r;else return null;wn.subVectors(this.origin,t);const c=o*this.direction.dot(ps.crossVectors(wn,ps));if(c<0)return null;const l=o*this.direction.dot(pa.cross(wn));if(l<0||c+l>r)return null;const h=-o*wn.dot(ma);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,n,s,a,r,o,c,l,h,d,u,f,_,m,g){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,r,o,c,l,h,d,u,f,_,m,g)}set(t,e,n,s,a,r,o,c,l,h,d,u,f,_,m,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=a,p[5]=r,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/li.setFromMatrixColumn(t,0).length(),a=1/li.setFromMatrixColumn(t,1).length(),r=1/li.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,r=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*h,f=r*d,_=o*h,m=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+_*l,e[5]=u-m*l,e[9]=-o*c,e[2]=m-u*l,e[6]=_+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,_=l*h,m=l*d;e[0]=u+m*o,e[4]=_*o-f,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-o,e[2]=f*o-_,e[6]=m+u*o,e[10]=r*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,_=l*h,m=l*d;e[0]=u-m*o,e[4]=-r*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=r*h,e[9]=m-u*o,e[2]=-r*l,e[6]=o,e[10]=r*c}else if(t.order==="ZYX"){const u=r*h,f=r*d,_=o*h,m=o*d;e[0]=c*h,e[4]=_*l-f,e[8]=u*l+m,e[1]=c*d,e[5]=m*l+u,e[9]=f*l-_,e[2]=-l,e[6]=o*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,_=o*c,m=o*l;e[0]=c*h,e[4]=m-u*d,e[8]=_*d+f,e[1]=d,e[5]=r*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+_,e[10]=u-m*d}else if(t.order==="XZY"){const u=r*c,f=r*l,_=o*c,m=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+m,e[5]=r*h,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*h,e[10]=m*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yh,t,jh)}lookAt(t,e,n){const s=this.elements;return Ge.subVectors(t,e),Ge.lengthSq()===0&&(Ge.z=1),Ge.normalize(),Tn.crossVectors(n,Ge),Tn.lengthSq()===0&&(Math.abs(n.z)===1?Ge.x+=1e-4:Ge.z+=1e-4,Ge.normalize(),Tn.crossVectors(n,Ge)),Tn.normalize(),ms.crossVectors(Ge,Tn),s[0]=Tn.x,s[4]=ms.x,s[8]=Ge.x,s[1]=Tn.y,s[5]=ms.y,s[9]=Ge.y,s[2]=Tn.z,s[6]=ms.z,s[10]=Ge.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,r=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],_=n[2],m=n[6],g=n[10],p=n[14],E=n[3],b=n[7],M=n[11],L=n[15],R=s[0],A=s[4],C=s[8],y=s[12],x=s[1],P=s[5],V=s[9],G=s[13],j=s[2],X=s[6],B=s[10],$=s[14],k=s[3],at=s[7],ot=s[11],_t=s[15];return a[0]=r*R+o*x+c*j+l*k,a[4]=r*A+o*P+c*X+l*at,a[8]=r*C+o*V+c*B+l*ot,a[12]=r*y+o*G+c*$+l*_t,a[1]=h*R+d*x+u*j+f*k,a[5]=h*A+d*P+u*X+f*at,a[9]=h*C+d*V+u*B+f*ot,a[13]=h*y+d*G+u*$+f*_t,a[2]=_*R+m*x+g*j+p*k,a[6]=_*A+m*P+g*X+p*at,a[10]=_*C+m*V+g*B+p*ot,a[14]=_*y+m*G+g*$+p*_t,a[3]=E*R+b*x+M*j+L*k,a[7]=E*A+b*P+M*X+L*at,a[11]=E*C+b*V+M*B+L*ot,a[15]=E*y+b*G+M*$+L*_t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],r=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],_=t[3],m=t[7],g=t[11],p=t[15];return _*(+a*c*d-s*l*d-a*o*u+n*l*u+s*o*f-n*c*f)+m*(+e*c*f-e*l*u+a*r*u-s*r*f+s*l*h-a*c*h)+g*(+e*l*d-e*o*f-a*r*d+n*r*f+a*o*h-n*l*h)+p*(-s*o*h-e*c*d+e*o*u+s*r*d-n*r*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],r=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],_=t[12],m=t[13],g=t[14],p=t[15],E=d*g*l-m*u*l+m*c*f-o*g*f-d*c*p+o*u*p,b=_*u*l-h*g*l-_*c*f+r*g*f+h*c*p-r*u*p,M=h*m*l-_*d*l+_*o*f-r*m*f-h*o*p+r*d*p,L=_*d*c-h*m*c-_*o*u+r*m*u+h*o*g-r*d*g,R=e*E+n*b+s*M+a*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return t[0]=E*A,t[1]=(m*u*a-d*g*a-m*s*f+n*g*f+d*s*p-n*u*p)*A,t[2]=(o*g*a-m*c*a+m*s*l-n*g*l-o*s*p+n*c*p)*A,t[3]=(d*c*a-o*u*a-d*s*l+n*u*l+o*s*f-n*c*f)*A,t[4]=b*A,t[5]=(h*g*a-_*u*a+_*s*f-e*g*f-h*s*p+e*u*p)*A,t[6]=(_*c*a-r*g*a-_*s*l+e*g*l+r*s*p-e*c*p)*A,t[7]=(r*u*a-h*c*a+h*s*l-e*u*l-r*s*f+e*c*f)*A,t[8]=M*A,t[9]=(_*d*a-h*m*a-_*n*f+e*m*f+h*n*p-e*d*p)*A,t[10]=(r*m*a-_*o*a+_*n*l-e*m*l-r*n*p+e*o*p)*A,t[11]=(h*o*a-r*d*a-h*n*l+e*d*l+r*n*f-e*o*f)*A,t[12]=L*A,t[13]=(h*m*s-_*d*s+_*n*u-e*m*u-h*n*g+e*d*g)*A,t[14]=(_*o*s-r*m*s-_*n*c+e*m*c+r*n*g-e*o*g)*A,t[15]=(r*d*s-h*o*s+h*n*c-e*d*c-r*n*u+e*o*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,r=t.x,o=t.y,c=t.z,l=a*r,h=a*o;return this.set(l*r+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*r,0,l*c-s*o,h*c+s*r,a*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,r){return this.set(1,n,a,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,r=e._y,o=e._z,c=e._w,l=a+a,h=r+r,d=o+o,u=a*l,f=a*h,_=a*d,m=r*h,g=r*d,p=o*d,E=c*l,b=c*h,M=c*d,L=n.x,R=n.y,A=n.z;return s[0]=(1-(m+p))*L,s[1]=(f+M)*L,s[2]=(_-b)*L,s[3]=0,s[4]=(f-M)*R,s[5]=(1-(u+p))*R,s[6]=(g+E)*R,s[7]=0,s[8]=(_+b)*A,s[9]=(g-E)*A,s[10]=(1-(u+m))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=li.set(s[0],s[1],s[2]).length();const r=li.set(s[4],s[5],s[6]).length(),o=li.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],Qe.copy(this);const l=1/a,h=1/r,d=1/o;return Qe.elements[0]*=l,Qe.elements[1]*=l,Qe.elements[2]*=l,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=d,Qe.elements[9]*=d,Qe.elements[10]*=d,e.setFromRotationMatrix(Qe),n.x=a,n.y=r,n.z=o,this}makePerspective(t,e,n,s,a,r,o=xn){const c=this.elements,l=2*a/(e-t),h=2*a/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let f,_;if(o===xn)f=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===Vs)f=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,a,r,o=xn){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(r-a),u=(e+t)*l,f=(n+s)*h;let _,m;if(o===xn)_=(r+a)*d,m=-2*d;else if(o===Vs)_=a*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=m,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const li=new N,Qe=new de,Yh=new N(0,0,0),jh=new N(1,1,1),Tn=new N,ms=new N,Ge=new N,Mo=new de,So=new ss;class an{constructor(t=0,e=0,n=0,s=an.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],r=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return So.setFromEuler(this),this.setFromQuaternion(So,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}an.DEFAULT_ORDER="XYZ";class Kc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zh=0;const yo=new N,hi=new ss,fn=new de,gs=new N,Wi=new N,Kh=new N,Jh=new ss,bo=new N(1,0,0),Eo=new N(0,1,0),wo=new N(0,0,1),To={type:"added"},Qh={type:"removed"},di={type:"childadded",child:null},ga={type:"childremoved",child:null};class ge extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ge.DEFAULT_UP.clone();const t=new N,e=new an,n=new ss,s=new N(1,1,1);function a(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new zt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.multiply(hi),this}rotateOnWorldAxis(t,e){return hi.setFromAxisAngle(t,e),this.quaternion.premultiply(hi),this}rotateX(t){return this.rotateOnAxis(bo,t)}rotateY(t){return this.rotateOnAxis(Eo,t)}rotateZ(t){return this.rotateOnAxis(wo,t)}translateOnAxis(t,e){return yo.copy(t).applyQuaternion(this.quaternion),this.position.add(yo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bo,t)}translateY(t){return this.translateOnAxis(Eo,t)}translateZ(t){return this.translateOnAxis(wo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gs.copy(t):gs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Wi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Wi,gs,this.up):fn.lookAt(gs,Wi,this.up),this.quaternion.setFromRotationMatrix(fn),s&&(fn.extractRotation(s.matrixWorld),hi.setFromRotationMatrix(fn),this.quaternion.premultiply(hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(To),di.child=t,this.dispatchEvent(di),di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qh),ga.child=t,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(To),di.child=t,this.dispatchEvent(di),di.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,t,Kh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wi,Jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];a(t.shapes,d)}else a(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(t.materials,this.material[c]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(a(t.animations,c))}}if(e){const o=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),_=r(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ge.DEFAULT_UP=new N(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new N,pn=new N,_a=new N,mn=new N,ui=new N,fi=new N,Ao=new N,va=new N,xa=new N,Ma=new N,Sa=new ce,ya=new ce,ba=new ce;class en{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),tn.subVectors(t,e),s.cross(tn);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){tn.subVectors(s,e),pn.subVectors(n,e),_a.subVectors(t,e);const r=tn.dot(tn),o=tn.dot(pn),c=tn.dot(_a),l=pn.dot(pn),h=pn.dot(_a),d=r*l-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,_=(r*h-o*c)*u;return a.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mn)===null?!1:mn.x>=0&&mn.y>=0&&mn.x+mn.y<=1}static getInterpolation(t,e,n,s,a,r,o,c){return this.getBarycoord(t,e,n,s,mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,mn.x),c.addScaledVector(r,mn.y),c.addScaledVector(o,mn.z),c)}static getInterpolatedAttribute(t,e,n,s,a,r){return Sa.setScalar(0),ya.setScalar(0),ba.setScalar(0),Sa.fromBufferAttribute(t,e),ya.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Sa,a.x),r.addScaledVector(ya,a.y),r.addScaledVector(ba,a.z),r}static isFrontFacing(t,e,n,s){return tn.subVectors(n,e),pn.subVectors(t,e),tn.cross(pn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),tn.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return en.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let r,o;ui.subVectors(s,n),fi.subVectors(a,n),va.subVectors(t,n);const c=ui.dot(va),l=fi.dot(va);if(c<=0&&l<=0)return e.copy(n);xa.subVectors(t,s);const h=ui.dot(xa),d=fi.dot(xa);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(ui,r);Ma.subVectors(t,a);const f=ui.dot(Ma),_=fi.dot(Ma);if(_>=0&&f<=_)return e.copy(a);const m=f*l-c*_;if(m<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(n).addScaledVector(fi,o);const g=h*_-f*d;if(g<=0&&d-h>=0&&f-_>=0)return Ao.subVectors(a,s),o=(d-h)/(d-h+(f-_)),e.copy(s).addScaledVector(Ao,o);const p=1/(g+m+u);return r=m*p,o=u*p,e.copy(n).addScaledVector(ui,r).addScaledVector(fi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Ea(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Gr(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,r=2*n-a;this.r=Ea(r,a,t+1/3),this.g=Ea(r,a,t),this.b=Ea(r,a,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=fe){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){const n=Jc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return ie.fromWorkingColorSpace(Re.copy(this),t),Math.round(Yt(Re.r*255,0,255))*65536+Math.round(Yt(Re.g*255,0,255))*256+Math.round(Yt(Re.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Re.copy(this),e);const n=Re.r,s=Re.g,a=Re.b,r=Math.max(n,s,a),o=Math.min(n,s,a);let c,l;const h=(o+r)/2;if(o===r)c=0,l=0;else{const d=r-o;switch(l=h<=.5?d/(r+o):d/(2-r-o),r){case n:c=(s-a)/d+(s<a?6:0);break;case s:c=(a-n)/d+2;break;case a:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=fe){ie.fromWorkingColorSpace(Re.copy(this),t);const e=Re.r,n=Re.g,s=Re.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(An),t.getHSL(_s);const n=Qi(An.h,_s.h,e),s=Qi(An.s,_s.s,e),a=Qi(An.l,_s.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new Bt;Bt.NAMES=Jc;let td=0;class On extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Ei,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Wa,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ci,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=si,this.stencilZFail=si,this.stencilZPass=si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Wa&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ci&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const r=[];for(const o in a){const c=a[o];delete c.metadata,r.push(c)}return r}if(e){const a=s(t.textures),r=s(t.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class mt extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Dr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new N,vs=new Xt;class je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fo,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vs.fromBufferAttribute(this,e),vs.applyMatrix3(t),this.setXY(e,vs.x,vs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ie(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=Ie(e,this.array),n=Ie(n,this.array),s=Ie(s,this.array),a=Ie(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fo&&(t.usage=this.usage),t}}class Qc extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class tl extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ed=0;const qe=new de,wa=new ge,pi=new N,He=new as,Xi=new as,be=new N;class Ce extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yc(t)?tl:Qc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new zt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return wa.lookAt(t),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pi).negate(),this.translate(pi.x,pi.y,pi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new me(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const a=t[s];e.setXYZ(s,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];He.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];Xi.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(He.min,Xi.min),He.expandByPoint(be),be.addVectors(He.max,Xi.max),He.expandByPoint(be)):(He.expandByPoint(Xi.min),He.expandByPoint(Xi.max))}He.getCenter(n);let s=0;for(let a=0,r=t.count;a<r;a++)be.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(be));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)be.fromBufferAttribute(o,l),c&&(pi.fromBufferAttribute(t,l),be.add(pi)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new N,c[C]=new N;const l=new N,h=new N,d=new N,u=new Xt,f=new Xt,_=new Xt,m=new N,g=new N;function p(C,y,x){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,x),u.fromBufferAttribute(a,C),f.fromBufferAttribute(a,y),_.fromBufferAttribute(a,x),h.sub(l),d.sub(l),f.sub(u),_.sub(u);const P=1/(f.x*_.y-_.x*f.y);isFinite(P)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-_.x).multiplyScalar(P),o[C].add(m),o[y].add(m),o[x].add(m),c[C].add(g),c[y].add(g),c[x].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let C=0,y=E.length;C<y;++C){const x=E[C],P=x.start,V=x.count;for(let G=P,j=P+V;G<j;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const b=new N,M=new N,L=new N,R=new N;function A(C){L.fromBufferAttribute(s,C),R.copy(L);const y=o[C];b.copy(y),b.sub(L.multiplyScalar(L.dot(y))).normalize(),M.crossVectors(R,y);const P=M.dot(c[C])<0?-1:1;r.setXYZW(C,b.x,b.y,b.z,P)}for(let C=0,y=E.length;C<y;++C){const x=E[C],P=x.start,V=x.count;for(let G=P,j=P+V;G<j;G+=3)A(t.getX(G+0)),A(t.getX(G+1)),A(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new N,a=new N,r=new N,o=new N,c=new N,l=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){const _=t.getX(u+0),m=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,a),d.subVectors(s,a),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,_=0;for(let m=0,g=c.length;m<g;m++){o.isInterleavedBufferAttribute?f=c[m]*o.data.stride+o.offset:f=c[m]*h;for(let p=0;p<h;p++)u[_++]=l[f++]}return new je(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,c=r.length;o<c;o++){const l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const a=t.morphAttributes;for(const l in a){const h=[],d=a[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ro=new de,Hn=new Hr,xs=new rs,Co=new N,Ms=new N,Ss=new N,ys=new N,Ta=new N,bs=new N,Po=new N,Es=new N;class T extends ge{constructor(t=new Ce,e=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(a&&o){bs.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const h=o[c],d=a[c];h!==0&&(Ta.fromBufferAttribute(d,t),r?bs.addScaledVector(Ta,h):bs.addScaledVector(Ta.sub(e),h))}e.add(bs)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(a),Hn.copy(t.ray).recast(t.near),!(xs.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(xs,Co)===null||Hn.origin.distanceToSquared(Co)>(t.far-t.near)**2))&&(Ro.copy(a).invert(),Hn.copy(t.ray).applyMatrix4(Ro),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,n){let s;const a=this.geometry,r=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,m=u.length;_<m;_++){const g=u[_],p=r[g.materialIndex],E=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=E,L=b;M<L;M+=3){const R=o.getX(M),A=o.getX(M+1),C=o.getX(M+2);s=ws(this,p,t,n,l,h,d,R,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let g=_,p=m;g<p;g+=3){const E=o.getX(g),b=o.getX(g+1),M=o.getX(g+2);s=ws(this,r,t,n,l,h,d,E,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let _=0,m=u.length;_<m;_++){const g=u[_],p=r[g.materialIndex],E=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=E,L=b;M<L;M+=3){const R=M,A=M+1,C=M+2;s=ws(this,p,t,n,l,h,d,R,A,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,f.start),m=Math.min(c.count,f.start+f.count);for(let g=_,p=m;g<p;g+=3){const E=g,b=g+1,M=g+2;s=ws(this,r,t,n,l,h,d,E,b,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function nd(i,t,e,n,s,a,r,o){let c;if(t.side===Fe?c=n.intersectTriangle(r,a,s,!0,o):c=n.intersectTriangle(s,a,r,t.side===Nn,o),c===null)return null;Es.copy(o),Es.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Es);return l<e.near||l>e.far?null:{distance:l,point:Es.clone(),object:i}}function ws(i,t,e,n,s,a,r,o,c,l){i.getVertexPosition(o,Ms),i.getVertexPosition(c,Ss),i.getVertexPosition(l,ys);const h=nd(i,t,e,n,Ms,Ss,ys,Po);if(h){const d=new N;en.getBarycoord(Po,Ms,Ss,ys,d),s&&(h.uv=en.getInterpolatedAttribute(s,o,c,l,d,new Xt)),a&&(h.uv1=en.getInterpolatedAttribute(a,o,c,l,d,new Xt)),r&&(h.normal=en.getInterpolatedAttribute(r,o,c,l,d,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new N,materialIndex:0};en.getNormal(Ms,Ss,ys,u.normal),h.face=u,h.barycoord=d}return h}class z extends Ce{constructor(t=1,e=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};const o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);const c=[],l=[],h=[],d=[];let u=0,f=0;_("z","y","x",-1,-1,n,e,t,r,a,0),_("z","y","x",1,-1,n,e,-t,r,a,1),_("x","z","y",1,1,t,n,e,s,r,2),_("x","z","y",1,-1,t,n,-e,s,r,3),_("x","y","z",1,-1,t,e,n,s,a,4),_("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2));function _(m,g,p,E,b,M,L,R,A,C,y){const x=M/A,P=L/C,V=M/2,G=L/2,j=R/2,X=A+1,B=C+1;let $=0,k=0;const at=new N;for(let ot=0;ot<B;ot++){const _t=ot*P-G;for(let It=0;It<X;It++){const Wt=It*x-V;at[m]=Wt*E,at[g]=_t*b,at[p]=j,l.push(at.x,at.y,at.z),at[m]=0,at[g]=0,at[p]=R>0?1:-1,h.push(at.x,at.y,at.z),d.push(It/A),d.push(1-ot/C),$+=1}}for(let ot=0;ot<C;ot++)for(let _t=0;_t<A;_t++){const It=u+_t+X*ot,Wt=u+_t+X*(ot+1),Z=u+(_t+1)+X*(ot+1),st=u+(_t+1)+X*ot;c.push(It,Wt,st),c.push(Wt,Z,st),k+=6}o.addGroup(f,k,y),f+=k,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new z(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Oi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function De(i){const t={};for(let e=0;e<i.length;e++){const n=Oi(i[e]);for(const s in n)t[s]=n[s]}return t}function id(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function el(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const sd={clone:Oi,merge:De};var ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fn extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=id(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nl extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Rn=new N,Lo=new Xt,Io=new Xt;class ke extends nl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Fi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ji*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fi*2*Math.atan(Math.tan(Ji*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rn.x,Rn.y).multiplyScalar(-t/Rn.z)}getViewSize(t,e){return this.getViewBounds(t,Lo,Io),e.subVectors(Io,Lo)}setViewOffset(t,e,n,s,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ji*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const mi=-90,gi=1;class od extends ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ke(mi,gi,t,e);s.layers=this.layers,this.add(s);const a=new ke(mi,gi,t,e);a.layers=this.layers,this.add(a);const r=new ke(mi,gi,t,e);r.layers=this.layers,this.add(r);const o=new ke(mi,gi,t,e);o.layers=this.layers,this.add(o);const c=new ke(mi,gi,t,e);c.layers=this.layers,this.add(c);const l=new ke(mi,gi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,r,o,c]=e;for(const l of e)this.remove(l);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class il extends Oe{constructor(t,e,n,s,a,r,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,n,s,a,r,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cd extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new il(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new z(5,5,5),a=new Fn({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Dn});a.uniforms.tEquirect.value=e;const r=new T(s,a),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=cn),new od(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(a)}}class Zn{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new Zn(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ld extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Aa=new N,hd=new N,dd=new zt;class $n{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Aa.subVectors(n,e).cross(hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Aa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||dd.getNormalMatrix(t),s=this.coplanarPoint(Aa).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vn=new rs,Ts=new N;class Vr{constructor(t=new $n,e=new $n,n=new $n,s=new $n,a=new $n,r=new $n){this.planes=[t,e,n,s,a,r]}set(t,e,n,s,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn){const n=this.planes,s=t.elements,a=s[0],r=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],_=s[9],m=s[10],g=s[11],p=s[12],E=s[13],b=s[14],M=s[15];if(n[0].setComponents(c-a,u-l,g-f,M-p).normalize(),n[1].setComponents(c+a,u+l,g+f,M+p).normalize(),n[2].setComponents(c+r,u+h,g+_,M+E).normalize(),n[3].setComponents(c-r,u-h,g-_,M-E).normalize(),n[4].setComponents(c-o,u-d,g-m,M-b).normalize(),e===xn)n[5].setComponents(c+o,u+d,g+m,M+b).normalize();else if(e===Vs)n[5].setComponents(o,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(t){return Vn.center.set(0,0,0),Vn.radius=.7071067811865476,Vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ts.x=s.normal.x>0?t.max.x:t.min.x,Ts.y=s.normal.y>0?t.max.y:t.min.y,Ts.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sl extends On{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Xs=new N,qs=new N,Do=new de,qi=new Hr,As=new rs,Ra=new N,Uo=new N;class ud extends ge{constructor(t=new Ce,e=new sl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,a=e.count;s<a;s++)Xs.fromBufferAttribute(e,s-1),qs.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Xs.distanceTo(qs);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(s),As.radius+=a,t.ray.intersectsSphere(As)===!1)return;Do.copy(s).invert(),qi.copy(t.ray).applyMatrix4(Do);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,r.start),_=Math.min(h.count,r.start+r.count);for(let m=f,g=_-1;m<g;m+=l){const p=h.getX(m),E=h.getX(m+1),b=Rs(this,t,qi,c,p,E);b&&e.push(b)}if(this.isLineLoop){const m=h.getX(_-1),g=h.getX(f),p=Rs(this,t,qi,c,m,g);p&&e.push(p)}}else{const f=Math.max(0,r.start),_=Math.min(u.count,r.start+r.count);for(let m=f,g=_-1;m<g;m+=l){const p=Rs(this,t,qi,c,m,m+1);p&&e.push(p)}if(this.isLineLoop){const m=Rs(this,t,qi,c,_-1,f);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Rs(i,t,e,n,s,a){const r=i.geometry.attributes.position;if(Xs.fromBufferAttribute(r,s),qs.fromBufferAttribute(r,a),e.distanceSqToSegment(Xs,qs,Ra,Uo)>n)return;Ra.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ra);if(!(c<t.near||c>t.far))return{distance:c,point:Uo.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const No=new N,Fo=new N;class fd extends ud{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,a=e.count;s<a;s+=2)No.fromBufferAttribute(e,s),Fo.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+No.distanceTo(Fo);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class al extends On{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Oo=new de,Ar=new Hr,Cs=new rs,Ps=new N;class pd extends ge{constructor(t=new Ce,e=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(s),Cs.radius+=a,t.ray.intersectsSphere(Cs)===!1)return;Oo.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(Oo);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,r.start),f=Math.min(l.count,r.start+r.count);for(let _=u,m=f;_<m;_++){const g=l.getX(_);Ps.fromBufferAttribute(d,g),Bo(Ps,g,c,s,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let _=u,m=f;_<m;_++)Ps.fromBufferAttribute(d,_),Bo(Ps,_,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){const o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Bo(i,t,e,n,s,a,r){const o=Ar.distanceSqToPoint(i);if(o<e){const c=new N;Ar.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Dt extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ve extends Oe{constructor(t,e,n,s,a,r,o,c,l){super(t,e,n,s,a,r,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rl extends Oe{constructor(t,e,n,s,a,r,o,c,l,h=wi){if(h!==wi&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===wi&&(n=ti),n===void 0&&h===Ui&&(n=Di),super(null,s,a,r,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class In extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const a=[],r=[],o=[],c=[],l=new N,h=new Xt;r.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(o,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vt extends Ce{constructor(t=1,e=1,n=1,s=32,a=1,r=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),a=Math.floor(a);const h=[],d=[],u=[],f=[];let _=0;const m=[],g=n/2;let p=0;E(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(f,2));function E(){const M=new N,L=new N;let R=0;const A=(e-t)/n;for(let C=0;C<=a;C++){const y=[],x=C/a,P=x*(e-t)+t;for(let V=0;V<=s;V++){const G=V/s,j=G*c+o,X=Math.sin(j),B=Math.cos(j);L.x=P*X,L.y=-x*n+g,L.z=P*B,d.push(L.x,L.y,L.z),M.set(X,A,B).normalize(),u.push(M.x,M.y,M.z),f.push(G,1-x),y.push(_++)}m.push(y)}for(let C=0;C<s;C++)for(let y=0;y<a;y++){const x=m[y][C],P=m[y+1][C],V=m[y+1][C+1],G=m[y][C+1];(t>0||y!==0)&&(h.push(x,P,G),R+=3),(e>0||y!==a-1)&&(h.push(P,V,G),R+=3)}l.addGroup(p,R,0),p+=R}function b(M){const L=_,R=new Xt,A=new N;let C=0;const y=M===!0?t:e,x=M===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,g*x,0),u.push(0,x,0),f.push(.5,.5),_++;const P=_;for(let V=0;V<=s;V++){const j=V/s*c+o,X=Math.cos(j),B=Math.sin(j);A.x=y*B,A.y=g*x,A.z=y*X,d.push(A.x,A.y,A.z),u.push(0,x,0),R.x=X*.5+.5,R.y=B*.5*x+.5,f.push(R.x,R.y),_++}for(let V=0;V<s;V++){const G=L+V,j=P+V;M===!0?h.push(j,j+1,G):h.push(j+1,j,G),C+=3}l.addGroup(p,C,M===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ln extends Vt{constructor(t=1,e=1,n=32,s=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,n,s,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new ln(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zs extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],r=[];o(s),l(n),h(),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(a.slice(),3)),this.setAttribute("uv",new me(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){const b=new N,M=new N,L=new N;for(let R=0;R<e.length;R+=3)f(e[R+0],b),f(e[R+1],M),f(e[R+2],L),c(b,M,L,E)}function c(E,b,M,L){const R=L+1,A=[];for(let C=0;C<=R;C++){A[C]=[];const y=E.clone().lerp(M,C/R),x=b.clone().lerp(M,C/R),P=R-C;for(let V=0;V<=P;V++)V===0&&C===R?A[C][V]=y:A[C][V]=y.clone().lerp(x,V/P)}for(let C=0;C<R;C++)for(let y=0;y<2*(R-C)-1;y++){const x=Math.floor(y/2);y%2===0?(u(A[C][x+1]),u(A[C+1][x]),u(A[C][x])):(u(A[C][x+1]),u(A[C+1][x+1]),u(A[C+1][x]))}}function l(E){const b=new N;for(let M=0;M<a.length;M+=3)b.x=a[M+0],b.y=a[M+1],b.z=a[M+2],b.normalize().multiplyScalar(E),a[M+0]=b.x,a[M+1]=b.y,a[M+2]=b.z}function h(){const E=new N;for(let b=0;b<a.length;b+=3){E.x=a[b+0],E.y=a[b+1],E.z=a[b+2];const M=g(E)/2/Math.PI+.5,L=p(E)/Math.PI+.5;r.push(M,1-L)}_(),d()}function d(){for(let E=0;E<r.length;E+=6){const b=r[E+0],M=r[E+2],L=r[E+4],R=Math.max(b,M,L),A=Math.min(b,M,L);R>.9&&A<.1&&(b<.2&&(r[E+0]+=1),M<.2&&(r[E+2]+=1),L<.2&&(r[E+4]+=1))}}function u(E){a.push(E.x,E.y,E.z)}function f(E,b){const M=E*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function _(){const E=new N,b=new N,M=new N,L=new N,R=new Xt,A=new Xt,C=new Xt;for(let y=0,x=0;y<a.length;y+=9,x+=6){E.set(a[y+0],a[y+1],a[y+2]),b.set(a[y+3],a[y+4],a[y+5]),M.set(a[y+6],a[y+7],a[y+8]),R.set(r[x+0],r[x+1]),A.set(r[x+2],r[x+3]),C.set(r[x+4],r[x+5]),L.copy(E).add(b).add(M).divideScalar(3);const P=g(L);m(R,x+0,E,P),m(A,x+2,b,P),m(C,x+4,M,P)}}function m(E,b,M,L){L<0&&E.x===1&&(r[b]=E.x-1),M.x===0&&M.z===0&&(r[b]=L/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.vertices,t.indices,t.radius,t.details)}}class Wr extends Zs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wr(t.radius,t.detail)}}class Ks extends Zs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ks(t.radius,t.detail)}}class pe extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,r=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],_=[],m=[],g=[];for(let p=0;p<h;p++){const E=p*u-r;for(let b=0;b<l;b++){const M=b*d-a;_.push(M,-E,0),m.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<o;E++){const b=E+l*p,M=E+l*(p+1),L=E+1+l*(p+1),R=E+1+l*p;f.push(b,M,R),f.push(M,L,R)}this.setIndex(f),this.setAttribute("position",new me(_,3)),this.setAttribute("normal",new me(m,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ue extends Ce{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+o,Math.PI);let l=0;const h=[],d=new N,u=new N,f=[],_=[],m=[],g=[];for(let p=0;p<=n;p++){const E=[],b=p/n;let M=0;p===0&&r===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){const R=L/e;d.x=-t*Math.cos(s+R*a)*Math.sin(r+b*o),d.y=t*Math.cos(r+b*o),d.z=t*Math.sin(s+R*a)*Math.sin(r+b*o),_.push(d.x,d.y,d.z),u.copy(d).normalize(),m.push(u.x,u.y,u.z),g.push(R+M,1-b),E.push(l++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){const b=h[p][E+1],M=h[p][E],L=h[p+1][E],R=h[p+1][E+1];(p!==0||r>0)&&f.push(b,M,R),(p!==n-1||c<Math.PI)&&f.push(M,L,R)}this.setIndex(f),this.setAttribute("position",new me(_,3)),this.setAttribute("normal",new me(m,3)),this.setAttribute("uv",new me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xr extends Ce{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const r=[],o=[],c=[],l=[],h=new N,d=new N,u=new N;for(let f=0;f<=n;f++)for(let _=0;_<=s;_++){const m=_/s*a,g=f/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(m),d.y=(t+e*Math.cos(g))*Math.sin(m),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(_/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=s;_++){const m=(s+1)*f+_-1,g=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,E=(s+1)*f+_;r.push(m,g,E),r.push(g,p,E)}this.setIndex(r),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class At extends On{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jt extends On{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zr,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Dr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class md extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gd extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Js extends ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _d extends Js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ca=new de,ko=new N,zo=new N;class qr{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ko.setFromMatrixPosition(t.matrixWorld),e.position.copy(ko),zo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zo),e.updateMatrixWorld(),Ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class vd extends qr{constructor(){super(new ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Fi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,a=t.distance||e.far;(n!==e.fov||s!==e.aspect||a!==e.far)&&(e.fov=n,e.aspect=s,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class ol extends Js{constructor(t,e,n=0,s=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=n,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new vd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Go=new de,$i=new N,Pa=new N;class xd extends qr{constructor(){super(new ke(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),$i.setFromMatrixPosition(t.matrixWorld),n.position.copy($i),Pa.copy(n.position),Pa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pa),n.updateMatrixWorld(),s.makeTranslation(-$i.x,-$i.y,-$i.z),Go.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go)}}class $r extends Js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class cl extends nl{constructor(t=-1,e=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,r=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Md extends qr{constructor(){super(new cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ho extends Js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Md}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Sd extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function Vo(i,t,e,n){const s=yd(n);switch(e){case zc:return i*t;case Hc:return i*t;case Vc:return i*t*2;case Wc:return i*t/s.components*s.byteLength;case Or:return i*t/s.components*s.byteLength;case Xc:return i*t*2/s.components*s.byteLength;case Br:return i*t*2/s.components*s.byteLength;case Gc:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case kr:return i*t*4/s.components*s.byteLength;case Ns:case Fs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Os:case Bs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nr:case sr:return Math.max(i,16)*Math.max(t,8)/4;case er:case ir:return Math.max(i,8)*Math.max(t,8)/2;case ar:case rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ur:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fr:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _r:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Sr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ks:case yr:case br:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Er:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wr:case Tr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yd(i){switch(i){case Sn:case Oc:return{byteLength:1,components:1};case ts:case Bc:case is:return{byteLength:2,components:1};case Nr:case Fr:return{byteLength:2,components:4};case ti:case Ur:case vn:return{byteLength:4,components:1};case kc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ir}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ir);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ll(){let i=null,t=!1,e=null,n=null;function s(a,r){e(a,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function bd(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,_)=>f.start-_.start);let u=0;for(let f=1;f<d.length;f++){const _=d[u],m=d[f];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++u,d[u]=m)}d.length=u+1;for(let f=0,_=d.length;f<_;f++){const m=d[f];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function r(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:a,update:r}}var Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wd=`#ifdef USE_ALPHAHASH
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
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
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
#endif`,Ld=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Id=`#ifdef USE_BATCHING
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
#endif`,Dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Od=`#ifdef USE_IRIDESCENCE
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
#endif`,Bd=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$d=`#define PI 3.141592653589793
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
} // validated`,Yd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tu="gl_FragColor = linearToOutputTexel( gl_FragColor );",eu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nu=`#ifdef USE_ENVMAP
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
#endif`,iu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,au=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ru=`#ifdef USE_ENVMAP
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
#endif`,ou=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,du=`#ifdef USE_GRADIENTMAP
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
}`,uu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mu=`uniform bool receiveShadow;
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
#endif`,gu=`#ifdef USE_ENVMAP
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
#endif`,_u=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Su=`PhysicalMaterial material;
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
#endif`,yu=`struct PhysicalMaterial {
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
}`,bu=`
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
#endif`,Eu=`#if defined( RE_IndirectDiffuse )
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
#endif`,wu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Au=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ru=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Du=`#if defined( USE_POINTS_UV )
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
#endif`,Uu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ou=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ku=`#ifdef USE_MORPHTARGETS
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
#endif`,zu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qu=`#ifdef USE_NORMALMAP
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
#endif`,$u=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yu=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ju=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ku=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ju=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,af=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lf=`float getShadowMask() {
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
}`,hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,uf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ff=`#ifdef USE_SKINNING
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
#endif`,pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vf=`#ifdef USE_TRANSMISSION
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
#endif`,xf=`#ifdef USE_TRANSMISSION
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ef=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wf=`uniform sampler2D t2D;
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
}`,Tf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Af=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`#include <common>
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
}`,Lf=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,If=`#define DISTANCE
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
}`,Df=`#define DISTANCE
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`uniform float scale;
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
}`,Of=`uniform vec3 diffuse;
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
}`,Bf=`#include <common>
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
}`,kf=`uniform vec3 diffuse;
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
}`,zf=`#define LAMBERT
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
}`,Gf=`#define LAMBERT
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
}`,Hf=`#define MATCAP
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
}`,Vf=`#define MATCAP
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
}`,Wf=`#define NORMAL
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
}`,Xf=`#define NORMAL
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
}`,qf=`#define PHONG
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
}`,$f=`#define PHONG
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
}`,Yf=`#define STANDARD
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
}`,jf=`#define STANDARD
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
}`,Zf=`#define TOON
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
}`,Kf=`#define TOON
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
}`,Jf=`uniform float size;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,tp=`#include <common>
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
}`,ep=`uniform vec3 color;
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
}`,np=`uniform float rotation;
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
}`,ip=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Ed,alphahash_pars_fragment:wd,alphamap_fragment:Td,alphamap_pars_fragment:Ad,alphatest_fragment:Rd,alphatest_pars_fragment:Cd,aomap_fragment:Pd,aomap_pars_fragment:Ld,batching_pars_vertex:Id,batching_vertex:Dd,begin_vertex:Ud,beginnormal_vertex:Nd,bsdfs:Fd,iridescence_fragment:Od,bumpmap_pars_fragment:Bd,clipping_planes_fragment:kd,clipping_planes_pars_fragment:zd,clipping_planes_pars_vertex:Gd,clipping_planes_vertex:Hd,color_fragment:Vd,color_pars_fragment:Wd,color_pars_vertex:Xd,color_vertex:qd,common:$d,cube_uv_reflection_fragment:Yd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Zd,displacementmap_vertex:Kd,emissivemap_fragment:Jd,emissivemap_pars_fragment:Qd,colorspace_fragment:tu,colorspace_pars_fragment:eu,envmap_fragment:nu,envmap_common_pars_fragment:iu,envmap_pars_fragment:su,envmap_pars_vertex:au,envmap_physical_pars_fragment:gu,envmap_vertex:ru,fog_vertex:ou,fog_pars_vertex:cu,fog_fragment:lu,fog_pars_fragment:hu,gradientmap_pars_fragment:du,lightmap_pars_fragment:uu,lights_lambert_fragment:fu,lights_lambert_pars_fragment:pu,lights_pars_begin:mu,lights_toon_fragment:_u,lights_toon_pars_fragment:vu,lights_phong_fragment:xu,lights_phong_pars_fragment:Mu,lights_physical_fragment:Su,lights_physical_pars_fragment:yu,lights_fragment_begin:bu,lights_fragment_maps:Eu,lights_fragment_end:wu,logdepthbuf_fragment:Tu,logdepthbuf_pars_fragment:Au,logdepthbuf_pars_vertex:Ru,logdepthbuf_vertex:Cu,map_fragment:Pu,map_pars_fragment:Lu,map_particle_fragment:Iu,map_particle_pars_fragment:Du,metalnessmap_fragment:Uu,metalnessmap_pars_fragment:Nu,morphinstance_vertex:Fu,morphcolor_vertex:Ou,morphnormal_vertex:Bu,morphtarget_pars_vertex:ku,morphtarget_vertex:zu,normal_fragment_begin:Gu,normal_fragment_maps:Hu,normal_pars_fragment:Vu,normal_pars_vertex:Wu,normal_vertex:Xu,normalmap_pars_fragment:qu,clearcoat_normal_fragment_begin:$u,clearcoat_normal_fragment_maps:Yu,clearcoat_pars_fragment:ju,iridescence_pars_fragment:Zu,opaque_fragment:Ku,packing:Ju,premultiplied_alpha_fragment:Qu,project_vertex:tf,dithering_fragment:ef,dithering_pars_fragment:nf,roughnessmap_fragment:sf,roughnessmap_pars_fragment:af,shadowmap_pars_fragment:rf,shadowmap_pars_vertex:of,shadowmap_vertex:cf,shadowmask_pars_fragment:lf,skinbase_vertex:hf,skinning_pars_vertex:df,skinning_vertex:uf,skinnormal_vertex:ff,specularmap_fragment:pf,specularmap_pars_fragment:mf,tonemapping_fragment:gf,tonemapping_pars_fragment:_f,transmission_fragment:vf,transmission_pars_fragment:xf,uv_pars_fragment:Mf,uv_pars_vertex:Sf,uv_vertex:yf,worldpos_vertex:bf,background_vert:Ef,background_frag:wf,backgroundCube_vert:Tf,backgroundCube_frag:Af,cube_vert:Rf,cube_frag:Cf,depth_vert:Pf,depth_frag:Lf,distanceRGBA_vert:If,distanceRGBA_frag:Df,equirect_vert:Uf,equirect_frag:Nf,linedashed_vert:Ff,linedashed_frag:Of,meshbasic_vert:Bf,meshbasic_frag:kf,meshlambert_vert:zf,meshlambert_frag:Gf,meshmatcap_vert:Hf,meshmatcap_frag:Vf,meshnormal_vert:Wf,meshnormal_frag:Xf,meshphong_vert:qf,meshphong_frag:$f,meshphysical_vert:Yf,meshphysical_frag:jf,meshtoon_vert:Zf,meshtoon_frag:Kf,points_vert:Jf,points_frag:Qf,shadow_vert:tp,shadow_frag:ep,sprite_vert:np,sprite_frag:ip},lt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},rn={basic:{uniforms:De([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:De([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:De([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:De([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:De([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:De([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:De([lt.points,lt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:De([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:De([lt.common,lt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:De([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:De([lt.sprite,lt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:De([lt.common,lt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:De([lt.lights,lt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};rn.physical={uniforms:De([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Ls={r:0,b:0,g:0},Wn=new an,sp=new de;function ap(i,t,e,n,s,a,r){const o=new Bt(0);let c=a===!0?0:1,l,h,d=null,u=0,f=null;function _(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function m(b){let M=!1;const L=_(b);L===null?p(o,c):L&&L.isColor&&(p(L,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){const L=_(M);L&&(L.isCubeTexture||L.mapping===js)?(h===void 0&&(h=new T(new z(1,1,1),new Fn({name:"BackgroundCubeMaterial",uniforms:Oi(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wn.copy(M.backgroundRotation),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sp.makeRotationFromEuler(Wn)),h.material.toneMapped=ie.getTransfer(L.colorSpace)!==oe,(d!==L||u!==L.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=L,u=L.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new T(new pe(2,2),new Fn({name:"BackgroundMaterial",uniforms:Oi(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ie.getTransfer(L.colorSpace)!==oe,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||u!==L.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=L,u=L.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,M){b.getRGB(Ls,el(i)),n.buffers.color.setClear(Ls.r,Ls.g,Ls.b,M,r)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:m,addToRenderList:g,dispose:E}}function rp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let a=s,r=!1;function o(x,P,V,G,j){let X=!1;const B=d(G,V,P);a!==B&&(a=B,l(a.object)),X=f(x,G,V,j),X&&_(x,G,V,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,M(x,P,V,G),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,P,V){const G=V.wireframe===!0;let j=n[x.id];j===void 0&&(j={},n[x.id]=j);let X=j[P.id];X===void 0&&(X={},j[P.id]=X);let B=X[G];return B===void 0&&(B=u(c()),X[G]=B),B}function u(x){const P=[],V=[],G=[];for(let j=0;j<e;j++)P[j]=0,V[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:V,attributeDivisors:G,object:x,attributes:{},index:null}}function f(x,P,V,G){const j=a.attributes,X=P.attributes;let B=0;const $=V.getAttributes();for(const k in $)if($[k].location>=0){const ot=j[k];let _t=X[k];if(_t===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(_t=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(_t=x.instanceColor)),ot===void 0||ot.attribute!==_t||_t&&ot.data!==_t.data)return!0;B++}return a.attributesNum!==B||a.index!==G}function _(x,P,V,G){const j={},X=P.attributes;let B=0;const $=V.getAttributes();for(const k in $)if($[k].location>=0){let ot=X[k];ot===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor));const _t={};_t.attribute=ot,ot&&ot.data&&(_t.data=ot.data),j[k]=_t,B++}a.attributes=j,a.attributesNum=B,a.index=G}function m(){const x=a.newAttributes;for(let P=0,V=x.length;P<V;P++)x[P]=0}function g(x){p(x,0)}function p(x,P){const V=a.newAttributes,G=a.enabledAttributes,j=a.attributeDivisors;V[x]=1,G[x]===0&&(i.enableVertexAttribArray(x),G[x]=1),j[x]!==P&&(i.vertexAttribDivisor(x,P),j[x]=P)}function E(){const x=a.newAttributes,P=a.enabledAttributes;for(let V=0,G=P.length;V<G;V++)P[V]!==x[V]&&(i.disableVertexAttribArray(V),P[V]=0)}function b(x,P,V,G,j,X,B){B===!0?i.vertexAttribIPointer(x,P,V,j,X):i.vertexAttribPointer(x,P,V,G,j,X)}function M(x,P,V,G){m();const j=G.attributes,X=V.getAttributes(),B=P.defaultAttributeValues;for(const $ in X){const k=X[$];if(k.location>=0){let at=j[$];if(at===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(at=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(at=x.instanceColor)),at!==void 0){const ot=at.normalized,_t=at.itemSize,It=t.get(at);if(It===void 0)continue;const Wt=It.buffer,Z=It.type,st=It.bytesPerElement,gt=Z===i.INT||Z===i.UNSIGNED_INT||at.gpuType===Ur;if(at.isInterleavedBufferAttribute){const ct=at.data,nt=ct.stride,vt=at.offset;if(ct.isInstancedInterleavedBuffer){for(let Et=0;Et<k.locationSize;Et++)p(k.location+Et,ct.meshPerAttribute);x.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Et=0;Et<k.locationSize;Et++)g(k.location+Et);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Et=0;Et<k.locationSize;Et++)b(k.location+Et,_t/k.locationSize,Z,ot,nt*st,(vt+_t/k.locationSize*Et)*st,gt)}else{if(at.isInstancedBufferAttribute){for(let ct=0;ct<k.locationSize;ct++)p(k.location+ct,at.meshPerAttribute);x.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ct=0;ct<k.locationSize;ct++)g(k.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let ct=0;ct<k.locationSize;ct++)b(k.location+ct,_t/k.locationSize,Z,ot,_t*st,_t/k.locationSize*ct*st,gt)}}else if(B!==void 0){const ot=B[$];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(k.location,ot);break;case 3:i.vertexAttrib3fv(k.location,ot);break;case 4:i.vertexAttrib4fv(k.location,ot);break;default:i.vertexAttrib1fv(k.location,ot)}}}}E()}function L(){C();for(const x in n){const P=n[x];for(const V in P){const G=P[V];for(const j in G)h(G[j].object),delete G[j];delete P[V]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const V in P){const G=P[V];for(const j in G)h(G[j].object),delete G[j];delete P[V]}delete n[x.id]}function A(x){for(const P in n){const V=n[P];if(V[x.id]===void 0)continue;const G=V[x.id];for(const j in G)h(G[j].object),delete G[j];delete V[x.id]}}function C(){y(),r=!0,a!==s&&(a=s,l(a.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:m,enableAttribute:g,disableUnusedAttributes:E}}function op(i,t,e){let n;function s(l){n=l}function a(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let _=0;_<d;_++)f+=h[_];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<l.length;_++)r(l[_],h[_],u[_]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let _=0;for(let m=0;m<d;m++)_+=h[m]*u[m];e.update(_,n,1)}}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function cp(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==nn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===is&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Sn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:L,maxSamples:R}}function lp(i){const t=this;let e=null,n=0,s=!1,a=!1;const r=new $n,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const _=d.clippingPlanes,m=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||a&&!g)a?h(null):l();else{const E=a?0:n,b=E*4;let M=p.clippingState||null;c.value=M,M=h(_,u,b,f);for(let L=0;L!==b;++L)M[L]=e[L];p.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,_){const m=d!==null?d.length:0;let g=null;if(m!==0){if(g=c.value,_!==!0||g===null){const p=f+m*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,M=f;b!==m;++b,M+=4)r.copy(d[b]).applyMatrix4(E,o),r.normal.toArray(g,M),g[M+3]=r.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function hp(i){let t=new WeakMap;function e(r,o){return o===Ja?r.mapping=Pi:o===Qa&&(r.mapping=Li),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ja||o===Qa)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new cd(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const o=r.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}const yi=4,Wo=[.125,.215,.35,.446,.526,.582],Kn=20,La=new cl,Xo=new Bt;let Ia=null,Da=0,Ua=0,Na=!1;const Yn=(1+Math.sqrt(5))/2,_i=1/Yn,qo=[new N(-Yn,_i,0),new N(Yn,_i,0),new N(-_i,0,Yn),new N(_i,0,Yn),new N(0,Yn,-_i),new N(0,Yn,_i),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class $o{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ia=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ia,Da,Ua),this._renderer.xr.enabled=Na,t.scissorTest=!1,Is(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===Li?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ia=this._renderer.getRenderTarget(),Da=this._renderer.getActiveCubeFace(),Ua=this._renderer.getActiveMipmapLevel(),Na=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:is,format:nn,colorSpace:Ni,depthBuffer:!1},s=Yo(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yo(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dp(a)),this._blurMaterial=up(a,t,e)}return s}_compileMaterial(t){const e=new T(this._lodPlanes[0],t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,n,s){const o=new ke(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Xo),h.toneMapping=Un,h.autoClear=!1;const f=new mt({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),_=new T(new z,f);let m=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,m=!0):(f.color.copy(Xo),m=!0);for(let p=0;p<6;p++){const E=p%3;E===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):E===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const b=this._cubeSize;Is(s,E*b,p>2?b:0,b,b),h.setRenderTarget(s),m&&h.render(_,o),h.render(t,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Pi||t.mapping===Li;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jo());const a=s?this._cubemapMaterial:this._equirectMaterial,r=new T(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const c=this._cubeSize;Is(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,La)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=qo[(s-a-1)%qo.length];this._blur(t,a-1,a,r,o)}e.autoClear=n}_blur(t,e,n,s,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",a),this._halfBlur(r,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,r,o){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new T(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,_=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*Kn-1),m=a/_,g=isFinite(a)?1+Math.floor(h*m):Kn;g>Kn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Kn}`);const p=[];let E=0;for(let A=0;A<Kn;++A){const C=A/m,y=Math.exp(-C*C/2);p.push(y),A===0?E+=y:A<g&&(E+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/E;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:b}=this;u.dTheta.value=_,u.mipInt.value=b-n;const M=this._sizeLods[s],L=3*M*(s>b-yi?s-b+yi:0),R=4*(this._cubeSize-M);Is(e,L,R,3*M,2*M),c.setRenderTarget(e),c.render(d,La)}}function dp(i){const t=[],e=[],n=[];let s=i;const a=i-yi+1+Wo.length;for(let r=0;r<a;r++){const o=Math.pow(2,s);e.push(o);let c=1/o;r>i-yi?c=Wo[r-i+yi-1]:r===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,_=6,m=3,g=2,p=1,E=new Float32Array(m*_*f),b=new Float32Array(g*_*f),M=new Float32Array(p*_*f);for(let R=0;R<f;R++){const A=R%3*2/3-1,C=R>2?0:-1,y=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];E.set(y,m*_*R),b.set(u,g*_*R);const x=[R,R,R,R,R,R];M.set(x,p*_*R)}const L=new Ce;L.setAttribute("position",new je(E,m)),L.setAttribute("uv",new je(b,g)),L.setAttribute("faceIndex",new je(M,p)),t.push(L),s>yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Yo(i,t,e){const n=new ei(i,t,e);return n.texture.mapping=js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Is(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function up(i,t,e){const n=new Float32Array(Kn),s=new N(0,1,0);return new Fn({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yr(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function jo(){return new Fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yr(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Zo(){return new Fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Yr(){return`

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
	`}function fp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ja||c===Qa,h=c===Pi||c===Li;if(l||h){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new $o(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new $o(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function a(o){const c=o.target;c.removeEventListener("dispose",a);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function pp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Mi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mp(i,t,e,n){const s={},a=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const _ in u.attributes)t.remove(u.attributes[_]);u.removeEventListener("dispose",r),delete s[u.id];const f=a.get(u);f&&(t.remove(f),a.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,_=d.attributes.position;let m=0;if(f!==null){const E=f.array;m=f.version;for(let b=0,M=E.length;b<M;b+=3){const L=E[b+0],R=E[b+1],A=E[b+2];u.push(L,R,R,A,A,L)}}else if(_!==void 0){const E=_.array;m=_.version;for(let b=0,M=E.length/3-1;b<M;b+=3){const L=b+0,R=b+1,A=b+2;u.push(L,R,R,A,A,L)}}else return;const g=new(Yc(u)?tl:Qc)(u,1);g.version=m;const p=a.get(d);p&&t.remove(p),a.set(d,g)}function h(d){const u=a.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return a.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function gp(i,t,e){let n;function s(u){n=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,a,u*r),e.update(f,n,1)}function l(u,f,_){_!==0&&(i.drawElementsInstanced(n,f,a,u*r,_),e.update(f,n,_))}function h(u,f,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,u,0,_);let g=0;for(let p=0;p<_;p++)g+=f[p];e.update(g,n,1)}function d(u,f,_,m){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/r,f[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,a,u,0,m,0,_);let p=0;for(let E=0;E<_;E++)p+=f[E]*m[E];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function _p(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(a/3);break;case i.LINES:e.lines+=o*(a/2);break;case i.LINE_STRIP:e.lines+=o*(a-1);break;case i.LINE_LOOP:e.lines+=o*a;break;case i.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vp(i,t,e){const n=new WeakMap,s=new ce;function a(r,o,c){const l=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let x=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const _=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;_===!0&&(M=1),m===!0&&(M=2),g===!0&&(M=3);let L=o.attributes.position.count*M,R=1;L>t.maxTextureSize&&(R=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const A=new Float32Array(L*R*4*d),C=new Zc(A,L,R,d);C.type=vn,C.needsUpdate=!0;const y=M*4;for(let P=0;P<d;P++){const V=p[P],G=E[P],j=b[P],X=L*R*4*P;for(let B=0;B<V.count;B++){const $=B*y;_===!0&&(s.fromBufferAttribute(V,B),A[X+$+0]=s.x,A[X+$+1]=s.y,A[X+$+2]=s.z,A[X+$+3]=0),m===!0&&(s.fromBufferAttribute(G,B),A[X+$+4]=s.x,A[X+$+5]=s.y,A[X+$+6]=s.z,A[X+$+7]=0),g===!0&&(s.fromBufferAttribute(j,B),A[X+$+8]=s.x,A[X+$+9]=s.y,A[X+$+10]=s.z,A[X+$+11]=j.itemSize===4?s.w:1)}}u={count:d,texture:C,size:new Xt(L,R)},n.set(o,u),o.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let _=0;for(let g=0;g<l.length;g++)_+=l[g];const m=o.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:a}}function xp(i,t,e,n){let s=new WeakMap;function a(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function r(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:r}}const hl=new Oe,Ko=new rl(1,1),dl=new Zc,ul=new qh,fl=new il,Jo=[],Qo=[],tc=new Float32Array(16),ec=new Float32Array(9),nc=new Float32Array(4);function zi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=Jo[s];if(a===void 0&&(a=new Float32Array(s),Jo[s]=a),t!==0){n.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(a,o)}return a}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qs(i,t){let e=Qo[t];e===void 0&&(e=new Int32Array(t),Qo[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Sp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function yp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Ep(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;nc.set(n),i.uniformMatrix2fv(this.addr,!1,nc),ye(e,n)}}function wp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;ec.set(n),i.uniformMatrix3fv(this.addr,!1,ec),ye(e,n)}}function Tp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(Se(e,n))return;tc.set(n),i.uniformMatrix4fv(this.addr,!1,tc),ye(e,n)}}function Ap(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function Cp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Pp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function Lp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function Dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function Up(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function Np(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(Ko.compareFunction=$c,a=Ko):a=hl,e.setTexture2D(t||a,s)}function Fp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ul,s)}function Op(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fl,s)}function Bp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dl,s)}function kp(i){switch(i){case 5126:return Mp;case 35664:return Sp;case 35665:return yp;case 35666:return bp;case 35674:return Ep;case 35675:return wp;case 35676:return Tp;case 5124:case 35670:return Ap;case 35667:case 35671:return Rp;case 35668:case 35672:return Cp;case 35669:case 35673:return Pp;case 5125:return Lp;case 36294:return Ip;case 36295:return Dp;case 36296:return Up;case 35678:case 36198:case 36298:case 36306:case 35682:return Np;case 35679:case 36299:case 36307:return Fp;case 35680:case 36300:case 36308:case 36293:return Op;case 36289:case 36303:case 36311:case 36292:return Bp}}function zp(i,t){i.uniform1fv(this.addr,t)}function Gp(i,t){const e=zi(t,this.size,2);i.uniform2fv(this.addr,e)}function Hp(i,t){const e=zi(t,this.size,3);i.uniform3fv(this.addr,e)}function Vp(i,t){const e=zi(t,this.size,4);i.uniform4fv(this.addr,e)}function Wp(i,t){const e=zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xp(i,t){const e=zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qp(i,t){const e=zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $p(i,t){i.uniform1iv(this.addr,t)}function Yp(i,t){i.uniform2iv(this.addr,t)}function jp(i,t){i.uniform3iv(this.addr,t)}function Zp(i,t){i.uniform4iv(this.addr,t)}function Kp(i,t){i.uniform1uiv(this.addr,t)}function Jp(i,t){i.uniform2uiv(this.addr,t)}function Qp(i,t){i.uniform3uiv(this.addr,t)}function tm(i,t){i.uniform4uiv(this.addr,t)}function em(i,t,e){const n=this.cache,s=t.length,a=Qs(e,s);Se(n,a)||(i.uniform1iv(this.addr,a),ye(n,a));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||hl,a[r])}function nm(i,t,e){const n=this.cache,s=t.length,a=Qs(e,s);Se(n,a)||(i.uniform1iv(this.addr,a),ye(n,a));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||ul,a[r])}function im(i,t,e){const n=this.cache,s=t.length,a=Qs(e,s);Se(n,a)||(i.uniform1iv(this.addr,a),ye(n,a));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||fl,a[r])}function sm(i,t,e){const n=this.cache,s=t.length,a=Qs(e,s);Se(n,a)||(i.uniform1iv(this.addr,a),ye(n,a));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||dl,a[r])}function am(i){switch(i){case 5126:return zp;case 35664:return Gp;case 35665:return Hp;case 35666:return Vp;case 35674:return Wp;case 35675:return Xp;case 35676:return qp;case 5124:case 35670:return $p;case 35667:case 35671:return Yp;case 35668:case 35672:return jp;case 35669:case 35673:return Zp;case 5125:return Kp;case 36294:return Jp;case 36295:return Qp;case 36296:return tm;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return nm;case 35680:case 36300:case 36308:case 36293:return im;case 36289:case 36303:case 36311:case 36292:return sm}}class rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kp(e.type)}}class om{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=am(e.type)}}class cm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,r=s.length;a!==r;++a){const o=s[a];o.setValue(t,e[o.id],n)}}}const Fa=/(\w+)(\])?(\[|\.)?/g;function ic(i,t){i.seq.push(t),i.map[t.id]=t}function lm(i,t,e){const n=i.name,s=n.length;for(Fa.lastIndex=0;;){const a=Fa.exec(n),r=Fa.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&r+2===s){ic(e,l===void 0?new rm(o,i,t):new om(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new cm(o),ic(e,d)),e=d}}}class zs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),r=t.getUniformLocation(e,a.name);lm(a,r,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,r=e.length;a!==r;++a){const o=e[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function sc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const hm=37297;let dm=0;function um(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=s;r<a;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const ac=new zt;function fm(i){ie._getMatrix(ac,ie.workingColorSpace,i);const t=`mat3( ${ac.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Hs:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+um(i.getShaderSource(t),r)}else return s}function pm(i,t){const e=fm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mm(i,t){let e;switch(t){case sh:e="Linear";break;case ah:e="Reinhard";break;case rh:e="Cineon";break;case Nc:e="ACESFilmic";break;case ch:e="AgX";break;case lh:e="Neutral";break;case oh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ds=new N;function gm(){ie.getLuminanceCoefficients(Ds);const i=Ds.x.toFixed(4),t=Ds.y.toFixed(4),e=Ds.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function vm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),r=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function Zi(i){return i!==""}function oc(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Mm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rr(i){return i.replace(Mm,ym)}const Sm=new Map;function ym(i,t){let e=Ht[t];if(e===void 0){const n=Sm.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rr(e)}const bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lc(i){return i.replace(bm,Em)}function Em(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function hc(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function wm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Pi:case Li:t="ENVMAP_TYPE_CUBE";break;case js:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Am(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Li:t="ENVMAP_MODE_REFRACTION";break}return t}function Rm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dr:t="ENVMAP_BLENDING_MULTIPLY";break;case nh:t="ENVMAP_BLENDING_MIX";break;case ih:t="ENVMAP_BLENDING_ADD";break}return t}function Cm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pm(i,t,e,n){const s=i.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const c=wm(e),l=Tm(e),h=Am(e),d=Rm(e),u=Cm(e),f=_m(e),_=vm(a),m=s.createProgram();let g,p,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Zi).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Zi).join(`
`),p.length>0&&(p+=`
`)):(g=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),p=[hc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Un?"#define TONE_MAPPING":"",e.toneMapping!==Un?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Un?mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,pm("linearToOutputTexel",e.outputColorSpace),gm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),r=Rr(r),r=oc(r,e),r=cc(r,e),o=Rr(o),o=oc(o,e),o=cc(o,e),r=lc(r),o=lc(o),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===po?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===po?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=E+g+r,M=E+p+o,L=sc(s,s.VERTEX_SHADER,b),R=sc(s,s.FRAGMENT_SHADER,M);s.attachShader(m,L),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(P){if(i.debug.checkShaderErrors){const V=s.getProgramInfoLog(m).trim(),G=s.getShaderInfoLog(L).trim(),j=s.getShaderInfoLog(R).trim();let X=!0,B=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,L,R);else{const $=rc(s,L,"vertex"),k=rc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+$+`
`+k)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(G===""||j==="")&&(B=!1);B&&(P.diagnostics={runnable:X,programLog:V,vertexShader:{log:G,prefix:g},fragmentShader:{log:j,prefix:p}})}s.deleteShader(L),s.deleteShader(R),C=new zs(s,m),y=xm(s,m)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(m,hm)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dm++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=L,this.fragmentShader=R,this}let Lm=0;class Im{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dm(t),e.set(t,n)),n}}class Dm{constructor(t){this.id=Lm++,this.code=t,this.usedTimes=0}}function Um(i,t,e,n,s,a,r){const o=new Kc,c=new Im,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,x,P,V,G){const j=V.fog,X=G.geometry,B=y.isMeshStandardMaterial?V.environment:null,$=(y.isMeshStandardMaterial?e:t).get(y.envMap||B),k=$&&$.mapping===js?$.image.height:null,at=_[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));const ot=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,_t=ot!==void 0?ot.length:0;let It=0;X.morphAttributes.position!==void 0&&(It=1),X.morphAttributes.normal!==void 0&&(It=2),X.morphAttributes.color!==void 0&&(It=3);let Wt,Z,st,gt;if(at){const re=rn[at];Wt=re.vertexShader,Z=re.fragmentShader}else Wt=y.vertexShader,Z=y.fragmentShader,c.update(y),st=c.getVertexShaderID(y),gt=c.getFragmentShaderID(y);const ct=i.getRenderTarget(),nt=i.state.buffers.depth.getReversed(),vt=G.isInstancedMesh===!0,Et=G.isBatchedMesh===!0,qt=!!y.map,Ft=!!y.matcap,Zt=!!$,I=!!y.aoMap,Pe=!!y.lightMap,Kt=!!y.bumpMap,Jt=!!y.normalMap,Rt=!!y.displacementMap,he=!!y.emissiveMap,Tt=!!y.metalnessMap,w=!!y.roughnessMap,v=y.anisotropy>0,H=y.clearcoat>0,J=y.dispersion>0,et=y.iridescence>0,K=y.sheen>0,wt=y.transmission>0,ut=v&&!!y.anisotropyMap,Mt=H&&!!y.clearcoatMap,te=H&&!!y.clearcoatNormalMap,rt=H&&!!y.clearcoatRoughnessMap,St=et&&!!y.iridescenceMap,Lt=et&&!!y.iridescenceThicknessMap,Ut=K&&!!y.sheenColorMap,yt=K&&!!y.sheenRoughnessMap,Qt=!!y.specularMap,Gt=!!y.specularColorMap,le=!!y.specularIntensityMap,U=wt&&!!y.transmissionMap,ht=wt&&!!y.thicknessMap,Y=!!y.gradientMap,Q=!!y.alphaMap,pt=y.alphaTest>0,ft=!!y.alphaHash,kt=!!y.extensions;let _e=Un;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(_e=i.toneMapping);const Te={shaderID:at,shaderType:y.type,shaderName:y.name,vertexShader:Wt,fragmentShader:Z,defines:y.defines,customVertexShaderID:st,customFragmentShaderID:gt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Et,batchingColor:Et&&G._colorsTexture!==null,instancing:vt,instancingColor:vt&&G.instanceColor!==null,instancingMorph:vt&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ni,alphaToCoverage:!!y.alphaToCoverage,map:qt,matcap:Ft,envMap:Zt,envMapMode:Zt&&$.mapping,envMapCubeUVHeight:k,aoMap:I,lightMap:Pe,bumpMap:Kt,normalMap:Jt,displacementMap:u&&Rt,emissiveMap:he,normalMapObjectSpace:Jt&&y.normalMapType===fh,normalMapTangentSpace:Jt&&y.normalMapType===zr,metalnessMap:Tt,roughnessMap:w,anisotropy:v,anisotropyMap:ut,clearcoat:H,clearcoatMap:Mt,clearcoatNormalMap:te,clearcoatRoughnessMap:rt,dispersion:J,iridescence:et,iridescenceMap:St,iridescenceThicknessMap:Lt,sheen:K,sheenColorMap:Ut,sheenRoughnessMap:yt,specularMap:Qt,specularColorMap:Gt,specularIntensityMap:le,transmission:wt,transmissionMap:U,thicknessMap:ht,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Ei&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:pt,alphaHash:ft,combine:y.combine,mapUv:qt&&m(y.map.channel),aoMapUv:I&&m(y.aoMap.channel),lightMapUv:Pe&&m(y.lightMap.channel),bumpMapUv:Kt&&m(y.bumpMap.channel),normalMapUv:Jt&&m(y.normalMap.channel),displacementMapUv:Rt&&m(y.displacementMap.channel),emissiveMapUv:he&&m(y.emissiveMap.channel),metalnessMapUv:Tt&&m(y.metalnessMap.channel),roughnessMapUv:w&&m(y.roughnessMap.channel),anisotropyMapUv:ut&&m(y.anisotropyMap.channel),clearcoatMapUv:Mt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:te&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:yt&&m(y.sheenRoughnessMap.channel),specularMapUv:Qt&&m(y.specularMap.channel),specularColorMapUv:Gt&&m(y.specularColorMap.channel),specularIntensityMapUv:le&&m(y.specularIntensityMap.channel),transmissionMapUv:U&&m(y.transmissionMap.channel),thicknessMapUv:ht&&m(y.thicknessMap.channel),alphaMapUv:Q&&m(y.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Jt||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(qt||Q),fog:!!j,useFog:y.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:nt,skinning:G.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:It,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:qt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===oe,decodeVideoTextureEmissive:he&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===oe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===_n,flipSided:y.side===Fe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:kt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&y.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)x.push(P),x.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(E(x,y),b(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function E(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function b(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const x=_[y.type];let P;if(x){const V=rn[x];P=sd.clone(V.uniforms)}else P=y.uniforms;return P}function L(y,x){let P;for(let V=0,G=h.length;V<G;V++){const j=h[V];if(j.cacheKey===x){P=j,++P.usedTimes;break}}return P===void 0&&(P=new Pm(i,x,y,a),h.push(P)),P}function R(y){if(--y.usedTimes===0){const x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function A(y){c.remove(y)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:M,acquireProgram:L,releaseProgram:R,releaseShaderCache:A,programs:h,dispose:C}}function Nm(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,c){i.get(r)[o]=c}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Fm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function uc(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function r(d,u,f,_,m,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=m,p.group=g),t++,p}function o(d,u,f,_,m,g){const p=r(d,u,f,_,m,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,_,m,g){const p=r(d,u,f,_,m,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Fm),n.length>1&&n.sort(u||dc),s.length>1&&s.sort(u||dc)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:o,unshift:c,finish:h,sort:l}}function Om(){let i=new WeakMap;function t(n,s){const a=i.get(n);let r;return a===void 0?(r=new uc,i.set(n,[r])):s>=a.length?(r=new uc,a.push(r)):r=a[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Bt};break;case"SpotLight":e={position:new N,direction:new N,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function km(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zm=0;function Gm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hm(i){const t=new Bm,e=km(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,a=new de,r=new de;function o(l){let h=0,d=0,u=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,_=0,m=0,g=0,p=0,E=0,b=0,M=0,L=0,R=0,A=0;l.sort(Gm);for(let y=0,x=l.length;y<x;y++){const P=l[y],V=P.color,G=P.intensity,j=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=V.r*G,d+=V.g*G,u+=V.b*G;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],G);A++}else if(P.isDirectionalLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,k=e.get(P);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=P.shadow.matrix,E++}n.directional[f]=B,f++}else if(P.isSpotLight){const B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(V).multiplyScalar(G),B.distance=j,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[m]=B;const $=P.shadow;if(P.map&&(n.spotLightMap[L]=P.map,L++,$.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[m]=$.matrix,P.castShadow){const k=e.get(P);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.spotShadow[m]=k,n.spotShadowMap[m]=X,M++}m++}else if(P.isRectAreaLight){const B=t.get(P);B.color.copy(V).multiplyScalar(G),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=B,g++}else if(P.isPointLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){const $=P.shadow,k=e.get(P);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,n.pointShadow[_]=k,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=P.shadow.matrix,b++}n.point[_]=B,_++}else if(P.isHemisphereLight){const B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(G),B.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==_||C.spotLength!==m||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==E||C.numPointShadows!==b||C.numSpotShadows!==M||C.numSpotMaps!==L||C.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=m,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+L-R,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,C.directionalLength=f,C.pointLength=_,C.spotLength=m,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=E,C.numPointShadows=b,C.numSpotShadows=M,C.numSpotMaps=L,C.numLightProbes=A,n.version=zm++)}function c(l,h){let d=0,u=0,f=0,_=0,m=0;const g=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){const b=l[p];if(b.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(b.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(b.isRectAreaLight){const M=n.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),r.identity(),a.copy(b.matrixWorld),a.premultiply(g),r.extractRotation(a),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),_++}else if(b.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const M=n.hemi[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function fc(i){const t=new Hm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function a(h){e.push(h)}function r(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:r}}function Vm(i){let t=new WeakMap;function e(s,a=0){const r=t.get(s);let o;return r===void 0?(o=new fc(i),t.set(s,[o])):a>=r.length?(o=new fc(i),r.push(o)):o=r[a],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Wm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xm=`uniform sampler2D shadow_pass;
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
}`;function qm(i,t,e){let n=new Vr;const s=new Xt,a=new Xt,r=new ce,o=new md({depthPacking:uh}),c=new gd,l={},h=e.maxTextureSize,d={[Nn]:Fe,[Fe]:Nn,[_n]:_n},u=new Fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Wm,fragmentShader:Xm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const _=new Ce;_.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new T(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let p=this.type;this.render=function(R,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const y=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Dn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const G=p!==gn&&this.type===gn,j=p===gn&&this.type!==gn;for(let X=0,B=R.length;X<B;X++){const $=R[X],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const at=k.getFrameExtents();if(s.multiply(at),a.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(a.x=Math.floor(h/at.x),s.x=a.x*at.x,k.mapSize.x=a.x),s.y>h&&(a.y=Math.floor(h/at.y),s.y=a.y*at.y,k.mapSize.y=a.y)),k.map===null||G===!0||j===!0){const _t=this.type!==gn?{minFilter:sn,magFilter:sn}:{};k.map!==null&&k.map.dispose(),k.map=new ei(s.x,s.y,_t),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const ot=k.getViewportCount();for(let _t=0;_t<ot;_t++){const It=k.getViewport(_t);r.set(a.x*It.x,a.y*It.y,a.x*It.z,a.y*It.w),V.viewport(r),k.updateMatrices($,_t),n=k.getFrustum(),M(A,C,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===gn&&E(k,C),k.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(y,x,P)};function E(R,A){const C=t.update(m);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ei(s.x,s.y)),u.uniforms.shadow_pass.value=R.map.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(A,null,C,u,m,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(A,null,C,f,m,null)}function b(R,A,C,y){let x=null;const P=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)x=P;else if(x=C.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const V=x.uuid,G=A.uuid;let j=l[V];j===void 0&&(j={},l[V]=j);let X=j[G];X===void 0&&(X=x.clone(),j[G]=X,A.addEventListener("dispose",L)),x=X}if(x.visible=A.visible,x.wireframe=A.wireframe,y===gn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:d[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const V=i.properties.get(x);V.light=C}return x}function M(R,A,C,y,x){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===gn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);const G=t.update(R),j=R.material;if(Array.isArray(j)){const X=G.groups;for(let B=0,$=X.length;B<$;B++){const k=X[B],at=j[k.materialIndex];if(at&&at.visible){const ot=b(R,at,y,x);R.onBeforeShadow(i,R,A,C,G,ot,k),i.renderBufferDirect(C,null,G,ot,R,k),R.onAfterShadow(i,R,A,C,G,ot,k)}}}else if(j.visible){const X=b(R,j,y,x);R.onBeforeShadow(i,R,A,C,G,X,null),i.renderBufferDirect(C,null,G,X,R,null),R.onAfterShadow(i,R,A,C,G,X,null)}}const V=R.children;for(let G=0,j=V.length;G<j;G++)M(V[G],A,C,y,x)}function L(R){R.target.removeEventListener("dispose",L);for(const C in l){const y=l[C],x=R.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const $m={[Xa]:qa,[$a]:Za,[Ya]:Ka,[Ci]:ja,[qa]:Xa,[Za]:$a,[Ka]:Ya,[ja]:Ci};function Ym(i,t){function e(){let U=!1;const ht=new ce;let Y=null;const Q=new ce(0,0,0,0);return{setMask:function(pt){Y!==pt&&!U&&(i.colorMask(pt,pt,pt,pt),Y=pt)},setLocked:function(pt){U=pt},setClear:function(pt,ft,kt,_e,Te){Te===!0&&(pt*=_e,ft*=_e,kt*=_e),ht.set(pt,ft,kt,_e),Q.equals(ht)===!1&&(i.clearColor(pt,ft,kt,_e),Q.copy(ht))},reset:function(){U=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let U=!1,ht=!1,Y=null,Q=null,pt=null;return{setReversed:function(ft){if(ht!==ft){const kt=t.get("EXT_clip_control");ht?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT);const _e=pt;pt=null,this.setClear(_e)}ht=ft},getReversed:function(){return ht},setTest:function(ft){ft?ct(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(ft){Y!==ft&&!U&&(i.depthMask(ft),Y=ft)},setFunc:function(ft){if(ht&&(ft=$m[ft]),Q!==ft){switch(ft){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Ci:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=ft}},setLocked:function(ft){U=ft},setClear:function(ft){pt!==ft&&(ht&&(ft=1-ft),i.clearDepth(ft),pt=ft)},reset:function(){U=!1,Y=null,Q=null,pt=null,ht=!1}}}function s(){let U=!1,ht=null,Y=null,Q=null,pt=null,ft=null,kt=null,_e=null,Te=null;return{setTest:function(re){U||(re?ct(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(re){ht!==re&&!U&&(i.stencilMask(re),ht=re)},setFunc:function(re,Ze,hn){(Y!==re||Q!==Ze||pt!==hn)&&(i.stencilFunc(re,Ze,hn),Y=re,Q=Ze,pt=hn)},setOp:function(re,Ze,hn){(ft!==re||kt!==Ze||_e!==hn)&&(i.stencilOp(re,Ze,hn),ft=re,kt=Ze,_e=hn)},setLocked:function(re){U=re},setClear:function(re){Te!==re&&(i.clearStencil(re),Te=re)},reset:function(){U=!1,ht=null,Y=null,Q=null,pt=null,ft=null,kt=null,_e=null,Te=null}}}const a=new e,r=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],_=null,m=!1,g=null,p=null,E=null,b=null,M=null,L=null,R=null,A=new Bt(0,0,0),C=0,y=!1,x=null,P=null,V=null,G=null,j=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,$=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=$>=2);let at=null,ot={};const _t=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Wt=new ce().fromArray(_t),Z=new ce().fromArray(It);function st(U,ht,Y,Q){const pt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(U,ft),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<Y;kt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(ht+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ft}const gt={};gt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),r.setFunc(Ci),Kt(!1),Jt(oo),ct(i.CULL_FACE),I(Dn);function ct(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function nt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function vt(U,ht){return d[U]!==ht?(i.bindFramebuffer(U,ht),d[U]=ht,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ht),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Et(U,ht){let Y=f,Q=!1;if(U){Y=u.get(ht),Y===void 0&&(Y=[],u.set(ht,Y));const pt=U.textures;if(Y.length!==pt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,kt=pt.length;ft<kt;ft++)Y[ft]=i.COLOR_ATTACHMENT0+ft;Y.length=pt.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function qt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}const Ft={[jn]:i.FUNC_ADD,[kl]:i.FUNC_SUBTRACT,[zl]:i.FUNC_REVERSE_SUBTRACT};Ft[Gl]=i.MIN,Ft[Hl]=i.MAX;const Zt={[Vl]:i.ZERO,[Wl]:i.ONE,[Xl]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[Kl]:i.SRC_ALPHA_SATURATE,[jl]:i.DST_COLOR,[$l]:i.DST_ALPHA,[ql]:i.ONE_MINUS_SRC_COLOR,[Wa]:i.ONE_MINUS_SRC_ALPHA,[Zl]:i.ONE_MINUS_DST_COLOR,[Yl]:i.ONE_MINUS_DST_ALPHA,[Jl]:i.CONSTANT_COLOR,[Ql]:i.ONE_MINUS_CONSTANT_COLOR,[th]:i.CONSTANT_ALPHA,[eh]:i.ONE_MINUS_CONSTANT_ALPHA};function I(U,ht,Y,Q,pt,ft,kt,_e,Te,re){if(U===Dn){m===!0&&(nt(i.BLEND),m=!1);return}if(m===!1&&(ct(i.BLEND),m=!0),U!==Bl){if(U!==g||re!==y){if((p!==jn||M!==jn)&&(i.blendEquation(i.FUNC_ADD),p=jn,M=jn),re)switch(U){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFunc(i.ONE,i.ONE);break;case lo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ho:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case co:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ho:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,b=null,L=null,R=null,A.set(0,0,0),C=0,g=U,y=re}return}pt=pt||ht,ft=ft||Y,kt=kt||Q,(ht!==p||pt!==M)&&(i.blendEquationSeparate(Ft[ht],Ft[pt]),p=ht,M=pt),(Y!==E||Q!==b||ft!==L||kt!==R)&&(i.blendFuncSeparate(Zt[Y],Zt[Q],Zt[ft],Zt[kt]),E=Y,b=Q,L=ft,R=kt),(_e.equals(A)===!1||Te!==C)&&(i.blendColor(_e.r,_e.g,_e.b,Te),A.copy(_e),C=Te),g=U,y=!1}function Pe(U,ht){U.side===_n?nt(i.CULL_FACE):ct(i.CULL_FACE);let Y=U.side===Fe;ht&&(Y=!Y),Kt(Y),U.blending===Ei&&U.transparent===!1?I(Dn):I(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);const Q=U.stencilWrite;o.setTest(Q),Q&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),he(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(U){x!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),x=U)}function Jt(U){U!==Nl?(ct(i.CULL_FACE),U!==P&&(U===oo?i.cullFace(i.BACK):U===Fl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),P=U}function Rt(U){U!==V&&(B&&i.lineWidth(U),V=U)}function he(U,ht,Y){U?(ct(i.POLYGON_OFFSET_FILL),(G!==ht||j!==Y)&&(i.polygonOffset(ht,Y),G=ht,j=Y)):nt(i.POLYGON_OFFSET_FILL)}function Tt(U){U?ct(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function w(U){U===void 0&&(U=i.TEXTURE0+X-1),at!==U&&(i.activeTexture(U),at=U)}function v(U,ht,Y){Y===void 0&&(at===null?Y=i.TEXTURE0+X-1:Y=at);let Q=ot[Y];Q===void 0&&(Q={type:void 0,texture:void 0},ot[Y]=Q),(Q.type!==U||Q.texture!==ht)&&(at!==Y&&(i.activeTexture(Y),at=Y),i.bindTexture(U,ht||gt[U]),Q.type=U,Q.texture=ht)}function H(){const U=ot[at];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(U){Wt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Wt.copy(U))}function yt(U){Z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function Qt(U,ht){let Y=l.get(ht);Y===void 0&&(Y=new WeakMap,l.set(ht,Y));let Q=Y.get(U);Q===void 0&&(Q=i.getUniformBlockIndex(ht,U.name),Y.set(U,Q))}function Gt(U,ht){const Q=l.get(ht).get(U);c.get(ht)!==Q&&(i.uniformBlockBinding(ht,Q,U.__bindingPointIndex),c.set(ht,Q))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,ot={},d={},u=new WeakMap,f=[],_=null,m=!1,g=null,p=null,E=null,b=null,M=null,L=null,R=null,A=new Bt(0,0,0),C=0,y=!1,x=null,P=null,V=null,G=null,j=null,Wt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ct,disable:nt,bindFramebuffer:vt,drawBuffers:Et,useProgram:qt,setBlending:I,setMaterial:Pe,setFlipSided:Kt,setCullFace:Jt,setLineWidth:Rt,setPolygonOffset:he,setScissorTest:Tt,activeTexture:w,bindTexture:v,unbindTexture:H,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:St,texImage3D:Lt,updateUBOMapping:Qt,uniformBlockBinding:Gt,texStorage2D:te,texStorage3D:rt,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Mt,scissor:Ut,viewport:yt,reset:le}}function jm(i,t,e,n,s,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,v){return f?new OffscreenCanvas(w,v):Ws("canvas")}function m(w,v,H){let J=1;const et=Tt(w);if((et.width>H||et.height>H)&&(J=H/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const K=Math.floor(J*et.width),wt=Math.floor(J*et.height);d===void 0&&(d=_(K,wt));const ut=v?_(K,wt):d;return ut.width=K,ut.height=wt,ut.getContext("2d").drawImage(w,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+K+"x"+wt+")."),ut}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,v,H,J,et=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let K=v;if(v===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),v===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),v===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),v===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),v===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),v===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),v===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),v===i.RGBA){const wt=et?Hs:ie.getTransfer(J);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=wt===oe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function M(w,v){let H;return w?v===null||v===ti||v===Di?H=i.DEPTH24_STENCIL8:v===vn?H=i.DEPTH32F_STENCIL8:v===ts&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ti||v===Di?H=i.DEPTH_COMPONENT24:v===vn?H=i.DEPTH_COMPONENT32F:v===ts&&(H=i.DEPTH_COMPONENT16),H}function L(w,v){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==sn&&w.minFilter!==cn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function R(w){const v=w.target;v.removeEventListener("dispose",R),C(v),v.isVideoTexture&&h.delete(v)}function A(w){const v=w.target;v.removeEventListener("dispose",A),x(v)}function C(w){const v=n.get(w);if(v.__webglInit===void 0)return;const H=w.source,J=u.get(H);if(J){const et=J[v.__cacheKey];et.usedTimes--,et.usedTimes===0&&y(w),Object.keys(J).length===0&&u.delete(H)}n.remove(w)}function y(w){const v=n.get(w);i.deleteTexture(v.__webglTexture);const H=w.source,J=u.get(H);delete J[v.__cacheKey],r.memory.textures--}function x(w){const v=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(v.__webglFramebuffer[J]))for(let et=0;et<v.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(v.__webglFramebuffer[J][et]);else i.deleteFramebuffer(v.__webglFramebuffer[J]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[J])}else{if(Array.isArray(v.__webglFramebuffer))for(let J=0;J<v.__webglFramebuffer.length;J++)i.deleteFramebuffer(v.__webglFramebuffer[J]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let J=0;J<v.__webglColorRenderbuffer.length;J++)v.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[J]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const H=w.textures;for(let J=0,et=H.length;J<et;J++){const K=n.get(H[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),r.memory.textures--),n.remove(H[J])}n.remove(w)}let P=0;function V(){P=0}function G(){const w=P;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function j(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function X(w,v){const H=n.get(w);if(w.isVideoTexture&&Rt(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){const J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,w,v);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+v)}function B(w,v){const H=n.get(w);if(w.version>0&&H.__version!==w.version){Z(H,w,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+v)}function $(w,v){const H=n.get(w);if(w.version>0&&H.__version!==w.version){Z(H,w,v);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+v)}function k(w,v){const H=n.get(w);if(w.version>0&&H.__version!==w.version){st(H,w,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+v)}const at={[Ii]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[tr]:i.MIRRORED_REPEAT},ot={[sn]:i.NEAREST,[hh]:i.NEAREST_MIPMAP_NEAREST,[ls]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},_t={[ph]:i.NEVER,[Mh]:i.ALWAYS,[mh]:i.LESS,[$c]:i.LEQUAL,[gh]:i.EQUAL,[xh]:i.GEQUAL,[_h]:i.GREATER,[vh]:i.NOTEQUAL};function It(w,v){if(v.type===vn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===cn||v.magFilter===oa||v.magFilter===ls||v.magFilter===Qn||v.minFilter===cn||v.minFilter===oa||v.minFilter===ls||v.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,at[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,at[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,at[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ot[v.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ot[v.minFilter]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,_t[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===sn||v.minFilter!==ls&&v.minFilter!==Qn||v.type===vn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Wt(w,v){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",R));const J=v.source;let et=u.get(J);et===void 0&&(et={},u.set(J,et));const K=j(v);if(K!==w.__cacheKey){et[K]===void 0&&(et[K]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),et[K].usedTimes++;const wt=et[w.__cacheKey];wt!==void 0&&(et[w.__cacheKey].usedTimes--,wt.usedTimes===0&&y(v)),w.__cacheKey=K,w.__webglTexture=et[K].texture}return H}function Z(w,v,H){let J=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=i.TEXTURE_3D);const et=Wt(w,v),K=v.source;e.bindTexture(J,w.__webglTexture,i.TEXTURE0+H);const wt=n.get(K);if(K.version!==wt.__version||et===!0){e.activeTexture(i.TEXTURE0+H);const ut=ie.getPrimaries(ie.workingColorSpace),Mt=v.colorSpace===Pn?null:ie.getPrimaries(v.colorSpace),te=v.colorSpace===Pn||ut===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let rt=m(v.image,!1,s.maxTextureSize);rt=he(v,rt);const St=a.convert(v.format,v.colorSpace),Lt=a.convert(v.type);let Ut=b(v.internalFormat,St,Lt,v.colorSpace,v.isVideoTexture);It(J,v);let yt;const Qt=v.mipmaps,Gt=v.isVideoTexture!==!0,le=wt.__version===void 0||et===!0,U=K.dataReady,ht=L(v,rt);if(v.isDepthTexture)Ut=M(v.format===Ui,v.type),le&&(Gt?e.texStorage2D(i.TEXTURE_2D,1,Ut,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,rt.width,rt.height,0,St,Lt,null));else if(v.isDataTexture)if(Qt.length>0){Gt&&le&&e.texStorage2D(i.TEXTURE_2D,ht,Ut,Qt[0].width,Qt[0].height);for(let Y=0,Q=Qt.length;Y<Q;Y++)yt=Qt[Y],Gt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,St,Lt,yt.data):e.texImage2D(i.TEXTURE_2D,Y,Ut,yt.width,yt.height,0,St,Lt,yt.data);v.generateMipmaps=!1}else Gt?(le&&e.texStorage2D(i.TEXTURE_2D,ht,Ut,rt.width,rt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,St,Lt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,rt.width,rt.height,0,St,Lt,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Gt&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Ut,Qt[0].width,Qt[0].height,rt.depth);for(let Y=0,Q=Qt.length;Y<Q;Y++)if(yt=Qt[Y],v.format!==nn)if(St!==null)if(Gt){if(U)if(v.layerUpdates.size>0){const pt=Vo(yt.width,yt.height,v.format,v.type);for(const ft of v.layerUpdates){const kt=yt.data.subarray(ft*pt/yt.data.BYTES_PER_ELEMENT,(ft+1)*pt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ft,yt.width,yt.height,1,St,kt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,rt.depth,St,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ut,yt.width,yt.height,rt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,yt.width,yt.height,rt.depth,St,Lt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ut,yt.width,yt.height,rt.depth,0,St,Lt,yt.data)}else{Gt&&le&&e.texStorage2D(i.TEXTURE_2D,ht,Ut,Qt[0].width,Qt[0].height);for(let Y=0,Q=Qt.length;Y<Q;Y++)yt=Qt[Y],v.format!==nn?St!==null?Gt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,St,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt.width,yt.height,St,Lt,yt.data):e.texImage2D(i.TEXTURE_2D,Y,Ut,yt.width,yt.height,0,St,Lt,yt.data)}else if(v.isDataArrayTexture)if(Gt){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Ut,rt.width,rt.height,rt.depth),U)if(v.layerUpdates.size>0){const Y=Vo(rt.width,rt.height,v.format,v.type);for(const Q of v.layerUpdates){const pt=rt.data.subarray(Q*Y/rt.data.BYTES_PER_ELEMENT,(Q+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,St,Lt,pt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,Lt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,rt.width,rt.height,rt.depth,0,St,Lt,rt.data);else if(v.isData3DTexture)Gt?(le&&e.texStorage3D(i.TEXTURE_3D,ht,Ut,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,Lt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,rt.width,rt.height,rt.depth,0,St,Lt,rt.data);else if(v.isFramebufferTexture){if(le)if(Gt)e.texStorage2D(i.TEXTURE_2D,ht,Ut,rt.width,rt.height);else{let Y=rt.width,Q=rt.height;for(let pt=0;pt<ht;pt++)e.texImage2D(i.TEXTURE_2D,pt,Ut,Y,Q,0,St,Lt,null),Y>>=1,Q>>=1}}else if(Qt.length>0){if(Gt&&le){const Y=Tt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,ht,Ut,Y.width,Y.height)}for(let Y=0,Q=Qt.length;Y<Q;Y++)yt=Qt[Y],Gt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St,Lt,yt):e.texImage2D(i.TEXTURE_2D,Y,Ut,St,Lt,yt);v.generateMipmaps=!1}else if(Gt){if(le){const Y=Tt(rt);e.texStorage2D(i.TEXTURE_2D,ht,Ut,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Lt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,St,Lt,rt);g(v)&&p(J),wt.__version=K.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function st(w,v,H){if(v.image.length!==6)return;const J=Wt(w,v),et=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+H);const K=n.get(et);if(et.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+H);const wt=ie.getPrimaries(ie.workingColorSpace),ut=v.colorSpace===Pn?null:ie.getPrimaries(v.colorSpace),Mt=v.colorSpace===Pn||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const te=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,St=[];for(let Q=0;Q<6;Q++)!te&&!rt?St[Q]=m(v.image[Q],!0,s.maxCubemapSize):St[Q]=rt?v.image[Q].image:v.image[Q],St[Q]=he(v,St[Q]);const Lt=St[0],Ut=a.convert(v.format,v.colorSpace),yt=a.convert(v.type),Qt=b(v.internalFormat,Ut,yt,v.colorSpace),Gt=v.isVideoTexture!==!0,le=K.__version===void 0||J===!0,U=et.dataReady;let ht=L(v,Lt);It(i.TEXTURE_CUBE_MAP,v);let Y;if(te){Gt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Qt,Lt.width,Lt.height);for(let Q=0;Q<6;Q++){Y=St[Q].mipmaps;for(let pt=0;pt<Y.length;pt++){const ft=Y[pt];v.format!==nn?Ut!==null?Gt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,ft.width,ft.height,Ut,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,Qt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,0,0,ft.width,ft.height,Ut,yt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt,Qt,ft.width,ft.height,0,Ut,yt,ft.data)}}}else{if(Y=v.mipmaps,Gt&&le){Y.length>0&&ht++;const Q=Tt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,Qt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,St[Q].width,St[Q].height,Ut,yt,St[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qt,St[Q].width,St[Q].height,0,Ut,yt,St[Q].data);for(let pt=0;pt<Y.length;pt++){const kt=Y[pt].image[Q].image;Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,kt.width,kt.height,Ut,yt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,Qt,kt.width,kt.height,0,Ut,yt,kt.data)}}else{Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ut,yt,St[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Qt,Ut,yt,St[Q]);for(let pt=0;pt<Y.length;pt++){const ft=Y[pt];Gt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,0,0,Ut,yt,ft.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pt+1,Qt,Ut,yt,ft.image[Q])}}}g(v)&&p(i.TEXTURE_CUBE_MAP),K.__version=et.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function gt(w,v,H,J,et,K){const wt=a.convert(H.format,H.colorSpace),ut=a.convert(H.type),Mt=b(H.internalFormat,wt,ut,H.colorSpace),te=n.get(v),rt=n.get(H);if(rt.__renderTarget=v,!te.__hasExternalTextures){const St=Math.max(1,v.width>>K),Lt=Math.max(1,v.height>>K);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,K,Mt,St,Lt,v.depth,0,wt,ut,null):e.texImage2D(et,K,Mt,St,Lt,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),Jt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,rt.__webglTexture,0,Kt(v)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,rt.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(w,v,H){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){const J=v.depthTexture,et=J&&J.isDepthTexture?J.type:null,K=M(v.stencilBuffer,et),wt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Kt(v);Jt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,K,v.width,v.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,K,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,w)}else{const J=v.textures;for(let et=0;et<J.length;et++){const K=J[et],wt=a.convert(K.format,K.colorSpace),ut=a.convert(K.type),Mt=b(K.internalFormat,wt,ut,K.colorSpace),te=Kt(v);H&&Jt(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,te,Mt,v.width,v.height):Jt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,te,Mt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(v.depthTexture);J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),X(v.depthTexture,0);const et=J.__webglTexture,K=Kt(v);if(v.depthTexture.format===wi)Jt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(v.depthTexture.format===Ui)Jt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function vt(w){const v=n.get(w),H=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){const J=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){const et=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),v.__depthDisposeCallback=et}v.__boundDepthTexture=J}if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");nt(v.__webglFramebuffer,w)}else if(H){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=i.createRenderbuffer(),ct(v.__webglDepthbuffer[J],w,!1);else{const et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),ct(v.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(w,v,H){const J=n.get(w);v!==void 0&&gt(J.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&vt(w)}function qt(w){const v=w.texture,H=n.get(w),J=n.get(v);w.addEventListener("dispose",A);const et=w.textures,K=w.isWebGLCubeRenderTarget===!0,wt=et.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=v.version,r.memory.textures++),K){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let Mt=0;Mt<v.mipmaps.length;Mt++)H.__webglFramebuffer[ut][Mt]=i.createFramebuffer()}else H.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<v.mipmaps.length;ut++)H.__webglFramebuffer[ut]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,Mt=et.length;ut<Mt;ut++){const te=n.get(et[ut]);te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture(),r.memory.textures++)}if(w.samples>0&&Jt(w)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){const Mt=et[ut];H.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);const te=a.convert(Mt.format,Mt.colorSpace),rt=a.convert(Mt.type),St=b(Mt.internalFormat,te,rt,Mt.colorSpace,w.isXRRenderTarget===!0),Lt=Kt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,St,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(H.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),It(i.TEXTURE_CUBE_MAP,v);for(let ut=0;ut<6;ut++)if(v.mipmaps&&v.mipmaps.length>0)for(let Mt=0;Mt<v.mipmaps.length;Mt++)gt(H.__webglFramebuffer[ut][Mt],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Mt);else gt(H.__webglFramebuffer[ut],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(v)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,Mt=et.length;ut<Mt;ut++){const te=et[ut],rt=n.get(te);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),It(i.TEXTURE_2D,te),gt(H.__webglFramebuffer,w,te,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),g(te)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ut=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),It(ut,v),v.mipmaps&&v.mipmaps.length>0)for(let Mt=0;Mt<v.mipmaps.length;Mt++)gt(H.__webglFramebuffer[Mt],w,v,i.COLOR_ATTACHMENT0,ut,Mt);else gt(H.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,ut,0);g(v)&&p(ut),e.unbindTexture()}w.depthBuffer&&vt(w)}function Ft(w){const v=w.textures;for(let H=0,J=v.length;H<J;H++){const et=v[H];if(g(et)){const K=E(w),wt=n.get(et).__webglTexture;e.bindTexture(K,wt),p(K),e.unbindTexture()}}}const Zt=[],I=[];function Pe(w){if(w.samples>0){if(Jt(w)===!1){const v=w.textures,H=w.width,J=w.height;let et=i.COLOR_BUFFER_BIT;const K=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(w),ut=v.length>1;if(ut)for(let Mt=0;Mt<v.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<v.length;Mt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);const te=n.get(v[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,H,J,0,0,H,J,et,i.NEAREST),c===!0&&(Zt.length=0,I.length=0,Zt.push(i.COLOR_ATTACHMENT0+Mt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Zt.push(K),I.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Mt=0;Mt<v.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);const te=n.get(v[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,te,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Kt(w){return Math.min(s.maxSamples,w.samples)}function Jt(w){const v=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Rt(w){const v=r.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function he(w,v){const H=w.colorSpace,J=w.format,et=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==Ni&&H!==Pn&&(ie.getTransfer(H)===oe?(J!==nn||et!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),v}function Tt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=V,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=Et,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Jt}function Zm(i,t){function e(n,s=Pn){let a;const r=ie.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Nr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oc)return i.BYTE;if(n===Bc)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===Ur)return i.INT;if(n===ti)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===is)return i.HALF_FLOAT;if(n===zc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===nn)return i.RGBA;if(n===Hc)return i.LUMINANCE;if(n===Vc)return i.LUMINANCE_ALPHA;if(n===wi)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===Or)return i.RED_INTEGER;if(n===Xc)return i.RG;if(n===Br)return i.RG_INTEGER;if(n===kr)return i.RGBA_INTEGER;if(n===Ns||n===Fs||n===Os||n===Bs)if(r===oe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Ns)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Os)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Ns)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Os)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===er||n===nr||n===ir||n===sr)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===er)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ir)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sr)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ar||n===rr||n===or)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===ar||n===rr)return r===oe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===or)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cr||n===lr||n===hr||n===dr||n===ur||n===fr||n===pr||n===mr||n===gr||n===_r||n===vr||n===xr||n===Mr||n===Sr)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===cr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ur)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_r)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sr)return r===oe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ks||n===yr||n===br)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===ks)return r===oe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===br)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Er||n===wr||n===Tr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===ks)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Er)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Di?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Km={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,r=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const m of t.hand.values()){const g=e.getJointPose(m,n),p=this._getHandJoint(l,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;l.inputState.pinching&&u>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Km)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qm=`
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

}`;class t0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Oe,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fn({vertexShader:Jm,fragmentShader:Qm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new T(new pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e0 extends Bi{constructor(t,e){super();const n=this;let s=null,a=1,r=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,_=null;const m=new t0,g=e.getContextAttributes();let p=null,E=null;const b=[],M=[],L=new Xt;let R=null;const A=new ke;A.viewport=new ce;const C=new ke;C.viewport=new ce;const y=[A,C],x=new Sd;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let st=b[Z];return st===void 0&&(st=new Oa,b[Z]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Z){let st=b[Z];return st===void 0&&(st=new Oa,b[Z]=st),st.getGripSpace()},this.getHand=function(Z){let st=b[Z];return st===void 0&&(st=new Oa,b[Z]=st),st.getHandSpace()};function G(Z){const st=M.indexOf(Z.inputSource);if(st===-1)return;const gt=b[st];gt!==void 0&&(gt.update(Z.inputSource,Z.frame,l||r),gt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function j(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",X);for(let Z=0;Z<b.length;Z++){const st=M[Z];st!==null&&(M[Z]=null,b[Z].disconnect(st))}P=null,V=null,m.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,E=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",j),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let gt=null,ct=null,nt=null;g.depth&&(nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=g.stencil?Ui:wi,ct=g.stencil?Di:ti);const vt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:a};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(vt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),E=new ei(u.textureWidth,u.textureHeight,{format:nn,type:Sn,depthTexture:new rl(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const gt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new ei(f.framebufferWidth,f.framebufferHeight,{format:nn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(Z){for(let st=0;st<Z.removed.length;st++){const gt=Z.removed[st],ct=M.indexOf(gt);ct>=0&&(M[ct]=null,b[ct].disconnect(gt))}for(let st=0;st<Z.added.length;st++){const gt=Z.added[st];let ct=M.indexOf(gt);if(ct===-1){for(let vt=0;vt<b.length;vt++)if(vt>=M.length){M.push(gt),ct=vt;break}else if(M[vt]===null){M[vt]=gt,ct=vt;break}if(ct===-1)break}const nt=b[ct];nt&&nt.connect(gt)}}const B=new N,$=new N;function k(Z,st,gt){B.setFromMatrixPosition(st.matrixWorld),$.setFromMatrixPosition(gt.matrixWorld);const ct=B.distanceTo($),nt=st.projectionMatrix.elements,vt=gt.projectionMatrix.elements,Et=nt[14]/(nt[10]-1),qt=nt[14]/(nt[10]+1),Ft=(nt[9]+1)/nt[5],Zt=(nt[9]-1)/nt[5],I=(nt[8]-1)/nt[0],Pe=(vt[8]+1)/vt[0],Kt=Et*I,Jt=Et*Pe,Rt=ct/(-I+Pe),he=Rt*-I;if(st.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(he),Z.translateZ(Rt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),nt[10]===-1)Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Tt=Et+Rt,w=qt+Rt,v=Kt-he,H=Jt+(ct-he),J=Ft*qt/w*Tt,et=Zt*qt/w*Tt;Z.projectionMatrix.makePerspective(v,H,J,et,Tt,w),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function at(Z,st){st===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(st.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let st=Z.near,gt=Z.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),x.near=C.near=A.near=st,x.far=C.far=A.far=gt,(P!==x.near||V!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,V=x.far),A.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,x.layers.mask=A.layers.mask|C.layers.mask;const ct=Z.parent,nt=x.cameras;at(x,ct);for(let vt=0;vt<nt.length;vt++)at(nt[vt],ct);nt.length===2?k(x,A,C):x.projectionMatrix.copy(A.projectionMatrix),ot(Z,x,ct)};function ot(Z,st,gt){gt===null?Z.matrix.copy(st.matrixWorld):(Z.matrix.copy(gt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(st.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(st.projectionMatrix),Z.projectionMatrixInverse.copy(st.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fi*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(x)};let _t=null;function It(Z,st){if(h=st.getViewerPose(l||r),_=st,h!==null){const gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let ct=!1;gt.length!==x.cameras.length&&(x.cameras.length=0,ct=!0);for(let vt=0;vt<gt.length;vt++){const Et=gt[vt];let qt=null;if(f!==null)qt=f.getViewport(Et);else{const Zt=d.getViewSubImage(u,Et);qt=Zt.viewport,vt===0&&(t.setRenderTargetTextures(E,Zt.colorTexture,u.ignoreDepthValues?void 0:Zt.depthStencilTexture),t.setRenderTarget(E))}let Ft=y[vt];Ft===void 0&&(Ft=new ke,Ft.layers.enable(vt),Ft.viewport=new ce,y[vt]=Ft),Ft.matrix.fromArray(Et.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Et.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(qt.x,qt.y,qt.width,qt.height),vt===0&&(x.matrix.copy(Ft.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ct===!0&&x.cameras.push(Ft)}const nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")){const vt=d.getDepthInformation(gt[0]);vt&&vt.isValid&&vt.texture&&m.init(t,vt,s.renderState)}}for(let gt=0;gt<b.length;gt++){const ct=M[gt],nt=b[gt];ct!==null&&nt!==void 0&&nt.update(ct,st,l||r)}_t&&_t(Z,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}const Wt=new ll;Wt.setAnimationLoop(It),this.setAnimationLoop=function(Z){_t=Z},this.dispose=function(){}}}const Xn=new an,n0=new de;function i0(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,el(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,b,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(g,p):p.isMeshToonMaterial?(a(g,p),d(g,p)):p.isMeshPhongMaterial?(a(g,p),h(g,p)):p.isMeshStandardMaterial?(a(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(a(g,p),_(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),m(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(r(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,E,b):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Fe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Fe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const E=t.get(p),b=E.envMap,M=E.envMapRotation;b&&(g.envMap.value=b,Xn.copy(M),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),g.envMapRotation.value.setFromMatrix4(n0.makeRotationFromEuler(Xn)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function r(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){const E=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s0(i,t,e,n){let s={},a={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){const M=b.program;n.uniformBlockBinding(E,M)}function l(E,b){let M=s[E.id];M===void 0&&(_(E),M=h(E),s[E.id]=M,E.addEventListener("dispose",g));const L=b.program;n.updateUBOMapping(E,L);const R=t.render.frame;a[E.id]!==R&&(u(E),a[E.id]=R)}function h(E){const b=d();E.__bindingPointIndex=b;const M=i.createBuffer(),L=E.__size,R=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,L,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function d(){for(let E=0;E<o;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const b=s[E.id],M=E.uniforms,L=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,A=M.length;R<A;R++){const C=Array.isArray(M[R])?M[R]:[M[R]];for(let y=0,x=C.length;y<x;y++){const P=C[y];if(f(P,R,y,L)===!0){const V=P.__offset,G=Array.isArray(P.value)?P.value:[P.value];let j=0;for(let X=0;X<G.length;X++){const B=G[X],$=m(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,V+j,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,j),j+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,b,M,L){const R=E.value,A=b+"_"+M;if(L[A]===void 0)return typeof R=="number"||typeof R=="boolean"?L[A]=R:L[A]=R.clone(),!0;{const C=L[A];if(typeof R=="number"||typeof R=="boolean"){if(C!==R)return L[A]=R,!0}else if(C.equals(R)===!1)return C.copy(R),!0}return!1}function _(E){const b=E.uniforms;let M=0;const L=16;for(let A=0,C=b.length;A<C;A++){const y=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,P=y.length;x<P;x++){const V=y[x],G=Array.isArray(V.value)?V.value:[V.value];for(let j=0,X=G.length;j<X;j++){const B=G[j],$=m(B),k=M%L,at=k%$.boundary,ot=k+at;M+=at,ot!==0&&L-ot<$.storage&&(M+=L-ot),V.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=$.storage}}}const R=M%L;return R>0&&(M+=L-R),E.__size=M,E.__cache={},this}function m(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function g(E){const b=E.target;b.removeEventListener("dispose",g);const M=r.indexOf(b.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete a[b.id]}function p(){for(const E in s)i.deleteBuffer(s[E]);r=[],s={},a={}}return{bind:c,update:l,dispose:p}}class a0{constructor(t={}){const{canvas:e=Oh(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const _=new Uint32Array(4),m=new Int32Array(4);let g=null,p=null;const E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fe,this.toneMapping=Un,this.toneMappingExposure=1;const M=this;let L=!1,R=0,A=0,C=null,y=-1,x=null;const P=new ce,V=new ce;let G=null;const j=new Bt(0);let X=0,B=e.width,$=e.height,k=1,at=null,ot=null;const _t=new ce(0,0,B,$),It=new ce(0,0,B,$);let Wt=!1;const Z=new Vr;let st=!1,gt=!1;this.transmissionResolutionScale=1;const ct=new de,nt=new de,vt=new N,Et=new ce,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function Zt(){return C===null?k:1}let I=n;function Pe(S,F){return e.getContext(S,F)}try{const S={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ir}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),I===null){const F="webgl2";if(I=Pe(F,S),I===null)throw Pe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Kt,Jt,Rt,he,Tt,w,v,H,J,et,K,wt,ut,Mt,te,rt,St,Lt,Ut,yt,Qt,Gt,le,U;function ht(){Kt=new pp(I),Kt.init(),Gt=new Zm(I,Kt),Jt=new cp(I,Kt,t,Gt),Rt=new Ym(I,Kt),Jt.reverseDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),he=new _p(I),Tt=new Nm,w=new jm(I,Kt,Rt,Tt,Jt,Gt,he),v=new hp(M),H=new fp(M),J=new bd(I),le=new rp(I,J),et=new mp(I,J,he,le),K=new xp(I,et,J,he),Ut=new vp(I,Jt,w),rt=new lp(Tt),wt=new Um(M,v,H,Kt,Jt,le,rt),ut=new i0(M,Tt),Mt=new Om,te=new Vm(Kt),Lt=new ap(M,v,H,Rt,K,f,c),St=new qm(M,K,Jt),U=new s0(I,he,Jt,Rt),yt=new op(I,Kt,he),Qt=new gp(I,Kt,he),he.programs=wt.programs,M.capabilities=Jt,M.extensions=Kt,M.properties=Tt,M.renderLists=Mt,M.shadowMap=St,M.state=Rt,M.info=he}ht();const Y=new e0(M,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const S=Kt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Kt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(S){S!==void 0&&(k=S,this.setSize(B,$,!1))},this.getSize=function(S){return S.set(B,$)},this.setSize=function(S,F,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=S,$=F,e.width=Math.floor(S*k),e.height=Math.floor(F*k),W===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(B*k,$*k).floor()},this.setDrawingBufferSize=function(S,F,W){B=S,$=F,k=W,e.width=Math.floor(S*W),e.height=Math.floor(F*W),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(_t)},this.setViewport=function(S,F,W,q){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,F,W,q),Rt.viewport(P.copy(_t).multiplyScalar(k).round())},this.getScissor=function(S){return S.copy(It)},this.setScissor=function(S,F,W,q){S.isVector4?It.set(S.x,S.y,S.z,S.w):It.set(S,F,W,q),Rt.scissor(V.copy(It).multiplyScalar(k).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(S){Rt.setScissorTest(Wt=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(S=!0,F=!0,W=!0){let q=0;if(S){let O=!1;if(C!==null){const it=C.texture.format;O=it===kr||it===Br||it===Or}if(O){const it=C.texture.type,dt=it===Sn||it===ti||it===ts||it===Di||it===Nr||it===Fr,xt=Lt.getClearColor(),bt=Lt.getClearAlpha(),Nt=xt.r,Ot=xt.g,Ct=xt.b;dt?(_[0]=Nt,_[1]=Ot,_[2]=Ct,_[3]=bt,I.clearBufferuiv(I.COLOR,0,_)):(m[0]=Nt,m[1]=Ot,m[2]=Ct,m[3]=bt,I.clearBufferiv(I.COLOR,0,m))}else q|=I.COLOR_BUFFER_BIT}F&&(q|=I.DEPTH_BUFFER_BIT),W&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),Lt.dispose(),Mt.dispose(),te.dispose(),Tt.dispose(),v.dispose(),H.dispose(),K.dispose(),le.dispose(),U.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",to),Y.removeEventListener("sessionend",eo),Bn.stop()};function Q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const S=he.autoReset,F=St.enabled,W=St.autoUpdate,q=St.needsUpdate,O=St.type;ht(),he.autoReset=S,St.enabled=F,St.autoUpdate=W,St.needsUpdate=q,St.type=O}function ft(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function kt(S){const F=S.target;F.removeEventListener("dispose",kt),_e(F)}function _e(S){Te(S),Tt.remove(S)}function Te(S){const F=Tt.get(S).programs;F!==void 0&&(F.forEach(function(W){wt.releaseProgram(W)}),S.isShaderMaterial&&wt.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,W,q,O,it){F===null&&(F=qt);const dt=O.isMesh&&O.matrixWorld.determinant()<0,xt=Al(S,F,W,q,O);Rt.setMaterial(q,dt);let bt=W.index,Nt=1;if(q.wireframe===!0){if(bt=et.getWireframeAttribute(W),bt===void 0)return;Nt=2}const Ot=W.drawRange,Ct=W.attributes.position;let ee=Ot.start*Nt,se=(Ot.start+Ot.count)*Nt;it!==null&&(ee=Math.max(ee,it.start*Nt),se=Math.min(se,(it.start+it.count)*Nt)),bt!==null?(ee=Math.max(ee,0),se=Math.min(se,bt.count)):Ct!=null&&(ee=Math.max(ee,0),se=Math.min(se,Ct.count));const xe=se-ee;if(xe<0||xe===1/0)return;le.setup(O,q,xt,W,bt);let ve,ne=yt;if(bt!==null&&(ve=J.get(bt),ne=Qt,ne.setIndex(ve)),O.isMesh)q.wireframe===!0?(Rt.setLineWidth(q.wireframeLinewidth*Zt()),ne.setMode(I.LINES)):ne.setMode(I.TRIANGLES);else if(O.isLine){let Pt=q.linewidth;Pt===void 0&&(Pt=1),Rt.setLineWidth(Pt*Zt()),O.isLineSegments?ne.setMode(I.LINES):O.isLineLoop?ne.setMode(I.LINE_LOOP):ne.setMode(I.LINE_STRIP)}else O.isPoints?ne.setMode(I.POINTS):O.isSprite&&ne.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ne.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))ne.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Pt=O._multiDrawStarts,Ee=O._multiDrawCounts,ae=O._multiDrawCount,Ke=bt?J.get(bt).bytesPerElement:1,ii=Tt.get(q).currentProgram.getUniforms();for(let ze=0;ze<ae;ze++)ii.setValue(I,"_gl_DrawID",ze),ne.render(Pt[ze]/Ke,Ee[ze])}else if(O.isInstancedMesh)ne.renderInstances(ee,xe,O.count);else if(W.isInstancedBufferGeometry){const Pt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,Pt);ne.renderInstances(ee,xe,Ee)}else ne.render(ee,xe)};function re(S,F,W){S.transparent===!0&&S.side===_n&&S.forceSinglePass===!1?(S.side=Fe,S.needsUpdate=!0,cs(S,F,W),S.side=Nn,S.needsUpdate=!0,cs(S,F,W),S.side=_n):cs(S,F,W)}this.compile=function(S,F,W=null){W===null&&(W=S),p=te.get(W),p.init(F),b.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==W&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const q=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const it=O.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){const xt=it[dt];re(xt,W,O),q.add(xt)}else re(it,W,O),q.add(it)}),b.pop(),p=null,q},this.compileAsync=function(S,F,W=null){const q=this.compile(S,F,W);return new Promise(O=>{function it(){if(q.forEach(function(dt){Tt.get(dt).currentProgram.isReady()&&q.delete(dt)}),q.size===0){O(S);return}setTimeout(it,10)}Kt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Ze=null;function hn(S){Ze&&Ze(S)}function to(){Bn.stop()}function eo(){Bn.start()}const Bn=new ll;Bn.setAnimationLoop(hn),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(S){Ze=S,Y.setAnimationLoop(S),S===null?Bn.stop():Bn.start()},Y.addEventListener("sessionstart",to),Y.addEventListener("sessionend",eo),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,F,C),p=te.get(S,b.length),p.init(F),b.push(p),nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(nt),gt=this.localClippingEnabled,st=rt.init(this.clippingPlanes,gt),g=Mt.get(S,E.length),g.init(),E.push(g),Y.enabled===!0&&Y.isPresenting===!0){const it=M.xr.getDepthSensingMesh();it!==null&&aa(it,F,-1/0,M.sortObjects)}aa(S,F,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(at,ot),Ft=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ft&&Lt.addToRenderList(g,S),this.info.render.frame++,st===!0&&rt.beginShadows();const W=p.state.shadowsArray;St.render(W,S,F),st===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){const it=F.cameras;if(O.length>0)for(let dt=0,xt=it.length;dt<xt;dt++){const bt=it[dt];io(q,O,S,bt)}Ft&&Lt.render(S);for(let dt=0,xt=it.length;dt<xt;dt++){const bt=it[dt];no(g,S,bt,bt.viewport)}}else O.length>0&&io(q,O,S,F),Ft&&Lt.render(S),no(g,S,F);C!==null&&A===0&&(w.updateMultisampleRenderTarget(C),w.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(M,S,F),le.resetDefaultState(),y=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&rt.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function aa(S,F,W,q){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Z.intersectsSprite(S)){q&&Et.setFromMatrixPosition(S.matrixWorld).applyMatrix4(nt);const dt=K.update(S),xt=S.material;xt.visible&&g.push(S,dt,xt,W,Et.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Z.intersectsObject(S))){const dt=K.update(S),xt=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Et.copy(S.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Et.copy(dt.boundingSphere.center)),Et.applyMatrix4(S.matrixWorld).applyMatrix4(nt)),Array.isArray(xt)){const bt=dt.groups;for(let Nt=0,Ot=bt.length;Nt<Ot;Nt++){const Ct=bt[Nt],ee=xt[Ct.materialIndex];ee&&ee.visible&&g.push(S,dt,ee,W,Et.z,Ct)}}else xt.visible&&g.push(S,dt,xt,W,Et.z,null)}}const it=S.children;for(let dt=0,xt=it.length;dt<xt;dt++)aa(it[dt],F,W,q)}function no(S,F,W,q){const O=S.opaque,it=S.transmissive,dt=S.transparent;p.setupLightsView(W),st===!0&&rt.setGlobalState(M.clippingPlanes,W),q&&Rt.viewport(P.copy(q)),O.length>0&&os(O,F,W),it.length>0&&os(it,F,W),dt.length>0&&os(dt,F,W),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function io(S,F,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ei(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?is:Sn,minFilter:Qn,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const it=p.state.transmissionRenderTarget[q.id],dt=q.viewport||P;it.setSize(dt.z*M.transmissionResolutionScale,dt.w*M.transmissionResolutionScale);const xt=M.getRenderTarget();M.setRenderTarget(it),M.getClearColor(j),X=M.getClearAlpha(),X<1&&M.setClearColor(16777215,.5),M.clear(),Ft&&Lt.render(W);const bt=M.toneMapping;M.toneMapping=Un;const Nt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),st===!0&&rt.setGlobalState(M.clippingPlanes,q),os(S,W,q),w.updateMultisampleRenderTarget(it),w.updateRenderTargetMipmap(it),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Ct=0,ee=F.length;Ct<ee;Ct++){const se=F[Ct],xe=se.object,ve=se.geometry,ne=se.material,Pt=se.group;if(ne.side===_n&&xe.layers.test(q.layers)){const Ee=ne.side;ne.side=Fe,ne.needsUpdate=!0,so(xe,W,q,ve,ne,Pt),ne.side=Ee,ne.needsUpdate=!0,Ot=!0}}Ot===!0&&(w.updateMultisampleRenderTarget(it),w.updateRenderTargetMipmap(it))}M.setRenderTarget(xt),M.setClearColor(j,X),Nt!==void 0&&(q.viewport=Nt),M.toneMapping=bt}function os(S,F,W){const q=F.isScene===!0?F.overrideMaterial:null;for(let O=0,it=S.length;O<it;O++){const dt=S[O],xt=dt.object,bt=dt.geometry,Nt=q===null?dt.material:q,Ot=dt.group;xt.layers.test(W.layers)&&so(xt,F,W,bt,Nt,Ot)}}function so(S,F,W,q,O,it){S.onBeforeRender(M,F,W,q,O,it),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(M,F,W,q,S,it),O.transparent===!0&&O.side===_n&&O.forceSinglePass===!1?(O.side=Fe,O.needsUpdate=!0,M.renderBufferDirect(W,F,q,O,S,it),O.side=Nn,O.needsUpdate=!0,M.renderBufferDirect(W,F,q,O,S,it),O.side=_n):M.renderBufferDirect(W,F,q,O,S,it),S.onAfterRender(M,F,W,q,O,it)}function cs(S,F,W){F.isScene!==!0&&(F=qt);const q=Tt.get(S),O=p.state.lights,it=p.state.shadowsArray,dt=O.state.version,xt=wt.getParameters(S,O.state,it,F,W),bt=wt.getProgramCacheKey(xt);let Nt=q.programs;q.environment=S.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(S.isMeshStandardMaterial?H:v).get(S.envMap||q.environment),q.envMapRotation=q.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Nt===void 0&&(S.addEventListener("dispose",kt),Nt=new Map,q.programs=Nt);let Ot=Nt.get(bt);if(Ot!==void 0){if(q.currentProgram===Ot&&q.lightsStateVersion===dt)return ro(S,xt),Ot}else xt.uniforms=wt.getUniforms(S),S.onBeforeCompile(xt,M),Ot=wt.acquireProgram(xt,bt),Nt.set(bt,Ot),q.uniforms=xt.uniforms;const Ct=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),ro(S,xt),q.needsLights=Cl(S),q.lightsStateVersion=dt,q.needsLights&&(Ct.ambientLightColor.value=O.state.ambient,Ct.lightProbe.value=O.state.probe,Ct.directionalLights.value=O.state.directional,Ct.directionalLightShadows.value=O.state.directionalShadow,Ct.spotLights.value=O.state.spot,Ct.spotLightShadows.value=O.state.spotShadow,Ct.rectAreaLights.value=O.state.rectArea,Ct.ltc_1.value=O.state.rectAreaLTC1,Ct.ltc_2.value=O.state.rectAreaLTC2,Ct.pointLights.value=O.state.point,Ct.pointLightShadows.value=O.state.pointShadow,Ct.hemisphereLights.value=O.state.hemi,Ct.directionalShadowMap.value=O.state.directionalShadowMap,Ct.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ct.spotShadowMap.value=O.state.spotShadowMap,Ct.spotLightMatrix.value=O.state.spotLightMatrix,Ct.spotLightMap.value=O.state.spotLightMap,Ct.pointShadowMap.value=O.state.pointShadowMap,Ct.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=Ot,q.uniformsList=null,Ot}function ao(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=zs.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function ro(S,F){const W=Tt.get(S);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Al(S,F,W,q,O){F.isScene!==!0&&(F=qt),w.resetTextureUnits();const it=F.fog,dt=q.isMeshStandardMaterial?F.environment:null,xt=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ni,bt=(q.isMeshStandardMaterial?H:v).get(q.envMap||dt),Nt=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ot=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ct=!!W.morphAttributes.position,ee=!!W.morphAttributes.normal,se=!!W.morphAttributes.color;let xe=Un;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(xe=M.toneMapping);const ve=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ne=ve!==void 0?ve.length:0,Pt=Tt.get(q),Ee=p.state.lights;if(st===!0&&(gt===!0||S!==x)){const Le=S===x&&q.id===y;rt.setState(q,S,Le)}let ae=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==Ee.state.version||Pt.outputColorSpace!==xt||O.isBatchedMesh&&Pt.batching===!1||!O.isBatchedMesh&&Pt.batching===!0||O.isBatchedMesh&&Pt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pt.instancing===!1||!O.isInstancedMesh&&Pt.instancing===!0||O.isSkinnedMesh&&Pt.skinning===!1||!O.isSkinnedMesh&&Pt.skinning===!0||O.isInstancedMesh&&Pt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pt.instancingMorph===!1&&O.morphTexture!==null||Pt.envMap!==bt||q.fog===!0&&Pt.fog!==it||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==rt.numPlanes||Pt.numIntersection!==rt.numIntersection)||Pt.vertexAlphas!==Nt||Pt.vertexTangents!==Ot||Pt.morphTargets!==Ct||Pt.morphNormals!==ee||Pt.morphColors!==se||Pt.toneMapping!==xe||Pt.morphTargetsCount!==ne)&&(ae=!0):(ae=!0,Pt.__version=q.version);let Ke=Pt.currentProgram;ae===!0&&(Ke=cs(q,F,O));let ii=!1,ze=!1,Gi=!1;const ue=Ke.getUniforms(),We=Pt.uniforms;if(Rt.useProgram(Ke.program)&&(ii=!0,ze=!0,Gi=!0),q.id!==y&&(y=q.id,ze=!0),ii||x!==S){Rt.buffers.depth.getReversed()?(ct.copy(S.projectionMatrix),kh(ct),zh(ct),ue.setValue(I,"projectionMatrix",ct)):ue.setValue(I,"projectionMatrix",S.projectionMatrix),ue.setValue(I,"viewMatrix",S.matrixWorldInverse);const Be=ue.map.cameraPosition;Be!==void 0&&Be.setValue(I,vt.setFromMatrixPosition(S.matrixWorld)),Jt.logarithmicDepthBuffer&&ue.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ue.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,ze=!0,Gi=!0)}if(O.isSkinnedMesh){ue.setOptional(I,O,"bindMatrix"),ue.setOptional(I,O,"bindMatrixInverse");const Le=O.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ue.setValue(I,"boneTexture",Le.boneTexture,w))}O.isBatchedMesh&&(ue.setOptional(I,O,"batchingTexture"),ue.setValue(I,"batchingTexture",O._matricesTexture,w),ue.setOptional(I,O,"batchingIdTexture"),ue.setValue(I,"batchingIdTexture",O._indirectTexture,w),ue.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&ue.setValue(I,"batchingColorTexture",O._colorsTexture,w));const Xe=W.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&Ut.update(O,W,Ke),(ze||Pt.receiveShadow!==O.receiveShadow)&&(Pt.receiveShadow=O.receiveShadow,ue.setValue(I,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(We.envMap.value=bt,We.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(We.envMapIntensity.value=F.environmentIntensity),ze&&(ue.setValue(I,"toneMappingExposure",M.toneMappingExposure),Pt.needsLights&&Rl(We,Gi),it&&q.fog===!0&&ut.refreshFogUniforms(We,it),ut.refreshMaterialUniforms(We,q,k,$,p.state.transmissionRenderTarget[S.id]),zs.upload(I,ao(Pt),We,w)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(zs.upload(I,ao(Pt),We,w),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ue.setValue(I,"center",O.center),ue.setValue(I,"modelViewMatrix",O.modelViewMatrix),ue.setValue(I,"normalMatrix",O.normalMatrix),ue.setValue(I,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Le=q.uniformsGroups;for(let Be=0,ra=Le.length;Be<ra;Be++){const kn=Le[Be];U.update(kn,Ke),U.bind(kn,Ke)}}return Ke}function Rl(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function Cl(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,F,W){Tt.get(S.texture).__webglTexture=F,Tt.get(S.depthTexture).__webglTexture=W;const q=Tt.get(S);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){const W=Tt.get(S);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const Pl=I.createFramebuffer();this.setRenderTarget=function(S,F=0,W=0){C=S,R=F,A=W;let q=!0,O=null,it=!1,dt=!1;if(S){const bt=Tt.get(S);if(bt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(bt.__webglFramebuffer===void 0)w.setupRenderTarget(S);else if(bt.__hasExternalTextures)w.rebindTextures(S,Tt.get(S.texture).__webglTexture,Tt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ct=S.depthTexture;if(bt.__boundDepthTexture!==Ct){if(Ct!==null&&Tt.has(Ct)&&(S.width!==Ct.image.width||S.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(S)}}const Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);const Ot=Tt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[F])?O=Ot[F][W]:O=Ot[F],it=!0):S.samples>0&&w.useMultisampledRTT(S)===!1?O=Tt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?O=Ot[W]:O=Ot,P.copy(S.viewport),V.copy(S.scissor),G=S.scissorTest}else P.copy(_t).multiplyScalar(k).floor(),V.copy(It).multiplyScalar(k).floor(),G=Wt;if(W!==0&&(O=Pl),Rt.bindFramebuffer(I.FRAMEBUFFER,O)&&q&&Rt.drawBuffers(S,O),Rt.viewport(P),Rt.scissor(V),Rt.setScissorTest(G),it){const bt=Tt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,bt.__webglTexture,W)}else if(dt){const bt=Tt.get(S.texture),Nt=F;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.__webglTexture,W,Nt)}else if(S!==null&&W!==0){const bt=Tt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bt.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(S,F,W,q,O,it,dt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&dt!==void 0&&(xt=xt[dt]),xt){Rt.bindFramebuffer(I.FRAMEBUFFER,xt);try{const bt=S.texture,Nt=bt.format,Ot=bt.type;if(!Jt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-q&&W>=0&&W<=S.height-O&&I.readPixels(F,W,q,O,Gt.convert(Nt),Gt.convert(Ot),it)}finally{const bt=C!==null?Tt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(I.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(S,F,W,q,O,it,dt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Tt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&dt!==void 0&&(xt=xt[dt]),xt){const bt=S.texture,Nt=bt.format,Ot=bt.type;if(!Jt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-q&&W>=0&&W<=S.height-O){Rt.bindFramebuffer(I.FRAMEBUFFER,xt);const Ct=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.bufferData(I.PIXEL_PACK_BUFFER,it.byteLength,I.STREAM_READ),I.readPixels(F,W,q,O,Gt.convert(Nt),Gt.convert(Ot),0);const ee=C!==null?Tt.get(C).__webglFramebuffer:null;Rt.bindFramebuffer(I.FRAMEBUFFER,ee);const se=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Bh(I,se,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,it),I.deleteBuffer(Ct),I.deleteSync(se),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,W=0){S.isTexture!==!0&&(Mi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);const q=Math.pow(2,-W),O=Math.floor(S.image.width*q),it=Math.floor(S.image.height*q),dt=F!==null?F.x:0,xt=F!==null?F.y:0;w.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,dt,xt,O,it),Rt.unbindTexture()};const Ll=I.createFramebuffer(),Il=I.createFramebuffer();this.copyTextureToTexture=function(S,F,W=null,q=null,O=0,it=null){S.isTexture!==!0&&(Mi("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,S=arguments[1],F=arguments[2],it=arguments[3]||0,W=null),it===null&&(O!==0?(Mi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=O,O=0):it=0);let dt,xt,bt,Nt,Ot,Ct,ee,se,xe;const ve=S.isCompressedTexture?S.mipmaps[it]:S.image;if(W!==null)dt=W.max.x-W.min.x,xt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Nt=W.min.x,Ot=W.min.y,Ct=W.isBox3?W.min.z:0;else{const Xe=Math.pow(2,-O);dt=Math.floor(ve.width*Xe),xt=Math.floor(ve.height*Xe),S.isDataArrayTexture?bt=ve.depth:S.isData3DTexture?bt=Math.floor(ve.depth*Xe):bt=1,Nt=0,Ot=0,Ct=0}q!==null?(ee=q.x,se=q.y,xe=q.z):(ee=0,se=0,xe=0);const ne=Gt.convert(F.format),Pt=Gt.convert(F.type);let Ee;F.isData3DTexture?(w.setTexture3D(F,0),Ee=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(w.setTexture2DArray(F,0),Ee=I.TEXTURE_2D_ARRAY):(w.setTexture2D(F,0),Ee=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const ae=I.getParameter(I.UNPACK_ROW_LENGTH),Ke=I.getParameter(I.UNPACK_IMAGE_HEIGHT),ii=I.getParameter(I.UNPACK_SKIP_PIXELS),ze=I.getParameter(I.UNPACK_SKIP_ROWS),Gi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ve.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ve.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ot),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ct);const ue=S.isDataArrayTexture||S.isData3DTexture,We=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const Xe=Tt.get(S),Le=Tt.get(F),Be=Tt.get(Xe.__renderTarget),ra=Tt.get(Le.__renderTarget);Rt.bindFramebuffer(I.READ_FRAMEBUFFER,Be.__webglFramebuffer),Rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,ra.__webglFramebuffer);for(let kn=0;kn<bt;kn++)ue&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(S).__webglTexture,O,Ct+kn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(F).__webglTexture,it,xe+kn)),I.blitFramebuffer(Nt,Ot,dt,xt,ee,se,dt,xt,I.DEPTH_BUFFER_BIT,I.NEAREST);Rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||Tt.has(S)){const Xe=Tt.get(S),Le=Tt.get(F);Rt.bindFramebuffer(I.READ_FRAMEBUFFER,Ll),Rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Il);for(let Be=0;Be<bt;Be++)ue?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xe.__webglTexture,O,Ct+Be):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xe.__webglTexture,O),We?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Le.__webglTexture,it,xe+Be):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Le.__webglTexture,it),O!==0?I.blitFramebuffer(Nt,Ot,dt,xt,ee,se,dt,xt,I.COLOR_BUFFER_BIT,I.NEAREST):We?I.copyTexSubImage3D(Ee,it,ee,se,xe+Be,Nt,Ot,dt,xt):I.copyTexSubImage2D(Ee,it,ee,se,Nt,Ot,dt,xt);Rt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else We?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Ee,it,ee,se,xe,dt,xt,bt,ne,Pt,ve.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Ee,it,ee,se,xe,dt,xt,bt,ne,ve.data):I.texSubImage3D(Ee,it,ee,se,xe,dt,xt,bt,ne,Pt,ve):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,it,ee,se,dt,xt,ne,Pt,ve.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,it,ee,se,ve.width,ve.height,ne,ve.data):I.texSubImage2D(I.TEXTURE_2D,it,ee,se,dt,xt,ne,Pt,ve);I.pixelStorei(I.UNPACK_ROW_LENGTH,ae),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ke),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ii),I.pixelStorei(I.UNPACK_SKIP_ROWS,ze),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Gi),it===0&&F.generateMipmaps&&I.generateMipmap(Ee),Rt.unbindTexture()},this.copyTextureToTexture3D=function(S,F,W=null,q=null,O=0){return S.isTexture!==!0&&(Mi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,S=arguments[2],F=arguments[3],O=arguments[4]||0),Mi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,W,q,O)},this.initRenderTarget=function(S){Tt.get(S).__webglFramebuffer===void 0&&w.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),Rt.unbindTexture()},this.resetState=function(){R=0,A=0,C=null,Rt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const pc="ABCDEFGHJKLMNPRSTUVWXYZ",mc=["DISTRITO CAPITAL","MIRANDA","CARABOBO","ARAGUA","LA GUAIRA","ZULIA","LARA"],gc=["CHACAÍTO · PETARE","PLAZA VZLA · ALTAMIRA","SILENCIO · LAS MERCEDES","EL VALLE · CHACAÍTO","LA CALIFORNIA · CATIA"],r0=[{bg:"#1e1b4b",accent:"#facc15",title:"AREPAS 24 HORAS",sub:"REINA PEPIADA · PABELLÓN",emoji:"🫓"},{bg:"#7f1d1d",accent:"#fbbf24",title:"EMPANADAS EXPRESS",sub:"CAZÓN · MECHADA · QUESO",emoji:"🥟"},{bg:"#064e3b",accent:"#34d399",title:"REPUESTOS EL CHIVO",sub:"CAUCHOS · CADENAS · ESCAPES",emoji:"🔧"},{bg:"#0f172a",accent:"#38bdf8",title:"CAFÉ EL ÁVILA",sub:"MARRÓN CLARITO · NEGRITO",emoji:"☕"},{bg:"#4c1d95",accent:"#f472b6",title:"TEQUEÑOS LA FAJARDO",sub:"FULL QUESO · SALSA TÁRTARA",emoji:"🧀"},{bg:"#7c2d12",accent:"#fde047",title:"MOTO-PIEZAS CRIOLLO",sub:"BERA · EMPIRE · KLR",emoji:"🏍️"}];function Cn(){return pc[Math.floor(Math.random()*pc.length)]}function vi(){return String(Math.floor(Math.random()*10))}function o0(i){return i?`${vi()}${vi()}${Cn()}${Cn()}${vi()}${Cn()}${Cn()}`:`${Cn()}${Cn()}${vi()}${vi()}${vi()}${Cn()}${Cn()}`}const c0=[],l0=[],Yi=[],Us=[];function h0(i){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle=i?"#fef3c7":"#f8fafc",e.fillRect(0,0,256,128),e.fillStyle="#0f3d91",e.fillRect(0,0,256,26),e.fillStyle="#facc15",e.fillRect(0,26,85,5),e.fillStyle="#1d4ed8",e.fillRect(85,26,86,5),e.fillStyle="#dc2626",e.fillRect(171,26,85,5),e.fillStyle="#ffffff",e.font="bold 12px Arial, sans-serif",e.textAlign="center",e.fillText("REPÚBLICA BOLIVARIANA DE VENEZUELA",128,17),e.fillStyle=i?"rgba(217, 119, 6, 0.14)":"rgba(148, 163, 184, 0.22)",e.beginPath(),e.moveTo(94,48),e.lineTo(132,42),e.lineTo(166,52),e.lineTo(156,78),e.lineTo(136,98),e.lineTo(112,92),e.lineTo(90,72),e.closePath(),e.fill(),e.strokeStyle="#1e293b",e.lineWidth=5,e.strokeRect(3,3,250,122);const n=o0(i);e.fillStyle="#0f172a",e.font='900 46px "Arial Black", Impact, monospace',e.textAlign="center",e.fillText(n,128,86);const s=i?"TRANSPORTE PÚBLICO":mc[Math.floor(Math.random()*mc.length)];e.fillStyle=i?"#9a3412":"#1e3a8a",e.font="900 15px Arial, sans-serif",e.fillText(s,128,114);const a=new Ve(t);return a.colorSpace=fe,a}function Gs(i){const t=i?l0:c0;if(t.length<14){const n=h0(i);return t.push(n),n}return t[Math.floor(Math.random()*t.length)]}function d0(){if(Yi.length<gc.length){const i=gc[Yi.length],t=document.createElement("canvas");t.width=256,t.height=96;const e=t.getContext("2d");e.fillStyle="#182130",e.fillRect(0,0,256,96),e.fillStyle="#facc15",e.fillRect(0,0,256,8),e.fillStyle="#1d4ed8",e.fillRect(0,8,256,8),e.fillStyle="#dc2626",e.fillRect(0,16,256,8),e.fillStyle="#fde047",e.font="900 17px Arial, sans-serif",e.textAlign="center",e.fillText(i,128,52),e.fillStyle="#e2e8f0",e.font="italic bold 14px Arial, sans-serif",e.fillText("★ DIOS ME GUÍA ★",128,78);const n=new Ve(t);return n.colorSpace=fe,Yi.push(n),n}return Yi[Math.floor(Math.random()*Yi.length)]}function u0(i){if(Us.length===0)for(const t of r0){const e=document.createElement("canvas");e.width=512,e.height=192;const n=e.getContext("2d");n.fillStyle=t.bg,n.fillRect(0,0,512,192),n.strokeStyle=t.accent,n.lineWidth=10,n.strokeRect(8,8,496,176),n.font="86px Arial, sans-serif",n.textAlign="left",n.fillText(t.emoji,28,128),n.fillStyle=t.accent,n.font='900 36px "Arial Black", Impact, sans-serif',n.fillText(t.title,134,88),n.fillStyle="#f8fafc",n.font="bold 21px Arial, sans-serif",n.fillText(t.sub,134,134);const s=new Ve(e);s.colorSpace=fe,Us.push(s)}return Us[i%Us.length]}let Ba=null;function f0(){if(Ba)return Ba;const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#dcdcdc",t.fillRect(0,0,128,256);for(let n=0;n<256;n+=32){t.fillStyle="rgba(0, 0, 0, 0.16)",t.fillRect(0,n,128,5),t.fillStyle="rgba(255, 255, 255, 0.12)",t.fillRect(0,n+5,128,2);for(let s=10;s<120;s+=30)t.fillStyle="rgba(15, 23, 42, 0.45)",t.fillRect(s,n+10,18,16)}const e=new Ve(i);return e.wrapS=Ii,e.wrapT=Ii,e.colorSpace=fe,Ba=e,e}let ka=null;function pl(){if(ka)return ka;const i=document.createElement("canvas");i.width=64,i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,6,32,32,30);e.addColorStop(0,"rgba(0, 0, 0, 0.68)"),e.addColorStop(.65,"rgba(0, 0, 0, 0.32)"),e.addColorStop(1,"rgba(0, 0, 0, 0.0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new Ve(i);return ka=n,n}const we=19.6,_c=3.4,vc=-6.8,Cr=-5.1,qn=[-3.4,0,3.4,6.8],xc=[8.55],$s=-9.15,es=9.15,$e=55,p0=9,Mc=[["CHACAÍTO","ALTAMIRA","→"],["PLAZA VZLA","SABANA GRANDE","↑"],["LAS MERCEDES","CHUAO","→"],["PETARE","LA CALIFORNIA","↑"],["EL VALLE","AUTOPISTA","←"],["LOS CORTIJOS","BOLEÍTA","→"],["PARQUE CENTRAL","BELLAS ARTES","↑"]];class m0{constructor(t){D(this,"scene");D(this,"chunks",[]);D(this,"sunGroup");D(this,"avilaGroup");D(this,"signCounter",0);D(this,"roadTexOffset",0);D(this,"hemiLight");D(this,"sunLight");D(this,"backLight");D(this,"skyCanvas");D(this,"skyTex");D(this,"sunMesh");D(this,"haloMesh");D(this,"cloudMat");D(this,"starsPoints");D(this,"mountainMatFar");D(this,"mountainMatNear");D(this,"roadMaterial");D(this,"groundMat");D(this,"lampGlowMat");D(this,"windowMat");D(this,"rainLines");D(this,"rainPositions");D(this,"rainCount",520);D(this,"isRaining",!1);D(this,"guacamayas",[]);D(this,"guacamayaTimer",2.5);D(this,"currentTimeOfDay","sunset");D(this,"worldClock",0);this.scene=t,this.groundMat=new jt({color:3877428,flatShading:!0}),this.lampGlowMat=new mt({color:16765312}),this.windowMat=new mt({color:16765557}),t.fog=new Zn(14248771,.0046),t.background=new Bt(2956110),this.setupLighting(),this.sunGroup=this.createSunsetSky(),this.avilaGroup=this.createElAvilaRange(),this.roadMaterial=this.createRoadMaterial(),this.buildRoadChunks(),this.createRainSystem(),this.setAtmosphere("sunset","clear")}setupLighting(){this.hemiLight=new _d(16757885,2891840,1.15),this.scene.add(this.hemiLight),this.sunLight=new Ho(16753755,1.85),this.sunLight.position.set(-45,38,-120),this.scene.add(this.sunLight),this.backLight=new Ho(7166671,.55),this.backLight.position.set(30,20,60),this.scene.add(this.backLight)}createSunsetSky(){const t=new Dt;this.skyCanvas=document.createElement("canvas"),this.skyCanvas.width=32,this.skyCanvas.height=256,this.skyTex=new Ve(this.skyCanvas),this.skyTex.colorSpace=fe;const e=new Ue(420,20,16),n=new mt({map:this.skyTex,side:Fe,fog:!1,depthWrite:!1}),s=new T(e,n);t.add(s);const a=new In(32,24),r=new mt({color:16765545,fog:!1});this.sunMesh=new T(a,r),this.sunMesh.position.set(-42,42,-340),t.add(this.sunMesh);const o=new In(56,24),c=new mt({color:16743225,transparent:!0,opacity:.28,fog:!1});this.haloMesh=new T(o,c),this.haloMesh.position.set(-42,42,-342),t.add(this.haloMesh);const l=260,h=new Float32Array(l*3);for(let u=0;u<l;u++){const f=Math.random()*Math.PI*2,_=Math.random()*Math.PI*.42,m=370;h[u*3]=m*Math.sin(_)*Math.cos(f),h[u*3+1]=m*Math.cos(_),h[u*3+2]=m*Math.sin(_)*Math.sin(f)}const d=new Ce;d.setAttribute("position",new je(h,3)),this.starsPoints=new pd(d,new al({color:16777215,size:2.2,fog:!1})),this.starsPoints.visible=!1,t.add(this.starsPoints),this.cloudMat=new mt({color:16752747,transparent:!0,opacity:.45,fog:!1});for(let u=0;u<12;u++){const f=24+u%4*16,_=new T(new z(f,2.8,7),this.cloudMat);_.position.set(-180+u*34,52+u%3*12,-285-u%3*20),t.add(_)}return this.scene.add(t),t}createElAvilaRange(){const t=new Dt;this.mountainMatFar=new jt({color:3877977,flatShading:!0,fog:!1}),this.mountainMatNear=new jt({color:3099463,flatShading:!0,fog:!1});const e=[{x:-175,z:-270,r:95,h:115,near:!1},{x:-95,z:-260,r:85,h:132,near:!0},{x:-12,z:-275,r:105,h:102,near:!1},{x:82,z:-265,r:90,h:124,near:!0},{x:175,z:-270,r:95,h:98,near:!1},{x:-155,z:-150,r:80,h:82,near:!0},{x:-165,z:-40,r:85,h:74,near:!0}];for(const a of e){const r=new ln(a.r,a.h,6),o=new T(r,a.near?this.mountainMatNear:this.mountainMatFar);o.position.set(a.x,a.h*.44-8,a.z),o.rotation.y=a.x*.03,t.add(o)}const n=new T(new Vt(3.2,3.2,16,8),new mt({color:16768944,fog:!1}));n.position.set(-95,118,-260),t.add(n);const s=new T(new Ue(1.1,6,6),new mt({color:16726843,fog:!1}));return s.position.set(-95,127.2,-260),t.add(s),this.scene.add(t),t}createRoadMaterial(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d");e.fillStyle="#33343d",e.fillRect(0,0,512,512);for(let r=0;r<1600;r++){const o=Math.random()*512,c=Math.random()*512;e.fillStyle=Math.random()>.5?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.08)",e.fillRect(o,c,4,8)}e.fillStyle="rgba(18, 18, 24, 0.22)";const n=[78,167,256,345,434];for(const r of n)e.fillRect(r-18,0,10,512),e.fillRect(r+8,0,10,512);e.fillStyle="rgba(220, 38, 38, 0.14)",e.fillRect(36,0,82,512),e.fillStyle="rgba(255, 224, 102, 0.55)";for(let r=70;r<512;r+=256)e.fillRect(74,r,8,38),e.beginPath(),e.moveTo(60,r+36),e.lineTo(96,r+36),e.lineTo(78,r+62),e.closePath(),e.fill();e.fillStyle="#ececec",e.fillRect(32,0,5,512),e.fillRect(475,0,5,512),e.fillStyle="#f5c242",e.fillRect(118,0,4,512),e.fillRect(126,0,4,512),e.fillStyle="#e8e8e8";const s=[212,300,389];for(const r of s)for(let o=0;o<512;o+=64)e.fillRect(r-2,o+10,5,34);const a=new Ve(t);return a.wrapS=Ln,a.wrapT=Ii,a.repeat.set(1,3),a.anisotropy=4,a.colorSpace=fe,new jt({map:a})}buildRoadChunks(){for(let t=0;t<p0;t++){const e=35-t*$e,n=this.createChunkMesh(t);n.position.z=e,this.scene.add(n),this.chunks.push({group:n,zStart:e})}}createChunkMesh(t){const e=new Dt,n=new pe(we,$e),s=new T(n,this.roadMaterial);s.rotation.x=-Math.PI/2,s.position.set(0,0,-$e/2),e.add(s);const a=new T(new pe(140,$e),this.groundMat);a.rotation.x=-Math.PI/2,a.position.set(-we/2-70,-.35,-$e/2),e.add(a);const r=new T(new pe(140,$e),this.groundMat);r.rotation.x=-Math.PI/2,r.position.set(we/2+70,-.35,-$e/2),e.add(r);const o=new jt({color:10853010,flatShading:!0}),c=new jt({color:16036890,flatShading:!0}),l=new z(.65,1.05,$e);for(const d of[-1,1]){const u=new T(l,o);u.position.set(d*(we/2+.35),.52,-$e/2),e.add(u);for(let f=-6;f>-$e;f-=14){const _=new T(new z(.7,.25,3.2),c);_.position.set(d*(we/2+.35),.96,f),e.add(_)}}const h=new jt({color:6052710});for(const d of[-12,-40])for(const u of[-1,1]){const f=new T(new Vt(.11,.14,7.6,5),h);f.position.set(u*(we/2+1.05),3.8,d),e.add(f);const _=new T(new z(1.9,.14,.14),h);_.position.set(u*(we/2+.2),7.5,d),e.add(_);const m=new T(new z(.65,.18,.32),this.lampGlowMat);m.position.set(u*(we/2-.55),7.36,d),e.add(m)}if(this.populateScenery(e,t),t%3===1){const d=this.createHighwayGantry(this.signCounter++);d.position.set(0,0,-26),e.add(d)}else if(t%3===2){const d=t%2===0?1:-1,u=this.createBillboard(t,d);u.position.set(d*(we/2+5.8),0,-28),e.add(u)}return e}createBillboard(t,e){const n=new Dt,s=new At({color:4674921,roughness:.6,metalness:.4}),a=new T(new Vt(.26,.32,9.2,6),s);a.position.y=4.6,n.add(a);const r=new T(new z(8.6,3.4,.35),s);r.position.set(0,9.6,0),r.rotation.y=e*-.22,n.add(r);const o=new T(new pe(8.3,3.15),new mt({map:u0(t)}));return o.position.set(0,9.6,.2),o.rotation.y=e*-.22,n.add(o),n}populateScenery(t,e){const n=[12084814,13930086,8019058,13073496,6114411,10245448],s=f0(),a=new At({color:4674921,roughness:.7}),r=new jt({color:7229244,flatShading:!0}),o=new jt({color:3043136,flatShading:!0});for(const c of[-1,1]){for(let l=0;l<3;l++){const h=Math.abs(Math.sin((e+1)*19.3+l*7.1+c*3.7)),d=6+h*10,u=8+h*13%7,f=9+h*37%28,_=n[Math.floor(h*n.length)%n.length],m=new T(new z(d,f,u),new At({color:_,map:s,roughness:.82,metalness:.05})),g=c*(we/2+10+d*.5+l%2*8),p=-8-l*17;m.position.set(g,f*.5-.5,p),t.add(m);const E=new T(new z(d*.35,2.2,u*.35),a);E.position.set(g,f+.5,p),t.add(E);const b=Math.min(4,Math.floor(f/5));for(let M=0;M<b;M++)if((M+l+e)%2===0){const L=new T(new z(.25,1.1,u*.55),this.windowMat);L.position.set(g-c*(d*.5+.05),3.5+M*4.5,p),t.add(L)}}for(let l=0;l<2;l++){const h=new Dt,d=6.5+(e+l)%3*1.4,u=new T(new Vt(.18,.34,d,5),r);u.position.y=d*.5,u.rotation.z=c*-.08,h.add(u);for(let f=0;f<5;f++){const _=f/5*Math.PI*2+e,m=new T(new ln(.65,3.2,4),o);m.position.set(Math.cos(_)*1.1,d+.1,Math.sin(_)*1.1),m.rotation.z=Math.cos(_)*-1.15,m.rotation.x=Math.sin(_)*1.15,h.add(m)}h.position.set(c*(we/2+3.6+l*1.6),0,-14-l*26),t.add(h)}}}createHighwayGantry(t){const e=new Dt,n=new jt({color:8159370,flatShading:!0});for(const h of[-1,1]){const d=new T(new z(.55,8.6,.55),n);d.position.set(h*(we/2+1.2),4.3,0),e.add(d)}const s=new T(new z(we+3,.55,.55),n);s.position.set(0,8.2,0),e.add(s);const a=Mc[t%Mc.length],r=document.createElement("canvas");r.width=512,r.height=144;const o=r.getContext("2d");o.fillStyle="#0e6b3e",o.fillRect(0,0,512,144),o.strokeStyle="#ffffff",o.lineWidth=8,o.strokeRect(8,8,496,128),o.fillStyle="#ffffff",o.font='900 40px "Arial Black", Impact, sans-serif',o.textAlign="left",o.fillText(a[0],30,62),o.font="700 30px Arial, sans-serif",o.fillStyle="#ffd966",o.fillText(a[1],30,110),o.font="900 66px Arial, sans-serif",o.fillStyle="#ffffff",o.textAlign="right",o.fillText(a[2],478,96);const c=new Ve(r);c.colorSpace=fe;const l=new T(new z(9.6,2.5,.22),new mt({map:c}));return l.position.set(0,7.6,.35),e.add(l),e}createRainSystem(){this.rainPositions=new Float32Array(this.rainCount*6);for(let n=0;n<this.rainCount;n++)this.resetRaindrop(n,!0);const t=new Ce;t.setAttribute("position",new je(this.rainPositions,3));const e=new sl({color:13363455,transparent:!0,opacity:.52});this.rainLines=new fd(t,e),this.rainLines.visible=!1,this.scene.add(this.rainLines)}resetRaindrop(t,e){const n=(Math.random()-.5)*34,s=e?Math.random()*18:14+Math.random()*6,a=-Math.random()*68,r=t*6;this.rainPositions[r]=n,this.rainPositions[r+1]=s,this.rainPositions[r+2]=a,this.rainPositions[r+3]=n-.14,this.rainPositions[r+4]=s-1.15,this.rainPositions[r+5]=a+.55}paintSkyGradient(t){const e=this.skyCanvas.getContext("2d"),n=e.createLinearGradient(0,0,0,256);for(const[s,a]of t)n.addColorStop(s,a);e.fillStyle=n,e.fillRect(0,0,32,256),this.skyTex.needsUpdate=!0}setAtmosphere(t,e){this.currentTimeOfDay=t,this.isRaining=e==="rain",this.rainLines.visible=this.isRaining,t==="night"&&this.clearGuacamayas();const n=this.sunMesh.material,s=this.haloMesh.material,a=this.rainLines.material;t==="day"?(this.isRaining?(this.paintSkyGradient([[0,"#2c3e50"],[.4,"#4a6073"],[.72,"#73899c"],[1,"#8fa3b0"]]),this.scene.fog=new Zn(7308438,.0085),this.scene.background=new Bt(4874355),this.hemiLight.color.setHex(12111328),this.hemiLight.groundColor.setHex(3818061),this.hemiLight.intensity=1.1,this.sunLight.color.setHex(14083829),this.sunLight.intensity=.95,this.sunLight.position.set(25,85,-70),this.backLight.color.setHex(9085880),this.backLight.intensity=.45,this.sunMesh.visible=!1,this.haloMesh.visible=!1,this.cloudMat.color.setHex(5399411),this.cloudMat.opacity=.82,this.lampGlowMat.color.setHex(16769177),this.windowMat.color.setHex(16769162),this.mountainMatFar.color.setHex(3822168),this.mountainMatNear.color.setHex(2640708),this.groundMat.color.setHex(3489852),a.color.setHex(14348543)):(this.paintSkyGradient([[0,"#0f5fb8"],[.35,"#2b8ae2"],[.68,"#7cc6f7"],[.88,"#d4f1ff"],[1,"#bfe6ff"]]),this.scene.fog=new Zn(10409205,.0032),this.scene.background=new Bt(2853602),this.hemiLight.color.setHex(15267583),this.hemiLight.groundColor.setHex(5401436),this.hemiLight.intensity=1.45,this.sunLight.color.setHex(16774876),this.sunLight.intensity=2.2,this.sunLight.position.set(35,110,-80),this.backLight.color.setHex(10212351),this.backLight.intensity=.65,this.sunMesh.visible=!0,this.haloMesh.visible=!0,this.sunMesh.position.set(55,128,-320),this.haloMesh.position.set(55,128,-322),n.color.setHex(16775106),s.color.setHex(16770688),s.opacity=.3,this.cloudMat.color.setHex(16777215),this.cloudMat.opacity=.78,this.lampGlowMat.color.setHex(9410211),this.windowMat.color.setHex(5005944),this.mountainMatFar.color.setHex(3833196),this.mountainMatNear.color.setHex(2976335),this.groundMat.color.setHex(4873800)),this.starsPoints.visible=!1):t==="night"?(this.paintSkyGradient(this.isRaining?[[0,"#04060f"],[.5,"#0b1224"],[.85,"#17233b"],[1,"#1d2b44"]]:[[0,"#030510"],[.42,"#0a1026"],[.74,"#182447"],[.92,"#24315c"],[1,"#1c2442"]]),this.scene.fog=new Zn(this.isRaining?989227:1054512,this.isRaining?.0095:.0056),this.scene.background=new Bt(395800),this.hemiLight.color.setHex(5007006),this.hemiLight.groundColor.setHex(1119524),this.hemiLight.intensity=.68,this.sunLight.color.setHex(8563455),this.sunLight.intensity=.65,this.sunLight.position.set(40,80,-110),this.backLight.color.setHex(16752451),this.backLight.intensity=.35,this.sunMesh.visible=!this.isRaining,this.haloMesh.visible=!this.isRaining,this.sunMesh.position.set(70,112,-335),this.haloMesh.position.set(70,112,-337),n.color.setHex(15660799),s.color.setHex(8037111),s.opacity=.22,this.starsPoints.visible=!this.isRaining,this.cloudMat.color.setHex(1977159),this.cloudMat.opacity=this.isRaining?.85:.4,this.lampGlowMat.color.setHex(16764782),this.windowMat.color.setHex(16769154),this.mountainMatFar.color.setHex(1185840),this.mountainMatNear.color.setHex(1451062),this.groundMat.color.setHex(1316388),a.color.setHex(10208511)):(this.paintSkyGradient(this.isRaining?[[0,"#1b142e"],[.35,"#422c4a"],[.68,"#7d4a54"],[1,"#6e4e57"]]:[[0,"#140c2e"],[.28,"#381d5c"],[.48,"#8d2f63"],[.64,"#df5c43"],[.77,"#ff9d47"],[.87,"#ffd573"],[1,"#c85a3a"]]),this.scene.fog=new Zn(this.isRaining?7030096:14248771,this.isRaining?.0082:.0046),this.scene.background=new Bt(2956110),this.hemiLight.color.setHex(this.isRaining?12751754:16757885),this.hemiLight.groundColor.setHex(2891840),this.hemiLight.intensity=this.isRaining?.92:1.15,this.sunLight.color.setHex(16753755),this.sunLight.intensity=this.isRaining?1.05:1.85,this.sunLight.position.set(-45,38,-120),this.backLight.color.setHex(7166671),this.backLight.intensity=.55,this.sunMesh.visible=!this.isRaining,this.haloMesh.visible=!this.isRaining,this.sunMesh.position.set(-42,42,-340),this.haloMesh.position.set(-42,42,-342),n.color.setHex(16765545),s.color.setHex(16743225),s.opacity=.28,this.starsPoints.visible=!1,this.cloudMat.color.setHex(this.isRaining?5716813:16752747),this.cloudMat.opacity=this.isRaining?.8:.45,this.lampGlowMat.color.setHex(16765312),this.windowMat.color.setHex(16765557),this.mountainMatFar.color.setHex(3877977),this.mountainMatNear.color.setHex(3099463),this.groundMat.color.setHex(3877428),a.color.setHex(16767170)),this.roadMaterial.color.setHex(this.isRaining?10135997:16777215)}clearGuacamayas(){for(const t of this.guacamayas)this.scene.remove(t.group);this.guacamayas=[]}spawnGuacamayaFlock(){const t=2+Math.floor(Math.random()*3),e=Math.random()<.5,n=12+Math.random()*14,s=-45-Math.random()*65,a=e?-48:48,r=(e?1:-1)*(12+Math.random()*6),o=Math.random()<.35;for(let c=0;c<t;c++){const l=this.createGuacamayaMesh(o);l.group.position.set(a-Math.sign(r)*c*3.8+(Math.random()-.5)*2,n+(Math.random()-.5)*3.2,s-c*3.2),l.group.rotation.y=e?Math.PI/2:-Math.PI/2,this.scene.add(l.group),this.guacamayas.push({group:l.group,leftWing:l.leftWing,rightWing:l.rightWing,vx:r,vy:(Math.random()-.5)*.8,vz:2.5+Math.random()*2.5,phase:Math.random()*Math.PI*2})}}createGuacamayaMesh(t){const e=new Dt,n=new mt({color:t?15672124:959977}),s=new mt({color:16436245}),a=new mt({color:t?2450411:165063}),r=new mt({color:1976635}),o=new T(new z(.45,.34,1.1),n);e.add(o);const c=new T(new z(.42,.16,.95),s);c.position.y=-.14,e.add(c);const l=new T(new ln(.18,1.75,4),a);l.rotation.x=Math.PI/2,l.position.set(0,0,-1.35),e.add(l);const h=new T(new ln(.12,.32,4),r);h.rotation.x=-Math.PI/2,h.position.set(0,-.02,.68),e.add(h);const d=new z(1.45,.08,.68);d.translate(-.72,0,0);const u=new T(d,n);u.position.set(-.18,.06,.05),e.add(u);const f=new z(1.45,.08,.68);f.translate(.72,0,0);const _=new T(f,n);return _.position.set(.18,.06,.05),e.add(_),e.scale.setScalar(1.25),{group:e,leftWing:u,rightWing:_}}update(t,e=.016){this.worldClock+=e,this.roadTexOffset+=t;let n=1/0;for(const s of this.chunks)s.group.position.z+=t,s.group.position.z<n&&(n=s.group.position.z);for(const s of this.chunks)s.group.position.z>$e+25&&(s.group.position.z=n-$e,n=s.group.position.z);this.currentTimeOfDay!=="night"&&(this.guacamayaTimer-=e,this.guacamayaTimer<=0&&this.guacamayas.length<7&&(this.spawnGuacamayaFlock(),this.guacamayaTimer=5.5+Math.random()*6.5));for(let s=this.guacamayas.length-1;s>=0;s--){const a=this.guacamayas[s];a.group.position.x+=a.vx*e,a.group.position.y+=(a.vy+Math.sin(this.worldClock*3+a.phase)*.6)*e,a.group.position.z+=a.vz*e;const r=Math.sin(this.worldClock*11+a.phase)*.65;a.leftWing.rotation.z=-r,a.rightWing.rotation.z=r,(Math.abs(a.group.position.x)>78||a.group.position.z>25)&&(this.scene.remove(a.group),this.guacamayas.splice(s,1))}if(this.isRaining){const s=36*e,a=t*1.15;for(let r=0;r<this.rainCount;r++){const o=r*6;this.rainPositions[o+1]-=s,this.rainPositions[o+4]-=s,this.rainPositions[o+2]+=a,this.rainPositions[o+5]+=a,(this.rainPositions[o+1]<0||this.rainPositions[o+2]>4)&&this.resetRaindrop(r,!1)}this.rainLines.geometry.attributes.position.needsUpdate=!0}this.sunGroup.position.z=0,this.avilaGroup.position.z=0}}const jr=[{id:"factory",name:"Original",price:0,swatch:"linear-gradient(135deg,#94a3b8,#475569)"},{id:"rojo",name:"Rojo Diablo",price:35,swatch:"#dc2626",primaryHex:14427686,accentHex:16707722},{id:"azul",name:"Azul Caribe",price:40,swatch:"#0284c7",primaryHex:165063,accentHex:3718648},{id:"amarillo",name:"Amarillo Taxi",price:45,swatch:"#eab308",primaryHex:15381256,accentHex:1579035},{id:"negro",name:"Negro Sigilo",price:65,swatch:"#18181b",primaryHex:1579035,accentHex:15680580},{id:"tricolor",name:"Dorado VIP",price:95,swatch:"linear-gradient(135deg,#facc15,#1d4ed8,#dc2626)",primaryHex:16096779,accentHex:2450411}],ml=[{id:"none",name:"Sin Neón",price:0,swatch:"#1e293b"},{id:"cyan",name:"Neón Cian",price:55,swatch:"#00f5d4",neonHex:62932},{id:"magenta",name:"Neón Rosa",price:65,swatch:"#f43f5e",neonHex:16007006},{id:"gold",name:"Neón Oro",price:75,swatch:"#facc15",neonHex:16436245},{id:"lime",name:"Neón Tóxico",price:75,swatch:"#84cc16",neonHex:8702998}],gl=[{id:"clasico",name:"Chaleco Clásico",price:0,swatch:"#ffe033",helmetHex:988970,vestHex:16769075},{id:"racing",name:"Casco Rojo Pro",price:40,swatch:"#ef4444",helmetHex:14427686,vestHex:16317180},{id:"delivery",name:"Estilo Yummy",price:50,swatch:"#10b981",helmetHex:16317180,vestHex:1096065},{id:"cyber",name:"Cyber Caracas",price:85,swatch:"#a855f7",helmetHex:8141549,vestHex:62932}],ni=[{id:"milan150",name:"BERA MILAN 150",cc:150,tag:"SCOOTER BÁSICA",description:"Tu scooter inicial. Automática, ágil en el tráfico y perfecta para arrancar.",price:0,baseTopSpeedKmh:72,speedPerEngineLvl:5,maxSpeedCapKmh:100,baseAccel:13,handlingMult:1.02,turboMult:.9,cargoStabilityBonus:.04,primaryColor:14753096,accentColor:16707722,swatchHex:"#e11d48",accentHex:"#fef08a",style:"scooter",enginePitchFactor:1.24,upgradeCostMult:1,tierIndex:0},{id:"horse150",name:"EMPIRE HORSE 150",cc:150,tag:"CLÁSICA MOTOTAXI",description:"Sincrónica guerrera: mejor empuje, parrilla más firme y respeto de la línea.",price:75,baseTopSpeedKmh:78,speedPerEngineLvl:4.5,maxSpeedCapKmh:100,baseAccel:15,handlingMult:1.08,turboMult:1,cargoStabilityBonus:.08,primaryColor:1928150,accentColor:3718648,swatchHex:"#1d6bd6",accentHex:"#38bdf8",style:"commuter",enginePitchFactor:1,upgradeCostMult:1.12,tierIndex:1},{id:"sbr200",name:"BERA SBR 200",cc:200,tag:"REINA DE PIRUETAS",description:"La 200cc más ágil de Caracas: culebreo rápido y salida explosiva hasta 100 km/h.",price:185,baseTopSpeedKmh:84,speedPerEngineLvl:4,maxSpeedCapKmh:100,baseAccel:17.5,handlingMult:1.18,turboMult:1.12,cargoStabilityBonus:.1,primaryColor:15906565,accentColor:16734558,swatchHex:"#f2b705",accentHex:"#ff595e",style:"sport",enginePitchFactor:1.1,upgradeCostMult:1.3,tierIndex:2},{id:"klr650",name:"KLR 650 CRIOLLA",cc:650,tag:"650CC DOBLE PROPÓSITO",description:"Salto a alta cilindrada: rompe la barrera de los 100 km/h y domina lluvia y carga.",price:390,baseTopSpeedKmh:124,speedPerEngineLvl:10,maxSpeedCapKmh:185,baseAccel:21.5,handlingMult:1.24,turboMult:1.32,cargoStabilityBonus:.24,primaryColor:2853438,accentColor:9754669,swatchHex:"#2b8a3e",accentHex:"#94d82d",style:"enduro",enginePitchFactor:.76,upgradeCostMult:1.5,tierIndex:3},{id:"r1fajardo",name:"YAMAHA R1 FAJARDO",cc:1e3,tag:"MISIL 1000CC",description:"Superbike pura de pista. Velocidad brutal, culebreo quirúrgico y llamarada de nitro.",price:760,baseTopSpeedKmh:165,speedPerEngineLvl:15,maxSpeedCapKmh:255,baseAccel:26.5,handlingMult:1.35,turboMult:1.55,cargoStabilityBonus:.14,primaryColor:8072383,accentColor:62932,swatchHex:"#7b2cbf",accentHex:"#00f5d4",style:"superbike",enginePitchFactor:1.3,upgradeCostMult:1.8,tierIndex:4}];function yn(i){return ni.find(t=>t.id===i)??ni[0]}function Jn(){return{engine:0,handling:0,exhaust:0,turbo:0,rack:0}}function ta(i,t){const e=i.baseTopSpeedKmh+t.engine*i.speedPerEngineLvl;return Math.min(i.maxSpeedCapKmh,Math.round(e))}function g0(i,t){return i>=4.8&&t>=8?"JEFE DE LA LÍNEA":i>=4.4&&t>=4?"LEYENDA DE LA FAJARDO":i>=4&&t>=2?"PANA CONFIABLE":"MOTOTAXISTA NOVATO"}const _0=[{key:"engine",name:"Motor y Cilindrada",icon:"⚙️",shortDesc:"Mejora la salida y velocidad punta (hasta 100 km/h en motos ≤200cc).",effectText:(i,t)=>`Vel. punta: ${ta(i,{...Jn(),engine:t})} km/h`,baseCosts:[20,48,95,165]},{key:"handling",name:"Cauchos y Frenos",icon:"🛞",shortDesc:"Culebreo más preciso, frenada en seco y agarre en lluvia.",effectText:(i,t)=>`Manejo: ${Math.round((i.handlingMult+t*.14)*100)}%`,baseCosts:[18,42,85,150]},{key:"exhaust",name:"Escape Tronador",icon:"📢",shortDesc:"Más conductores te oyen y obedecen tu corneta en la autopista.",effectText:(i,t)=>`Respeto corneta: ${Math.round(52+t*9)}%`,baseCosts:[20,45,90,155]},{key:"turbo",name:"Turbo Criollo",icon:"🔥",shortDesc:"Aceleración explosiva y recarga más rápida al chupar espejo.",effectText:(i,t)=>`Empuje nitro: ${Math.round((i.turboMult+t*.18)*100)}%`,baseCosts:[24,55,110,185]},{key:"rack",name:"Parrilla Reforzada",icon:"📦",shortDesc:"Aguanta mejor bombonas pesadas y tortas delicadas.",effectText:(i,t)=>`Estabilidad carga: +${Math.round((i.cargoStabilityBonus+t*.16)*100)}%`,baseCosts:[16,38,78,135]}];function v0(i,t,e){const n=i.baseCosts[e]??999;return Math.round(n*t.upgradeCostMult/5)*5}const _l="mototaxi_caracas_rush_v4",x0="mototaxi_caracas_rush_v3";function vl(){return{milan150:Jn(),horse150:Jn(),sbr200:Jn(),klr650:Jn(),r1fajardo:Jn()}}function Zr(){return{paint:"factory",neon:"none",gear:"clasico",ownedPaints:["factory"],ownedNeons:["none"],ownedGears:["clasico"]}}function Pr(){return{bank:0,completedJobs:0,bestCombo:1,reputation:3.8,selectedBikeId:"milan150",ownedBikes:["milan150"],bikeUpgrades:vl(),cosmetics:Zr()}}function M0(i){return{engine:ji((i==null?void 0:i.engine)??0,0,4),handling:ji((i==null?void 0:i.handling)??0,0,4),exhaust:ji((i==null?void 0:i.exhaust)??0,0,4),turbo:ji((i==null?void 0:i.turbo)??0,0,4),rack:ji((i==null?void 0:i.rack)??0,0,4)}}function S0(){try{const i=localStorage.getItem(_l)||localStorage.getItem(x0);if(!i)return Pr();const t=JSON.parse(i),e=new Set(ni.map(c=>c.id)),n=Array.isArray(t.ownedBikes)?t.ownedBikes.filter(c=>e.has(c)):["milan150"];n.includes("milan150")||n.unshift("milan150");const s=t.selectedBikeId&&n.includes(t.selectedBikeId)?t.selectedBikeId:n[0],a=vl();if(t.bikeUpgrades)for(const c of ni)a[c.id]=M0(t.bikeUpgrades[c.id]);const r=Zr(),o=t.cosmetics?{paint:t.cosmetics.paint??r.paint,neon:t.cosmetics.neon??r.neon,gear:t.cosmetics.gear??r.gear,ownedPaints:Array.isArray(t.cosmetics.ownedPaints)?t.cosmetics.ownedPaints:r.ownedPaints,ownedNeons:Array.isArray(t.cosmetics.ownedNeons)?t.cosmetics.ownedNeons:r.ownedNeons,ownedGears:Array.isArray(t.cosmetics.ownedGears)?t.cosmetics.ownedGears:r.ownedGears}:r;return{bank:typeof t.bank=="number"?t.bank:0,completedJobs:typeof t.completedJobs=="number"?t.completedJobs:0,bestCombo:typeof t.bestCombo=="number"?t.bestCombo:1,reputation:typeof t.reputation=="number"?Math.max(3,Math.min(5,t.reputation)):3.8,selectedBikeId:s,ownedBikes:n,bikeUpgrades:a,cosmetics:o}}catch{return Pr()}}function Ai(i){try{localStorage.setItem(_l,JSON.stringify(i))}catch{}}function ji(i,t,e){return Math.max(t,Math.min(e,Math.floor(i)))}class y0{constructor(t){D(this,"root");D(this,"barPivot");D(this,"headlightGlow");D(this,"headlightBeam");D(this,"headlightTarget");D(this,"mirrorGlassMat");D(this,"phoneCanvas");D(this,"phoneCtx");D(this,"phoneTex");D(this,"lastPhoneDraw",0);D(this,"fairingMat");D(this,"accentMat");D(this,"barMat");D(this,"windscreen");D(this,"handguardsGroup");D(this,"crossbarMesh");D(this,"turboGlowLeft");D(this,"turboGlowRight");D(this,"activeBikeId","milan150");D(this,"dashboards");D(this,"milanNeedle");D(this,"horseSpeedNeedle");D(this,"horseRpmNeedle");D(this,"sbrTachNeedle");D(this,"dashCanvas");D(this,"dashCtx");D(this,"dashTex");D(this,"lastDashDraw",0);D(this,"shiftLightMesh");this.root=new Dt,this.barPivot=new Dt,this.root.add(this.barPivot);const e=new jt({color:1974312,flatShading:!0});this.barMat=new jt({color:13225689,flatShading:!0});const n=new jt({color:1315864,flatShading:!0});this.fairingMat=new jt({color:13183530,flatShading:!0}),this.accentMat=new jt({color:16234289,flatShading:!0}),this.mirrorGlassMat=new mt({color:10054023});const s=new T(new z(.48,.22,.36),this.fairingMat);s.position.set(0,-.24,-.58),s.rotation.x=.22,this.barPivot.add(s);const a=new T(new z(.49,.045,.37),this.accentMat);a.position.set(0,-.19,-.58),a.rotation.x=.22,this.barPivot.add(a);const r=new mt({color:1774896,transparent:!0,opacity:.55});this.windscreen=new T(new z(.38,.18,.03),r),this.windscreen.position.set(0,-.1,-.68),this.windscreen.rotation.x=-.45,this.barPivot.add(this.windscreen),this.handguardsGroup=new Dt;for(const f of[-1,1]){const _=new T(new z(.18,.075,.04),this.fairingMat);_.position.set(f*.44,-.115,-.35),_.rotation.y=f*.24,this.handguardsGroup.add(_);const m=new T(new z(.185,.02,.045),this.accentMat);m.position.set(f*.44,-.095,-.352),m.rotation.y=f*.24,this.handguardsGroup.add(m)}this.handguardsGroup.visible=!1,this.barPivot.add(this.handguardsGroup);const o=new T(new Vt(.018,.018,.38,8),this.barMat);o.rotation.z=Math.PI/2,o.position.set(0,-.165,-.34),this.barPivot.add(o),this.crossbarMesh=new T(new Vt(.025,.025,.26,8),this.accentMat),this.crossbarMesh.rotation.z=Math.PI/2,this.crossbarMesh.position.set(0,-.145,-.33),this.crossbarMesh.visible=!1,this.barPivot.add(this.crossbarMesh);for(const f of[-1,1]){const _=new T(new Vt(.017,.017,.34,8),this.barMat);_.rotation.z=Math.PI/2-f*.14,_.rotation.y=f*.22,_.position.set(f*.31,-.14,-.3),this.barPivot.add(_);const m=new T(new Vt(.026,.026,.18,8),n);m.rotation.z=Math.PI/2-f*.14,m.rotation.y=f*.22,m.position.set(f*.45,-.125,-.265),this.barPivot.add(m);const g=new T(new z(.14,.012,.02),this.barMat);g.position.set(f*.42,-.135,-.33),g.rotation.y=f*.25,this.barPivot.add(g);const p=new T(new Vt(.008,.008,.18,6),e);p.position.set(f*.37,-.04,-.34),p.rotation.z=f*-.42,this.barPivot.add(p);const E=new T(new z(.15,.085,.025),e);E.position.set(f*.45,.04,-.35),E.rotation.y=f*-.25,this.barPivot.add(E);const b=new T(new pe(.13,.068),this.mirrorGlassMat);b.position.set(f*.45,.04,-.336),b.rotation.y=f*-.25,this.barPivot.add(b)}this.dashCanvas=document.createElement("canvas"),this.dashCanvas.width=256,this.dashCanvas.height=144,this.dashCtx=this.dashCanvas.getContext("2d"),this.dashTex=new Ve(this.dashCanvas),this.dashTex.colorSpace=fe,this.dashboards={milan150:this.buildMilanDash(e),horse150:this.buildHorseDash(e),sbr200:this.buildSbrDash(e),klr650:this.buildKlrDash(e),r1fajardo:this.buildR1Dash(e)};for(const f of Object.keys(this.dashboards))this.dashboards[f].visible=f==="milan150",this.barPivot.add(this.dashboards[f]);const c=new Dt;c.position.set(.165,-.098,-.405),c.rotation.x=-.42,c.rotation.y=-.18,c.rotation.z=-.05;const l=new T(new z(.14,.225,.02),e);c.add(l),this.phoneCanvas=document.createElement("canvas"),this.phoneCanvas.width=256,this.phoneCanvas.height=400,this.phoneCtx=this.phoneCanvas.getContext("2d"),this.phoneTex=new Ve(this.phoneCanvas),this.phoneTex.colorSpace=fe;const h=new T(new pe(.125,.2),new mt({map:this.phoneTex}));h.position.z=.011,c.add(h);const d=new jt({color:16234289,flatShading:!0});for(const f of[-.084,.084]){const _=new T(new z(.15,.012,.025),d);_.position.set(0,f,.002),c.add(_)}this.barPivot.add(c);const u=new mt({color:62932,transparent:!0,opacity:0});this.turboGlowLeft=new T(new z(.03,.08,.16),u),this.turboGlowLeft.position.set(-.23,-.19,-.56),this.barPivot.add(this.turboGlowLeft),this.turboGlowRight=new T(new z(.03,.08,.16),u),this.turboGlowRight.position.set(.23,-.19,-.56),this.barPivot.add(this.turboGlowRight),this.headlightGlow=new $r(16773320,1.2,24),this.headlightGlow.position.set(0,-.15,-1.2),this.barPivot.add(this.headlightGlow),this.headlightTarget=new ge,this.headlightTarget.position.set(0,-1.6,-24),this.barPivot.add(this.headlightTarget),this.headlightBeam=new ol(16774356,0,95,Math.PI/5.2,.55,1.1),this.headlightBeam.position.set(0,-.18,-.8),this.headlightBeam.target=this.headlightTarget,this.barPivot.add(this.headlightBeam),this.root.position.set(0,-.22,-.22),t.add(this.root),this.drawPhoneScreen({destination:"LISTO",cargoEmoji:"🏍️",remainingMeters:0,timeRemaining:0,speedKmh:0,chatLine:"Elige una carrerita..."},999)}createAnalogDialTexture(t,e,n){const s=document.createElement("canvas");s.width=160,s.height=160;const a=s.getContext("2d");a.fillStyle=n,a.beginPath(),a.arc(80,80,78,0,Math.PI*2),a.fill(),a.strokeStyle="#cbd5e1",a.lineWidth=6,a.stroke();for(let o=0;o<=10;o++){const c=Math.PI*.78+o/10*Math.PI*1.44,l=o>=8;a.strokeStyle=l?e:"#f8fafc",a.lineWidth=o%2===0?4:2,a.beginPath(),a.moveTo(80+Math.cos(c)*52,80+Math.sin(c)*52),a.lineTo(80+Math.cos(c)*68,80+Math.sin(c)*68),a.stroke()}a.fillStyle="#94a3b8",a.font="bold 16px monospace",a.textAlign="center",a.fillText(t,80,126);const r=new Ve(s);return r.colorSpace=fe,r}createNeedle(t,e){const n=new z(.007,t,.006);return n.translate(0,t*.42,0),new T(n,new mt({color:e}))}buildMilanDash(t){const e=new Dt;e.position.set(-.065,-.115,-.44),e.rotation.x=-.52;const n=new T(new Vt(.088,.094,.036,16),this.fairingMat);n.rotation.x=Math.PI/2,e.add(n);const s=new T(new In(.075,16),new mt({map:this.createAnalogDialTexture("MILAN","#ef4444","#1b202e")}));s.position.z=.021,e.add(s),this.milanNeedle=this.createNeedle(.058,16707722),this.milanNeedle.position.z=.026,e.add(this.milanNeedle);const a=new T(new z(.1,.026,.02),t);a.position.set(0,-.09,.005),e.add(a);const r=new T(new z(.016,.012,.006),new mt({color:16096779}));r.position.set(-.022,-.09,.016),e.add(r);const o=new T(new z(.016,.012,.006),new mt({color:3900150}));return o.position.set(.022,-.09,.016),e.add(o),e}buildHorseDash(t){const e=new Dt;e.position.set(-.065,-.115,-.45),e.rotation.x=-.52;const n=new jt({color:14410479,flatShading:!0}),s=new T(new z(.24,.08,.022),t);e.add(s);const a=new T(new Vt(.065,.068,.036,16),n);a.rotation.x=Math.PI/2,a.position.set(-.072,.01,.004),e.add(a);const r=new T(new In(.058,16),new mt({map:this.createAnalogDialTexture("KM/H","#f59e0b","#0d1b2a")}));r.position.set(-.072,.01,.024),e.add(r),this.horseSpeedNeedle=this.createNeedle(.048,3718648),this.horseSpeedNeedle.position.set(-.072,.01,.029),e.add(this.horseSpeedNeedle);const o=new T(new Vt(.065,.068,.036,16),n);o.rotation.x=Math.PI/2,o.position.set(.072,.01,.004),e.add(o);const c=new T(new In(.058,16),new mt({map:this.createAnalogDialTexture("RPM","#ef4444","#0d1b2a")}));c.position.set(.072,.01,.024),e.add(c),this.horseRpmNeedle=this.createNeedle(.048,16729402),this.horseRpmNeedle.position.set(.072,.01,.029),e.add(this.horseRpmNeedle);const l=new T(new z(.02,.035,.01),new mt({color:3718648}));return l.position.set(0,-.02,.014),e.add(l),e}buildSbrDash(t){const e=new Dt;e.position.set(-.065,-.112,-.45),e.rotation.x=-.5;const n=new T(new z(.25,.125,.03),t);e.add(n);const s=new T(new In(.052,16),new mt({map:this.createAnalogDialTexture("RPM","#f43f5e","#18181b")}));s.position.set(-.062,0,.018),e.add(s),this.sbrTachNeedle=this.createNeedle(.044,16498468),this.sbrTachNeedle.position.set(-.062,0,.023),e.add(this.sbrTachNeedle);const a=new T(new pe(.115,.088),new mt({map:this.dashTex}));return a.position.set(.055,0,.018),e.add(a),e}buildKlrDash(t){const e=new Dt;e.position.set(-.065,-.085,-.47),e.rotation.x=-.35;const n=new T(new z(.2,.185,.034),t);e.add(n);const s=new T(new z(.21,.02,.07),this.fairingMat);s.position.set(0,.095,.02),e.add(s);const a=new T(new pe(.172,.145),new mt({map:this.dashTex}));return a.position.set(0,-.004,.02),e.add(a),e}buildR1Dash(t){const e=new Dt;e.position.set(-.065,-.105,-.46),e.rotation.x=-.44;const n=new T(new z(.27,.145,.026),t);e.add(n),this.shiftLightMesh=new T(new z(.22,.014,.012),new mt({color:62932})),this.shiftLightMesh.position.set(0,.062,.015),e.add(this.shiftLightMesh);const s=new T(new pe(.242,.112),new mt({map:this.dashTex}));return s.position.set(0,-.008,.016),e.add(s),e}setAtmosphere(t,e){t==="night"?(this.headlightGlow.intensity=2.6,this.headlightBeam.intensity=e==="rain"?140:120,this.headlightBeam.color.setHex(15660799),this.mirrorGlassMat.color.setHex(1779781)):t==="day"?(this.headlightGlow.intensity=e==="rain"?1.4:.4,this.headlightBeam.intensity=e==="rain"?28:0,this.headlightBeam.color.setHex(16774356),this.mirrorGlassMat.color.setHex(e==="rain"?6058112:8176885)):(this.headlightGlow.intensity=1.4,this.headlightBeam.intensity=e==="rain"?45:18,this.headlightBeam.color.setHex(16771509),this.mirrorGlassMat.color.setHex(e==="rain"?6443115:10054023))}setBikeModel(t,e){this.activeBikeId=t.id;const n=jr.find(a=>a.id===(e==null?void 0:e.paint));this.fairingMat.color.setHex((n==null?void 0:n.primaryHex)??t.primaryColor),this.accentMat.color.setHex((n==null?void 0:n.accentHex)??t.accentColor),this.barMat.color.setHex(t.style==="superbike"||t.style==="enduro"?2830138:13225689),this.turboGlowLeft.material.color.setHex(t.accentColor);for(const a of Object.keys(this.dashboards))this.dashboards[a].visible=a===t.id;this.crossbarMesh.visible=t.style==="enduro",t.style==="scooter"?(this.windscreen.visible=!1,this.handguardsGroup.visible=!1):t.style==="commuter"?(this.windscreen.visible=!0,this.windscreen.scale.set(.85,.72,1),this.windscreen.position.set(0,-.12,-.67),this.handguardsGroup.visible=!1):t.style==="sport"?(this.windscreen.visible=!0,this.windscreen.scale.set(1,1,1),this.windscreen.position.set(0,-.1,-.68),this.handguardsGroup.visible=!0):t.style==="enduro"?(this.windscreen.visible=!0,this.windscreen.scale.set(1.05,1.38,1),this.windscreen.position.set(0,-.06,-.68),this.handguardsGroup.visible=!0):(this.windscreen.visible=!0,this.windscreen.scale.set(1.25,1.15,1),this.windscreen.position.set(0,-.08,-.7),this.handguardsGroup.visible=!1),this.lastDashDraw=0,this.drawDigitalDashboard(86,t.baseTopSpeedKmh,!1,performance.now())}update(t,e,n,s,a,r,o){const c=(Math.sin(o*55)*.002+Math.cos(o*87)*.0015)*(.4+n/140),l=-e*.14,h=-e*.22;this.barPivot.rotation.y+=(l-this.barPivot.rotation.y)*Math.min(1,t*12),this.barPivot.rotation.z+=(h-this.barPivot.rotation.z)*Math.min(1,t*11);const d=a*.42;this.barPivot.rotation.x+=(d-this.barPivot.rotation.x)*Math.min(1,t*10),this.barPivot.position.y=c+a*.11,this.barPivot.position.z=a*.08;const u=Math.min(1.12,n/Math.max(120,s)),f=u*4.8%1*.65+u*.35,_=2.15-u*4.3,m=2.15-Math.min(1.08,f)*4.3;if(this.milanNeedle.rotation.z=_,this.horseSpeedNeedle.rotation.z=_,this.horseRpmNeedle.rotation.z=m,this.sbrTachNeedle.rotation.z=m,this.activeBikeId==="r1fajardo"){const E=this.shiftLightMesh.material;if(r||u>.92){const b=Math.floor(o*16)%2===0;E.color.setHex(b?16719426:62932)}else u>.7?E.color.setHex(16436245):E.color.setHex(62932)}(this.activeBikeId==="sbr200"||this.activeBikeId==="klr650"||this.activeBikeId==="r1fajardo")&&this.drawDigitalDashboard(n,s,r,performance.now());const g=this.turboGlowLeft.material,p=r?.95:0;g.opacity+=(p-g.opacity)*Math.min(1,t*14)}drawDigitalDashboard(t,e,n,s){if(s-this.lastDashDraw<70)return;this.lastDashDraw=s;const a=this.dashCtx,r=this.dashCanvas.width,o=this.dashCanvas.height,c=Math.min(1,t/Math.max(120,e)),l=Math.min(6,Math.max(1,Math.floor(c*5.6)+1));if(this.activeBikeId==="sbr200")a.fillStyle="#072a3b",a.fillRect(0,0,r,o),a.strokeStyle="#38bdf8",a.lineWidth=5,a.strokeRect(4,4,r-8,o-8),a.fillStyle="#7dd3fc",a.font="bold 20px monospace",a.textAlign="left",a.fillText("SBR 200",16,30),a.textAlign="right",a.fillText(`M:${l}`,r-16,30),a.fillStyle=n?"#fde047":"#e0f2fe",a.font="900 66px monospace",a.textAlign="center",a.fillText(String(Math.round(t)),r/2,102),a.fillStyle="#38bdf8",a.font="bold 18px monospace",a.fillText("KM/H",r/2,130);else if(this.activeBikeId==="klr650"){a.fillStyle="#291b06",a.fillRect(0,0,r,o),a.strokeStyle="#f59e0b",a.lineWidth=6,a.strokeRect(4,4,r-8,o-8),a.fillStyle="#f59e0b",a.fillRect(12,12,r-24,24),a.fillStyle="#1c1103",a.font="900 16px monospace",a.textAlign="center",a.fillText("N · EL ÁVILA · KLR650",r/2,30),a.fillStyle="#fde68a",a.font="900 58px monospace",a.textAlign="left",a.fillText(String(Math.round(t)).padStart(3,"0"),18,100),a.fillStyle="#fb923c",a.font="900 36px monospace",a.textAlign="right",a.fillText(`G${l}`,r-18,96);const h=12,d=Math.round(c*h);for(let u=0;u<h;u++)a.fillStyle=u<d?u>9?"#ef4444":"#f59e0b":"#4a3210",a.fillRect(14+u*19,114,14,18)}else{a.fillStyle="#090912",a.fillRect(0,0,r,o);const h=16,d=Math.round(c*h);for(let u=0;u<h;u++){const f=u<9?"#00f5d4":u<13?"#facc15":"#ff1e42";a.fillStyle=u<d?f:"#1e2030";const _=14+u*1.2;a.fillRect(10+u*15,36-_,11,_)}a.fillStyle=n?"#00f5d4":"#ffffff",a.font="900 68px monospace",a.textAlign="left",a.fillText(String(Math.round(t)),16,110),a.fillStyle="#7b2cbf",a.fillRect(184,52,58,66),a.fillStyle="#ffffff",a.font="900 46px monospace",a.textAlign="center",a.fillText(String(l),213,100),a.fillStyle=n?"#ff1e42":"#94a3b8",a.font="900 15px monospace",a.textAlign="left",a.fillText(n?"🔥 NITRO ACTIVO":"R1 TRACK · KM/H",16,134)}this.dashTex.needsUpdate=!0}drawPhoneScreen(t,e){if(e-this.lastPhoneDraw<85)return;this.lastPhoneDraw=e;const n=this.phoneCtx,s=this.phoneCanvas.width,a=this.phoneCanvas.height;n.fillStyle="#0e131f",n.fillRect(0,0,s,a),n.fillStyle=t.alertColor??"#128c7e",n.fillRect(0,0,s,54),n.fillStyle="#ffffff",n.font="bold 20px Arial, sans-serif",n.fillText(`MOTO-APP ${t.weatherIcon??"4G"}`,14,34),n.textAlign="right",n.fillText(t.clockText??"18:15",s-14,34),n.textAlign="left",n.font="bold 42px Arial, sans-serif",n.fillText(t.cargoEmoji,16,114),n.fillStyle="#ffd166",n.font="900 26px Arial, sans-serif",n.fillText(t.destination.slice(0,12),74,96),n.fillStyle="#9fb3c8",n.font="bold 20px Arial, sans-serif",n.fillText(`${Math.max(0,Math.round(t.remainingMeters))} m`,74,124),n.fillStyle="#1b2438",n.fillRect(16,144,s-32,92),n.strokeStyle="#00f5d4",n.lineWidth=4,n.beginPath(),n.moveTo(s/2,224),n.lineTo(s/2,160),n.stroke(),n.fillStyle="#ff595e",n.beginPath(),n.moveTo(s/2,154),n.lineTo(s/2-12,174),n.lineTo(s/2+12,174),n.closePath(),n.fill(),n.fillStyle=t.timeRemaining<10&&t.timeRemaining>0?"#ff4d4d":"#ffffff",n.font="900 34px monospace",n.textAlign="center",n.fillText(t.timeRemaining>0?`${t.timeRemaining.toFixed(1)}s`:"LISTO",s/2,284),n.fillStyle="#1f2d42",n.fillRect(14,304,s-28,78),n.fillStyle="#7bf1a8",n.font="bold 16px Arial, sans-serif",n.textAlign="left",n.fillText("💬 MENSAJE:",24,326),n.fillStyle="#ffffff",n.font="bold 17px Arial, sans-serif";const r=t.chatLine;n.fillText(r.slice(0,22),24,350),r.length>22&&n.fillText(r.slice(22,44),24,372),this.phoneTex.needsUpdate=!0}}class b0{constructor(t){D(this,"root");D(this,"tiltPivot");D(this,"wheeliePivot");D(this,"bikeBodyGroup");D(this,"frontWheel");D(this,"rearWheel");D(this,"brakeLightMat");D(this,"turboFlameMesh");D(this,"headlightBeam");D(this,"headlightTarget");D(this,"neonLight");D(this,"neonStripMesh");D(this,"riderHelmetMat");D(this,"riderVestMat");D(this,"riderGroup");D(this,"cargoMount");D(this,"cargoModels");D(this,"activeCargo",null);D(this,"chamoRightArm");D(this,"senoraUpperBody");D(this,"tortaStack");D(this,"bombonaCylinder");D(this,"empanadasBox");D(this,"dogHead");D(this,"dogLeftEar");D(this,"dogRightEar");D(this,"wheelSpin",0);this.root=new Dt,this.tiltPivot=new Dt,this.wheeliePivot=new Dt,this.wheeliePivot.position.set(0,.34,.72),this.tiltPivot.add(this.wheeliePivot),this.root.add(this.tiltPivot);const e=new T(new pe(1.5,2.7),new mt({map:pl(),transparent:!0,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.set(0,.025,0),this.root.add(e),this.brakeLightMat=new mt({color:13375520}),this.bikeBodyGroup=new Dt,this.bikeBodyGroup.position.set(0,-.34,-.72),this.wheeliePivot.add(this.bikeBodyGroup);const n=new ln(.11,.85,7);n.rotateX(Math.PI/2),this.turboFlameMesh=new T(n,new mt({color:62932,transparent:!0,opacity:.9})),this.turboFlameMesh.position.set(.28,.08,.65),this.turboFlameMesh.visible=!1,this.wheeliePivot.add(this.turboFlameMesh),this.headlightTarget=new ge,this.headlightTarget.position.set(0,-1.2,-28),this.wheeliePivot.add(this.headlightTarget),this.headlightBeam=new ol(16774356,0,105,Math.PI/4.8,.55,1.05),this.headlightBeam.position.set(0,.62,-1.65),this.headlightBeam.target=this.headlightTarget,this.wheeliePivot.add(this.headlightBeam),this.neonLight=new $r(62932,0,9),this.neonLight.position.set(0,.25,0),this.root.add(this.neonLight),this.neonStripMesh=new T(new pe(1.15,2.2),new mt({color:62932,transparent:!0,opacity:.48,depthWrite:!1})),this.neonStripMesh.rotation.x=-Math.PI/2,this.neonStripMesh.position.set(0,.035,0),this.neonStripMesh.visible=!1,this.root.add(this.neonStripMesh),this.riderGroup=this.buildRider(),this.riderGroup.position.set(0,-.34,-.72),this.wheeliePivot.add(this.riderGroup),this.cargoMount=new Dt,this.cargoMount.position.set(0,.58,-.2),this.wheeliePivot.add(this.cargoMount),this.cargoModels={chamo:this.buildChamoPassenger(),senora:this.buildSenoraPassenger(),torta:this.buildTortaCargo(),bombona:this.buildBombonaCargo(),empanadas:this.buildEmpanadasCargo(),perro:this.buildPerroCargo()};for(const s of Object.keys(this.cargoModels))this.cargoModels[s].visible=!1,this.cargoMount.add(this.cargoModels[s]);t.add(this.root)}buildWheel(t,e){const n=new Dt,s=new At({color:1381916,roughness:.88}),a=new At({color:13751771,roughness:.28,metalness:.78}),r=new T(new Vt(t,t,e,12),s);r.rotation.z=Math.PI/2,n.add(r);const o=new T(new Vt(t*.56,t*.56,e+.02,8),a);o.rotation.z=Math.PI/2,n.add(o);const c=new T(new z(e+.03,t*1.1,.05),a);return n.add(c),n}setBikeModel(t,e){for(;this.bikeBodyGroup.children.length>0;)this.bikeBodyGroup.remove(this.bikeBodyGroup.children[0]);const n=jr.find(C=>C.id===(e==null?void 0:e.paint)),s=(n==null?void 0:n.primaryHex)??t.primaryColor,a=(n==null?void 0:n.accentHex)??t.accentColor,r=ml.find(C=>C.id===(e==null?void 0:e.neon));r!=null&&r.neonHex?(this.neonLight.color.setHex(r.neonHex),this.neonLight.intensity=5.5,this.neonStripMesh.material.color.setHex(r.neonHex),this.neonStripMesh.visible=!0):(this.neonLight.intensity=0,this.neonStripMesh.visible=!1);const o=gl.find(C=>C.id===(e==null?void 0:e.gear));(o==null?void 0:o.helmetHex)!==void 0&&this.riderHelmetMat.color.setHex(o.helmetHex),(o==null?void 0:o.vestHex)!==void 0&&this.riderVestMat.color.setHex(o.vestHex);const c=new At({color:s,roughness:.3,metalness:.32,flatShading:!0}),l=new At({color:a,roughness:.35,metalness:.28,flatShading:!0}),h=new At({color:1974312,roughness:.6,metalness:.35}),d=new At({color:14410479,roughness:.25,metalness:.85}),u=new At({color:1579039,roughness:.85}),f=t.style==="scooter",_=t.style==="enduro",m=t.style==="superbike",g=f?.24:_?.36:.32,p=m?.24:.16;if(this.frontWheel=this.buildWheel(g,.15),this.frontWheel.position.set(0,g,-.78),this.bikeBodyGroup.add(this.frontWheel),this.rearWheel=this.buildWheel(g,p),this.rearWheel.position.set(0,g,.72),this.bikeBodyGroup.add(this.rearWheel),f){const C=new T(new z(.5,.1,.9),h);C.position.set(0,.34,-.1),this.bikeBodyGroup.add(C);const y=new T(new z(.52,.68,.26),c);y.position.set(0,.68,-.6),y.rotation.x=-.2,this.bikeBodyGroup.add(y);const x=new T(new z(.56,.44,.92),c);x.position.set(0,.56,.44),this.bikeBodyGroup.add(x);const P=new T(new z(.58,.1,.94),l);P.position.set(0,.62,.44),this.bikeBodyGroup.add(P);const V=new T(new z(.46,.14,.88),u);V.position.set(0,.82,.36),this.bikeBodyGroup.add(V)}else{const C=m?.56:.42,y=_?.52:.44,x=new T(new z(C,y,1.38),c);x.position.set(0,_?.74:.64,-.02),this.bikeBodyGroup.add(x);const P=new T(new z(C+.05,.24,.58),l);P.position.set(0,_?.98:.88,-.26),this.bikeBodyGroup.add(P);const V=new T(new z(.38,.13,.82),u);V.position.set(0,_?.96:.86,.32),this.bikeBodyGroup.add(V);const G=new T(new z(m?.58:.4,m?.42:.34,.42),c);if(G.position.set(0,_?1.06:.92,-.72),G.rotation.x=.24,this.bikeBodyGroup.add(G),t.style!=="commuter"){const X=new T(new z(.38,_?.34:.24,.04),new mt({color:1448750,transparent:!0,opacity:.65}));X.position.set(0,_?1.28:1.12,-.78),X.rotation.x=-.45,this.bikeBodyGroup.add(X)}const j=new T(new z(.46,.05,.44),d);j.position.set(0,_?.94:.84,.86),this.bikeBodyGroup.add(j)}const E=_?1.16:f?1.04:1.06,b=new T(new Vt(.025,.025,.86,6),m?h:d);b.rotation.z=Math.PI/2,b.position.set(0,E,-.54),this.bikeBodyGroup.add(b);for(const C of[-1,1]){const y=new T(new z(.14,.08,.04),h);y.position.set(C*.44,E+.14,-.56),this.bikeBodyGroup.add(y)}const M=new T(new Vt(.065,.085,.92,8),d);M.rotation.x=Math.PI/2-.15,M.position.set(.28,.46,.46),this.bikeBodyGroup.add(M);const L=new T(new z(.26,.18,.08),new mt({color:16775372}));L.position.set(0,_?1.04:.9,-.92),this.bikeBodyGroup.add(L);const R=new T(new z(.32,.14,.08),this.brakeLightMat);R.position.set(0,f?.72:.84,.96),this.bikeBodyGroup.add(R);const A=new T(new pe(.34,.19),new mt({map:Gs(!1)}));A.position.set(0,f?.54:.64,.99),this.bikeBodyGroup.add(A),this.turboFlameMesh.material.color.setHex(t.accentColor)}buildRider(){const t=new Dt,e=new At({color:1976635,roughness:.78,flatShading:!0});this.riderVestMat=new At({color:16769075,roughness:.55,flatShading:!0});const n=new At({color:1981023,roughness:.85,flatShading:!0});this.riderHelmetMat=new At({color:988970,roughness:.25,metalness:.3});const s=new mt({color:3718648}),a=new T(new z(.46,.58,.3),e);a.position.set(0,1.2,-.02),a.rotation.x=-.28,t.add(a);const r=new T(new z(.48,.42,.32),this.riderVestMat);r.position.set(0,1.2,-.01),r.rotation.x=-.28,t.add(r);const o=new T(new Ue(.2,10,10),this.riderHelmetMat);o.position.set(0,1.62,-.14),t.add(o);const c=new T(new z(.28,.08,.1),s);c.position.set(0,1.62,-.3),t.add(c);for(const l of[-1,1]){const h=new T(new z(.13,.13,.55),e);h.position.set(l*.29,1.24,-.32),h.rotation.x=.22,h.rotation.y=l*-.18,t.add(h);const d=new T(new z(.16,.5,.2),n);d.position.set(l*.24,.68,-.08),d.rotation.x=-.32,t.add(d)}return t}buildChamoPassenger(){const t=new Dt,e=new At({color:15680580,roughness:.78,flatShading:!0}),n=new At({color:959977,roughness:.65,flatShading:!0}),s=new At({color:3359061,roughness:.85,flatShading:!0}),a=new At({color:16436245,roughness:.3}),r=new T(new z(.44,.54,.28),e);r.position.set(0,.32,.14),r.rotation.x=-.15,t.add(r);const o=new T(new z(.38,.44,.22),n);o.position.set(0,.34,.34),o.rotation.x=-.15,t.add(o);const c=new T(new Ue(.19,10,10),a);c.position.set(0,.72,.08),t.add(c);const l=new T(new z(.12,.12,.42),e);l.position.set(-.26,.34,-.06),t.add(l);const h=new z(.12,.46,.12);h.translate(0,.2,0),this.chamoRightArm=new T(h,e),this.chamoRightArm.position.set(.28,.44,.12),this.chamoRightArm.rotation.z=-.4,t.add(this.chamoRightArm);for(const d of[-1,1]){const u=new T(new z(.15,.44,.18),s);u.position.set(d*.25,-.1,.06),t.add(u)}return t}buildSenoraPassenger(){const t=new Dt,e=new At({color:11032055,roughness:.8,flatShading:!0}),n=new At({color:3868516,roughness:.85,flatShading:!0}),s=new At({color:14870768,roughness:.8}),a=new At({color:14261106,roughness:.7}),r=new At({color:16007006,roughness:.5});this.senoraUpperBody=new Dt,this.senoraUpperBody.position.set(0,.06,.14);const o=new T(new z(.48,.5,.3),e);o.position.set(0,.24,0),this.senoraUpperBody.add(o);const c=new T(new Ue(.18,10,10),a);c.position.set(0,.62,-.02),this.senoraUpperBody.add(c);const l=new T(new Ue(.12,8,8),s);l.position.set(0,.68,.14),this.senoraUpperBody.add(l);const h=new T(new Ue(.19,8,8),r);h.scale.set(1,.75,1),h.position.set(0,.69,-.01),this.senoraUpperBody.add(h);for(const u of[-1,1]){const f=new T(new z(.12,.12,.46),e);f.position.set(u*.27,.28,-.18),this.senoraUpperBody.add(f)}const d=new T(new z(.14,.26,.3),r);d.position.set(.32,.12,.08),this.senoraUpperBody.add(d),t.add(this.senoraUpperBody);for(const u of[-1,1]){const f=new T(new z(.16,.42,.2),n);f.position.set(u*.24,-.12,.06),t.add(f)}return t}buildTortaCargo(){const t=new Dt,e=new At({color:16317180,roughness:.7}),n=new At({color:16436245,roughness:.6}),s=new At({color:16020150,roughness:.45}),a=new At({color:16773618,roughness:.35}),r=new mt({color:16638023}),o=new T(new z(.66,.08,.66),e);o.position.set(0,.02,.28),t.add(o);const c=new T(new z(.68,.1,.08),n);c.position.set(0,.02,.28),t.add(c),this.tortaStack=new Dt,this.tortaStack.position.set(0,.06,.28);const l=new T(new Vt(.28,.29,.22,12),s);l.position.y=.11,this.tortaStack.add(l);const h=new T(new Vt(.2,.21,.19,12),a);h.position.y=.31,this.tortaStack.add(h);const d=new T(new Vt(.13,.14,.15,12),s);d.position.y=.47,this.tortaStack.add(d);for(const u of[-.06,0,.06]){const f=new T(new Vt(.015,.015,.12,6),a);f.position.set(u,.6,0),this.tortaStack.add(f);const _=new T(new Ue(.026,6,6),r);_.position.set(u,.68,0),this.tortaStack.add(_)}return t.add(this.tortaStack),t}buildBombonaCargo(){const t=new Dt,e=new At({color:9741240,roughness:.4,metalness:.65}),n=new At({color:165063,roughness:.45,metalness:.4}),s=new At({color:16436245,roughness:.8});this.bombonaCylinder=new Dt,this.bombonaCylinder.position.set(0,.04,.3);const a=new T(new Vt(.24,.24,.64,12),e);a.position.y=.34,this.bombonaCylinder.add(a);const r=new T(new Vt(.246,.246,.16,12),n);r.position.y=.48,this.bombonaCylinder.add(r);const o=new T(new Ue(.235,10,8),e);o.scale.set(1,.45,1),o.position.y=.66,this.bombonaCylinder.add(o);const c=new T(new Vt(.14,.15,.12,8,1,!0),n);c.position.y=.76,this.bombonaCylinder.add(c);for(const l of[.22,.44]){const h=new T(new Xr(.255,.02,6,14),s);h.rotation.x=Math.PI/2,h.position.y=l,this.bombonaCylinder.add(h)}return t.add(this.bombonaCylinder),t}buildEmpanadasCargo(){const t=new Dt,e=new At({color:16347926,roughness:.48,flatShading:!0}),n=new At({color:16707722,roughness:.5}),s=new At({color:15357964,roughness:.45});this.empanadasBox=new Dt,this.empanadasBox.position.set(0,.04,.28);const a=new T(new z(.62,.58,.54),e);a.position.y=.3,this.empanadasBox.add(a);const r=new T(new z(.64,.12,.56),n);r.position.y=.32,this.empanadasBox.add(r);const o=new T(new z(.65,.08,.57),s);o.position.y=.61,this.empanadasBox.add(o);const c=new mt({color:16777215,transparent:!0,opacity:.55});for(const l of[-.14,0,.14]){const h=new T(new Ue(.06,6,6),c);h.position.set(l,.74+Math.abs(l)*.4,0),this.empanadasBox.add(h)}return t.add(this.empanadasBox),t}buildPerroCargo(){const t=new Dt,e=new At({color:959977,roughness:.65,flatShading:!0}),n=new At({color:14251782,roughness:.8,flatShading:!0}),s=new At({color:16639626,roughness:.8}),a=new mt({color:988970}),r=new T(new z(.46,.48,.34),e);r.position.set(0,.28,.14),t.add(r),this.dogHead=new Dt,this.dogHead.position.set(0,.66,.14);const o=new T(new z(.32,.28,.3),n);this.dogHead.add(o);const c=new T(new z(.18,.12,.14),s);c.position.set(0,-.04,.18),this.dogHead.add(c);const l=new T(new z(.08,.06,.06),a);l.position.set(0,.01,.25),this.dogHead.add(l);const h=new T(new z(.34,.09,.06),a);h.position.set(0,.05,.15),this.dogHead.add(h);const d=new z(.1,.22,.12);d.translate(-.04,-.09,0),this.dogLeftEar=new T(d,n),this.dogLeftEar.position.set(-.16,.1,0),this.dogHead.add(this.dogLeftEar);const u=new z(.1,.22,.12);return u.translate(.04,-.09,0),this.dogRightEar=new T(u,n),this.dogRightEar.position.set(.16,.1,0),this.dogHead.add(this.dogRightEar),t.add(this.dogHead),t}setCargo(t){this.activeCargo=t;for(const e of Object.keys(this.cargoModels))this.cargoModels[e].visible=e===t}setAtmosphere(t,e){t==="night"?(this.headlightBeam.intensity=e==="rain"?165:145,this.headlightBeam.color.setHex(15660799)):t==="day"?(this.headlightBeam.intensity=e==="rain"?32:0,this.headlightBeam.color.setHex(16774356)):(this.headlightBeam.intensity=e==="rain"?50:22,this.headlightBeam.color.setHex(16771509))}setVisible(t){this.root.visible=t}update(t,e,n,s,a,r,o,c,l,h,d){this.root.position.set(e,0,0);const u=-n*.34;this.tiltPivot.rotation.z+=(u-this.tiltPivot.rotation.z)*Math.min(1,t*12),this.tiltPivot.rotation.y+=(-n*.08-this.tiltPivot.rotation.y)*Math.min(1,t*10);const f=a*.48;if(this.wheeliePivot.rotation.x+=(f-this.wheeliePivot.rotation.x)*Math.min(1,t*10),this.wheelSpin-=s*t*2.8,this.frontWheel&&(this.frontWheel.rotation.x=this.wheelSpin),this.rearWheel&&(this.rearWheel.rotation.x=this.wheelSpin),this.brakeLightMat.color.setHex(o?16720418:10031642),this.turboFlameMesh.visible=r,r){const _=.8+Math.sin(d*65)*.28;this.turboFlameMesh.scale.set(1,1,_)}if(this.activeCargo==="torta"){const _=(100-c)/100*.36,m=-n*.24+Math.sin(d*14)*.04;this.tortaStack.rotation.z+=(m+_-this.tortaStack.rotation.z)*Math.min(1,t*9)}else if(this.activeCargo==="chamo"){const m=h>65||r||a>.3?-2.6+Math.sin(d*18)*.35:-.45;this.chamoRightArm.rotation.z+=(m-this.chamoRightArm.rotation.z)*Math.min(1,t*10)}else if(this.activeCargo==="senora"){const _=l/100,m=-.15-_*.45;this.senoraUpperBody.rotation.x+=(m-this.senoraUpperBody.rotation.x)*Math.min(1,t*8),this.senoraUpperBody.rotation.z=_>.4?Math.sin(d*36)*.08*_:0}else if(this.activeCargo==="bombona"){const _=l/100*.08;this.bombonaCylinder.rotation.z=-n*.1+Math.sin(d*28)*_}else if(this.activeCargo==="empanadas")this.empanadasBox.rotation.z=-n*.14,this.empanadasBox.position.y=.04+Math.sin(d*16)*.015;else if(this.activeCargo==="perro"){const _=.35+Math.sin(d*(14+s*.4))*.45;this.dogLeftEar.rotation.z=-_,this.dogRightEar.rotation.z=_,this.dogHead.rotation.y=-n*.45+Math.sin(d*4)*.12,this.dogHead.position.y=.66+(h>60?Math.abs(Math.sin(d*12))*.06:0)}}}class E0{constructor(t){D(this,"scene");D(this,"vehicles",[]);D(this,"hazards",[]);D(this,"nextId",1);D(this,"spawnDistAccum",0);D(this,"oncomingDistAccum",0);D(this,"hazardDistAccum",0);D(this,"alcabalaDistAccum",0);D(this,"clock",0);this.scene=t}clear(){for(const t of this.vehicles)this.scene.remove(t.mesh);for(const t of this.hazards)this.scene.remove(t.mesh);this.vehicles=[],this.hazards=[],this.spawnDistAccum=0,this.oncomingDistAccum=0,this.hazardDistAccum=0,this.alcabalaDistAccum=0}spawnTrancaJam(){const e=Math.floor(Math.random()*qn.length);for(let n=0;n<qn.length;n++){if(n===e)continue;const s=qn[n]+(Math.random()-.5)*.3,a=-215-n%2*5.5,r=["sedan","suv","buseta","taxi"],o=r[Math.floor(Math.random()*r.length)];this.spawnVehicleAtX(s,a,o,!1);const c=this.vehicles[this.vehicles.length-1];c&&(c.speedMs=6.5)}}createPiqueRivalMesh(){const{group:t}=this.buildVehicleMesh("moto",!1),e=new T(new Ks(.38,0),new mt({color:16436245}));return e.position.set(0,2.45,0),e.name="rivalBeacon",t.add(e),this.scene.add(t),t}seedInitialTraffic(){const t=[-68,-112,-156,-204,-252];for(let e=0;e<t.length;e++){const n=t[e],s=Math.floor(Math.random()*qn.length),a=qn[s]+(Math.random()-.5)*.55,r=e===1?"moto":Math.random()<.22?"buseta":void 0;this.spawnVehicleAtX(a,n,r,!1)}this.spawnVehicleAtX(vc,-185,"sedan",!0)}applyHornWave(t,e,n,s){let a=0,r=0;for(const o of this.vehicles)if(!(o.kind==="accidentado"||o.oncoming)&&o.z<-2&&o.z>-e){const c=o.x-t;if(Math.abs(c)<4.8){const l=o.kind==="buseta"||o.kind==="suv"?-.18:o.kind==="moto"?.22:0,h=Ne.clamp(s+l,.22,.92);if(Math.random()>h){r++;continue}const d=c>=0?1:-1;o.laneChangeDir===-d&&(o.laneChangeDir=0,o.laneChangeTimer=0),o.hornNudgeOffset=Ne.clamp(o.hornNudgeOffset+d*n,-1.55,1.55),o.targetX=Ne.clamp(o.x+d*n,Cr+1.35,es-1.1),a++}}return{nudged:a,ignored:r}}update(t,e,n,s,a){this.clock+=t;const r={nearMisses:[],crashes:[],potholeHits:0,potholeWheelies:0,alcabalasDodged:0},o=e*t;this.spawnDistAccum+=o,this.oncomingDistAccum+=o,this.hazardDistAccum+=o,this.alcabalaDistAccum+=o;const c=Math.max(25,39-a*4.5);this.spawnDistAccum>=c&&this.vehicles.length<20&&(this.spawnDistAccum=0,this.spawnTrafficWave(a));const l=Math.max(85,130-a*14);if(this.oncomingDistAccum>=l){this.oncomingDistAccum=0;const _=-295-Math.random()*30;if(!this.vehicles.some(g=>g.oncoming&&Math.abs(g.z-_)<55)){const g=["sedan","suv","pickup","taxi"],p=g[Math.floor(Math.random()*g.length)];this.spawnVehicleAtX(vc+(Math.random()-.5)*.4,_,p,!0)}}const h=Math.max(66,98-a*10);this.hazardDistAccum>=h&&(this.hazardDistAccum=0,this.spawnPothole(-265-Math.random()*40));const d=420-a*35;this.alcabalaDistAccum>=d&&(this.alcabalaDistAccum=0,this.spawnAlcabala(-305));const u=.48,f=1.08;for(let _=this.vehicles.length-1;_>=0;_--){const m=this.vehicles[_],g=e-m.speedMs;if(m.z+=g*t,m.kind==="accidentado"){const C=Math.floor(this.clock*5)%2===0;m.blinkerLeft&&(m.blinkerLeft.visible=C),m.blinkerRight&&(m.blinkerRight.visible=C)}if(!m.oncoming&&(m.kind==="buseta"||m.kind==="pickup"||m.kind==="suv"||m.kind==="moto")&&m.z>-120&&m.z<-28){const C=m.kind==="moto"?.48:m.kind==="buseta"?.36:.16;if(m.laneChangeTimer===0&&m.laneChangeDir===0&&Math.random()<t*C){const y=m.x>1.7?-1:1,x=m.x+y*_c;x>=-3.6&&x<=7&&(m.laneChangeDir=y,m.laneChangeTimer=m.kind==="moto"?.55:.72)}}if(m.laneChangeTimer>0){m.laneChangeTimer-=t;const C=Math.floor(this.clock*12)%2===0;m.blinkerLeft&&(m.blinkerLeft.visible=m.laneChangeDir<0&&C),m.blinkerRight&&(m.blinkerRight.visible=m.laneChangeDir>0&&C),m.laneChangeTimer<=0&&m.laneChangeDir!==0&&(m.targetX=Ne.clamp(m.x+m.laneChangeDir*_c,-3.5,6.9),m.laneChangeDir=0,m.blinkerLeft&&(m.blinkerLeft.visible=!1),m.blinkerRight&&(m.blinkerRight.visible=!1))}const p=m.x;m.x+=(m.targetX-m.x)*Math.min(1,t*(m.kind==="moto"?6.2:4.5));const E=(m.x-p)/Math.max(.001,t);m.mesh.position.set(m.x,0,m.z);const b=m.oncoming?Math.PI:0;m.mesh.rotation.y=b+Ne.clamp(-E*.03,-.14,.14),m.kind==="moto"&&(m.mesh.rotation.z=Ne.clamp(-E*.055,-.34,.34));const M=m.width*.5,L=m.length*.5,R=Math.abs(m.z)<L+f,A=Math.abs(m.x-n);if(!m.hit&&R&&A<M+u)m.hit=!0,r.crashes.push({source:"vehicle",x:m.x});else if(!m.hit&&!m.nearMissed&&m.z>-.5&&m.z<L+3.2&&e>12&&A>=M+u&&A<M+u+1.42){m.nearMissed=!0;const C=1-(A-(M+u))/1.38;r.nearMisses.push({vehicle:m,tightness:C})}(m.z>24||m.z<-340)&&(this.scene.remove(m.mesh),this.vehicles.splice(_,1))}for(let _=this.hazards.length-1;_>=0;_--){const m=this.hazards[_];if(m.z+=e*t,m.mesh.position.z=m.z,m.kind==="alcabala"&&m.sirenRed&&m.sirenBlue){const E=Math.floor(this.clock*8)%2===0;m.sirenRed.material.color.setHex(E?16720418:4458504),m.sirenBlue.material.color.setHex(E?529732:2263295)}const g=Math.abs(m.x-n),p=Math.abs(m.z)<m.length*.5+f;!m.resolved&&p&&g<m.width*.5+u?(m.resolved=!0,m.kind==="pothole"?s?r.potholeWheelies++:r.potholeHits++:m.kind==="alcabala"&&r.crashes.push({source:"alcabala",x:m.x})):!m.resolved&&m.kind==="alcabala"&&m.z>m.length*.5+2.5&&(m.resolved=!0,e>22&&r.alcabalasDodged++),m.z>24&&(this.scene.remove(m.mesh),this.hazards.splice(_,1))}return r}spawnTrafficWave(t){const e=-265-Math.random()*25,n=Math.random(),s=n<.12+t*.08?3:n<.72?2:1,a=[...qn];if(Math.random()<.3){const o=[-1.7,1.7,5.1];a[Math.floor(Math.random()*a.length)]=o[Math.floor(Math.random()*o.length)]}const r=a.sort(()=>Math.random()-.5).slice(0,s);for(let o=0;o<r.length;o++){const c=e-o*(16+Math.random()*14),l=(Math.random()-.5)*.65,h=Ne.clamp(r[o]+l,Cr+1.4,7.2);this.vehicles.some(u=>!u.oncoming&&Math.abs(u.x-h)<2.6&&Math.abs(u.z-c)<24)||this.spawnVehicleAtX(h,c,void 0,!1)}if(Math.random()<.24+t*.05){const o=xc[0],c=e-18-Math.random()*20;this.vehicles.some(h=>Math.abs(h.x-o)<2.5&&Math.abs(h.z-c)<34)||this.spawnVehicleAtX(o,c,Math.random()<.75?"accidentado":"taxi",!1)}}spawnVehicleAtX(t,e,n,s=!1){let a=n??"sedan";if(!n){const u=Math.random();u<.16?a="moto":u<.32?a="buseta":u<.54?a="suv":u<.68?a="taxi":u<.82?a="pickup":a="sedan"}const{group:r,width:o,length:c,blinkerLeft:l,blinkerRight:h}=this.buildVehicleMesh(a,s);r.position.set(t,0,e),s&&(r.rotation.y=Math.PI),this.scene.add(r);const d=s?-(14+Math.random()*6):a==="accidentado"?0:a==="moto"?15+Math.random()*4.5:a==="buseta"?9+Math.random()*3:10.5+Math.random()*4.5;this.vehicles.push({id:this.nextId++,kind:a,oncoming:s,mesh:r,x:t,targetX:t,z:e,speedMs:d,width:o,length:c,nearMissed:!1,hit:!1,laneChangeTimer:0,laneChangeDir:0,blinkerLeft:l,blinkerRight:h,hornNudgeOffset:0})}buildVehicleMesh(t,e=!1){const n=new Dt,s=new At({color:1447452,roughness:.88,metalness:.08}),a=new At({color:13751771,roughness:.32,metalness:.72}),r=new At({color:2237742,roughness:.6,metalness:.3}),o=new At({color:1713720,roughness:.16,metalness:.55}),c=new mt({color:16720946}),l=new mt({map:pl(),transparent:!0,depthWrite:!1}),h=(X,B)=>{const $=new T(new pe(X*1.32,B*1.18),l);$.rotation.x=-Math.PI/2,$.position.y=.025,n.add($)},d=(X,B,$,k,at)=>{const ot=new T(new Vt(k,k,at,10),s);ot.rotation.z=Math.PI/2,ot.position.set(X,B,$),n.add(ot);const _t=new T(new Vt(k*.52,k*.52,at+.02,8),a);_t.rotation.z=Math.PI/2,_t.position.set(X,B,$),n.add(_t)};if(t==="moto"){h(.96*1.15,2.35*1.1);const $=[14034984,1928150,15906565,2853438,2042167],k=new At({color:$[Math.floor(Math.random()*$.length)],roughness:.35,metalness:.3,flatShading:!0}),at=[1976635,16769075,15087942,2450411],ot=new At({color:at[Math.floor(Math.random()*at.length)],roughness:.78,flatShading:!0}),_t=new At({color:Math.random()<.5?1120295:16317180,roughness:.25,metalness:.2});for(const Zt of[-.78,.78])d(0,.34,Zt,.34,.16);const It=new T(new z(.42,.5,1.55),k);It.position.set(0,.62,0),n.add(It);const Wt=new T(new Vt(.065,.08,.85,6),a);Wt.rotation.x=Math.PI/2-.14,Wt.position.set(.26,.44,.48),n.add(Wt);const Z=new T(new Vt(.025,.025,.86,6),r);Z.rotation.z=Math.PI/2,Z.position.set(0,1.05,-.52),n.add(Z);const st=new T(new z(.24,.14,.08),c);st.position.set(0,.82,.9),n.add(st);const gt=new T(new pe(.32,.18),new mt({map:Gs(!1)}));gt.position.set(0,.62,.94),n.add(gt);const ct=new T(new z(.24,.18,.08),new mt({color:16775369}));ct.position.set(0,.92,-.82),n.add(ct);const nt=new mt({color:16758531}),vt=new T(new z(.14,.1,.08),nt);vt.position.set(-.28,.8,.86),vt.visible=!1,n.add(vt);const Et=new T(new z(.14,.1,.08),nt);Et.position.set(.28,.8,.86),Et.visible=!1,n.add(Et);const qt=new T(new z(.52,.66,.36),ot);qt.position.set(0,1.24,.08),qt.rotation.x=-.22,n.add(qt);const Ft=new T(new Ue(.21,10,10),_t);if(Ft.position.set(0,1.72,-.02),n.add(Ft),Math.random()<.45){const Zt=[16731471,16747520,1096065],I=new At({color:Zt[Math.floor(Math.random()*Zt.length)],roughness:.6,flatShading:!0}),Pe=new T(new z(.54,.56,.44),I);Pe.position.set(0,1.32,.42),n.add(Pe)}return{group:n,width:.96,length:2.35,blinkerLeft:vt,blinkerRight:Et}}if(t==="buseta"){h(2.48,6.9);const $=new At({color:16052970,roughness:.4,metalness:.18,flatShading:!0}),k=[14034984,30646,2792847,16219904],at=new At({color:k[Math.floor(Math.random()*k.length)],roughness:.35,metalness:.25,flatShading:!0}),ot=new T(new z(2.48,2.25,6.9),$);ot.position.y=1.48,n.add(ot);const _t=new T(new z(2.48+.08,.26,.22),a);_t.position.set(0,.52,6.9*.5+.06),n.add(_t);const It=new T(new z(2.48+.04,.46,6.9+.04),at);It.position.y=1.22,n.add(It);const Wt=new T(new z(2.48+.03,.62,6.9*.8),o);Wt.position.set(0,1.98,0),n.add(Wt);const Z=new T(new pe(2.48*.82,.78),new mt({map:d0()}));Z.position.set(0,1.98,6.9*.5+.03),n.add(Z);const st=new T(new pe(.68,.34),new mt({map:Gs(!0)}));st.position.set(0,.84,6.9*.5+.04),n.add(st);const gt=new T(new z(1.35,.28,2.2),new At({color:13357785,roughness:.5}));gt.position.set(0,2.72,-.4),n.add(gt);const ct=new mt({color:16758531});let nt,vt;for(const Et of[-1,1]){const qt=new T(new z(.46,.24,.08),c);qt.position.set(Et*.86,.88,6.9*.5+.03),n.add(qt);const Ft=new T(new z(.22,.1,.06),c);Ft.position.set(Et*1,2.48,6.9*.5+.03),n.add(Ft);const Zt=new T(new z(.32,.24,.1),ct);Zt.position.set(Et*1.02,1.16,6.9*.5+.05),Zt.visible=!1,n.add(Zt),Et<0?nt=Zt:vt=Zt}for(const Et of[-1,1])for(const qt of[-2.15,2.15])d(Et*1.15,.42,qt,.42,.3);return{group:n,width:2.48,length:6.9,blinkerLeft:nt,blinkerRight:vt}}const u=[13187899,2845872,15067115,3114330,8736014,4674921,14711391,1976635],f=[1120295,16317180,3359061,413243,8330525,10265519],_=t==="taxi"?16173326:t==="accidentado"?9279918:t==="suv"?f[Math.floor(Math.random()*f.length)]:t==="pickup"?Math.random()<.5?15857145:3098712:u[Math.floor(Math.random()*u.length)],m=t==="suv"?2.18:t==="pickup"?2.15:2.02,g=t==="suv"||t==="pickup"?4.85:4.35;h(m,g);const p=new At({color:_,roughness:.32,metalness:.32,flatShading:!0}),E=t==="suv"?.92:.78,b=new T(new z(m,E,g),p);b.position.y=t==="suv"?.84:.72,n.add(b);const M=new T(new z(m+.06,.24,.16),r);M.position.set(0,.44,g*.5+.03),n.add(M);const L=new T(new z(m+.06,.24,.16),r);L.position.set(0,.44,-(g*.5+.03)),n.add(L);const R=new T(new Vt(.06,.06,.24,6),a);R.rotation.x=Math.PI/2,R.position.set(m*.32,.34,g*.5+.12),n.add(R);for(const X of[-1,1]){const B=new T(new z(.22,.12,.14),p);B.position.set(X*(m*.5+.08),t==="suv"?1.38:1.18,-.45),n.add(B)}if(t==="suv"){const X=new T(new z(m*.9,.78,g*.72),p);X.position.set(0,1.66,.32),n.add(X);const B=new At({color:725019,roughness:.12,metalness:.65}),$=new T(new z(m*.92,.5,g*.62),B);$.position.set(0,1.66,.32),n.add($);const k=new T(new z(m*.78,.52,.08),B);k.position.set(0,1.68,g*.36+.33),n.add(k);for(const _t of[-1,1]){const It=new T(new z(.08,.1,g*.62),a);It.position.set(_t*(m*.38),2.1,.3),n.add(It)}const at=new T(new Vt(.38,.38,.24,12),s);at.rotation.x=Math.PI/2,at.position.set(.32,1.15,g*.5+.14),n.add(at);const ot=new T(new Vt(.28,.28,.26,10),p);ot.rotation.x=Math.PI/2,ot.position.set(.32,1.15,g*.5+.15),n.add(ot)}else if(t==="pickup"){const X=new T(new z(m*.88,.74,1.95),p);X.position.set(0,1.44,-.62),n.add(X);const B=new T(new z(m*.9,.46,1.55),o);B.position.set(0,1.46,-.62),n.add(B);const $=new T(new z(m*.76,.52,.08),o);$.position.set(0,1.46,.36),n.add($);const k=new T(new z(m*.8,.52,.12),r);k.position.set(0,1.38,.52),n.add(k)}else{const X=new T(new z(m*.84,.64,2.25),p);X.position.set(0,1.39,-.1),n.add(X);const B=new T(new z(m*.86,.4,1.8),o);B.position.set(0,1.4,-.1),n.add(B);const $=new T(new z(m*.74,.46,.08),o);if($.position.set(0,1.4,1.03),n.add($),t==="taxi"){const k=new T(new z(.62,.22,.24),new mt({color:16774064}));k.position.set(0,1.82,-.1),n.add(k)}}const A=new mt({color:16758531});let C,y;for(const X of[-1,1]){const B=new T(new z(.42,.19,.06),c);if(B.position.set(X*(m*.36),.82,g*.5+.03),n.add(B),t==="pickup"||t==="suv"||t==="accidentado"){const $=new T(new z(.28,.2,.09),A);$.position.set(X*(m*.44),t==="suv"?1.12:1,g*.5+.05),$.visible=t==="accidentado",n.add($),X<0?C=$:y=$}}if(t==="accidentado"){const X=new T(new ln(.28,.85,5),new At({color:16734751,roughness:.6,flatShading:!0}));X.position.set(0,.42,g*.5+2.2),n.add(X)}const x=Gs(t==="taxi"),P=new mt({map:x}),V=new T(new pe(.62,.31),P);V.position.set(t==="suv"?-.44:0,t==="suv"?.78:.67,g*.5+.04),n.add(V);const G=new T(new pe(.62,.31),P);G.rotation.y=Math.PI,G.position.set(0,.64,-(g*.5+.04)),n.add(G);const j=new mt({color:e?16776160:16639626});for(const X of[-1,1]){const B=new T(new z(e?.48:.36,e?.24:.17,.08),j);B.position.set(X*(m*.36),.78,-(g*.5+.03)),n.add(B)}for(const X of[-1,1])for(const B of[-g*.3,g*.3])d(X*(m*.48),.34,B,.34,.24);return{group:n,width:m,length:g,blinkerLeft:C,blinkerRight:y}}spawnPothole(t){const e=[...qn,-1.7,1.7,5.1,...xc],n=e[Math.floor(Math.random()*e.length)]+(Math.random()-.5)*.5,s=new Dt,a=new T(new Vt(1.15,1.25,.06,7),new jt({color:16036890,flatShading:!0}));a.position.y=.03,s.add(a);const r=new T(new Vt(.95,.95,.08,7),new mt({color:723472}));r.position.y=.04,s.add(r);const o=new T(new ln(.2,.68,5),new jt({color:16734751,flatShading:!0}));o.position.set(1.1,.34,-.35),s.add(o),s.position.set(n,0,t),this.scene.add(s),this.hazards.push({id:this.nextId++,kind:"pothole",mesh:s,x:n,z:t,width:1.9,length:1.9,resolved:!1})}spawnAlcabala(t){const e=[-2.2,1.8,5.6],n=e[Math.floor(Math.random()*e.length)],s=n<0?-1:1,a=new Dt,r=new T(new z(2.1,1.15,4.4),new jt({color:1713721,flatShading:!0}));r.position.set(0,.78,0),r.rotation.y=s*.35,a.add(r);const o=new T(new z(1.85,.65,2.3),new jt({color:15857145,flatShading:!0}));o.position.set(0,1.55,0),o.rotation.y=s*.35,a.add(o);const c=new T(new z(.55,.24,.3),new mt({color:16720418}));c.position.set(-.35,2,0),a.add(c);const l=new T(new z(.55,.24,.3),new mt({color:2263295}));l.position.set(.35,2,0),a.add(l);const h=new jt({color:16734751,flatShading:!0});for(let d=-2;d<=2;d++){const u=new T(new ln(.26,.85,5),h);u.position.set(d*.95,.42,3.2),a.add(u)}a.position.set(n,0,t),this.scene.add(a),this.hazards.push({id:this.nextId++,kind:"alcabala",mesh:a,x:n,z:t,width:4.3,length:5.2,resolved:!1,sirenRed:c,sirenBlue:l})}}const Sc={salsa:"🎺 SALSA BRAVA 99.1",synth:"🌆 NOCHE CARAQUEÑA 104.5",off:"🔇 RADIO APAGADA"};class w0{constructor(){D(this,"ctx",null);D(this,"masterGain",null);D(this,"engineOsc1",null);D(this,"engineOsc2",null);D(this,"engineGain",null);D(this,"engineFilter",null);D(this,"rainGain",null);D(this,"sirenOsc",null);D(this,"sirenGain",null);D(this,"sirenTimer",0);D(this,"station","salsa");D(this,"musicTimer",0);D(this,"musicStep",0);D(this,"musicPlaying",!1);D(this,"muted",!1);D(this,"running",!1)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.42,this.masterGain.connect(this.ctx.destination),this.setupEngine()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:.42,this.ctx.currentTime,.03),this.muted}setupEngine(){if(!this.ctx||!this.masterGain)return;this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=320,this.engineFilter.Q.value=3,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc1=this.ctx.createOscillator(),this.engineOsc1.type="sawtooth",this.engineOsc1.frequency.value=65,this.engineOsc2=this.ctx.createOscillator(),this.engineOsc2.type="square",this.engineOsc2.frequency.value=32.5;const t=this.ctx.createGain();t.gain.value=.35,this.engineOsc1.connect(this.engineFilter),this.engineOsc2.connect(t),t.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc1.start(),this.engineOsc2.start();const e=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);let a=0;for(let c=0;c<e;c++){const l=Math.random()*2-1;a=(a+.06*l)/1.06,s[c]=a*2.2}const r=this.ctx.createBufferSource();r.buffer=n,r.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1450,o.Q.value=.7,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,r.connect(o),o.connect(this.rainGain),this.rainGain.connect(this.masterGain),r.start(),this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.value=660,this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenOsc.connect(this.sirenGain),this.sirenGain.connect(this.masterGain),this.sirenOsc.start(),this.running=!0}setSiren(t){if(!this.running||!this.ctx||!this.sirenGain||!this.sirenOsc)return;const e=this.ctx.currentTime;if(window.clearInterval(this.sirenTimer),!t){this.sirenGain.gain.setTargetAtTime(0,e,.12);return}this.sirenGain.gain.setTargetAtTime(.2,e,.12);let n=!0;const s=()=>{!this.ctx||!this.sirenOsc||(this.sirenOsc.frequency.setTargetAtTime(n?880:620,this.ctx.currentTime,.06),n=!n)};s(),this.sirenTimer=window.setInterval(s,420)}getStation(){return this.station}cycleStation(){const t=["salsa","synth","off"],e=t.indexOf(this.station);return this.station=t[(e+1)%t.length],this.musicPlaying&&this.setMusicActive(this.station!=="off"),this.station}setMusicActive(t){if(this.musicPlaying=t,window.clearInterval(this.musicTimer),!t||this.station==="off"||!this.ctx)return;this.musicStep=0;const e=this.station==="salsa"?145:125;this.musicTimer=window.setInterval(()=>{!this.ctx||!this.masterGain||this.muted||this.station==="off"||(this.station==="salsa"?this.playSalsaStep(this.musicStep):this.playSynthStep(this.musicStep),this.musicStep=(this.musicStep+1)%16)},e)}playSalsaStep(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;if([0,3,6,10,12].includes(t)){const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(1680,e),r.frequency.exponentialRampToValueAtTime(1150,e+.03),o.gain.setValueAtTime(.06,e),o.gain.exponentialRampToValueAtTime(.001,e+.04),r.connect(o),o.connect(this.masterGain),r.start(e),r.stop(e+.045)}if([0,4,8,12,14].includes(t)){const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="square",r.frequency.setValueAtTime(t%4===0?785:587,e);const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=1400,o.gain.setValueAtTime(.035,e),o.gain.exponentialRampToValueAtTime(.001,e+.07),r.connect(c),c.connect(o),o.connect(this.masterGain),r.start(e),r.stop(e+.075)}const s={0:110,3:164.81,6:130.81,8:98,11:146.83,14:123.47}[t];if(s){const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(s,e),o.gain.setValueAtTime(.14,e),o.gain.exponentialRampToValueAtTime(.001,e+.2),r.connect(o),o.connect(this.masterGain),r.start(e),r.stop(e+.22)}const a={2:[440,523.25],5:[440,659.25],9:[392,493.88],13:[392,587.33]};if(a[t])for(const r of a[t]){const o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(r,e),c.gain.setValueAtTime(.045,e),c.gain.exponentialRampToValueAtTime(.001,e+.12),o.connect(c),c.connect(this.masterGain),o.start(e),o.stop(e+.13)}}playSynthStep(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;if(t%4===0){const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(135,e),s.frequency.exponentialRampToValueAtTime(42,e+.11),a.gain.setValueAtTime(.18,e),a.gain.exponentialRampToValueAtTime(.001,e+.13),s.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+.14)}if(t%2===0){const s=[82.41,82.41,98,98,110,110,73.42,98],a=s[t/2%s.length],r=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),c=this.ctx.createGain();r.type="sawtooth",r.frequency.setValueAtTime(a,e),o.type="lowpass",o.frequency.value=540,c.gain.setValueAtTime(.09,e),c.gain.exponentialRampToValueAtTime(.001,e+.16),r.connect(o),o.connect(c),c.connect(this.masterGain),r.start(e),r.stop(e+.18)}const n={0:329.63,4:392,6:493.88,10:440,12:392,14:329.63};if(n[t]){const s=this.ctx.createOscillator(),a=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(n[t],e);const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=1200,a.gain.setValueAtTime(.032,e),a.gain.exponentialRampToValueAtTime(.001,e+.22),s.connect(r),r.connect(a),a.connect(this.masterGain),s.start(e),s.stop(e+.24)}}playRadioChirp(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(1480,t),e.frequency.setValueAtTime(1920,t+.06),n.gain.setValueAtTime(.14,t),n.gain.exponentialRampToValueAtTime(.001,t+.14),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.15)}setRainAmbience(t){!this.running||!this.ctx||!this.rainGain||this.rainGain.gain.setTargetAtTime(t?.14:0,this.ctx.currentTime,.25)}updateEngine(t,e,n,s,a,r=1){if(!this.running||!this.ctx||!this.engineOsc1||!this.engineOsc2||!this.engineGain||!this.engineFilter)return;const o=this.ctx.currentTime;if(!a){this.engineGain.gain.setTargetAtTime(0,o,.08);return}const l=t*4.5%1*.55+t*.45,d=(58-s*4)*r+l*(115+s*10)*r+(n?42:0);this.engineOsc1.frequency.setTargetAtTime(d,o,.04),this.engineOsc2.frequency.setTargetAtTime(d*.5,o,.04);const u=260+l*620+(n?750:0)+s*90;this.engineFilter.frequency.setTargetAtTime(u,o,.05);const f=(e?.16:.09)+(n?.07:0);this.engineGain.gain.setTargetAtTime(f,o,.05)}playHorn(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=430-t*22,s=(a,r)=>{if(!this.ctx||!this.masterGain)return;const o=this.ctx.createOscillator(),c=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sawtooth",c.type="square",o.frequency.setValueAtTime(n,a),c.frequency.setValueAtTime(n*1.25,a);const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=1100,h.Q.value=1.4,l.gain.setValueAtTime(.001,a),l.gain.linearRampToValueAtTime(.28,a+.015),l.gain.setValueAtTime(.25,a+r-.02),l.gain.exponentialRampToValueAtTime(.001,a+r),o.connect(h),c.connect(h),h.connect(l),l.connect(this.masterGain),o.start(a),c.start(a),o.stop(a+r+.02),c.stop(a+r+.02)};s(e,.09),s(e+.12,.2)}playNearMiss(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle";const a=Math.min(980,390+t*55);n.frequency.setValueAtTime(a,e),n.frequency.exponentialRampToValueAtTime(a*1.5,e+.14),s.gain.setValueAtTime(.22,e),s.gain.exponentialRampToValueAtTime(.001,e+.18),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.2)}playStuntBonus(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,s)=>{if(!this.ctx||!this.masterGain)return;const a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(n,t+s*.045),r.gain.setValueAtTime(.16,t+s*.045),r.gain.exponentialRampToValueAtTime(.001,t+s*.045+.14),a.connect(r),r.connect(this.masterGain),a.start(t+s*.045),a.stop(t+s*.045+.15)})}playCrash(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.sampleRate*(t?.34:.18),s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),a=s.getChannelData(0);for(let d=0;d<n;d++)a[d]=(Math.random()*2-1)*Math.exp(-d/(n*.35));const r=this.ctx.createBufferSource();r.buffer=s;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=t?520:880;const c=this.ctx.createGain();c.gain.setValueAtTime(t?.45:.28,e),c.gain.exponentialRampToValueAtTime(.001,e+(t?.34:.18)),r.connect(o),o.connect(c),c.connect(this.masterGain),r.start(e);const l=this.ctx.createOscillator(),h=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(t?120:160,e),l.frequency.exponentialRampToValueAtTime(34,e+.22),h.gain.setValueAtTime(.38,e),h.gain.exponentialRampToValueAtTime(.001,e+.24),l.connect(h),h.connect(this.masterGain),l.start(e),l.stop(e+.25)}playResult(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime;(t?[523.25,659.25,783.99,1046.5]:[349.23,311.13,277.18,233.08]).forEach((s,a)=>{if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),o=this.ctx.createGain();r.type=t?"triangle":"sawtooth";const c=e+a*.11;r.frequency.setValueAtTime(s,c),o.gain.setValueAtTime(.2,c),o.gain.exponentialRampToValueAtTime(.001,c+.26),r.connect(o),o.connect(this.masterGain),r.start(c),r.stop(c+.28)})}}class T0{constructor(t){D(this,"scene");D(this,"root");D(this,"riderGroup");D(this,"bikeGroup");D(this,"ambulanceGroup");D(this,"sirenRed");D(this,"sirenBlue");D(this,"sirenLight");D(this,"smokePuffs",[]);D(this,"active",!1);D(this,"elapsed",0);D(this,"riderX",0);D(this,"ambulanceStartZ",-75);D(this,"ambulanceTargetZ",-3.8);D(this,"ambulanceX",3.2);this.scene=t,this.root=new Dt,this.root.visible=!1,this.riderGroup=this.buildFallenRider(),this.bikeGroup=this.buildFallenBike(13183530,16234289),this.ambulanceGroup=this.buildAmbulance(),this.root.add(this.riderGroup),this.root.add(this.bikeGroup),this.root.add(this.ambulanceGroup),this.scene.add(this.root)}buildFallenRider(){const t=new Dt,e=new jt({color:14261106,flatShading:!0}),n=new jt({color:15087942,flatShading:!0}),s=new jt({color:16769075,flatShading:!0}),a=new jt({color:2508371,flatShading:!0}),r=new jt({color:16317180,flatShading:!0}),o=new jt({color:1914199,flatShading:!0}),c=new mt({color:723986}),l=new T(new z(.56,.24,.72),n);l.position.set(0,.14,0),t.add(l);const h=new T(new z(.58,.26,.45),s);h.position.set(0,.145,.04),t.add(h);const d=new T(new Ue(.22,8,8),o);d.position.set(.05,.21,-.54),t.add(d);const u=new T(new z(.28,.12,.12),c);u.position.set(.05,.27,-.62),t.add(u);const f=new T(new z(.68,.16,.18),e);f.position.set(-.56,.1,-.18),f.rotation.y=.42,t.add(f);const _=new T(new z(.68,.16,.18),e);_.position.set(.58,.1,.12),_.rotation.y=-.35,t.add(_);const m=new T(new z(.22,.18,.85),a);m.position.set(-.24,.11,.74),m.rotation.y=-.28,t.add(m);const g=new T(new z(.22,.18,.85),a);g.position.set(.26,.11,.72),g.rotation.y=.34,t.add(g);const p=new T(new z(.18,.22,.28),r);p.position.set(-.4,.13,1.15),p.rotation.y=-.3,t.add(p);const E=new T(new z(.18,.22,.28),r);return E.position.set(.45,.13,1.12),E.rotation.y=.4,t.add(E),t}buildFallenBike(t,e){const n=new Dt,s=new jt({color:t,flatShading:!0}),a=new jt({color:e,flatShading:!0}),r=new jt({color:1776932,flatShading:!0}),o=new T(new z(.45,.55,1.55),s);o.name="bikePrimary",o.position.set(0,.52,0),n.add(o);const c=new T(new z(.48,.25,.65),a);c.name="bikeAccent",c.position.set(0,.82,-.15),n.add(c);const l=new T(new Vt(.03,.03,.85,6),r);l.rotation.z=Math.PI/2,l.position.set(0,.96,-.58),n.add(l);for(const h of[-.68,.68]){const d=new T(new Vt(.32,.32,.18,10),r);d.rotation.z=Math.PI/2,d.position.set(0,.32,h),n.add(d)}return n.rotation.z=Math.PI/2-.12,n.position.set(2.1,.25,-1.6),n.rotation.y=.65,n}buildAmbulance(){const t=new Dt,e=new jt({color:16317180,flatShading:!0}),n=new jt({color:14753096,flatShading:!0}),s=new jt({color:1976635,flatShading:!0}),a=new jt({color:1119e3}),r=new T(new z(2.45,2.25,4.4),e);r.position.set(0,1.55,-.6),t.add(r);const o=new T(new z(2.3,1.65,1.85),e);o.position.set(0,1.25,2.45),t.add(o);const c=new T(new z(2.05,.72,.1),s);c.position.set(0,1.58,3.38),c.rotation.x=-.18,t.add(c);const l=new T(new z(2.5,.32,6.2),n);l.position.set(0,1.05,.3),t.add(l);for(const f of[-1,1]){const _=new T(new z(.06,.3,1),n);_.position.set(f*1.24,1.85,-.6),t.add(_);const m=new T(new z(.06,1,.3),n);m.position.set(f*1.24,1.85,-.6),t.add(m)}const h=new T(new z(1,.06,.32),n);h.position.set(0,2.7,-.6),t.add(h);const d=new T(new z(.32,.06,1),n);d.position.set(0,2.7,-.6),t.add(d);const u=new mt({color:16775369});for(const f of[-1,1]){const _=new T(new z(.42,.24,.08),u);_.position.set(f*.82,.85,3.38),t.add(_)}this.sirenRed=new T(new z(.7,.28,.36),new mt({color:16719426})),this.sirenRed.position.set(-.45,2.82,1.25),t.add(this.sirenRed),this.sirenBlue=new T(new z(.7,.28,.36),new mt({color:2450411})),this.sirenBlue.position.set(.45,2.82,1.25),t.add(this.sirenBlue),this.sirenLight=new $r(16719426,14,24),this.sirenLight.position.set(0,3.4,1.5),t.add(this.sirenLight);for(const f of[-1,1])for(const _ of[-1.7,2.15]){const m=new T(new Vt(.44,.44,.3,8),a);m.rotation.z=Math.PI/2,m.position.set(f*1.18,.44,_),t.add(m)}return t}start(t,e){this.active=!0,this.elapsed=0,this.riderX=Ne.clamp(t,$s+2,es-2);const n=this.bikeGroup.getObjectByName("bikePrimary"),s=this.bikeGroup.getObjectByName("bikeAccent");n&&n.material.color.setHex(e.primaryColor),s&&s.material.color.setHex(e.accentColor),this.riderGroup.position.set(this.riderX,0,-2.2),this.riderGroup.rotation.y=(Math.random()-.5)*.7;const a=this.riderX>0?-1:1;this.bikeGroup.position.set(this.riderX+a*2.1,.22,-4.1),this.ambulanceX=Ne.clamp(this.riderX-a*3.1,$s+1.8,es-1.8),this.ambulanceStartZ=-78,this.ambulanceTargetZ=-5.2,this.ambulanceGroup.position.set(this.ambulanceX,0,this.ambulanceStartZ),this.ambulanceGroup.rotation.y=a*.14,this.clearSmoke(),this.root.visible=!0}hide(){this.active=!1,this.root.visible=!1,this.clearSmoke()}clearSmoke(){for(const t of this.smokePuffs)this.root.remove(t.mesh);this.smokePuffs=[]}update(t,e){if(!this.active)return;this.elapsed+=t;const n=Math.min(1,this.elapsed/2.25),s=1-Math.pow(1-n,3),a=Ne.lerp(this.ambulanceStartZ,this.ambulanceTargetZ,s);this.ambulanceGroup.position.z=a;const r=n>.65&&n<.98?Math.sin((n-.65)/.33*Math.PI)*.05:0;this.ambulanceGroup.rotation.x=r;const o=Math.floor(this.elapsed*9)%2===0;if(this.sirenRed.material.color.setHex(o?16719426:3868690),this.sirenBlue.material.color.setHex(o?661309:3718648),this.sirenLight.color.setHex(o?16719426:3718648),Math.random()<t*8&&this.smokePuffs.length<18){const f=new T(new Wr(.22+Math.random()*.15,0),new mt({color:9741240,transparent:!0,opacity:.58}));f.position.copy(this.bikeGroup.position),f.position.y+=.35,this.root.add(f),this.smokePuffs.push({mesh:f,age:0,maxAge:1.5+Math.random()*.6,vx:(Math.random()-.5)*.6,vy:1.4+Math.random()*.7,vz:(Math.random()-.5)*.6})}for(let f=this.smokePuffs.length-1;f>=0;f--){const _=this.smokePuffs[f];_.age+=t,_.mesh.position.x+=_.vx*t,_.mesh.position.y+=_.vy*t,_.mesh.position.z+=_.vz*t;const m=_.age/_.maxAge,g=1+m*2.1;_.mesh.scale.setScalar(g),_.mesh.material.opacity=Math.max(0,.58*(1-m)),_.age>=_.maxAge&&(this.root.remove(_.mesh),this.smokePuffs.splice(f,1))}const c=.25+Math.min(.65,this.elapsed*.18),l=Ne.lerp(5.2,8.6,Math.min(1,this.elapsed/2.2)),h=Ne.lerp(2.2,4.4,Math.min(1,this.elapsed/2)),d=this.riderX+Math.sin(c)*l*.65,u=-2.2+Math.cos(c)*l;e.position.lerp(new N(d,h,u),Math.min(1,t*3.8)),e.fov+=(60-e.fov)*Math.min(1,t*4),e.updateProjectionMatrix(),e.lookAt(this.riderX,.75,-3.2)}}class A0{constructor(t){D(this,"root");D(this,"bannerCanvas");D(this,"bannerTex");D(this,"customerRightArm");D(this,"customerLeftArm");D(this,"padMat");D(this,"clock",0);D(this,"deliveryZoneMinX",2);this.root=new Dt,this.root.visible=!1;const e=new At({color:14870768,roughness:.4,metalness:.5}),n=new mt({color:2278750});for(const b of[-1,1]){const M=new T(new z(.65,8.2,.65),e);M.position.set(b*(we/2+.9),4.1,0),this.root.add(M);const L=new T(new z(.72,7.6,.14),n);L.position.set(b*(we/2+.9),4.1,.3),this.root.add(L)}this.bannerCanvas=document.createElement("canvas"),this.bannerCanvas.width=512,this.bannerCanvas.height=128,this.bannerTex=new Ve(this.bannerCanvas),this.bannerTex.colorSpace=fe;const s=new T(new z(12.5,2.5,.3),new mt({map:this.bannerTex}));s.position.set(0,7.8,0),this.root.add(s);const a=document.createElement("canvas");a.width=256,a.height=32;const r=a.getContext("2d");for(let b=0;b<16;b++)for(let M=0;M<2;M++)r.fillStyle=(b+M)%2===0?"#ffffff":"#111827",r.fillRect(b*16,M*16,16,16);const o=new Ve(a);o.colorSpace=fe;const c=new T(new pe(we,2.2),new mt({map:o}));c.rotation.x=-Math.PI/2,c.position.set(0,.04,0),this.root.add(c),this.padMat=new mt({color:4906624,transparent:!0,opacity:.42,depthWrite:!1});const l=new T(new pe(6.8,12),this.padMat);l.rotation.x=-Math.PI/2,l.position.set(5.4,.05,0),this.root.add(l);const h=new Dt;h.position.set(we/2-.55,0,-.5),h.rotation.y=-.35;const d=new At({color:3718648,roughness:.75,flatShading:!0}),u=new At({color:1976635,roughness:.85,flatShading:!0}),f=new At({color:14261106,roughness:.7}),_=new T(new z(.42,.85,.24),u);_.position.y=.42,h.add(_);const m=new T(new z(.52,.7,.28),d);m.position.y=1.18,h.add(m);const g=new T(new Ue(.22,8,8),f);g.position.y=1.72,h.add(g);const p=new z(.14,.58,.14);p.translate(0,.25,0),this.customerLeftArm=new T(p,d),this.customerLeftArm.position.set(-.34,1.44,0),h.add(this.customerLeftArm),this.customerRightArm=new T(p,d),this.customerRightArm.position.set(.34,1.44,0),h.add(this.customerRightArm);const E=new T(new Ks(.42,0),new mt({color:4906624}));E.position.set(0,2.8,0),h.add(E),this.root.add(h),t.add(this.root)}configure(t){const e=this.bannerCanvas.getContext("2d");e.fillStyle="#064e3b",e.fillRect(0,0,512,128),e.strokeStyle="#4ade80",e.lineWidth=10,e.strokeRect(6,6,500,116),e.fillStyle="#fef08a",e.font="900 22px Arial, sans-serif",e.textAlign="center",e.fillText("🏁 ZONA DE ENTREGA · FRENA A LA DERECHA 🏁",256,38),e.fillStyle="#ffffff",e.font='900 50px "Arial Black", Impact, sans-serif',e.fillText(t,256,98),this.bannerTex.needsUpdate=!0,this.root.visible=!1}hide(){this.root.visible=!1}update(t,e){if(t>260||t<-20){this.root.visible=!1;return}this.root.visible=!0,this.root.position.z=-t,this.clock+=e,this.customerLeftArm.rotation.z=2.65+Math.sin(this.clock*11)*.42,this.customerRightArm.rotation.z=-2.65-Math.sin(this.clock*11+.6)*.42,this.padMat.opacity=.34+Math.sin(this.clock*8)*.14}}const R0=[{cargo:"chamo",cargoLabel:"Chamo Apurado",emoji:"🏃‍♂️",description:"¡Llega tarde al examen! +60% propina por chupar espejo y caballitos.",steeringWeight:1,nearMissBonusMult:1.6,fragile:!1,nervous:!1,payFactor:1.05},{cargo:"torta",cargoLabel:"Torta de Cumpleaños",emoji:"🎂",description:"¡Cero choques ni huecos sin caballito! Si llega entera, paga doble.",steeringWeight:.94,nearMissBonusMult:1.15,fragile:!0,nervous:!1,payFactor:1.35},{cargo:"bombona",cargoLabel:"Bombona de Gas",emoji:"🧯",description:"Pesa un camión y gira lento, pero el flete paga una bola.",steeringWeight:.68,nearMissBonusMult:1.25,fragile:!1,nervous:!1,payFactor:1.75},{cargo:"senora",cargoLabel:"Señora Nerviosa",emoji:"👵",description:"Se persigna si pasas muy cerca, pero da tremenda propina si llegas rápido.",steeringWeight:.96,nearMissBonusMult:1.3,fragile:!1,nervous:!0,payFactor:1.3},{cargo:"empanadas",cargoLabel:"Empanadas Calientes",emoji:"🥟",description:"⭐ VIP: ¡Se enfrían si bajas el ritmo! Mantén gas y llega calienticas (+70% bono).",steeringWeight:1,nearMissBonusMult:1.35,fragile:!1,nervous:!1,hotFood:!0,isVip:!0,minJobs:2,payFactor:1.55},{cargo:"perro",cargoLabel:"Perro en Morral",emoji:"🐶",description:"⭐ VIP: ¡Ama el viento y las piruetas! Caballitos y near-miss disparan su propina x2.2.",steeringWeight:.98,nearMissBonusMult:2.2,fragile:!1,nervous:!1,dogJoy:!0,isVip:!0,minJobs:4,payFactor:1.75}],C0=[{name:"CHACAÍTO",dist:920,diff:1},{name:"PLAZA VZLA",dist:1050,diff:1},{name:"ALTAMIRA",dist:1220,diff:2},{name:"LAS MERCEDES",dist:1350,diff:2},{name:"LOS CORTIJOS",dist:1500,diff:2},{name:"PETARE",dist:1700,diff:3},{name:"EL VALLE",dist:1620,diff:3}];function xl(i,t=0,e=0,n=3.8){const s=R0.filter(f=>!f.minJobs||e>=f.minJobs||n>=(f.cargo==="perro"?4.4:4)),a=s.filter(f=>f.isVip),r=s.filter(f=>!f.isVip);let o;if(a.length>0){const f=a[Math.floor(Math.random()*a.length)],_=[...r,...a.filter(m=>m!==f)].sort(()=>Math.random()-.5).slice(0,2);o=[f,..._].sort(()=>Math.random()-.5)}else o=[...r].sort(()=>Math.random()-.5).slice(0,3);const c=[...C0].sort(()=>Math.random()-.5).slice(0,3),l=["day","sunset","night"].sort(()=>Math.random()-.5),h=Math.floor(Math.random()*3),d=Math.max(.85,i/90),u=1+Math.max(0,(n-3.8)*.25);return o.map((f,_)=>{const m=c[_],g=l[_],p=_===h||Math.random()<.3?"rain":"clear",E=Math.round(m.dist*d/50)*50,b=i/3.6*(.76+(m.diff-1)*.05),M=Math.max(24,Math.round(E/Math.max(15,b)+(p==="rain"?9:7))),L=(g==="night"?1.2:1)*(p==="rain"?1.25:1),R=Math.round((14+m.diff*6+t*10)*f.payFactor*L*u),A=p==="rain"?" 🌧️ Asfalto mojado (+25% pago).":g==="night"?" 🌙 Tarifa nocturna (+20% pago).":"";return{id:`${Date.now()}_${_}_${Math.random().toString(36).slice(2,6)}`,destination:m.name,cargo:f.cargo,cargoLabel:f.cargoLabel,emoji:f.emoji,description:f.description+A,distanceMeters:E,timeLimitSec:M,basePay:R,difficulty:m.diff,timeOfDay:g,weather:p,isVip:f.isVip,steeringWeight:f.steeringWeight,nearMissBonusMult:f.nearMissBonusMult,fragile:f.fragile,nervous:f.nervous,hotFood:f.hotFood,dogJoy:f.dogJoy}})}function Ml(i){switch(i){case"day":return{label:"DÍA",icon:"☀️",clock:"11:20"};case"sunset":return{label:"ATARDECER",icon:"🌅",clock:"18:15"};case"night":return{label:"NOCHE",icon:"🌙",clock:"22:40"}}}const P0=["¡Qué palo de agua mano, cuidado que resbala!","¡Mosca con ese asfalto jabonoso!","¡Se vino el aguacero sobre el Ávila!"],bi={chamo:{start:["¡Dale rosca mano que cierran la puerta!","¡Métele turbo que estoy tardísimo!"],nearMiss:["¡AAAAH ESA ES MI MOTO!","¡Uff le rozaste el retrovisor!","¡Qué manejo tan salvaje!"],wheelie:["¡MOTOPIRUETA EN LA FAJARDO!","¡Activa el caballito chamo!"],crash:["¡Epa epa, cuidado pues!","¡Me vas a dejar el pantalón en el asfalto!"],win:["¡Llegué a tiempo! Toma tu propina, eres un crack.","¡5 estrellas en la app hermano!"],lose:["Qué va chamo, ya cerraron...","Tardamos demasiado con esa cola."]},torta:{start:["Ojo con el merengue, lleva tres pisos...","Porfa no frenes de golpe que es pa’ mi mamá."],nearMiss:["¡Fino pero sin tumbar la caja!","¡A milímetro, qué pulso!"],wheelie:["¡Saltaste el hueco sin dañar la torta!","¡Qué técnica tan criminal!"],crash:["¡NOOO, SE APLASTÓ EL MERENGUE!","¡Ay Dios mío la torta de cumpleaños!"],win:["¡Llegó intacta! Te ganaste el cielo y un buen billete.","¡Ni una vela torcida, maestro!"],lose:["Ya se derritió el merengue en el camino...","La torta no sobrevivió la Fajardo."]},bombona:{start:["Agárrala bien atrás que esa bombona pesa.","Con calma en las curvas que vamos pesados."],nearMiss:["¡Pasa pegadito pero sin chocar el cilindro!","¡Fino, abriendo trocha!"],wheelie:["¡Caballito con bombona incluida, leyenda!","¡Qué fuerza tiene esa parrilla!"],crash:["¡EPA QUE LLEVAMOS GAS ATRÁS!","¡Cuidado que nos volvemos cohete!"],win:["¡Gracias vale, ahora sí hay arepas en casa!","¡Flete pesado cumplido al pelo!"],lose:["Se nos fue el día en la autopista con esta bombona.","Nos quedamos cortos de tiempo."]},senora:{start:["Mijo por favor despacio que yo soy nerviosa...","En el nombre del Padre, arranca pues."],nearMiss:["¡AY SANTO CRISTO, CASI NOS MATAS!","¡MIJO ESE ESPEJO ME ROZÓ LA RODILLA!","¡DIOS MÍO BÁJALE DOS!"],wheelie:["¡BAJA ESA RUEDA QUE ME DA UN INFARTO!","¡AVE MARÍA PURÍSIMA!"],crash:["¡TE LO DIJE MIJO, TE LO DIJE!","¡Ay mis vértebras!"],win:["¡Qué susto pasé pero llegué rapidísimo! Dios te bendiga, toma.","¡Bendición mijo, maneja como loco pero llega!"],lose:["Tanto susto para llegar tarde...","Ay mijo, mejor me iba en camionetica."]},empanadas:{start:["¡Acaban de salir del aceite, dale gas pa’ que no se enfríen!","¡Cazón y mechada calienticas, vuela!"],nearMiss:["¡Así se reparte empanada en Caracas!","¡Puro fuego, sigue volando!"],wheelie:["¡Con salsa de ajo y caballito incluido!","¡Qué flow de delivery!"],crash:["¡EPA SE REGÓ LA GUASACACA!","¡Cuidado con el bolso térmico!"],win:["¡Llegaron crujientes y calienticas! 5 estrellas y propina gorda.","¡Mejor delivery de Caracas!"],lose:["Se enfriaron las empanadas en la autopista...","Qué lástima, llegaron frías."]},perro:{start:["¡Guau! Firulais ama el viento en la cara.","¡Ponte los lentes Firulais que arrancamos!"],nearMiss:["🐶 ¡GUAU GUAU! (Le encantó esa esquivada)","🐶 ¡Orejas al viento, felicidad máxima!"],wheelie:["🐶 ¡PERRO PIRUETERO EN LA FAJARDO!","🐶 ¡WOOOOF! ¡Más caballito!"],crash:["🐶 ¡Auuu! Cuidado que asustaste a Firulais.","🐶 ¡Epa, suave con el perrito!"],win:["¡Firulais llegó feliz moviendo la cola! Propina VIP para ti.","¡El paseo favorito de Firulais, 5 estrellas!"],lose:["Firulais se aburrió de esperar...","No llegamos a tiempo al parque."]}};function Si(i){return i[Math.floor(Math.random()*i.length)]}class L0{constructor(t,e,n){D(this,"renderer");D(this,"scene");D(this,"camera");D(this,"world");D(this,"cockpit");D(this,"playerBike");D(this,"traffic");D(this,"wreck");D(this,"finishZone");D(this,"audio");D(this,"fxCanvas");D(this,"fxCtx");D(this,"callbacks");D(this,"keys",new Set);D(this,"mode","menu");D(this,"cameraMode","third");D(this,"wreckActive",!1);D(this,"wreckTimer",0);D(this,"activeJob",null);D(this,"activeBike",ni[0]);D(this,"upgrades",Jn());D(this,"cosmetics",Zr());D(this,"playerX",0);D(this,"lateralVel",0);D(this,"speedMs",24);D(this,"wheelieAmount",0);D(this,"wheelieActive",!1);D(this,"turboEnergy",.35);D(this,"turboActive",!1);D(this,"hornCooldown",0);D(this,"hornMaxCooldown",2);D(this,"distanceCovered",0);D(this,"timeRemaining",45);D(this,"combo",1);D(this,"comboTimer",0);D(this,"maxCombo",1);D(this,"stuntTips",0);D(this,"nearMisses",0);D(this,"wheelieDodges",0);D(this,"alcabalasDodged",0);D(this,"crashes",0);D(this,"maxLives",3);D(this,"lives",3);D(this,"integrity",100);D(this,"foodTemp",100);D(this,"dogJoy",55);D(this,"passengerStress",12);D(this,"passengerHype",35);D(this,"invulnTimer",0);D(this,"shakeIntensity",0);D(this,"clockSec",0);D(this,"lastChatLine","¡Listo pa’ rodar!");D(this,"wheelieTickAccum",0);D(this,"trancaTriggered",!1);D(this,"piqueTriggered",!1);D(this,"piqueActive",!1);D(this,"piqueRivalMesh",null);D(this,"piqueRivalZ",-18);D(this,"piqueRivalX",3.4);D(this,"piqueRivalSpeedMs",20);D(this,"piqueRemainingMeters",0);D(this,"piqueBonusEarned",0);D(this,"piqueReward",35);D(this,"wasBrakingAtFinish",!1);D(this,"rafId",0);D(this,"lastTime",0);D(this,"handleResize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.resizeFxCanvas()});D(this,"handleKeyDown",t=>{const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&this.mode==="playing"&&t.preventDefault(),e==="KeyM"&&!t.repeat){this.audio.toggleMute();return}if((e==="KeyP"||e==="Escape")&&!t.repeat){this.mode==="playing"?this.setPaused(!0):this.mode==="paused"&&this.setPaused(!1);return}this.mode==="playing"&&(e==="KeyE"||e==="KeyH")&&!t.repeat&&this.triggerHorn(),this.mode==="playing"&&e==="KeyC"&&!t.repeat&&this.toggleCamera(),this.mode==="playing"&&e==="KeyR"&&!t.repeat&&this.cycleRadio(),this.keys.add(e)});D(this,"handleKeyUp",t=>{this.keys.delete(t.code)});D(this,"loop",t=>{this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.05,(t-this.lastTime)/1e3);this.lastTime=t,this.clockSec+=e,this.mode==="menu"?this.updateMenuBackdrop(e,t):this.mode==="result"?this.wreckActive?(this.wreck.update(e,this.camera),this.world.update(0,e)):this.updateMenuBackdrop(e,t):this.mode==="wrecked"?(this.wreck.update(e,this.camera),this.world.update(0,e),this.fxCtx.clearRect(0,0,this.fxCanvas.width,this.fxCanvas.height),this.wreckTimer-=e,this.wreckTimer<=0&&this.finishRun(!1,"¡3 CHOQUES! TE LLEVÓ LA AMBULANCIA")):this.mode==="playing"&&this.updateGameplay(e,t),this.renderer.render(this.scene,this.camera)});this.fxCanvas=e,this.fxCtx=e.getContext("2d"),this.callbacks=n,this.audio=new w0,this.renderer=new a0({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Nc,this.renderer.toneMappingExposure=1.08,this.scene=new ld,this.camera=new ke(78,window.innerWidth/window.innerHeight,.08,520),this.camera.position.set(0,2.55,4.35),this.scene.add(this.camera),this.world=new m0(this.scene),this.cockpit=new y0(this.camera),this.playerBike=new b0(this.scene),this.traffic=new E0(this.scene),this.wreck=new T0(this.scene),this.finishZone=new A0(this.scene),this.traffic.seedInitialTraffic(),this.applyCameraVisibility(),this.resizeFxCanvas(),this.bindEvents(),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}bindEvents(){window.addEventListener("resize",this.handleResize),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp)}resizeFxCanvas(){this.fxCanvas.width=window.innerWidth,this.fxCanvas.height=window.innerHeight}setVirtualKey(t,e){e?this.keys.add(t):this.keys.delete(t)}pressHorn(){this.mode==="playing"&&(this.audio.unlock(),this.triggerHorn())}toggleCamera(){this.mode==="playing"&&(this.cameraMode=this.cameraMode==="third"?"first":"third",this.applyCameraVisibility(),this.callbacks.onEventPopup(this.cameraMode==="third"?"🎥 CÁMARA: TERCERA PERSONA":"🎥 CÁMARA: PRIMERA PERSONA","#e2e8f0"))}cycleRadio(){if(this.mode!=="playing")return;this.audio.unlock();const t=this.audio.cycleStation();this.callbacks.onEventPopup(`📻 ${Sc[t]}`,"#facc15")}applyCameraVisibility(){const t=this.cameraMode==="first"&&!this.wreckActive,e=this.cameraMode==="third"&&!this.wreckActive;this.cockpit.root.visible=t,this.playerBike.setVisible(e)}setBikeLoadout(t,e,n){this.activeBike=t,this.upgrades={...e},n&&(this.cosmetics=n),this.cockpit.setBikeModel(t,this.cosmetics),this.playerBike.setBikeModel(t,this.cosmetics)}clearPiqueRival(){this.piqueRivalMesh&&(this.scene.remove(this.piqueRivalMesh),this.piqueRivalMesh=null),this.piqueActive=!1}startJob(t,e,n,s){this.audio.unlock(),this.audio.setSiren(!1),this.wreck.hide(),this.clearPiqueRival(),this.wreckActive=!1,this.camera.rotation.set(0,0,0),this.setBikeLoadout(e,n,s),this.playerBike.setCargo(t.cargo),this.finishZone.configure(t.destination),this.applyCameraVisibility(),this.activeJob=t,this.mode="playing",this.playerX=0,this.lateralVel=0,this.speedMs=15,this.wheelieAmount=0,this.wheelieActive=!1,this.turboEnergy=.4,this.turboActive=!1,this.hornCooldown=0,this.hornMaxCooldown=Math.max(.45,.85-n.exhaust*.09),this.distanceCovered=0,this.timeRemaining=t.timeLimitSec,this.combo=1,this.comboTimer=0,this.maxCombo=1,this.stuntTips=0,this.nearMisses=0,this.wheelieDodges=0,this.alcabalasDodged=0,this.crashes=0,this.lives=this.maxLives,this.integrity=100,this.foodTemp=100,this.dogJoy=55,this.passengerStress=10,this.passengerHype=35,this.invulnTimer=.8,this.shakeIntensity=0,this.wheelieTickAccum=0,this.trancaTriggered=!1,this.piqueTriggered=!1,this.piqueBonusEarned=0,this.wasBrakingAtFinish=!1,this.world.setAtmosphere(t.timeOfDay,t.weather),this.cockpit.setAtmosphere(t.timeOfDay,t.weather),this.playerBike.setAtmosphere(t.timeOfDay,t.weather),this.audio.setRainAmbience(t.weather==="rain"),this.audio.setMusicActive(!0),this.traffic.clear(),this.traffic.seedInitialTraffic();const a=t.weather==="rain"&&Math.random()<.6?Si(P0):Si(bi[t.cargo].start);this.sayChatter(t.cargoLabel.toUpperCase(),a)}setPaused(t){this.mode!=="playing"&&this.mode!=="paused"||(this.mode=t?"paused":"playing",this.keys.clear(),this.callbacks.onPauseToggle(t),t?(this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setMusicActive(!1)):this.activeJob&&(this.audio.setRainAmbience(this.activeJob.weather==="rain"),this.audio.setMusicActive(!0)))}returnToMenu(){this.mode="menu",this.activeJob=null,this.keys.clear(),this.wreck.hide(),this.finishZone.hide(),this.clearPiqueRival(),this.wreckActive=!1,this.playerBike.setCargo(null),this.applyCameraVisibility(),this.camera.rotation.set(0,0,0),this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setSiren(!1),this.audio.setMusicActive(!1),this.world.setAtmosphere("sunset","clear"),this.cockpit.setAtmosphere("sunset","clear"),this.playerBike.setAtmosphere("sunset","clear")}sayChatter(t,e){this.lastChatLine=e,this.callbacks.onChatter(t,e)}triggerHorn(){if(this.hornCooldown>0)return;this.hornCooldown=this.hornMaxCooldown,this.audio.playHorn(this.upgrades.exhaust),this.callbacks.onHornPulse();const t=38+this.upgrades.exhaust*9,e=.95+this.upgrades.exhaust*.24,n=.52+this.upgrades.exhaust*.09,{nudged:s,ignored:a}=this.traffic.applyHornWave(this.playerX,t,e,n);s>0?this.callbacks.onEventPopup(`📢 ¡CORNETAZO! (${s} apartados)`,"#38bdf8"):a>0&&this.callbacks.onEventPopup("😤 ¡NI TE PARARON BOLA!","#fb923c")}updateMenuBackdrop(t,e){this.world.update(16*t,t),this.traffic.update(t,16,0,!1,1);const s=Math.sin(this.clockSec*.65)*1.3,a=Math.cos(this.clockSec*.65)*.28,r=16*3.6;this.cameraMode==="third"?(this.playerBike.setVisible(!0),this.cockpit.root.visible=!1,this.playerBike.update(t,s,a,16,0,!1,!1,100,0,30,this.clockSec),this.camera.position.set(s*.85,2.55,4.35),this.camera.lookAt(s,1.05,-7),this.camera.fov=78,this.camera.updateProjectionMatrix()):(this.playerBike.setVisible(!1),this.cockpit.root.visible=!0,this.camera.position.set(s,1.42+Math.sin(this.clockSec*2.1)*.02,0),this.camera.rotation.set(.01,0,-a*.14),this.camera.fov=74,this.camera.updateProjectionMatrix(),this.cockpit.update(t,a,r,this.activeBike.baseTopSpeedKmh,0,!1,this.clockSec),this.cockpit.drawPhoneScreen({destination:"CARACAS",cargoEmoji:"🏍️",remainingMeters:0,timeRemaining:0,speedKmh:r,chatLine:"Elige tu carrerita..."},e)),this.fxCtx.clearRect(0,0,this.fxCanvas.width,this.fxCanvas.height)}updateGameplay(t,e){const n=this.activeJob;if(!n)return;const s=this.keys.has("KeyW")||this.keys.has("ArrowUp"),a=this.keys.has("KeyS")||this.keys.has("ArrowDown"),r=this.keys.has("KeyA")||this.keys.has("ArrowLeft"),o=this.keys.has("KeyD")||this.keys.has("ArrowRight"),c=this.keys.has("Space"),l=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),h=this.activeBike,d=n.weather==="rain",u=d?Math.min(.95,.64+this.upgrades.handling*.05+h.cargoStabilityBonus*.45):1,f=ta(h,this.upgrades),_=f/3.6,m=(34+this.upgrades.turbo*8)*h.turboMult/3.6,g=h.baseAccel+this.upgrades.engine*2.8,p=(28+this.upgrades.handling*4.5)*h.handlingMult*(d?.84:1),E=h.cargoStabilityBonus+this.upgrades.rack*.08,b=Math.min(1.08,n.steeringWeight+E),M=Math.max(.2,(.42-this.upgrades.turbo*.04)/Math.sqrt(h.turboMult));l&&this.turboEnergy>.04&&!a?(this.turboActive=!0,this.turboEnergy=Math.max(0,this.turboEnergy-M*t)):this.turboActive=!1,this.wheelieActive=c&&this.speedMs>12&&!a;const L=this.wheelieActive?1:0;if(this.wheelieAmount+=(L-this.wheelieAmount)*Math.min(1,t*9),this.wheelieActive){const nt=(.09+this.upgrades.turbo*.02)*t;if(this.turboEnergy=Math.min(1,this.turboEnergy+nt),this.wheelieTickAccum+=t,this.wheelieTickAccum>=1.1){this.wheelieTickAccum=0;const vt=.65*this.combo*n.nearMissBonusMult;this.stuntTips+=vt,this.callbacks.onEventPopup(`🔥 ¡CABALLITO! +$${vt.toFixed(2)}`,"#fbbf24")}}else this.wheelieTickAccum=0;const R=h.maxSpeedCapKmh/3.6,A=Math.min(R,_+(this.turboActive?m:0));if(this.turboActive)this.speedMs+=g*2.2*t;else if(s)this.speedMs+=g*t;else if(a){if(this.speedMs-=p*t,n.fragile&&this.speedMs>20&&Math.random()<t*2.2){const nt=Math.max(1.5,4-this.upgrades.rack*.6);this.integrity=Math.max(0,this.integrity-nt)}}else this.speedMs>11.5?this.speedMs-=6.5*t:this.speedMs+=7.5*t;this.speedMs=Ne.clamp(this.speedMs,8,A);const C=(o?1:0)-(r?1:0),y=this.wheelieActive?.56:1,x=h.handlingMult+this.upgrades.handling*.14,P=10.6*x*b*y,V=45*x*b*u,G=C*P;this.lateralVel+=(G-this.lateralVel)*Math.min(1,t*(V/4.2)),this.playerX+=this.lateralVel*t,this.playerX<=$s?(this.playerX=$s,this.lateralVel=Math.max(0,this.lateralVel),this.speedMs=Math.max(12,this.speedMs-22*t),this.shakeIntensity=Math.max(this.shakeIntensity,.18)):this.playerX>=es&&(this.playerX=es,this.lateralVel=Math.min(0,this.lateralVel),this.speedMs=Math.max(12,this.speedMs-22*t),this.shakeIntensity=Math.max(this.shakeIntensity,.18)),this.hornCooldown>0&&(this.hornCooldown=Math.max(0,this.hornCooldown-t)),this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-t)),this.shakeIntensity>0&&(this.shakeIntensity=Math.max(0,this.shakeIntensity-t*2.4)),this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.combo=1));const j=this.speedMs*t;this.distanceCovered+=j,this.timeRemaining-=t,this.wasBrakingAtFinish=a,this.world.update(j,t);const X=Math.max(0,n.distanceMeters-this.distanceCovered);this.finishZone.update(X,t),!this.trancaTriggered&&this.distanceCovered>n.distanceMeters*.28&&X>320&&(this.trancaTriggered=!0,Math.random()<.72&&(this.traffic.spawnTrancaJam(),this.audio.playRadioChirp(),this.sayChatter("📻 LÍNEA MOTOTAXI","¡Mosca muchachos, se armó una tranca adelante!"),this.callbacks.onEventPopup("🚗 ¡TRANCA ADELANTE! USA CORNETA O CONTRAVÍA","#fb923c"))),!this.piqueTriggered&&this.distanceCovered>n.distanceMeters*.45&&X>380&&(this.piqueTriggered=!0,Math.random()<.78&&this.startPiqueDuel(_)),this.piqueActive&&this.piqueRivalMesh&&this.updatePiqueDuel(t,j);const B=this.traffic.update(t,this.speedMs,this.playerX,this.wheelieAmount>.45,n.difficulty),$=this.playerX<Cr;$&&this.speedMs>18&&(this.turboEnergy=Math.min(1,this.turboEnergy+.08*t));for(const nt of B.nearMisses){this.nearMisses++;const vt=nt.vehicle.oncoming?1:.5;this.combo=Math.min(6,Number((this.combo+vt).toFixed(1))),this.comboTimer=4.5,this.maxCombo=Math.max(this.maxCombo,this.combo);const Et=nt.vehicle.oncoming?1.85:1,qt=(.17+nt.tightness*.1)*(1+this.upgrades.turbo*.22)*Et;this.turboEnergy=Math.min(1,this.turboEnergy+qt);const Ft=(1.1+nt.tightness*.8)*this.combo*n.nearMissBonusMult*Et;this.stuntTips+=Ft,this.shakeIntensity=Math.max(this.shakeIntensity,nt.vehicle.oncoming?.16:.09),this.audio.playNearMiss(this.combo+(nt.vehicle.oncoming?2:0)),this.passengerHype=Math.min(100,this.passengerHype+(nt.vehicle.oncoming?34:22)),this.passengerStress=Math.min(100,this.passengerStress+(n.nervous?34:10)),n.dogJoy&&(this.dogJoy=Math.min(100,this.dogJoy+16));const Zt=nt.vehicle.oncoming?"⚡ ¡CONTRAVÍA DE INFARTO":nt.vehicle.kind==="moto"?"🏍️ ¡PIQUE DE MOTORIZADO":nt.vehicle.kind==="buseta"?"¡CHUPASTE BUSETA":"¡CHUPASTE ESPEJO",I=nt.vehicle.oncoming?"#facc15":nt.vehicle.kind==="moto"?"#fb923c":"#00f5d4";this.callbacks.onEventPopup(`${Zt} x${this.combo.toFixed(1)}! +$${Ft.toFixed(2)}`,I),(Math.random()<.45||n.nervous||nt.vehicle.oncoming)&&this.sayChatter(n.cargoLabel.toUpperCase(),Si(bi[n.cargo].nearMiss))}if(B.potholeWheelies>0){this.wheelieDodges+=B.potholeWheelies,this.combo=Math.min(6,Number((this.combo+.5).toFixed(1))),this.comboTimer=5,this.maxCombo=Math.max(this.maxCombo,this.combo),this.turboEnergy=Math.min(1,this.turboEnergy+.26);const nt=2.2*this.combo;this.stuntTips+=nt,this.audio.playStuntBonus(),n.dogJoy&&(this.dogJoy=Math.min(100,this.dogJoy+18)),this.callbacks.onEventPopup(`🏍️ ¡CABALLITO SOBRE HUECO! +$${nt.toFixed(2)}`,"#fbbf24"),this.sayChatter(n.cargoLabel.toUpperCase(),Si(bi[n.cargo].wheelie))}if(B.alcabalasDodged>0){this.alcabalasDodged+=B.alcabalasDodged,this.combo=Math.min(6,Number((this.combo+1).toFixed(1))),this.comboTimer=5,this.maxCombo=Math.max(this.maxCombo,this.combo),this.turboEnergy=Math.min(1,this.turboEnergy+.32);const nt=3.5*this.combo;this.stuntTips+=nt,this.audio.playStuntBonus(),this.callbacks.onEventPopup(`🚨 ¡ALCABALA BURLADA! +$${nt.toFixed(2)}`,"#a78bfa")}if(B.potholeHits>0&&this.invulnTimer<=0&&(this.speedMs=Math.max(12,this.speedMs*.62),this.combo=1,this.comboTimer=0,this.shakeIntensity=.35,this.passengerStress=Math.min(100,this.passengerStress+28),this.passengerHype=Math.max(0,this.passengerHype-22),this.audio.playCrash(!1),this.callbacks.onDamageFlash(),this.callbacks.onEventPopup("🕳️ ¡CAÍSTE EN UN HUECO! (Usa ESPACIO)","#fb923c"),n.fragile)){const nt=Math.max(10,22-this.upgrades.rack*3);this.integrity=Math.max(0,this.integrity-nt)}if(B.crashes.length>0&&this.invulnTimer<=0){const nt=B.crashes[0];this.crashes++,this.lives=Math.max(0,this.lives-1),this.invulnTimer=1.15,this.speedMs=12,this.combo=1,this.comboTimer=0,this.turboActive=!1,this.shakeIntensity=.55,this.passengerStress=100,this.passengerHype=Math.max(0,this.passengerHype-45),n.dogJoy&&(this.dogJoy=Math.max(10,this.dogJoy-26));const vt=this.playerX>=nt.x?1:-1;this.lateralVel=vt*8.5,this.audio.playCrash(!0),this.callbacks.onDamageFlash();const Et=this.lives>0?`(${this.lives} ${this.lives===1?"vida":"vidas"})`:"(SIN VIDAS)",qt=nt.source==="alcabala"?`🚨 ¡TE PARÓ LA ALCABALA! -1 VIDA ${Et}`:`💥 ¡PORRAZO! -1 VIDA ${Et}`;if(nt.source==="alcabala"&&(this.timeRemaining=Math.max(0,this.timeRemaining-3)),this.callbacks.onEventPopup(qt,"#ff4d6d"),this.sayChatter(n.cargoLabel.toUpperCase(),Si(bi[n.cargo].crash)),n.fragile){const Ft=Math.max(14,30-this.upgrades.rack*4);this.integrity=Math.max(0,this.integrity-Ft)}}const k=this.speedMs*3.6,at=Ne.clamp((this.speedMs-8)/Math.max(8,_-8),0,1.35),ot=this.lateralVel/P,It=(this.cameraMode==="third"?78:74)+at*14+(this.turboActive?9:0);this.camera.fov+=(It-this.camera.fov)*Math.min(1,t*8),this.camera.updateProjectionMatrix();const Wt=(Math.random()-.5)*this.shakeIntensity*.45,Z=(Math.random()-.5)*this.shakeIntensity*.45;if(this.playerBike.update(t,this.playerX,ot,this.speedMs,this.wheelieAmount,this.turboActive,a,this.integrity,this.passengerStress,this.passengerHype,this.clockSec),this.cameraMode==="third"){const nt=this.playerX*.92+ot*.35+Wt,vt=2.48+this.wheelieAmount*.22+Z,Et=4.35+at*.35+(this.turboActive?.3:0);this.camera.position.x+=(nt-this.camera.position.x)*Math.min(1,t*11),this.camera.position.y+=(vt-this.camera.position.y)*Math.min(1,t*10),this.camera.position.z+=(Et-this.camera.position.z)*Math.min(1,t*8),this.camera.lookAt(this.playerX+ot*.85,1.15+this.wheelieAmount*.25,-14),this.camera.rotation.z=-ot*.055}else{this.camera.position.set(this.playerX+Wt,1.38+this.wheelieAmount*.24+Z,0),this.camera.rotation.y=0;const nt=-ot*.14;this.camera.rotation.z+=(nt-this.camera.rotation.z)*Math.min(1,t*11);const vt=this.wheelieAmount*.13+(a?-.035:0);this.camera.rotation.x+=(vt-this.camera.rotation.x)*Math.min(1,t*10),this.cockpit.update(t,ot,k,f,this.wheelieAmount,this.turboActive,this.clockSec)}const st=Ml(n.timeOfDay),gt=Math.max(0,n.distanceMeters-this.distanceCovered);if(this.cockpit.drawPhoneScreen({destination:n.destination,cargoEmoji:n.emoji,remainingMeters:gt,timeRemaining:Math.max(0,this.timeRemaining),speedKmh:k,chatLine:this.lastChatLine,clockText:st.clock,weatherIcon:n.weather==="rain"?"🌧️":st.icon,alertColor:this.timeRemaining<10?"#dc2626":"#128c7e"},e),this.audio.updateEngine(at,s,this.turboActive,this.upgrades.exhaust,!0,h.enginePitchFactor),this.drawSpeedlines(k,this.turboActive,d),n.hotFood){const nt=this.speedMs/Math.max(15,_);if(this.turboActive||nt>.82)this.foodTemp=Math.min(100,this.foodTemp+1.5*t);else{const vt=nt<.5?5.2:2.1;this.foodTemp=Math.max(0,this.foodTemp-vt*t)}}if(n.dogJoy&&(this.wheelieActive||this.turboActive?this.dogJoy=Math.min(100,this.dogJoy+10*t):this.dogJoy=Math.max(30,this.dogJoy-2.2*t)),this.turboActive||this.wheelieActive||$)this.passengerHype=Math.min(100,this.passengerHype+16*t),n.nervous&&(this.passengerStress=Math.min(100,this.passengerStress+18*t));else{const nt=k>68?60:28;this.passengerHype+=(nt-this.passengerHype)*Math.min(1,t*.65),this.passengerStress=Math.max(8,this.passengerStress-11*t)}const ct=d?`${st.icon}🌧️`:st.icon;this.callbacks.onHudUpdate({speedKmh:Math.round(k),remainingMeters:Math.round(gt),progressRatio:Math.min(1,this.distanceCovered/n.distanceMeters),timeRemaining:Math.max(0,this.timeRemaining),turboRatio:this.turboEnergy,hornReadyRatio:1-this.hornCooldown/this.hornMaxCooldown,combo:this.combo,earnedSoFar:n.basePay+this.stuntTips+this.piqueBonusEarned,isWheelie:this.wheelieActive,isTurbo:this.turboActive,inContravia:$,lives:this.lives,maxLives:this.maxLives,integrity:Math.round(this.integrity),showIntegrity:n.fragile,destination:n.destination,cargoBadge:`${n.emoji} ${n.cargoLabel.toUpperCase()} · ${ct}`,radioLabel:Sc[this.audio.getStation()],cargoStatus:this.buildCargoLiveStatus(n,k),pique:{active:this.piqueActive,remainingMeters:Math.max(0,Math.round(this.piqueRemainingMeters)),winning:this.piqueRivalZ>=0,reward:this.piqueReward}}),this.lives<=0?this.enterWreckSequence():this.distanceCovered>=n.distanceMeters?this.finishRun(!0,"¡CARRERITA COMPLETADA!"):n.fragile&&this.integrity<=0?this.finishRun(!1,"¡LA TORTA QUEDÓ HECHA PURÉ!"):this.timeRemaining<=0&&this.finishRun(!1,"¡SE ACABÓ EL TIEMPO!")}buildCargoLiveStatus(t,e){if(t.cargo==="torta"){const s=Math.round(this.integrity);return s>=80?{avatar:"🎂",name:"TORTA DE CUMPLEAÑOS",stateText:"INTACTA · AL PELO",meterLabel:"INTEGRIDAD",meterPct:s,mood:"good"}:s>=45?{avatar:"🍰",name:"TORTA DE CUMPLEAÑOS",stateText:"MERENGUE MOVIDO",meterLabel:"INTEGRIDAD",meterPct:s,mood:"warn"}:{avatar:"🫠",name:"TORTA DE CUMPLEAÑOS",stateText:"¡CASI APLASTADA!",meterLabel:"INTEGRIDAD",meterPct:s,mood:"danger"}}if(t.cargo==="senora"){const s=Math.round(Math.max(0,100-this.passengerStress));return this.passengerStress>=72?{avatar:"😱",name:"SEÑORA NERVIOSA",stateText:"¡AY SANTO CRISTO!",meterLabel:"CALMA",meterPct:s,mood:"danger"}:this.passengerStress>=40?{avatar:"😟",name:"SEÑORA NERVIOSA",stateText:"PERSIGNÁNDOSE...",meterLabel:"CALMA",meterPct:s,mood:"warn"}:{avatar:"👵",name:"SEÑORA NERVIOSA",stateText:"TRANQUILA · BENDECIDA",meterLabel:"CALMA",meterPct:s,mood:"good"}}if(t.cargo==="bombona"){const s=Math.round(Math.max(15,100-this.passengerStress*.85));return this.passengerStress>=68?{avatar:"⚠️",name:"BOMBONA DE GAS",stateText:"¡REBOTANDO ATRÁS!",meterLabel:"ESTABILIDAD",meterPct:s,mood:"danger"}:this.passengerStress>=36?{avatar:"🧯",name:"BOMBONA DE GAS",stateText:"VIBRANDO EN PARRILLA",meterLabel:"ESTABILIDAD",meterPct:s,mood:"warn"}:{avatar:"🧯",name:"BOMBONA DE GAS",stateText:"BIEN AMARRADA",meterLabel:"ESTABILIDAD",meterPct:s,mood:"good"}}if(t.cargo==="empanadas"){const s=Math.round(this.foodTemp);return s>=72?{avatar:"🥟",name:"EMPANADAS CALIENTES",stateText:"🔥 CRUJIENDO · CALIENTICAS",meterLabel:"CALOR",meterPct:s,mood:"hype"}:s>=42?{avatar:"🥟",name:"EMPANADAS CALIENTES",stateText:"TIBIAS · ¡DALE GAS!",meterLabel:"CALOR",meterPct:s,mood:"warn"}:{avatar:"🥶",name:"EMPANADAS CALIENTES",stateText:"¡SE ESTÁN ENFRIANDO!",meterLabel:"CALOR",meterPct:s,mood:"danger"}}if(t.cargo==="perro"){const s=Math.round(this.dogJoy);return s>=75?{avatar:"🐶",name:"FIRULAIS EN MORRAL",stateText:"¡OREJAS AL VIENTO · FELIZ!",meterLabel:"ALEGRÍA",meterPct:s,mood:"hype"}:s>=45?{avatar:"🐕",name:"FIRULAIS EN MORRAL",stateText:"DISFRUTANDO EL PASEO",meterLabel:"ALEGRÍA",meterPct:s,mood:"good"}:{avatar:"🥺",name:"FIRULAIS EN MORRAL",stateText:"ASUSTADO · TIRA CABALLITO",meterLabel:"ALEGRÍA",meterPct:s,mood:"warn"}}const n=Math.round(this.passengerHype);return this.timeRemaining<10?{avatar:"😰",name:"CHAMO APURADO",stateText:"¡APURA QUE CIERRAN!",meterLabel:"ADRENALINA",meterPct:n,mood:"danger"}:n>=70||this.turboActive?{avatar:"🤩",name:"CHAMO APURADO",stateText:"¡DALE ROSCA MANO!",meterLabel:"ADRENALINA",meterPct:n,mood:"hype"}:e<55?{avatar:"😤",name:"CHAMO APURADO",stateText:"¡MÉTELE GAS PUES!",meterLabel:"ADRENALINA",meterPct:n,mood:"warn"}:{avatar:"🏃‍♂️",name:"CHAMO APURADO",stateText:"ACTIVO · BUEN RITMO",meterLabel:"ADRENALINA",meterPct:n,mood:"good"}}startPiqueDuel(t){this.clearPiqueRival(),this.piqueActive=!0,this.piqueRemainingMeters=280,this.piqueRivalX=this.playerX>1.7?-1.2:3.4,this.piqueRivalZ=-12,this.piqueRivalSpeedMs=t*.87,this.piqueRivalMesh=this.traffic.createPiqueRivalMesh(),this.piqueRivalMesh.position.set(this.piqueRivalX,0,this.piqueRivalZ),this.audio.playRadioChirp(),this.sayChatter("📻 LÍNEA MOTOTAXI","¡Un loco en moto te reta a un PIQUE por $35!"),this.callbacks.onEventPopup("🔥 ¡PIQUE CALLEJERO! PÁSALO POR +$35","#facc15")}updatePiqueDuel(t,e){if(!this.piqueRivalMesh)return;this.piqueRemainingMeters-=e;const n=this.speedMs-this.piqueRivalSpeedMs;this.piqueRivalZ=Ne.clamp(this.piqueRivalZ+n*t,-48,28);const s=this.piqueRivalX+Math.sin(this.clockSec*1.4)*1.2;this.piqueRivalMesh.position.set(s,0,this.piqueRivalZ);const a=this.piqueRivalMesh.getObjectByName("rivalBeacon");if(a&&(a.rotation.y+=t*4),this.piqueRemainingMeters<=0){const r=this.piqueRivalZ>=-1;this.clearPiqueRival(),r?(this.piqueBonusEarned+=this.piqueReward,this.audio.playStuntBonus(),this.callbacks.onEventPopup(`🏆 ¡GANASTE EL PIQUE! +$${this.piqueReward}`,"#4ade80")):this.callbacks.onEventPopup("💨 TE DEJÓ BOTADO EN EL PIQUE","#fb923c")}}enterWreckSequence(){this.mode="wrecked",this.wreckActive=!0,this.wreckTimer=3.5,this.keys.clear(),this.cockpit.root.visible=!1,this.playerBike.setVisible(!1),this.finishZone.hide(),this.clearPiqueRival(),this.traffic.clear(),this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setMusicActive(!1),this.audio.playCrash(!0),this.audio.setSiren(!0),this.wreck.start(this.playerX,this.activeBike),this.callbacks.onWreckStart()}drawSpeedlines(t,e,n){const s=this.fxCtx,a=this.fxCanvas.width,r=this.fxCanvas.height;if(s.clearRect(0,0,a,r),n){s.save(),s.strokeStyle="rgba(186, 230, 253, 0.28)",s.lineWidth=1.4;const d=34;for(let u=0;u<d;u++){const f=u*97.3,_=(f*17+this.clockSec*120)%(a+120)-60,m=(f*31+this.clockSec*(780+t*3.5))%(r+120)-60;s.beginPath(),s.moveTo(_,m),s.lineTo(_-6,m+26+t*.12),s.stroke()}s.restore()}const o=e?1:Math.max(0,(t-115)/75);if(o<=.05)return;const c=a/2,l=r*.45,h=Math.floor(14+o*26);s.save(),s.strokeStyle=e?"rgba(0, 245, 212, 0.38)":"rgba(255, 224, 150, 0.22)",s.lineWidth=e?2.4:1.5;for(let d=0;d<h;d++){const u=d/h*Math.PI*2+Math.sin(this.clockSec*25+d)*.06,f=Math.min(a,r)*(.34+d*37%10*.015),_=Math.max(a,r)*.78;s.beginPath(),s.moveTo(c+Math.cos(u)*f,l+Math.sin(u)*f),s.lineTo(c+Math.cos(u)*_,l+Math.sin(u)*_),s.stroke()}s.restore()}finishRun(t,e){const n=this.activeJob;this.mode="result",this.keys.clear(),this.clearPiqueRival(),this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setMusicActive(!1),this.audio.playResult(t);const s=t?n.basePay:Math.round(n.basePay*.2),a=t?Math.round(this.timeRemaining*.85*100)/100:0,r=Math.round(this.stuntTips*(t?1:.4)*100)/100;let o=0;t&&n.fragile?o=Math.round(this.integrity/100*n.basePay*.85*100)/100:t&&n.hotFood&&this.foodTemp>=68?o=Math.round(n.basePay*.7*100)/100:t&&n.dogJoy&&this.dogJoy>=72?o=Math.round(n.basePay*.65*100)/100:t&&n.nervous&&this.crashes===0&&(o=Math.round(n.basePay*.45*100)/100);const c=this.playerX>=this.finishZone.deliveryZoneMinX,l=t&&(c||this.wasBrakingAtFinish)?8:0,h=this.piqueBonusEarned,d=Math.round((s+a+r+o+l+h)*100)/100,u=t?this.crashes===0?.16:.08:-.12;this.callbacks.onRunFinished({success:t,reason:e,job:n,basePay:s,speedBonus:a,stuntBonus:r,integrityBonus:o,finishZoneBonus:l,piqueBonus:h,totalEarned:d,reputationDelta:u,nearMisses:this.nearMisses,wheelieDodges:this.wheelieDodges,alcabalasDodged:this.alcabalasDodged,crashes:this.crashes,maxCombo:this.maxCombo,timeRemaining:Math.max(0,this.timeRemaining),integrity:Math.round(this.integrity)})}}const I0=document.getElementById("game-canvas"),D0=document.getElementById("fx-canvas"),za=document.getElementById("damage-flash"),Ga=document.getElementById("horn-ring"),ea=document.getElementById("hud"),U0=document.getElementById("hud-cargo-badge"),N0=document.getElementById("hud-destination"),F0=document.getElementById("hud-progress-fill"),O0=document.getElementById("hud-distance"),yc=document.getElementById("hud-integrity-wrap"),B0=document.getElementById("hud-integrity"),k0=document.getElementById("hud-cargo-widget"),z0=document.getElementById("hud-cargo-avatar"),G0=document.getElementById("hud-cargo-name"),H0=document.getElementById("hud-cargo-state"),V0=document.getElementById("hud-cargo-meter-label"),W0=document.getElementById("hud-cargo-meter-fill"),X0=document.getElementById("hud-cargo-meter-val"),q0=document.getElementById("hud-timer-card"),$0=document.getElementById("hud-timer"),bc=document.getElementById("hud-lives"),Y0=document.getElementById("hud-run-money"),Ec=document.getElementById("hud-combo"),j0=document.getElementById("hud-radio-pill"),Z0=document.getElementById("pique-banner"),wc=document.getElementById("pique-status"),K0=document.getElementById("pique-dist"),J0=document.getElementById("hud-turbo-fill"),Q0=document.getElementById("hud-horn-fill"),Tc=document.getElementById("hud-speed"),tg=document.getElementById("hud-wheelie-badge"),eg=document.getElementById("hud-contravia-badge"),Kr=document.getElementById("wreck-banner"),Ac=document.getElementById("chatter-box"),ng=document.getElementById("chatter-speaker"),ig=document.getElementById("chatter-text"),Ki=document.getElementById("event-feed"),na=document.getElementById("menu-overlay"),sg=document.getElementById("menu-reputation"),ag=document.getElementById("menu-bank"),rg=document.getElementById("menu-bike-name"),Ha=document.getElementById("dispatch-vip-hint"),Rc=document.getElementById("jobs-grid"),Cc=document.getElementById("bikes-grid"),og=document.getElementById("garage-owned-count"),cg=document.getElementById("garage-taller-title"),lg=document.getElementById("garage-lock-note"),Pc=document.getElementById("taller-grid"),Lc=document.getElementById("cosmetics-wrap"),hg=document.getElementById("btn-reroll"),dg=document.getElementById("btn-reset-save"),Sl=document.getElementById("btn-mute-menu"),ia=document.getElementById("result-overlay"),Ic=document.getElementById("result-badge"),ug=document.getElementById("result-title"),fg=document.getElementById("result-quote"),pg=document.getElementById("result-breakdown"),mg=document.getElementById("result-total-amount"),gg=document.getElementById("btn-next-job"),_g=document.getElementById("btn-go-taller"),ns=document.getElementById("pause-overlay"),vg=document.getElementById("btn-resume"),xg=document.getElementById("btn-abort"),Lr=document.getElementById("rotate-overlay"),Mg=document.getElementById("btn-dismiss-rotate"),Sg=document.getElementById("touch-controls");let tt=S0(),on=tt.selectedBikeId,yl=xl(bl(),El(),tt.completedJobs,tt.reputation),Dc=0;function bl(){const i=yn(tt.selectedBikeId);return ta(i,tt.bikeUpgrades[i.id])}function El(){return yn(tt.selectedBikeId).tierIndex}function Ri(){yl=xl(bl(),El(),tt.completedJobs,tt.reputation)}const $t=new L0(I0,D0,{onHudUpdate:yg,onEventPopup:bg,onChatter:Eg,onDamageFlash:wg,onHornPulse:Tg,onWreckStart:()=>{ea.classList.add("hidden"),ns.classList.add("hidden"),Kr.classList.remove("hidden")},onRunFinished:Ag,onPauseToggle:i=>{ns.classList.toggle("hidden",!i)}});$t.setBikeLoadout(yn(tt.selectedBikeId),tt.bikeUpgrades[tt.selectedBikeId],tt.cosmetics);function yg(i){U0.textContent=i.cargoBadge,N0.textContent=i.destination,F0.style.width=`${(i.progressRatio*100).toFixed(1)}%`,O0.textContent=`${i.remainingMeters.toLocaleString()} m`,yc.classList.toggle("hidden",!i.showIntegrity),i.showIntegrity&&(B0.textContent=`${i.integrity}%`,yc.style.color=i.integrity<45?"#ff4d6d":"#fde047");const t=i.cargoStatus;k0.className=`hud-card hud-cargo-widget mood-${t.mood}`,z0.textContent=t.avatar,G0.textContent=t.name,H0.textContent=t.stateText,V0.textContent=t.meterLabel,W0.style.width=`${t.meterPct}%`,X0.textContent=`${t.meterPct}%`,$0.textContent=i.timeRemaining.toFixed(1),q0.classList.toggle("urgent",i.timeRemaining<10||i.lives===1),bc.textContent="❤️".repeat(i.lives)+"🖤".repeat(Math.max(0,i.maxLives-i.lives)),bc.classList.toggle("low-lives",i.lives===1),Y0.textContent=`$${i.earnedSoFar.toFixed(2)}`,Ec.textContent=`x${i.combo.toFixed(1)}`,Ec.classList.toggle("hot",i.combo>=2.5),j0.innerHTML=`${i.radioLabel} <kbd>R</kbd>`,Z0.classList.toggle("hidden",!i.pique.active),i.pique.active&&(wc.textContent=i.pique.winning?"🏆 ¡VAS GANANDO!":"💨 ¡METE GAS, TE PASA!",wc.style.color=i.pique.winning?"#4ade80":"#fb923c",K0.textContent=`${i.pique.remainingMeters} m`),J0.style.width=`${(i.turboRatio*100).toFixed(1)}%`,Q0.style.width=`${(i.hornReadyRatio*100).toFixed(1)}%`,Tc.textContent=String(i.speedKmh),Tc.classList.toggle("turbo-speed",i.isTurbo),tg.classList.toggle("hidden",!i.isWheelie),eg.classList.toggle("hidden",!i.inContravia)}function bg(i,t){const e=document.createElement("div");for(e.className="event-pill",e.style.borderColor=t,e.style.color=t,e.textContent=i,Ki.appendChild(e);Ki.children.length>4;)Ki.removeChild(Ki.firstChild);window.setTimeout(()=>{e.remove()},1450)}function Eg(i,t){ng.textContent=i,ig.textContent=`"${t}"`,Ac.classList.remove("hidden"),window.clearTimeout(Dc),Dc=window.setTimeout(()=>{Ac.classList.add("hidden")},3100)}function wg(){za.classList.remove("active"),za.offsetWidth,za.classList.add("active")}function Tg(){Ga.classList.remove("active"),Ga.offsetWidth,Ga.classList.add("active")}function Ag(i){ea.classList.add("hidden"),ns.classList.add("hidden"),Kr.classList.add("hidden"),tt.bank=Math.round((tt.bank+i.totalEarned)*100)/100,i.success&&tt.completedJobs++,i.maxCombo>tt.bestCombo&&(tt.bestCombo=i.maxCombo),tt.reputation=Math.round(Math.max(3,Math.min(5,tt.reputation+i.reputationDelta))*100)/100,Ai(tt),Ic.textContent=i.reason,Ic.className=`result-badge ${i.success?"win":"fail"}`,ug.textContent=i.success?`LLEGASTE A ${i.job.destination}`:`NO LLEGASTE A ${i.job.destination}`;const t=i.success?bi[i.job.cargo].win:bi[i.job.cargo].lose;fg.textContent=`"${Si(t)}"`;const e=[["Tarifa de carrerita",`$${i.basePay.toFixed(2)}`],["Bono de rapidez",`+$${i.speedBonus.toFixed(2)}`],[`Chupar espejo (${i.nearMisses}) & piruetas`,`+$${i.stuntBonus.toFixed(2)}`]];i.integrityBonus>0&&e.push(["Bono VIP / entrega impecable",`+$${i.integrityBonus.toFixed(2)}`]),i.finishZoneBonus>0&&e.push(["🎯 Frenada en zona de entrega",`+$${i.finishZoneBonus.toFixed(2)}`]),i.piqueBonus>0&&e.push(["🏆 Pique callejero ganado",`+$${i.piqueBonus.toFixed(2)}`]);const n=i.reputationDelta>=0?"+":"";e.push(["⭐ Reputación en Moto-App",`${tt.reputation.toFixed(2)} (${n}${i.reputationDelta.toFixed(2)})`]),e.push(["Choques sufridos",`${i.crashes} / 3`]),e.push(["Combo máximo / Huecos en caballito",`x${i.maxCombo.toFixed(1)} · ${i.wheelieDodges}`]),pg.innerHTML=e.map(([s,a])=>`<div class="bd-row"><span>${s}</span><strong>${a}</strong></div>`).join(""),mg.textContent=`+$${i.totalEarned.toFixed(2)}`,ia.classList.remove("hidden"),Ri(),Ye()}function Rg(i){const t=yn(tt.selectedBikeId),e=tt.bikeUpgrades[t.id];on=t.id,na.classList.add("hidden"),ia.classList.add("hidden"),ns.classList.add("hidden"),Kr.classList.add("hidden"),Ki.innerHTML="",ea.classList.remove("hidden"),$t.startJob(i,t,e,tt.cosmetics)}function Ye(){const i=yn(tt.selectedBikeId),t=yn(on),e=tt.ownedBikes.includes(t.id),n=tt.bikeUpgrades[t.id],s=g0(tt.reputation,tt.completedJobs);sg.textContent=`⭐ ${tt.reputation.toFixed(1)} · ${s}`,ag.textContent=`$${tt.bank.toFixed(2)}`,rg.textContent=i.name,Sl.textContent=$t.audio.isMuted()?"🔇":"🔊",tt.completedJobs<2&&tt.reputation<4?Ha.textContent=`Completa ${2-tt.completedJobs} carreritas más para desbloquear pedidos VIP (🥟 Empanadas y 🐶 Perro en Morral):`:tt.completedJobs<4&&tt.reputation<4.4?Ha.textContent=`⭐ ¡Empanadas VIP desbloqueadas! Sube a 4.4⭐ o completa ${Math.max(1,4-tt.completedJobs)} más para 🐶 Perro en Morral:`:Ha.textContent="⭐ ¡Todos los pedidos VIP activos! Reputación alta aumenta las tarifas:",Rc.innerHTML="";for(const a of yl){const r=document.createElement("div");r.className=`job-card ${a.isVip?"vip-job":""}`;const o="★".repeat(a.difficulty)+"☆".repeat(3-a.difficulty),c=Ml(a.timeOfDay),l=a.weather==="rain"?'<span class="cond-chip rain">🌧️ LLUVIA</span>':"",h=a.isVip?'<span class="cond-chip vip">⭐ VIP</span>':"";r.innerHTML=`
      <div class="job-conditions">
        ${h}
        <span class="cond-chip ${a.timeOfDay}">${c.icon} ${c.label} · ${c.clock}</span>
        ${l}
      </div>
      <div class="job-top">
        <span class="job-emoji">${a.emoji}</span>
        <div class="job-meta">
          <div class="job-dest">${a.destination}</div>
          <div class="job-cargo">${a.cargoLabel}</div>
        </div>
        <div class="job-pay">$${a.basePay}</div>
      </div>
      <p class="job-desc">${a.description}</p>
      <div class="job-stats">
        <span>📏 ${(a.distanceMeters/1e3).toFixed(2)} km</span>
        <span>⏱️ ${a.timeLimitSec}s</span>
        <span class="job-diff">${o}</span>
      </div>
      <button class="btn-accept">🏍️ ¡ACEPTAR CARRERITA!</button>
    `,r.querySelector(".btn-accept").addEventListener("click",()=>Rg(a)),Rc.appendChild(r)}og.textContent=`${tt.ownedBikes.length} / ${ni.length} MOTOS`,Cc.innerHTML="";for(const a of ni){const r=tt.ownedBikes.includes(a.id),o=tt.selectedBikeId===a.id,c=on===a.id,l=tt.bikeUpgrades[a.id],h=ta(a,l),d=Math.min(100,Math.round(h/255*100)),u=Math.min(100,Math.round((a.handlingMult+l.handling*.14)/2*100)),f=Math.min(100,Math.round((a.turboMult+l.turbo*.18)/2.3*100)),_=l.engine+l.handling+l.exhaust+l.turbo+l.rack,m=!r&&tt.bank>=a.price,g=document.createElement("div");g.className=`bike-card ${c?"inspecting":""} ${o?"equipped":""} ${r?"":"locked"}`;let p="";o?p='<button class="btn-bike-action equipped" disabled>✅ EQUIPADA</button>':r?p='<button class="btn-bike-action equip">🏍️ USAR MOTO</button>':p=`<button class="btn-bike-action buy" ${m?"":"disabled"}>💰 COMPRAR · $${a.price}</button>`,g.innerHTML=`
      <div class="bike-stripe" style="background: linear-gradient(90deg, ${a.swatchHex}, ${a.accentHex});"></div>
      <div class="bike-card-head">
        <div>
          <div class="bike-tag">${a.tag}</div>
          <div class="bike-name">${a.name}</div>
        </div>
        <span class="bike-status-pill ${o?"eq":r?"own":"lck"}">
          ${o?"EN USO":r?`TUNE ${_}/20`:`$${a.price}`}
        </span>
      </div>
      <p class="bike-desc">${a.description}</p>
      <div class="bike-bars">
        <div class="bbar-row"><span>VEL</span><div class="bbar"><i style="width:${d}%"></i></div><b>${h}</b></div>
        <div class="bbar-row"><span>MAN</span><div class="bbar"><i style="width:${u}%"></i></div></div>
        <div class="bbar-row"><span>TUR</span><div class="bbar"><i style="width:${f}%"></i></div></div>
      </div>
      ${p}
    `,g.addEventListener("click",b=>{b.target.closest("button")||(on=a.id,$t.setBikeLoadout(a,tt.bikeUpgrades[a.id],tt.cosmetics),Ye())});const E=g.querySelector(".btn-bike-action");r?o||E.addEventListener("click",()=>{$t.audio.unlock(),$t.audio.playStuntBonus(),tt.selectedBikeId=a.id,on=a.id,Ai(tt),$t.setBikeLoadout(a,tt.bikeUpgrades[a.id],tt.cosmetics),Ri(),Ye()}):E.addEventListener("click",()=>{tt.bank<a.price||($t.audio.unlock(),$t.audio.playResult(!0),tt.bank=Math.round((tt.bank-a.price)*100)/100,tt.ownedBikes.push(a.id),tt.selectedBikeId=a.id,on=a.id,Ai(tt),$t.setBikeLoadout(a,tt.bikeUpgrades[a.id],tt.cosmetics),Ri(),Ye())}),Cc.appendChild(g)}cg.textContent=`🔧 MEJORAS PARA: ${t.name}`,lg.classList.toggle("hidden",e),Pc.innerHTML="";for(const a of _0){const r=n[a.key],o=r>=a.baseCosts.length,c=o?0:v0(a,t,r),l=e&&!o&&tt.bank>=c,h=Array.from({length:a.baseCosts.length},(f,_)=>`<span class="pip ${_<r?"filled":""}"></span>`).join(""),d=document.createElement("div");d.className=`taller-card ${e?"":"locked-taller"}`,d.innerHTML=`
      <div class="taller-head">
        <span class="taller-icon">${a.icon}</span>
        <div>
          <div class="taller-name">${a.name}</div>
          <div class="taller-effect">${a.effectText(t,r)}</div>
        </div>
      </div>
      <p class="taller-desc">${a.shortDesc}</p>
      <div class="taller-bottom">
        <div class="pips">${h}</div>
        <button class="btn-buy ${o?"maxed":""}" ${l?"":"disabled"}>
          ${e?o?"AL MÁXIMO":`MEJORAR · $${c}`:"BLOQUEADA"}
        </button>
      </div>
    `;const u=d.querySelector(".btn-buy");e&&!o&&u.addEventListener("click",()=>{tt.bank<c||($t.audio.unlock(),$t.audio.playStuntBonus(),tt.bank=Math.round((tt.bank-c)*100)/100,tt.bikeUpgrades[t.id][a.key]=r+1,Ai(tt),t.id===tt.selectedBikeId&&($t.setBikeLoadout(t,tt.bikeUpgrades[t.id],tt.cosmetics),a.key==="engine"&&Ri()),Ye())}),Pc.appendChild(d)}Cg()}function Cg(){Lc.innerHTML="";const i=(e,n,s,a,r)=>{const o=document.createElement("div");o.className="cos-group",o.innerHTML=`<div class="cos-title">${e}</div><div class="cos-row"></div>`;const c=o.querySelector(".cos-row");for(const l of n){const h=a.includes(l.id),d=s===l.id,u=!h&&tt.bank>=l.price,f=document.createElement("button");f.className=`cos-chip ${d?"active":""} ${!h&&!u?"cant-buy":""}`,f.disabled=!h&&!u,f.innerHTML=`
        <span class="cos-dot" style="background:${l.swatch}"></span>
        <span>${l.name}</span>
        <strong>${d?"✓":h?"USAR":`$${l.price}`}</strong>
      `,f.addEventListener("click",()=>r(l.id,l.price,h)),c.appendChild(f)}Lc.appendChild(o)},t=()=>{Ai(tt);const e=yn(on);$t.setBikeLoadout(e,tt.bikeUpgrades[e.id],tt.cosmetics),Ye()};i("🎨 Pintura",jr,tt.cosmetics.paint,tt.cosmetics.ownedPaints,(e,n,s)=>{if($t.audio.unlock(),!s){if(tt.bank<n)return;tt.bank=Math.round((tt.bank-n)*100)/100,tt.cosmetics.ownedPaints.push(e)}tt.cosmetics.paint=e,$t.audio.playStuntBonus(),t()}),i("✨ Neón Inferior",ml,tt.cosmetics.neon,tt.cosmetics.ownedNeons,(e,n,s)=>{if($t.audio.unlock(),!s){if(tt.bank<n)return;tt.bank=Math.round((tt.bank-n)*100)/100,tt.cosmetics.ownedNeons.push(e)}tt.cosmetics.neon=e,$t.audio.playStuntBonus(),t()}),i("🪖 Casco y Chaleco",gl,tt.cosmetics.gear,tt.cosmetics.ownedGears,(e,n,s)=>{if($t.audio.unlock(),!s){if(tt.bank<n)return;tt.bank=Math.round((tt.bank-n)*100)/100,tt.cosmetics.ownedGears.push(e)}tt.cosmetics.gear=e,$t.audio.playStuntBonus(),t()})}function Jr(i){if(document.querySelectorAll(".tab-btn[data-tab]").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-tab")===i)}),document.querySelectorAll(".tab-panel").forEach(t=>{t.classList.toggle("active",t.id===`tab-${i}`)}),i==="dispatch"){on=tt.selectedBikeId;const t=yn(tt.selectedBikeId);$t.setBikeLoadout(t,tt.bikeUpgrades[t.id],tt.cosmetics)}}document.querySelectorAll(".tab-btn[data-tab]").forEach(i=>{i.addEventListener("click",()=>Jr(i.getAttribute("data-tab")))});hg.addEventListener("click",()=>{Ri(),Ye()});Sl.addEventListener("click",()=>{$t.audio.unlock(),$t.audio.toggleMute(),Ye()});dg.addEventListener("click",()=>{if(!window.confirm("¿Reiniciar tu plata, reputación, motos compradas y cosméticos?"))return;tt=Pr(),on=tt.selectedBikeId,Ai(tt);const i=yn(tt.selectedBikeId);$t.setBikeLoadout(i,tt.bikeUpgrades[i.id],tt.cosmetics),Ri(),Ye()});gg.addEventListener("click",()=>{ia.classList.add("hidden"),$t.returnToMenu(),Jr("dispatch"),na.classList.remove("hidden")});_g.addEventListener("click",()=>{ia.classList.add("hidden"),$t.returnToMenu(),on=tt.selectedBikeId,Jr("garage"),Ye(),na.classList.remove("hidden")});vg.addEventListener("click",()=>$t.setPaused(!1));xg.addEventListener("click",()=>{ns.classList.add("hidden"),ea.classList.add("hidden"),$t.returnToMenu(),Ye(),na.classList.remove("hidden")});const wl="ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches;wl&&document.body.classList.add("is-touch");let Tl=!1;function Qr(){if(!wl||Tl){Lr.classList.add("hidden");return}const i=window.innerHeight>window.innerWidth*1.05;Lr.classList.toggle("hidden",!i)}Mg.addEventListener("click",()=>{Tl=!0,Lr.classList.add("hidden")});window.addEventListener("resize",Qr);window.addEventListener("orientationchange",Qr);Qr();Sg.addEventListener("contextmenu",i=>i.preventDefault());const Ys=new Set;document.querySelectorAll("#touch-controls [data-hold]").forEach(i=>{const t=i.getAttribute("data-hold"),e=s=>{s.preventDefault(),$t.audio.unlock();try{i.setPointerCapture(s.pointerId)}catch{}i.classList.add("pressed"),Ys.add(t),$t.setVirtualKey(t,!0)},n=s=>{s.preventDefault(),i.classList.remove("pressed"),Ys.delete(t),$t.setVirtualKey(t,!1)};i.addEventListener("pointerdown",e),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("lostpointercapture",n)});const sa=(i,t)=>{const e=document.getElementById(i);if(!e)return;e.addEventListener("pointerdown",s=>{s.preventDefault(),e.classList.add("pressed"),t()});const n=()=>e.classList.remove("pressed");e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)};sa("t-horn",()=>$t.pressHorn());sa("t-cam",()=>$t.toggleCamera());sa("t-radio",()=>$t.cycleRadio());sa("t-pause",()=>$t.setPaused(!0));window.addEventListener("blur",()=>{for(const i of Ys)$t.setVirtualKey(i,!1);Ys.clear(),document.querySelectorAll("#touch-controls .pressed").forEach(i=>i.classList.remove("pressed"))});Ye();
