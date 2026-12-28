var Yh=Object.defineProperty;var Jh=(i,t,e)=>t in i?Yh(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var I=(i,t,e)=>Jh(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Co="172",Zh=0,oc=1,jh=2,kl=1,Kh=2,wn=3,Xn=0,Fe=1,fn=2,Hn=0,zi=1,Pa=2,cc=3,lc=4,Qh=5,ri=100,tu=101,eu=102,nu=103,iu=104,su=200,ru=201,au=202,ou=203,La=204,Ia=205,cu=206,lu=207,hu=208,uu=209,du=210,fu=211,pu=212,mu=213,gu=214,Da=0,Ua=1,Na=2,qi=3,Oa=4,Fa=5,Ba=6,ka=7,Po=0,vu=1,_u=2,Vn=0,xu=1,Mu=2,yu=3,zl=4,Su=5,bu=6,wu=7,Gl=300,$i=301,Yi=302,za=303,Ga=304,Ir=306,Wn=1e3,zn=1001,Ha=1002,ln=1003,Eu=1004,Os=1005,mn=1006,Wr=1007,li=1008,Cn=1009,Hl=1010,Vl=1011,Ss=1012,Lo=1013,hi=1014,En=1015,Cs=1016,Io=1017,Do=1018,Ji=1020,Wl=35902,Xl=1021,ql=1022,cn=1023,$l=1024,Yl=1025,Gi=1026,Zi=1027,Jl=1028,Uo=1029,Zl=1030,No=1031,Oo=1033,mr=33776,gr=33777,vr=33778,_r=33779,Va=35840,Wa=35841,Xa=35842,qa=35843,$a=36196,Ya=37492,Ja=37496,Za=37808,ja=37809,Ka=37810,Qa=37811,to=37812,eo=37813,no=37814,io=37815,so=37816,ro=37817,ao=37818,oo=37819,co=37820,lo=37821,xr=36492,ho=36494,uo=36495,jl=36283,fo=36284,po=36285,mo=36286,Au=3200,Tu=3201,Fo=0,Ru=1,kn="",ve="srgb",ji="srgb-linear",br="linear",ue="srgb",gi=7680,hc=519,Cu=512,Pu=513,Lu=514,Kl=515,Iu=516,Du=517,Uu=518,Nu=519,go=35044,uc="300 es",An=2e3,wr=2001;class ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dc=1234567;const gs=Math.PI/180,Ki=180/Math.PI;function gn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Bo(i,t){return(i%t+t)%t}function Ou(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Fu(i,t,e){return i!==t?(e-i)/(t-i):0}function vs(i,t,e){return(1-e)*i+e*t}function Bu(i,t,e,n){return vs(i,t,1-Math.exp(-e*n))}function ku(i,t=1){return t-Math.abs(Bo(i,t*2)-t)}function zu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Hu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Vu(i,t){return i+Math.random()*(t-i)}function Wu(i){return i*(.5-Math.random())}function Xu(i){i!==void 0&&(dc=i);let t=dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qu(i){return i*gs}function $u(i){return i*Ki}function Yu(i){return(i&i-1)===0&&i!==0}function Ju(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ju(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*u,o*l);break;case"YXY":i.set(c*u,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ne={DEG2RAD:gs,RAD2DEG:Ki,generateUUID:gn,clamp:Kt,euclideanModulo:Bo,mapLinear:Ou,inverseLerp:Fu,lerp:vs,damp:Bu,pingpong:ku,smoothstep:zu,smootherstep:Gu,randInt:Hu,randFloat:Vu,randFloatSpread:Wu,seededRandom:Xu,degToRad:qu,radToDeg:$u,isPowerOfTwo:Yu,ceilPowerOfTwo:Ju,floorPowerOfTwo:Zu,setQuaternionFromProperEuler:ju,normalize:le,denormalize:on};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,s,r,a,o,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],m=n[8],v=s[0],g=s[3],p=s[6],S=s[1],M=s[4],_=s[7],D=s[2],R=s[5],C=s[8];return r[0]=a*v+o*S+c*D,r[3]=a*g+o*M+c*R,r[6]=a*p+o*_+c*C,r[1]=l*v+h*S+d*D,r[4]=l*g+h*M+d*R,r[7]=l*p+h*_+d*C,r[2]=f*v+u*S+m*D,r[5]=f*g+u*M+m*R,r[8]=f*p+u*_+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,m=e*d+n*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=d*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Xr.makeScale(t,e)),this}rotate(t){return this.premultiply(Xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xr=new Jt;function Ql(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){const i=Er("canvas");return i.style.display="block",i}const fc={};function Ni(i){i in fc||(fc[i]=!0,console.warn(i))}function Qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function td(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ed(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const pc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nd(){const i={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?br:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ji]:{primaries:t,whitePoint:n,transfer:br,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ve},outputColorSpaceConfig:{drawingBufferColorSpace:ve}},[ve]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ve}}}),i}const re=nd();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vi;class id{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vi===void 0&&(vi=Er("canvas")),vi.width=t.width,vi.height=t.height;const n=vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Er("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Tn(e[n]/255)*255):e[n]=Tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sd=0;class th{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qr(s[a].image)):r.push(qr(s[a]))}else r=qr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?id.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rd=0;class Ge extends ts{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=zn,s=zn,r=mn,a=li,o=cn,c=Cn,l=Ge.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=gn(),this.name="",this.source=new th(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wn:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wn:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=Gl;Ge.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(u+1)/2,D=(p+1)/2,R=(h+f)/4,C=(d+v)/4,L=(m+g)/4;return M>_&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=C/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=C/r,s=L/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(d-v)/S,this.z=(f-h)/S,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ad extends ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new th(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends ad{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class eh extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class od extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ps{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],u=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(d!==v||c!==f||l!==u||h!==m){let g=1-o;const p=c*f+l*u+h*m+d*v,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const D=Math.sqrt(M),R=Math.atan2(D,p*S);g=Math.sin(g*R)/D,o=Math.sin(o*R)/D}const _=o*S;if(c=c*g+f*_,l=l*g+u*_,h=h*g+m*_,d=d*g+v*_,g===1-o){const D=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=D,l*=D,h*=D,d*=D}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],f=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*d+c*u-l*f,t[e+1]=c*m+h*f+l*d-o*u,t[e+2]=l*m+h*u+o*f-c*d,t[e+3]=h*m-o*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),f=c(n/2),u=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d+f*u*m;break;case"YZX":this._x=f*h*d+l*u*m,this._y=l*u*d+f*h*m,this._z=l*h*m-f*u*d,this._w=l*h*d-f*u*m;break;case"XZY":this._x=f*h*d-l*u*m,this._y=l*u*d-f*h*m,this._z=l*h*m+f*u*d,this._w=l*h*d+f*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $r.copy(this).projectOnVector(t),this.sub($r)}reflect(t){return this.sub($r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $r=new U,gc=new Ps;class Ls{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(t.matrixWorld),this.union(Fs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(is),Bs.subVectors(this.max,is),_i.subVectors(t.a,is),xi.subVectors(t.b,is),Mi.subVectors(t.c,is),In.subVectors(xi,_i),Dn.subVectors(Mi,xi),Jn.subVectors(_i,Mi);let e=[0,-In.z,In.y,0,-Dn.z,Dn.y,0,-Jn.z,Jn.y,In.z,0,-In.x,Dn.z,0,-Dn.x,Jn.z,0,-Jn.x,-In.y,In.x,0,-Dn.y,Dn.x,0,-Jn.y,Jn.x,0];return!Yr(e,_i,xi,Mi,Bs)||(e=[1,0,0,0,1,0,0,0,1],!Yr(e,_i,xi,Mi,Bs))?!1:(ks.crossVectors(In,Dn),e=[ks.x,ks.y,ks.z],Yr(e,_i,xi,Mi,Bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const xn=[new U,new U,new U,new U,new U,new U,new U,new U],sn=new U,Fs=new Ls,_i=new U,xi=new U,Mi=new U,In=new U,Dn=new U,Jn=new U,is=new U,Bs=new U,ks=new U,Zn=new U;function Yr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zn.fromArray(i,r);const o=s.x*Math.abs(Zn.x)+s.y*Math.abs(Zn.y)+s.z*Math.abs(Zn.z),c=t.dot(Zn),l=e.dot(Zn),h=n.dot(Zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const cd=new Ls,ss=new U,Jr=new U;class Is{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ss.subVectors(t,this.center);const e=ss.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ss.copy(t.center).add(Jr)),this.expandByPoint(ss.copy(t.center).sub(Jr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new U,Zr=new U,zs=new U,Un=new U,jr=new U,Gs=new U,Kr=new U;class ko{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zr.copy(t).add(e).multiplyScalar(.5),zs.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(Zr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(zs),o=Un.dot(this.direction),c=-Un.dot(zs),l=Un.lengthSq(),h=Math.abs(1-a*a);let d,f,u,m;if(h>0)if(d=a*c-o,f=a*o-c,m=r*h,d>=0)if(f>=-m)if(f<=m){const v=1/h;d*=v,f*=v,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Zr).addScaledVector(zs,f),u}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,s,r){jr.subVectors(e,t),Gs.subVectors(n,t),Kr.crossVectors(jr,Gs);let a=this.direction.dot(Kr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,t);const c=o*this.direction.dot(Gs.crossVectors(Un,Gs));if(c<0)return null;const l=o*this.direction.dot(jr.cross(Un));if(l<0||c+l>a)return null;const h=-o*Un.dot(Kr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,s,r,a,o,c,l,h,d,f,u,m,v,g){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,f,u,m,v,g)}set(t,e,n,s,r,a,o,c,l,h,d,f,u,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/yi.setFromMatrixColumn(t,0).length(),r=1/yi.setFromMatrixColumn(t,1).length(),a=1/yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,u=a*d,m=o*h,v=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+m*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=m+u*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,m=l*h,v=l*d;e[0]=f+v*o,e[4]=m*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,m=l*h,v=l*d;e[0]=f-v*o,e[4]=-a*d,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,u=a*d,m=o*h,v=o*d;e[0]=c*h,e[4]=m*l-u,e[8]=f*l+v,e[1]=c*d,e[5]=v*l+f,e[9]=u*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,u=a*l,m=o*c,v=o*l;e[0]=c*h,e[4]=v-f*d,e[8]=m*d+u,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*d+m,e[10]=f-v*d}else if(t.order==="XZY"){const f=a*c,u=a*l,m=o*c,v=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+v,e[5]=a*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=o*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ld,t,hd)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Nn.crossVectors(n,qe),Nn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Nn.crossVectors(n,qe)),Nn.normalize(),Hs.crossVectors(qe,Nn),s[0]=Nn.x,s[4]=Hs.x,s[8]=qe.x,s[1]=Nn.y,s[5]=Hs.y,s[9]=qe.y,s[2]=Nn.z,s[6]=Hs.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],m=n[2],v=n[6],g=n[10],p=n[14],S=n[3],M=n[7],_=n[11],D=n[15],R=s[0],C=s[4],L=s[8],b=s[12],x=s[1],P=s[5],G=s[9],k=s[13],q=s[2],J=s[6],B=s[10],X=s[14],z=s[3],et=s[7],ft=s[11],mt=s[15];return r[0]=a*R+o*x+c*q+l*z,r[4]=a*C+o*P+c*J+l*et,r[8]=a*L+o*G+c*B+l*ft,r[12]=a*b+o*k+c*X+l*mt,r[1]=h*R+d*x+f*q+u*z,r[5]=h*C+d*P+f*J+u*et,r[9]=h*L+d*G+f*B+u*ft,r[13]=h*b+d*k+f*X+u*mt,r[2]=m*R+v*x+g*q+p*z,r[6]=m*C+v*P+g*J+p*et,r[10]=m*L+v*G+g*B+p*ft,r[14]=m*b+v*k+g*X+p*mt,r[3]=S*R+M*x+_*q+D*z,r[7]=S*C+M*P+_*J+D*et,r[11]=S*L+M*G+_*B+D*ft,r[15]=S*b+M*k+_*X+D*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*d-s*l*d-r*o*f+n*l*f+s*o*u-n*c*u)+v*(+e*c*u-e*l*f+r*a*f-s*a*u+s*l*h-r*c*h)+g*(+e*l*d-e*o*u-r*a*d+n*a*u+r*o*h-n*l*h)+p*(-s*o*h-e*c*d+e*o*f+s*a*d-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],v=t[13],g=t[14],p=t[15],S=d*g*l-v*f*l+v*c*u-o*g*u-d*c*p+o*f*p,M=m*f*l-h*g*l-m*c*u+a*g*u+h*c*p-a*f*p,_=h*v*l-m*d*l+m*o*u-a*v*u-h*o*p+a*d*p,D=m*d*c-h*v*c-m*o*f+a*v*f+h*o*g-a*d*g,R=e*S+n*M+s*_+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=S*C,t[1]=(v*f*r-d*g*r-v*s*u+n*g*u+d*s*p-n*f*p)*C,t[2]=(o*g*r-v*c*r+v*s*l-n*g*l-o*s*p+n*c*p)*C,t[3]=(d*c*r-o*f*r-d*s*l+n*f*l+o*s*u-n*c*u)*C,t[4]=M*C,t[5]=(h*g*r-m*f*r+m*s*u-e*g*u-h*s*p+e*f*p)*C,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*C,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*u+e*c*u)*C,t[8]=_*C,t[9]=(m*d*r-h*v*r-m*n*u+e*v*u+h*n*p-e*d*p)*C,t[10]=(a*v*r-m*o*r+m*n*l-e*v*l-a*n*p+e*o*p)*C,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*u-e*o*u)*C,t[12]=D*C,t[13]=(h*v*s-m*d*s+m*n*f-e*v*f-h*n*g+e*d*g)*C,t[14]=(m*o*s-a*v*s-m*n*c+e*v*c+a*n*g-e*o*g)*C,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*f+e*o*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,m=r*d,v=a*h,g=a*d,p=o*d,S=c*l,M=c*h,_=c*d,D=n.x,R=n.y,C=n.z;return s[0]=(1-(v+p))*D,s[1]=(u+_)*D,s[2]=(m-M)*D,s[3]=0,s[4]=(u-_)*R,s[5]=(1-(f+p))*R,s[6]=(g+S)*R,s[7]=0,s[8]=(m+M)*C,s[9]=(g-S)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=yi.set(s[0],s[1],s[2]).length();const a=yi.set(s[4],s[5],s[6]).length(),o=yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);const l=1/r,h=1/a,d=1/o;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=d,rn.elements[9]*=d,rn.elements[10]*=d,e.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=An){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let u,m;if(o===An)u=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===wr)u=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*l,u=(n+s)*h;let m,v;if(o===An)m=(a+r)*d,v=-2*d;else if(o===wr)m=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const yi=new U,rn=new pe,ld=new U(0,0,0),hd=new U(1,1,1),Nn=new U,Hs=new U,qe=new U,vc=new pe,_c=new Ps;class hn{constructor(t=0,e=0,n=0,s=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _c.setFromEuler(this),this.setFromQuaternion(_c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class nh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ud=0;const xc=new U,Si=new Ps,yn=new pe,Vs=new U,rs=new U,dd=new U,fd=new Ps,Mc=new U(1,0,0),yc=new U(0,1,0),Sc=new U(0,0,1),bc={type:"added"},pd={type:"removed"},bi={type:"childadded",child:null},Qr={type:"childremoved",child:null};class Me extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new U,e=new hn,n=new Ps,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Jt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.multiply(Si),this}rotateOnWorldAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.premultiply(Si),this}rotateX(t){return this.rotateOnAxis(Mc,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(Sc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mc,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(Sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(rs,Vs,this.up):yn.lookAt(Vs,rs,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),Si.setFromRotationMatrix(yn),this.quaternion.premultiply(Si.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bc),bi.child=t,this.dispatchEvent(bi),bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bc),bi.child=t,this.dispatchEvent(bi),bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new U(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new U,Sn=new U,ta=new U,bn=new U,wi=new U,Ei=new U,wc=new U,ea=new U,na=new U,ia=new U,sa=new de,ra=new de,aa=new de;class Qe{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Sn.subVectors(n,e),ta.subVectors(t,e);const a=an.dot(an),o=an.dot(Sn),c=an.dot(ta),l=Sn.dot(Sn),h=Sn.dot(ta),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bn.x),c.addScaledVector(a,bn.y),c.addScaledVector(o,bn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return sa.setScalar(0),ra.setScalar(0),aa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sa,r.x),a.addScaledVector(ra,r.y),a.addScaledVector(aa,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Sn.subVectors(t,e),an.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),an.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;wi.subVectors(s,n),Ei.subVectors(r,n),ea.subVectors(t,n);const c=wi.dot(ea),l=Ei.dot(ea);if(c<=0&&l<=0)return e.copy(n);na.subVectors(t,s);const h=wi.dot(na),d=Ei.dot(na);if(h>=0&&d<=h)return e.copy(s);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(wi,a);ia.subVectors(t,r);const u=wi.dot(ia),m=Ei.dot(ia);if(m>=0&&u<=m)return e.copy(r);const v=u*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ei,o);const g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return wc.subVectors(r,s),o=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(wc,o);const p=1/(g+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(wi,a).addScaledVector(Ei,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=Bo(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=oa(a,r,t+1/3),this.g=oa(a,r,t),this.b=oa(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=ih[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return re.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Kt(Ue.r*255,0,255))*65536+Math.round(Kt(Ue.g*255,0,255))*256+Math.round(Kt(Ue.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ue.copy(this),e);const n=Ue.r,s=Ue.g,r=Ue.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=ve){re.fromWorkingColorSpace(Ue.copy(this),t);const e=Ue.r,n=Ue.g,s=Ue.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Ws);const n=vs(On.h,Ws.h,e),s=vs(On.s,Ws.s,e),r=vs(On.l,Ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ue=new Vt;Vt.NAMES=ih;let md=0;class Ln extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=zi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Ia,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Ia&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class pt extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new U,Xs=new ht;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=go,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xs.fromBufferAttribute(this,e),Xs.applyMatrix3(t),this.setXY(e,Xs.x,Xs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==go&&(t.usage=this.usage),t}}class sh extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rh extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let gd=0;const je=new pe,ca=new Me,Ai=new U,$e=new Ls,as=new Ls,Ce=new U;class Ae extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ql(t)?rh:sh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return je.makeRotationFromQuaternion(t),this.applyMatrix4(je),this}rotateX(t){return je.makeRotationX(t),this.applyMatrix4(je),this}rotateY(t){return je.makeRotationY(t),this.applyMatrix4(je),this}rotateZ(t){return je.makeRotationZ(t),this.applyMatrix4(je),this}translate(t,e,n){return je.makeTranslation(t,e,n),this.applyMatrix4(je),this}scale(t,e,n){return je.makeScale(t,e,n),this.applyMatrix4(je),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];as.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors($e.min,as.min),$e.expandByPoint(Ce),Ce.addVectors($e.max,as.max),$e.expandByPoint(Ce)):($e.expandByPoint(as.min),$e.expandByPoint(as.max))}$e.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ce.fromBufferAttribute(o,l),c&&(Ai.fromBufferAttribute(t,l),Ce.add(Ai)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new U,c[L]=new U;const l=new U,h=new U,d=new U,f=new ht,u=new ht,m=new ht,v=new U,g=new U;function p(L,b,x){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,x),f.fromBufferAttribute(r,L),u.fromBufferAttribute(r,b),m.fromBufferAttribute(r,x),h.sub(l),d.sub(l),u.sub(f),m.sub(f);const P=1/(u.x*m.y-m.x*u.y);isFinite(P)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(d,-u.y).multiplyScalar(P),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(P),o[L].add(v),o[b].add(v),o[x].add(v),c[L].add(g),c[b].add(g),c[x].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,b=S.length;L<b;++L){const x=S[L],P=x.start,G=x.count;for(let k=P,q=P+G;k<q;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const M=new U,_=new U,D=new U,R=new U;function C(L){D.fromBufferAttribute(s,L),R.copy(D);const b=o[L];M.copy(b),M.sub(D.multiplyScalar(D.dot(b))).normalize(),_.crossVectors(R,b);const P=_.dot(c[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,P)}for(let L=0,b=S.length;L<b;++L){const x=S[L],P=x.start,G=x.count;for(let k=P,q=P+G;k<q;k+=3)C(t.getX(k+0)),C(t.getX(k+1)),C(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,d=new U;if(t)for(let f=0,u=t.count;f<u;f+=3){const m=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h);let u=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?u=c[v]*o.data.stride+o.offset:u=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[u++]}return new Ye(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ec=new pe,jn=new ko,qs=new Is,Ac=new U,$s=new U,Ys=new U,Js=new U,la=new U,Zs=new U,Tc=new U,js=new U;class T extends Me{constructor(t=new Ae,e=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Zs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(la.fromBufferAttribute(d,t),a?Zs.addScaledVector(la,h):Zs.addScaledVector(la.sub(e),h))}e.add(Zs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(qs.containsPoint(jn.origin)===!1&&(jn.intersectSphere(qs,Ac)===null||jn.origin.distanceToSquared(Ac)>(t.far-t.near)**2))&&(Ec.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Ec),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),M=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let _=S,D=M;_<D;_+=3){const R=o.getX(_),C=o.getX(_+1),L=o.getX(_+2);s=Ks(this,p,t,n,l,h,d,R,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const S=o.getX(g),M=o.getX(g+1),_=o.getX(g+2);s=Ks(this,a,t,n,l,h,d,S,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=a[g.materialIndex],S=Math.max(g.start,u.start),M=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let _=S,D=M;_<D;_+=3){const R=_,C=_+1,L=_+2;s=Ks(this,p,t,n,l,h,d,R,C,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let g=m,p=v;g<p;g+=3){const S=g,M=g+1,_=g+2;s=Ks(this,a,t,n,l,h,d,S,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function vd(i,t,e,n,s,r,a,o){let c;if(t.side===Fe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Xn,o),c===null)return null;js.copy(o),js.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(js);return l<e.near||l>e.far?null:{distance:l,point:js.clone(),object:i}}function Ks(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,$s),i.getVertexPosition(c,Ys),i.getVertexPosition(l,Js);const h=vd(i,t,e,n,$s,Ys,Js,Tc);if(h){const d=new U;Qe.getBarycoord(Tc,$s,Ys,Js,d),s&&(h.uv=Qe.getInterpolatedAttribute(s,o,c,l,d,new ht)),r&&(h.uv1=Qe.getInterpolatedAttribute(r,o,c,l,d,new ht)),a&&(h.normal=Qe.getInterpolatedAttribute(a,o,c,l,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new U,materialIndex:0};Qe.getNormal($s,Ys,Js,f.normal),h.face=f,h.barycoord=d}return h}class tt extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let f=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function m(v,g,p,S,M,_,D,R,C,L,b){const x=_/C,P=D/L,G=_/2,k=D/2,q=R/2,J=C+1,B=L+1;let X=0,z=0;const et=new U;for(let ft=0;ft<B;ft++){const mt=ft*P-k;for(let Nt=0;Nt<J;Nt++){const Qt=Nt*x-G;et[v]=Qt*S,et[g]=mt*M,et[p]=q,l.push(et.x,et.y,et.z),et[v]=0,et[g]=0,et[p]=R>0?1:-1,h.push(et.x,et.y,et.z),d.push(Nt/C),d.push(1-ft/L),X+=1}}for(let ft=0;ft<L;ft++)for(let mt=0;mt<C;mt++){const Nt=f+mt+J*ft,Qt=f+mt+J*(ft+1),Y=f+(mt+1)+J*(ft+1),ct=f+(mt+1)+J*ft;c.push(Nt,Qt,ct),c.push(Qt,Y,ct),z+=6}o.addGroup(u,z,b),u+=z,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=Qi(i[e]);for(const s in n)t[s]=n[s]}return t}function _d(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ah(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const xd={clone:Qi,merge:ze};var Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qn extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class oh extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=An}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new U,Rc=new ht,Cc=new ht;class We extends oh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ki*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,Rc,Cc),e.subVectors(Cc,Rc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ti=-90,Ri=1;class Sd extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new We(Ti,Ri,t,e);s.layers=this.layers,this.add(s);const r=new We(Ti,Ri,t,e);r.layers=this.layers,this.add(r);const a=new We(Ti,Ri,t,e);a.layers=this.layers,this.add(a);const o=new We(Ti,Ri,t,e);o.layers=this.layers,this.add(o);const c=new We(Ti,Ri,t,e);c.layers=this.layers,this.add(c);const l=new We(Ti,Ri,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ch extends Ge{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bd extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ch(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tt(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Hn});r.uniforms.tEquirect.value=e;const a=new T(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=mn),new Sd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class ai{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new ai(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class lh extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class wd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=go,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new U;class Ar{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=on(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=on(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=on(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=on(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class hh extends Ln{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ci;const os=new U,Pi=new U,Li=new U,Ii=new ht,cs=new ht,uh=new pe,Qs=new U,ls=new U,tr=new U,Pc=new ht,ha=new ht,Lc=new ht;class Ed extends Me{constructor(t=new hh){if(super(),this.isSprite=!0,this.type="Sprite",Ci===void 0){Ci=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wd(e,5);Ci.setIndex([0,1,2,0,2,3]),Ci.setAttribute("position",new Ar(n,3,0,!1)),Ci.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=Ci,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pi.setFromMatrixScale(this.matrixWorld),uh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Li.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pi.multiplyScalar(-Li.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;er(Qs.set(-.5,-.5,0),Li,a,Pi,s,r),er(ls.set(.5,-.5,0),Li,a,Pi,s,r),er(tr.set(.5,.5,0),Li,a,Pi,s,r),Pc.set(0,0),ha.set(1,0),Lc.set(1,1);let o=t.ray.intersectTriangle(Qs,ls,tr,!1,os);if(o===null&&(er(ls.set(-.5,.5,0),Li,a,Pi,s,r),ha.set(0,1),o=t.ray.intersectTriangle(Qs,tr,ls,!1,os),o===null))return;const c=t.ray.origin.distanceTo(os);c<t.near||c>t.far||e.push({distance:c,point:os.clone(),uv:Qe.getInterpolation(os,Qs,ls,tr,Pc,ha,Lc,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function er(i,t,e,n,s,r){Ii.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(cs.x=r*Ii.x-s*Ii.y,cs.y=s*Ii.x+r*Ii.y):cs.copy(Ii),i.copy(t),i.x+=cs.x,i.y+=cs.y,i.applyMatrix4(uh)}const ua=new U,Ad=new U,Td=new Jt;class ii{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ua.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Td.getNormalMatrix(t),s=this.coplanarPoint(ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Kn=new Is,nr=new U;class zo{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],u=s[8],m=s[9],v=s[10],g=s[11],p=s[12],S=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,g-u,_-p).normalize(),n[1].setComponents(c+r,f+l,g+u,_+p).normalize(),n[2].setComponents(c+a,f+h,g+m,_+S).normalize(),n[3].setComponents(c-a,f-h,g-m,_-S).normalize(),n[4].setComponents(c-o,f-d,g-v,_-M).normalize(),e===An)n[5].setComponents(c+o,f+d,g+v,_+M).normalize();else if(e===wr)n[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){return Kn.center.set(0,0,0),Kn.radius=.7071067811865476,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class dh extends Ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Tr=new U,Rr=new U,Ic=new pe,hs=new ko,ir=new Is,da=new U,Dc=new U;class Rd extends Me{constructor(t=new Ae,e=new dh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Tr.fromBufferAttribute(e,s-1),Rr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Tr.distanceTo(Rr);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,t.ray.intersectsSphere(ir)===!1)return;Ic.copy(s).invert(),hs.copy(t.ray).applyMatrix4(Ic);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=u,g=m-1;v<g;v+=l){const p=h.getX(v),S=h.getX(v+1),M=sr(this,t,hs,c,p,S);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(m-1),g=h.getX(u),p=sr(this,t,hs,c,v,g);p&&e.push(p)}}else{const u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=u,g=m-1;v<g;v+=l){const p=sr(this,t,hs,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=sr(this,t,hs,c,m-1,u);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Tr.fromBufferAttribute(a,s),Rr.fromBufferAttribute(a,r),e.distanceSqToSegment(Tr,Rr,da,Dc)>n)return;da.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(da);if(!(c<t.near||c>t.far))return{distance:c,point:Dc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Uc=new U,Nc=new U;class Cd extends Rd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Uc.fromBufferAttribute(e,s),Nc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uc.distanceTo(Nc);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fh extends Ln{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Oc=new pe,vo=new ko,rr=new Is,ar=new U;class Pd extends Me{constructor(t=new Ae,e=new fh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),rr.radius+=r,t.ray.intersectsSphere(rr)===!1)return;Oc.copy(s).invert(),vo.copy(t.ray).applyMatrix4(Oc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let m=f,v=u;m<v;m++){const g=l.getX(m);ar.fromBufferAttribute(d,g),Fc(ar,g,c,s,t,e,this)}}else{const f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let m=f,v=u;m<v;m++)ar.fromBufferAttribute(d,m),Fc(ar,m,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Fc(i,t,e,n,s,r,a){const o=vo.distanceSqToPoint(i);if(o<e){const c=new U;vo.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class kt extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Oe extends Ge{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ph extends Ge{constructor(t,e,n,s,r,a,o,c,l,h=Gi){if(h!==Gi&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=hi),n===void 0&&h===Zi&&(n=Ji),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ht:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],r=[],a=[],o=new U,c=new pe;for(let u=0;u<=t;u++){const m=u/t;s[u]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Kt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Kt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Go extends vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ld extends Go{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ho(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const or=new U,fa=new Ho,pa=new Ho,ma=new Ho;class Id extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(or.subVectors(s[0],s[1]).add(s[0]),l=or);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(or.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=or),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),fa.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,m,v,g),pa.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,m,v,g),ma.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),pa.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),ma.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(fa.calc(c),pa.calc(c),ma.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Dd(i,t){const e=1-i;return e*e*t}function Ud(i,t){return 2*(1-i)*i*t}function Nd(i,t){return i*i*t}function _s(i,t,e,n){return Dd(i,t)+Ud(i,e)+Nd(i,n)}function Od(i,t){const e=1-i;return e*e*e*t}function Fd(i,t){const e=1-i;return 3*e*e*i*t}function Bd(i,t){return 3*(1-i)*i*i*t}function kd(i,t){return i*i*i*t}function xs(i,t,e,n,s){return Od(i,t)+Fd(i,e)+Bd(i,n)+kd(i,s)}class mh extends vn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xs(t,s.x,r.x,a.x,o.x),xs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class zd extends vn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xs(t,s.x,r.x,a.x,o.x),xs(t,s.y,r.y,a.y,o.y),xs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gh extends vn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gd extends vn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vh extends vn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_s(t,s.x,r.x,a.x),_s(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hd extends vn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_s(t,s.x,r.x,a.x),_s(t,s.y,r.y,a.y),_s(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _h extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Bc(o,c.x,l.x,h.x,d.x),Bc(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var _o=Object.freeze({__proto__:null,ArcCurve:Ld,CatmullRomCurve3:Id,CubicBezierCurve:mh,CubicBezierCurve3:zd,EllipseCurve:Go,LineCurve:gh,LineCurve3:Gd,QuadraticBezierCurve:vh,QuadraticBezierCurve3:Hd,SplineCurve:_h});class Vd extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new _o[s.type]().fromJSON(s))}return this}}class xo extends Vd{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new gh(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new vh(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new mh(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _h(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new Go(t,e,n,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Vo extends Ae{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,d=new U,f=new ht,u=new U,m=new U,v=new U;let g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,u.x=p*1,u.y=-g,u.z=p*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(m)}for(let S=0;S<=e;S++){const M=n+S*h*s,_=Math.sin(M),D=Math.cos(M);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*_,d.y=t[R].y,d.z=t[R].x*D,a.push(d.x,d.y,d.z),f.x=S/e,f.y=R/(t.length-1),o.push(f.x,f.y);const C=c[3*R+0]*_,L=c[3*R+1],b=c[3*R+0]*D;l.push(C,L,b)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const _=M+S*t.length,D=_,R=_+t.length,C=_+t.length+1,L=_+1;r.push(D,R,L),r.push(C,L,R)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vo(t.points,t.segments,t.phiStart,t.phiLength)}}class te extends Vo{constructor(t=1,e=1,n=4,s=8){const r=new xo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new te(t.radius,t.length,t.capSegments,t.radialSegments)}}class Gn extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new U,h=new ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ht extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],u=[];let m=0;const v=[],g=n/2;let p=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(u,2));function S(){const _=new U,D=new U;let R=0;const C=(e-t)/n;for(let L=0;L<=r;L++){const b=[],x=L/r,P=x*(e-t)+t;for(let G=0;G<=s;G++){const k=G/s,q=k*c+o,J=Math.sin(q),B=Math.cos(q);D.x=P*J,D.y=-x*n+g,D.z=P*B,d.push(D.x,D.y,D.z),_.set(J,C,B).normalize(),f.push(_.x,_.y,_.z),u.push(k,1-x),b.push(m++)}v.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){const x=v[b][L],P=v[b+1][L],G=v[b+1][L+1],k=v[b][L+1];(t>0||b!==0)&&(h.push(x,P,k),R+=3),(e>0||b!==r-1)&&(h.push(P,G,k),R+=3)}l.addGroup(p,R,0),p+=R}function M(_){const D=m,R=new ht,C=new U;let L=0;const b=_===!0?t:e,x=_===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,g*x,0),f.push(0,x,0),u.push(.5,.5),m++;const P=m;for(let G=0;G<=s;G++){const q=G/s*c+o,J=Math.cos(q),B=Math.sin(q);C.x=b*B,C.y=g*x,C.z=b*J,d.push(C.x,C.y,C.z),f.push(0,x,0),R.x=J*.5+.5,R.y=B*.5*x+.5,u.push(R.x,R.y),m++}for(let G=0;G<s;G++){const k=D+G,q=P+G;_===!0?h.push(q,q+1,k):h.push(q+1,q,k),L+=3}l.addGroup(p,L,_===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rn extends Ht{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Rn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dr extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const M=new U,_=new U,D=new U;for(let R=0;R<e.length;R+=3)u(e[R+0],M),u(e[R+1],_),u(e[R+2],D),c(M,_,D,S)}function c(S,M,_,D){const R=D+1,C=[];for(let L=0;L<=R;L++){C[L]=[];const b=S.clone().lerp(_,L/R),x=M.clone().lerp(_,L/R),P=R-L;for(let G=0;G<=P;G++)G===0&&L===R?C[L][G]=b:C[L][G]=b.clone().lerp(x,G/P)}for(let L=0;L<R;L++)for(let b=0;b<2*(R-L)-1;b++){const x=Math.floor(b/2);b%2===0?(f(C[L][x+1]),f(C[L+1][x]),f(C[L][x])):(f(C[L][x+1]),f(C[L+1][x+1]),f(C[L+1][x]))}}function l(S){const M=new U;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(S),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const S=new U;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];const _=g(S)/2/Math.PI+.5,D=p(S)/Math.PI+.5;a.push(_,1-D)}m(),d()}function d(){for(let S=0;S<a.length;S+=6){const M=a[S+0],_=a[S+2],D=a[S+4],R=Math.max(M,_,D),C=Math.min(M,_,D);R>.9&&C<.1&&(M<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),D<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function u(S,M){const _=S*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function m(){const S=new U,M=new U,_=new U,D=new U,R=new ht,C=new ht,L=new ht;for(let b=0,x=0;b<r.length;b+=9,x+=6){S.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),R.set(a[x+0],a[x+1]),C.set(a[x+2],a[x+3]),L.set(a[x+4],a[x+5]),D.copy(S).add(M).add(_).divideScalar(3);const P=g(D);v(R,x+0,S,P),v(C,x+2,M,P),v(L,x+4,_,P)}}function v(S,M,_,D){D<0&&S.x===1&&(a[M]=S.x-1),_.x===0&&_.z===0&&(a[M]=D/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.vertices,t.indices,t.radius,t.details)}}class Wo extends Dr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wo(t.radius,t.detail)}}class Xo extends xo{constructor(t){super(t),this.uuid=gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new xo().fromJSON(s))}return this}}const Wd={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=xh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,f,u;if(n&&(r=Jd(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)d=i[m],f=i[m+1],d<o&&(o=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);u=Math.max(l-o,h-c),u=u!==0?32767/u:0}return bs(r,a,e,o,c,u,0),a}};function xh(i,t,e,n,s){let r,a;if(s===of(i,t,e,n)>0)for(r=t;r<e;r+=n)a=kc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=kc(r,i[r],i[r+1],a);return a&&Ur(a,a.next)&&(Es(a),a=a.next),a}function di(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ur(e,e.next)||ye(e.prev,e,e.next)===0)){if(Es(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tf(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?qd(i,n,s,r):Xd(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Es(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=$d(di(i),t,e),bs(i,t,e,n,s,r,2)):a===2&&Yd(i,t,e,n,s,r):bs(di(i),t,e,n,s,r,1);break}}}function Xd(i){const t=i.prev,e=i,n=i.next;if(ye(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,u=o>c?o>l?o:l:c>l?c:l;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&Fi(s,o,r,c,a,l,m.x,m.y)&&ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qd(i,t,e,n){const s=i.prev,r=i,a=i.next;if(ye(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,f=a.y,u=o<c?o<l?o:l:c<l?c:l,m=h<d?h<f?h:f:d<f?d:f,v=o>c?o>l?o:l:c>l?c:l,g=h>d?h>f?h:f:d>f?d:f,p=Mo(u,m,t,e,n),S=Mo(v,g,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=p&&_&&_.z<=S;){if(M.x>=u&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Fi(o,h,c,d,l,f,M.x,M.y)&&ye(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=u&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Fi(o,h,c,d,l,f,_.x,_.y)&&ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=v&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Fi(o,h,c,d,l,f,M.x,M.y)&&ye(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=S;){if(_.x>=u&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Fi(o,h,c,d,l,f,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function $d(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Ur(s,r)&&Mh(s,n,n.next,r)&&ws(s,r)&&ws(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Es(n),Es(n.next),n=i=r),n=n.next}while(n!==i);return di(n)}function Yd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sf(a,o)){let c=yh(a,o);a=di(a,a.next),c=di(c,c.next),bs(a,t,e,n,s,r,0),bs(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Jd(i,t,e,n){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=xh(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(nf(l));for(s.sort(Zd),r=0;r<s.length;r++)e=jd(s[r],e);return e}function Zd(i,t){return i.x-t.x}function jd(i,t){const e=Kd(i,t);if(!e)return t;const n=yh(e,i);return di(n,n.next),di(e,e.next)}function Kd(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Fi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),ws(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Qd(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function Qd(i,t){return ye(i.prev,i,t.prev)<0&&ye(t.next,i,i.next)<0}function tf(i,t,e,n){let s=i;do s.z===0&&(s.z=Mo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ef(s)}function ef(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Mo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function nf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function sf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rf(i,t)&&(ws(i,t)&&ws(t,i)&&af(i,t)&&(ye(i.prev,i,t.prev)||ye(i,t.prev,t))||Ur(i,t)&&ye(i.prev,i,i.next)>0&&ye(t.prev,t,t.next)>0)}function ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ur(i,t){return i.x===t.x&&i.y===t.y}function Mh(i,t,e,n){const s=lr(ye(i,t,e)),r=lr(ye(i,t,n)),a=lr(ye(e,n,i)),o=lr(ye(e,n,t));return!!(s!==r&&a!==o||s===0&&cr(i,e,t)||r===0&&cr(i,n,t)||a===0&&cr(e,i,n)||o===0&&cr(e,t,n))}function cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function lr(i){return i>0?1:i<0?-1:0}function rf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Mh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ws(i,t){return ye(i.prev,i,i.next)<0?ye(i,t,i.next)>=0&&ye(i,i.prev,t)>=0:ye(i,t,i.prev)<0||ye(i,i.next,t)<0}function af(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yh(i,t){const e=new yo(i.i,i.x,i.y),n=new yo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kc(i,t,e,n){const s=new yo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Es(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function of(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ms{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ms.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];zc(t),Gc(n,t);let a=t.length;e.forEach(zc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Gc(n,e[c]);const o=Wd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function zc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Nr extends Ae{constructor(t=new Xo([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:cf;let M,_=!1,D,R,C,L;p&&(M=p.getSpacedPoints(h),_=!0,f=!1,D=p.computeFrenetFrames(h,!1),R=new U,C=new U,L=new U),f||(g=0,u=0,m=0,v=0);const b=o.extractPoints(l);let x=b.shape;const P=b.holes;if(!Ms.isClockWise(x)){x=x.reverse();for(let Z=0,st=P.length;Z<st;Z++){const A=P[Z];Ms.isClockWise(A)&&(P[Z]=A.reverse())}}const k=Ms.triangulateShape(x,P),q=x;for(let Z=0,st=P.length;Z<st;Z++){const A=P[Z];x=x.concat(A)}function J(Z,st,A){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(st,A)}const B=x.length,X=k.length;function z(Z,st,A){let Et,rt,yt;const dt=Z.x-st.x,Gt=Z.y-st.y,St=A.x-Z.x,E=A.y-Z.y,y=dt*dt+Gt*Gt,H=dt*E-Gt*St;if(Math.abs(H)>Number.EPSILON){const j=Math.sqrt(y),nt=Math.sqrt(St*St+E*E),K=st.x-Gt/j,Dt=st.y+dt/j,_t=A.x-E/nt,Tt=A.y+St/nt,ee=((_t-K)*E-(Tt-Dt)*St)/(dt*E-Gt*St);Et=K+dt*ee-Z.x,rt=Dt+Gt*ee-Z.y;const ut=Et*Et+rt*rt;if(ut<=2)return new ht(Et,rt);yt=Math.sqrt(ut/2)}else{let j=!1;dt>Number.EPSILON?St>Number.EPSILON&&(j=!0):dt<-Number.EPSILON?St<-Number.EPSILON&&(j=!0):Math.sign(Gt)===Math.sign(E)&&(j=!0),j?(Et=-Gt,rt=dt,yt=Math.sqrt(y)):(Et=dt,rt=Gt,yt=Math.sqrt(y/2))}return new ht(Et/yt,rt/yt)}const et=[];for(let Z=0,st=q.length,A=st-1,Et=Z+1;Z<st;Z++,A++,Et++)A===st&&(A=0),Et===st&&(Et=0),et[Z]=z(q[Z],q[A],q[Et]);const ft=[];let mt,Nt=et.concat();for(let Z=0,st=P.length;Z<st;Z++){const A=P[Z];mt=[];for(let Et=0,rt=A.length,yt=rt-1,dt=Et+1;Et<rt;Et++,yt++,dt++)yt===rt&&(yt=0),dt===rt&&(dt=0),mt[Et]=z(A[Et],A[yt],A[dt]);ft.push(mt),Nt=Nt.concat(mt)}for(let Z=0;Z<g;Z++){const st=Z/g,A=u*Math.cos(st*Math.PI/2),Et=m*Math.sin(st*Math.PI/2)+v;for(let rt=0,yt=q.length;rt<yt;rt++){const dt=J(q[rt],et[rt],Et);at(dt.x,dt.y,-A)}for(let rt=0,yt=P.length;rt<yt;rt++){const dt=P[rt];mt=ft[rt];for(let Gt=0,St=dt.length;Gt<St;Gt++){const E=J(dt[Gt],mt[Gt],Et);at(E.x,E.y,-A)}}}const Qt=m+v;for(let Z=0;Z<B;Z++){const st=f?J(x[Z],Nt[Z],Qt):x[Z];_?(C.copy(D.normals[0]).multiplyScalar(st.x),R.copy(D.binormals[0]).multiplyScalar(st.y),L.copy(M[0]).add(C).add(R),at(L.x,L.y,L.z)):at(st.x,st.y,0)}for(let Z=1;Z<=h;Z++)for(let st=0;st<B;st++){const A=f?J(x[st],Nt[st],Qt):x[st];_?(C.copy(D.normals[Z]).multiplyScalar(A.x),R.copy(D.binormals[Z]).multiplyScalar(A.y),L.copy(M[Z]).add(C).add(R),at(L.x,L.y,L.z)):at(A.x,A.y,d/h*Z)}for(let Z=g-1;Z>=0;Z--){const st=Z/g,A=u*Math.cos(st*Math.PI/2),Et=m*Math.sin(st*Math.PI/2)+v;for(let rt=0,yt=q.length;rt<yt;rt++){const dt=J(q[rt],et[rt],Et);at(dt.x,dt.y,d+A)}for(let rt=0,yt=P.length;rt<yt;rt++){const dt=P[rt];mt=ft[rt];for(let Gt=0,St=dt.length;Gt<St;Gt++){const E=J(dt[Gt],mt[Gt],Et);_?at(E.x,E.y+M[h-1].y,M[h-1].x+A):at(E.x,E.y,d+A)}}}Y(),ct();function Y(){const Z=s.length/3;if(f){let st=0,A=B*st;for(let Et=0;Et<X;Et++){const rt=k[Et];It(rt[2]+A,rt[1]+A,rt[0]+A)}st=h+g*2,A=B*st;for(let Et=0;Et<X;Et++){const rt=k[Et];It(rt[0]+A,rt[1]+A,rt[2]+A)}}else{for(let st=0;st<X;st++){const A=k[st];It(A[2],A[1],A[0])}for(let st=0;st<X;st++){const A=k[st];It(A[0]+B*h,A[1]+B*h,A[2]+B*h)}}n.addGroup(Z,s.length/3-Z,0)}function ct(){const Z=s.length/3;let st=0;vt(q,st),st+=q.length;for(let A=0,Et=P.length;A<Et;A++){const rt=P[A];vt(rt,st),st+=rt.length}n.addGroup(Z,s.length/3-Z,1)}function vt(Z,st){let A=Z.length;for(;--A>=0;){const Et=A;let rt=A-1;rt<0&&(rt=Z.length-1);for(let yt=0,dt=h+g*2;yt<dt;yt++){const Gt=B*yt,St=B*(yt+1),E=st+Et+Gt,y=st+rt+Gt,H=st+rt+St,j=st+Et+St;ot(E,y,H,j)}}}function at(Z,st,A){c.push(Z),c.push(st),c.push(A)}function It(Z,st,A){At(Z),At(st),At(A);const Et=s.length/3,rt=S.generateTopUV(n,s,Et-3,Et-2,Et-1);Ot(rt[0]),Ot(rt[1]),Ot(rt[2])}function ot(Z,st,A,Et){At(Z),At(st),At(Et),At(st),At(A),At(Et);const rt=s.length/3,yt=S.generateSideWallUV(n,s,rt-6,rt-3,rt-2,rt-1);Ot(yt[0]),Ot(yt[1]),Ot(yt[3]),Ot(yt[1]),Ot(yt[2]),Ot(yt[3])}function At(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Ot(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _o[s.type]().fromJSON(s)),new Nr(n,t.options)}}const cf={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,c),new ht(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],v=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ht(a,1-c),new ht(l,1-d),new ht(f,1-m),new ht(v,1-p)]:[new ht(o,1-c),new ht(h,1-d),new ht(u,1-m),new ht(g,1-p)]}};function lf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ds extends Dr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ds(t.radius,t.detail)}}class fe extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,f=e/c,u=[],m=[],v=[],g=[];for(let p=0;p<h;p++){const S=p*f-a;for(let M=0;M<l;M++){const _=M*d-r;m.push(_,-S,0),v.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const M=S+l*p,_=S+l*(p+1),D=S+1+l*(p+1),R=S+1+l*p;u.push(M,_,R),u.push(_,D,R)}this.setIndex(u),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.width,t.height,t.widthSegments,t.heightSegments)}}class _e extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new U,f=new U,u=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let D=0;D<=e;D++){const R=D/e;d.x=-t*Math.cos(s+R*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+R*r)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(R+_,1-M),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const M=h[p][S+1],_=h[p][S],D=h[p+1][S],R=h[p+1][S+1];(p!==0||a>0)&&u.push(M,_,R),(p!==n-1||c<Math.PI)&&u.push(_,D,R)}this.setIndex(u),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class As extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new U,d=new U,f=new U;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){const v=m/s*r,g=u/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){const v=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,S=(s+1)*u+m;a.push(v,g,S),a.push(g,p,S)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ut extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ve extends Ut{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ge extends Ln{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class hf extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class uf extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Or extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class df extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new pe,Hc=new U,Vc=new U;class qo{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hc),Vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vc),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ff extends qo{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ki*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Sh extends Or{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ff}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Wc=new pe,us=new U,va=new U;class pf extends qo{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),us.setFromMatrixPosition(t.matrixWorld),n.position.copy(us),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),s.makeTranslation(-us.x,-us.y,-us.z),Wc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc)}}class $o extends Or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bh extends oh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class mf extends qo{constructor(){super(new bh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xc extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new mf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class gf extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function qc(i,t,e,n){const s=vf(n);switch(e){case Xl:return i*t;case $l:return i*t;case Yl:return i*t*2;case Jl:return i*t/s.components*s.byteLength;case Uo:return i*t/s.components*s.byteLength;case Zl:return i*t*2/s.components*s.byteLength;case No:return i*t*2/s.components*s.byteLength;case ql:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case Oo:return i*t*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(t,8)/4;case Va:case Xa:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xr:case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case jl:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case po:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vf(i){switch(i){case Cn:case Hl:return{byteLength:1,components:1};case Ss:case Vl:case Cs:return{byteLength:2,components:1};case Io:case Do:return{byteLength:2,components:4};case hi:case Lo:case En:return{byteLength:4,components:1};case Wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Co}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Co);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _f(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((u,m)=>u.start-m.start);let f=0;for(let u=1;u<d.length;u++){const m=d[f],v=d[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,d[f]=v)}d.length=f+1;for(let u=0,m=d.length;u<m;u++){const v=d[u];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var xf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mf=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ef=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
#endif`,Rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,If=`#ifdef USE_IRIDESCENCE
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
#endif`,Df=`#ifdef USE_BUMPMAP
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
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hf=`#define PI 3.141592653589793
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
} // validated`,Vf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wf=`vec3 transformedNormal = objectNormal;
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
#endif`,Xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,vp=`struct PhysicalMaterial {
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
}`,_p=`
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ip=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xm=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Om=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,km=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Jm=`uniform vec3 color;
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
}`,Zm=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:xf,alphahash_pars_fragment:Mf,alphamap_fragment:yf,alphamap_pars_fragment:Sf,alphatest_fragment:bf,alphatest_pars_fragment:wf,aomap_fragment:Ef,aomap_pars_fragment:Af,batching_pars_vertex:Tf,batching_vertex:Rf,begin_vertex:Cf,beginnormal_vertex:Pf,bsdfs:Lf,iridescence_fragment:If,bumpmap_pars_fragment:Df,clipping_planes_fragment:Uf,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Of,clipping_planes_vertex:Ff,color_fragment:Bf,color_pars_fragment:kf,color_pars_vertex:zf,color_vertex:Gf,common:Hf,cube_uv_reflection_fragment:Vf,defaultnormal_vertex:Wf,displacementmap_pars_vertex:Xf,displacementmap_vertex:qf,emissivemap_fragment:$f,emissivemap_pars_fragment:Yf,colorspace_fragment:Jf,colorspace_pars_fragment:Zf,envmap_fragment:jf,envmap_common_pars_fragment:Kf,envmap_pars_fragment:Qf,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:ap,lightmap_pars_fragment:op,lights_lambert_fragment:cp,lights_lambert_pars_fragment:lp,lights_pars_begin:hp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:vp,lights_fragment_begin:_p,lights_fragment_maps:xp,lights_fragment_end:Mp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:wp,map_fragment:Ep,map_pars_fragment:Ap,map_particle_fragment:Tp,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Ip,morphnormal_vertex:Dp,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:Op,normal_fragment_maps:Fp,normal_pars_fragment:Bp,normal_pars_vertex:kp,normal_vertex:zp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:qp,packing:$p,premultiplied_alpha_fragment:Yp,project_vertex:Jp,dithering_fragment:Zp,dithering_pars_fragment:jp,roughnessmap_fragment:Kp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:em,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:am,skinnormal_vertex:om,specularmap_fragment:cm,specularmap_pars_fragment:lm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:vm,background_vert:_m,background_frag:xm,backgroundCube_vert:Mm,backgroundCube_frag:ym,cube_vert:Sm,cube_frag:bm,depth_vert:wm,depth_frag:Em,distanceRGBA_vert:Am,distanceRGBA_frag:Tm,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Im,meshbasic_frag:Dm,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:Om,meshmatcap_frag:Fm,meshnormal_vert:Bm,meshnormal_frag:km,meshphong_vert:zm,meshphong_frag:Gm,meshphysical_vert:Hm,meshphysical_frag:Vm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:$m,shadow_vert:Ym,shadow_frag:Jm,sprite_vert:Zm,sprite_frag:jm},gt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},dn={basic:{uniforms:ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ze([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ze([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ze([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ze([gt.points,gt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ze([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ze([gt.common,gt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ze([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ze([gt.sprite,gt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:ze([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:ze([gt.lights,gt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};dn.physical={uniforms:ze([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const hr={r:0,b:0,g:0},Qn=new hn,Km=new pe;function Qm(i,t,e,n,s,r,a){const o=new Vt(0);let c=r===!0?0:1,l,h,d=null,f=0,u=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const D=m(M);D===null?p(o,c):D&&D.isColor&&(p(D,1),_=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,_){const D=m(_);D&&(D.isCubeTexture||D.mapping===Ir)?(h===void 0&&(h=new T(new tt(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Qi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qn.copy(_.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Qn)),h.material.toneMapped=re.getTransfer(D.colorSpace)!==ue,(d!==D||f!==D.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,d=D,f=D.version,u=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new T(new fe(2,2),new qn({name:"BackgroundMaterial",uniforms:Qi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=re.getTransfer(D.colorSpace)!==ue,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(d!==D||f!==D.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=D,f=D.version,u=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(hr,ah(i)),n.buffers.color.setClear(hr.r,hr.g,hr.b,_,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(o,c)},render:v,addToRenderList:g,dispose:S}}function t0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(x,P,G,k,q){let J=!1;const B=d(k,G,P);r!==B&&(r=B,l(r.object)),J=u(x,k,G,q),J&&m(x,k,G,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(x,P,G,k),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function d(x,P,G){const k=G.wireframe===!0;let q=n[x.id];q===void 0&&(q={},n[x.id]=q);let J=q[P.id];J===void 0&&(J={},q[P.id]=J);let B=J[k];return B===void 0&&(B=f(c()),J[k]=B),B}function f(x){const P=[],G=[],k=[];for(let q=0;q<e;q++)P[q]=0,G[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:G,attributeDivisors:k,object:x,attributes:{},index:null}}function u(x,P,G,k){const q=r.attributes,J=P.attributes;let B=0;const X=G.getAttributes();for(const z in X)if(X[z].location>=0){const ft=q[z];let mt=J[z];if(mt===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(mt=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(mt=x.instanceColor)),ft===void 0||ft.attribute!==mt||mt&&ft.data!==mt.data)return!0;B++}return r.attributesNum!==B||r.index!==k}function m(x,P,G,k){const q={},J=P.attributes;let B=0;const X=G.getAttributes();for(const z in X)if(X[z].location>=0){let ft=J[z];ft===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor));const mt={};mt.attribute=ft,ft&&ft.data&&(mt.data=ft.data),q[z]=mt,B++}r.attributes=q,r.attributesNum=B,r.index=k}function v(){const x=r.newAttributes;for(let P=0,G=x.length;P<G;P++)x[P]=0}function g(x){p(x,0)}function p(x,P){const G=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;G[x]=1,k[x]===0&&(i.enableVertexAttribArray(x),k[x]=1),q[x]!==P&&(i.vertexAttribDivisor(x,P),q[x]=P)}function S(){const x=r.newAttributes,P=r.enabledAttributes;for(let G=0,k=P.length;G<k;G++)P[G]!==x[G]&&(i.disableVertexAttribArray(G),P[G]=0)}function M(x,P,G,k,q,J,B){B===!0?i.vertexAttribIPointer(x,P,G,q,J):i.vertexAttribPointer(x,P,G,k,q,J)}function _(x,P,G,k){v();const q=k.attributes,J=G.getAttributes(),B=P.defaultAttributeValues;for(const X in J){const z=J[X];if(z.location>=0){let et=q[X];if(et===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),et!==void 0){const ft=et.normalized,mt=et.itemSize,Nt=t.get(et);if(Nt===void 0)continue;const Qt=Nt.buffer,Y=Nt.type,ct=Nt.bytesPerElement,vt=Y===i.INT||Y===i.UNSIGNED_INT||et.gpuType===Lo;if(et.isInterleavedBufferAttribute){const at=et.data,It=at.stride,ot=et.offset;if(at.isInstancedInterleavedBuffer){for(let At=0;At<z.locationSize;At++)p(z.location+At,at.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let At=0;At<z.locationSize;At++)g(z.location+At);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let At=0;At<z.locationSize;At++)M(z.location+At,mt/z.locationSize,Y,ft,It*ct,(ot+mt/z.locationSize*At)*ct,vt)}else{if(et.isInstancedBufferAttribute){for(let at=0;at<z.locationSize;at++)p(z.location+at,et.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let at=0;at<z.locationSize;at++)g(z.location+at);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let at=0;at<z.locationSize;at++)M(z.location+at,mt/z.locationSize,Y,ft,mt*ct,mt/z.locationSize*at*ct,vt)}}else if(B!==void 0){const ft=B[X];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(z.location,ft);break;case 3:i.vertexAttrib3fv(z.location,ft);break;case 4:i.vertexAttrib4fv(z.location,ft);break;default:i.vertexAttrib1fv(z.location,ft)}}}}S()}function D(){L();for(const x in n){const P=n[x];for(const G in P){const k=P[G];for(const q in k)h(k[q].object),delete k[q];delete P[G]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const G in P){const k=P[G];for(const q in k)h(k[q].object),delete k[q];delete P[G]}delete n[x.id]}function C(x){for(const P in n){const G=n[P];if(G[x.id]===void 0)continue;const k=G[x.id];for(const q in k)h(k[q].object),delete k[q];delete G[x.id]}}function L(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function e0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let m=0;m<d;m++)u+=h[m];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let m=0;for(let v=0;v<d;v++)m+=h[v]*f[v];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function n0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const L=C===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==En&&!L)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:D,maxSamples:R}}function i0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ii,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{const S=r?0:n,M=S*4;let _=p.clippingState||null;c.value=_,_=h(m,f,M,u);for(let D=0;D!==M;++D)_[D]=e[D];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=u+v*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,_=u;M!==v;++M,_+=4)a.copy(d[M]).applyMatrix4(S,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function s0(i){let t=new WeakMap;function e(a,o){return o===za?a.mapping=$i:o===Ga&&(a.mapping=Yi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===za||o===Ga)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new bd(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Bi=4,$c=[.125,.215,.35,.446,.526,.582],oi=20,_a=new bh,Yc=new Vt;let xa=null,Ma=0,ya=0,Sa=!1;const si=(1+Math.sqrt(5))/2,Di=1/si,Jc=[new U(-si,Di,0),new U(si,Di,0),new U(-Di,0,si),new U(Di,0,si),new U(0,si,-Di),new U(0,si,Di),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class So{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){xa=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,Ma,ya),this._renderer.xr.enabled=Sa,t.scissorTest=!1,ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Cs,format:cn,colorSpace:ji,depthBuffer:!1},s=Zc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r0(r)),this._blurMaterial=a0(r,t,e)}return s}_compileMaterial(t){const e=new T(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,n,s){const o=new We(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Yc),h.toneMapping=Vn,h.autoClear=!1;const u=new pt({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),m=new T(new tt,u);let v=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,v=!0):(u.color.copy(Yc),v=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):S===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const M=this._cubeSize;ur(s,S*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===$i||t.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new T(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ur(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,_a)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Jc[(s-r-1)%Jc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new T(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*oi-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):oi;g>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${oi}`);const p=[];let S=0;for(let C=0;C<oi;++C){const L=C/v,b=Math.exp(-L*L/2);p.push(b),C===0?S+=b:C<g&&(S+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/S;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=m,f.mipInt.value=M-n;const _=this._sizeLods[s],D=3*_*(s>M-Bi?s-M+Bi:0),R=4*(this._cubeSize-_);ur(e,D,R,3*_,2*_),c.setRenderTarget(e),c.render(d,_a)}}function r0(i){const t=[],e=[],n=[];let s=i;const r=i-Bi+1+$c.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Bi?c=$c[a-i+Bi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,m=6,v=3,g=2,p=1,S=new Float32Array(v*m*u),M=new Float32Array(g*m*u),_=new Float32Array(p*m*u);for(let R=0;R<u;R++){const C=R%3*2/3-1,L=R>2?0:-1,b=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];S.set(b,v*m*R),M.set(f,g*m*R);const x=[R,R,R,R,R,R];_.set(x,p*m*R)}const D=new Ae;D.setAttribute("position",new Ye(S,v)),D.setAttribute("uv",new Ye(M,g)),D.setAttribute("faceIndex",new Ye(_,p)),t.push(D),s>Bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Zc(i,t,e){const n=new ui(i,t,e);return n.texture.mapping=Ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function a0(i,t,e){const n=new Float32Array(oi),s=new U(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function jc(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yo(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Kc(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Yo(){return`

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
	`}function o0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===za||c===Ga,h=c===$i||c===Yi;if(l||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new So(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new So(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function c0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ni("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function l0(i,t,e,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const u in f)t.update(f[u],i.ARRAY_BUFFER)}function l(d){const f=[],u=d.index,m=d.attributes.position;let v=0;if(u!==null){const S=u.array;v=u.version;for(let M=0,_=S.length;M<_;M+=3){const D=S[M+0],R=S[M+1],C=S[M+2];f.push(D,R,R,C,C,D)}}else if(m!==void 0){const S=m.array;v=m.version;for(let M=0,_=S.length/3-1;M<_;M+=3){const D=M+0,R=M+1,C=M+2;f.push(D,R,R,C,C,D)}}else return;const g=new(Ql(f)?rh:sh)(f,1);g.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function h0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),e.update(u,n,m))}function h(f,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function d(f,u,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,u[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,v,0,m);let p=0;for(let S=0;S<m;S++)p+=u[S]*v[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function u0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function d0(i,t,e){const n=new WeakMap,s=new de;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let x=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var u=x;f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let D=o.attributes.position.count*_,R=1;D>t.maxTextureSize&&(R=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const C=new Float32Array(D*R*4*d),L=new eh(C,D,R,d);L.type=En,L.needsUpdate=!0;const b=_*4;for(let P=0;P<d;P++){const G=p[P],k=S[P],q=M[P],J=D*R*4*P;for(let B=0;B<G.count;B++){const X=B*b;m===!0&&(s.fromBufferAttribute(G,B),C[J+X+0]=s.x,C[J+X+1]=s.y,C[J+X+2]=s.z,C[J+X+3]=0),v===!0&&(s.fromBufferAttribute(k,B),C[J+X+4]=s.x,C[J+X+5]=s.y,C[J+X+6]=s.z,C[J+X+7]=0),g===!0&&(s.fromBufferAttribute(q,B),C[J+X+8]=s.x,C[J+X+9]=s.y,C[J+X+10]=s.z,C[J+X+11]=q.itemSize===4?s.w:1)}}f={count:d,texture:L,size:new ht(D,R)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function f0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Eh=new Ge,Qc=new ph(1,1),Ah=new eh,Th=new od,Rh=new ch,tl=[],el=[],nl=new Float32Array(16),il=new Float32Array(9),sl=new Float32Array(4);function es(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=tl[s];if(r===void 0&&(r=new Float32Array(s),tl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fr(i,t){let e=el[t];e===void 0&&(e=new Int32Array(t),el[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function g0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function v0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function _0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Te(e,n))return;sl.set(n),i.uniformMatrix2fv(this.addr,!1,sl),Re(e,n)}}function x0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Te(e,n))return;il.set(n),i.uniformMatrix3fv(this.addr,!1,il),Re(e,n)}}function M0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Te(e,n))return;nl.set(n),i.uniformMatrix4fv(this.addr,!1,nl),Re(e,n)}}function y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function b0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function E0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function T0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function C0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qc.compareFunction=Kl,r=Qc):r=Eh,e.setTexture2D(t||r,s)}function P0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Th,s)}function L0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Rh,s)}function I0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ah,s)}function D0(i){switch(i){case 5126:return p0;case 35664:return m0;case 35665:return g0;case 35666:return v0;case 35674:return _0;case 35675:return x0;case 35676:return M0;case 5124:case 35670:return y0;case 35667:case 35671:return S0;case 35668:case 35672:return b0;case 35669:case 35673:return w0;case 5125:return E0;case 36294:return A0;case 36295:return T0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return C0;case 35679:case 36299:case 36307:return P0;case 35680:case 36300:case 36308:case 36293:return L0;case 36289:case 36303:case 36311:case 36292:return I0}}function U0(i,t){i.uniform1fv(this.addr,t)}function N0(i,t){const e=es(t,this.size,2);i.uniform2fv(this.addr,e)}function O0(i,t){const e=es(t,this.size,3);i.uniform3fv(this.addr,e)}function F0(i,t){const e=es(t,this.size,4);i.uniform4fv(this.addr,e)}function B0(i,t){const e=es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function k0(i,t){const e=es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z0(i,t){const e=es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function G0(i,t){i.uniform1iv(this.addr,t)}function H0(i,t){i.uniform2iv(this.addr,t)}function V0(i,t){i.uniform3iv(this.addr,t)}function W0(i,t){i.uniform4iv(this.addr,t)}function X0(i,t){i.uniform1uiv(this.addr,t)}function q0(i,t){i.uniform2uiv(this.addr,t)}function $0(i,t){i.uniform3uiv(this.addr,t)}function Y0(i,t){i.uniform4uiv(this.addr,t)}function J0(i,t,e){const n=this.cache,s=t.length,r=Fr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Eh,r[a])}function Z0(i,t,e){const n=this.cache,s=t.length,r=Fr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Th,r[a])}function j0(i,t,e){const n=this.cache,s=t.length,r=Fr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Rh,r[a])}function K0(i,t,e){const n=this.cache,s=t.length,r=Fr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ah,r[a])}function Q0(i){switch(i){case 5126:return U0;case 35664:return N0;case 35665:return O0;case 35666:return F0;case 35674:return B0;case 35675:return k0;case 35676:return z0;case 5124:case 35670:return G0;case 35667:case 35671:return H0;case 35668:case 35672:return V0;case 35669:case 35673:return W0;case 5125:return X0;case 36294:return q0;case 36295:return $0;case 36296:return Y0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return K0}}class tg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=D0(e.type)}}class eg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q0(e.type)}}class ng{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function rl(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){const n=i.name,s=n.length;for(ba.lastIndex=0;;){const r=ba.exec(n),a=ba.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rl(e,l===void 0?new tg(o,i,t):new eg(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ng(o),rl(e,d)),e=d}}}class Mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ig(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function al(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const sg=37297;let rg=0;function ag(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const ol=new Jt;function og(i){re._getMatrix(ol,re.workingColorSpace,i);const t=`mat3( ${ol.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ag(i.getShaderSource(t),a)}else return s}function cg(i,t){const e=og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,t){let e;switch(t){case xu:e="Linear";break;case Mu:e="Reinhard";break;case yu:e="Cineon";break;case zl:e="ACESFilmic";break;case bu:e="AgX";break;case wu:e="Neutral";break;case Su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const dr=new U;function hg(){re.getLuminanceCoefficients(dr);const i=dr.x.toFixed(4),t=dr.y.toFixed(4),e=dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function dg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ps(i){return i!==""}function ll(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bo(i){return i.replace(pg,gg)}const mg=new Map;function gg(i,t){let e=jt[t];if(e===void 0){const n=mg.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bo(e)}const vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ul(i){return i.replace(vg,_g)}function _g(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function xg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===kl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Mg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Yi:t="ENVMAP_TYPE_CUBE";break;case Ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function yg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function Sg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Po:t="ENVMAP_BLENDING_MULTIPLY";break;case vu:t="ENVMAP_BLENDING_MIX";break;case _u:t="ENVMAP_BLENDING_ADD";break}return t}function bg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=xg(e),l=Mg(e),h=yg(e),d=Sg(e),f=bg(e),u=ug(e),m=dg(r),v=s.createProgram();let g,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ps).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ps).join(`
`),p.length>0&&(p+=`
`)):(g=[dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),p=[dl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Vn?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),a=bo(a),a=ll(a,e),a=hl(a,e),o=bo(o),o=ll(o,e),o=hl(o,e),a=ul(a),o=ul(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+g+a,_=S+p+o,D=al(s,s.VERTEX_SHADER,M),R=al(s,s.FRAGMENT_SHADER,_);s.attachShader(v,D),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(D).trim(),q=s.getShaderInfoLog(R).trim();let J=!0,B=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,R);else{const X=cl(s,D,"vertex"),z=cl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+X+`
`+z)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(k===""||q==="")&&(B=!1);B&&(P.diagnostics={runnable:J,programLog:G,vertexShader:{log:k,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(D),s.deleteShader(R),L=new Mr(s,v),b=fg(s,v)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,sg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=R,this}let Eg=0;class Ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Tg(t),e.set(t,n)),n}}class Tg{constructor(t){this.id=Eg++,this.code=t,this.usedTimes=0}}function Rg(i,t,e,n,s,r,a){const o=new nh,c=new Ag,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let u=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,x,P,G,k){const q=G.fog,J=k.geometry,B=b.isMeshStandardMaterial?G.environment:null,X=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),z=X&&X.mapping===Ir?X.image.height:null,et=m[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const ft=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,mt=ft!==void 0?ft.length:0;let Nt=0;J.morphAttributes.position!==void 0&&(Nt=1),J.morphAttributes.normal!==void 0&&(Nt=2),J.morphAttributes.color!==void 0&&(Nt=3);let Qt,Y,ct,vt;if(et){const ce=dn[et];Qt=ce.vertexShader,Y=ce.fragmentShader}else Qt=b.vertexShader,Y=b.fragmentShader,c.update(b),ct=c.getVertexShaderID(b),vt=c.getFragmentShaderID(b);const at=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),ot=k.isInstancedMesh===!0,At=k.isBatchedMesh===!0,Ot=!!b.map,Z=!!b.matcap,st=!!X,A=!!b.aoMap,Et=!!b.lightMap,rt=!!b.bumpMap,yt=!!b.normalMap,dt=!!b.displacementMap,Gt=!!b.emissiveMap,St=!!b.metalnessMap,E=!!b.roughnessMap,y=b.anisotropy>0,H=b.clearcoat>0,j=b.dispersion>0,nt=b.iridescence>0,K=b.sheen>0,Dt=b.transmission>0,_t=y&&!!b.anisotropyMap,Tt=H&&!!b.clearcoatMap,ee=H&&!!b.clearcoatNormalMap,ut=H&&!!b.clearcoatRoughnessMap,Ct=nt&&!!b.iridescenceMap,zt=nt&&!!b.iridescenceThicknessMap,Wt=K&&!!b.sheenColorMap,Pt=K&&!!b.sheenRoughnessMap,ne=!!b.specularMap,Zt=!!b.specularColorMap,me=!!b.specularIntensityMap,N=Dt&&!!b.transmissionMap,xt=Dt&&!!b.thicknessMap,$=!!b.gradientMap,Q=!!b.alphaMap,wt=b.alphaTest>0,bt=!!b.alphaHash,Yt=!!b.extensions;let Se=Vn;b.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Se=i.toneMapping);const Ie={shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:Qt,fragmentShader:Y,defines:b.defines,customVertexShaderID:ct,customFragmentShaderID:vt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:At,batchingColor:At&&k._colorsTexture!==null,instancing:ot,instancingColor:ot&&k.instanceColor!==null,instancingMorph:ot&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ji,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:Z,envMap:st,envMapMode:st&&X.mapping,envMapCubeUVHeight:z,aoMap:A,lightMap:Et,bumpMap:rt,normalMap:yt,displacementMap:f&&dt,emissiveMap:Gt,normalMapObjectSpace:yt&&b.normalMapType===Ru,normalMapTangentSpace:yt&&b.normalMapType===Fo,metalnessMap:St,roughnessMap:E,anisotropy:y,anisotropyMap:_t,clearcoat:H,clearcoatMap:Tt,clearcoatNormalMap:ee,clearcoatRoughnessMap:ut,dispersion:j,iridescence:nt,iridescenceMap:Ct,iridescenceThicknessMap:zt,sheen:K,sheenColorMap:Wt,sheenRoughnessMap:Pt,specularMap:ne,specularColorMap:Zt,specularIntensityMap:me,transmission:Dt,transmissionMap:N,thicknessMap:xt,gradientMap:$,opaque:b.transparent===!1&&b.blending===zi&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:wt,alphaHash:bt,combine:b.combine,mapUv:Ot&&v(b.map.channel),aoMapUv:A&&v(b.aoMap.channel),lightMapUv:Et&&v(b.lightMap.channel),bumpMapUv:rt&&v(b.bumpMap.channel),normalMapUv:yt&&v(b.normalMap.channel),displacementMapUv:dt&&v(b.displacementMap.channel),emissiveMapUv:Gt&&v(b.emissiveMap.channel),metalnessMapUv:St&&v(b.metalnessMap.channel),roughnessMapUv:E&&v(b.roughnessMap.channel),anisotropyMapUv:_t&&v(b.anisotropyMap.channel),clearcoatMapUv:Tt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&v(b.sheenRoughnessMap.channel),specularMapUv:ne&&v(b.specularMap.channel),specularColorMapUv:Zt&&v(b.specularColorMap.channel),specularIntensityMapUv:me&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:xt&&v(b.thicknessMap.channel),alphaMapUv:Q&&v(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(yt||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!J.attributes.uv&&(Ot||Q),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:k.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Nt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:Gt&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===Fe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Yt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&b.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function p(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)x.push(P),x.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(S(x,b),M(x,b),x.push(i.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function S(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function M(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const x=m[b.type];let P;if(x){const G=dn[x];P=xd.clone(G.uniforms)}else P=b.uniforms;return P}function D(b,x){let P;for(let G=0,k=h.length;G<k;G++){const q=h[G];if(q.cacheKey===x){P=q,++P.usedTimes;break}}return P===void 0&&(P=new wg(i,x,b,r),h.push(P)),P}function R(b){if(--b.usedTimes===0){const x=h.indexOf(b);h[x]=h[h.length-1],h.pop(),b.destroy()}}function C(b){c.remove(b)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:D,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:L}}function Cg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,u,m,v,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:m,renderOrder:d.renderOrder,z:v,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function o(d,f,u,m,v,g){const p=a(d,f,u,m,v,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function c(d,f,u,m,v,g){const p=a(d,f,u,m,v,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||Pg),n.length>1&&n.sort(f||fl),s.length>1&&s.sort(f||fl)}function h(){for(let d=t,f=i.length;d<f;d++){const u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Lg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new pl,i.set(n,[a])):s>=r.length?(a=new pl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ig(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Vt};break;case"SpotLight":e={position:new U,direction:new U,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Dg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ug=0;function Ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Og(i){const t=new Ig,e=Dg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new pe,a=new pe;function o(l){let h=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,m=0,v=0,g=0,p=0,S=0,M=0,_=0,D=0,R=0,C=0;l.sort(Ng);for(let b=0,x=l.length;b<x;b++){const P=l[b],G=P.color,k=P.intensity,q=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=G.r*k,d+=G.g*k,f+=G.b*k;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],k);C++}else if(P.isDirectionalLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,z=e.get(P);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=J,n.directionalShadowMatrix[u]=P.shadow.matrix,S++}n.directional[u]=B,u++}else if(P.isSpotLight){const B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(G).multiplyScalar(k),B.distance=q,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[v]=B;const X=P.shadow;if(P.map&&(n.spotLightMap[D]=P.map,D++,X.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=X.matrix,P.castShadow){const z=e.get(P);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=J,_++}v++}else if(P.isRectAreaLight){const B=t.get(P);B.color.copy(G).multiplyScalar(k),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=B,g++}else if(P.isPointLight){const B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){const X=P.shadow,z=e.get(P);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=P.shadow.matrix,M++}n.point[m]=B,m++}else if(P.isHemisphereLight){const B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(k),B.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[p]=B,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==u||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==M||L.numSpotShadows!==_||L.numSpotMaps!==D||L.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,L.directionalLength=u,L.pointLength=m,L.spotLength=v,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=M,L.numSpotShadows=_,L.numSpotMaps=D,L.numLightProbes=C,n.version=Ug++)}function c(l,h){let d=0,f=0,u=0,m=0,v=0;const g=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const M=l[p];if(M.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(M.isSpotLight){const _=n.spot[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(M.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function ml(i){const t=new Og(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Fg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new ml(i),t.set(s,[o])):r>=a.length?(o=new ml(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function zg(i,t,e){let n=new zo;const s=new ht,r=new ht,a=new de,o=new hf({depthPacking:Tu}),c=new uf,l={},h=e.maxTextureSize,d={[Xn]:Fe,[Fe]:Xn,[fn]:fn},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Bg,fragmentShader:kg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const m=new Ae;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new T(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kl;let p=this.type;this.render=function(R,C,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;const b=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Hn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const k=p!==wn&&this.type===wn,q=p===wn&&this.type!==wn;for(let J=0,B=R.length;J<B;J++){const X=R[J],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const et=z.getFrameExtents();if(s.multiply(et),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,z.mapSize.y=r.y)),z.map===null||k===!0||q===!0){const mt=this.type!==wn?{minFilter:ln,magFilter:ln}:{};z.map!==null&&z.map.dispose(),z.map=new ui(s.x,s.y,mt),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const ft=z.getViewportCount();for(let mt=0;mt<ft;mt++){const Nt=z.getViewport(mt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),G.viewport(a),z.updateMatrices(X,mt),n=z.getFrustum(),_(C,L,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===wn&&S(z,L),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,x,P)};function S(R,C){const L=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ui(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,v,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,L,u,v,null)}function M(R,C,L,b){let x=null;const P=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)x=P;else if(x=L.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const G=x.uuid,k=C.uuid;let q=l[G];q===void 0&&(q={},l[G]=q);let J=q[k];J===void 0&&(J=x.clone(),q[k]=J,C.addEventListener("dispose",D)),x=J}if(x.visible=C.visible,x.wireframe=C.wireframe,b===wn?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:d[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const G=i.properties.get(x);G.light=L}return x}function _(R,C,L,b,x){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===wn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const k=t.update(R),q=R.material;if(Array.isArray(q)){const J=k.groups;for(let B=0,X=J.length;B<X;B++){const z=J[B],et=q[z.materialIndex];if(et&&et.visible){const ft=M(R,et,b,x);R.onBeforeShadow(i,R,C,L,k,ft,z),i.renderBufferDirect(L,null,k,ft,R,z),R.onAfterShadow(i,R,C,L,k,ft,z)}}}else if(q.visible){const J=M(R,q,b,x);R.onBeforeShadow(i,R,C,L,k,J,null),i.renderBufferDirect(L,null,k,J,R,null),R.onAfterShadow(i,R,C,L,k,J,null)}}const G=R.children;for(let k=0,q=G.length;k<q;k++)_(G[k],C,L,b,x)}function D(R){R.target.removeEventListener("dispose",D);for(const L in l){const b=l[L],x=R.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}const Gg={[Da]:Ua,[Na]:Ba,[Oa]:ka,[qi]:Fa,[Ua]:Da,[Ba]:Na,[ka]:Oa,[Fa]:qi};function Hg(i,t){function e(){let N=!1;const xt=new de;let $=null;const Q=new de(0,0,0,0);return{setMask:function(wt){$!==wt&&!N&&(i.colorMask(wt,wt,wt,wt),$=wt)},setLocked:function(wt){N=wt},setClear:function(wt,bt,Yt,Se,Ie){Ie===!0&&(wt*=Se,bt*=Se,Yt*=Se),xt.set(wt,bt,Yt,Se),Q.equals(xt)===!1&&(i.clearColor(wt,bt,Yt,Se),Q.copy(xt))},reset:function(){N=!1,$=null,Q.set(-1,0,0,0)}}}function n(){let N=!1,xt=!1,$=null,Q=null,wt=null;return{setReversed:function(bt){if(xt!==bt){const Yt=t.get("EXT_clip_control");xt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);const Se=wt;wt=null,this.setClear(Se)}xt=bt},getReversed:function(){return xt},setTest:function(bt){bt?at(i.DEPTH_TEST):It(i.DEPTH_TEST)},setMask:function(bt){$!==bt&&!N&&(i.depthMask(bt),$=bt)},setFunc:function(bt){if(xt&&(bt=Gg[bt]),Q!==bt){switch(bt){case Da:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=bt}},setLocked:function(bt){N=bt},setClear:function(bt){wt!==bt&&(xt&&(bt=1-bt),i.clearDepth(bt),wt=bt)},reset:function(){N=!1,$=null,Q=null,wt=null,xt=!1}}}function s(){let N=!1,xt=null,$=null,Q=null,wt=null,bt=null,Yt=null,Se=null,Ie=null;return{setTest:function(ce){N||(ce?at(i.STENCIL_TEST):It(i.STENCIL_TEST))},setMask:function(ce){xt!==ce&&!N&&(i.stencilMask(ce),xt=ce)},setFunc:function(ce,en,_n){($!==ce||Q!==en||wt!==_n)&&(i.stencilFunc(ce,en,_n),$=ce,Q=en,wt=_n)},setOp:function(ce,en,_n){(bt!==ce||Yt!==en||Se!==_n)&&(i.stencilOp(ce,en,_n),bt=ce,Yt=en,Se=_n)},setLocked:function(ce){N=ce},setClear:function(ce){Ie!==ce&&(i.clearStencil(ce),Ie=ce)},reset:function(){N=!1,xt=null,$=null,Q=null,wt=null,bt=null,Yt=null,Se=null,Ie=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],m=null,v=!1,g=null,p=null,S=null,M=null,_=null,D=null,R=null,C=new Vt(0,0,0),L=0,b=!1,x=null,P=null,G=null,k=null,q=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,X=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),B=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),B=X>=2);let et=null,ft={};const mt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Qt=new de().fromArray(mt),Y=new de().fromArray(Nt);function ct(N,xt,$,Q){const wt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(N,bt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<$;Yt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(xt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return bt}const vt={};vt[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(qi),rt(!1),yt(oc),at(i.CULL_FACE),A(Hn);function at(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function It(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ot(N,xt){return d[N]!==xt?(i.bindFramebuffer(N,xt),d[N]=xt,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=xt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function At(N,xt){let $=u,Q=!1;if(N){$=f.get(xt),$===void 0&&($=[],f.set(xt,$));const wt=N.textures;if($.length!==wt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Yt=wt.length;bt<Yt;bt++)$[bt]=i.COLOR_ATTACHMENT0+bt;$.length=wt.length,Q=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Q=!0);Q&&i.drawBuffers($)}function Ot(N){return m!==N?(i.useProgram(N),m=N,!0):!1}const Z={[ri]:i.FUNC_ADD,[tu]:i.FUNC_SUBTRACT,[eu]:i.FUNC_REVERSE_SUBTRACT};Z[nu]=i.MIN,Z[iu]=i.MAX;const st={[su]:i.ZERO,[ru]:i.ONE,[au]:i.SRC_COLOR,[La]:i.SRC_ALPHA,[du]:i.SRC_ALPHA_SATURATE,[hu]:i.DST_COLOR,[cu]:i.DST_ALPHA,[ou]:i.ONE_MINUS_SRC_COLOR,[Ia]:i.ONE_MINUS_SRC_ALPHA,[uu]:i.ONE_MINUS_DST_COLOR,[lu]:i.ONE_MINUS_DST_ALPHA,[fu]:i.CONSTANT_COLOR,[pu]:i.ONE_MINUS_CONSTANT_COLOR,[mu]:i.CONSTANT_ALPHA,[gu]:i.ONE_MINUS_CONSTANT_ALPHA};function A(N,xt,$,Q,wt,bt,Yt,Se,Ie,ce){if(N===Hn){v===!0&&(It(i.BLEND),v=!1);return}if(v===!1&&(at(i.BLEND),v=!0),N!==Qh){if(N!==g||ce!==b){if((p!==ri||_!==ri)&&(i.blendEquation(i.FUNC_ADD),p=ri,_=ri),ce)switch(N){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,M=null,D=null,R=null,C.set(0,0,0),L=0,g=N,b=ce}return}wt=wt||xt,bt=bt||$,Yt=Yt||Q,(xt!==p||wt!==_)&&(i.blendEquationSeparate(Z[xt],Z[wt]),p=xt,_=wt),($!==S||Q!==M||bt!==D||Yt!==R)&&(i.blendFuncSeparate(st[$],st[Q],st[bt],st[Yt]),S=$,M=Q,D=bt,R=Yt),(Se.equals(C)===!1||Ie!==L)&&(i.blendColor(Se.r,Se.g,Se.b,Ie),C.copy(Se),L=Ie),g=N,b=!1}function Et(N,xt){N.side===fn?It(i.CULL_FACE):at(i.CULL_FACE);let $=N.side===Fe;xt&&($=!$),rt($),N.blending===zi&&N.transparent===!1?A(Hn):A(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const Q=N.stencilWrite;o.setTest(Q),Q&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Gt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):It(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(N){x!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),x=N)}function yt(N){N!==Zh?(at(i.CULL_FACE),N!==P&&(N===oc?i.cullFace(i.BACK):N===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):It(i.CULL_FACE),P=N}function dt(N){N!==G&&(B&&i.lineWidth(N),G=N)}function Gt(N,xt,$){N?(at(i.POLYGON_OFFSET_FILL),(k!==xt||q!==$)&&(i.polygonOffset(xt,$),k=xt,q=$)):It(i.POLYGON_OFFSET_FILL)}function St(N){N?at(i.SCISSOR_TEST):It(i.SCISSOR_TEST)}function E(N){N===void 0&&(N=i.TEXTURE0+J-1),et!==N&&(i.activeTexture(N),et=N)}function y(N,xt,$){$===void 0&&(et===null?$=i.TEXTURE0+J-1:$=et);let Q=ft[$];Q===void 0&&(Q={type:void 0,texture:void 0},ft[$]=Q),(Q.type!==N||Q.texture!==xt)&&(et!==$&&(i.activeTexture($),et=$),i.bindTexture(N,xt||vt[N]),Q.type=N,Q.texture=xt)}function H(){const N=ft[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(N){Qt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Qt.copy(N))}function Pt(N){Y.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function ne(N,xt){let $=l.get(xt);$===void 0&&($=new WeakMap,l.set(xt,$));let Q=$.get(N);Q===void 0&&(Q=i.getUniformBlockIndex(xt,N.name),$.set(N,Q))}function Zt(N,xt){const Q=l.get(xt).get(N);c.get(xt)!==Q&&(i.uniformBlockBinding(xt,Q,N.__bindingPointIndex),c.set(xt,Q))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,ft={},d={},f=new WeakMap,u=[],m=null,v=!1,g=null,p=null,S=null,M=null,_=null,D=null,R=null,C=new Vt(0,0,0),L=0,b=!1,x=null,P=null,G=null,k=null,q=null,Qt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:It,bindFramebuffer:ot,drawBuffers:At,useProgram:Ot,setBlending:A,setMaterial:Et,setFlipSided:rt,setCullFace:yt,setLineWidth:dt,setPolygonOffset:Gt,setScissorTest:St,activeTexture:E,bindTexture:y,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:nt,texImage2D:Ct,texImage3D:zt,updateUBOMapping:ne,uniformBlockBinding:Zt,texStorage2D:ee,texStorage3D:ut,texSubImage2D:K,texSubImage3D:Dt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Tt,scissor:Wt,viewport:Pt,reset:me}}function Vg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,y){return u?new OffscreenCanvas(E,y):Er("canvas")}function v(E,y,H){let j=1;const nt=St(E);if((nt.width>H||nt.height>H)&&(j=H/Math.max(nt.width,nt.height)),j<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const K=Math.floor(j*nt.width),Dt=Math.floor(j*nt.height);d===void 0&&(d=m(K,Dt));const _t=y?m(K,Dt):d;return _t.width=K,_t.height=Dt,_t.getContext("2d").drawImage(E,0,0,K,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+K+"x"+Dt+")."),_t}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,y,H,j,nt=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let K=y;if(y===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),y===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),y===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),y===i.RGBA){const Dt=nt?br:re.getTransfer(j);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=Dt===ue?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(E,y){let H;return E?y===null||y===hi||y===Ji?H=i.DEPTH24_STENCIL8:y===En?H=i.DEPTH32F_STENCIL8:y===Ss&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hi||y===Ji?H=i.DEPTH_COMPONENT24:y===En?H=i.DEPTH_COMPONENT32F:y===Ss&&(H=i.DEPTH_COMPONENT16),H}function D(E,y){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==ln&&E.minFilter!==mn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function R(E){const y=E.target;y.removeEventListener("dispose",R),L(y),y.isVideoTexture&&h.delete(y)}function C(E){const y=E.target;y.removeEventListener("dispose",C),x(y)}function L(E){const y=n.get(E);if(y.__webglInit===void 0)return;const H=E.source,j=f.get(H);if(j){const nt=j[y.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&b(E),Object.keys(j).length===0&&f.delete(H)}n.remove(E)}function b(E){const y=n.get(E);i.deleteTexture(y.__webglTexture);const H=E.source,j=f.get(H);delete j[y.__cacheKey],a.memory.textures--}function x(E){const y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let nt=0;nt<y.__webglFramebuffer[j].length;nt++)i.deleteFramebuffer(y.__webglFramebuffer[j][nt]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const H=E.textures;for(let j=0,nt=H.length;j<nt;j++){const K=n.get(H[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(H[j])}n.remove(E)}let P=0;function G(){P=0}function k(){const E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E}function q(E){const y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function J(E,y){const H=n.get(E);if(E.isVideoTexture&&dt(E),E.isRenderTargetTexture===!1&&E.version>0&&H.__version!==E.version){const j=E.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,E,y);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function B(E,y){const H=n.get(E);if(E.version>0&&H.__version!==E.version){Y(H,E,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function X(E,y){const H=n.get(E);if(E.version>0&&H.__version!==E.version){Y(H,E,y);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function z(E,y){const H=n.get(E);if(E.version>0&&H.__version!==E.version){ct(H,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}const et={[Wn]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},ft={[ln]:i.NEAREST,[Eu]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},mt={[Cu]:i.NEVER,[Nu]:i.ALWAYS,[Pu]:i.LESS,[Kl]:i.LEQUAL,[Lu]:i.EQUAL,[Uu]:i.GEQUAL,[Iu]:i.GREATER,[Du]:i.NOTEQUAL};function Nt(E,y){if(y.type===En&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===mn||y.magFilter===Wr||y.magFilter===Os||y.magFilter===li||y.minFilter===mn||y.minFilter===Wr||y.minFilter===Os||y.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,et[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,et[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,et[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ft[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ft[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,mt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ln||y.minFilter!==Os&&y.minFilter!==li||y.type===En&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Qt(E,y){let H=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",R));const j=y.source;let nt=f.get(j);nt===void 0&&(nt={},f.set(j,nt));const K=q(y);if(K!==E.__cacheKey){nt[K]===void 0&&(nt[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),nt[K].usedTimes++;const Dt=nt[E.__cacheKey];Dt!==void 0&&(nt[E.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(y)),E.__cacheKey=K,E.__webglTexture=nt[K].texture}return H}function Y(E,y,H){let j=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=i.TEXTURE_3D);const nt=Qt(E,y),K=y.source;e.bindTexture(j,E.__webglTexture,i.TEXTURE0+H);const Dt=n.get(K);if(K.version!==Dt.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);const _t=re.getPrimaries(re.workingColorSpace),Tt=y.colorSpace===kn?null:re.getPrimaries(y.colorSpace),ee=y.colorSpace===kn||_t===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ut=v(y.image,!1,s.maxTextureSize);ut=Gt(y,ut);const Ct=r.convert(y.format,y.colorSpace),zt=r.convert(y.type);let Wt=M(y.internalFormat,Ct,zt,y.colorSpace,y.isVideoTexture);Nt(j,y);let Pt;const ne=y.mipmaps,Zt=y.isVideoTexture!==!0,me=Dt.__version===void 0||nt===!0,N=K.dataReady,xt=D(y,ut);if(y.isDepthTexture)Wt=_(y.format===Zi,y.type),me&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Wt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Wt,ut.width,ut.height,0,Ct,zt,null));else if(y.isDataTexture)if(ne.length>0){Zt&&me&&e.texStorage2D(i.TEXTURE_2D,xt,Wt,ne[0].width,ne[0].height);for(let $=0,Q=ne.length;$<Q;$++)Pt=ne[$],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Pt.width,Pt.height,Ct,zt,Pt.data):e.texImage2D(i.TEXTURE_2D,$,Wt,Pt.width,Pt.height,0,Ct,zt,Pt.data);y.generateMipmaps=!1}else Zt?(me&&e.texStorage2D(i.TEXTURE_2D,xt,Wt,ut.width,ut.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,Ct,zt,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,ut.width,ut.height,0,Ct,zt,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Zt&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Wt,ne[0].width,ne[0].height,ut.depth);for(let $=0,Q=ne.length;$<Q;$++)if(Pt=ne[$],y.format!==cn)if(Ct!==null)if(Zt){if(N)if(y.layerUpdates.size>0){const wt=qc(Pt.width,Pt.height,y.format,y.type);for(const bt of y.layerUpdates){const Yt=Pt.data.subarray(bt*wt/Pt.data.BYTES_PER_ELEMENT,(bt+1)*wt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,bt,Pt.width,Pt.height,1,Ct,Yt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Pt.width,Pt.height,ut.depth,Ct,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Wt,Pt.width,Pt.height,ut.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Pt.width,Pt.height,ut.depth,Ct,zt,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Wt,Pt.width,Pt.height,ut.depth,0,Ct,zt,Pt.data)}else{Zt&&me&&e.texStorage2D(i.TEXTURE_2D,xt,Wt,ne[0].width,ne[0].height);for(let $=0,Q=ne.length;$<Q;$++)Pt=ne[$],y.format!==cn?Ct!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Pt.width,Pt.height,Ct,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Wt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Pt.width,Pt.height,Ct,zt,Pt.data):e.texImage2D(i.TEXTURE_2D,$,Wt,Pt.width,Pt.height,0,Ct,zt,Pt.data)}else if(y.isDataArrayTexture)if(Zt){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Wt,ut.width,ut.height,ut.depth),N)if(y.layerUpdates.size>0){const $=qc(ut.width,ut.height,y.format,y.type);for(const Q of y.layerUpdates){const wt=ut.data.subarray(Q*$/ut.data.BYTES_PER_ELEMENT,(Q+1)*$/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ut.width,ut.height,1,Ct,zt,wt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,zt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,ut.width,ut.height,ut.depth,0,Ct,zt,ut.data);else if(y.isData3DTexture)Zt?(me&&e.texStorage3D(i.TEXTURE_3D,xt,Wt,ut.width,ut.height,ut.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,zt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,ut.width,ut.height,ut.depth,0,Ct,zt,ut.data);else if(y.isFramebufferTexture){if(me)if(Zt)e.texStorage2D(i.TEXTURE_2D,xt,Wt,ut.width,ut.height);else{let $=ut.width,Q=ut.height;for(let wt=0;wt<xt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Wt,$,Q,0,Ct,zt,null),$>>=1,Q>>=1}}else if(ne.length>0){if(Zt&&me){const $=St(ne[0]);e.texStorage2D(i.TEXTURE_2D,xt,Wt,$.width,$.height)}for(let $=0,Q=ne.length;$<Q;$++)Pt=ne[$],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Ct,zt,Pt):e.texImage2D(i.TEXTURE_2D,$,Wt,Ct,zt,Pt);y.generateMipmaps=!1}else if(Zt){if(me){const $=St(ut);e.texStorage2D(i.TEXTURE_2D,xt,Wt,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,zt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Ct,zt,ut);g(y)&&p(j),Dt.__version=K.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ct(E,y,H){if(y.image.length!==6)return;const j=Qt(E,y),nt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+H);const K=n.get(nt);if(nt.version!==K.__version||j===!0){e.activeTexture(i.TEXTURE0+H);const Dt=re.getPrimaries(re.workingColorSpace),_t=y.colorSpace===kn?null:re.getPrimaries(y.colorSpace),Tt=y.colorSpace===kn||Dt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const ee=y.isCompressedTexture||y.image[0].isCompressedTexture,ut=y.image[0]&&y.image[0].isDataTexture,Ct=[];for(let Q=0;Q<6;Q++)!ee&&!ut?Ct[Q]=v(y.image[Q],!0,s.maxCubemapSize):Ct[Q]=ut?y.image[Q].image:y.image[Q],Ct[Q]=Gt(y,Ct[Q]);const zt=Ct[0],Wt=r.convert(y.format,y.colorSpace),Pt=r.convert(y.type),ne=M(y.internalFormat,Wt,Pt,y.colorSpace),Zt=y.isVideoTexture!==!0,me=K.__version===void 0||j===!0,N=nt.dataReady;let xt=D(y,zt);Nt(i.TEXTURE_CUBE_MAP,y);let $;if(ee){Zt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,ne,zt.width,zt.height);for(let Q=0;Q<6;Q++){$=Ct[Q].mipmaps;for(let wt=0;wt<$.length;wt++){const bt=$[wt];y.format!==cn?Wt!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,0,0,bt.width,bt.height,Wt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,ne,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,0,0,bt.width,bt.height,Wt,Pt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt,ne,bt.width,bt.height,0,Wt,Pt,bt.data)}}}else{if($=y.mipmaps,Zt&&me){$.length>0&&xt++;const Q=St(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,xt,ne,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ut){Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ct[Q].width,Ct[Q].height,Wt,Pt,Ct[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ne,Ct[Q].width,Ct[Q].height,0,Wt,Pt,Ct[Q].data);for(let wt=0;wt<$.length;wt++){const Yt=$[wt].image[Q].image;Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,0,0,Yt.width,Yt.height,Wt,Pt,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,ne,Yt.width,Yt.height,0,Wt,Pt,Yt.data)}}else{Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Wt,Pt,Ct[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ne,Wt,Pt,Ct[Q]);for(let wt=0;wt<$.length;wt++){const bt=$[wt];Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,0,0,Wt,Pt,bt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,wt+1,ne,Wt,Pt,bt.image[Q])}}}g(y)&&p(i.TEXTURE_CUBE_MAP),K.__version=nt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function vt(E,y,H,j,nt,K){const Dt=r.convert(H.format,H.colorSpace),_t=r.convert(H.type),Tt=M(H.internalFormat,Dt,_t,H.colorSpace),ee=n.get(y),ut=n.get(H);if(ut.__renderTarget=y,!ee.__hasExternalTextures){const Ct=Math.max(1,y.width>>K),zt=Math.max(1,y.height>>K);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,K,Tt,Ct,zt,y.depth,0,Dt,_t,null):e.texImage2D(nt,K,Tt,Ct,zt,0,Dt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),yt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,nt,ut.__webglTexture,0,rt(y)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,nt,ut.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(E,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){const j=y.depthTexture,nt=j&&j.isDepthTexture?j.type:null,K=_(y.stencilBuffer,nt),Dt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=rt(y);yt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,K,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,E)}else{const j=y.textures;for(let nt=0;nt<j.length;nt++){const K=j[nt],Dt=r.convert(K.format,K.colorSpace),_t=r.convert(K.type),Tt=M(K.internalFormat,Dt,_t,K.colorSpace),ee=rt(y);H&&yt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Tt,y.width,y.height):yt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Tt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(y.depthTexture);j.__renderTarget=y,(!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);const nt=j.__webglTexture,K=rt(y);if(y.depthTexture.format===Gi)yt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(y.depthTexture.format===Zi)yt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function ot(E){const y=n.get(E),H=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){const j=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const nt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),y.__depthDisposeCallback=nt}y.__boundDepthTexture=j}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");It(y.__webglFramebuffer,E)}else if(H){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=i.createRenderbuffer(),at(y.__webglDepthbuffer[j],E,!1);else{const nt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),at(y.__webglDepthbuffer,E,!1);else{const j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(E,y,H){const j=n.get(E);y!==void 0&&vt(j.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ot(E)}function Ot(E){const y=E.texture,H=n.get(E),j=n.get(y);E.addEventListener("dispose",C);const nt=E.textures,K=E.isWebGLCubeRenderTarget===!0,Dt=nt.length>1;if(Dt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=y.version,a.memory.textures++),K){H.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[_t]=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)H.__webglFramebuffer[_t][Tt]=i.createFramebuffer()}else H.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let _t=0;_t<y.mipmaps.length;_t++)H.__webglFramebuffer[_t]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let _t=0,Tt=nt.length;_t<Tt;_t++){const ee=n.get(nt[_t]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&yt(E)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let _t=0;_t<nt.length;_t++){const Tt=nt[_t];H.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[_t]);const ee=r.convert(Tt.format,Tt.colorSpace),ut=r.convert(Tt.type),Ct=M(Tt.internalFormat,ee,ut,Tt.colorSpace,E.isXRRenderTarget===!0),zt=rt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Ct,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,H.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),at(H.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,y);for(let _t=0;_t<6;_t++)if(y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)vt(H.__webglFramebuffer[_t][Tt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Tt);else vt(H.__webglFramebuffer[_t],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);g(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let _t=0,Tt=nt.length;_t<Tt;_t++){const ee=nt[_t],ut=n.get(ee);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),Nt(i.TEXTURE_2D,ee),vt(H.__webglFramebuffer,E,ee,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),g(ee)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(_t=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,j.__webglTexture),Nt(_t,y),y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)vt(H.__webglFramebuffer[Tt],E,y,i.COLOR_ATTACHMENT0,_t,Tt);else vt(H.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,_t,0);g(y)&&p(_t),e.unbindTexture()}E.depthBuffer&&ot(E)}function Z(E){const y=E.textures;for(let H=0,j=y.length;H<j;H++){const nt=y[H];if(g(nt)){const K=S(E),Dt=n.get(nt).__webglTexture;e.bindTexture(K,Dt),p(K),e.unbindTexture()}}}const st=[],A=[];function Et(E){if(E.samples>0){if(yt(E)===!1){const y=E.textures,H=E.width,j=E.height;let nt=i.COLOR_BUFFER_BIT;const K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(E),_t=y.length>1;if(_t)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);const ee=n.get(y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,nt,i.NEAREST),c===!0&&(st.length=0,A.length=0,st.push(i.COLOR_ATTACHMENT0+Tt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(st.push(K),A.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);const ee=n.get(y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function rt(E){return Math.min(s.maxSamples,E.samples)}function yt(E){const y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function dt(E){const y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Gt(E,y){const H=E.colorSpace,j=E.format,nt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||H!==ji&&H!==kn&&(re.getTransfer(H)===ue?(j!==cn||nt!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),y}function St(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=G,this.setTexture2D=J,this.setTexture2DArray=B,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=At,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=yt}function Wg(i,t){function e(n,s=kn){let r;const a=re.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.BYTE;if(n===Vl)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===Lo)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Cs)return i.HALF_FLOAT;if(n===Xl)return i.ALPHA;if(n===ql)return i.RGB;if(n===cn)return i.RGBA;if(n===$l)return i.LUMINANCE;if(n===Yl)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Jl)return i.RED;if(n===Uo)return i.RED_INTEGER;if(n===Zl)return i.RG;if(n===No)return i.RG_INTEGER;if(n===Oo)return i.RGBA_INTEGER;if(n===mr||n===gr||n===vr||n===_r)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Wa||n===Xa||n===qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ya||n===Ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ya)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ja)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===ja||n===Ka||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qa)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ro)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ao)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xr)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jl||n===fo||n===po||n===mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Xg={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;l.inputState.pinching&&f>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$g=`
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

}`;class Yg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qn({vertexShader:qg,fragmentShader:$g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new T(new fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jg extends ts{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,m=null;const v=new Yg,g=e.getContextAttributes();let p=null,S=null;const M=[],_=[],D=new ht;let R=null;const C=new We;C.viewport=new de;const L=new We;L.viewport=new de;const b=[C,L],x=new gf;let P=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ct=M[Y];return ct===void 0&&(ct=new wa,M[Y]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(Y){let ct=M[Y];return ct===void 0&&(ct=new wa,M[Y]=ct),ct.getGripSpace()},this.getHand=function(Y){let ct=M[Y];return ct===void 0&&(ct=new wa,M[Y]=ct),ct.getHandSpace()};function k(Y){const ct=_.indexOf(Y.inputSource);if(ct===-1)return;const vt=M[ct];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,l||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<M.length;Y++){const ct=_[Y];ct!==null&&(_[Y]=null,M[Y].disconnect(ct))}P=null,G=null,v.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,S=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",q),s.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(D),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let vt=null,at=null,It=null;g.depth&&(It=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=g.stencil?Zi:Gi,at=g.stencil?Ji:hi);const ot={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new ui(f.textureWidth,f.textureHeight,{format:cn,type:Cn,depthTexture:new ph(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const vt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new ui(u.framebufferWidth,u.framebufferHeight,{format:cn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(Y){for(let ct=0;ct<Y.removed.length;ct++){const vt=Y.removed[ct],at=_.indexOf(vt);at>=0&&(_[at]=null,M[at].disconnect(vt))}for(let ct=0;ct<Y.added.length;ct++){const vt=Y.added[ct];let at=_.indexOf(vt);if(at===-1){for(let ot=0;ot<M.length;ot++)if(ot>=_.length){_.push(vt),at=ot;break}else if(_[ot]===null){_[ot]=vt,at=ot;break}if(at===-1)break}const It=M[at];It&&It.connect(vt)}}const B=new U,X=new U;function z(Y,ct,vt){B.setFromMatrixPosition(ct.matrixWorld),X.setFromMatrixPosition(vt.matrixWorld);const at=B.distanceTo(X),It=ct.projectionMatrix.elements,ot=vt.projectionMatrix.elements,At=It[14]/(It[10]-1),Ot=It[14]/(It[10]+1),Z=(It[9]+1)/It[5],st=(It[9]-1)/It[5],A=(It[8]-1)/It[0],Et=(ot[8]+1)/ot[0],rt=At*A,yt=At*Et,dt=at/(-A+Et),Gt=dt*-A;if(ct.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Gt),Y.translateZ(dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),It[10]===-1)Y.projectionMatrix.copy(ct.projectionMatrix),Y.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{const St=At+dt,E=Ot+dt,y=rt-Gt,H=yt+(at-Gt),j=Z*Ot/E*St,nt=st*Ot/E*St;Y.projectionMatrix.makePerspective(y,H,j,nt,St,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function et(Y,ct){ct===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ct.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ct=Y.near,vt=Y.far;v.texture!==null&&(v.depthNear>0&&(ct=v.depthNear),v.depthFar>0&&(vt=v.depthFar)),x.near=L.near=C.near=ct,x.far=L.far=C.far=vt,(P!==x.near||G!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,G=x.far),C.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,x.layers.mask=C.layers.mask|L.layers.mask;const at=Y.parent,It=x.cameras;et(x,at);for(let ot=0;ot<It.length;ot++)et(It[ot],at);It.length===2?z(x,C,L):x.projectionMatrix.copy(C.projectionMatrix),ft(Y,x,at)};function ft(Y,ct,vt){vt===null?Y.matrix.copy(ct.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ct.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ct.projectionMatrix),Y.projectionMatrixInverse.copy(ct.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ki*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let mt=null;function Nt(Y,ct){if(h=ct.getViewerPose(l||a),m=ct,h!==null){const vt=h.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let at=!1;vt.length!==x.cameras.length&&(x.cameras.length=0,at=!0);for(let ot=0;ot<vt.length;ot++){const At=vt[ot];let Ot=null;if(u!==null)Ot=u.getViewport(At);else{const st=d.getViewSubImage(f,At);Ot=st.viewport,ot===0&&(t.setRenderTargetTextures(S,st.colorTexture,f.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(S))}let Z=b[ot];Z===void 0&&(Z=new We,Z.layers.enable(ot),Z.viewport=new de,b[ot]=Z),Z.matrix.fromArray(At.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(At.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),ot===0&&(x.matrix.copy(Z.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),at===!0&&x.cameras.push(Z)}const It=s.enabledFeatures;if(It&&It.includes("depth-sensing")){const ot=d.getDepthInformation(vt[0]);ot&&ot.isValid&&ot.texture&&v.init(t,ot,s.renderState)}}for(let vt=0;vt<M.length;vt++){const at=_[vt],It=M[vt];at!==null&&It!==void 0&&It.update(at,ct,l||a)}mt&&mt(Y,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),m=null}const Qt=new wh;Qt.setAnimationLoop(Nt),this.setAnimationLoop=function(Y){mt=Y},this.dispose=function(){}}}const ti=new hn,Zg=new pe;function jg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ah(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Fe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Fe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,_=S.envMapRotation;M&&(g.envMap.value=M,ti.copy(_),ti.x*=-1,ti.y*=-1,ti.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),g.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(ti)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){const _=M.program;n.uniformBlockBinding(S,_)}function l(S,M){let _=s[S.id];_===void 0&&(m(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",g));const D=M.program;n.updateUBOMapping(S,D);const R=t.render.frame;r[S.id]!==R&&(f(S),r[S.id]=R)}function h(S){const M=d();S.__bindingPointIndex=M;const _=i.createBuffer(),D=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const M=s[S.id],_=S.uniforms,D=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,C=_.length;R<C;R++){const L=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,x=L.length;b<x;b++){const P=L[b];if(u(P,R,b,D)===!0){const G=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let J=0;J<k.length;J++){const B=k[J],X=v(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,G+q,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,q),q+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,M,_,D){const R=S.value,C=M+"_"+_;if(D[C]===void 0)return typeof R=="number"||typeof R=="boolean"?D[C]=R:D[C]=R.clone(),!0;{const L=D[C];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return D[C]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function m(S){const M=S.uniforms;let _=0;const D=16;for(let C=0,L=M.length;C<L;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let x=0,P=b.length;x<P;x++){const G=b[x],k=Array.isArray(G.value)?G.value:[G.value];for(let q=0,J=k.length;q<J;q++){const B=k[q],X=v(B),z=_%D,et=z%X.boundary,ft=z+et;_+=et,ft!==0&&D-ft<X.storage&&(_+=D-ft),G.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=X.storage}}}const R=_%D;return R>0&&(_+=D-R),S.__size=_,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function g(S){const M=S.target;M.removeEventListener("dispose",g);const _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class Qg{constructor(t={}){const{canvas:e=Ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Vn,this.toneMappingExposure=1;const _=this;let D=!1,R=0,C=0,L=null,b=-1,x=null;const P=new de,G=new de;let k=null;const q=new Vt(0);let J=0,B=e.width,X=e.height,z=1,et=null,ft=null;const mt=new de(0,0,B,X),Nt=new de(0,0,B,X);let Qt=!1;const Y=new zo;let ct=!1,vt=!1;this.transmissionResolutionScale=1;const at=new pe,It=new pe,ot=new U,At=new de,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function st(){return L===null?z:1}let A=n;function Et(w,O){return e.getContext(w,O)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Co}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),A===null){const O="webgl2";if(A=Et(O,w),A===null)throw Et(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let rt,yt,dt,Gt,St,E,y,H,j,nt,K,Dt,_t,Tt,ee,ut,Ct,zt,Wt,Pt,ne,Zt,me,N;function xt(){rt=new c0(A),rt.init(),Zt=new Wg(A,rt),yt=new n0(A,rt,t,Zt),dt=new Hg(A,rt),yt.reverseDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),Gt=new u0(A),St=new Cg,E=new Vg(A,rt,dt,St,yt,Zt,Gt),y=new s0(_),H=new o0(_),j=new _f(A),me=new t0(A,j),nt=new l0(A,j,Gt,me),K=new f0(A,nt,j,Gt),Wt=new d0(A,yt,E),ut=new i0(St),Dt=new Rg(_,y,H,rt,yt,me,ut),_t=new jg(_,St),Tt=new Lg,ee=new Fg(rt),zt=new Qm(_,y,H,dt,K,u,c),Ct=new zg(_,K,yt),N=new Kg(A,Gt,yt,dt),Pt=new e0(A,rt,Gt),ne=new h0(A,rt,Gt),Gt.programs=Dt.programs,_.capabilities=yt,_.extensions=rt,_.properties=St,_.renderLists=Tt,_.shadowMap=Ct,_.state=dt,_.info=Gt}xt();const $=new Jg(_,A);this.xr=$,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const w=rt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=rt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(B,X,!1))},this.getSize=function(w){return w.set(B,X)},this.setSize=function(w,O,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,X=O,e.width=Math.floor(w*z),e.height=Math.floor(O*z),V===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(B*z,X*z).floor()},this.setDrawingBufferSize=function(w,O,V){B=w,X=O,z=V,e.width=Math.floor(w*V),e.height=Math.floor(O*V),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(mt)},this.setViewport=function(w,O,V,W){w.isVector4?mt.set(w.x,w.y,w.z,w.w):mt.set(w,O,V,W),dt.viewport(P.copy(mt).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(Nt)},this.setScissor=function(w,O,V,W){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,O,V,W),dt.scissor(G.copy(Nt).multiplyScalar(z).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(w){dt.setScissorTest(Qt=w)},this.setOpaqueSort=function(w){et=w},this.setTransparentSort=function(w){ft=w},this.getClearColor=function(w){return w.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(w=!0,O=!0,V=!0){let W=0;if(w){let F=!1;if(L!==null){const lt=L.texture.format;F=lt===Oo||lt===No||lt===Uo}if(F){const lt=L.texture.type,Mt=lt===Cn||lt===hi||lt===Ss||lt===Ji||lt===Io||lt===Do,Rt=zt.getClearColor(),Lt=zt.getClearAlpha(),Xt=Rt.r,qt=Rt.g,Ft=Rt.b;Mt?(m[0]=Xt,m[1]=qt,m[2]=Ft,m[3]=Lt,A.clearBufferuiv(A.COLOR,0,m)):(v[0]=Xt,v[1]=qt,v[2]=Ft,v[3]=Lt,A.clearBufferiv(A.COLOR,0,v))}else W|=A.COLOR_BUFFER_BIT}O&&(W|=A.DEPTH_BUFFER_BIT),V&&(W|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),zt.dispose(),Tt.dispose(),ee.dispose(),St.dispose(),y.dispose(),H.dispose(),K.dispose(),me.dispose(),N.dispose(),Dt.dispose(),$.dispose(),$.removeEventListener("sessionstart",tc),$.removeEventListener("sessionend",ec),$n.stop()};function Q(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const w=Gt.autoReset,O=Ct.enabled,V=Ct.autoUpdate,W=Ct.needsUpdate,F=Ct.type;xt(),Gt.autoReset=w,Ct.enabled=O,Ct.autoUpdate=V,Ct.needsUpdate=W,Ct.type=F}function bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){const O=w.target;O.removeEventListener("dispose",Yt),Se(O)}function Se(w){Ie(w),St.remove(w)}function Ie(w){const O=St.get(w).programs;O!==void 0&&(O.forEach(function(V){Dt.releaseProgram(V)}),w.isShaderMaterial&&Dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,V,W,F,lt){O===null&&(O=Ot);const Mt=F.isMesh&&F.matrixWorld.determinant()<0,Rt=Hh(w,O,V,W,F);dt.setMaterial(W,Mt);let Lt=V.index,Xt=1;if(W.wireframe===!0){if(Lt=nt.getWireframeAttribute(V),Lt===void 0)return;Xt=2}const qt=V.drawRange,Ft=V.attributes.position;let ie=qt.start*Xt,ae=(qt.start+qt.count)*Xt;lt!==null&&(ie=Math.max(ie,lt.start*Xt),ae=Math.min(ae,(lt.start+lt.count)*Xt)),Lt!==null?(ie=Math.max(ie,0),ae=Math.min(ae,Lt.count)):Ft!=null&&(ie=Math.max(ie,0),ae=Math.min(ae,Ft.count));const we=ae-ie;if(we<0||we===1/0)return;me.setup(F,W,Rt,V,Lt);let be,se=Pt;if(Lt!==null&&(be=j.get(Lt),se=ne,se.setIndex(be)),F.isMesh)W.wireframe===!0?(dt.setLineWidth(W.wireframeLinewidth*st()),se.setMode(A.LINES)):se.setMode(A.TRIANGLES);else if(F.isLine){let Bt=W.linewidth;Bt===void 0&&(Bt=1),dt.setLineWidth(Bt*st()),F.isLineSegments?se.setMode(A.LINES):F.isLineLoop?se.setMode(A.LINE_LOOP):se.setMode(A.LINE_STRIP)}else F.isPoints?se.setMode(A.POINTS):F.isSprite&&se.setMode(A.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)se.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))se.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Bt=F._multiDrawStarts,Le=F._multiDrawCounts,oe=F._multiDrawCount,nn=Lt?j.get(Lt).bytesPerElement:1,mi=St.get(W).currentProgram.getUniforms();for(let Xe=0;Xe<oe;Xe++)mi.setValue(A,"_gl_DrawID",Xe),se.render(Bt[Xe]/nn,Le[Xe])}else if(F.isInstancedMesh)se.renderInstances(ie,we,F.count);else if(V.isInstancedBufferGeometry){const Bt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Le=Math.min(V.instanceCount,Bt);se.renderInstances(ie,we,Le)}else se.render(ie,we)};function ce(w,O,V){w.transparent===!0&&w.side===fn&&w.forceSinglePass===!1?(w.side=Fe,w.needsUpdate=!0,Ns(w,O,V),w.side=Xn,w.needsUpdate=!0,Ns(w,O,V),w.side=fn):Ns(w,O,V)}this.compile=function(w,O,V=null){V===null&&(V=w),p=ee.get(V),p.init(O),M.push(p),V.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==V&&w.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const W=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const lt=F.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){const Rt=lt[Mt];ce(Rt,V,F),W.add(Rt)}else ce(lt,V,F),W.add(lt)}),M.pop(),p=null,W},this.compileAsync=function(w,O,V=null){const W=this.compile(w,O,V);return new Promise(F=>{function lt(){if(W.forEach(function(Mt){St.get(Mt).currentProgram.isReady()&&W.delete(Mt)}),W.size===0){F(w);return}setTimeout(lt,10)}rt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let en=null;function _n(w){en&&en(w)}function tc(){$n.stop()}function ec(){$n.start()}const $n=new wh;$n.setAnimationLoop(_n),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(w){en=w,$.setAnimationLoop(w),w===null?$n.stop():$n.start()},$.addEventListener("sessionstart",tc),$.addEventListener("sessionend",ec),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,O,L),p=ee.get(w,M.length),p.init(O),M.push(p),It.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(It),vt=this.localClippingEnabled,ct=ut.init(this.clippingPlanes,vt),g=Tt.get(w,S.length),g.init(),S.push(g),$.enabled===!0&&$.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&Hr(lt,O,-1/0,_.sortObjects)}Hr(w,O,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(et,ft),Z=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Z&&zt.addToRenderList(g,w),this.info.render.frame++,ct===!0&&ut.beginShadows();const V=p.state.shadowsArray;Ct.render(V,w,O),ct===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,F=g.transmissive;if(p.setupLights(),O.isArrayCamera){const lt=O.cameras;if(F.length>0)for(let Mt=0,Rt=lt.length;Mt<Rt;Mt++){const Lt=lt[Mt];ic(W,F,w,Lt)}Z&&zt.render(w);for(let Mt=0,Rt=lt.length;Mt<Rt;Mt++){const Lt=lt[Mt];nc(g,w,Lt,Lt.viewport)}}else F.length>0&&ic(W,F,w,O),Z&&zt.render(w),nc(g,w,O);L!==null&&C===0&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(_,w,O),me.resetDefaultState(),b=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],ct===!0&&ut.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function Hr(w,O,V,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){W&&At.setFromMatrixPosition(w.matrixWorld).applyMatrix4(It);const Mt=K.update(w),Rt=w.material;Rt.visible&&g.push(w,Mt,Rt,V,At.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){const Mt=K.update(w),Rt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),At.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),At.copy(Mt.boundingSphere.center)),At.applyMatrix4(w.matrixWorld).applyMatrix4(It)),Array.isArray(Rt)){const Lt=Mt.groups;for(let Xt=0,qt=Lt.length;Xt<qt;Xt++){const Ft=Lt[Xt],ie=Rt[Ft.materialIndex];ie&&ie.visible&&g.push(w,Mt,ie,V,At.z,Ft)}}else Rt.visible&&g.push(w,Mt,Rt,V,At.z,null)}}const lt=w.children;for(let Mt=0,Rt=lt.length;Mt<Rt;Mt++)Hr(lt[Mt],O,V,W)}function nc(w,O,V,W){const F=w.opaque,lt=w.transmissive,Mt=w.transparent;p.setupLightsView(V),ct===!0&&ut.setGlobalState(_.clippingPlanes,V),W&&dt.viewport(P.copy(W)),F.length>0&&Us(F,O,V),lt.length>0&&Us(lt,O,V),Mt.length>0&&Us(Mt,O,V),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function ic(w,O,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ui(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?Cs:Cn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const lt=p.state.transmissionRenderTarget[W.id],Mt=W.viewport||P;lt.setSize(Mt.z*_.transmissionResolutionScale,Mt.w*_.transmissionResolutionScale);const Rt=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(q),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),Z&&zt.render(V);const Lt=_.toneMapping;_.toneMapping=Vn;const Xt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),ct===!0&&ut.setGlobalState(_.clippingPlanes,W),Us(w,V,W),E.updateMultisampleRenderTarget(lt),E.updateRenderTargetMipmap(lt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Ft=0,ie=O.length;Ft<ie;Ft++){const ae=O[Ft],we=ae.object,be=ae.geometry,se=ae.material,Bt=ae.group;if(se.side===fn&&we.layers.test(W.layers)){const Le=se.side;se.side=Fe,se.needsUpdate=!0,sc(we,V,W,be,se,Bt),se.side=Le,se.needsUpdate=!0,qt=!0}}qt===!0&&(E.updateMultisampleRenderTarget(lt),E.updateRenderTargetMipmap(lt))}_.setRenderTarget(Rt),_.setClearColor(q,J),Xt!==void 0&&(W.viewport=Xt),_.toneMapping=Lt}function Us(w,O,V){const W=O.isScene===!0?O.overrideMaterial:null;for(let F=0,lt=w.length;F<lt;F++){const Mt=w[F],Rt=Mt.object,Lt=Mt.geometry,Xt=W===null?Mt.material:W,qt=Mt.group;Rt.layers.test(V.layers)&&sc(Rt,O,V,Lt,Xt,qt)}}function sc(w,O,V,W,F,lt){w.onBeforeRender(_,O,V,W,F,lt),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,O,V,W,w,lt),F.transparent===!0&&F.side===fn&&F.forceSinglePass===!1?(F.side=Fe,F.needsUpdate=!0,_.renderBufferDirect(V,O,W,F,w,lt),F.side=Xn,F.needsUpdate=!0,_.renderBufferDirect(V,O,W,F,w,lt),F.side=fn):_.renderBufferDirect(V,O,W,F,w,lt),w.onAfterRender(_,O,V,W,F,lt)}function Ns(w,O,V){O.isScene!==!0&&(O=Ot);const W=St.get(w),F=p.state.lights,lt=p.state.shadowsArray,Mt=F.state.version,Rt=Dt.getParameters(w,F.state,lt,O,V),Lt=Dt.getProgramCacheKey(Rt);let Xt=W.programs;W.environment=w.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(w.isMeshStandardMaterial?H:y).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",Yt),Xt=new Map,W.programs=Xt);let qt=Xt.get(Lt);if(qt!==void 0){if(W.currentProgram===qt&&W.lightsStateVersion===Mt)return ac(w,Rt),qt}else Rt.uniforms=Dt.getUniforms(w),w.onBeforeCompile(Rt,_),qt=Dt.acquireProgram(Rt,Lt),Xt.set(Lt,qt),W.uniforms=Rt.uniforms;const Ft=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=ut.uniform),ac(w,Rt),W.needsLights=Wh(w),W.lightsStateVersion=Mt,W.needsLights&&(Ft.ambientLightColor.value=F.state.ambient,Ft.lightProbe.value=F.state.probe,Ft.directionalLights.value=F.state.directional,Ft.directionalLightShadows.value=F.state.directionalShadow,Ft.spotLights.value=F.state.spot,Ft.spotLightShadows.value=F.state.spotShadow,Ft.rectAreaLights.value=F.state.rectArea,Ft.ltc_1.value=F.state.rectAreaLTC1,Ft.ltc_2.value=F.state.rectAreaLTC2,Ft.pointLights.value=F.state.point,Ft.pointLightShadows.value=F.state.pointShadow,Ft.hemisphereLights.value=F.state.hemi,Ft.directionalShadowMap.value=F.state.directionalShadowMap,Ft.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ft.spotShadowMap.value=F.state.spotShadowMap,Ft.spotLightMatrix.value=F.state.spotLightMatrix,Ft.spotLightMap.value=F.state.spotLightMap,Ft.pointShadowMap.value=F.state.pointShadowMap,Ft.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=qt,W.uniformsList=null,qt}function rc(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=Mr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function ac(w,O){const V=St.get(w);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Hh(w,O,V,W,F){O.isScene!==!0&&(O=Ot),E.resetTextureUnits();const lt=O.fog,Mt=W.isMeshStandardMaterial?O.environment:null,Rt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ji,Lt=(W.isMeshStandardMaterial?H:y).get(W.envMap||Mt),Xt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ft=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,ae=!!V.morphAttributes.color;let we=Vn;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(we=_.toneMapping);const be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,se=be!==void 0?be.length:0,Bt=St.get(W),Le=p.state.lights;if(ct===!0&&(vt===!0||w!==x)){const Be=w===x&&W.id===b;ut.setState(W,w,Be)}let oe=!1;W.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Le.state.version||Bt.outputColorSpace!==Rt||F.isBatchedMesh&&Bt.batching===!1||!F.isBatchedMesh&&Bt.batching===!0||F.isBatchedMesh&&Bt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Bt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Bt.instancing===!1||!F.isInstancedMesh&&Bt.instancing===!0||F.isSkinnedMesh&&Bt.skinning===!1||!F.isSkinnedMesh&&Bt.skinning===!0||F.isInstancedMesh&&Bt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Bt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Bt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Bt.instancingMorph===!1&&F.morphTexture!==null||Bt.envMap!==Lt||W.fog===!0&&Bt.fog!==lt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ut.numPlanes||Bt.numIntersection!==ut.numIntersection)||Bt.vertexAlphas!==Xt||Bt.vertexTangents!==qt||Bt.morphTargets!==Ft||Bt.morphNormals!==ie||Bt.morphColors!==ae||Bt.toneMapping!==we||Bt.morphTargetsCount!==se)&&(oe=!0):(oe=!0,Bt.__version=W.version);let nn=Bt.currentProgram;oe===!0&&(nn=Ns(W,O,F));let mi=!1,Xe=!1,ns=!1;const xe=nn.getUniforms(),Je=Bt.uniforms;if(dt.useProgram(nn.program)&&(mi=!0,Xe=!0,ns=!0),W.id!==b&&(b=W.id,Xe=!0),mi||x!==w){dt.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),td(at),ed(at),xe.setValue(A,"projectionMatrix",at)):xe.setValue(A,"projectionMatrix",w.projectionMatrix),xe.setValue(A,"viewMatrix",w.matrixWorldInverse);const He=xe.map.cameraPosition;He!==void 0&&He.setValue(A,ot.setFromMatrixPosition(w.matrixWorld)),yt.logarithmicDepthBuffer&&xe.setValue(A,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xe.setValue(A,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Xe=!0,ns=!0)}if(F.isSkinnedMesh){xe.setOptional(A,F,"bindMatrix"),xe.setOptional(A,F,"bindMatrixInverse");const Be=F.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),xe.setValue(A,"boneTexture",Be.boneTexture,E))}F.isBatchedMesh&&(xe.setOptional(A,F,"batchingTexture"),xe.setValue(A,"batchingTexture",F._matricesTexture,E),xe.setOptional(A,F,"batchingIdTexture"),xe.setValue(A,"batchingIdTexture",F._indirectTexture,E),xe.setOptional(A,F,"batchingColorTexture"),F._colorsTexture!==null&&xe.setValue(A,"batchingColorTexture",F._colorsTexture,E));const Ze=V.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&Wt.update(F,V,nn),(Xe||Bt.receiveShadow!==F.receiveShadow)&&(Bt.receiveShadow=F.receiveShadow,xe.setValue(A,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Je.envMap.value=Lt,Je.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(Je.envMapIntensity.value=O.environmentIntensity),Xe&&(xe.setValue(A,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&Vh(Je,ns),lt&&W.fog===!0&&_t.refreshFogUniforms(Je,lt),_t.refreshMaterialUniforms(Je,W,z,X,p.state.transmissionRenderTarget[w.id]),Mr.upload(A,rc(Bt),Je,E)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Mr.upload(A,rc(Bt),Je,E),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xe.setValue(A,"center",F.center),xe.setValue(A,"modelViewMatrix",F.modelViewMatrix),xe.setValue(A,"normalMatrix",F.normalMatrix),xe.setValue(A,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Be=W.uniformsGroups;for(let He=0,Vr=Be.length;He<Vr;He++){const Yn=Be[He];N.update(Yn,nn),N.bind(Yn,nn)}}return nn}function Vh(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Wh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,O,V){St.get(w.texture).__webglTexture=O,St.get(w.depthTexture).__webglTexture=V;const W=St.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const V=St.get(w);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};const Xh=A.createFramebuffer();this.setRenderTarget=function(w,O=0,V=0){L=w,R=O,C=V;let W=!0,F=null,lt=!1,Mt=!1;if(w){const Lt=St.get(w);if(Lt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(A.FRAMEBUFFER,null),W=!1;else if(Lt.__webglFramebuffer===void 0)E.setupRenderTarget(w);else if(Lt.__hasExternalTextures)E.rebindTextures(w,St.get(w.texture).__webglTexture,St.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ft=w.depthTexture;if(Lt.__boundDepthTexture!==Ft){if(Ft!==null&&St.has(Ft)&&(w.width!==Ft.image.width||w.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(w)}}const Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Mt=!0);const qt=St.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[O])?F=qt[O][V]:F=qt[O],lt=!0):w.samples>0&&E.useMultisampledRTT(w)===!1?F=St.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?F=qt[V]:F=qt,P.copy(w.viewport),G.copy(w.scissor),k=w.scissorTest}else P.copy(mt).multiplyScalar(z).floor(),G.copy(Nt).multiplyScalar(z).floor(),k=Qt;if(V!==0&&(F=Xh),dt.bindFramebuffer(A.FRAMEBUFFER,F)&&W&&dt.drawBuffers(w,F),dt.viewport(P),dt.scissor(G),dt.setScissorTest(k),lt){const Lt=St.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+O,Lt.__webglTexture,V)}else if(Mt){const Lt=St.get(w.texture),Xt=O;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Lt.__webglTexture,V,Xt)}else if(w!==null&&V!==0){const Lt=St.get(w.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Lt.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(w,O,V,W,F,lt,Mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){dt.bindFramebuffer(A.FRAMEBUFFER,Rt);try{const Lt=w.texture,Xt=Lt.format,qt=Lt.type;if(!yt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&V>=0&&V<=w.height-F&&A.readPixels(O,V,W,F,Zt.convert(Xt),Zt.convert(qt),lt)}finally{const Lt=L!==null?St.get(L).__webglFramebuffer:null;dt.bindFramebuffer(A.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(w,O,V,W,F,lt,Mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=St.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Rt=Rt[Mt]),Rt){const Lt=w.texture,Xt=Lt.format,qt=Lt.type;if(!yt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-W&&V>=0&&V<=w.height-F){dt.bindFramebuffer(A.FRAMEBUFFER,Rt);const Ft=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ft),A.bufferData(A.PIXEL_PACK_BUFFER,lt.byteLength,A.STREAM_READ),A.readPixels(O,V,W,F,Zt.convert(Xt),Zt.convert(qt),0);const ie=L!==null?St.get(L).__webglFramebuffer:null;dt.bindFramebuffer(A.FRAMEBUFFER,ie);const ae=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Qu(A,ae,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ft),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,lt),A.deleteBuffer(Ft),A.deleteSync(ae),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,V=0){w.isTexture!==!0&&(Ni("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-V),F=Math.floor(w.image.width*W),lt=Math.floor(w.image.height*W),Mt=O!==null?O.x:0,Rt=O!==null?O.y:0;E.setTexture2D(w,0),A.copyTexSubImage2D(A.TEXTURE_2D,V,0,0,Mt,Rt,F,lt),dt.unbindTexture()};const qh=A.createFramebuffer(),$h=A.createFramebuffer();this.copyTextureToTexture=function(w,O,V=null,W=null,F=0,lt=null){w.isTexture!==!0&&(Ni("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],O=arguments[2],lt=arguments[3]||0,V=null),lt===null&&(F!==0?(Ni("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=F,F=0):lt=0);let Mt,Rt,Lt,Xt,qt,Ft,ie,ae,we;const be=w.isCompressedTexture?w.mipmaps[lt]:w.image;if(V!==null)Mt=V.max.x-V.min.x,Rt=V.max.y-V.min.y,Lt=V.isBox3?V.max.z-V.min.z:1,Xt=V.min.x,qt=V.min.y,Ft=V.isBox3?V.min.z:0;else{const Ze=Math.pow(2,-F);Mt=Math.floor(be.width*Ze),Rt=Math.floor(be.height*Ze),w.isDataArrayTexture?Lt=be.depth:w.isData3DTexture?Lt=Math.floor(be.depth*Ze):Lt=1,Xt=0,qt=0,Ft=0}W!==null?(ie=W.x,ae=W.y,we=W.z):(ie=0,ae=0,we=0);const se=Zt.convert(O.format),Bt=Zt.convert(O.type);let Le;O.isData3DTexture?(E.setTexture3D(O,0),Le=A.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(E.setTexture2DArray(O,0),Le=A.TEXTURE_2D_ARRAY):(E.setTexture2D(O,0),Le=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,O.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,O.unpackAlignment);const oe=A.getParameter(A.UNPACK_ROW_LENGTH),nn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),mi=A.getParameter(A.UNPACK_SKIP_PIXELS),Xe=A.getParameter(A.UNPACK_SKIP_ROWS),ns=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,be.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,be.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Xt),A.pixelStorei(A.UNPACK_SKIP_ROWS,qt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ft);const xe=w.isDataArrayTexture||w.isData3DTexture,Je=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){const Ze=St.get(w),Be=St.get(O),He=St.get(Ze.__renderTarget),Vr=St.get(Be.__renderTarget);dt.bindFramebuffer(A.READ_FRAMEBUFFER,He.__webglFramebuffer),dt.bindFramebuffer(A.DRAW_FRAMEBUFFER,Vr.__webglFramebuffer);for(let Yn=0;Yn<Lt;Yn++)xe&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,St.get(w).__webglTexture,F,Ft+Yn),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,St.get(O).__webglTexture,lt,we+Yn)),A.blitFramebuffer(Xt,qt,Mt,Rt,ie,ae,Mt,Rt,A.DEPTH_BUFFER_BIT,A.NEAREST);dt.bindFramebuffer(A.READ_FRAMEBUFFER,null),dt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||St.has(w)){const Ze=St.get(w),Be=St.get(O);dt.bindFramebuffer(A.READ_FRAMEBUFFER,qh),dt.bindFramebuffer(A.DRAW_FRAMEBUFFER,$h);for(let He=0;He<Lt;He++)xe?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ze.__webglTexture,F,Ft+He):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ze.__webglTexture,F),Je?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Be.__webglTexture,lt,we+He):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Be.__webglTexture,lt),F!==0?A.blitFramebuffer(Xt,qt,Mt,Rt,ie,ae,Mt,Rt,A.COLOR_BUFFER_BIT,A.NEAREST):Je?A.copyTexSubImage3D(Le,lt,ie,ae,we+He,Xt,qt,Mt,Rt):A.copyTexSubImage2D(Le,lt,ie,ae,Xt,qt,Mt,Rt);dt.bindFramebuffer(A.READ_FRAMEBUFFER,null),dt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Je?w.isDataTexture||w.isData3DTexture?A.texSubImage3D(Le,lt,ie,ae,we,Mt,Rt,Lt,se,Bt,be.data):O.isCompressedArrayTexture?A.compressedTexSubImage3D(Le,lt,ie,ae,we,Mt,Rt,Lt,se,be.data):A.texSubImage3D(Le,lt,ie,ae,we,Mt,Rt,Lt,se,Bt,be):w.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,lt,ie,ae,Mt,Rt,se,Bt,be.data):w.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,lt,ie,ae,be.width,be.height,se,be.data):A.texSubImage2D(A.TEXTURE_2D,lt,ie,ae,Mt,Rt,se,Bt,be);A.pixelStorei(A.UNPACK_ROW_LENGTH,oe),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,nn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,mi),A.pixelStorei(A.UNPACK_SKIP_ROWS,Xe),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ns),lt===0&&O.generateMipmaps&&A.generateMipmap(Le),dt.unbindTexture()},this.copyTextureToTexture3D=function(w,O,V=null,W=null,F=0){return w.isTexture!==!0&&(Ni("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],O=arguments[3],F=arguments[4]||0),Ni('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,V,W,F)},this.initRenderTarget=function(w){St.get(w).__webglFramebuffer===void 0&&E.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?E.setTextureCube(w,0):w.isData3DTexture?E.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?E.setTexture2DArray(w,0):E.setTexture2D(w,0),dt.unbindTexture()},this.resetState=function(){R=0,C=0,L=null,dt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const gl="ABCDEFGHJKLMNPRSTUVWXYZ",vl=["DISTRITO CAPITAL","MIRANDA","CARABOBO","ARAGUA","LA GUAIRA","ZULIA","LARA"],_l=["CHACAÍTO · PETARE","PLAZA VZLA · ALTAMIRA","SILENCIO · LAS MERCEDES","EL VALLE · CHACAÍTO","LA CALIFORNIA · CATIA"],tv=[{bg:"#1e1b4b",accent:"#facc15",title:"AREPAS 24 HORAS",sub:"REINA PEPIADA · PABELLÓN",emoji:"🫓"},{bg:"#7f1d1d",accent:"#fbbf24",title:"EMPANADAS EXPRESS",sub:"CAZÓN · MECHADA · QUESO",emoji:"🥟"},{bg:"#064e3b",accent:"#34d399",title:"REPUESTOS EL CHIVO",sub:"CAUCHOS · CADENAS · ESCAPES",emoji:"🔧"},{bg:"#0f172a",accent:"#38bdf8",title:"CAFÉ EL ÁVILA",sub:"MARRÓN CLARITO · NEGRITO",emoji:"☕"},{bg:"#4c1d95",accent:"#f472b6",title:"TEQUEÑOS LA FAJARDO",sub:"FULL QUESO · SALSA TÁRTARA",emoji:"🧀"},{bg:"#7c2d12",accent:"#fde047",title:"MOTO-PIEZAS CRIOLLO",sub:"BERA · EMPIRE · KLR",emoji:"🏍️"}];function Bn(){return gl[Math.floor(Math.random()*gl.length)]}function Ui(){return String(Math.floor(Math.random()*10))}function ev(i){return i?`${Ui()}${Ui()}${Bn()}${Bn()}${Ui()}${Bn()}${Bn()}`:`${Bn()}${Bn()}${Ui()}${Ui()}${Ui()}${Bn()}${Bn()}`}const nv=[],iv=[],ds=[],fr=[];function sv(i){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle=i?"#fef3c7":"#f8fafc",e.fillRect(0,0,256,128),e.fillStyle="#0f3d91",e.fillRect(0,0,256,26),e.fillStyle="#facc15",e.fillRect(0,26,85,5),e.fillStyle="#1d4ed8",e.fillRect(85,26,86,5),e.fillStyle="#dc2626",e.fillRect(171,26,85,5),e.fillStyle="#ffffff",e.font="bold 12px Arial, sans-serif",e.textAlign="center",e.fillText("REPÚBLICA BOLIVARIANA DE VENEZUELA",128,17),e.fillStyle=i?"rgba(217, 119, 6, 0.14)":"rgba(148, 163, 184, 0.22)",e.beginPath(),e.moveTo(94,48),e.lineTo(132,42),e.lineTo(166,52),e.lineTo(156,78),e.lineTo(136,98),e.lineTo(112,92),e.lineTo(90,72),e.closePath(),e.fill(),e.strokeStyle="#1e293b",e.lineWidth=5,e.strokeRect(3,3,250,122);const n=ev(i);e.fillStyle="#0f172a",e.font='900 46px "Arial Black", Impact, monospace',e.textAlign="center",e.fillText(n,128,86);const s=i?"TRANSPORTE PÚBLICO":vl[Math.floor(Math.random()*vl.length)];e.fillStyle=i?"#9a3412":"#1e3a8a",e.font="900 15px Arial, sans-serif",e.fillText(s,128,114);const r=new Oe(t);return r.colorSpace=ve,r}function yr(i){const t=i?iv:nv;if(t.length<14){const n=sv(i);return t.push(n),n}return t[Math.floor(Math.random()*t.length)]}function rv(){if(ds.length<_l.length){const i=_l[ds.length],t=document.createElement("canvas");t.width=256,t.height=96;const e=t.getContext("2d");e.fillStyle="#182130",e.fillRect(0,0,256,96),e.fillStyle="#facc15",e.fillRect(0,0,256,8),e.fillStyle="#1d4ed8",e.fillRect(0,8,256,8),e.fillStyle="#dc2626",e.fillRect(0,16,256,8),e.fillStyle="#fde047",e.font="900 17px Arial, sans-serif",e.textAlign="center",e.fillText(i,128,52),e.fillStyle="#e2e8f0",e.font="italic bold 14px Arial, sans-serif",e.fillText("★ DIOS ME GUÍA ★",128,78);const n=new Oe(t);return n.colorSpace=ve,ds.push(n),n}return ds[Math.floor(Math.random()*ds.length)]}function av(i){if(fr.length===0)for(const t of tv){const e=document.createElement("canvas");e.width=512,e.height=192;const n=e.getContext("2d");n.fillStyle=t.bg,n.fillRect(0,0,512,192),n.strokeStyle=t.accent,n.lineWidth=10,n.strokeRect(8,8,496,176),n.font="86px Arial, sans-serif",n.textAlign="left",n.fillText(t.emoji,28,128),n.fillStyle=t.accent,n.font='900 36px "Arial Black", Impact, sans-serif',n.fillText(t.title,134,88),n.fillStyle="#f8fafc",n.font="bold 21px Arial, sans-serif",n.fillText(t.sub,134,134);const s=new Oe(e);s.colorSpace=ve,fr.push(s)}return fr[i%fr.length]}let Ea=null;function ov(){if(Ea)return Ea;const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#dcdcdc",t.fillRect(0,0,128,256);for(let n=0;n<256;n+=32){t.fillStyle="rgba(0, 0, 0, 0.16)",t.fillRect(0,n,128,5),t.fillStyle="rgba(255, 255, 255, 0.12)",t.fillRect(0,n+5,128,2);for(let s=10;s<120;s+=30)t.fillStyle="rgba(15, 23, 42, 0.45)",t.fillRect(s,n+10,18,16)}const e=new Oe(i);return e.wrapS=Wn,e.wrapT=Wn,e.colorSpace=ve,Ea=e,e}let Aa=null;function Sr(){if(Aa)return Aa;const i=document.createElement("canvas");i.width=64,i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,6,32,32,30);e.addColorStop(0,"rgba(0, 0, 0, 0.68)"),e.addColorStop(.65,"rgba(0, 0, 0, 0.32)"),e.addColorStop(1,"rgba(0, 0, 0, 0.0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new Oe(i);return Aa=n,n}const xl=new Map;function cv(i,t){const e=`${i}_${t}`,n=xl.get(e);if(n)return n;const s=document.createElement("canvas");s.width=64,s.height=64;const r=s.getContext("2d"),a=r.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,i),a.addColorStop(.28,t),a.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=a,r.fillRect(0,0,64,64);const o=new Oe(s);return o.colorSpace=ve,xl.set(e,o),o}function un(i,t,e,n=e,s=.85){const r=new hh({map:cv(i,t),blending:Pa,transparent:!0,opacity:s,depthWrite:!1}),a=new Ed(r);return a.scale.set(e,n,1),a}class lv{constructor(t){I(this,"pmrem");I(this,"cache",new Map);this.pmrem=new So(t),this.pmrem.compileEquirectangularShader()}applyToScene(t,e,n){const s=`${e}_${n}`;let r=this.cache.get(s);if(!r){const a=new lh,o=document.createElement("canvas");o.width=32,o.height=128;const c=o.getContext("2d"),l=c.createLinearGradient(0,0,0,128);e==="day"?n==="rain"?(l.addColorStop(0,"#334155"),l.addColorStop(.5,"#64748b"),l.addColorStop(.55,"#334155"),l.addColorStop(1,"#1e293b")):(l.addColorStop(0,"#1d75d8"),l.addColorStop(.42,"#93d5ff"),l.addColorStop(.52,"#fff7d6"),l.addColorStop(.6,"#4b5563"),l.addColorStop(1,"#1f2937")):e==="night"?(l.addColorStop(0,"#040714"),l.addColorStop(.4,"#111b3b"),l.addColorStop(.52,"#3b4a7a"),l.addColorStop(.58,"#1e293b"),l.addColorStop(1,"#090d1a")):(l.addColorStop(0,"#1d1038"),l.addColorStop(.35,"#9d3666"),l.addColorStop(.5,"#ffad4d"),l.addColorStop(.56,"#ffd670"),l.addColorStop(.64,"#3a2b3d"),l.addColorStop(1,"#181421")),c.fillStyle=l,c.fillRect(0,0,32,128);const h=new Oe(o);h.colorSpace=ve;const d=new T(new _e(20,16,12),new pt({map:h,side:Fe}));a.add(d);const f=e==="night"?16765312:e==="day"?16777215:16765557,u=new T(new tt(6,2.5,1),new pt({color:f}));if(u.position.set(-4,6,-12),a.add(u),e!=="day"){const v=new pt({color:16762987});for(const g of[-10,10]){const p=new T(new tt(.8,1.5,14),v);p.position.set(g,4,0),a.add(p)}}r=this.pmrem.fromScene(a,.03).texture,this.cache.set(s,r),h.dispose()}t.environment=r}}function ei(i,t,e=.12){const n=new Xo;n.moveTo(i[0][0],i[0][1]);for(let a=1;a<i.length;a++)n.lineTo(i[a][0],i[a][1]);n.closePath();const s=Math.max(.2,t-e*2),r=new Nr(n,{depth:s,bevelEnabled:!0,bevelThickness:e,bevelSize:e*.85,bevelSegments:3,curveSegments:8});return r.translate(0,0,-s/2),r.rotateY(Math.PI/2),r.computeVertexNormals(),r}let pr=null;function Ml(){if(pr)return pr;const i=ei([[-2.12,.36],[2.08,.36],[2.16,.62],[2.02,.92],[1.08,1.02],[-1.32,1.02],[-2.08,.96],[-2.16,.68]],1.96,.13),t=ei([[-1.45,.96],[1.05,.96],[.48,1.56],[-.78,1.56],[-1.42,1.04]],1.62,.1),e=ei([[-2.35,.42],[2.32,.42],[2.42,.72],[2.26,1.18],[1.15,1.24],[-2.28,1.24],[-2.38,.85]],2.14,.14),n=ei([[-2.2,1.16],[1.12,1.16],[.62,1.92],[-1.85,1.92],[-2.22,1.28]],1.9,.12),s=ei([[-2.36,.42],[2.34,.42],[2.42,.72],[2.28,1.14],[1.15,1.2],[-2.34,1.16],[-2.38,.75]],2.1,.13),r=ei([[-.25,1.12],[1.18,1.12],[.65,1.84],[-.2,1.84]],1.84,.1),a=ei([[-3.38,.44],[3.32,.44],[3.44,.85],[3.35,1.55],[2.95,2.52],[-3.12,2.54],[-3.4,2.28],[-3.42,.85]],2.44,.16);return pr={sedanBody:i,sedanCabin:t,suvBody:e,suvCabin:n,pickupBody:s,pickupCabin:r,busetaBody:a},pr}class hv{constructor(t){I(this,"scene");I(this,"particles",[]);I(this,"sparkGeo",new Ds(.08,0));I(this,"sprayGeo",new _e(.11,6,6));I(this,"maxParticles",75);this.scene=t}clear(){for(const t of this.particles)this.scene.remove(t.mesh);this.particles=[]}emitSparks(t,e,n,s=10){for(let r=0;r<s&&!(this.particles.length>=this.maxParticles);r++){const a=new pt({color:Math.random()<.5?16707722:16739125,transparent:!0,opacity:1}),o=new T(this.sparkGeo,a);o.position.set(t,e,n),this.scene.add(o),this.particles.push({mesh:o,vx:(Math.random()-.5)*9,vy:2.5+Math.random()*5.5,vz:4+Math.random()*10,age:0,maxAge:.35+Math.random()*.25,baseScale:.7+Math.random()*.8,gravity:18})}}emitWaterSpray(t,e,n){if(this.particles.length>=this.maxParticles)return;const s=new pt({color:14412542,transparent:!0,opacity:.42}),r=new T(this.sprayGeo,s);r.position.set(t+(Math.random()-.5)*.35,.14,e+.85),this.scene.add(r),this.particles.push({mesh:r,vx:(Math.random()-.5)*2.2,vy:1.1+Math.random()*1.4,vz:n*.42+4,age:0,maxAge:.28+Math.random()*.18,baseScale:.9+Math.random()*.7,gravity:6.5})}emitTurboTrail(t,e,n){if(this.particles.length>=this.maxParticles)return;const s=new pt({color:n,transparent:!0,opacity:.75}),r=new T(this.sparkGeo,s);r.position.set(t+.28+(Math.random()-.5)*.12,.44,e+1.1),this.scene.add(r),this.particles.push({mesh:r,vx:(Math.random()-.5)*1.2,vy:.3+Math.random()*.8,vz:14+Math.random()*8,age:0,maxAge:.22+Math.random()*.12,baseScale:.9+Math.random()*.6,gravity:0})}update(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];n.age+=t,n.vy-=n.gravity*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y=Math.max(.04,n.mesh.position.y+n.vy*t),n.mesh.position.z+=n.vz*t;const s=n.age/n.maxAge,r=n.mesh.material;r.opacity=Math.max(0,(1-s)*.85),n.mesh.scale.setScalar(n.baseScale*(1+s*.8)),n.age>=n.maxAge&&(this.scene.remove(n.mesh),r.dispose(),this.particles.splice(e,1))}}}const Pe=17,yl=3.4,Sl=-6.8,wo=-5.1,ni=[-3.4,0,3.4,6.8],bl=[6.8],Cr=-7.65,Ts=7.65,Ke=55,uv=9,wl=[["CHACAÍTO","ALTAMIRA","→"],["PLAZA VZLA","SABANA GRANDE","↑"],["LAS MERCEDES","CHUAO","→"],["PETARE","LA CALIFORNIA","↑"],["EL VALLE","AUTOPISTA","←"],["LOS CORTIJOS","BOLEÍTA","→"],["PARQUE CENTRAL","BELLAS ARTES","↑"]];class dv{constructor(t){I(this,"scene");I(this,"chunks",[]);I(this,"sunGroup");I(this,"avilaGroup");I(this,"signCounter",0);I(this,"roadTexOffset",0);I(this,"hemiLight");I(this,"sunLight");I(this,"backLight");I(this,"skyCanvas");I(this,"skyTex");I(this,"sunMesh");I(this,"haloMesh");I(this,"cloudMat");I(this,"starsPoints");I(this,"mountainMatFar");I(this,"mountainMatNear");I(this,"roadMaterial");I(this,"roadPuddleTex");I(this,"groundMat");I(this,"lampGlowMat");I(this,"lampHalos",[]);I(this,"windowMat");I(this,"rainLines");I(this,"rainPositions");I(this,"rainCount",520);I(this,"isRaining",!1);I(this,"guacamayas",[]);I(this,"guacamayaTimer",2.5);I(this,"currentTimeOfDay","sunset");I(this,"worldClock",0);this.scene=t,this.groundMat=new ge({color:3877428,flatShading:!0}),this.lampGlowMat=new pt({color:16765312}),this.windowMat=new pt({color:16765557}),t.fog=new ai(14248771,.0046),t.background=new Vt(2956110),this.setupLighting(),this.sunGroup=this.createSunsetSky(),this.avilaGroup=this.createElAvilaRange(),this.roadMaterial=this.createRoadMaterial(),this.buildRoadChunks(),this.createRainSystem(),this.setAtmosphere("sunset","clear")}setupLighting(){this.hemiLight=new df(16757885,2891840,1.15),this.scene.add(this.hemiLight),this.sunLight=new Xc(16753755,1.85),this.sunLight.position.set(-45,38,-120),this.scene.add(this.sunLight),this.backLight=new Xc(7166671,.55),this.backLight.position.set(30,20,60),this.scene.add(this.backLight)}createSunsetSky(){const t=new kt;this.skyCanvas=document.createElement("canvas"),this.skyCanvas.width=32,this.skyCanvas.height=256,this.skyTex=new Oe(this.skyCanvas),this.skyTex.colorSpace=ve;const e=new _e(420,20,16),n=new pt({map:this.skyTex,side:Fe,fog:!1,depthWrite:!1}),s=new T(e,n);t.add(s);const r=new Gn(32,24),a=new pt({color:16765545,fog:!1});this.sunMesh=new T(r,a),this.sunMesh.position.set(-42,42,-340),t.add(this.sunMesh);const o=new Gn(56,24),c=new pt({color:16743225,transparent:!0,opacity:.28,fog:!1});this.haloMesh=new T(o,c),this.haloMesh.position.set(-42,42,-342),t.add(this.haloMesh);const l=260,h=new Float32Array(l*3);for(let u=0;u<l;u++){const m=Math.random()*Math.PI*2,v=Math.random()*Math.PI*.42,g=370;h[u*3]=g*Math.sin(v)*Math.cos(m),h[u*3+1]=g*Math.cos(v),h[u*3+2]=g*Math.sin(v)*Math.sin(m)}const d=new Ae;d.setAttribute("position",new Ye(h,3)),this.starsPoints=new Pd(d,new fh({color:16777215,size:2.2,fog:!1})),this.starsPoints.visible=!1,t.add(this.starsPoints),this.cloudMat=new pt({color:16752747,transparent:!0,opacity:.45,fog:!1});const f=new _e(1,10,8);for(let u=0;u<12;u++){const m=new kt,v=12+u%4*5;for(let g=0;g<3;g++){const p=new T(f,this.cloudMat);p.scale.set(v*(g===1?1.15:.78),3.4+(g===1?1.8:0),5),p.position.set((g-1)*v*.72,g===1?1.2:0,0),m.add(p)}m.position.set(-185+u*35,56+u%3*14,-290-u%3*18),t.add(m)}return this.scene.add(t),t}createElAvilaRange(){const t=new kt;this.mountainMatFar=new Ut({color:3877977,roughness:.94,metalness:.02,fog:!1}),this.mountainMatNear=new Ut({color:3099463,roughness:.92,metalness:.02,fog:!1});const e=(c,l,h,d,f)=>{const u=new fe(c,l,68,16);u.rotateX(-Math.PI/2);const m=u.attributes.position;for(let v=0;v<m.count;v++){const g=m.getX(v),p=m.getZ(v),S=1-Math.pow(Math.abs(p)/(l*.5),1.6),M=Math.max(0,1-Math.pow(Math.abs(g)/(c*.5),3.2)),_=Math.sin(g*.017+d)*.42+.58,D=Math.sin(g*.043+d*2.1)*.25,R=Math.cos(g*.088+p*.035+d)*.14,C=Math.exp(-Math.pow((g+88)/55,2))*.45,L=Math.exp(-Math.pow((g-95)/60,2))*.38,b=Math.max(0,(_+D+R+C+L)*S*M*h);m.setY(v,b-6)}return u.computeVertexNormals(),new T(u,f)},n=e(620,140,118,.8,this.mountainMatFar);n.position.set(0,0,-310),t.add(n);const s=e(560,125,92,2.3,this.mountainMatNear);s.position.set(-15,0,-255),t.add(s);const r=e(340,95,64,4.1,this.mountainMatNear);r.rotation.y=Math.PI/2,r.position.set(-148,0,-110),t.add(r);const a=new T(new Ht(3,3.2,16,14),new pt({color:16770237,fog:!1}));a.position.set(-88,108,-252),t.add(a);const o=un("rgba(255,80,80,1)","rgba(255,30,30,0.5)",12,12,.9);return o.position.set(-88,117.5,-252),t.add(o),this.scene.add(t),t}createRoadMaterial(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const n=e.getContext("2d");n.fillStyle="#30323c",n.fillRect(0,0,1024,1024);for(let l=0;l<6500;l++){const h=Math.random()*1024,d=Math.random()*1024;n.fillStyle=Math.random()>.5?"rgba(255,255,255,0.032)":"rgba(0,0,0,0.085)",n.fillRect(h,d,3,6)}n.fillStyle="rgba(14, 15, 22, 0.24)";const s=[102,307,512,717,922];for(const l of s)n.fillRect(l-36,0,20,1024),n.fillRect(l+16,0,20,1024);n.fillStyle="rgba(220, 38, 38, 0.14)",n.fillRect(12,0,184,1024),n.fillStyle="rgba(255, 224, 102, 0.65)";for(let l=140;l<1024;l+=512)n.fillRect(94,l,16,76),n.beginPath(),n.moveTo(66,l+72),n.lineTo(138,l+72),n.lineTo(102,l+124),n.closePath(),n.fill();n.fillStyle="#ececec",n.fillRect(8,0,10,1024),n.fillRect(1006,0,10,1024),n.fillStyle="#f5c242",n.fillRect(196,0,8,1024),n.fillRect(210,0,8,1024),n.fillStyle="#e8e8e8";const r=[410,614,819];for(const l of r)for(let h=0;h<1024;h+=128)n.fillRect(l-4,h+20,10,68);const a=new Oe(e);a.wrapS=zn,a.wrapT=Wn,a.repeat.set(1,3),a.anisotropy=8,a.colorSpace=ve;const o=document.createElement("canvas");o.width=256,o.height=256;const c=o.getContext("2d");c.fillStyle="#d4d4d4",c.fillRect(0,0,256,256);for(let l=0;l<28;l++){const h=Math.random()*256,d=Math.random()*256,f=10+Math.random()*22,u=18+Math.random()*38,m=c.createRadialGradient(h,d,2,h,d,Math.max(f,u));m.addColorStop(0,"rgba(30, 30, 30, 0.85)"),m.addColorStop(1,"rgba(210, 210, 210, 0)"),c.fillStyle=m,c.fillRect(h-u,d-u,u*2,u*2)}for(let l=0;l<1800;l++)c.fillStyle=Math.random()>.5?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.08)",c.fillRect(Math.random()*256,Math.random()*256,2,4);return this.roadPuddleTex=new Oe(o),this.roadPuddleTex.wrapS=Wn,this.roadPuddleTex.wrapT=Wn,this.roadPuddleTex.repeat.set(1,3),new Ut({map:a,bumpMap:this.roadPuddleTex,bumpScale:.04,roughnessMap:this.roadPuddleTex,roughness:.86,metalness:.06})}buildRoadChunks(){for(let t=0;t<uv;t++){const e=35-t*Ke,n=this.createChunkMesh(t);n.position.z=e,this.scene.add(n),this.chunks.push({group:n,zStart:e})}}createChunkMesh(t){const e=new kt,n=new fe(Pe,Ke),s=new T(n,this.roadMaterial);s.rotation.x=-Math.PI/2,s.position.set(0,0,-Ke/2),e.add(s);const r=new T(new fe(140,Ke),this.groundMat);r.rotation.x=-Math.PI/2,r.position.set(-Pe/2-70,-.35,-Ke/2),e.add(r);const a=new T(new fe(140,Ke),this.groundMat);a.rotation.x=-Math.PI/2,a.position.set(Pe/2+70,-.35,-Ke/2),e.add(a);const o=new Ut({color:10853010,roughness:.88,metalness:.04}),c=new Ut({color:16036890,roughness:.5}),l=new Xo;l.moveTo(-.42,0),l.lineTo(.42,0),l.lineTo(.32,.32),l.lineTo(.18,1.06),l.lineTo(-.18,1.06),l.lineTo(-.32,.32),l.closePath();const h=new Nr(l,{depth:Ke,bevelEnabled:!1});h.translate(0,0,-Ke);for(const f of[-1,1]){const u=new T(h,o);u.position.set(f*(Pe/2+.38),0,0),e.add(u);for(let m=-6;m>-Ke;m-=14){const v=new T(new tt(.4,.14,3.2),c);v.position.set(f*(Pe/2+.38),1.02,m),e.add(v)}}const d=new Ut({color:6580340,roughness:.45,metalness:.55});for(const f of[-12,-40])for(const u of[-1,1]){const m=new T(new Ht(.1,.14,7.6,8),d);m.position.set(u*(Pe/2+1.05),3.8,f),e.add(m);const v=new T(new tt(1.9,.14,.14),d);v.position.set(u*(Pe/2+.2),7.5,f),e.add(v);const g=new T(new tt(.65,.18,.32),this.lampGlowMat);g.position.set(u*(Pe/2-.55),7.36,f),e.add(g);const p=un("rgba(255,220,140,0.9)","rgba(255,155,60,0.35)",4.6,4.6,.72);p.position.set(u*(Pe/2-.55),7.22,f),e.add(p),this.lampHalos.push(p)}if(this.populateScenery(e,t),t%3===1){const f=this.createHighwayGantry(this.signCounter++);f.position.set(0,0,-26),e.add(f)}else if(t%3===2){const f=t%2===0?1:-1,u=this.createBillboard(t,f);u.position.set(f*(Pe/2+5.8),0,-28),e.add(u)}return e}createBillboard(t,e){const n=new kt,s=new Ut({color:4674921,roughness:.6,metalness:.4}),r=new T(new Ht(.26,.32,9.2,6),s);r.position.y=4.6,n.add(r);const a=new T(new tt(8.6,3.4,.35),s);a.position.set(0,9.6,0),a.rotation.y=e*-.22,n.add(a);const o=new T(new fe(8.3,3.15),new pt({map:av(t)}));return o.position.set(0,9.6,.2),o.rotation.y=e*-.22,n.add(o),n}populateScenery(t,e){const n=[12084814,13930086,8019058,13073496,6114411,10245448],s=ov(),r=new Ut({color:4674921,roughness:.7}),a=new ge({color:7229244,flatShading:!0}),o=new ge({color:3043136,flatShading:!0});for(const c of[-1,1]){for(let l=0;l<3;l++){const h=Math.abs(Math.sin((e+1)*19.3+l*7.1+c*3.7)),d=6+h*10,f=8+h*13%7,u=9+h*37%28,m=n[Math.floor(h*n.length)%n.length],v=new T(new tt(d,u,f),new Ut({color:m,map:s,roughness:.82,metalness:.05})),g=c*(Pe/2+10+d*.5+l%2*8),p=-8-l*17;v.position.set(g,u*.5-.5,p),t.add(v);const S=new T(new tt(d*.35,2.2,f*.35),r);S.position.set(g,u+.5,p),t.add(S);const M=Math.min(4,Math.floor(u/5));for(let _=0;_<M;_++)if((_+l+e)%2===0){const D=new T(new tt(.25,1.1,f*.55),this.windowMat);D.position.set(g-c*(d*.5+.05),3.5+_*4.5,p),t.add(D)}}for(let l=0;l<2;l++){const h=new kt,d=6.5+(e+l)%3*1.4,f=new T(new Ht(.18,.34,d,5),a);f.position.y=d*.5,f.rotation.z=c*-.08,h.add(f);for(let u=0;u<5;u++){const m=u/5*Math.PI*2+e,v=new T(new Rn(.65,3.2,4),o);v.position.set(Math.cos(m)*1.1,d+.1,Math.sin(m)*1.1),v.rotation.z=Math.cos(m)*-1.15,v.rotation.x=Math.sin(m)*1.15,h.add(v)}h.position.set(c*(Pe/2+3.6+l*1.6),0,-14-l*26),t.add(h)}}}createHighwayGantry(t){const e=new kt,n=new ge({color:8159370,flatShading:!0});for(const h of[-1,1]){const d=new T(new tt(.55,8.6,.55),n);d.position.set(h*(Pe/2+1.2),4.3,0),e.add(d)}const s=new T(new tt(Pe+3,.55,.55),n);s.position.set(0,8.2,0),e.add(s);const r=wl[t%wl.length],a=document.createElement("canvas");a.width=512,a.height=144;const o=a.getContext("2d");o.fillStyle="#0e6b3e",o.fillRect(0,0,512,144),o.strokeStyle="#ffffff",o.lineWidth=8,o.strokeRect(8,8,496,128),o.fillStyle="#ffffff",o.font='900 40px "Arial Black", Impact, sans-serif',o.textAlign="left",o.fillText(r[0],30,62),o.font="700 30px Arial, sans-serif",o.fillStyle="#ffd966",o.fillText(r[1],30,110),o.font="900 66px Arial, sans-serif",o.fillStyle="#ffffff",o.textAlign="right",o.fillText(r[2],478,96);const c=new Oe(a);c.colorSpace=ve;const l=new T(new tt(9.6,2.5,.22),new pt({map:c}));return l.position.set(0,7.6,.35),e.add(l),e}createRainSystem(){this.rainPositions=new Float32Array(this.rainCount*6);for(let n=0;n<this.rainCount;n++)this.resetRaindrop(n,!0);const t=new Ae;t.setAttribute("position",new Ye(this.rainPositions,3));const e=new dh({color:13363455,transparent:!0,opacity:.52});this.rainLines=new Cd(t,e),this.rainLines.visible=!1,this.scene.add(this.rainLines)}resetRaindrop(t,e){const n=(Math.random()-.5)*34,s=e?Math.random()*18:14+Math.random()*6,r=-Math.random()*68,a=t*6;this.rainPositions[a]=n,this.rainPositions[a+1]=s,this.rainPositions[a+2]=r,this.rainPositions[a+3]=n-.14,this.rainPositions[a+4]=s-1.15,this.rainPositions[a+5]=r+.55}paintSkyGradient(t){const e=this.skyCanvas.getContext("2d"),n=e.createLinearGradient(0,0,0,256);for(const[s,r]of t)n.addColorStop(s,r);e.fillStyle=n,e.fillRect(0,0,32,256),this.skyTex.needsUpdate=!0}setAtmosphere(t,e){this.currentTimeOfDay=t,this.isRaining=e==="rain",this.rainLines.visible=this.isRaining,t==="night"&&this.clearGuacamayas();const n=this.sunMesh.material,s=this.haloMesh.material,r=this.rainLines.material;t==="day"?(this.isRaining?(this.paintSkyGradient([[0,"#2c3e50"],[.4,"#4a6073"],[.72,"#73899c"],[1,"#8fa3b0"]]),this.scene.fog=new ai(7308438,.0085),this.scene.background=new Vt(4874355),this.hemiLight.color.setHex(12111328),this.hemiLight.groundColor.setHex(3818061),this.hemiLight.intensity=1.1,this.sunLight.color.setHex(14083829),this.sunLight.intensity=.95,this.sunLight.position.set(25,85,-70),this.backLight.color.setHex(9085880),this.backLight.intensity=.45,this.sunMesh.visible=!1,this.haloMesh.visible=!1,this.cloudMat.color.setHex(5399411),this.cloudMat.opacity=.82,this.lampGlowMat.color.setHex(16769177),this.windowMat.color.setHex(16769162),this.mountainMatFar.color.setHex(3822168),this.mountainMatNear.color.setHex(2640708),this.groundMat.color.setHex(3489852),r.color.setHex(14348543)):(this.paintSkyGradient([[0,"#0f5fb8"],[.35,"#2b8ae2"],[.68,"#7cc6f7"],[.88,"#d4f1ff"],[1,"#bfe6ff"]]),this.scene.fog=new ai(10409205,.0032),this.scene.background=new Vt(2853602),this.hemiLight.color.setHex(15267583),this.hemiLight.groundColor.setHex(5401436),this.hemiLight.intensity=1.45,this.sunLight.color.setHex(16774876),this.sunLight.intensity=2.2,this.sunLight.position.set(35,110,-80),this.backLight.color.setHex(10212351),this.backLight.intensity=.65,this.sunMesh.visible=!0,this.haloMesh.visible=!0,this.sunMesh.position.set(55,128,-320),this.haloMesh.position.set(55,128,-322),n.color.setHex(16775106),s.color.setHex(16770688),s.opacity=.3,this.cloudMat.color.setHex(16777215),this.cloudMat.opacity=.78,this.lampGlowMat.color.setHex(9410211),this.windowMat.color.setHex(5005944),this.mountainMatFar.color.setHex(3833196),this.mountainMatNear.color.setHex(2976335),this.groundMat.color.setHex(4873800)),this.starsPoints.visible=!1):t==="night"?(this.paintSkyGradient(this.isRaining?[[0,"#04060f"],[.5,"#0b1224"],[.85,"#17233b"],[1,"#1d2b44"]]:[[0,"#030510"],[.42,"#0a1026"],[.74,"#182447"],[.92,"#24315c"],[1,"#1c2442"]]),this.scene.fog=new ai(this.isRaining?989227:1054512,this.isRaining?.0095:.0056),this.scene.background=new Vt(395800),this.hemiLight.color.setHex(5007006),this.hemiLight.groundColor.setHex(1119524),this.hemiLight.intensity=.68,this.sunLight.color.setHex(8563455),this.sunLight.intensity=.65,this.sunLight.position.set(40,80,-110),this.backLight.color.setHex(16752451),this.backLight.intensity=.35,this.sunMesh.visible=!this.isRaining,this.haloMesh.visible=!this.isRaining,this.sunMesh.position.set(70,112,-335),this.haloMesh.position.set(70,112,-337),n.color.setHex(15660799),s.color.setHex(8037111),s.opacity=.22,this.starsPoints.visible=!this.isRaining,this.cloudMat.color.setHex(1977159),this.cloudMat.opacity=this.isRaining?.85:.4,this.lampGlowMat.color.setHex(16764782),this.windowMat.color.setHex(16769154),this.mountainMatFar.color.setHex(1185840),this.mountainMatNear.color.setHex(1451062),this.groundMat.color.setHex(1316388),r.color.setHex(10208511)):(this.paintSkyGradient(this.isRaining?[[0,"#1b142e"],[.35,"#422c4a"],[.68,"#7d4a54"],[1,"#6e4e57"]]:[[0,"#140c2e"],[.28,"#381d5c"],[.48,"#8d2f63"],[.64,"#df5c43"],[.77,"#ff9d47"],[.87,"#ffd573"],[1,"#c85a3a"]]),this.scene.fog=new ai(this.isRaining?7030096:14248771,this.isRaining?.0082:.0046),this.scene.background=new Vt(2956110),this.hemiLight.color.setHex(this.isRaining?12751754:16757885),this.hemiLight.groundColor.setHex(2891840),this.hemiLight.intensity=this.isRaining?.92:1.15,this.sunLight.color.setHex(16753755),this.sunLight.intensity=this.isRaining?1.05:1.85,this.sunLight.position.set(-45,38,-120),this.backLight.color.setHex(7166671),this.backLight.intensity=.55,this.sunMesh.visible=!this.isRaining,this.haloMesh.visible=!this.isRaining,this.sunMesh.position.set(-42,42,-340),this.haloMesh.position.set(-42,42,-342),n.color.setHex(16765545),s.color.setHex(16743225),s.opacity=.28,this.starsPoints.visible=!1,this.cloudMat.color.setHex(this.isRaining?5716813:16752747),this.cloudMat.opacity=this.isRaining?.8:.45,this.lampGlowMat.color.setHex(16765312),this.windowMat.color.setHex(16765557),this.mountainMatFar.color.setHex(3877977),this.mountainMatNear.color.setHex(3099463),this.groundMat.color.setHex(3877428),r.color.setHex(16767170)),this.roadMaterial.color.setHex(this.isRaining?9348028:16777215),this.roadMaterial.roughness=this.isRaining?.22:.86,this.roadMaterial.metalness=this.isRaining?.28:.05,this.roadMaterial.needsUpdate=!0;const a=t!=="day"||this.isRaining,o=t==="night"?.85:this.isRaining?.55:.5;for(const c of this.lampHalos)c.visible=a,c.material.opacity=o}clearGuacamayas(){for(const t of this.guacamayas)this.scene.remove(t.group);this.guacamayas=[]}spawnGuacamayaFlock(){const t=2+Math.floor(Math.random()*3),e=Math.random()<.5,n=12+Math.random()*14,s=-45-Math.random()*65,r=e?-48:48,a=(e?1:-1)*(12+Math.random()*6),o=Math.random()<.35;for(let c=0;c<t;c++){const l=this.createGuacamayaMesh(o);l.group.position.set(r-Math.sign(a)*c*3.8+(Math.random()-.5)*2,n+(Math.random()-.5)*3.2,s-c*3.2),l.group.rotation.y=e?Math.PI/2:-Math.PI/2,this.scene.add(l.group),this.guacamayas.push({group:l.group,leftWing:l.leftWing,rightWing:l.rightWing,vx:a,vy:(Math.random()-.5)*.8,vz:2.5+Math.random()*2.5,phase:Math.random()*Math.PI*2})}}createGuacamayaMesh(t){const e=new kt,n=new pt({color:t?15672124:959977}),s=new pt({color:16436245}),r=new pt({color:t?2450411:165063}),a=new pt({color:1976635}),o=new T(new tt(.45,.34,1.1),n);e.add(o);const c=new T(new tt(.42,.16,.95),s);c.position.y=-.14,e.add(c);const l=new T(new Rn(.18,1.75,4),r);l.rotation.x=Math.PI/2,l.position.set(0,0,-1.35),e.add(l);const h=new T(new Rn(.12,.32,4),a);h.rotation.x=-Math.PI/2,h.position.set(0,-.02,.68),e.add(h);const d=new tt(1.45,.08,.68);d.translate(-.72,0,0);const f=new T(d,n);f.position.set(-.18,.06,.05),e.add(f);const u=new tt(1.45,.08,.68);u.translate(.72,0,0);const m=new T(u,n);return m.position.set(.18,.06,.05),e.add(m),e.scale.setScalar(1.25),{group:e,leftWing:f,rightWing:m}}update(t,e=.016){this.worldClock+=e,this.roadTexOffset+=t;let n=1/0;for(const s of this.chunks)s.group.position.z+=t,s.group.position.z<n&&(n=s.group.position.z);for(const s of this.chunks)s.group.position.z>Ke+25&&(s.group.position.z=n-Ke,n=s.group.position.z);this.currentTimeOfDay!=="night"&&(this.guacamayaTimer-=e,this.guacamayaTimer<=0&&this.guacamayas.length<7&&(this.spawnGuacamayaFlock(),this.guacamayaTimer=5.5+Math.random()*6.5));for(let s=this.guacamayas.length-1;s>=0;s--){const r=this.guacamayas[s];r.group.position.x+=r.vx*e,r.group.position.y+=(r.vy+Math.sin(this.worldClock*3+r.phase)*.6)*e,r.group.position.z+=r.vz*e;const a=Math.sin(this.worldClock*11+r.phase)*.65;r.leftWing.rotation.z=-a,r.rightWing.rotation.z=a,(Math.abs(r.group.position.x)>78||r.group.position.z>25)&&(this.scene.remove(r.group),this.guacamayas.splice(s,1))}if(this.isRaining){const s=36*e,r=t*1.15;for(let a=0;a<this.rainCount;a++){const o=a*6;this.rainPositions[o+1]-=s,this.rainPositions[o+4]-=s,this.rainPositions[o+2]+=r,this.rainPositions[o+5]+=r,(this.rainPositions[o+1]<0||this.rainPositions[o+2]>4)&&this.resetRaindrop(a,!1)}this.rainLines.geometry.attributes.position.needsUpdate=!0}this.sunGroup.position.z=0,this.avilaGroup.position.z=0}}const Jo=[{id:"factory",name:"Original",price:0,swatch:"linear-gradient(135deg,#94a3b8,#475569)"},{id:"rojo",name:"Rojo Diablo",price:35,swatch:"#dc2626",primaryHex:14427686,accentHex:16707722},{id:"azul",name:"Azul Caribe",price:40,swatch:"#0284c7",primaryHex:165063,accentHex:3718648},{id:"amarillo",name:"Amarillo Taxi",price:45,swatch:"#eab308",primaryHex:15381256,accentHex:1579035},{id:"negro",name:"Negro Sigilo",price:65,swatch:"#18181b",primaryHex:1579035,accentHex:15680580},{id:"tricolor",name:"Dorado VIP",price:95,swatch:"linear-gradient(135deg,#facc15,#1d4ed8,#dc2626)",primaryHex:16096779,accentHex:2450411}],Ch=[{id:"none",name:"Sin Neón",price:0,swatch:"#1e293b"},{id:"cyan",name:"Neón Cian",price:55,swatch:"#00f5d4",neonHex:62932},{id:"magenta",name:"Neón Rosa",price:65,swatch:"#f43f5e",neonHex:16007006},{id:"gold",name:"Neón Oro",price:75,swatch:"#facc15",neonHex:16436245},{id:"lime",name:"Neón Tóxico",price:75,swatch:"#84cc16",neonHex:8702998}],Ph=[{id:"clasico",name:"Chaleco Clásico",price:0,swatch:"#ffe033",helmetHex:988970,vestHex:16769075},{id:"racing",name:"Casco Rojo Pro",price:40,swatch:"#ef4444",helmetHex:14427686,vestHex:16317180},{id:"delivery",name:"Estilo Yummy",price:50,swatch:"#10b981",helmetHex:16317180,vestHex:1096065},{id:"cyber",name:"Cyber Caracas",price:85,swatch:"#a855f7",helmetHex:8141549,vestHex:62932}],fi=[{id:"milan150",name:"BERA MILAN 150",cc:150,tag:"SCOOTER BÁSICA",description:"Tu scooter inicial. Automática, ágil en el tráfico y perfecta para arrancar.",price:0,baseTopSpeedKmh:72,speedPerEngineLvl:5,maxSpeedCapKmh:100,baseAccel:13,handlingMult:1.02,turboMult:.9,cargoStabilityBonus:.04,primaryColor:14753096,accentColor:16707722,swatchHex:"#e11d48",accentHex:"#fef08a",style:"scooter",enginePitchFactor:1.24,upgradeCostMult:1,tierIndex:0},{id:"horse150",name:"EMPIRE HORSE 150",cc:150,tag:"CLÁSICA MOTOTAXI",description:"Sincrónica guerrera: mejor empuje, parrilla más firme y respeto de la línea.",price:75,baseTopSpeedKmh:78,speedPerEngineLvl:4.5,maxSpeedCapKmh:100,baseAccel:15,handlingMult:1.08,turboMult:1,cargoStabilityBonus:.08,primaryColor:1928150,accentColor:3718648,swatchHex:"#1d6bd6",accentHex:"#38bdf8",style:"commuter",enginePitchFactor:1,upgradeCostMult:1.12,tierIndex:1},{id:"sbr200",name:"BERA SBR 200",cc:200,tag:"REINA DE PIRUETAS",description:"La 200cc más ágil de Caracas: culebreo rápido y salida explosiva hasta 100 km/h.",price:185,baseTopSpeedKmh:84,speedPerEngineLvl:4,maxSpeedCapKmh:100,baseAccel:17.5,handlingMult:1.18,turboMult:1.12,cargoStabilityBonus:.1,primaryColor:15906565,accentColor:16734558,swatchHex:"#f2b705",accentHex:"#ff595e",style:"sport",enginePitchFactor:1.1,upgradeCostMult:1.3,tierIndex:2},{id:"klr650",name:"KLR 650 CRIOLLA",cc:650,tag:"650CC DOBLE PROPÓSITO",description:"Salto a alta cilindrada: rompe la barrera de los 100 km/h y domina lluvia y carga.",price:390,baseTopSpeedKmh:124,speedPerEngineLvl:10,maxSpeedCapKmh:185,baseAccel:21.5,handlingMult:1.24,turboMult:1.32,cargoStabilityBonus:.24,primaryColor:2853438,accentColor:9754669,swatchHex:"#2b8a3e",accentHex:"#94d82d",style:"enduro",enginePitchFactor:.76,upgradeCostMult:1.5,tierIndex:3},{id:"r1fajardo",name:"YAMAHA R1 FAJARDO",cc:1e3,tag:"MISIL 1000CC",description:"Superbike pura de pista. Velocidad brutal, culebreo quirúrgico y llamarada de nitro.",price:760,baseTopSpeedKmh:165,speedPerEngineLvl:15,maxSpeedCapKmh:255,baseAccel:26.5,handlingMult:1.35,turboMult:1.55,cargoStabilityBonus:.14,primaryColor:8072383,accentColor:62932,swatchHex:"#7b2cbf",accentHex:"#00f5d4",style:"superbike",enginePitchFactor:1.3,upgradeCostMult:1.8,tierIndex:4}];function Pn(i){return fi.find(t=>t.id===i)??fi[0]}function ci(){return{engine:0,handling:0,exhaust:0,turbo:0,rack:0}}function Br(i,t){const e=i.baseTopSpeedKmh+t.engine*i.speedPerEngineLvl;return Math.min(i.maxSpeedCapKmh,Math.round(e))}function fv(i,t){return i>=4.8&&t>=8?"JEFE DE LA LÍNEA":i>=4.4&&t>=4?"LEYENDA DE LA FAJARDO":i>=4&&t>=2?"PANA CONFIABLE":"MOTOTAXISTA NOVATO"}const pv=[{key:"engine",name:"Motor y Cilindrada",icon:"⚙️",shortDesc:"Mejora la salida y velocidad punta (hasta 100 km/h en motos ≤200cc).",effectText:(i,t)=>`Vel. punta: ${Br(i,{...ci(),engine:t})} km/h`,baseCosts:[20,48,95,165]},{key:"handling",name:"Cauchos y Frenos",icon:"🛞",shortDesc:"Culebreo más preciso, frenada en seco y agarre en lluvia.",effectText:(i,t)=>`Manejo: ${Math.round((i.handlingMult+t*.14)*100)}%`,baseCosts:[18,42,85,150]},{key:"exhaust",name:"Escape Tronador",icon:"📢",shortDesc:"Más conductores te oyen y obedecen tu corneta en la autopista.",effectText:(i,t)=>`Respeto corneta: ${Math.round(52+t*9)}%`,baseCosts:[20,45,90,155]},{key:"turbo",name:"Turbo Criollo",icon:"🔥",shortDesc:"Aceleración explosiva y recarga más rápida al chupar espejo.",effectText:(i,t)=>`Empuje nitro: ${Math.round((i.turboMult+t*.18)*100)}%`,baseCosts:[24,55,110,185]},{key:"rack",name:"Parrilla Reforzada",icon:"📦",shortDesc:"Aguanta mejor bombonas pesadas y tortas delicadas.",effectText:(i,t)=>`Estabilidad carga: +${Math.round((i.cargoStabilityBonus+t*.16)*100)}%`,baseCosts:[16,38,78,135]}];function mv(i,t,e){const n=i.baseCosts[e]??999;return Math.round(n*t.upgradeCostMult/5)*5}const Lh="mototaxi_caracas_rush_v4",gv="mototaxi_caracas_rush_v3";function Ih(){return{milan150:ci(),horse150:ci(),sbr200:ci(),klr650:ci(),r1fajardo:ci()}}function Zo(){return{paint:"factory",neon:"none",gear:"clasico",ownedPaints:["factory"],ownedNeons:["none"],ownedGears:["clasico"]}}function Eo(){return{bank:0,completedJobs:0,bestCombo:1,reputation:3.8,selectedBikeId:"milan150",ownedBikes:["milan150"],bikeUpgrades:Ih(),cosmetics:Zo()}}function vv(i){return{engine:fs((i==null?void 0:i.engine)??0,0,4),handling:fs((i==null?void 0:i.handling)??0,0,4),exhaust:fs((i==null?void 0:i.exhaust)??0,0,4),turbo:fs((i==null?void 0:i.turbo)??0,0,4),rack:fs((i==null?void 0:i.rack)??0,0,4)}}function _v(){try{const i=localStorage.getItem(Lh)||localStorage.getItem(gv);if(!i)return Eo();const t=JSON.parse(i),e=new Set(fi.map(c=>c.id)),n=Array.isArray(t.ownedBikes)?t.ownedBikes.filter(c=>e.has(c)):["milan150"];n.includes("milan150")||n.unshift("milan150");const s=t.selectedBikeId&&n.includes(t.selectedBikeId)?t.selectedBikeId:n[0],r=Ih();if(t.bikeUpgrades)for(const c of fi)r[c.id]=vv(t.bikeUpgrades[c.id]);const a=Zo(),o=t.cosmetics?{paint:t.cosmetics.paint??a.paint,neon:t.cosmetics.neon??a.neon,gear:t.cosmetics.gear??a.gear,ownedPaints:Array.isArray(t.cosmetics.ownedPaints)?t.cosmetics.ownedPaints:a.ownedPaints,ownedNeons:Array.isArray(t.cosmetics.ownedNeons)?t.cosmetics.ownedNeons:a.ownedNeons,ownedGears:Array.isArray(t.cosmetics.ownedGears)?t.cosmetics.ownedGears:a.ownedGears}:a;return{bank:typeof t.bank=="number"?t.bank:0,completedJobs:typeof t.completedJobs=="number"?t.completedJobs:0,bestCombo:typeof t.bestCombo=="number"?t.bestCombo:1,reputation:typeof t.reputation=="number"?Math.max(3,Math.min(5,t.reputation)):3.8,selectedBikeId:s,ownedBikes:n,bikeUpgrades:r,cosmetics:o}}catch{return Eo()}}function Vi(i){try{localStorage.setItem(Lh,JSON.stringify(i))}catch{}}function fs(i,t,e){return Math.max(t,Math.min(e,Math.floor(i)))}class xv{constructor(t){I(this,"root");I(this,"barPivot");I(this,"headlightGlow");I(this,"headlightBeam");I(this,"headlightTarget");I(this,"mirrorGlassMat");I(this,"phoneCanvas");I(this,"phoneCtx");I(this,"phoneTex");I(this,"lastPhoneDraw",0);I(this,"fairingMat");I(this,"accentMat");I(this,"barMat");I(this,"windscreen");I(this,"handguardsGroup");I(this,"crossbarMesh");I(this,"turboGlowLeft");I(this,"turboGlowRight");I(this,"activeBikeId","milan150");I(this,"dashboards");I(this,"milanNeedle");I(this,"horseSpeedNeedle");I(this,"horseRpmNeedle");I(this,"sbrTachNeedle");I(this,"dashCanvas");I(this,"dashCtx");I(this,"dashTex");I(this,"lastDashDraw",0);I(this,"shiftLightMesh");this.root=new kt,this.barPivot=new kt,this.root.add(this.barPivot);const e=new ge({color:1974312,flatShading:!0});this.barMat=new ge({color:13225689,flatShading:!0});const n=new ge({color:1315864,flatShading:!0});this.fairingMat=new ge({color:13183530,flatShading:!0}),this.accentMat=new ge({color:16234289,flatShading:!0}),this.mirrorGlassMat=new pt({color:10054023});const s=new T(new tt(.48,.22,.36),this.fairingMat);s.position.set(0,-.24,-.58),s.rotation.x=.22,this.barPivot.add(s);const r=new T(new tt(.49,.045,.37),this.accentMat);r.position.set(0,-.19,-.58),r.rotation.x=.22,this.barPivot.add(r);const a=new pt({color:1774896,transparent:!0,opacity:.55});this.windscreen=new T(new tt(.38,.18,.03),a),this.windscreen.position.set(0,-.1,-.68),this.windscreen.rotation.x=-.45,this.barPivot.add(this.windscreen),this.handguardsGroup=new kt;for(const u of[-1,1]){const m=new T(new tt(.18,.075,.04),this.fairingMat);m.position.set(u*.44,-.115,-.35),m.rotation.y=u*.24,this.handguardsGroup.add(m);const v=new T(new tt(.185,.02,.045),this.accentMat);v.position.set(u*.44,-.095,-.352),v.rotation.y=u*.24,this.handguardsGroup.add(v)}this.handguardsGroup.visible=!1,this.barPivot.add(this.handguardsGroup);const o=new T(new Ht(.018,.018,.38,8),this.barMat);o.rotation.z=Math.PI/2,o.position.set(0,-.165,-.34),this.barPivot.add(o),this.crossbarMesh=new T(new Ht(.025,.025,.26,8),this.accentMat),this.crossbarMesh.rotation.z=Math.PI/2,this.crossbarMesh.position.set(0,-.145,-.33),this.crossbarMesh.visible=!1,this.barPivot.add(this.crossbarMesh);for(const u of[-1,1]){const m=new T(new Ht(.017,.017,.34,8),this.barMat);m.rotation.z=Math.PI/2-u*.14,m.rotation.y=u*.22,m.position.set(u*.31,-.14,-.3),this.barPivot.add(m);const v=new T(new Ht(.026,.026,.18,8),n);v.rotation.z=Math.PI/2-u*.14,v.rotation.y=u*.22,v.position.set(u*.45,-.125,-.265),this.barPivot.add(v);const g=new T(new tt(.14,.012,.02),this.barMat);g.position.set(u*.42,-.135,-.33),g.rotation.y=u*.25,this.barPivot.add(g);const p=new T(new Ht(.008,.008,.18,6),e);p.position.set(u*.37,-.04,-.34),p.rotation.z=u*-.42,this.barPivot.add(p);const S=new T(new tt(.15,.085,.025),e);S.position.set(u*.45,.04,-.35),S.rotation.y=u*-.25,this.barPivot.add(S);const M=new T(new fe(.13,.068),this.mirrorGlassMat);M.position.set(u*.45,.04,-.336),M.rotation.y=u*-.25,this.barPivot.add(M)}this.dashCanvas=document.createElement("canvas"),this.dashCanvas.width=256,this.dashCanvas.height=144,this.dashCtx=this.dashCanvas.getContext("2d"),this.dashTex=new Oe(this.dashCanvas),this.dashTex.colorSpace=ve,this.dashboards={milan150:this.buildMilanDash(e),horse150:this.buildHorseDash(e),sbr200:this.buildSbrDash(e),klr650:this.buildKlrDash(e),r1fajardo:this.buildR1Dash(e)};for(const u of Object.keys(this.dashboards))this.dashboards[u].visible=u==="milan150",this.barPivot.add(this.dashboards[u]);const c=new kt;c.position.set(.165,-.098,-.405),c.rotation.x=-.42,c.rotation.y=-.18,c.rotation.z=-.05;const l=new T(new tt(.14,.225,.02),e);c.add(l),this.phoneCanvas=document.createElement("canvas"),this.phoneCanvas.width=256,this.phoneCanvas.height=400,this.phoneCtx=this.phoneCanvas.getContext("2d"),this.phoneTex=new Oe(this.phoneCanvas),this.phoneTex.colorSpace=ve;const h=new T(new fe(.125,.2),new pt({map:this.phoneTex}));h.position.z=.011,c.add(h);const d=new ge({color:16234289,flatShading:!0});for(const u of[-.084,.084]){const m=new T(new tt(.15,.012,.025),d);m.position.set(0,u,.002),c.add(m)}this.barPivot.add(c);const f=new pt({color:62932,transparent:!0,opacity:0});this.turboGlowLeft=new T(new tt(.03,.08,.16),f),this.turboGlowLeft.position.set(-.23,-.19,-.56),this.barPivot.add(this.turboGlowLeft),this.turboGlowRight=new T(new tt(.03,.08,.16),f),this.turboGlowRight.position.set(.23,-.19,-.56),this.barPivot.add(this.turboGlowRight),this.headlightGlow=new $o(16773320,1.2,24),this.headlightGlow.position.set(0,-.15,-1.2),this.barPivot.add(this.headlightGlow),this.headlightTarget=new Me,this.headlightTarget.position.set(0,-1.6,-24),this.barPivot.add(this.headlightTarget),this.headlightBeam=new Sh(16774356,0,95,Math.PI/5.2,.55,1.1),this.headlightBeam.position.set(0,-.18,-.8),this.headlightBeam.target=this.headlightTarget,this.barPivot.add(this.headlightBeam),this.root.position.set(0,-.22,-.22),t.add(this.root),this.drawPhoneScreen({destination:"LISTO",cargoEmoji:"🏍️",remainingMeters:0,timeRemaining:0,speedKmh:0,chatLine:"Elige una carrerita..."},999)}createAnalogDialTexture(t,e,n){const s=document.createElement("canvas");s.width=160,s.height=160;const r=s.getContext("2d");r.fillStyle=n,r.beginPath(),r.arc(80,80,78,0,Math.PI*2),r.fill(),r.strokeStyle="#cbd5e1",r.lineWidth=6,r.stroke();for(let o=0;o<=10;o++){const c=Math.PI*.78+o/10*Math.PI*1.44,l=o>=8;r.strokeStyle=l?e:"#f8fafc",r.lineWidth=o%2===0?4:2,r.beginPath(),r.moveTo(80+Math.cos(c)*52,80+Math.sin(c)*52),r.lineTo(80+Math.cos(c)*68,80+Math.sin(c)*68),r.stroke()}r.fillStyle="#94a3b8",r.font="bold 16px monospace",r.textAlign="center",r.fillText(t,80,126);const a=new Oe(s);return a.colorSpace=ve,a}createNeedle(t,e){const n=new tt(.007,t,.006);return n.translate(0,t*.42,0),new T(n,new pt({color:e}))}buildMilanDash(t){const e=new kt;e.position.set(-.065,-.115,-.44),e.rotation.x=-.52;const n=new T(new Ht(.088,.094,.036,16),this.fairingMat);n.rotation.x=Math.PI/2,e.add(n);const s=new T(new Gn(.075,16),new pt({map:this.createAnalogDialTexture("MILAN","#ef4444","#1b202e")}));s.position.z=.021,e.add(s),this.milanNeedle=this.createNeedle(.058,16707722),this.milanNeedle.position.z=.026,e.add(this.milanNeedle);const r=new T(new tt(.1,.026,.02),t);r.position.set(0,-.09,.005),e.add(r);const a=new T(new tt(.016,.012,.006),new pt({color:16096779}));a.position.set(-.022,-.09,.016),e.add(a);const o=new T(new tt(.016,.012,.006),new pt({color:3900150}));return o.position.set(.022,-.09,.016),e.add(o),e}buildHorseDash(t){const e=new kt;e.position.set(-.065,-.115,-.45),e.rotation.x=-.52;const n=new ge({color:14410479,flatShading:!0}),s=new T(new tt(.24,.08,.022),t);e.add(s);const r=new T(new Ht(.065,.068,.036,16),n);r.rotation.x=Math.PI/2,r.position.set(-.072,.01,.004),e.add(r);const a=new T(new Gn(.058,16),new pt({map:this.createAnalogDialTexture("KM/H","#f59e0b","#0d1b2a")}));a.position.set(-.072,.01,.024),e.add(a),this.horseSpeedNeedle=this.createNeedle(.048,3718648),this.horseSpeedNeedle.position.set(-.072,.01,.029),e.add(this.horseSpeedNeedle);const o=new T(new Ht(.065,.068,.036,16),n);o.rotation.x=Math.PI/2,o.position.set(.072,.01,.004),e.add(o);const c=new T(new Gn(.058,16),new pt({map:this.createAnalogDialTexture("RPM","#ef4444","#0d1b2a")}));c.position.set(.072,.01,.024),e.add(c),this.horseRpmNeedle=this.createNeedle(.048,16729402),this.horseRpmNeedle.position.set(.072,.01,.029),e.add(this.horseRpmNeedle);const l=new T(new tt(.02,.035,.01),new pt({color:3718648}));return l.position.set(0,-.02,.014),e.add(l),e}buildSbrDash(t){const e=new kt;e.position.set(-.065,-.112,-.45),e.rotation.x=-.5;const n=new T(new tt(.25,.125,.03),t);e.add(n);const s=new T(new Gn(.052,16),new pt({map:this.createAnalogDialTexture("RPM","#f43f5e","#18181b")}));s.position.set(-.062,0,.018),e.add(s),this.sbrTachNeedle=this.createNeedle(.044,16498468),this.sbrTachNeedle.position.set(-.062,0,.023),e.add(this.sbrTachNeedle);const r=new T(new fe(.115,.088),new pt({map:this.dashTex}));return r.position.set(.055,0,.018),e.add(r),e}buildKlrDash(t){const e=new kt;e.position.set(-.065,-.085,-.47),e.rotation.x=-.35;const n=new T(new tt(.2,.185,.034),t);e.add(n);const s=new T(new tt(.21,.02,.07),this.fairingMat);s.position.set(0,.095,.02),e.add(s);const r=new T(new fe(.172,.145),new pt({map:this.dashTex}));return r.position.set(0,-.004,.02),e.add(r),e}buildR1Dash(t){const e=new kt;e.position.set(-.065,-.105,-.46),e.rotation.x=-.44;const n=new T(new tt(.27,.145,.026),t);e.add(n),this.shiftLightMesh=new T(new tt(.22,.014,.012),new pt({color:62932})),this.shiftLightMesh.position.set(0,.062,.015),e.add(this.shiftLightMesh);const s=new T(new fe(.242,.112),new pt({map:this.dashTex}));return s.position.set(0,-.008,.016),e.add(s),e}setAtmosphere(t,e){t==="night"?(this.headlightGlow.intensity=2.6,this.headlightBeam.intensity=e==="rain"?140:120,this.headlightBeam.color.setHex(15660799),this.mirrorGlassMat.color.setHex(1779781)):t==="day"?(this.headlightGlow.intensity=e==="rain"?1.4:.4,this.headlightBeam.intensity=e==="rain"?28:0,this.headlightBeam.color.setHex(16774356),this.mirrorGlassMat.color.setHex(e==="rain"?6058112:8176885)):(this.headlightGlow.intensity=1.4,this.headlightBeam.intensity=e==="rain"?45:18,this.headlightBeam.color.setHex(16771509),this.mirrorGlassMat.color.setHex(e==="rain"?6443115:10054023))}setBikeModel(t,e){this.activeBikeId=t.id;const n=Jo.find(r=>r.id===(e==null?void 0:e.paint));this.fairingMat.color.setHex((n==null?void 0:n.primaryHex)??t.primaryColor),this.accentMat.color.setHex((n==null?void 0:n.accentHex)??t.accentColor),this.barMat.color.setHex(t.style==="superbike"||t.style==="enduro"?2830138:13225689),this.turboGlowLeft.material.color.setHex(t.accentColor);for(const r of Object.keys(this.dashboards))this.dashboards[r].visible=r===t.id;this.crossbarMesh.visible=t.style==="enduro",t.style==="scooter"?(this.windscreen.visible=!1,this.handguardsGroup.visible=!1):t.style==="commuter"?(this.windscreen.visible=!0,this.windscreen.scale.set(.85,.72,1),this.windscreen.position.set(0,-.12,-.67),this.handguardsGroup.visible=!1):t.style==="sport"?(this.windscreen.visible=!0,this.windscreen.scale.set(1,1,1),this.windscreen.position.set(0,-.1,-.68),this.handguardsGroup.visible=!0):t.style==="enduro"?(this.windscreen.visible=!0,this.windscreen.scale.set(1.05,1.38,1),this.windscreen.position.set(0,-.06,-.68),this.handguardsGroup.visible=!0):(this.windscreen.visible=!0,this.windscreen.scale.set(1.25,1.15,1),this.windscreen.position.set(0,-.08,-.7),this.handguardsGroup.visible=!1),this.lastDashDraw=0,this.drawDigitalDashboard(86,t.baseTopSpeedKmh,!1,performance.now())}update(t,e,n,s,r,a,o){const c=(Math.sin(o*55)*.002+Math.cos(o*87)*.0015)*(.4+n/140),l=-e*.14,h=-e*.22;this.barPivot.rotation.y+=(l-this.barPivot.rotation.y)*Math.min(1,t*12),this.barPivot.rotation.z+=(h-this.barPivot.rotation.z)*Math.min(1,t*11);const d=r*.42;this.barPivot.rotation.x+=(d-this.barPivot.rotation.x)*Math.min(1,t*10),this.barPivot.position.y=c+r*.11,this.barPivot.position.z=r*.08;const f=Math.min(1.12,n/Math.max(120,s)),u=f*4.8%1*.65+f*.35,m=2.15-f*4.3,v=2.15-Math.min(1.08,u)*4.3;if(this.milanNeedle.rotation.z=m,this.horseSpeedNeedle.rotation.z=m,this.horseRpmNeedle.rotation.z=v,this.sbrTachNeedle.rotation.z=v,this.activeBikeId==="r1fajardo"){const S=this.shiftLightMesh.material;if(a||f>.92){const M=Math.floor(o*16)%2===0;S.color.setHex(M?16719426:62932)}else f>.7?S.color.setHex(16436245):S.color.setHex(62932)}(this.activeBikeId==="sbr200"||this.activeBikeId==="klr650"||this.activeBikeId==="r1fajardo")&&this.drawDigitalDashboard(n,s,a,performance.now());const g=this.turboGlowLeft.material,p=a?.95:0;g.opacity+=(p-g.opacity)*Math.min(1,t*14)}drawDigitalDashboard(t,e,n,s){if(s-this.lastDashDraw<70)return;this.lastDashDraw=s;const r=this.dashCtx,a=this.dashCanvas.width,o=this.dashCanvas.height,c=Math.min(1,t/Math.max(120,e)),l=Math.min(6,Math.max(1,Math.floor(c*5.6)+1));if(this.activeBikeId==="sbr200")r.fillStyle="#072a3b",r.fillRect(0,0,a,o),r.strokeStyle="#38bdf8",r.lineWidth=5,r.strokeRect(4,4,a-8,o-8),r.fillStyle="#7dd3fc",r.font="bold 20px monospace",r.textAlign="left",r.fillText("SBR 200",16,30),r.textAlign="right",r.fillText(`M:${l}`,a-16,30),r.fillStyle=n?"#fde047":"#e0f2fe",r.font="900 66px monospace",r.textAlign="center",r.fillText(String(Math.round(t)),a/2,102),r.fillStyle="#38bdf8",r.font="bold 18px monospace",r.fillText("KM/H",a/2,130);else if(this.activeBikeId==="klr650"){r.fillStyle="#291b06",r.fillRect(0,0,a,o),r.strokeStyle="#f59e0b",r.lineWidth=6,r.strokeRect(4,4,a-8,o-8),r.fillStyle="#f59e0b",r.fillRect(12,12,a-24,24),r.fillStyle="#1c1103",r.font="900 16px monospace",r.textAlign="center",r.fillText("N · EL ÁVILA · KLR650",a/2,30),r.fillStyle="#fde68a",r.font="900 58px monospace",r.textAlign="left",r.fillText(String(Math.round(t)).padStart(3,"0"),18,100),r.fillStyle="#fb923c",r.font="900 36px monospace",r.textAlign="right",r.fillText(`G${l}`,a-18,96);const h=12,d=Math.round(c*h);for(let f=0;f<h;f++)r.fillStyle=f<d?f>9?"#ef4444":"#f59e0b":"#4a3210",r.fillRect(14+f*19,114,14,18)}else{r.fillStyle="#090912",r.fillRect(0,0,a,o);const h=16,d=Math.round(c*h);for(let f=0;f<h;f++){const u=f<9?"#00f5d4":f<13?"#facc15":"#ff1e42";r.fillStyle=f<d?u:"#1e2030";const m=14+f*1.2;r.fillRect(10+f*15,36-m,11,m)}r.fillStyle=n?"#00f5d4":"#ffffff",r.font="900 68px monospace",r.textAlign="left",r.fillText(String(Math.round(t)),16,110),r.fillStyle="#7b2cbf",r.fillRect(184,52,58,66),r.fillStyle="#ffffff",r.font="900 46px monospace",r.textAlign="center",r.fillText(String(l),213,100),r.fillStyle=n?"#ff1e42":"#94a3b8",r.font="900 15px monospace",r.textAlign="left",r.fillText(n?"🔥 NITRO ACTIVO":"R1 TRACK · KM/H",16,134)}this.dashTex.needsUpdate=!0}drawPhoneScreen(t,e){if(e-this.lastPhoneDraw<85)return;this.lastPhoneDraw=e;const n=this.phoneCtx,s=this.phoneCanvas.width,r=this.phoneCanvas.height;n.fillStyle="#0e131f",n.fillRect(0,0,s,r),n.fillStyle=t.alertColor??"#128c7e",n.fillRect(0,0,s,54),n.fillStyle="#ffffff",n.font="bold 20px Arial, sans-serif",n.fillText(`MOTO-APP ${t.weatherIcon??"4G"}`,14,34),n.textAlign="right",n.fillText(t.clockText??"18:15",s-14,34),n.textAlign="left",n.font="bold 42px Arial, sans-serif",n.fillText(t.cargoEmoji,16,114),n.fillStyle="#ffd166",n.font="900 26px Arial, sans-serif",n.fillText(t.destination.slice(0,12),74,96),n.fillStyle="#9fb3c8",n.font="bold 20px Arial, sans-serif",n.fillText(`${Math.max(0,Math.round(t.remainingMeters))} m`,74,124),n.fillStyle="#1b2438",n.fillRect(16,144,s-32,92),n.strokeStyle="#00f5d4",n.lineWidth=4,n.beginPath(),n.moveTo(s/2,224),n.lineTo(s/2,160),n.stroke(),n.fillStyle="#ff595e",n.beginPath(),n.moveTo(s/2,154),n.lineTo(s/2-12,174),n.lineTo(s/2+12,174),n.closePath(),n.fill(),n.fillStyle=t.timeRemaining<10&&t.timeRemaining>0?"#ff4d4d":"#ffffff",n.font="900 34px monospace",n.textAlign="center",n.fillText(t.timeRemaining>0?`${t.timeRemaining.toFixed(1)}s`:"LISTO",s/2,284),n.fillStyle="#1f2d42",n.fillRect(14,304,s-28,78),n.fillStyle="#7bf1a8",n.font="bold 16px Arial, sans-serif",n.textAlign="left",n.fillText("💬 MENSAJE:",24,326),n.fillStyle="#ffffff",n.font="bold 17px Arial, sans-serif";const a=t.chatLine;n.fillText(a.slice(0,22),24,350),a.length>22&&n.fillText(a.slice(22,44),24,372),this.phoneTex.needsUpdate=!0}}class Mv{constructor(t){I(this,"root");I(this,"tiltPivot");I(this,"wheeliePivot");I(this,"bikeBodyGroup");I(this,"frontWheel");I(this,"rearWheel");I(this,"brakeLightMat");I(this,"brakeGlow");I(this,"turboFlameMesh");I(this,"headlightBeam");I(this,"headlightTarget");I(this,"neonLight");I(this,"neonStripMesh");I(this,"riderHelmetMat");I(this,"riderVestMat");I(this,"riderGroup");I(this,"cargoMount");I(this,"cargoModels");I(this,"activeCargo",null);I(this,"chamoRightArm");I(this,"senoraUpperBody");I(this,"tortaStack");I(this,"bombonaCylinder");I(this,"empanadasBox");I(this,"dogHead");I(this,"dogLeftEar");I(this,"dogRightEar");I(this,"wheelSpin",0);this.root=new kt,this.tiltPivot=new kt,this.wheeliePivot=new kt,this.wheeliePivot.position.set(0,.34,.72),this.tiltPivot.add(this.wheeliePivot),this.root.add(this.tiltPivot);const e=new T(new fe(1.5,2.7),new pt({map:Sr(),transparent:!0,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.set(0,.025,0),this.root.add(e),this.brakeLightMat=new pt({color:13375520}),this.bikeBodyGroup=new kt,this.bikeBodyGroup.position.set(0,-.34,-.72),this.wheeliePivot.add(this.bikeBodyGroup);const n=new Rn(.11,.85,7);n.rotateX(Math.PI/2),this.turboFlameMesh=new T(n,new pt({color:62932,transparent:!0,opacity:.9})),this.turboFlameMesh.position.set(.28,.08,.65),this.turboFlameMesh.visible=!1,this.wheeliePivot.add(this.turboFlameMesh),this.headlightTarget=new Me,this.headlightTarget.position.set(0,-1.2,-28),this.wheeliePivot.add(this.headlightTarget),this.headlightBeam=new Sh(16774356,0,105,Math.PI/4.8,.55,1.05),this.headlightBeam.position.set(0,.62,-1.65),this.headlightBeam.target=this.headlightTarget,this.wheeliePivot.add(this.headlightBeam),this.neonLight=new $o(62932,0,9),this.neonLight.position.set(0,.25,0),this.root.add(this.neonLight),this.neonStripMesh=new T(new fe(1.15,2.2),new pt({color:62932,transparent:!0,opacity:.48,depthWrite:!1})),this.neonStripMesh.rotation.x=-Math.PI/2,this.neonStripMesh.position.set(0,.035,0),this.neonStripMesh.visible=!1,this.root.add(this.neonStripMesh),this.riderGroup=this.buildRider(),this.riderGroup.position.set(0,-.34,-.72),this.wheeliePivot.add(this.riderGroup),this.cargoMount=new kt,this.cargoMount.position.set(0,.58,-.2),this.wheeliePivot.add(this.cargoMount),this.cargoModels={chamo:this.buildChamoPassenger(),senora:this.buildSenoraPassenger(),torta:this.buildTortaCargo(),bombona:this.buildBombonaCargo(),empanadas:this.buildEmpanadasCargo(),perro:this.buildPerroCargo()};for(const s of Object.keys(this.cargoModels))this.cargoModels[s].visible=!1,this.cargoMount.add(this.cargoModels[s]);t.add(this.root)}buildWheel(t,e){const n=new kt,s=new Ut({color:1381916,roughness:.88}),r=new Ut({color:13751771,roughness:.28,metalness:.78}),a=new T(new Ht(t,t,e,12),s);a.rotation.z=Math.PI/2,n.add(a);const o=new T(new Ht(t*.56,t*.56,e+.02,8),r);o.rotation.z=Math.PI/2,n.add(o);const c=new T(new tt(e+.03,t*1.1,.05),r);return n.add(c),n}setBikeModel(t,e){for(;this.bikeBodyGroup.children.length>0;)this.bikeBodyGroup.remove(this.bikeBodyGroup.children[0]);const n=Jo.find(b=>b.id===(e==null?void 0:e.paint)),s=(n==null?void 0:n.primaryHex)??t.primaryColor,r=(n==null?void 0:n.accentHex)??t.accentColor,a=Ch.find(b=>b.id===(e==null?void 0:e.neon));a!=null&&a.neonHex?(this.neonLight.color.setHex(a.neonHex),this.neonLight.intensity=5.5,this.neonStripMesh.material.color.setHex(a.neonHex),this.neonStripMesh.visible=!0):(this.neonLight.intensity=0,this.neonStripMesh.visible=!1);const o=Ph.find(b=>b.id===(e==null?void 0:e.gear));(o==null?void 0:o.helmetHex)!==void 0&&this.riderHelmetMat.color.setHex(o.helmetHex),(o==null?void 0:o.vestHex)!==void 0&&this.riderVestMat.color.setHex(o.vestHex);const c=new Ve({color:s,roughness:.24,metalness:.34,clearcoat:.92,clearcoatRoughness:.12}),l=new Ve({color:r,roughness:.26,metalness:.3,clearcoat:.85}),h=new Ut({color:1974312,roughness:.52,metalness:.42}),d=new Ut({color:14870768,roughness:.16,metalness:.92}),f=new Ut({color:1447453,roughness:.84}),u=t.style==="scooter",m=t.style==="enduro",v=t.style==="superbike",g=u?.24:m?.36:.32,p=v?.24:.16;this.frontWheel=this.buildWheel(g,.15),this.frontWheel.position.set(0,g,-.78),this.bikeBodyGroup.add(this.frontWheel),this.rearWheel=this.buildWheel(g,p),this.rearWheel.position.set(0,g,.72),this.bikeBodyGroup.add(this.rearWheel);const S=new T(new As(g+.05,.065,8,14,Math.PI*.75),c);S.rotation.y=Math.PI/2,S.rotation.z=.35,S.position.set(0,g,-.78),this.bikeBodyGroup.add(S);for(const b of[-.11,.11]){const x=new T(new Ht(.024,.024,.78,8),d);x.position.set(b,g+.38,-.64),x.rotation.x=-.32,this.bikeBodyGroup.add(x)}if(u){const b=new T(new tt(.48,.08,.88),h);b.position.set(0,.32,-.1),this.bikeBodyGroup.add(b);const x=new T(new te(.25,.44,8,14),c);x.scale.set(1.05,1,.55),x.position.set(0,.68,-.58),x.rotation.x=-.22,this.bikeBodyGroup.add(x);const P=new T(new te(.27,.62,8,14),c);P.rotation.x=Math.PI/2,P.scale.set(1.05,1,.85),P.position.set(0,.58,.42),this.bikeBodyGroup.add(P);const G=new T(new te(.28,.52,6,12),l);G.rotation.x=Math.PI/2,G.scale.set(1.04,1,.25),G.position.set(0,.62,.42),this.bikeBodyGroup.add(G);const k=new T(new te(.21,.62,6,12),f);k.rotation.x=Math.PI/2,k.scale.set(1.05,1,.42),k.position.set(0,.84,.35),this.bikeBodyGroup.add(k)}else{const b=v?.54:.4,x=new T(new te(.19,.52,6,12),h);x.rotation.x=Math.PI/2,x.position.set(0,.54,-.02),this.bikeBodyGroup.add(x);const P=new T(new te(b*.52,.92,8,14),c);P.rotation.x=Math.PI/2,P.scale.set(1,1,.82),P.position.set(0,m?.78:.68,-.04),this.bikeBodyGroup.add(P);const G=new T(new te(b*.52,.34,8,14),l);G.rotation.x=Math.PI/2,G.scale.set(1.02,1,.68),G.position.set(0,m?.99:.89,-.25),this.bikeBodyGroup.add(G);const k=new T(new te(.18,.62,6,12),f);k.rotation.x=Math.PI/2,k.scale.set(1.05,1,.42),k.position.set(0,m?.96:.86,.34),this.bikeBodyGroup.add(k);const q=new T(new te(v?.26:.18,.24,8,12),c);if(q.rotation.x=Math.PI/2+.35,q.position.set(0,m?1.06:.94,-.68),this.bikeBodyGroup.add(q),t.style!=="commuter"){const B=new T(new Ht(.22,.24,m?.34:.24,12,1,!0,-Math.PI*.38,Math.PI*.76),new Ve({color:988970,roughness:.08,clearcoat:1,transparent:!0,opacity:.7,side:fn}));B.rotation.y=Math.PI,B.rotation.x=.42,B.position.set(0,m?1.24:1.1,-.66),this.bikeBodyGroup.add(B)}const J=new T(new tt(.46,.04,.44),d);J.position.set(0,m?.94:.84,.86),this.bikeBodyGroup.add(J)}const M=m?1.16:u?1.04:1.06,_=new T(new Ht(.024,.024,.88,10),v?h:d);_.rotation.z=Math.PI/2,_.position.set(0,M,-.54),this.bikeBodyGroup.add(_);for(const b of[-1,1]){const x=new T(new te(.04,.08,6,8),h);x.rotation.z=Math.PI/2,x.position.set(b*.44,M+.14,-.56),this.bikeBodyGroup.add(x)}const D=new T(new Ht(.06,.08,.92,12),d);D.rotation.x=Math.PI/2-.15,D.position.set(.28,.46,.46),this.bikeBodyGroup.add(D);const R=new T(new _e(.13,12,10),new pt({color:16775372}));R.position.set(0,m?1.04:.9,-.9),this.bikeBodyGroup.add(R);const C=new T(new te(.055,.22,6,8),this.brakeLightMat);C.rotation.z=Math.PI/2,C.position.set(0,u?.72:.84,.95),this.bikeBodyGroup.add(C),this.brakeGlow=un("rgba(255,50,65,0.95)","rgba(255,0,25,0.35)",.95,.95,.45),this.brakeGlow.position.set(0,u?.72:.84,1.04),this.bikeBodyGroup.add(this.brakeGlow);const L=new T(new fe(.34,.19),new pt({map:yr(!1)}));L.position.set(0,u?.54:.64,.99),this.bikeBodyGroup.add(L),this.turboFlameMesh.material.color.setHex(t.accentColor)}buildRider(){const t=new kt,e=new Ut({color:1976635,roughness:.72});this.riderVestMat=new Ut({color:16769075,roughness:.48});const n=new Ut({color:1981023,roughness:.82});this.riderHelmetMat=new Ve({color:988970,roughness:.16,metalness:.25,clearcoat:1});const s=new pt({color:3718648}),r=new T(new te(.22,.3,6,12),e);r.position.set(0,1.2,-.02),r.rotation.x=-.28,t.add(r);const a=new T(new Ht(.23,.21,.36,12),this.riderVestMat);a.position.set(0,1.2,-.01),a.rotation.x=-.28,t.add(a);const o=new T(new _e(.2,14,12),this.riderHelmetMat);o.position.set(0,1.62,-.14),t.add(o);const c=new T(new te(.05,.18,6,8),s);c.rotation.z=Math.PI/2,c.position.set(0,1.62,-.3),t.add(c);for(const l of[-1,1]){const h=new T(new te(.068,.42,6,8),e);h.rotation.x=Math.PI/2+.22,h.rotation.z=l*.18,h.position.set(l*.29,1.24,-.32),t.add(h);const d=new T(new te(.085,.36,6,8),n);d.position.set(l*.24,.68,-.08),d.rotation.x=-.32,t.add(d)}return t}buildChamoPassenger(){const t=new kt,e=new Ut({color:15680580,roughness:.72}),n=new Ut({color:959977,roughness:.58}),s=new Ut({color:3359061,roughness:.82}),r=new Ve({color:16436245,roughness:.18,clearcoat:1}),a=new T(new te(.21,.28,6,12),e);a.position.set(0,.32,.14),a.rotation.x=-.15,t.add(a);const o=new T(new te(.17,.22,6,10),n);o.scale.set(1.1,1,.68),o.position.set(0,.34,.34),o.rotation.x=-.15,t.add(o);const c=new T(new _e(.19,14,12),r);c.position.set(0,.72,.08),t.add(c);const l=new T(new te(.062,.32,6,8),e);l.rotation.x=Math.PI/2,l.position.set(-.26,.34,-.06),t.add(l);const h=new te(.062,.34,6,8);h.translate(0,.2,0),this.chamoRightArm=new T(h,e),this.chamoRightArm.position.set(.28,.44,.12),this.chamoRightArm.rotation.z=-.4,t.add(this.chamoRightArm);for(const d of[-1,1]){const f=new T(new te(.08,.32,6,8),s);f.position.set(d*.25,-.1,.06),t.add(f)}return t}buildSenoraPassenger(){const t=new kt,e=new Ut({color:11032055,roughness:.72}),n=new Ut({color:3868516,roughness:.8}),s=new Ut({color:14870768,roughness:.75}),r=new Ut({color:14261106,roughness:.65}),a=new Ve({color:16007006,roughness:.32,clearcoat:.6});this.senoraUpperBody=new kt,this.senoraUpperBody.position.set(0,.06,.14);const o=new T(new te(.22,.26,6,12),e);o.position.set(0,.24,0),this.senoraUpperBody.add(o);const c=new T(new _e(.18,14,12),r);c.position.set(0,.62,-.02),this.senoraUpperBody.add(c);const l=new T(new _e(.12,10,10),s);l.position.set(0,.68,.14),this.senoraUpperBody.add(l);const h=new T(new _e(.19,12,10),a);h.scale.set(1,.75,1),h.position.set(0,.69,-.01),this.senoraUpperBody.add(h);for(const f of[-1,1]){const u=new T(new te(.06,.34,6,8),e);u.rotation.x=Math.PI/2,u.position.set(f*.27,.28,-.18),this.senoraUpperBody.add(u)}const d=new T(new te(.11,.14,6,10),a);d.scale.set(.6,1,1.15),d.position.set(.32,.12,.08),this.senoraUpperBody.add(d),t.add(this.senoraUpperBody);for(const f of[-1,1]){const u=new T(new te(.08,.3,6,8),n);u.position.set(f*.24,-.12,.06),t.add(u)}return t}buildTortaCargo(){const t=new kt,e=new Ut({color:16317180,roughness:.7}),n=new Ut({color:16436245,roughness:.6}),s=new Ut({color:16020150,roughness:.45}),r=new Ut({color:16773618,roughness:.35}),a=new pt({color:16638023}),o=new T(new tt(.66,.08,.66),e);o.position.set(0,.02,.28),t.add(o);const c=new T(new tt(.68,.1,.08),n);c.position.set(0,.02,.28),t.add(c),this.tortaStack=new kt,this.tortaStack.position.set(0,.06,.28);const l=new T(new Ht(.28,.29,.22,12),s);l.position.y=.11,this.tortaStack.add(l);const h=new T(new Ht(.2,.21,.19,12),r);h.position.y=.31,this.tortaStack.add(h);const d=new T(new Ht(.13,.14,.15,12),s);d.position.y=.47,this.tortaStack.add(d);for(const f of[-.06,0,.06]){const u=new T(new Ht(.015,.015,.12,6),r);u.position.set(f,.6,0),this.tortaStack.add(u);const m=new T(new _e(.026,6,6),a);m.position.set(f,.68,0),this.tortaStack.add(m)}return t.add(this.tortaStack),t}buildBombonaCargo(){const t=new kt,e=new Ut({color:9741240,roughness:.4,metalness:.65}),n=new Ut({color:165063,roughness:.45,metalness:.4}),s=new Ut({color:16436245,roughness:.8});this.bombonaCylinder=new kt,this.bombonaCylinder.position.set(0,.04,.3);const r=new T(new Ht(.24,.24,.64,12),e);r.position.y=.34,this.bombonaCylinder.add(r);const a=new T(new Ht(.246,.246,.16,12),n);a.position.y=.48,this.bombonaCylinder.add(a);const o=new T(new _e(.235,10,8),e);o.scale.set(1,.45,1),o.position.y=.66,this.bombonaCylinder.add(o);const c=new T(new Ht(.14,.15,.12,8,1,!0),n);c.position.y=.76,this.bombonaCylinder.add(c);for(const l of[.22,.44]){const h=new T(new As(.255,.02,6,14),s);h.rotation.x=Math.PI/2,h.position.y=l,this.bombonaCylinder.add(h)}return t.add(this.bombonaCylinder),t}buildEmpanadasCargo(){const t=new kt,e=new Ut({color:16347926,roughness:.48,flatShading:!0}),n=new Ut({color:16707722,roughness:.5}),s=new Ut({color:15357964,roughness:.45});this.empanadasBox=new kt,this.empanadasBox.position.set(0,.04,.28);const r=new T(new tt(.62,.58,.54),e);r.position.y=.3,this.empanadasBox.add(r);const a=new T(new tt(.64,.12,.56),n);a.position.y=.32,this.empanadasBox.add(a);const o=new T(new tt(.65,.08,.57),s);o.position.y=.61,this.empanadasBox.add(o);const c=new pt({color:16777215,transparent:!0,opacity:.55});for(const l of[-.14,0,.14]){const h=new T(new _e(.06,6,6),c);h.position.set(l,.74+Math.abs(l)*.4,0),this.empanadasBox.add(h)}return t.add(this.empanadasBox),t}buildPerroCargo(){const t=new kt,e=new Ut({color:959977,roughness:.65,flatShading:!0}),n=new Ut({color:14251782,roughness:.8,flatShading:!0}),s=new Ut({color:16639626,roughness:.8}),r=new pt({color:988970}),a=new T(new tt(.46,.48,.34),e);a.position.set(0,.28,.14),t.add(a),this.dogHead=new kt,this.dogHead.position.set(0,.66,.14);const o=new T(new tt(.32,.28,.3),n);this.dogHead.add(o);const c=new T(new tt(.18,.12,.14),s);c.position.set(0,-.04,.18),this.dogHead.add(c);const l=new T(new tt(.08,.06,.06),r);l.position.set(0,.01,.25),this.dogHead.add(l);const h=new T(new tt(.34,.09,.06),r);h.position.set(0,.05,.15),this.dogHead.add(h);const d=new tt(.1,.22,.12);d.translate(-.04,-.09,0),this.dogLeftEar=new T(d,n),this.dogLeftEar.position.set(-.16,.1,0),this.dogHead.add(this.dogLeftEar);const f=new tt(.1,.22,.12);return f.translate(.04,-.09,0),this.dogRightEar=new T(f,n),this.dogRightEar.position.set(.16,.1,0),this.dogHead.add(this.dogRightEar),t.add(this.dogHead),t}setCargo(t){this.activeCargo=t;for(const e of Object.keys(this.cargoModels))this.cargoModels[e].visible=e===t}setAtmosphere(t,e){t==="night"?(this.headlightBeam.intensity=e==="rain"?165:145,this.headlightBeam.color.setHex(15660799)):t==="day"?(this.headlightBeam.intensity=e==="rain"?32:0,this.headlightBeam.color.setHex(16774356)):(this.headlightBeam.intensity=e==="rain"?50:22,this.headlightBeam.color.setHex(16771509))}setVisible(t){this.root.visible=t}update(t,e,n,s,r,a,o,c,l,h,d){this.root.position.set(e,0,0);const f=-n*.34;this.tiltPivot.rotation.z+=(f-this.tiltPivot.rotation.z)*Math.min(1,t*12),this.tiltPivot.rotation.y+=(-n*.08-this.tiltPivot.rotation.y)*Math.min(1,t*10);const u=r*.48;if(this.wheeliePivot.rotation.x+=(u-this.wheeliePivot.rotation.x)*Math.min(1,t*10),this.wheelSpin-=s*t*2.8,this.frontWheel&&(this.frontWheel.rotation.x=this.wheelSpin),this.rearWheel&&(this.rearWheel.rotation.x=this.wheelSpin),this.brakeLightMat.color.setHex(o?16720418:10031642),this.brakeGlow){const m=this.brakeGlow.material;m.opacity=o?.95:.38,this.brakeGlow.scale.setScalar(o?1.45:.85)}if(this.turboFlameMesh.visible=a,a){const m=.8+Math.sin(d*65)*.28;this.turboFlameMesh.scale.set(1,1,m)}if(this.activeCargo==="torta"){const m=(100-c)/100*.36,v=-n*.24+Math.sin(d*14)*.04;this.tortaStack.rotation.z+=(v+m-this.tortaStack.rotation.z)*Math.min(1,t*9)}else if(this.activeCargo==="chamo"){const v=h>65||a||r>.3?-2.6+Math.sin(d*18)*.35:-.45;this.chamoRightArm.rotation.z+=(v-this.chamoRightArm.rotation.z)*Math.min(1,t*10)}else if(this.activeCargo==="senora"){const m=l/100,v=-.15-m*.45;this.senoraUpperBody.rotation.x+=(v-this.senoraUpperBody.rotation.x)*Math.min(1,t*8),this.senoraUpperBody.rotation.z=m>.4?Math.sin(d*36)*.08*m:0}else if(this.activeCargo==="bombona"){const m=l/100*.08;this.bombonaCylinder.rotation.z=-n*.1+Math.sin(d*28)*m}else if(this.activeCargo==="empanadas")this.empanadasBox.rotation.z=-n*.14,this.empanadasBox.position.y=.04+Math.sin(d*16)*.015;else if(this.activeCargo==="perro"){const m=.35+Math.sin(d*(14+s*.4))*.45;this.dogLeftEar.rotation.z=-m,this.dogRightEar.rotation.z=m,this.dogHead.rotation.y=-n*.45+Math.sin(d*4)*.12,this.dogHead.position.y=.66+(h>60?Math.abs(Math.sin(d*12))*.06:0)}}}class yv{constructor(t){I(this,"scene");I(this,"vehicles",[]);I(this,"hazards",[]);I(this,"nextId",1);I(this,"spawnDistAccum",0);I(this,"oncomingDistAccum",0);I(this,"hazardDistAccum",0);I(this,"alcabalaDistAccum",0);I(this,"clock",0);this.scene=t}clear(){for(const t of this.vehicles)this.scene.remove(t.mesh);for(const t of this.hazards)this.scene.remove(t.mesh);this.vehicles=[],this.hazards=[],this.spawnDistAccum=0,this.oncomingDistAccum=0,this.hazardDistAccum=0,this.alcabalaDistAccum=0}spawnTrancaJam(){const e=Math.floor(Math.random()*ni.length);for(let n=0;n<ni.length;n++){if(n===e)continue;const s=ni[n]+(Math.random()-.5)*.3,r=-215-n%2*5.5,a=["sedan","suv","buseta","taxi"],o=a[Math.floor(Math.random()*a.length)];this.spawnVehicleAtX(s,r,o,!1);const c=this.vehicles[this.vehicles.length-1];c&&(c.speedMs=6.5)}}createPiqueRivalMesh(){const{group:t}=this.buildVehicleMesh("moto",!1),e=new T(new Ds(.38,0),new pt({color:16436245}));return e.position.set(0,2.45,0),e.name="rivalBeacon",t.add(e),this.scene.add(t),t}seedInitialTraffic(){const t=[-68,-112,-156,-204,-252];for(let e=0;e<t.length;e++){const n=t[e],s=Math.floor(Math.random()*ni.length),r=ni[s]+(Math.random()-.5)*.55,a=e===1?"moto":Math.random()<.22?"buseta":void 0;this.spawnVehicleAtX(r,n,a,!1)}this.spawnVehicleAtX(Sl,-185,"sedan",!0)}applyHornWave(t,e,n,s){let r=0,a=0;for(const o of this.vehicles)if(!(o.kind==="accidentado"||o.oncoming)&&o.z<-2&&o.z>-e){const c=o.x-t;if(Math.abs(c)<4.8){const l=o.kind==="buseta"||o.kind==="suv"?-.18:o.kind==="moto"?.22:0,h=Ne.clamp(s+l,.22,.92);if(Math.random()>h){a++;continue}const d=c>=0?1:-1;o.laneChangeDir===-d&&(o.laneChangeDir=0,o.laneChangeTimer=0),o.hornNudgeOffset=Ne.clamp(o.hornNudgeOffset+d*n,-1.55,1.55),o.targetX=Ne.clamp(o.x+d*n,wo+1.35,Ts-1.1),r++}}return{nudged:r,ignored:a}}update(t,e,n,s,r){this.clock+=t;const a={nearMisses:[],crashes:[],potholeHits:0,potholeWheelies:0,alcabalasDodged:0},o=e*t;this.spawnDistAccum+=o,this.oncomingDistAccum+=o,this.hazardDistAccum+=o,this.alcabalaDistAccum+=o;const c=Math.max(25,39-r*4.5);this.spawnDistAccum>=c&&this.vehicles.length<20&&(this.spawnDistAccum=0,this.spawnTrafficWave(r));const l=Math.max(58,92-r*10);if(this.oncomingDistAccum>=l){this.oncomingDistAccum=0;const m=-285-Math.random()*25;if(!this.vehicles.some(g=>g.oncoming&&Math.abs(g.z-m)<48)){const g=["sedan","suv","pickup","taxi"],p=g[Math.floor(Math.random()*g.length)];this.spawnVehicleAtX(Sl-.15+(Math.random()-.5)*.25,m,p,!0)}}const h=Math.max(66,98-r*10);this.hazardDistAccum>=h&&(this.hazardDistAccum=0,this.spawnPothole(-265-Math.random()*40));const d=420-r*35;this.alcabalaDistAccum>=d&&(this.alcabalaDistAccum=0,this.spawnAlcabala(-305));const f=.48,u=1.08;for(let m=this.vehicles.length-1;m>=0;m--){const v=this.vehicles[m],g=e-v.speedMs;if(v.z+=g*t,v.kind==="accidentado"){const L=Math.floor(this.clock*5)%2===0;v.blinkerLeft&&(v.blinkerLeft.visible=L),v.blinkerRight&&(v.blinkerRight.visible=L)}if(!v.oncoming&&(v.kind==="buseta"||v.kind==="pickup"||v.kind==="suv"||v.kind==="moto")&&v.z>-120&&v.z<-28){const L=v.kind==="moto"?.48:v.kind==="buseta"?.36:.16;if(v.laneChangeTimer===0&&v.laneChangeDir===0&&Math.random()<t*L){const b=v.x>1.7?-1:1,x=v.x+b*yl;x>=-3.6&&x<=7&&(v.laneChangeDir=b,v.laneChangeTimer=v.kind==="moto"?.55:.72)}}if(v.laneChangeTimer>0){v.laneChangeTimer-=t;const L=Math.floor(this.clock*12)%2===0;v.blinkerLeft&&(v.blinkerLeft.visible=v.laneChangeDir<0&&L),v.blinkerRight&&(v.blinkerRight.visible=v.laneChangeDir>0&&L),v.laneChangeTimer<=0&&v.laneChangeDir!==0&&(v.targetX=Ne.clamp(v.x+v.laneChangeDir*yl,-3.5,6.9),v.laneChangeDir=0,v.blinkerLeft&&(v.blinkerLeft.visible=!1),v.blinkerRight&&(v.blinkerRight.visible=!1))}const p=v.x;v.x+=(v.targetX-v.x)*Math.min(1,t*(v.kind==="moto"?6.2:4.5));const S=(v.x-p)/Math.max(.001,t);v.mesh.position.set(v.x,0,v.z);const M=v.oncoming?Math.PI:0;v.mesh.rotation.y=M+Ne.clamp(-S*.03,-.14,.14),v.kind==="moto"&&(v.mesh.rotation.z=Ne.clamp(-S*.055,-.34,.34));const _=v.width*.5,D=v.length*.5,R=Math.abs(v.z)<D+u,C=Math.abs(v.x-n);if(!v.hit&&R&&C<_+f)v.hit=!0,a.crashes.push({source:"vehicle",x:v.x});else if(!v.hit&&!v.nearMissed&&v.z>-.5&&v.z<D+3.2&&e>12&&C>=_+f&&C<_+f+1.42){v.nearMissed=!0;const L=1-(C-(_+f))/1.38;a.nearMisses.push({vehicle:v,tightness:L})}(v.z>24||v.z<-340)&&(this.scene.remove(v.mesh),this.vehicles.splice(m,1))}for(let m=this.hazards.length-1;m>=0;m--){const v=this.hazards[m];if(v.z+=e*t,v.mesh.position.z=v.z,v.kind==="alcabala"&&v.sirenRed&&v.sirenBlue){const S=Math.floor(this.clock*8)%2===0;v.sirenRed.material.color.setHex(S?16720418:4458504),v.sirenBlue.material.color.setHex(S?529732:2263295),v.officerArms&&v.officerArms.forEach((M,_)=>{M.rotation.z=(_===0?-2.45:2.35)+Math.sin(this.clock*9+_*1.4)*.32})}const g=Math.abs(v.x-n),p=Math.abs(v.z)<v.length*.5+u;!v.resolved&&p&&g<v.width*.5+f?(v.resolved=!0,v.kind==="pothole"?s?a.potholeWheelies++:a.potholeHits++:v.kind==="alcabala"&&a.crashes.push({source:"alcabala",x:v.x})):!v.resolved&&v.kind==="alcabala"&&v.z>v.length*.5+2.5&&(v.resolved=!0,e>22&&a.alcabalasDodged++),v.z>24&&(this.scene.remove(v.mesh),this.hazards.splice(m,1))}return a}spawnTrafficWave(t){const e=-265-Math.random()*25,n=Math.random(),s=n<.12+t*.08?3:n<.72?2:1,r=[...ni];if(Math.random()<.3){const o=[-1.7,1.7,5.1];r[Math.floor(Math.random()*r.length)]=o[Math.floor(Math.random()*o.length)]}const a=r.sort(()=>Math.random()-.5).slice(0,s);for(let o=0;o<a.length;o++){const c=e-o*(16+Math.random()*14),l=(Math.random()-.5)*.65,h=Ne.clamp(a[o]+l,wo+1.4,7.2);this.vehicles.some(f=>!f.oncoming&&Math.abs(f.x-h)<2.6&&Math.abs(f.z-c)<24)||this.spawnVehicleAtX(h,c,void 0,!1)}if(Math.random()<.24+t*.05){const o=bl[0],c=e-18-Math.random()*20;this.vehicles.some(h=>Math.abs(h.x-o)<2.5&&Math.abs(h.z-c)<34)||this.spawnVehicleAtX(o,c,Math.random()<.75?"accidentado":"taxi",!1)}}spawnVehicleAtX(t,e,n,s=!1){let r=n??"sedan";if(!n){const f=Math.random();f<.16?r="moto":f<.32?r="buseta":f<.54?r="suv":f<.68?r="taxi":f<.82?r="pickup":r="sedan"}const{group:a,width:o,length:c,blinkerLeft:l,blinkerRight:h}=this.buildVehicleMesh(r,s);a.position.set(t,0,e),s&&(a.rotation.y=Math.PI),this.scene.add(a);const d=s?-(14+Math.random()*6):r==="accidentado"?0:r==="moto"?15+Math.random()*4.5:r==="buseta"?9+Math.random()*3:10.5+Math.random()*4.5;this.vehicles.push({id:this.nextId++,kind:r,oncoming:s,mesh:a,x:t,targetX:t,z:e,speedMs:d,width:o,length:c,nearMissed:!1,hit:!1,laneChangeTimer:0,laneChangeDir:0,blinkerLeft:l,blinkerRight:h,hornNudgeOffset:0})}buildVehicleMesh(t,e=!1){const n=new kt,s=Ml(),r=new Ut({color:1447452,roughness:.86,metalness:.08}),a=new Ut({color:14870768,roughness:.2,metalness:.88}),o=new Ut({color:2106157,roughness:.52,metalness:.35}),c=new Ve({color:989740,roughness:.08,metalness:.35,clearcoat:1,clearcoatRoughness:.06}),l=new pt({color:16720946}),h=new pt({map:Sr(),transparent:!0,depthWrite:!1}),d=(B,X)=>{const z=new T(new fe(B*1.32,X*1.18),h);z.rotation.x=-Math.PI/2,z.position.y=.025,n.add(z)},f=(B,X,z,et,ft)=>{const mt=new T(new Ht(et,et,ft,16),r);mt.rotation.z=Math.PI/2,mt.position.set(B,X,z),n.add(mt);const Nt=new T(new Ht(et*.56,et*.56,ft+.02,12),a);Nt.rotation.z=Math.PI/2,Nt.position.set(B,X,z),n.add(Nt)};if(t==="moto"){d(.96*1.15,2.35*1.1);const z=[14034984,1928150,15906565,2853438,2042167],et=new Ve({color:z[Math.floor(Math.random()*z.length)],roughness:.25,metalness:.35,clearcoat:.85}),ft=[1976635,16769075,15087942,2450411],mt=new Ut({color:ft[Math.floor(Math.random()*ft.length)],roughness:.72}),Nt=new Ve({color:Math.random()<.5?1120295:16317180,roughness:.16,metalness:.2,clearcoat:1});for(const rt of[-.78,.78])f(0,.34,rt,.34,.16);const Qt=new T(new te(.22,.55,6,12),et);Qt.rotation.x=Math.PI/2,Qt.position.set(0,.82,-.18),n.add(Qt);const Y=new T(new te(.18,.45,6,10),o);Y.rotation.x=Math.PI/2,Y.position.set(0,.52,.05),n.add(Y);for(const rt of[-.11,.11]){const yt=new T(new Ht(.025,.025,.72,8),a);yt.position.set(rt,.68,-.62),yt.rotation.x=-.34,n.add(yt)}const ct=new T(new Ht(.06,.075,.85,10),a);ct.rotation.x=Math.PI/2-.14,ct.position.set(.25,.44,.48),n.add(ct);const vt=new T(new Ht(.024,.024,.86,8),o);vt.rotation.z=Math.PI/2,vt.position.set(0,1.05,-.52),n.add(vt);const at=new T(new tt(.24,.12,.08),l);at.position.set(0,.82,.9),n.add(at);const It=un("rgba(255,60,70,0.9)","rgba(255,0,30,0.35)",.9,.9,.65);It.position.set(0,.82,.98),n.add(It);const ot=new T(new fe(.32,.18),new pt({map:yr(!1)}));ot.position.set(0,.62,.94),n.add(ot);const At=new T(new _e(.12,10,10),new pt({color:16775369}));At.position.set(0,.92,-.82),n.add(At);const Ot=new pt({color:16758531}),Z=new T(new _e(.07,8,8),Ot);Z.position.set(-.28,.8,.86),Z.visible=!1,n.add(Z);const st=new T(new _e(.07,8,8),Ot);st.position.set(.28,.8,.86),st.visible=!1,n.add(st);const A=new T(new te(.24,.34,6,12),mt);A.position.set(0,1.24,.08),A.rotation.x=-.24,n.add(A);const Et=new T(new _e(.21,14,12),Nt);if(Et.position.set(0,1.72,-.02),n.add(Et),Math.random()<.45){const rt=[16731471,16747520,1096065],yt=new Ut({color:rt[Math.floor(Math.random()*rt.length)],roughness:.55}),dt=new T(new tt(.52,.54,.42),yt);dt.position.set(0,1.32,.42),n.add(dt)}return{group:n,width:.96,length:2.35,blinkerLeft:Z,blinkerRight:st}}if(t==="buseta"){d(2.48,6.9);const z=new Ve({color:16052970,roughness:.3,metalness:.15,clearcoat:.75,clearcoatRoughness:.2}),et=[14034984,30646,2792847,16219904],ft=new Ve({color:et[Math.floor(Math.random()*et.length)],roughness:.25,metalness:.25,clearcoat:.8}),mt=new T(s.busetaBody,z);n.add(mt);const Nt=new T(new tt(2.48+.06,.24,.22),a);Nt.position.set(0,.5,6.9*.5+.04),n.add(Nt);const Qt=new T(new tt(2.48+.03,.44,6.9*.94),ft);Qt.position.set(0,1.18,.02),n.add(Qt);const Y=new T(new tt(2.48+.02,.62,6.9*.78),c);Y.position.set(0,1.94,.05),n.add(Y);const ct=new T(new fe(2.48*.8,.78),new pt({map:rv()}));ct.position.set(0,1.92,6.9*.5+.04),n.add(ct);const vt=new T(new fe(.68,.34),new pt({map:yr(!0)}));vt.position.set(0,.84,6.9*.5+.05),n.add(vt);const at=new T(new te(.55,1.4,6,12),new Ut({color:14410479,roughness:.42}));at.rotation.x=Math.PI/2,at.scale.set(1.1,.32,1),at.position.set(0,2.66,-.35),n.add(at);const It=new pt({color:16758531});let ot,At;for(const Ot of[-1,1]){const Z=new T(new tt(.46,.22,.08),l);Z.position.set(Ot*.86,.88,6.9*.5+.04),n.add(Z);const st=un("rgba(255,55,65,0.9)","rgba(255,0,20,0.3)",1.15,1.15,.6);st.position.set(Ot*.86,.88,6.9*.5+.14),n.add(st);const A=new T(new _e(.08,8,8),l);A.position.set(Ot*1,2.46,6.9*.5+.02),n.add(A);const Et=new T(new tt(.32,.22,.1),It);Et.position.set(Ot*1.02,1.16,6.9*.5+.06),Et.visible=!1,n.add(Et),Ot<0?ot=Et:At=Et}for(const Ot of[-1,1])for(const Z of[-2.15,2.15])f(Ot*1.14,.42,Z,.42,.3);return{group:n,width:2.48,length:6.9,blinkerLeft:ot,blinkerRight:At}}const u=[13187899,2450411,15067115,1483594,9584654,4674921,14711391,1976635],m=[1120295,16317180,3359061,417606,8917815,9741240],v=t==="taxi"?16173326:t==="accidentado"?9279918:t==="suv"?m[Math.floor(Math.random()*m.length)]:t==="pickup"?Math.random()<.5?15857145:3098712:u[Math.floor(Math.random()*u.length)],g=t==="suv"?2.16:t==="pickup"?2.12:1.98,p=t==="suv"||t==="pickup"?4.8:4.32;d(g,p);const S=new Ve({color:v,roughness:.26,metalness:.32,clearcoat:.9,clearcoatRoughness:.14});if(t==="suv"){n.add(new T(s.suvBody,S)),n.add(new T(s.suvCabin,c));const B=new T(new tt(1.74,.08,2.38),S);B.position.set(0,1.97,.58),n.add(B);for(const et of[-1,1]){const ft=new T(new Ht(.035,.035,2.25,8),a);ft.rotation.x=Math.PI/2,ft.position.set(et*.78,2.06,.58),n.add(ft)}const X=new T(new Ht(.38,.38,.24,16),r);X.rotation.x=Math.PI/2,X.position.set(.32,1.16,p*.5+.14),n.add(X);const z=new T(new Ht(.28,.28,.26,14),S);z.rotation.x=Math.PI/2,z.position.set(.32,1.16,p*.5+.15),n.add(z)}else if(t==="pickup"){n.add(new T(s.pickupBody,S)),n.add(new T(s.pickupCabin,c));const B=new T(new tt(1.7,.08,.85),S);B.position.set(0,1.88,-.25),n.add(B);const X=new T(new tt(1.76,.08,1.9),o);X.position.set(0,1.21,1.28),n.add(X);const z=new T(new As(.75,.055,8,14,Math.PI),o);z.position.set(0,1.16,.35),n.add(z)}else{n.add(new T(s.sedanBody,S)),n.add(new T(s.sedanCabin,c));const B=new T(new tt(1.48,.07,1.24),S);if(B.position.set(0,1.61,.14),n.add(B),t==="taxi"){const X=new T(new te(.11,.34,6,10),new pt({color:16774064}));X.rotation.z=Math.PI/2,X.position.set(0,1.74,.05),n.add(X)}}const M=new T(new tt(g+.02,.22,.16),o);M.position.set(0,.42,p*.5+.04),n.add(M);const _=new T(new tt(g+.02,.22,.16),o);_.position.set(0,.42,-(p*.5+.04)),n.add(_);const D=new T(new Ht(.055,.055,.24,10),a);D.rotation.x=Math.PI/2,D.position.set(g*.32,.34,p*.5+.12),n.add(D);for(const B of[-1,1]){const X=new T(new te(.06,.12,6,8),S);X.rotation.z=Math.PI/2,X.position.set(B*(g*.5+.06),t==="suv"?1.34:1.12,-.52),n.add(X)}const R=new pt({color:16758531});let C,L;const b=t==="suv"?.94:.8;for(const B of[-1,1]){const X=new T(new tt(.42,.16,.06),l);X.position.set(B*(g*.35),b,p*.5+.04),n.add(X);const z=un("rgba(255,55,70,0.9)","rgba(255,0,25,0.3)",1.05,1.05,.58);if(z.position.set(B*(g*.35),b,p*.5+.14),n.add(z),t==="pickup"||t==="suv"||t==="accidentado"){const et=new T(new tt(.26,.16,.08),R);et.position.set(B*(g*.42),b+.18,p*.5+.06),et.visible=t==="accidentado",n.add(et),B<0?C=et:L=et}}if(t==="accidentado"){const B=new T(new Rn(.26,.85,12),new Ut({color:16734751,roughness:.55}));B.position.set(0,.42,p*.5+2.2),n.add(B)}const x=yr(t==="taxi"),P=new pt({map:x}),G=new T(new fe(.62,.31),P);G.position.set(t==="suv"?-.44:0,t==="suv"?.78:.68,p*.5+.05),n.add(G);const k=new T(new fe(.62,.31),P);k.rotation.y=Math.PI,k.position.set(0,.64,-(p*.5+.05)),n.add(k);const q=new pt({color:e?16777215:16707722});for(const B of[-1,1]){const X=new T(new tt(e?.44:.34,e?.2:.15,.08),q);if(X.position.set(B*(g*.35),t==="suv"?.92:.76,-(p*.5+.04)),n.add(X),e){const z=un("rgba(255,255,235,1)","rgba(255,230,140,0.45)",2.4,2.4,.9);z.position.set(B*(g*.35),t==="suv"?.92:.76,-(p*.5+.2)),n.add(z)}}const J=t==="suv"||t==="pickup"?.39:.34;for(const B of[-1,1])for(const X of[-p*.31,p*.31])f(B*(g*.47),J,X,J,.25);return{group:n,width:g,length:p,blinkerLeft:C,blinkerRight:L}}spawnPothole(t){const e=[...ni,-1.7,1.7,5.1,...bl],n=e[Math.floor(Math.random()*e.length)]+(Math.random()-.5)*.5,s=new kt,r=new T(new Ht(1.15,1.25,.06,7),new ge({color:16036890,flatShading:!0}));r.position.y=.03,s.add(r);const a=new T(new Ht(.95,.95,.08,7),new pt({color:723472}));a.position.y=.04,s.add(a);const o=new T(new Rn(.2,.68,5),new ge({color:16734751,flatShading:!0}));o.position.set(1.1,.34,-.35),s.add(o),s.position.set(n,0,t),this.scene.add(s),this.hazards.push({id:this.nextId++,kind:"pothole",mesh:s,x:n,z:t,width:1.9,length:1.9,resolved:!1})}buildPoliceOfficer(t){const e=new kt,n=new Ut({color:988970,roughness:.72}),s=new Ut({color:12513892,roughness:.42}),r=new Ut({color:14261106,roughness:.65}),a=new Ut({color:1981066,roughness:.5}),o=new pt({color:16436245}),c=new T(new fe(.95,.95),new pt({map:Sr(),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.03,e.add(c);for(const S of[-.13,.13]){const M=new T(new te(.09,.62,6,10),n);M.position.set(S,.42,0),e.add(M)}const l=new T(new te(.24,.34,6,12),n);l.position.y=1.15,e.add(l);const h=new T(new Ht(.255,.24,.44,12),s);h.position.y=1.15,e.add(h);const d=new T(new _e(.2,12,10),r);d.position.y=1.68,e.add(d);const f=new T(new Ht(.21,.19,.15,12),a);f.position.y=1.84,e.add(f);const u=new T(new tt(.28,.04,.2),n);u.position.set(0,1.77,.16),e.add(u);const m=new T(new _e(.045,8,8),o);m.position.set(0,1.84,.2),e.add(m);const v=new T(new te(.075,.4,6,8),n);v.position.set(t?-.34:.34,1.14,0),v.rotation.z=t?.16:-.16,e.add(v);const g=new te(.075,.42,6,8);g.translate(0,.24,0);const p=new T(g,n);if(p.position.set(t?.34:-.34,1.4,0),t){const S=new T(new Ht(.035,.035,.42,8),new pt({color:16734751}));S.position.set(0,.62,0),p.add(S);const M=un("rgba(255,120,40,1)","rgba(255,60,0,0.4)",.9,.9,.85);M.position.set(0,.72,0),p.add(M)}else{const S=new T(new _e(.085,8,8),new pt({color:16317180}));S.position.set(0,.52,0),p.add(S)}return e.add(p),{group:e,waveArm:p}}spawnAlcabala(t){const e=[-1.8,1.6,4.9],n=e[Math.floor(Math.random()*e.length)],s=n<0?-1:1,r=Ml(),a=new kt,o=new T(new fe(3.2,5.4),new pt({map:Sr(),transparent:!0,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.025,a.add(o);const c=new kt;c.rotation.y=s*.32;const l=new T(r.suvBody,new Ve({color:990259,roughness:.26,metalness:.35,clearcoat:.9}));c.add(l);const h=new T(r.suvCabin,new Ve({color:1121584,roughness:.1,metalness:.4,clearcoat:1}));c.add(h);const d=new T(new tt(1.74,.08,2.38),new Ut({color:16317180,roughness:.3}));d.position.set(0,1.97,.58),c.add(d),a.add(c);const f=new T(new te(.11,.36,6,8),new pt({color:16720418}));f.rotation.z=Math.PI/2,f.position.set(-.4,2.12,.1),a.add(f);const u=new T(new te(.11,.36,6,8),new pt({color:2263295}));u.rotation.z=Math.PI/2,u.position.set(.4,2.12,.1),a.add(u);const m=un("rgba(255,50,60,1)","rgba(255,0,20,0.4)",2.2,2.2,.8);m.position.set(-.4,2.18,.1),a.add(m);const v=un("rgba(60,160,255,1)","rgba(0,90,255,0.4)",2.2,2.2,.8);v.position.set(.4,2.18,.1),a.add(v);const g=this.buildPoliceOfficer(!0);g.group.position.set(-1.25,0,2.65),a.add(g.group);const p=this.buildPoliceOfficer(!1);p.group.position.set(1.25,0,2.55),a.add(p.group);const S=new Ut({color:16734751,roughness:.5});for(let M=-2;M<=2;M++){const _=new T(new Rn(.26,.85,12),S);_.position.set(M*.95,.42,3.65),a.add(_)}a.position.set(n,0,t),this.scene.add(a),this.hazards.push({id:this.nextId++,kind:"alcabala",mesh:a,x:n,z:t,width:4.3,length:5.8,resolved:!1,sirenRed:f,sirenBlue:u,officerArms:[g.waveArm,p.waveArm]})}}const El={salsa:"🎺 SALSA BRAVA 99.1",synth:"🌆 NOCHE CARAQUEÑA 104.5",off:"🔇 RADIO APAGADA"};class Sv{constructor(){I(this,"ctx",null);I(this,"masterGain",null);I(this,"engineOsc1",null);I(this,"engineOsc2",null);I(this,"engineGain",null);I(this,"engineFilter",null);I(this,"rainGain",null);I(this,"sirenOsc",null);I(this,"sirenGain",null);I(this,"sirenTimer",0);I(this,"station","salsa");I(this,"musicTimer",0);I(this,"musicStep",0);I(this,"musicPlaying",!1);I(this,"muted",!1);I(this,"running",!1)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.42,this.masterGain.connect(this.ctx.destination),this.setupEngine()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:.42,this.ctx.currentTime,.03),this.muted}setupEngine(){if(!this.ctx||!this.masterGain)return;this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=320,this.engineFilter.Q.value=3,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc1=this.ctx.createOscillator(),this.engineOsc1.type="sawtooth",this.engineOsc1.frequency.value=65,this.engineOsc2=this.ctx.createOscillator(),this.engineOsc2.type="square",this.engineOsc2.frequency.value=32.5;const t=this.ctx.createGain();t.gain.value=.35,this.engineOsc1.connect(this.engineFilter),this.engineOsc2.connect(t),t.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc1.start(),this.engineOsc2.start();const e=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);let r=0;for(let c=0;c<e;c++){const l=Math.random()*2-1;r=(r+.06*l)/1.06,s[c]=r*2.2}const a=this.ctx.createBufferSource();a.buffer=n,a.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1450,o.Q.value=.7,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,a.connect(o),o.connect(this.rainGain),this.rainGain.connect(this.masterGain),a.start(),this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.value=660,this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenOsc.connect(this.sirenGain),this.sirenGain.connect(this.masterGain),this.sirenOsc.start(),this.running=!0}setSiren(t){if(!this.running||!this.ctx||!this.sirenGain||!this.sirenOsc)return;const e=this.ctx.currentTime;if(window.clearInterval(this.sirenTimer),!t){this.sirenGain.gain.setTargetAtTime(0,e,.12);return}this.sirenGain.gain.setTargetAtTime(.2,e,.12);let n=!0;const s=()=>{!this.ctx||!this.sirenOsc||(this.sirenOsc.frequency.setTargetAtTime(n?880:620,this.ctx.currentTime,.06),n=!n)};s(),this.sirenTimer=window.setInterval(s,420)}getStation(){return this.station}cycleStation(){const t=["salsa","synth","off"],e=t.indexOf(this.station);return this.station=t[(e+1)%t.length],this.musicPlaying&&this.setMusicActive(this.station!=="off"),this.station}setMusicActive(t){if(this.musicPlaying=t,window.clearInterval(this.musicTimer),!t||this.station==="off"||!this.ctx)return;this.musicStep=0;const e=this.station==="salsa"?145:125;this.musicTimer=window.setInterval(()=>{!this.ctx||!this.masterGain||this.muted||this.station==="off"||(this.station==="salsa"?this.playSalsaStep(this.musicStep):this.playSynthStep(this.musicStep),this.musicStep=(this.musicStep+1)%16)},e)}playSalsaStep(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;if([0,3,6,10,12].includes(t)){const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(1680,e),a.frequency.exponentialRampToValueAtTime(1150,e+.03),o.gain.setValueAtTime(.06,e),o.gain.exponentialRampToValueAtTime(.001,e+.04),a.connect(o),o.connect(this.masterGain),a.start(e),a.stop(e+.045)}if([0,4,8,12,14].includes(t)){const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(t%4===0?785:587,e);const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=1400,o.gain.setValueAtTime(.035,e),o.gain.exponentialRampToValueAtTime(.001,e+.07),a.connect(c),c.connect(o),o.connect(this.masterGain),a.start(e),a.stop(e+.075)}const s={0:110,3:164.81,6:130.81,8:98,11:146.83,14:123.47}[t];if(s){const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(s,e),o.gain.setValueAtTime(.14,e),o.gain.exponentialRampToValueAtTime(.001,e+.2),a.connect(o),o.connect(this.masterGain),a.start(e),a.stop(e+.22)}const r={2:[440,523.25],5:[440,659.25],9:[392,493.88],13:[392,587.33]};if(r[t])for(const a of r[t]){const o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(a,e),c.gain.setValueAtTime(.045,e),c.gain.exponentialRampToValueAtTime(.001,e+.12),o.connect(c),c.connect(this.masterGain),o.start(e),o.stop(e+.13)}}playSynthStep(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;if(t%4===0){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(135,e),s.frequency.exponentialRampToValueAtTime(42,e+.11),r.gain.setValueAtTime(.18,e),r.gain.exponentialRampToValueAtTime(.001,e+.13),s.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+.14)}if(t%2===0){const s=[82.41,82.41,98,98,110,110,73.42,98],r=s[t/2%s.length],a=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),c=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(r,e),o.type="lowpass",o.frequency.value=540,c.gain.setValueAtTime(.09,e),c.gain.exponentialRampToValueAtTime(.001,e+.16),a.connect(o),o.connect(c),c.connect(this.masterGain),a.start(e),a.stop(e+.18)}const n={0:329.63,4:392,6:493.88,10:440,12:392,14:329.63};if(n[t]){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(n[t],e);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=1200,r.gain.setValueAtTime(.032,e),r.gain.exponentialRampToValueAtTime(.001,e+.22),s.connect(a),a.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+.24)}}playRadioChirp(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(1480,t),e.frequency.setValueAtTime(1920,t+.06),n.gain.setValueAtTime(.14,t),n.gain.exponentialRampToValueAtTime(.001,t+.14),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.15)}setRainAmbience(t){!this.running||!this.ctx||!this.rainGain||this.rainGain.gain.setTargetAtTime(t?.14:0,this.ctx.currentTime,.25)}updateEngine(t,e,n,s,r,a=1){if(!this.running||!this.ctx||!this.engineOsc1||!this.engineOsc2||!this.engineGain||!this.engineFilter)return;const o=this.ctx.currentTime;if(!r){this.engineGain.gain.setTargetAtTime(0,o,.08);return}const l=t*4.5%1*.55+t*.45,d=(58-s*4)*a+l*(115+s*10)*a+(n?42:0);this.engineOsc1.frequency.setTargetAtTime(d,o,.04),this.engineOsc2.frequency.setTargetAtTime(d*.5,o,.04);const f=260+l*620+(n?750:0)+s*90;this.engineFilter.frequency.setTargetAtTime(f,o,.05);const u=(e?.16:.09)+(n?.07:0);this.engineGain.gain.setTargetAtTime(u,o,.05)}playHorn(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=430-t*22,s=(r,a)=>{if(!this.ctx||!this.masterGain)return;const o=this.ctx.createOscillator(),c=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sawtooth",c.type="square",o.frequency.setValueAtTime(n,r),c.frequency.setValueAtTime(n*1.25,r);const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=1100,h.Q.value=1.4,l.gain.setValueAtTime(.001,r),l.gain.linearRampToValueAtTime(.28,r+.015),l.gain.setValueAtTime(.25,r+a-.02),l.gain.exponentialRampToValueAtTime(.001,r+a),o.connect(h),c.connect(h),h.connect(l),l.connect(this.masterGain),o.start(r),c.start(r),o.stop(r+a+.02),c.stop(r+a+.02)};s(e,.09),s(e+.12,.2)}playNearMiss(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle";const r=Math.min(980,390+t*55);n.frequency.setValueAtTime(r,e),n.frequency.exponentialRampToValueAtTime(r*1.5,e+.14),s.gain.setValueAtTime(.22,e),s.gain.exponentialRampToValueAtTime(.001,e+.18),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.2)}playStuntBonus(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,s)=>{if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n,t+s*.045),a.gain.setValueAtTime(.16,t+s*.045),a.gain.exponentialRampToValueAtTime(.001,t+s*.045+.14),r.connect(a),a.connect(this.masterGain),r.start(t+s*.045),r.stop(t+s*.045+.15)})}playCrash(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.sampleRate*(t?.34:.18),s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=s.getChannelData(0);for(let d=0;d<n;d++)r[d]=(Math.random()*2-1)*Math.exp(-d/(n*.35));const a=this.ctx.createBufferSource();a.buffer=s;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=t?520:880;const c=this.ctx.createGain();c.gain.setValueAtTime(t?.45:.28,e),c.gain.exponentialRampToValueAtTime(.001,e+(t?.34:.18)),a.connect(o),o.connect(c),c.connect(this.masterGain),a.start(e);const l=this.ctx.createOscillator(),h=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(t?120:160,e),l.frequency.exponentialRampToValueAtTime(34,e+.22),h.gain.setValueAtTime(.38,e),h.gain.exponentialRampToValueAtTime(.001,e+.24),l.connect(h),h.connect(this.masterGain),l.start(e),l.stop(e+.25)}playResult(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime;(t?[523.25,659.25,783.99,1046.5]:[349.23,311.13,277.18,233.08]).forEach((s,r)=>{if(!this.ctx||!this.masterGain)return;const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=t?"triangle":"sawtooth";const c=e+r*.11;a.frequency.setValueAtTime(s,c),o.gain.setValueAtTime(.2,c),o.gain.exponentialRampToValueAtTime(.001,c+.26),a.connect(o),o.connect(this.masterGain),a.start(c),a.stop(c+.28)})}}class bv{constructor(t){I(this,"scene");I(this,"root");I(this,"riderGroup");I(this,"bikeGroup");I(this,"ambulanceGroup");I(this,"sirenRed");I(this,"sirenBlue");I(this,"sirenLight");I(this,"smokePuffs",[]);I(this,"active",!1);I(this,"elapsed",0);I(this,"riderX",0);I(this,"ambulanceStartZ",-75);I(this,"ambulanceTargetZ",-3.8);I(this,"ambulanceX",3.2);this.scene=t,this.root=new kt,this.root.visible=!1,this.riderGroup=this.buildFallenRider(),this.bikeGroup=this.buildFallenBike(13183530,16234289),this.ambulanceGroup=this.buildAmbulance(),this.root.add(this.riderGroup),this.root.add(this.bikeGroup),this.root.add(this.ambulanceGroup),this.scene.add(this.root)}buildFallenRider(){const t=new kt,e=new ge({color:14261106,flatShading:!0}),n=new ge({color:15087942,flatShading:!0}),s=new ge({color:16769075,flatShading:!0}),r=new ge({color:2508371,flatShading:!0}),a=new ge({color:16317180,flatShading:!0}),o=new ge({color:1914199,flatShading:!0}),c=new pt({color:723986}),l=new T(new tt(.56,.24,.72),n);l.position.set(0,.14,0),t.add(l);const h=new T(new tt(.58,.26,.45),s);h.position.set(0,.145,.04),t.add(h);const d=new T(new _e(.22,8,8),o);d.position.set(.05,.21,-.54),t.add(d);const f=new T(new tt(.28,.12,.12),c);f.position.set(.05,.27,-.62),t.add(f);const u=new T(new tt(.68,.16,.18),e);u.position.set(-.56,.1,-.18),u.rotation.y=.42,t.add(u);const m=new T(new tt(.68,.16,.18),e);m.position.set(.58,.1,.12),m.rotation.y=-.35,t.add(m);const v=new T(new tt(.22,.18,.85),r);v.position.set(-.24,.11,.74),v.rotation.y=-.28,t.add(v);const g=new T(new tt(.22,.18,.85),r);g.position.set(.26,.11,.72),g.rotation.y=.34,t.add(g);const p=new T(new tt(.18,.22,.28),a);p.position.set(-.4,.13,1.15),p.rotation.y=-.3,t.add(p);const S=new T(new tt(.18,.22,.28),a);return S.position.set(.45,.13,1.12),S.rotation.y=.4,t.add(S),t}buildFallenBike(t,e){const n=new kt,s=new ge({color:t,flatShading:!0}),r=new ge({color:e,flatShading:!0}),a=new ge({color:1776932,flatShading:!0}),o=new T(new tt(.45,.55,1.55),s);o.name="bikePrimary",o.position.set(0,.52,0),n.add(o);const c=new T(new tt(.48,.25,.65),r);c.name="bikeAccent",c.position.set(0,.82,-.15),n.add(c);const l=new T(new Ht(.03,.03,.85,6),a);l.rotation.z=Math.PI/2,l.position.set(0,.96,-.58),n.add(l);for(const h of[-.68,.68]){const d=new T(new Ht(.32,.32,.18,10),a);d.rotation.z=Math.PI/2,d.position.set(0,.32,h),n.add(d)}return n.rotation.z=Math.PI/2-.12,n.position.set(2.1,.25,-1.6),n.rotation.y=.65,n}buildAmbulance(){const t=new kt,e=new ge({color:16317180,flatShading:!0}),n=new ge({color:14753096,flatShading:!0}),s=new ge({color:1976635,flatShading:!0}),r=new ge({color:1119e3}),a=new T(new tt(2.45,2.25,4.4),e);a.position.set(0,1.55,-.6),t.add(a);const o=new T(new tt(2.3,1.65,1.85),e);o.position.set(0,1.25,2.45),t.add(o);const c=new T(new tt(2.05,.72,.1),s);c.position.set(0,1.58,3.38),c.rotation.x=-.18,t.add(c);const l=new T(new tt(2.5,.32,6.2),n);l.position.set(0,1.05,.3),t.add(l);for(const u of[-1,1]){const m=new T(new tt(.06,.3,1),n);m.position.set(u*1.24,1.85,-.6),t.add(m);const v=new T(new tt(.06,1,.3),n);v.position.set(u*1.24,1.85,-.6),t.add(v)}const h=new T(new tt(1,.06,.32),n);h.position.set(0,2.7,-.6),t.add(h);const d=new T(new tt(.32,.06,1),n);d.position.set(0,2.7,-.6),t.add(d);const f=new pt({color:16775369});for(const u of[-1,1]){const m=new T(new tt(.42,.24,.08),f);m.position.set(u*.82,.85,3.38),t.add(m)}this.sirenRed=new T(new tt(.7,.28,.36),new pt({color:16719426})),this.sirenRed.position.set(-.45,2.82,1.25),t.add(this.sirenRed),this.sirenBlue=new T(new tt(.7,.28,.36),new pt({color:2450411})),this.sirenBlue.position.set(.45,2.82,1.25),t.add(this.sirenBlue),this.sirenLight=new $o(16719426,14,24),this.sirenLight.position.set(0,3.4,1.5),t.add(this.sirenLight);for(const u of[-1,1])for(const m of[-1.7,2.15]){const v=new T(new Ht(.44,.44,.3,8),r);v.rotation.z=Math.PI/2,v.position.set(u*1.18,.44,m),t.add(v)}return t}start(t,e){this.active=!0,this.elapsed=0,this.riderX=Ne.clamp(t,Cr+2,Ts-2);const n=this.bikeGroup.getObjectByName("bikePrimary"),s=this.bikeGroup.getObjectByName("bikeAccent");n&&n.material.color.setHex(e.primaryColor),s&&s.material.color.setHex(e.accentColor),this.riderGroup.position.set(this.riderX,0,-2.2),this.riderGroup.rotation.y=(Math.random()-.5)*.7;const r=this.riderX>0?-1:1;this.bikeGroup.position.set(this.riderX+r*2.1,.22,-4.1),this.ambulanceX=Ne.clamp(this.riderX-r*3.1,Cr+1.8,Ts-1.8),this.ambulanceStartZ=-78,this.ambulanceTargetZ=-5.2,this.ambulanceGroup.position.set(this.ambulanceX,0,this.ambulanceStartZ),this.ambulanceGroup.rotation.y=r*.14,this.clearSmoke(),this.root.visible=!0}hide(){this.active=!1,this.root.visible=!1,this.clearSmoke()}clearSmoke(){for(const t of this.smokePuffs)this.root.remove(t.mesh);this.smokePuffs=[]}update(t,e){if(!this.active)return;this.elapsed+=t;const n=Math.min(1,this.elapsed/2.25),s=1-Math.pow(1-n,3),r=Ne.lerp(this.ambulanceStartZ,this.ambulanceTargetZ,s);this.ambulanceGroup.position.z=r;const a=n>.65&&n<.98?Math.sin((n-.65)/.33*Math.PI)*.05:0;this.ambulanceGroup.rotation.x=a;const o=Math.floor(this.elapsed*9)%2===0;if(this.sirenRed.material.color.setHex(o?16719426:3868690),this.sirenBlue.material.color.setHex(o?661309:3718648),this.sirenLight.color.setHex(o?16719426:3718648),Math.random()<t*8&&this.smokePuffs.length<18){const u=new T(new Wo(.22+Math.random()*.15,0),new pt({color:9741240,transparent:!0,opacity:.58}));u.position.copy(this.bikeGroup.position),u.position.y+=.35,this.root.add(u),this.smokePuffs.push({mesh:u,age:0,maxAge:1.5+Math.random()*.6,vx:(Math.random()-.5)*.6,vy:1.4+Math.random()*.7,vz:(Math.random()-.5)*.6})}for(let u=this.smokePuffs.length-1;u>=0;u--){const m=this.smokePuffs[u];m.age+=t,m.mesh.position.x+=m.vx*t,m.mesh.position.y+=m.vy*t,m.mesh.position.z+=m.vz*t;const v=m.age/m.maxAge,g=1+v*2.1;m.mesh.scale.setScalar(g),m.mesh.material.opacity=Math.max(0,.58*(1-v)),m.age>=m.maxAge&&(this.root.remove(m.mesh),this.smokePuffs.splice(u,1))}const c=.25+Math.min(.65,this.elapsed*.18),l=Ne.lerp(5.2,8.6,Math.min(1,this.elapsed/2.2)),h=Ne.lerp(2.2,4.4,Math.min(1,this.elapsed/2)),d=this.riderX+Math.sin(c)*l*.65,f=-2.2+Math.cos(c)*l;e.position.lerp(new U(d,h,f),Math.min(1,t*3.8)),e.fov+=(60-e.fov)*Math.min(1,t*4),e.updateProjectionMatrix(),e.lookAt(this.riderX,.75,-3.2)}}class wv{constructor(t){I(this,"root");I(this,"bannerCanvas");I(this,"bannerTex");I(this,"customerRightArm");I(this,"customerLeftArm");I(this,"padMat");I(this,"clock",0);I(this,"deliveryZoneMinX",2);this.root=new kt,this.root.visible=!1;const e=new Ut({color:14870768,roughness:.4,metalness:.5}),n=new pt({color:2278750});for(const M of[-1,1]){const _=new T(new tt(.65,8.2,.65),e);_.position.set(M*(Pe/2+.9),4.1,0),this.root.add(_);const D=new T(new tt(.72,7.6,.14),n);D.position.set(M*(Pe/2+.9),4.1,.3),this.root.add(D)}this.bannerCanvas=document.createElement("canvas"),this.bannerCanvas.width=512,this.bannerCanvas.height=128,this.bannerTex=new Oe(this.bannerCanvas),this.bannerTex.colorSpace=ve;const s=new T(new tt(12.5,2.5,.3),new pt({map:this.bannerTex}));s.position.set(0,7.8,0),this.root.add(s);const r=document.createElement("canvas");r.width=256,r.height=32;const a=r.getContext("2d");for(let M=0;M<16;M++)for(let _=0;_<2;_++)a.fillStyle=(M+_)%2===0?"#ffffff":"#111827",a.fillRect(M*16,_*16,16,16);const o=new Oe(r);o.colorSpace=ve;const c=new T(new fe(Pe,2.2),new pt({map:o}));c.rotation.x=-Math.PI/2,c.position.set(0,.04,0),this.root.add(c),this.padMat=new pt({color:4906624,transparent:!0,opacity:.42,depthWrite:!1});const l=new T(new fe(5.6,12),this.padMat);l.rotation.x=-Math.PI/2,l.position.set(5.5,.05,0),this.root.add(l);const h=new kt;h.position.set(Pe/2-.55,0,-.5),h.rotation.y=-.35;const d=new Ut({color:3718648,roughness:.75,flatShading:!0}),f=new Ut({color:1976635,roughness:.85,flatShading:!0}),u=new Ut({color:14261106,roughness:.7}),m=new T(new tt(.42,.85,.24),f);m.position.y=.42,h.add(m);const v=new T(new tt(.52,.7,.28),d);v.position.y=1.18,h.add(v);const g=new T(new _e(.22,8,8),u);g.position.y=1.72,h.add(g);const p=new tt(.14,.58,.14);p.translate(0,.25,0),this.customerLeftArm=new T(p,d),this.customerLeftArm.position.set(-.34,1.44,0),h.add(this.customerLeftArm),this.customerRightArm=new T(p,d),this.customerRightArm.position.set(.34,1.44,0),h.add(this.customerRightArm);const S=new T(new Ds(.42,0),new pt({color:4906624}));S.position.set(0,2.8,0),h.add(S),this.root.add(h),t.add(this.root)}configure(t){const e=this.bannerCanvas.getContext("2d");e.fillStyle="#064e3b",e.fillRect(0,0,512,128),e.strokeStyle="#4ade80",e.lineWidth=10,e.strokeRect(6,6,500,116),e.fillStyle="#fef08a",e.font="900 22px Arial, sans-serif",e.textAlign="center",e.fillText("🏁 ZONA DE ENTREGA · FRENA A LA DERECHA 🏁",256,38),e.fillStyle="#ffffff",e.font='900 50px "Arial Black", Impact, sans-serif',e.fillText(t,256,98),this.bannerTex.needsUpdate=!0,this.root.visible=!1}hide(){this.root.visible=!1}update(t,e){if(t>260||t<-20){this.root.visible=!1;return}this.root.visible=!0,this.root.position.z=-t,this.clock+=e,this.customerLeftArm.rotation.z=2.65+Math.sin(this.clock*11)*.42,this.customerRightArm.rotation.z=-2.65-Math.sin(this.clock*11+.6)*.42,this.padMat.opacity=.34+Math.sin(this.clock*8)*.14}}const Ev=[{cargo:"chamo",cargoLabel:"Chamo Apurado",emoji:"🏃‍♂️",description:"¡Llega tarde al examen! +60% propina por chupar espejo y caballitos.",steeringWeight:1,nearMissBonusMult:1.6,fragile:!1,nervous:!1,payFactor:1.05},{cargo:"torta",cargoLabel:"Torta de Cumpleaños",emoji:"🎂",description:"¡Cero choques ni huecos sin caballito! Si llega entera, paga doble.",steeringWeight:.94,nearMissBonusMult:1.15,fragile:!0,nervous:!1,payFactor:1.35},{cargo:"bombona",cargoLabel:"Bombona de Gas",emoji:"🧯",description:"Pesa un camión y gira lento, pero el flete paga una bola.",steeringWeight:.68,nearMissBonusMult:1.25,fragile:!1,nervous:!1,payFactor:1.75},{cargo:"senora",cargoLabel:"Señora Nerviosa",emoji:"👵",description:"Se persigna si pasas muy cerca, pero da tremenda propina si llegas rápido.",steeringWeight:.96,nearMissBonusMult:1.3,fragile:!1,nervous:!0,payFactor:1.3},{cargo:"empanadas",cargoLabel:"Empanadas Calientes",emoji:"🥟",description:"⭐ VIP: ¡Se enfrían si bajas el ritmo! Mantén gas y llega calienticas (+70% bono).",steeringWeight:1,nearMissBonusMult:1.35,fragile:!1,nervous:!1,hotFood:!0,isVip:!0,minJobs:2,payFactor:1.55},{cargo:"perro",cargoLabel:"Perro en Morral",emoji:"🐶",description:"⭐ VIP: ¡Ama el viento y las piruetas! Caballitos y near-miss disparan su propina x2.2.",steeringWeight:.98,nearMissBonusMult:2.2,fragile:!1,nervous:!1,dogJoy:!0,isVip:!0,minJobs:4,payFactor:1.75}],Av=[{name:"CHACAÍTO",dist:920,diff:1},{name:"PLAZA VZLA",dist:1050,diff:1},{name:"ALTAMIRA",dist:1220,diff:2},{name:"LAS MERCEDES",dist:1350,diff:2},{name:"LOS CORTIJOS",dist:1500,diff:2},{name:"PETARE",dist:1700,diff:3},{name:"EL VALLE",dist:1620,diff:3}];function Dh(i,t=0,e=0,n=3.8){const s=Ev.filter(u=>!u.minJobs||e>=u.minJobs||n>=(u.cargo==="perro"?4.4:4)),r=s.filter(u=>u.isVip),a=s.filter(u=>!u.isVip);let o;if(r.length>0){const u=r[Math.floor(Math.random()*r.length)],m=[...a,...r.filter(v=>v!==u)].sort(()=>Math.random()-.5).slice(0,2);o=[u,...m].sort(()=>Math.random()-.5)}else o=[...a].sort(()=>Math.random()-.5).slice(0,3);const c=[...Av].sort(()=>Math.random()-.5).slice(0,3),l=["day","sunset","night"].sort(()=>Math.random()-.5),h=Math.floor(Math.random()*3),d=Math.max(.85,i/90),f=1+Math.max(0,(n-3.8)*.25);return o.map((u,m)=>{const v=c[m],g=l[m],p=m===h||Math.random()<.3?"rain":"clear",S=Math.round(v.dist*d/50)*50,M=i/3.6*(.76+(v.diff-1)*.05),_=Math.max(24,Math.round(S/Math.max(15,M)+(p==="rain"?9:7))),D=(g==="night"?1.2:1)*(p==="rain"?1.25:1),R=Math.round((14+v.diff*6+t*10)*u.payFactor*D*f),C=p==="rain"?" 🌧️ Asfalto mojado (+25% pago).":g==="night"?" 🌙 Tarifa nocturna (+20% pago).":"";return{id:`${Date.now()}_${m}_${Math.random().toString(36).slice(2,6)}`,destination:v.name,cargo:u.cargo,cargoLabel:u.cargoLabel,emoji:u.emoji,description:u.description+C,distanceMeters:S,timeLimitSec:_,basePay:R,difficulty:v.diff,timeOfDay:g,weather:p,isVip:u.isVip,steeringWeight:u.steeringWeight,nearMissBonusMult:u.nearMissBonusMult,fragile:u.fragile,nervous:u.nervous,hotFood:u.hotFood,dogJoy:u.dogJoy}})}function Uh(i){switch(i){case"day":return{label:"DÍA",icon:"☀️",clock:"11:20"};case"sunset":return{label:"ATARDECER",icon:"🌅",clock:"18:15"};case"night":return{label:"NOCHE",icon:"🌙",clock:"22:40"}}}const Tv=["¡Qué palo de agua mano, cuidado que resbala!","¡Mosca con ese asfalto jabonoso!","¡Se vino el aguacero sobre el Ávila!"],ki={chamo:{start:["¡Dale rosca mano que cierran la puerta!","¡Métele turbo que estoy tardísimo!"],nearMiss:["¡AAAAH ESA ES MI MOTO!","¡Uff le rozaste el retrovisor!","¡Qué manejo tan salvaje!"],wheelie:["¡MOTOPIRUETA EN LA FAJARDO!","¡Activa el caballito chamo!"],crash:["¡Epa epa, cuidado pues!","¡Me vas a dejar el pantalón en el asfalto!"],win:["¡Llegué a tiempo! Toma tu propina, eres un crack.","¡5 estrellas en la app hermano!"],lose:["Qué va chamo, ya cerraron...","Tardamos demasiado con esa cola."]},torta:{start:["Ojo con el merengue, lleva tres pisos...","Porfa no frenes de golpe que es pa’ mi mamá."],nearMiss:["¡Fino pero sin tumbar la caja!","¡A milímetro, qué pulso!"],wheelie:["¡Saltaste el hueco sin dañar la torta!","¡Qué técnica tan criminal!"],crash:["¡NOOO, SE APLASTÓ EL MERENGUE!","¡Ay Dios mío la torta de cumpleaños!"],win:["¡Llegó intacta! Te ganaste el cielo y un buen billete.","¡Ni una vela torcida, maestro!"],lose:["Ya se derritió el merengue en el camino...","La torta no sobrevivió la Fajardo."]},bombona:{start:["Agárrala bien atrás que esa bombona pesa.","Con calma en las curvas que vamos pesados."],nearMiss:["¡Pasa pegadito pero sin chocar el cilindro!","¡Fino, abriendo trocha!"],wheelie:["¡Caballito con bombona incluida, leyenda!","¡Qué fuerza tiene esa parrilla!"],crash:["¡EPA QUE LLEVAMOS GAS ATRÁS!","¡Cuidado que nos volvemos cohete!"],win:["¡Gracias vale, ahora sí hay arepas en casa!","¡Flete pesado cumplido al pelo!"],lose:["Se nos fue el día en la autopista con esta bombona.","Nos quedamos cortos de tiempo."]},senora:{start:["Mijo por favor despacio que yo soy nerviosa...","En el nombre del Padre, arranca pues."],nearMiss:["¡AY SANTO CRISTO, CASI NOS MATAS!","¡MIJO ESE ESPEJO ME ROZÓ LA RODILLA!","¡DIOS MÍO BÁJALE DOS!"],wheelie:["¡BAJA ESA RUEDA QUE ME DA UN INFARTO!","¡AVE MARÍA PURÍSIMA!"],crash:["¡TE LO DIJE MIJO, TE LO DIJE!","¡Ay mis vértebras!"],win:["¡Qué susto pasé pero llegué rapidísimo! Dios te bendiga, toma.","¡Bendición mijo, maneja como loco pero llega!"],lose:["Tanto susto para llegar tarde...","Ay mijo, mejor me iba en camionetica."]},empanadas:{start:["¡Acaban de salir del aceite, dale gas pa’ que no se enfríen!","¡Cazón y mechada calienticas, vuela!"],nearMiss:["¡Así se reparte empanada en Caracas!","¡Puro fuego, sigue volando!"],wheelie:["¡Con salsa de ajo y caballito incluido!","¡Qué flow de delivery!"],crash:["¡EPA SE REGÓ LA GUASACACA!","¡Cuidado con el bolso térmico!"],win:["¡Llegaron crujientes y calienticas! 5 estrellas y propina gorda.","¡Mejor delivery de Caracas!"],lose:["Se enfriaron las empanadas en la autopista...","Qué lástima, llegaron frías."]},perro:{start:["¡Guau! Firulais ama el viento en la cara.","¡Ponte los lentes Firulais que arrancamos!"],nearMiss:["🐶 ¡GUAU GUAU! (Le encantó esa esquivada)","🐶 ¡Orejas al viento, felicidad máxima!"],wheelie:["🐶 ¡PERRO PIRUETERO EN LA FAJARDO!","🐶 ¡WOOOOF! ¡Más caballito!"],crash:["🐶 ¡Auuu! Cuidado que asustaste a Firulais.","🐶 ¡Epa, suave con el perrito!"],win:["¡Firulais llegó feliz moviendo la cola! Propina VIP para ti.","¡El paseo favorito de Firulais, 5 estrellas!"],lose:["Firulais se aburrió de esperar...","No llegamos a tiempo al parque."]}};function Oi(i){return i[Math.floor(Math.random()*i.length)]}class Rv{constructor(t,e,n){I(this,"renderer");I(this,"scene");I(this,"camera");I(this,"world");I(this,"cockpit");I(this,"playerBike");I(this,"traffic");I(this,"wreck");I(this,"finishZone");I(this,"envMap");I(this,"particles");I(this,"audio");I(this,"fxCanvas");I(this,"fxCtx");I(this,"callbacks");I(this,"keys",new Set);I(this,"analogSteer",0);I(this,"autoGas",!1);I(this,"mode","menu");I(this,"cameraMode","third");I(this,"wreckActive",!1);I(this,"wreckTimer",0);I(this,"activeJob",null);I(this,"activeBike",fi[0]);I(this,"upgrades",ci());I(this,"cosmetics",Zo());I(this,"playerX",0);I(this,"lateralVel",0);I(this,"speedMs",24);I(this,"wheelieAmount",0);I(this,"wheelieActive",!1);I(this,"turboEnergy",.35);I(this,"turboActive",!1);I(this,"hornCooldown",0);I(this,"hornMaxCooldown",2);I(this,"distanceCovered",0);I(this,"timeRemaining",45);I(this,"combo",1);I(this,"comboTimer",0);I(this,"maxCombo",1);I(this,"stuntTips",0);I(this,"nearMisses",0);I(this,"wheelieDodges",0);I(this,"alcabalasDodged",0);I(this,"crashes",0);I(this,"maxLives",3);I(this,"lives",3);I(this,"integrity",100);I(this,"foodTemp",100);I(this,"dogJoy",55);I(this,"passengerStress",12);I(this,"passengerHype",35);I(this,"invulnTimer",0);I(this,"shakeIntensity",0);I(this,"clockSec",0);I(this,"lastChatLine","¡Listo pa’ rodar!");I(this,"wheelieTickAccum",0);I(this,"trancaTriggered",!1);I(this,"piqueTriggered",!1);I(this,"piqueActive",!1);I(this,"piqueRivalMesh",null);I(this,"piqueRivalZ",-18);I(this,"piqueRivalX",3.4);I(this,"piqueRivalSpeedMs",20);I(this,"piqueRemainingMeters",0);I(this,"piqueBonusEarned",0);I(this,"piqueReward",35);I(this,"wasBrakingAtFinish",!1);I(this,"rafId",0);I(this,"lastTime",0);I(this,"handleResize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.resizeFxCanvas()});I(this,"handleKeyDown",t=>{const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&this.mode==="playing"&&t.preventDefault(),e==="KeyM"&&!t.repeat){this.audio.toggleMute();return}if((e==="KeyP"||e==="Escape")&&!t.repeat){this.mode==="playing"?this.setPaused(!0):this.mode==="paused"&&this.setPaused(!1);return}this.mode==="playing"&&(e==="KeyE"||e==="KeyH")&&!t.repeat&&this.triggerHorn(),this.mode==="playing"&&e==="KeyC"&&!t.repeat&&this.toggleCamera(),this.mode==="playing"&&e==="KeyR"&&!t.repeat&&this.cycleRadio(),this.keys.add(e)});I(this,"handleKeyUp",t=>{this.keys.delete(t.code)});I(this,"loop",t=>{this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.05,(t-this.lastTime)/1e3);this.lastTime=t,this.clockSec+=e,this.mode==="menu"?this.updateMenuBackdrop(e,t):this.mode==="result"?this.wreckActive?(this.wreck.update(e,this.camera),this.world.update(0,e)):this.updateMenuBackdrop(e,t):this.mode==="wrecked"?(this.wreck.update(e,this.camera),this.world.update(0,e),this.fxCtx.clearRect(0,0,this.fxCanvas.width,this.fxCanvas.height),this.wreckTimer-=e,this.wreckTimer<=0&&this.finishRun(!1,"¡3 CHOQUES! TE LLEVÓ LA AMBULANCIA")):this.mode==="playing"&&this.updateGameplay(e,t),this.renderer.render(this.scene,this.camera)});this.fxCanvas=e,this.fxCtx=e.getContext("2d"),this.callbacks=n,this.audio=new Sv,this.renderer=new Qg({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=zl,this.renderer.toneMappingExposure=1.08,this.scene=new lh,this.camera=new We(78,window.innerWidth/window.innerHeight,.08,520),this.camera.position.set(0,2.55,4.35),this.scene.add(this.camera),this.world=new dv(this.scene),this.envMap=new lv(this.renderer),this.envMap.applyToScene(this.scene,"sunset","clear"),this.particles=new hv(this.scene),this.cockpit=new xv(this.camera),this.playerBike=new Mv(this.scene),this.traffic=new yv(this.scene),this.wreck=new bv(this.scene),this.finishZone=new wv(this.scene),this.traffic.seedInitialTraffic(),this.applyCameraVisibility(),this.resizeFxCanvas(),this.bindEvents(),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}bindEvents(){window.addEventListener("resize",this.handleResize),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp)}resizeFxCanvas(){this.fxCanvas.width=window.innerWidth,this.fxCanvas.height=window.innerHeight}setVirtualKey(t,e){e?this.keys.add(t):this.keys.delete(t)}setAnalogSteer(t){this.analogSteer=Ne.clamp(t,-1,1)}setAutoGas(t){this.autoGas=t}isAutoGas(){return this.autoGas}pressHorn(){this.mode==="playing"&&(this.audio.unlock(),this.triggerHorn())}toggleCamera(){this.mode==="playing"&&(this.cameraMode=this.cameraMode==="third"?"first":"third",this.applyCameraVisibility(),this.callbacks.onEventPopup(this.cameraMode==="third"?"🎥 CÁMARA: TERCERA PERSONA":"🎥 CÁMARA: PRIMERA PERSONA","#e2e8f0"))}cycleRadio(){if(this.mode!=="playing")return;this.audio.unlock();const t=this.audio.cycleStation();this.callbacks.onEventPopup(`📻 ${El[t]}`,"#facc15")}applyCameraVisibility(){const t=this.cameraMode==="first"&&!this.wreckActive,e=this.cameraMode==="third"&&!this.wreckActive;this.cockpit.root.visible=t,this.playerBike.setVisible(e)}setBikeLoadout(t,e,n){this.activeBike=t,this.upgrades={...e},n&&(this.cosmetics=n),this.cockpit.setBikeModel(t,this.cosmetics),this.playerBike.setBikeModel(t,this.cosmetics)}clearPiqueRival(){this.piqueRivalMesh&&(this.scene.remove(this.piqueRivalMesh),this.piqueRivalMesh=null),this.piqueActive=!1}startJob(t,e,n,s){this.audio.unlock(),this.audio.setSiren(!1),this.wreck.hide(),this.clearPiqueRival(),this.wreckActive=!1,this.camera.rotation.set(0,0,0),this.setBikeLoadout(e,n,s),this.playerBike.setCargo(t.cargo),this.finishZone.configure(t.destination),this.applyCameraVisibility(),this.activeJob=t,this.mode="playing",this.playerX=0,this.lateralVel=0,this.speedMs=15,this.wheelieAmount=0,this.wheelieActive=!1,this.turboEnergy=.4,this.turboActive=!1,this.hornCooldown=0,this.hornMaxCooldown=Math.max(.45,.85-n.exhaust*.09),this.distanceCovered=0,this.timeRemaining=t.timeLimitSec,this.combo=1,this.comboTimer=0,this.maxCombo=1,this.stuntTips=0,this.nearMisses=0,this.wheelieDodges=0,this.alcabalasDodged=0,this.crashes=0,this.lives=this.maxLives,this.integrity=100,this.foodTemp=100,this.dogJoy=55,this.passengerStress=10,this.passengerHype=35,this.invulnTimer=.8,this.shakeIntensity=0,this.wheelieTickAccum=0,this.trancaTriggered=!1,this.piqueTriggered=!1,this.piqueBonusEarned=0,this.wasBrakingAtFinish=!1,this.world.setAtmosphere(t.timeOfDay,t.weather),this.envMap.applyToScene(this.scene,t.timeOfDay,t.weather),this.particles.clear(),this.cockpit.setAtmosphere(t.timeOfDay,t.weather),this.playerBike.setAtmosphere(t.timeOfDay,t.weather),this.audio.setRainAmbience(t.weather==="rain"),this.audio.setMusicActive(!0),this.traffic.clear(),this.traffic.seedInitialTraffic();const r=t.weather==="rain"&&Math.random()<.6?Oi(Tv):Oi(ki[t.cargo].start);this.sayChatter(t.cargoLabel.toUpperCase(),r)}setPaused(t){this.mode!=="playing"&&this.mode!=="paused"||(this.mode=t?"paused":"playing",this.keys.clear(),this.callbacks.onPauseToggle(t),t?(this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setMusicActive(!1)):this.activeJob&&(this.audio.setRainAmbience(this.activeJob.weather==="rain"),this.audio.setMusicActive(!0)))}returnToMenu(){this.mode="menu",this.activeJob=null,this.keys.clear(),this.wreck.hide(),this.finishZone.hide(),this.clearPiqueRival(),this.wreckActive=!1,this.playerBike.setCargo(null),this.applyCameraVisibility(),this.camera.rotation.set(0,0,0),this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setSiren(!1),this.audio.setMusicActive(!1),this.world.setAtmosphere("sunset","clear"),this.envMap.applyToScene(this.scene,"sunset","clear"),this.particles.clear(),this.cockpit.setAtmosphere("sunset","clear"),this.playerBike.setAtmosphere("sunset","clear")}sayChatter(t,e){this.lastChatLine=e,this.callbacks.onChatter(t,e)}triggerHorn(){if(this.hornCooldown>0)return;this.hornCooldown=this.hornMaxCooldown,this.audio.playHorn(this.upgrades.exhaust),this.callbacks.onHornPulse();const t=38+this.upgrades.exhaust*9,e=.95+this.upgrades.exhaust*.24,n=.52+this.upgrades.exhaust*.09,{nudged:s,ignored:r}=this.traffic.applyHornWave(this.playerX,t,e,n);s>0?this.callbacks.onEventPopup(`📢 ¡CORNETAZO! (${s} apartados)`,"#38bdf8"):r>0&&this.callbacks.onEventPopup("😤 ¡NI TE PARARON BOLA!","#fb923c")}updateMenuBackdrop(t,e){this.world.update(16*t,t),this.traffic.update(t,16,0,!1,1);const s=Math.sin(this.clockSec*.65)*1.3,r=Math.cos(this.clockSec*.65)*.28,a=16*3.6;this.cameraMode==="third"?(this.playerBike.setVisible(!0),this.cockpit.root.visible=!1,this.playerBike.update(t,s,r,16,0,!1,!1,100,0,30,this.clockSec),this.camera.position.set(s*.85,2.55,4.35),this.camera.lookAt(s,1.05,-7),this.camera.fov=78,this.camera.updateProjectionMatrix()):(this.playerBike.setVisible(!1),this.cockpit.root.visible=!0,this.camera.position.set(s,1.42+Math.sin(this.clockSec*2.1)*.02,0),this.camera.rotation.set(.01,0,-r*.14),this.camera.fov=74,this.camera.updateProjectionMatrix(),this.cockpit.update(t,r,a,this.activeBike.baseTopSpeedKmh,0,!1,this.clockSec),this.cockpit.drawPhoneScreen({destination:"CARACAS",cargoEmoji:"🏍️",remainingMeters:0,timeRemaining:0,speedKmh:a,chatLine:"Elige tu carrerita..."},e)),this.fxCtx.clearRect(0,0,this.fxCanvas.width,this.fxCanvas.height)}updateGameplay(t,e){const n=this.activeJob;if(!n)return;const s=this.keys.has("KeyS")||this.keys.has("ArrowDown"),r=(this.keys.has("KeyW")||this.keys.has("ArrowUp")||this.autoGas)&&!s,a=this.keys.has("KeyA")||this.keys.has("ArrowLeft"),o=this.keys.has("KeyD")||this.keys.has("ArrowRight"),c=this.keys.has("Space"),l=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),h=this.activeBike,d=n.weather==="rain",f=d?Math.min(.95,.64+this.upgrades.handling*.05+h.cargoStabilityBonus*.45):1,u=Br(h,this.upgrades),m=u/3.6,v=(34+this.upgrades.turbo*8)*h.turboMult/3.6,g=h.baseAccel+this.upgrades.engine*2.8,p=(28+this.upgrades.handling*4.5)*h.handlingMult*(d?.84:1),S=h.cargoStabilityBonus+this.upgrades.rack*.08,M=Math.min(1.08,n.steeringWeight+S),_=Math.max(.2,(.42-this.upgrades.turbo*.04)/Math.sqrt(h.turboMult));l&&this.turboEnergy>.04&&!s?(this.turboActive=!0,this.turboEnergy=Math.max(0,this.turboEnergy-_*t)):this.turboActive=!1,this.wheelieActive=c&&this.speedMs>12&&!s;const D=this.wheelieActive?1:0;if(this.wheelieAmount+=(D-this.wheelieAmount)*Math.min(1,t*9),this.wheelieActive){const ot=(.09+this.upgrades.turbo*.02)*t;if(this.turboEnergy=Math.min(1,this.turboEnergy+ot),this.wheelieTickAccum+=t,this.wheelieTickAccum>=1.1){this.wheelieTickAccum=0;const At=.65*this.combo*n.nearMissBonusMult;this.stuntTips+=At,this.callbacks.onEventPopup(`🔥 ¡CABALLITO! +$${At.toFixed(2)}`,"#fbbf24")}}else this.wheelieTickAccum=0;const R=h.maxSpeedCapKmh/3.6,C=Math.min(R,m+(this.turboActive?v:0));if(this.turboActive)this.speedMs+=g*2.2*t;else if(r)this.speedMs+=g*t;else if(s){if(this.speedMs-=p*t,n.fragile&&this.speedMs>20&&Math.random()<t*2.2){const ot=Math.max(1.5,4-this.upgrades.rack*.6);this.integrity=Math.max(0,this.integrity-ot)}}else this.speedMs>11.5?this.speedMs-=6.5*t:this.speedMs+=7.5*t;this.speedMs=Ne.clamp(this.speedMs,8,C);const L=(o?1:0)-(a?1:0),b=L!==0?L:this.analogSteer,x=this.wheelieActive?.56:1,P=h.handlingMult+this.upgrades.handling*.14,G=10.6*P*M*x,k=45*P*M*f,q=b*G;this.lateralVel+=(q-this.lateralVel)*Math.min(1,t*(k/4.2)),this.playerX+=this.lateralVel*t,this.playerX<=Cr?(this.playerX=Cr,this.lateralVel=Math.max(0,this.lateralVel),this.speedMs=Math.max(12,this.speedMs-22*t),this.shakeIntensity=Math.max(this.shakeIntensity,.18),Math.random()<t*18&&this.particles.emitSparks(this.playerX-.45,.45,0,2)):this.playerX>=Ts&&(this.playerX=Ts,this.lateralVel=Math.min(0,this.lateralVel),this.speedMs=Math.max(12,this.speedMs-22*t),this.shakeIntensity=Math.max(this.shakeIntensity,.18),Math.random()<t*18&&this.particles.emitSparks(this.playerX+.45,.45,0,2)),d&&Math.random()<t*28&&this.particles.emitWaterSpray(this.playerX,0,this.speedMs),this.turboActive&&Math.random()<t*36&&this.particles.emitTurboTrail(this.playerX,0,h.accentColor),this.particles.update(t),this.hornCooldown>0&&(this.hornCooldown=Math.max(0,this.hornCooldown-t)),this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-t)),this.shakeIntensity>0&&(this.shakeIntensity=Math.max(0,this.shakeIntensity-t*2.4)),this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.combo=1));const J=this.speedMs*t;this.distanceCovered+=J,this.timeRemaining-=t,this.wasBrakingAtFinish=s,this.world.update(J,t);const B=Math.max(0,n.distanceMeters-this.distanceCovered);this.finishZone.update(B,t),!this.trancaTriggered&&this.distanceCovered>n.distanceMeters*.28&&B>320&&(this.trancaTriggered=!0,Math.random()<.72&&(this.traffic.spawnTrancaJam(),this.audio.playRadioChirp(),this.sayChatter("📻 LÍNEA MOTOTAXI","¡Mosca muchachos, se armó una tranca adelante!"),this.callbacks.onEventPopup("🚗 ¡TRANCA ADELANTE! USA CORNETA O CONTRAVÍA","#fb923c"))),!this.piqueTriggered&&this.distanceCovered>n.distanceMeters*.45&&B>380&&(this.piqueTriggered=!0,Math.random()<.78&&this.startPiqueDuel(m)),this.piqueActive&&this.piqueRivalMesh&&this.updatePiqueDuel(t,J);const X=this.traffic.update(t,this.speedMs,this.playerX,this.wheelieAmount>.45,n.difficulty),z=this.playerX<wo;z&&this.speedMs>18&&(this.turboEnergy=Math.min(1,this.turboEnergy+.08*t));for(const ot of X.nearMisses){this.nearMisses++;const At=ot.vehicle.oncoming?1:.5;this.combo=Math.min(6,Number((this.combo+At).toFixed(1))),this.comboTimer=4.5,this.maxCombo=Math.max(this.maxCombo,this.combo);const Ot=ot.vehicle.oncoming?1.85:1,Z=(.17+ot.tightness*.1)*(1+this.upgrades.turbo*.22)*Ot;this.turboEnergy=Math.min(1,this.turboEnergy+Z);const st=(1.1+ot.tightness*.8)*this.combo*n.nearMissBonusMult*Ot;this.stuntTips+=st,this.shakeIntensity=Math.max(this.shakeIntensity,ot.vehicle.oncoming?.16:.09),this.audio.playNearMiss(this.combo+(ot.vehicle.oncoming?2:0)),this.passengerHype=Math.min(100,this.passengerHype+(ot.vehicle.oncoming?34:22)),this.passengerStress=Math.min(100,this.passengerStress+(n.nervous?34:10)),n.dogJoy&&(this.dogJoy=Math.min(100,this.dogJoy+16));const A=ot.vehicle.oncoming?"⚡ ¡CONTRAVÍA DE INFARTO":ot.vehicle.kind==="moto"?"🏍️ ¡PIQUE DE MOTORIZADO":ot.vehicle.kind==="buseta"?"¡CHUPASTE BUSETA":"¡CHUPASTE ESPEJO",Et=ot.vehicle.oncoming?"#facc15":ot.vehicle.kind==="moto"?"#fb923c":"#00f5d4";this.callbacks.onEventPopup(`${A} x${this.combo.toFixed(1)}! +$${st.toFixed(2)}`,Et),(Math.random()<.45||n.nervous||ot.vehicle.oncoming)&&this.sayChatter(n.cargoLabel.toUpperCase(),Oi(ki[n.cargo].nearMiss))}if(X.potholeWheelies>0){this.wheelieDodges+=X.potholeWheelies,this.combo=Math.min(6,Number((this.combo+.5).toFixed(1))),this.comboTimer=5,this.maxCombo=Math.max(this.maxCombo,this.combo),this.turboEnergy=Math.min(1,this.turboEnergy+.26);const ot=2.2*this.combo;this.stuntTips+=ot,this.audio.playStuntBonus(),n.dogJoy&&(this.dogJoy=Math.min(100,this.dogJoy+18)),this.callbacks.onEventPopup(`🏍️ ¡CABALLITO SOBRE HUECO! +$${ot.toFixed(2)}`,"#fbbf24"),this.sayChatter(n.cargoLabel.toUpperCase(),Oi(ki[n.cargo].wheelie))}if(X.alcabalasDodged>0){this.alcabalasDodged+=X.alcabalasDodged,this.combo=Math.min(6,Number((this.combo+1).toFixed(1))),this.comboTimer=5,this.maxCombo=Math.max(this.maxCombo,this.combo),this.turboEnergy=Math.min(1,this.turboEnergy+.32);const ot=3.5*this.combo;this.stuntTips+=ot,this.audio.playStuntBonus(),this.callbacks.onEventPopup(`🚨 ¡ALCABALA BURLADA! +$${ot.toFixed(2)}`,"#a78bfa")}if(X.potholeHits>0&&this.invulnTimer<=0&&(this.speedMs=Math.max(12,this.speedMs*.62),this.combo=1,this.comboTimer=0,this.shakeIntensity=.35,this.passengerStress=Math.min(100,this.passengerStress+28),this.passengerHype=Math.max(0,this.passengerHype-22),this.audio.playCrash(!1),this.callbacks.onDamageFlash(),this.callbacks.onEventPopup("🕳️ ¡CAÍSTE EN UN HUECO! (Usa ESPACIO)","#fb923c"),n.fragile)){const ot=Math.max(10,22-this.upgrades.rack*3);this.integrity=Math.max(0,this.integrity-ot)}if(X.crashes.length>0&&this.invulnTimer<=0){const ot=X.crashes[0];this.crashes++,this.lives=Math.max(0,this.lives-1),this.invulnTimer=1.15,this.speedMs=12,this.combo=1,this.comboTimer=0,this.turboActive=!1,this.shakeIntensity=.55,this.passengerStress=100,this.passengerHype=Math.max(0,this.passengerHype-45),n.dogJoy&&(this.dogJoy=Math.max(10,this.dogJoy-26));const At=this.playerX>=ot.x?1:-1;this.lateralVel=At*8.5,this.audio.playCrash(!0),this.particles.emitSparks(this.playerX,.65,-.5,18),this.callbacks.onDamageFlash();const Ot=this.lives>0?`(${this.lives} ${this.lives===1?"vida":"vidas"})`:"(SIN VIDAS)",Z=ot.source==="alcabala"?`🚨 ¡TE PARÓ LA ALCABALA! -1 VIDA ${Ot}`:`💥 ¡PORRAZO! -1 VIDA ${Ot}`;if(ot.source==="alcabala"&&(this.timeRemaining=Math.max(0,this.timeRemaining-3)),this.callbacks.onEventPopup(Z,"#ff4d6d"),this.sayChatter(n.cargoLabel.toUpperCase(),Oi(ki[n.cargo].crash)),n.fragile){const st=Math.max(14,30-this.upgrades.rack*4);this.integrity=Math.max(0,this.integrity-st)}}const et=this.speedMs*3.6,ft=Ne.clamp((this.speedMs-8)/Math.max(8,m-8),0,1.35),mt=this.lateralVel/G,Qt=(this.cameraMode==="third"?78:74)+ft*14+(this.turboActive?9:0);this.camera.fov+=(Qt-this.camera.fov)*Math.min(1,t*8),this.camera.updateProjectionMatrix();const Y=(Math.random()-.5)*this.shakeIntensity*.45,ct=(Math.random()-.5)*this.shakeIntensity*.45;if(this.playerBike.update(t,this.playerX,mt,this.speedMs,this.wheelieAmount,this.turboActive,s,this.integrity,this.passengerStress,this.passengerHype,this.clockSec),this.cameraMode==="third"){const ot=this.playerX*.92+mt*.35+Y,At=2.48+this.wheelieAmount*.22+ct,Ot=4.35+ft*.35+(this.turboActive?.3:0);this.camera.position.x+=(ot-this.camera.position.x)*Math.min(1,t*11),this.camera.position.y+=(At-this.camera.position.y)*Math.min(1,t*10),this.camera.position.z+=(Ot-this.camera.position.z)*Math.min(1,t*8),this.camera.lookAt(this.playerX+mt*.85,1.15+this.wheelieAmount*.25,-14),this.camera.rotation.z=-mt*.055}else{this.camera.position.set(this.playerX+Y,1.38+this.wheelieAmount*.24+ct,0),this.camera.rotation.y=0;const ot=-mt*.14;this.camera.rotation.z+=(ot-this.camera.rotation.z)*Math.min(1,t*11);const At=this.wheelieAmount*.13+(s?-.035:0);this.camera.rotation.x+=(At-this.camera.rotation.x)*Math.min(1,t*10),this.cockpit.update(t,mt,et,u,this.wheelieAmount,this.turboActive,this.clockSec)}const vt=Uh(n.timeOfDay),at=Math.max(0,n.distanceMeters-this.distanceCovered);if(this.cockpit.drawPhoneScreen({destination:n.destination,cargoEmoji:n.emoji,remainingMeters:at,timeRemaining:Math.max(0,this.timeRemaining),speedKmh:et,chatLine:this.lastChatLine,clockText:vt.clock,weatherIcon:n.weather==="rain"?"🌧️":vt.icon,alertColor:this.timeRemaining<10?"#dc2626":"#128c7e"},e),this.audio.updateEngine(ft,r,this.turboActive,this.upgrades.exhaust,!0,h.enginePitchFactor),this.drawSpeedlines(et,this.turboActive,d),n.hotFood){const ot=this.speedMs/Math.max(15,m);if(this.turboActive||ot>.82)this.foodTemp=Math.min(100,this.foodTemp+1.5*t);else{const At=ot<.5?5.2:2.1;this.foodTemp=Math.max(0,this.foodTemp-At*t)}}if(n.dogJoy&&(this.wheelieActive||this.turboActive?this.dogJoy=Math.min(100,this.dogJoy+10*t):this.dogJoy=Math.max(30,this.dogJoy-2.2*t)),this.turboActive||this.wheelieActive||z)this.passengerHype=Math.min(100,this.passengerHype+16*t),n.nervous&&(this.passengerStress=Math.min(100,this.passengerStress+18*t));else{const ot=et>68?60:28;this.passengerHype+=(ot-this.passengerHype)*Math.min(1,t*.65),this.passengerStress=Math.max(8,this.passengerStress-11*t)}const It=d?`${vt.icon}🌧️`:vt.icon;this.callbacks.onHudUpdate({speedKmh:Math.round(et),remainingMeters:Math.round(at),progressRatio:Math.min(1,this.distanceCovered/n.distanceMeters),timeRemaining:Math.max(0,this.timeRemaining),turboRatio:this.turboEnergy,hornReadyRatio:1-this.hornCooldown/this.hornMaxCooldown,combo:this.combo,earnedSoFar:n.basePay+this.stuntTips+this.piqueBonusEarned,isWheelie:this.wheelieActive,isTurbo:this.turboActive,inContravia:z,lives:this.lives,maxLives:this.maxLives,integrity:Math.round(this.integrity),showIntegrity:n.fragile,destination:n.destination,cargoBadge:`${n.emoji} ${n.cargoLabel.toUpperCase()} · ${It}`,radioLabel:El[this.audio.getStation()],cargoStatus:this.buildCargoLiveStatus(n,et),pique:{active:this.piqueActive,remainingMeters:Math.max(0,Math.round(this.piqueRemainingMeters)),winning:this.piqueRivalZ>=0,reward:this.piqueReward}}),this.lives<=0?this.enterWreckSequence():this.distanceCovered>=n.distanceMeters?this.finishRun(!0,"¡CARRERITA COMPLETADA!"):n.fragile&&this.integrity<=0?this.finishRun(!1,"¡LA TORTA QUEDÓ HECHA PURÉ!"):this.timeRemaining<=0&&this.finishRun(!1,"¡SE ACABÓ EL TIEMPO!")}buildCargoLiveStatus(t,e){if(t.cargo==="torta"){const s=Math.round(this.integrity);return s>=80?{avatar:"🎂",name:"TORTA DE CUMPLEAÑOS",stateText:"INTACTA · AL PELO",meterLabel:"INTEGRIDAD",meterPct:s,mood:"good"}:s>=45?{avatar:"🍰",name:"TORTA DE CUMPLEAÑOS",stateText:"MERENGUE MOVIDO",meterLabel:"INTEGRIDAD",meterPct:s,mood:"warn"}:{avatar:"🫠",name:"TORTA DE CUMPLEAÑOS",stateText:"¡CASI APLASTADA!",meterLabel:"INTEGRIDAD",meterPct:s,mood:"danger"}}if(t.cargo==="senora"){const s=Math.round(Math.max(0,100-this.passengerStress));return this.passengerStress>=72?{avatar:"😱",name:"SEÑORA NERVIOSA",stateText:"¡AY SANTO CRISTO!",meterLabel:"CALMA",meterPct:s,mood:"danger"}:this.passengerStress>=40?{avatar:"😟",name:"SEÑORA NERVIOSA",stateText:"PERSIGNÁNDOSE...",meterLabel:"CALMA",meterPct:s,mood:"warn"}:{avatar:"👵",name:"SEÑORA NERVIOSA",stateText:"TRANQUILA · BENDECIDA",meterLabel:"CALMA",meterPct:s,mood:"good"}}if(t.cargo==="bombona"){const s=Math.round(Math.max(15,100-this.passengerStress*.85));return this.passengerStress>=68?{avatar:"⚠️",name:"BOMBONA DE GAS",stateText:"¡REBOTANDO ATRÁS!",meterLabel:"ESTABILIDAD",meterPct:s,mood:"danger"}:this.passengerStress>=36?{avatar:"🧯",name:"BOMBONA DE GAS",stateText:"VIBRANDO EN PARRILLA",meterLabel:"ESTABILIDAD",meterPct:s,mood:"warn"}:{avatar:"🧯",name:"BOMBONA DE GAS",stateText:"BIEN AMARRADA",meterLabel:"ESTABILIDAD",meterPct:s,mood:"good"}}if(t.cargo==="empanadas"){const s=Math.round(this.foodTemp);return s>=72?{avatar:"🥟",name:"EMPANADAS CALIENTES",stateText:"🔥 CRUJIENDO · CALIENTICAS",meterLabel:"CALOR",meterPct:s,mood:"hype"}:s>=42?{avatar:"🥟",name:"EMPANADAS CALIENTES",stateText:"TIBIAS · ¡DALE GAS!",meterLabel:"CALOR",meterPct:s,mood:"warn"}:{avatar:"🥶",name:"EMPANADAS CALIENTES",stateText:"¡SE ESTÁN ENFRIANDO!",meterLabel:"CALOR",meterPct:s,mood:"danger"}}if(t.cargo==="perro"){const s=Math.round(this.dogJoy);return s>=75?{avatar:"🐶",name:"FIRULAIS EN MORRAL",stateText:"¡OREJAS AL VIENTO · FELIZ!",meterLabel:"ALEGRÍA",meterPct:s,mood:"hype"}:s>=45?{avatar:"🐕",name:"FIRULAIS EN MORRAL",stateText:"DISFRUTANDO EL PASEO",meterLabel:"ALEGRÍA",meterPct:s,mood:"good"}:{avatar:"🥺",name:"FIRULAIS EN MORRAL",stateText:"ASUSTADO · TIRA CABALLITO",meterLabel:"ALEGRÍA",meterPct:s,mood:"warn"}}const n=Math.round(this.passengerHype);return this.timeRemaining<10?{avatar:"😰",name:"CHAMO APURADO",stateText:"¡APURA QUE CIERRAN!",meterLabel:"ADRENALINA",meterPct:n,mood:"danger"}:n>=70||this.turboActive?{avatar:"🤩",name:"CHAMO APURADO",stateText:"¡DALE ROSCA MANO!",meterLabel:"ADRENALINA",meterPct:n,mood:"hype"}:e<55?{avatar:"😤",name:"CHAMO APURADO",stateText:"¡MÉTELE GAS PUES!",meterLabel:"ADRENALINA",meterPct:n,mood:"warn"}:{avatar:"🏃‍♂️",name:"CHAMO APURADO",stateText:"ACTIVO · BUEN RITMO",meterLabel:"ADRENALINA",meterPct:n,mood:"good"}}startPiqueDuel(t){this.clearPiqueRival(),this.piqueActive=!0,this.piqueRemainingMeters=280,this.piqueRivalX=this.playerX>1.7?-1.2:3.4,this.piqueRivalZ=-12,this.piqueRivalSpeedMs=t*.87,this.piqueRivalMesh=this.traffic.createPiqueRivalMesh(),this.piqueRivalMesh.position.set(this.piqueRivalX,0,this.piqueRivalZ),this.audio.playRadioChirp(),this.sayChatter("📻 LÍNEA MOTOTAXI","¡Un loco en moto te reta a un PIQUE por $35!"),this.callbacks.onEventPopup("🔥 ¡PIQUE CALLEJERO! PÁSALO POR +$35","#facc15")}updatePiqueDuel(t,e){if(!this.piqueRivalMesh)return;this.piqueRemainingMeters-=e;const n=this.speedMs-this.piqueRivalSpeedMs;this.piqueRivalZ=Ne.clamp(this.piqueRivalZ+n*t,-48,28);const s=this.piqueRivalX+Math.sin(this.clockSec*1.4)*1.2;this.piqueRivalMesh.position.set(s,0,this.piqueRivalZ);const r=this.piqueRivalMesh.getObjectByName("rivalBeacon");if(r&&(r.rotation.y+=t*4),this.piqueRemainingMeters<=0){const a=this.piqueRivalZ>=-1;this.clearPiqueRival(),a?(this.piqueBonusEarned+=this.piqueReward,this.audio.playStuntBonus(),this.callbacks.onEventPopup(`🏆 ¡GANASTE EL PIQUE! +$${this.piqueReward}`,"#4ade80")):this.callbacks.onEventPopup("💨 TE DEJÓ BOTADO EN EL PIQUE","#fb923c")}}enterWreckSequence(){this.mode="wrecked",this.wreckActive=!0,this.wreckTimer=3.5,this.keys.clear(),this.cockpit.root.visible=!1,this.playerBike.setVisible(!1),this.finishZone.hide(),this.clearPiqueRival(),this.traffic.clear(),this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setMusicActive(!1),this.audio.playCrash(!0),this.audio.setSiren(!0),this.wreck.start(this.playerX,this.activeBike),this.callbacks.onWreckStart()}drawSpeedlines(t,e,n){const s=this.fxCtx,r=this.fxCanvas.width,a=this.fxCanvas.height;if(s.clearRect(0,0,r,a),n){s.save(),s.strokeStyle="rgba(186, 230, 253, 0.28)",s.lineWidth=1.4;const d=34;for(let f=0;f<d;f++){const u=f*97.3,m=(u*17+this.clockSec*120)%(r+120)-60,v=(u*31+this.clockSec*(780+t*3.5))%(a+120)-60;s.beginPath(),s.moveTo(m,v),s.lineTo(m-6,v+26+t*.12),s.stroke()}s.restore()}const o=e?1:Math.max(0,(t-115)/75);if(o<=.05)return;const c=r/2,l=a*.45,h=Math.floor(14+o*26);s.save(),s.strokeStyle=e?"rgba(0, 245, 212, 0.38)":"rgba(255, 224, 150, 0.22)",s.lineWidth=e?2.4:1.5;for(let d=0;d<h;d++){const f=d/h*Math.PI*2+Math.sin(this.clockSec*25+d)*.06,u=Math.min(r,a)*(.34+d*37%10*.015),m=Math.max(r,a)*.78;s.beginPath(),s.moveTo(c+Math.cos(f)*u,l+Math.sin(f)*u),s.lineTo(c+Math.cos(f)*m,l+Math.sin(f)*m),s.stroke()}s.restore()}finishRun(t,e){const n=this.activeJob;this.mode="result",this.keys.clear(),this.clearPiqueRival(),this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setMusicActive(!1),this.audio.playResult(t);const s=t?n.basePay:Math.round(n.basePay*.2),r=t?Math.round(this.timeRemaining*.85*100)/100:0,a=Math.round(this.stuntTips*(t?1:.4)*100)/100;let o=0;t&&n.fragile?o=Math.round(this.integrity/100*n.basePay*.85*100)/100:t&&n.hotFood&&this.foodTemp>=68?o=Math.round(n.basePay*.7*100)/100:t&&n.dogJoy&&this.dogJoy>=72?o=Math.round(n.basePay*.65*100)/100:t&&n.nervous&&this.crashes===0&&(o=Math.round(n.basePay*.45*100)/100);const c=this.playerX>=this.finishZone.deliveryZoneMinX,l=t&&(c||this.wasBrakingAtFinish)?8:0,h=this.piqueBonusEarned,d=Math.round((s+r+a+o+l+h)*100)/100,f=t?this.crashes===0?.16:.08:-.12;this.callbacks.onRunFinished({success:t,reason:e,job:n,basePay:s,speedBonus:r,stuntBonus:a,integrityBonus:o,finishZoneBonus:l,piqueBonus:h,totalEarned:d,reputationDelta:f,nearMisses:this.nearMisses,wheelieDodges:this.wheelieDodges,alcabalasDodged:this.alcabalasDodged,crashes:this.crashes,maxCombo:this.maxCombo,timeRemaining:Math.max(0,this.timeRemaining),integrity:Math.round(this.integrity)})}}class Cv{constructor(t){I(this,"enabled",!1);I(this,"listening",!1);I(this,"rawAngle",0);I(this,"zeroOffset",0);I(this,"smoothedSteer",0);I(this,"onSteerChange");I(this,"handleOrientation",t=>{if(!this.enabled||t.beta===null||t.gamma===null)return;const e=this.getScreenAngle();let n=0;e===90?n=t.beta:e===270||e===-90?n=-t.beta:e===180?n=-t.gamma:n=t.gamma,this.rawAngle=n;const s=n-this.zeroOffset,r=3.5,a=22,o=Math.abs(s);let c=0;if(o>r){const l=Math.min(1,(o-r)/(a-r));c=Math.sign(s)*Math.pow(l,1.15)}this.smoothedSteer=this.smoothedSteer*.62+c*.38,Math.abs(this.smoothedSteer)<.015&&(this.smoothedSteer=0),this.onSteerChange(this.smoothedSteer)});this.onSteerChange=t}isSupported(){return typeof window<"u"&&"DeviceOrientationEvent"in window}isEnabled(){return this.enabled}async enable(){if(!this.isSupported())return{ok:!1,reason:"Tu dispositivo no soporta giroscopio."};const t=DeviceOrientationEvent;if(typeof t.requestPermission=="function")try{if(await t.requestPermission()!=="granted")return{ok:!1,reason:"Permiso de sensores denegado en iOS."}}catch{return{ok:!1,reason:"No se pudo solicitar permiso de giroscopio."}}return this.enabled=!0,this.zeroOffset=0,this.smoothedSteer=0,this.listening||(window.addEventListener("deviceorientation",this.handleOrientation,!0),this.listening=!0),{ok:!0}}disable(){this.enabled=!1,this.smoothedSteer=0,this.onSteerChange(0)}recenter(){this.zeroOffset=this.rawAngle,this.smoothedSteer=0,this.onSteerChange(0)}getScreenAngle(){if(screen.orientation&&typeof screen.orientation.angle=="number")return screen.orientation.angle;const t=window.orientation;return typeof t=="number"?t:0}}const Pv=document.getElementById("game-canvas"),Lv=document.getElementById("fx-canvas"),Ta=document.getElementById("damage-flash"),Ra=document.getElementById("horn-ring"),kr=document.getElementById("hud"),Iv=document.getElementById("hud-cargo-badge"),Dv=document.getElementById("hud-destination"),Uv=document.getElementById("hud-progress-fill"),Nv=document.getElementById("hud-distance"),Al=document.getElementById("hud-integrity-wrap"),Ov=document.getElementById("hud-integrity"),Fv=document.getElementById("hud-cargo-widget"),Bv=document.getElementById("hud-cargo-avatar"),kv=document.getElementById("hud-cargo-name"),zv=document.getElementById("hud-cargo-state"),Gv=document.getElementById("hud-cargo-meter-label"),Hv=document.getElementById("hud-cargo-meter-fill"),Vv=document.getElementById("hud-cargo-meter-val"),Wv=document.getElementById("hud-timer-card"),Xv=document.getElementById("hud-timer"),Tl=document.getElementById("hud-lives"),qv=document.getElementById("hud-run-money"),Rl=document.getElementById("hud-combo"),$v=document.getElementById("hud-radio-pill"),Yv=document.getElementById("pique-banner"),Cl=document.getElementById("pique-status"),Jv=document.getElementById("pique-dist"),Zv=document.getElementById("hud-turbo-fill"),jv=document.getElementById("hud-horn-fill"),Pl=document.getElementById("hud-speed"),Kv=document.getElementById("hud-wheelie-badge"),Qv=document.getElementById("hud-contravia-badge"),jo=document.getElementById("wreck-banner"),Ll=document.getElementById("chatter-box"),t_=document.getElementById("chatter-speaker"),e_=document.getElementById("chatter-text"),ms=document.getElementById("event-feed"),zr=document.getElementById("menu-overlay"),n_=document.getElementById("menu-reputation"),i_=document.getElementById("menu-bank"),s_=document.getElementById("menu-bike-name"),Ca=document.getElementById("dispatch-vip-hint"),Il=document.getElementById("jobs-grid"),Dl=document.getElementById("bikes-grid"),r_=document.getElementById("garage-owned-count"),a_=document.getElementById("garage-taller-title"),o_=document.getElementById("garage-lock-note"),Ul=document.getElementById("taller-grid"),Nl=document.getElementById("cosmetics-wrap"),c_=document.getElementById("btn-reroll"),l_=document.getElementById("btn-reset-save"),Nh=document.getElementById("btn-mute-menu"),Gr=document.getElementById("result-overlay"),Ol=document.getElementById("result-badge"),h_=document.getElementById("result-title"),u_=document.getElementById("result-quote"),d_=document.getElementById("result-breakdown"),f_=document.getElementById("result-total-amount"),p_=document.getElementById("btn-next-job"),m_=document.getElementById("btn-go-taller"),Rs=document.getElementById("pause-overlay"),g_=document.getElementById("btn-resume"),v_=document.getElementById("btn-abort"),Ao=document.getElementById("rotate-overlay"),__=document.getElementById("btn-dismiss-rotate"),x_=document.getElementById("touch-controls"),To=document.getElementById("btn-menu-tilt"),Ro=document.getElementById("t-tilt-toggle"),Fl=document.getElementById("t-autogas"),M_=document.getElementById("tilt-dot");let it=_v(),pn=it.selectedBikeId,Oh=Dh(Fh(),Bh(),it.completedJobs,it.reputation),Bl=0;function Fh(){const i=Pn(it.selectedBikeId);return Br(i,it.bikeUpgrades[i.id])}function Bh(){return Pn(it.selectedBikeId).tierIndex}function Wi(){Oh=Dh(Fh(),Bh(),it.completedJobs,it.reputation)}const $t=new Rv(Pv,Lv,{onHudUpdate:y_,onEventPopup:Xi,onChatter:S_,onDamageFlash:b_,onHornPulse:w_,onWreckStart:()=>{kr.classList.add("hidden"),Rs.classList.add("hidden"),jo.classList.remove("hidden")},onRunFinished:E_,onPauseToggle:i=>{Rs.classList.toggle("hidden",!i)}});$t.setBikeLoadout(Pn(it.selectedBikeId),it.bikeUpgrades[it.selectedBikeId],it.cosmetics);function y_(i){Iv.textContent=i.cargoBadge,Dv.textContent=i.destination,Uv.style.width=`${(i.progressRatio*100).toFixed(1)}%`,Nv.textContent=`${i.remainingMeters.toLocaleString()} m`,Al.classList.toggle("hidden",!i.showIntegrity),i.showIntegrity&&(Ov.textContent=`${i.integrity}%`,Al.style.color=i.integrity<45?"#ff4d6d":"#fde047");const t=i.cargoStatus;Fv.className=`hud-card hud-cargo-widget mood-${t.mood}`,Bv.textContent=t.avatar,kv.textContent=t.name,zv.textContent=t.stateText,Gv.textContent=t.meterLabel,Hv.style.width=`${t.meterPct}%`,Vv.textContent=`${t.meterPct}%`,Xv.textContent=i.timeRemaining.toFixed(1),Wv.classList.toggle("urgent",i.timeRemaining<10||i.lives===1),Tl.textContent="❤️".repeat(i.lives)+"🖤".repeat(Math.max(0,i.maxLives-i.lives)),Tl.classList.toggle("low-lives",i.lives===1),qv.textContent=`$${i.earnedSoFar.toFixed(2)}`,Rl.textContent=`x${i.combo.toFixed(1)}`,Rl.classList.toggle("hot",i.combo>=2.5),$v.innerHTML=`${i.radioLabel} <kbd>R</kbd>`,Yv.classList.toggle("hidden",!i.pique.active),i.pique.active&&(Cl.textContent=i.pique.winning?"🏆 ¡VAS GANANDO!":"💨 ¡METE GAS, TE PASA!",Cl.style.color=i.pique.winning?"#4ade80":"#fb923c",Jv.textContent=`${i.pique.remainingMeters} m`),Zv.style.width=`${(i.turboRatio*100).toFixed(1)}%`,jv.style.width=`${(i.hornReadyRatio*100).toFixed(1)}%`,Pl.textContent=String(i.speedKmh),Pl.classList.toggle("turbo-speed",i.isTurbo),Kv.classList.toggle("hidden",!i.isWheelie),Qv.classList.toggle("hidden",!i.inContravia)}function Xi(i,t){const e=document.createElement("div");for(e.className="event-pill",e.style.borderColor=t,e.style.color=t,e.textContent=i,ms.appendChild(e);ms.children.length>4;)ms.removeChild(ms.firstChild);window.setTimeout(()=>{e.remove()},1450)}function S_(i,t){t_.textContent=i,e_.textContent=`"${t}"`,Ll.classList.remove("hidden"),window.clearTimeout(Bl),Bl=window.setTimeout(()=>{Ll.classList.add("hidden")},3100)}function b_(){Ta.classList.remove("active"),Ta.offsetWidth,Ta.classList.add("active")}function w_(){Ra.classList.remove("active"),Ra.offsetWidth,Ra.classList.add("active")}function E_(i){kr.classList.add("hidden"),Rs.classList.add("hidden"),jo.classList.add("hidden"),it.bank=Math.round((it.bank+i.totalEarned)*100)/100,i.success&&it.completedJobs++,i.maxCombo>it.bestCombo&&(it.bestCombo=i.maxCombo),it.reputation=Math.round(Math.max(3,Math.min(5,it.reputation+i.reputationDelta))*100)/100,Vi(it),Ol.textContent=i.reason,Ol.className=`result-badge ${i.success?"win":"fail"}`,h_.textContent=i.success?`LLEGASTE A ${i.job.destination}`:`NO LLEGASTE A ${i.job.destination}`;const t=i.success?ki[i.job.cargo].win:ki[i.job.cargo].lose;u_.textContent=`"${Oi(t)}"`;const e=[["Tarifa de carrerita",`$${i.basePay.toFixed(2)}`],["Bono de rapidez",`+$${i.speedBonus.toFixed(2)}`],[`Chupar espejo (${i.nearMisses}) & piruetas`,`+$${i.stuntBonus.toFixed(2)}`]];i.integrityBonus>0&&e.push(["Bono VIP / entrega impecable",`+$${i.integrityBonus.toFixed(2)}`]),i.finishZoneBonus>0&&e.push(["🎯 Frenada en zona de entrega",`+$${i.finishZoneBonus.toFixed(2)}`]),i.piqueBonus>0&&e.push(["🏆 Pique callejero ganado",`+$${i.piqueBonus.toFixed(2)}`]);const n=i.reputationDelta>=0?"+":"";e.push(["⭐ Reputación en Moto-App",`${it.reputation.toFixed(2)} (${n}${i.reputationDelta.toFixed(2)})`]),e.push(["Choques sufridos",`${i.crashes} / 3`]),e.push(["Combo máximo / Huecos en caballito",`x${i.maxCombo.toFixed(1)} · ${i.wheelieDodges}`]),d_.innerHTML=e.map(([s,r])=>`<div class="bd-row"><span>${s}</span><strong>${r}</strong></div>`).join(""),f_.textContent=`+$${i.totalEarned.toFixed(2)}`,Gr.classList.remove("hidden"),Wi(),tn()}function A_(i){const t=Pn(it.selectedBikeId),e=it.bikeUpgrades[t.id];pn=t.id,zr.classList.add("hidden"),Gr.classList.add("hidden"),Rs.classList.add("hidden"),jo.classList.add("hidden"),ms.innerHTML="",kr.classList.remove("hidden"),$t.startJob(i,t,e,it.cosmetics)}function tn(){const i=Pn(it.selectedBikeId),t=Pn(pn),e=it.ownedBikes.includes(t.id),n=it.bikeUpgrades[t.id],s=fv(it.reputation,it.completedJobs);n_.textContent=`⭐ ${it.reputation.toFixed(1)} · ${s}`,i_.textContent=`$${it.bank.toFixed(2)}`,s_.textContent=i.name,Nh.textContent=$t.audio.isMuted()?"🔇":"🔊",it.completedJobs<2&&it.reputation<4?Ca.textContent=`Completa ${2-it.completedJobs} carreritas más para desbloquear pedidos VIP (🥟 Empanadas y 🐶 Perro en Morral):`:it.completedJobs<4&&it.reputation<4.4?Ca.textContent=`⭐ ¡Empanadas VIP desbloqueadas! Sube a 4.4⭐ o completa ${Math.max(1,4-it.completedJobs)} más para 🐶 Perro en Morral:`:Ca.textContent="⭐ ¡Todos los pedidos VIP activos! Reputación alta aumenta las tarifas:",Il.innerHTML="";for(const r of Oh){const a=document.createElement("div");a.className=`job-card ${r.isVip?"vip-job":""}`;const o="★".repeat(r.difficulty)+"☆".repeat(3-r.difficulty),c=Uh(r.timeOfDay),l=r.weather==="rain"?'<span class="cond-chip rain">🌧️ LLUVIA</span>':"",h=r.isVip?'<span class="cond-chip vip">⭐ VIP</span>':"";a.innerHTML=`
      <div class="job-conditions">
        ${h}
        <span class="cond-chip ${r.timeOfDay}">${c.icon} ${c.label} · ${c.clock}</span>
        ${l}
      </div>
      <div class="job-top">
        <span class="job-emoji">${r.emoji}</span>
        <div class="job-meta">
          <div class="job-dest">${r.destination}</div>
          <div class="job-cargo">${r.cargoLabel}</div>
        </div>
        <div class="job-pay">$${r.basePay}</div>
      </div>
      <p class="job-desc">${r.description}</p>
      <div class="job-stats">
        <span>📏 ${(r.distanceMeters/1e3).toFixed(2)} km</span>
        <span>⏱️ ${r.timeLimitSec}s</span>
        <span class="job-diff">${o}</span>
      </div>
      <button class="btn-accept">🏍️ ¡ACEPTAR CARRERITA!</button>
    `,a.querySelector(".btn-accept").addEventListener("click",()=>A_(r)),Il.appendChild(a)}r_.textContent=`${it.ownedBikes.length} / ${fi.length} MOTOS`,Dl.innerHTML="";for(const r of fi){const a=it.ownedBikes.includes(r.id),o=it.selectedBikeId===r.id,c=pn===r.id,l=it.bikeUpgrades[r.id],h=Br(r,l),d=Math.min(100,Math.round(h/255*100)),f=Math.min(100,Math.round((r.handlingMult+l.handling*.14)/2*100)),u=Math.min(100,Math.round((r.turboMult+l.turbo*.18)/2.3*100)),m=l.engine+l.handling+l.exhaust+l.turbo+l.rack,v=!a&&it.bank>=r.price,g=document.createElement("div");g.className=`bike-card ${c?"inspecting":""} ${o?"equipped":""} ${a?"":"locked"}`;let p="";o?p='<button class="btn-bike-action equipped" disabled>✅ EQUIPADA</button>':a?p='<button class="btn-bike-action equip">🏍️ USAR MOTO</button>':p=`<button class="btn-bike-action buy" ${v?"":"disabled"}>💰 COMPRAR · $${r.price}</button>`,g.innerHTML=`
      <div class="bike-stripe" style="background: linear-gradient(90deg, ${r.swatchHex}, ${r.accentHex});"></div>
      <div class="bike-card-head">
        <div>
          <div class="bike-tag">${r.tag}</div>
          <div class="bike-name">${r.name}</div>
        </div>
        <span class="bike-status-pill ${o?"eq":a?"own":"lck"}">
          ${o?"EN USO":a?`TUNE ${m}/20`:`$${r.price}`}
        </span>
      </div>
      <p class="bike-desc">${r.description}</p>
      <div class="bike-bars">
        <div class="bbar-row"><span>VEL</span><div class="bbar"><i style="width:${d}%"></i></div><b>${h}</b></div>
        <div class="bbar-row"><span>MAN</span><div class="bbar"><i style="width:${f}%"></i></div></div>
        <div class="bbar-row"><span>TUR</span><div class="bbar"><i style="width:${u}%"></i></div></div>
      </div>
      ${p}
    `,g.addEventListener("click",M=>{M.target.closest("button")||(pn=r.id,$t.setBikeLoadout(r,it.bikeUpgrades[r.id],it.cosmetics),tn())});const S=g.querySelector(".btn-bike-action");a?o||S.addEventListener("click",()=>{$t.audio.unlock(),$t.audio.playStuntBonus(),it.selectedBikeId=r.id,pn=r.id,Vi(it),$t.setBikeLoadout(r,it.bikeUpgrades[r.id],it.cosmetics),Wi(),tn()}):S.addEventListener("click",()=>{it.bank<r.price||($t.audio.unlock(),$t.audio.playResult(!0),it.bank=Math.round((it.bank-r.price)*100)/100,it.ownedBikes.push(r.id),it.selectedBikeId=r.id,pn=r.id,Vi(it),$t.setBikeLoadout(r,it.bikeUpgrades[r.id],it.cosmetics),Wi(),tn())}),Dl.appendChild(g)}a_.textContent=`🔧 MEJORAS PARA: ${t.name}`,o_.classList.toggle("hidden",e),Ul.innerHTML="";for(const r of pv){const a=n[r.key],o=a>=r.baseCosts.length,c=o?0:mv(r,t,a),l=e&&!o&&it.bank>=c,h=Array.from({length:r.baseCosts.length},(u,m)=>`<span class="pip ${m<a?"filled":""}"></span>`).join(""),d=document.createElement("div");d.className=`taller-card ${e?"":"locked-taller"}`,d.innerHTML=`
      <div class="taller-head">
        <span class="taller-icon">${r.icon}</span>
        <div>
          <div class="taller-name">${r.name}</div>
          <div class="taller-effect">${r.effectText(t,a)}</div>
        </div>
      </div>
      <p class="taller-desc">${r.shortDesc}</p>
      <div class="taller-bottom">
        <div class="pips">${h}</div>
        <button class="btn-buy ${o?"maxed":""}" ${l?"":"disabled"}>
          ${e?o?"AL MÁXIMO":`MEJORAR · $${c}`:"BLOQUEADA"}
        </button>
      </div>
    `;const f=d.querySelector(".btn-buy");e&&!o&&f.addEventListener("click",()=>{it.bank<c||($t.audio.unlock(),$t.audio.playStuntBonus(),it.bank=Math.round((it.bank-c)*100)/100,it.bikeUpgrades[t.id][r.key]=a+1,Vi(it),t.id===it.selectedBikeId&&($t.setBikeLoadout(t,it.bikeUpgrades[t.id],it.cosmetics),r.key==="engine"&&Wi()),tn())}),Ul.appendChild(d)}T_()}function T_(){Nl.innerHTML="";const i=(e,n,s,r,a)=>{const o=document.createElement("div");o.className="cos-group",o.innerHTML=`<div class="cos-title">${e}</div><div class="cos-row"></div>`;const c=o.querySelector(".cos-row");for(const l of n){const h=r.includes(l.id),d=s===l.id,f=!h&&it.bank>=l.price,u=document.createElement("button");u.className=`cos-chip ${d?"active":""} ${!h&&!f?"cant-buy":""}`,u.disabled=!h&&!f,u.innerHTML=`
        <span class="cos-dot" style="background:${l.swatch}"></span>
        <span>${l.name}</span>
        <strong>${d?"✓":h?"USAR":`$${l.price}`}</strong>
      `,u.addEventListener("click",()=>a(l.id,l.price,h)),c.appendChild(u)}Nl.appendChild(o)},t=()=>{Vi(it);const e=Pn(pn);$t.setBikeLoadout(e,it.bikeUpgrades[e.id],it.cosmetics),tn()};i("🎨 Pintura",Jo,it.cosmetics.paint,it.cosmetics.ownedPaints,(e,n,s)=>{if($t.audio.unlock(),!s){if(it.bank<n)return;it.bank=Math.round((it.bank-n)*100)/100,it.cosmetics.ownedPaints.push(e)}it.cosmetics.paint=e,$t.audio.playStuntBonus(),t()}),i("✨ Neón Inferior",Ch,it.cosmetics.neon,it.cosmetics.ownedNeons,(e,n,s)=>{if($t.audio.unlock(),!s){if(it.bank<n)return;it.bank=Math.round((it.bank-n)*100)/100,it.cosmetics.ownedNeons.push(e)}it.cosmetics.neon=e,$t.audio.playStuntBonus(),t()}),i("🪖 Casco y Chaleco",Ph,it.cosmetics.gear,it.cosmetics.ownedGears,(e,n,s)=>{if($t.audio.unlock(),!s){if(it.bank<n)return;it.bank=Math.round((it.bank-n)*100)/100,it.cosmetics.ownedGears.push(e)}it.cosmetics.gear=e,$t.audio.playStuntBonus(),t()})}function Ko(i){if(document.querySelectorAll(".tab-btn[data-tab]").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-tab")===i)}),document.querySelectorAll(".tab-panel").forEach(t=>{t.classList.toggle("active",t.id===`tab-${i}`)}),i==="dispatch"){pn=it.selectedBikeId;const t=Pn(it.selectedBikeId);$t.setBikeLoadout(t,it.bikeUpgrades[t.id],it.cosmetics)}}document.querySelectorAll(".tab-btn[data-tab]").forEach(i=>{i.addEventListener("click",()=>Ko(i.getAttribute("data-tab")))});c_.addEventListener("click",()=>{Wi(),tn()});Nh.addEventListener("click",()=>{$t.audio.unlock(),$t.audio.toggleMute(),tn()});l_.addEventListener("click",()=>{if(!window.confirm("¿Reiniciar tu plata, reputación, motos compradas y cosméticos?"))return;it=Eo(),pn=it.selectedBikeId,Vi(it);const i=Pn(it.selectedBikeId);$t.setBikeLoadout(i,it.bikeUpgrades[i.id],it.cosmetics),Wi(),tn()});p_.addEventListener("click",()=>{Gr.classList.add("hidden"),$t.returnToMenu(),Ko("dispatch"),zr.classList.remove("hidden")});m_.addEventListener("click",()=>{Gr.classList.add("hidden"),$t.returnToMenu(),pn=it.selectedBikeId,Ko("garage"),tn(),zr.classList.remove("hidden")});g_.addEventListener("click",()=>$t.setPaused(!1));v_.addEventListener("click",()=>{Rs.classList.add("hidden"),kr.classList.add("hidden"),$t.returnToMenu(),tn(),zr.classList.remove("hidden")});const kh="ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches;kh&&document.body.classList.add("is-touch");let zh=!1;function Qo(){if(!kh||zh){Ao.classList.add("hidden");return}const i=window.innerHeight>window.innerWidth*1.05;Ao.classList.toggle("hidden",!i)}__.addEventListener("click",()=>{zh=!0,Ao.classList.add("hidden")});window.addEventListener("resize",Qo);window.addEventListener("orientationchange",Qo);Qo();x_.addEventListener("contextmenu",i=>i.preventDefault());const Pr=new Set;document.querySelectorAll("#touch-controls [data-hold]").forEach(i=>{const t=i.getAttribute("data-hold"),e=s=>{s.preventDefault(),$t.audio.unlock();try{i.setPointerCapture(s.pointerId)}catch{}i.classList.add("pressed"),Pr.add(t),$t.setVirtualKey(t,!0)},n=s=>{s.preventDefault(),i.classList.remove("pressed"),Pr.delete(t),$t.setVirtualKey(t,!1)};i.addEventListener("pointerdown",e),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("lostpointercapture",n)});const pi=(i,t)=>{const e=document.getElementById(i);if(!e)return;e.addEventListener("pointerdown",s=>{s.preventDefault(),e.classList.add("pressed"),t()});const n=()=>e.classList.remove("pressed");e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)};pi("t-horn-btn",()=>$t.pressHorn());pi("t-horn-tilt",()=>$t.pressHorn());pi("t-cam",()=>$t.toggleCamera());pi("t-radio",()=>$t.cycleRadio());pi("t-pause",()=>$t.setPaused(!0));const ys=new Cv(i=>{$t.setAnalogSteer(i);const t=50+i*42;M_.style.left=`${t.toFixed(1)}%`});function Lr(){const i=ys.isEnabled();document.body.classList.toggle("tilt-mode",i),To.textContent=i?"📱 Giroscopio: ON":"📱 Giroscopio: OFF",To.classList.toggle("active-toggle",i),Ro.classList.toggle("active-toggle",i),Ro.innerHTML=i?"📱<small>ON</small>":"📱<small>GIRO</small>";const t=$t.isAutoGas();Fl.classList.toggle("active-toggle",t),Fl.innerHTML=t?"🔄<small>AUTO ON</small>":"🔄<small>AUTO</small>"}async function Gh(){if($t.audio.unlock(),ys.isEnabled()){ys.disable(),Lr(),Xi("🎮 DIRECCIÓN POR BOTONES","#e2e8f0");return}const i=await ys.enable();if(!i.ok){Xi(`⚠️ ${i.reason??"Giroscopio no disponible"}`,"#fb923c"),window.alert(i.reason??"No se pudo activar el giroscopio en este navegador.");return}$t.setAutoGas(!0),Lr(),Xi("📱 ¡GIROSCOPIO + AUTO-GAS ACTIVADOS!","#00f5d4")}To.addEventListener("click",()=>{Gh()});Ro.addEventListener("pointerdown",i=>{i.preventDefault(),Gh()});pi("t-recenter",()=>{ys.recenter(),Xi("⚖️ GIROSCOPIO CALIBRADO","#38bdf8")});pi("t-autogas",()=>{const i=!$t.isAutoGas();$t.setAutoGas(i),Lr(),Xi(i?"⚡ AUTO-GAS ACTIVADO":"⚡ AUTO-GAS APAGADO","#4ade80")});Lr();window.addEventListener("blur",()=>{for(const i of Pr)$t.setVirtualKey(i,!1);Pr.clear(),document.querySelectorAll("#touch-controls .pressed").forEach(i=>i.classList.remove("pressed"))});tn();
