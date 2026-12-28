var Qh=Object.defineProperty;var td=(i,t,e)=>t in i?Qh(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var L=(i,t,e)=>td(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Po="172",ed=0,cc=1,nd=2,Vl=1,id=2,wn=3,qn=0,Fe=1,fn=2,Vn=0,zi=1,La=2,lc=3,hc=4,sd=5,ri=100,rd=101,ad=102,od=103,cd=104,ld=200,hd=201,dd=202,ud=203,Ia=204,Da=205,fd=206,pd=207,md=208,gd=209,vd=210,_d=211,xd=212,Md=213,yd=214,Ua=0,Na=1,Oa=2,qi=3,Fa=4,Ba=5,ka=6,za=7,Lo=0,Sd=1,bd=2,Wn=0,wd=1,Ed=2,Ad=3,Wl=4,Td=5,Rd=6,Cd=7,Xl=300,$i=301,Yi=302,Ga=303,Ha=304,Ir=306,Xn=1e3,Gn=1001,Va=1002,ln=1003,Pd=1004,Os=1005,mn=1006,Wr=1007,li=1008,Cn=1009,ql=1010,$l=1011,Ss=1012,Io=1013,hi=1014,En=1015,Cs=1016,Do=1017,Uo=1018,Ji=1020,Yl=35902,Jl=1021,Zl=1022,cn=1023,Kl=1024,jl=1025,Gi=1026,Zi=1027,Ql=1028,No=1029,th=1030,Oo=1031,Fo=1033,mr=33776,gr=33777,vr=33778,_r=33779,Wa=35840,Xa=35841,qa=35842,$a=35843,Ya=36196,Ja=37492,Za=37496,Ka=37808,ja=37809,Qa=37810,to=37811,eo=37812,no=37813,io=37814,so=37815,ro=37816,ao=37817,oo=37818,co=37819,lo=37820,ho=37821,xr=36492,uo=36494,fo=36495,eh=36283,po=36284,mo=36285,go=36286,Ld=3200,Id=3201,Bo=0,Dd=1,zn="",pe="srgb",Ki="srgb-linear",br="linear",de="srgb",gi=7680,dc=519,Ud=512,Nd=513,Od=514,nh=515,Fd=516,Bd=517,kd=518,zd=519,vo=35044,uc="300 es",An=2e3,wr=2001;class ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fc=1234567;const gs=Math.PI/180,ji=180/Math.PI;function gn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function ko(i,t){return(i%t+t)%t}function Gd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Hd(i,t,e){return i!==t?(e-i)/(t-i):0}function vs(i,t,e){return(1-e)*i+e*t}function Vd(i,t,e,n){return vs(i,t,1-Math.exp(-e*n))}function Wd(i,t=1){return t-Math.abs(ko(i,t*2)-t)}function Xd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $d(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yd(i,t){return i+Math.random()*(t-i)}function Jd(i){return i*(.5-Math.random())}function Zd(i){i!==void 0&&(fc=i);let t=fc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kd(i){return i*gs}function jd(i){return i*ji}function Qd(i){return(i&i-1)===0&&i!==0}function tu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nu(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function le(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ie={DEG2RAD:gs,RAD2DEG:ji,generateUUID:gn,clamp:Qt,euclideanModulo:ko,mapLinear:Gd,inverseLerp:Hd,lerp:vs,damp:Vd,pingpong:Wd,smoothstep:Xd,smootherstep:qd,randInt:$d,randFloat:Yd,randFloatSpread:Jd,seededRandom:Zd,degToRad:Kd,radToDeg:jd,isPowerOfTwo:Qd,ceilPowerOfTwo:tu,floorPowerOfTwo:eu,setQuaternionFromProperEuler:nu,normalize:le,denormalize:on};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,s,r,a,o,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],p=s[3],m=s[6],S=s[1],M=s[4],_=s[7],I=s[2],R=s[5],C=s[8];return r[0]=a*v+o*S+c*I,r[3]=a*p+o*M+c*R,r[6]=a*m+o*_+c*C,r[1]=l*v+h*S+u*I,r[4]=l*p+h*M+u*R,r[7]=l*m+h*_+u*C,r[2]=f*v+d*S+g*I,r[5]=f*p+d*M+g*R,r[8]=f*m+d*_+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Xr.makeScale(t,e)),this}rotate(t){return this.premultiply(Xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xr=new Zt;function ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iu(){const i=Er("canvas");return i.style.display="block",i}const pc={};function Ni(i){i in pc||(pc[i]=!0,console.warn(i))}function su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ru(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function au(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const mc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ou(){const i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?br:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:t,whitePoint:n,transfer:br,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:t,whitePoint:n,transfer:de,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}}),i}const re=ou();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vi;class cu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vi===void 0&&(vi=Er("canvas")),vi.width=t.width,vi.height=t.height;const n=vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Er("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Tn(e[n]/255)*255):e[n]=Tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lu=0;class sh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qr(s[a].image)):r.push(qr(s[a]))}else r=qr(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function qr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hu=0;class He extends ts{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=Gn,s=Gn,r=mn,a=li,o=cn,c=Cn,l=He.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=gn(),this.name="",this.source=new sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Xl;He.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,_=(d+1)/2,I=(m+1)/2,R=(h+f)/4,C=(u+v)/4,D=(g+p)/4;return M>_&&M>I?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=C/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=D/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=C/r,s=D/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-v)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class du extends ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new sh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends du{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class rh extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class uu extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ps{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let p=1-o;const m=c*f+l*d+h*g+u*v,S=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const I=Math.sqrt(M),R=Math.atan2(I,m*S);p=Math.sin(p*R)/I,o=Math.sin(o*R)/I}const _=o*S;if(c=c*p+f*_,l=l*p+d*_,h=h*p+g*_,u=u*p+v*_,p===1-o){const I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $r.copy(this).projectOnVector(t),this.sub($r)}reflect(t){return this.sub($r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $r=new U,vc=new Ps;class Ls{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(t.matrixWorld),this.expandByPoint(sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(t.matrixWorld),this.union(Fs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sn),sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(is),Bs.subVectors(this.max,is),_i.subVectors(t.a,is),xi.subVectors(t.b,is),Mi.subVectors(t.c,is),In.subVectors(xi,_i),Dn.subVectors(Mi,xi),Zn.subVectors(_i,Mi);let e=[0,-In.z,In.y,0,-Dn.z,Dn.y,0,-Zn.z,Zn.y,In.z,0,-In.x,Dn.z,0,-Dn.x,Zn.z,0,-Zn.x,-In.y,In.x,0,-Dn.y,Dn.x,0,-Zn.y,Zn.x,0];return!Yr(e,_i,xi,Mi,Bs)||(e=[1,0,0,0,1,0,0,0,1],!Yr(e,_i,xi,Mi,Bs))?!1:(ks.crossVectors(In,Dn),e=[ks.x,ks.y,ks.z],Yr(e,_i,xi,Mi,Bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const xn=[new U,new U,new U,new U,new U,new U,new U,new U],sn=new U,Fs=new Ls,_i=new U,xi=new U,Mi=new U,In=new U,Dn=new U,Zn=new U,is=new U,Bs=new U,ks=new U,Kn=new U;function Yr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Kn.fromArray(i,r);const o=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),c=t.dot(Kn),l=e.dot(Kn),h=n.dot(Kn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const fu=new Ls,ss=new U,Jr=new U;class Is{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):fu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ss.subVectors(t,this.center);const e=ss.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ss.copy(t.center).add(Jr)),this.expandByPoint(ss.copy(t.center).sub(Jr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new U,Zr=new U,zs=new U,Un=new U,Kr=new U,Gs=new U,jr=new U;class zo{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mn.copy(this.origin).addScaledVector(this.direction,e),Mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zr.copy(t).add(e).multiplyScalar(.5),zs.copy(e).sub(t).normalize(),Un.copy(this.origin).sub(Zr);const r=t.distanceTo(e)*.5,a=-this.direction.dot(zs),o=Un.dot(this.direction),c=-Un.dot(zs),l=Un.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Zr).addScaledVector(zs,f),d}intersectSphere(t,e){Mn.subVectors(t.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mn)!==null}intersectTriangle(t,e,n,s,r){Kr.subVectors(e,t),Gs.subVectors(n,t),jr.crossVectors(Kr,Gs);let a=this.direction.dot(jr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,t);const c=o*this.direction.dot(Gs.crossVectors(Un,Gs));if(c<0)return null;const l=o*this.direction.dot(Kr.cross(Un));if(l<0||c+l>a)return null;const h=-o*Un.dot(jr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,p)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/yi.setFromMatrixColumn(t,0).length(),r=1/yi.setFromMatrixColumn(t,1).length(),a=1/yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-v*l,e[9]=-o*c,e[2]=v-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,v=l*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+v,e[1]=c*u,e[5]=v*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pu,t,mu)}lookAt(t,e,n){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Nn.crossVectors(n,qe),Nn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Nn.crossVectors(n,qe)),Nn.normalize(),Hs.crossVectors(qe,Nn),s[0]=Nn.x,s[4]=Hs.x,s[8]=qe.x,s[1]=Nn.y,s[5]=Hs.y,s[9]=qe.y,s[2]=Nn.z,s[6]=Hs.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],p=n[10],m=n[14],S=n[3],M=n[7],_=n[11],I=n[15],R=s[0],C=s[4],D=s[8],b=s[12],x=s[1],P=s[5],H=s[9],B=s[13],q=s[2],J=s[6],k=s[10],X=s[14],z=s[3],st=s[7],ut=s[11],ft=s[15];return r[0]=a*R+o*x+c*q+l*z,r[4]=a*C+o*P+c*J+l*st,r[8]=a*D+o*H+c*k+l*ut,r[12]=a*b+o*B+c*X+l*ft,r[1]=h*R+u*x+f*q+d*z,r[5]=h*C+u*P+f*J+d*st,r[9]=h*D+u*H+f*k+d*ut,r[13]=h*b+u*B+f*X+d*ft,r[2]=g*R+v*x+p*q+m*z,r[6]=g*C+v*P+p*J+m*st,r[10]=g*D+v*H+p*k+m*ut,r[14]=g*b+v*B+p*X+m*ft,r[3]=S*R+M*x+_*q+I*z,r[7]=S*C+M*P+_*J+I*st,r[11]=S*D+M*H+_*k+I*ut,r[15]=S*b+M*B+_*X+I*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+v*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+p*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+m*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],S=u*p*l-v*f*l+v*c*d-o*p*d-u*c*m+o*f*m,M=g*f*l-h*p*l-g*c*d+a*p*d+h*c*m-a*f*m,_=h*v*l-g*u*l+g*o*d-a*v*d-h*o*m+a*u*m,I=g*u*c-h*v*c-g*o*f+a*v*f+h*o*p-a*u*p,R=e*S+n*M+s*_+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=S*C,t[1]=(v*f*r-u*p*r-v*s*d+n*p*d+u*s*m-n*f*m)*C,t[2]=(o*p*r-v*c*r+v*s*l-n*p*l-o*s*m+n*c*m)*C,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*C,t[4]=M*C,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*C,t[6]=(g*c*r-a*p*r-g*s*l+e*p*l+a*s*m-e*c*m)*C,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*C,t[8]=_*C,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*m-e*u*m)*C,t[10]=(a*v*r-g*o*r+g*n*l-e*v*l-a*n*m+e*o*m)*C,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*C,t[12]=I*C,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*p+e*u*p)*C,t[14]=(g*o*s-a*v*s-g*n*c+e*v*c+a*n*p-e*o*p)*C,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,v=a*h,p=a*u,m=o*u,S=c*l,M=c*h,_=c*u,I=n.x,R=n.y,C=n.z;return s[0]=(1-(v+m))*I,s[1]=(d+_)*I,s[2]=(g-M)*I,s[3]=0,s[4]=(d-_)*R,s[5]=(1-(f+m))*R,s[6]=(p+S)*R,s[7]=0,s[8]=(g+M)*C,s[9]=(p-S)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=yi.set(s[0],s[1],s[2]).length();const a=yi.set(s[4],s[5],s[6]).length(),o=yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);const l=1/r,h=1/a,u=1/o;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,e.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=An){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(o===An)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===wr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=An){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*l,d=(n+s)*h;let g,v;if(o===An)g=(a+r)*u,v=-2*u;else if(o===wr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const yi=new U,rn=new me,pu=new U(0,0,0),mu=new U(1,1,1),Nn=new U,Hs=new U,qe=new U,_c=new me,xc=new Ps;class hn{constructor(t=0,e=0,n=0,s=hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _c.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xc.setFromEuler(this),this.setFromQuaternion(xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hn.DEFAULT_ORDER="XYZ";class ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gu=0;const Mc=new U,Si=new Ps,yn=new me,Vs=new U,rs=new U,vu=new U,_u=new Ps,yc=new U(1,0,0),Sc=new U(0,1,0),bc=new U(0,0,1),wc={type:"added"},xu={type:"removed"},bi={type:"childadded",child:null},Qr={type:"childremoved",child:null};class Me extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new U,e=new hn,n=new Ps,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Zt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.multiply(Si),this}rotateOnWorldAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.premultiply(Si),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(Sc,t)}rotateZ(t){return this.rotateOnAxis(bc,t)}translateOnAxis(t,e){return Mc.copy(t).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(Sc,t)}translateZ(t){return this.translateOnAxis(bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vs.copy(t):Vs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(rs,Vs,this.up):yn.lookAt(Vs,rs,this.up),this.quaternion.setFromRotationMatrix(yn),s&&(yn.extractRotation(s.matrixWorld),Si.setFromRotationMatrix(yn),this.quaternion.premultiply(Si.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wc),bi.child=t,this.dispatchEvent(bi),bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xu),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wc),bi.child=t,this.dispatchEvent(bi),bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,_u,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new U(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new U,Sn=new U,ta=new U,bn=new U,wi=new U,Ei=new U,Ec=new U,ea=new U,na=new U,ia=new U,sa=new fe,ra=new fe,aa=new fe;class Qe{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Sn.subVectors(n,e),ta.subVectors(t,e);const a=an.dot(an),o=an.dot(Sn),c=an.dot(ta),l=Sn.dot(Sn),h=Sn.dot(ta),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bn.x),c.addScaledVector(a,bn.y),c.addScaledVector(o,bn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return sa.setScalar(0),ra.setScalar(0),aa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),aa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sa,r.x),a.addScaledVector(ra,r.y),a.addScaledVector(aa,r.z),a}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Sn.subVectors(t,e),an.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),an.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;wi.subVectors(s,n),Ei.subVectors(r,n),ea.subVectors(t,n);const c=wi.dot(ea),l=Ei.dot(ea);if(c<=0&&l<=0)return e.copy(n);na.subVectors(t,s);const h=wi.dot(na),u=Ei.dot(na);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(wi,a);ia.subVectors(t,r);const d=wi.dot(ia),g=Ei.dot(ia);if(g>=0&&d<=g)return e.copy(r);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ei,o);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Ec.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Ec,o);const m=1/(p+v+f);return a=v*m,o=f*m,e.copy(n).addScaledVector(wi,a).addScaledVector(Ei,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=re.workingColorSpace){if(t=ko(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=oa(a,r,t+1/3),this.g=oa(a,r,t),this.b=oa(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){const n=oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return re.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Qt(Oe.r*255,0,255))*65536+Math.round(Qt(Oe.g*255,0,255))*256+Math.round(Qt(Oe.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=pe){re.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,s=Oe.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Ws);const n=vs(On.h,Ws.h,e),s=vs(On.s,Ws.s,e),r=vs(On.l,Ws.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Vt;Vt.NAMES=oh;let Mu=0;class Ln extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=gn(),this.name="",this.type="Material",this.blending=zi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Da,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gi,this.stencilZFail=gi,this.stencilZPass=gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ia&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class mt extends Ln{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new U,Xs=new ht;class Ye{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vo,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xs.fromBufferAttribute(this,e),Xs.applyMatrix3(t),this.setXY(e,Xs.x,Xs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vo&&(t.usage=this.usage),t}}class ch extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class lh extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class he extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yu=0;const Ke=new me,ca=new Me,Ai=new U,$e=new Ls,as=new Ls,Ce=new U;class Ae extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?lh:ch)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];as.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors($e.min,as.min),$e.expandByPoint(Ce),Ce.addVectors($e.max,as.max),$e.expandByPoint(Ce)):($e.expandByPoint(as.min),$e.expandByPoint(as.max))}$e.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ce.fromBufferAttribute(o,l),c&&(Ai.fromBufferAttribute(t,l),Ce.add(Ai)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new U,c[D]=new U;const l=new U,h=new U,u=new U,f=new ht,d=new ht,g=new ht,v=new U,p=new U;function m(D,b,x){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),o[D].add(v),o[b].add(v),o[x].add(v),c[D].add(p),c[b].add(p),c[x].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,b=S.length;D<b;++D){const x=S[D],P=x.start,H=x.count;for(let B=P,q=P+H;B<q;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const M=new U,_=new U,I=new U,R=new U;function C(D){I.fromBufferAttribute(s,D),R.copy(I);const b=o[D];M.copy(b),M.sub(I.multiplyScalar(I.dot(b))).normalize(),_.crossVectors(R,b);const P=_.dot(c[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,P)}for(let D=0,b=S.length;D<b;++D){const x=S[D],P=x.start,H=x.count;for(let B=P,q=P+H;B<q;B+=3)C(t.getX(B+0)),C(t.getX(B+1)),C(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ae,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ac=new me,jn=new zo,qs=new Is,Tc=new U,$s=new U,Ys=new U,Js=new U,la=new U,Zs=new U,Rc=new U,Ks=new U;class T extends Me{constructor(t=new Ae,e=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Zs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(la.fromBufferAttribute(u,t),a?Zs.addScaledVector(la,h):Zs.addScaledVector(la.sub(e),h))}e.add(Zs)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(qs.containsPoint(jn.origin)===!1&&(jn.intersectSphere(qs,Tc)===null||jn.origin.distanceToSquared(Tc)>(t.far-t.near)**2))&&(Ac.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=a[p.materialIndex],S=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let _=S,I=M;_<I;_+=3){const R=o.getX(_),C=o.getX(_+1),D=o.getX(_+2);s=js(this,m,t,n,l,h,u,R,C,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const S=o.getX(p),M=o.getX(p+1),_=o.getX(p+2);s=js(this,a,t,n,l,h,u,S,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const p=f[g],m=a[p.materialIndex],S=Math.max(p.start,d.start),M=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let _=S,I=M;_<I;_+=3){const R=_,C=_+1,D=_+2;s=js(this,m,t,n,l,h,u,R,C,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){const S=p,M=p+1,_=p+2;s=js(this,a,t,n,l,h,u,S,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Su(i,t,e,n,s,r,a,o){let c;if(t.side===Fe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===qn,o),c===null)return null;Ks.copy(o),Ks.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ks);return l<e.near||l>e.far?null:{distance:l,point:Ks.clone(),object:i}}function js(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,$s),i.getVertexPosition(c,Ys),i.getVertexPosition(l,Js);const h=Su(i,t,e,n,$s,Ys,Js,Rc);if(h){const u=new U;Qe.getBarycoord(Rc,$s,Ys,Js,u),s&&(h.uv=Qe.getInterpolatedAttribute(s,o,c,l,u,new ht)),r&&(h.uv1=Qe.getInterpolatedAttribute(r,o,c,l,u,new ht)),a&&(h.normal=Qe.getInterpolatedAttribute(a,o,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new U,materialIndex:0};Qe.getNormal($s,Ys,Js,f.normal),h.face=f,h.barycoord=u}return h}class nt extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function g(v,p,m,S,M,_,I,R,C,D,b){const x=_/C,P=I/D,H=_/2,B=I/2,q=R/2,J=C+1,k=D+1;let X=0,z=0;const st=new U;for(let ut=0;ut<k;ut++){const ft=ut*P-B;for(let Dt=0;Dt<J;Dt++){const qt=Dt*x-H;st[v]=qt*S,st[p]=ft*M,st[m]=q,l.push(st.x,st.y,st.z),st[v]=0,st[p]=0,st[m]=R>0?1:-1,h.push(st.x,st.y,st.z),u.push(Dt/C),u.push(1-ut/D),X+=1}}for(let ut=0;ut<D;ut++)for(let ft=0;ft<C;ft++){const Dt=f+ft+J*ut,qt=f+ft+J*(ut+1),Y=f+(ft+1)+J*(ut+1),at=f+(ft+1)+J*ut;c.push(Dt,qt,at),c.push(qt,Y,at),z+=6}o.addGroup(d,z,b),d+=z,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Qi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ze(i){const t={};for(let e=0;e<i.length;e++){const n=Qi(i[e]);for(const s in n)t[s]=n[s]}return t}function bu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const wu={clone:Qi,merge:ze};var Eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $n extends Ln{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eu,this.fragmentShader=Au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class dh extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=An}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new U,Cc=new ht,Pc=new ht;class We extends dh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ji*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ji*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,Pc),e.subVectors(Pc,Cc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ti=-90,Ri=1;class Tu extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new We(Ti,Ri,t,e);s.layers=this.layers,this.add(s);const r=new We(Ti,Ri,t,e);r.layers=this.layers,this.add(r);const a=new We(Ti,Ri,t,e);a.layers=this.layers,this.add(a);const o=new We(Ti,Ri,t,e);o.layers=this.layers,this.add(o);const c=new We(Ti,Ri,t,e);c.layers=this.layers,this.add(c);const l=new We(Ti,Ri,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class uh extends He{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:$i,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ru extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new uh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nt(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Vn});r.uniforms.tEquirect.value=e;const a=new T(s,r),o=e.minFilter;return e.minFilter===li&&(e.minFilter=mn),new Tu(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class ai{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new ai(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fh extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vo,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ke=new U;class Ar{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=le(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=on(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=on(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=on(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=on(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),n=le(n,this.array),s=le(s,this.array),r=le(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ar(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ph extends Ln{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ci;const os=new U,Pi=new U,Li=new U,Ii=new ht,cs=new ht,mh=new me,Qs=new U,ls=new U,tr=new U,Lc=new ht,ha=new ht,Ic=new ht;class Pu extends Me{constructor(t=new ph){if(super(),this.isSprite=!0,this.type="Sprite",Ci===void 0){Ci=new Ae;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cu(e,5);Ci.setIndex([0,1,2,0,2,3]),Ci.setAttribute("position",new Ar(n,3,0,!1)),Ci.setAttribute("uv",new Ar(n,2,3,!1))}this.geometry=Ci,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pi.setFromMatrixScale(this.matrixWorld),mh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Li.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pi.multiplyScalar(-Li.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;er(Qs.set(-.5,-.5,0),Li,a,Pi,s,r),er(ls.set(.5,-.5,0),Li,a,Pi,s,r),er(tr.set(.5,.5,0),Li,a,Pi,s,r),Lc.set(0,0),ha.set(1,0),Ic.set(1,1);let o=t.ray.intersectTriangle(Qs,ls,tr,!1,os);if(o===null&&(er(ls.set(-.5,.5,0),Li,a,Pi,s,r),ha.set(0,1),o=t.ray.intersectTriangle(Qs,tr,ls,!1,os),o===null))return;const c=t.ray.origin.distanceTo(os);c<t.near||c>t.far||e.push({distance:c,point:os.clone(),uv:Qe.getInterpolation(os,Qs,ls,tr,Lc,ha,Ic,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function er(i,t,e,n,s,r){Ii.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(cs.x=r*Ii.x-s*Ii.y,cs.y=s*Ii.x+r*Ii.y):cs.copy(Ii),i.copy(t),i.x+=cs.x,i.y+=cs.y,i.applyMatrix4(mh)}const da=new U,Lu=new U,Iu=new Zt;class ii{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=da.subVectors(n,e).cross(Lu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Iu.getNormalMatrix(t),s=this.coplanarPoint(da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new Is,nr=new U;class Go{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=An){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],p=s[11],m=s[12],S=s[13],M=s[14],_=s[15];if(n[0].setComponents(c-r,f-l,p-d,_-m).normalize(),n[1].setComponents(c+r,f+l,p+d,_+m).normalize(),n[2].setComponents(c+a,f+h,p+g,_+S).normalize(),n[3].setComponents(c-a,f-h,p-g,_-S).normalize(),n[4].setComponents(c-o,f-u,p-v,_-M).normalize(),e===An)n[5].setComponents(c+o,f+u,p+v,_+M).normalize();else if(e===wr)n[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(t){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(nr.x=s.normal.x>0?t.max.x:t.min.x,nr.y=s.normal.y>0?t.max.y:t.min.y,nr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gh extends Ln{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Tr=new U,Rr=new U,Dc=new me,hs=new zo,ir=new Is,ua=new U,Uc=new U;class Du extends Me{constructor(t=new Ae,e=new gh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Tr.fromBufferAttribute(e,s-1),Rr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Tr.distanceTo(Rr);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(s),ir.radius+=r,t.ray.intersectsSphere(ir)===!1)return;Dc.copy(s).invert(),hs.copy(t.ray).applyMatrix4(Dc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=l){const m=h.getX(v),S=h.getX(v+1),M=sr(this,t,hs,c,m,S);M&&e.push(M)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(d),m=sr(this,t,hs,c,v,p);m&&e.push(m)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,p=g-1;v<p;v+=l){const m=sr(this,t,hs,c,v,v+1);m&&e.push(m)}if(this.isLineLoop){const v=sr(this,t,hs,c,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Tr.fromBufferAttribute(a,s),Rr.fromBufferAttribute(a,r),e.distanceSqToSegment(Tr,Rr,ua,Uc)>n)return;ua.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ua);if(!(c<t.near||c>t.far))return{distance:c,point:Uc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Nc=new U,Oc=new U;class Uu extends Du{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Nc.fromBufferAttribute(e,s),Oc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nc.distanceTo(Oc);t.setAttribute("lineDistance",new he(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vh extends Ln{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Fc=new me,_o=new zo,rr=new Is,ar=new U;class Nu extends Me{constructor(t=new Ae,e=new vh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(s),rr.radius+=r,t.ray.intersectsSphere(rr)===!1)return;Fc.copy(s).invert(),_o.copy(t.ray).applyMatrix4(Fc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const p=l.getX(g);ar.fromBufferAttribute(u,p),Bc(ar,p,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)ar.fromBufferAttribute(u,g),Bc(ar,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Bc(i,t,e,n,s,r,a){const o=_o.distanceSqToPoint(i);if(o<e){const c=new U;_o.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Bt extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}class De extends He{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _h extends He{constructor(t,e,n,s,r,a,o,c,l,h=Gi){if(h!==Gi&&h!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gi&&(n=hi),n===void 0&&h===Zi&&(n=Ji),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ht:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,s=[],r=[],a=[],o=new U,c=new me;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Qt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Qt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ho extends vn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ou extends Ho{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vo(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const or=new U,fa=new Vo,pa=new Vo,ma=new Vo;class Fu extends vn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(or.subVectors(s[0],s[1]).add(s[0]),l=or);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(or.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=or),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),fa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,p),pa.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,p),ma.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),pa.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ma.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(fa.calc(c),pa.calc(c),ma.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kc(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Bu(i,t){const e=1-i;return e*e*t}function ku(i,t){return 2*(1-i)*i*t}function zu(i,t){return i*i*t}function _s(i,t,e,n){return Bu(i,t)+ku(i,e)+zu(i,n)}function Gu(i,t){const e=1-i;return e*e*e*t}function Hu(i,t){const e=1-i;return 3*e*e*i*t}function Vu(i,t){return 3*(1-i)*i*i*t}function Wu(i,t){return i*i*i*t}function xs(i,t,e,n,s){return Gu(i,t)+Hu(i,e)+Vu(i,n)+Wu(i,s)}class xh extends vn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xs(t,s.x,r.x,a.x,o.x),xs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xu extends vn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xs(t,s.x,r.x,a.x,o.x),xs(t,s.y,r.y,a.y,o.y),xs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mh extends vn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qu extends vn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yh extends vn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_s(t,s.x,r.x,a.x),_s(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $u extends vn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(_s(t,s.x,r.x,a.x),_s(t,s.y,r.y,a.y),_s(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sh extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(kc(o,c.x,l.x,h.x,u.x),kc(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var xo=Object.freeze({__proto__:null,ArcCurve:Ou,CatmullRomCurve3:Fu,CubicBezierCurve:xh,CubicBezierCurve3:Xu,EllipseCurve:Ho,LineCurve:Mh,LineCurve3:qu,QuadraticBezierCurve:yh,QuadraticBezierCurve3:$u,SplineCurve:Sh});class Yu extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new xo[s.type]().fromJSON(s))}return this}}class Mo extends Yu{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Mh(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new yh(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new xh(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Sh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new Ho(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wo extends Ae{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Qt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/e,u=new U,f=new ht,d=new U,g=new U,v=new U;let p=0,m=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[S+1].x-t[S].x,m=t[S+1].y-t[S].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let S=0;S<=e;S++){const M=n+S*h*s,_=Math.sin(M),I=Math.cos(M);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*_,u.y=t[R].y,u.z=t[R].x*I,a.push(u.x,u.y,u.z),f.x=S/e,f.y=R/(t.length-1),o.push(f.x,f.y);const C=c[3*R+0]*_,D=c[3*R+1],b=c[3*R+0]*I;l.push(C,D,b)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const _=M+S*t.length,I=_,R=_+t.length,C=_+t.length+1,D=_+1;r.push(I,R,D),r.push(C,D,R)}this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("uv",new he(o,2)),this.setAttribute("normal",new he(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.points,t.segments,t.phiStart,t.phiLength)}}class te extends Wo{constructor(t=1,e=1,n=4,s=8){const r=new Mo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new te(t.radius,t.length,t.capSegments,t.radialSegments)}}class Hn extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new U,h=new ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ht extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const v=[],p=n/2;let m=0;S(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(d,2));function S(){const _=new U,I=new U;let R=0;const C=(e-t)/n;for(let D=0;D<=r;D++){const b=[],x=D/r,P=x*(e-t)+t;for(let H=0;H<=s;H++){const B=H/s,q=B*c+o,J=Math.sin(q),k=Math.cos(q);I.x=P*J,I.y=-x*n+p,I.z=P*k,u.push(I.x,I.y,I.z),_.set(J,C,k).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-x),b.push(g++)}v.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){const x=v[b][D],P=v[b+1][D],H=v[b+1][D+1],B=v[b][D+1];(t>0||b!==0)&&(h.push(x,P,B),R+=3),(e>0||b!==r-1)&&(h.push(P,H,B),R+=3)}l.addGroup(m,R,0),m+=R}function M(_){const I=g,R=new ht,C=new U;let D=0;const b=_===!0?t:e,x=_===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,p*x,0),f.push(0,x,0),d.push(.5,.5),g++;const P=g;for(let H=0;H<=s;H++){const q=H/s*c+o,J=Math.cos(q),k=Math.sin(q);C.x=b*k,C.y=p*x,C.z=b*J,u.push(C.x,C.y,C.z),f.push(0,x,0),R.x=J*.5+.5,R.y=k*.5*x+.5,d.push(R.x,R.y),g++}for(let H=0;H<s;H++){const B=I+H,q=P+H;_===!0?h.push(q,q+1,B):h.push(q+1,q,B),D+=3}l.addGroup(m,D,_===!0?1:2),m+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Rn extends Ht{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Rn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dr extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const M=new U,_=new U,I=new U;for(let R=0;R<e.length;R+=3)d(e[R+0],M),d(e[R+1],_),d(e[R+2],I),c(M,_,I,S)}function c(S,M,_,I){const R=I+1,C=[];for(let D=0;D<=R;D++){C[D]=[];const b=S.clone().lerp(_,D/R),x=M.clone().lerp(_,D/R),P=R-D;for(let H=0;H<=P;H++)H===0&&D===R?C[D][H]=b:C[D][H]=b.clone().lerp(x,H/P)}for(let D=0;D<R;D++)for(let b=0;b<2*(R-D)-1;b++){const x=Math.floor(b/2);b%2===0?(f(C[D][x+1]),f(C[D+1][x]),f(C[D][x])):(f(C[D][x+1]),f(C[D+1][x+1]),f(C[D+1][x]))}}function l(S){const M=new U;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(S),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const S=new U;for(let M=0;M<r.length;M+=3){S.x=r[M+0],S.y=r[M+1],S.z=r[M+2];const _=p(S)/2/Math.PI+.5,I=m(S)/Math.PI+.5;a.push(_,1-I)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){const M=a[S+0],_=a[S+2],I=a[S+4],R=Math.max(M,_,I),C=Math.min(M,_,I);R>.9&&C<.1&&(M<.2&&(a[S+0]+=1),_<.2&&(a[S+2]+=1),I<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,M){const _=S*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const S=new U,M=new U,_=new U,I=new U,R=new ht,C=new ht,D=new ht;for(let b=0,x=0;b<r.length;b+=9,x+=6){S.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),R.set(a[x+0],a[x+1]),C.set(a[x+2],a[x+3]),D.set(a[x+4],a[x+5]),I.copy(S).add(M).add(_).divideScalar(3);const P=p(I);v(R,x+0,S,P),v(C,x+2,M,P),v(D,x+4,_,P)}}function v(S,M,_,I){I<0&&S.x===1&&(a[M]=S.x-1),_.x===0&&_.z===0&&(a[M]=I/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.vertices,t.indices,t.radius,t.details)}}class Xo extends Dr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xo(t.radius,t.detail)}}class qo extends Mo{constructor(t){super(t),this.uuid=gn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Mo().fromJSON(s))}return this}}const Ju={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=bh(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,d;if(n&&(r=tf(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],f=i[g+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return bs(r,a,e,o,c,d,0),a}};function bh(i,t,e,n,s){let r,a;if(s===uf(i,t,e,n)>0)for(r=t;r<e;r+=n)a=zc(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=zc(r,i[r],i[r+1],a);return a&&Ur(a,a.next)&&(Es(a),a=a.next),a}function ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ur(e,e.next)||ye(e.prev,e,e.next)===0)){if(Es(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bs(i,t,e,n,s,r,a){if(!i)return;!a&&r&&af(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Ku(i,n,s,r):Zu(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Es(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=ju(ui(i),t,e),bs(i,t,e,n,s,r,2)):a===2&&Qu(i,t,e,n,s,r):bs(ui(i),t,e,n,s,r,1);break}}}function Zu(i){const t=i.prev,e=i,n=i.next;if(ye(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Fi(s,o,r,c,a,l,g.x,g.y)&&ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ku(i,t,e,n){const s=i.prev,r=i,a=i.next;if(ye(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,g=h<u?h<f?h:f:u<f?u:f,v=o>c?o>l?o:l:c>l?c:l,p=h>u?h>f?h:f:u>f?u:f,m=yo(d,g,t,e,n),S=yo(v,p,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=m&&_&&_.z<=S;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Fi(o,h,c,u,l,f,M.x,M.y)&&ye(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Fi(o,h,c,u,l,f,_.x,_.y)&&ye(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Fi(o,h,c,u,l,f,M.x,M.y)&&ye(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=S;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&Fi(o,h,c,u,l,f,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function ju(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!Ur(s,r)&&wh(s,n,n.next,r)&&ws(s,r)&&ws(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Es(n),Es(n.next),n=i=r),n=n.next}while(n!==i);return ui(n)}function Qu(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lf(a,o)){let c=Eh(a,o);a=ui(a,a.next),c=ui(c,c.next),bs(a,t,e,n,s,r,0),bs(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tf(i,t,e,n){const s=[];let r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=bh(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(cf(l));for(s.sort(ef),r=0;r<s.length;r++)e=nf(s[r],e);return e}function ef(i,t){return i.x-t.x}function nf(i,t){const e=sf(i,t);if(!e)return t;const n=Eh(e,i);return ui(n,n.next),ui(e,e.next)}function sf(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,c=s.x,l=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Fi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),ws(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&rf(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function rf(i,t){return ye(i.prev,i,t.prev)<0&&ye(t.next,i,i.next)<0}function af(i,t,e,n){let s=i;do s.z===0&&(s.z=yo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,of(s)}function of(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function yo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fi(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function lf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hf(i,t)&&(ws(i,t)&&ws(t,i)&&df(i,t)&&(ye(i.prev,i,t.prev)||ye(i,t.prev,t))||Ur(i,t)&&ye(i.prev,i,i.next)>0&&ye(t.prev,t,t.next)>0)}function ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ur(i,t){return i.x===t.x&&i.y===t.y}function wh(i,t,e,n){const s=lr(ye(i,t,e)),r=lr(ye(i,t,n)),a=lr(ye(e,n,i)),o=lr(ye(e,n,t));return!!(s!==r&&a!==o||s===0&&cr(i,e,t)||r===0&&cr(i,n,t)||a===0&&cr(e,i,n)||o===0&&cr(e,t,n))}function cr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function lr(i){return i>0?1:i<0?-1:0}function hf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ws(i,t){return ye(i.prev,i,i.next)<0?ye(i,t,i.next)>=0&&ye(i,i.prev,t)>=0:ye(i,t,i.prev)<0||ye(i,i.next,t)<0}function df(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Eh(i,t){const e=new So(i.i,i.x,i.y),n=new So(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zc(i,t,e,n){const s=new So(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Es(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function So(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function uf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Ms{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ms.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Gc(t),Hc(n,t);let a=t.length;e.forEach(Gc);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Hc(n,e[c]);const o=Ju.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Gc(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Hc(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Nr extends Ae{constructor(t=new qo([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:ff;let M,_=!1,I,R,C,D;m&&(M=m.getSpacedPoints(h),_=!0,f=!1,I=m.computeFrenetFrames(h,!1),R=new U,C=new U,D=new U),f||(p=0,d=0,g=0,v=0);const b=o.extractPoints(l);let x=b.shape;const P=b.holes;if(!Ms.isClockWise(x)){x=x.reverse();for(let Z=0,rt=P.length;Z<rt;Z++){const E=P[Z];Ms.isClockWise(E)&&(P[Z]=E.reverse())}}const B=Ms.triangulateShape(x,P),q=x;for(let Z=0,rt=P.length;Z<rt;Z++){const E=P[Z];x=x.concat(E)}function J(Z,rt,E){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(rt,E)}const k=x.length,X=B.length;function z(Z,rt,E){let pt,Q,gt;const ct=Z.x-rt.x,kt=Z.y-rt.y,xt=E.x-Z.x,A=E.y-Z.y,y=ct*ct+kt*kt,G=ct*A-kt*xt;if(Math.abs(G)>Number.EPSILON){const K=Math.sqrt(y),it=Math.sqrt(xt*xt+A*A),j=rt.x-kt/K,Lt=rt.y+ct/K,_t=E.x-A/it,Et=E.y+xt/it,ee=((_t-j)*A-(Et-Lt)*xt)/(ct*A-kt*xt);pt=j+ct*ee-Z.x,Q=Lt+kt*ee-Z.y;const dt=pt*pt+Q*Q;if(dt<=2)return new ht(pt,Q);gt=Math.sqrt(dt/2)}else{let K=!1;ct>Number.EPSILON?xt>Number.EPSILON&&(K=!0):ct<-Number.EPSILON?xt<-Number.EPSILON&&(K=!0):Math.sign(kt)===Math.sign(A)&&(K=!0),K?(pt=-kt,Q=ct,gt=Math.sqrt(y)):(pt=ct,Q=kt,gt=Math.sqrt(y/2))}return new ht(pt/gt,Q/gt)}const st=[];for(let Z=0,rt=q.length,E=rt-1,pt=Z+1;Z<rt;Z++,E++,pt++)E===rt&&(E=0),pt===rt&&(pt=0),st[Z]=z(q[Z],q[E],q[pt]);const ut=[];let ft,Dt=st.concat();for(let Z=0,rt=P.length;Z<rt;Z++){const E=P[Z];ft=[];for(let pt=0,Q=E.length,gt=Q-1,ct=pt+1;pt<Q;pt++,gt++,ct++)gt===Q&&(gt=0),ct===Q&&(ct=0),ft[pt]=z(E[pt],E[gt],E[ct]);ut.push(ft),Dt=Dt.concat(ft)}for(let Z=0;Z<p;Z++){const rt=Z/p,E=d*Math.cos(rt*Math.PI/2),pt=g*Math.sin(rt*Math.PI/2)+v;for(let Q=0,gt=q.length;Q<gt;Q++){const ct=J(q[Q],st[Q],pt);ot(ct.x,ct.y,-E)}for(let Q=0,gt=P.length;Q<gt;Q++){const ct=P[Q];ft=ut[Q];for(let kt=0,xt=ct.length;kt<xt;kt++){const A=J(ct[kt],ft[kt],pt);ot(A.x,A.y,-E)}}}const qt=g+v;for(let Z=0;Z<k;Z++){const rt=f?J(x[Z],Dt[Z],qt):x[Z];_?(C.copy(I.normals[0]).multiplyScalar(rt.x),R.copy(I.binormals[0]).multiplyScalar(rt.y),D.copy(M[0]).add(C).add(R),ot(D.x,D.y,D.z)):ot(rt.x,rt.y,0)}for(let Z=1;Z<=h;Z++)for(let rt=0;rt<k;rt++){const E=f?J(x[rt],Dt[rt],qt):x[rt];_?(C.copy(I.normals[Z]).multiplyScalar(E.x),R.copy(I.binormals[Z]).multiplyScalar(E.y),D.copy(M[Z]).add(C).add(R),ot(D.x,D.y,D.z)):ot(E.x,E.y,u/h*Z)}for(let Z=p-1;Z>=0;Z--){const rt=Z/p,E=d*Math.cos(rt*Math.PI/2),pt=g*Math.sin(rt*Math.PI/2)+v;for(let Q=0,gt=q.length;Q<gt;Q++){const ct=J(q[Q],st[Q],pt);ot(ct.x,ct.y,u+E)}for(let Q=0,gt=P.length;Q<gt;Q++){const ct=P[Q];ft=ut[Q];for(let kt=0,xt=ct.length;kt<xt;kt++){const A=J(ct[kt],ft[kt],pt);_?ot(A.x,A.y+M[h-1].y,M[h-1].x+E):ot(A.x,A.y,u+E)}}}Y(),at();function Y(){const Z=s.length/3;if(f){let rt=0,E=k*rt;for(let pt=0;pt<X;pt++){const Q=B[pt];Pt(Q[2]+E,Q[1]+E,Q[0]+E)}rt=h+p*2,E=k*rt;for(let pt=0;pt<X;pt++){const Q=B[pt];Pt(Q[0]+E,Q[1]+E,Q[2]+E)}}else{for(let rt=0;rt<X;rt++){const E=B[rt];Pt(E[2],E[1],E[0])}for(let rt=0;rt<X;rt++){const E=B[rt];Pt(E[0]+k*h,E[1]+k*h,E[2]+k*h)}}n.addGroup(Z,s.length/3-Z,0)}function at(){const Z=s.length/3;let rt=0;St(q,rt),rt+=q.length;for(let E=0,pt=P.length;E<pt;E++){const Q=P[E];St(Q,rt),rt+=Q.length}n.addGroup(Z,s.length/3-Z,1)}function St(Z,rt){let E=Z.length;for(;--E>=0;){const pt=E;let Q=E-1;Q<0&&(Q=Z.length-1);for(let gt=0,ct=h+p*2;gt<ct;gt++){const kt=k*gt,xt=k*(gt+1),A=rt+pt+kt,y=rt+Q+kt,G=rt+Q+xt,K=rt+pt+xt;Ut(A,y,G,K)}}}function ot(Z,rt,E){c.push(Z),c.push(rt),c.push(E)}function Pt(Z,rt,E){It(Z),It(rt),It(E);const pt=s.length/3,Q=S.generateTopUV(n,s,pt-3,pt-2,pt-1);Gt(Q[0]),Gt(Q[1]),Gt(Q[2])}function Ut(Z,rt,E,pt){It(Z),It(rt),It(pt),It(rt),It(E),It(pt);const Q=s.length/3,gt=S.generateSideWallUV(n,s,Q-6,Q-3,Q-2,Q-1);Gt(gt[0]),Gt(gt[1]),Gt(gt[3]),Gt(gt[1]),Gt(gt[2]),Gt(gt[3])}function It(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Gt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return pf(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xo[s.type]().fromJSON(s)),new Nr(n,t.options)}}const ff={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,c),new ht(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ht(a,1-c),new ht(l,1-u),new ht(f,1-g),new ht(v,1-m)]:[new ht(o,1-c),new ht(h,1-u),new ht(d,1-g),new ht(p,1-m)]}};function pf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ds extends Dr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ds(t.radius,t.detail)}}class ue extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const S=m*f-a;for(let M=0;M<l;M++){const _=M*u-r;g.push(_,-S,0),v.push(0,0,1),p.push(M/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){const M=S+l*m,_=S+l*(m+1),I=S+1+l*(m+1),R=S+1+l*m;d.push(M,_,R),d.push(_,I,R)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.width,t.height,t.widthSegments,t.heightSegments)}}class _e extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new U,f=new U,d=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const S=[],M=m/n;let _=0;m===0&&a===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){const R=I/e;u.x=-t*Math.cos(s+R*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+R*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(R+_,1-M),S.push(l++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<e;S++){const M=h[m][S+1],_=h[m][S],I=h[m+1][S],R=h[m+1][S+1];(m!==0||a>0)&&d.push(M,_,R),(m!==n-1||c<Math.PI)&&d.push(_,I,R)}this.setIndex(d),this.setAttribute("position",new he(g,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class As extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const v=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const v=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,S=(s+1)*d+g;a.push(v,p,S),a.push(p,m,S)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Nt extends Ln{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ge extends Nt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class ve extends Ln{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class mf extends Ln{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gf extends Ln{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Or extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vf extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new me,Vc=new U,Wc=new U;class $o{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class _f extends $o{constructor(){super(new We(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=ji*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ah extends Or{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _f}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Xc=new me,ds=new U,va=new U;class xf extends $o{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ds.setFromMatrixPosition(t.matrixWorld),n.position.copy(ds),va.copy(n.position),va.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(va),n.updateMatrixWorld(),s.makeTranslation(-ds.x,-ds.y,-ds.z),Xc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc)}}class Yo extends Or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Th extends dh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Mf extends $o{constructor(){super(new Th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qc extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Mf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class yf extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function $c(i,t,e,n){const s=Sf(n);switch(e){case Jl:return i*t;case Kl:return i*t;case jl:return i*t*2;case Ql:return i*t/s.components*s.byteLength;case No:return i*t/s.components*s.byteLength;case th:return i*t*2/s.components*s.byteLength;case Oo:return i*t*2/s.components*s.byteLength;case Zl:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case Fo:return i*t*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:case $a:return Math.max(i,16)*Math.max(t,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(t,8)/2;case Ya:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xr:case uo:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case eh:case po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sf(i){switch(i){case Cn:case ql:return{byteLength:1,components:1};case Ss:case $l:case Cs:return{byteLength:2,components:1};case Do:case Uo:return{byteLength:2,components:4};case hi:case Io:case En:return{byteLength:4,components:1};case Yl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Po}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Po);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Rh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bf(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ff=`#ifdef USE_IRIDESCENCE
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
#endif`,Bf=`#ifdef USE_BUMPMAP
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$f=`#define PI 3.141592653589793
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
} // validated`,Yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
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
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,Sp=`struct PhysicalMaterial {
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
}`,bp=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Lm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`uniform float scale;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,$m=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,Zm=`#define TOON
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
}`,Km=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 color;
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
}`,e0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:wf,alphahash_pars_fragment:Ef,alphamap_fragment:Af,alphamap_pars_fragment:Tf,alphatest_fragment:Rf,alphatest_pars_fragment:Cf,aomap_fragment:Pf,aomap_pars_fragment:Lf,batching_pars_vertex:If,batching_vertex:Df,begin_vertex:Uf,beginnormal_vertex:Nf,bsdfs:Of,iridescence_fragment:Ff,bumpmap_pars_fragment:Bf,clipping_planes_fragment:kf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Hf,color_fragment:Vf,color_pars_fragment:Wf,color_pars_vertex:Xf,color_vertex:qf,common:$f,cube_uv_reflection_fragment:Yf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:Zf,displacementmap_vertex:Kf,emissivemap_fragment:jf,emissivemap_pars_fragment:Qf,colorspace_fragment:tp,colorspace_pars_fragment:ep,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:sp,envmap_pars_vertex:rp,envmap_physical_pars_fragment:gp,envmap_vertex:ap,fog_vertex:op,fog_pars_vertex:cp,fog_fragment:lp,fog_pars_fragment:hp,gradientmap_pars_fragment:dp,lightmap_pars_fragment:up,lights_lambert_fragment:fp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:vp,lights_toon_pars_fragment:_p,lights_phong_fragment:xp,lights_phong_pars_fragment:Mp,lights_physical_fragment:yp,lights_physical_pars_fragment:Sp,lights_fragment_begin:bp,lights_fragment_maps:wp,lights_fragment_end:Ep,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Cp,map_fragment:Pp,map_pars_fragment:Lp,map_particle_fragment:Ip,map_particle_pars_fragment:Dp,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Np,morphinstance_vertex:Op,morphcolor_vertex:Fp,morphnormal_vertex:Bp,morphtarget_pars_vertex:kp,morphtarget_vertex:zp,normal_fragment_begin:Gp,normal_fragment_maps:Hp,normal_pars_fragment:Vp,normal_pars_vertex:Wp,normal_vertex:Xp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:Zp,opaque_fragment:Kp,packing:jp,premultiplied_alpha_fragment:Qp,project_vertex:tm,dithering_fragment:em,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:cm,skinbase_vertex:lm,skinning_pars_vertex:hm,skinning_vertex:dm,skinnormal_vertex:um,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:vm,transmission_pars_fragment:_m,uv_pars_fragment:xm,uv_pars_vertex:Mm,uv_vertex:ym,worldpos_vertex:Sm,background_vert:bm,background_frag:wm,backgroundCube_vert:Em,backgroundCube_frag:Am,cube_vert:Tm,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distanceRGBA_vert:Lm,distanceRGBA_frag:Im,equirect_vert:Dm,equirect_frag:Um,linedashed_vert:Nm,linedashed_frag:Om,meshbasic_vert:Fm,meshbasic_frag:Bm,meshlambert_vert:km,meshlambert_frag:zm,meshmatcap_vert:Gm,meshmatcap_frag:Hm,meshnormal_vert:Vm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:$m,meshphysical_frag:Ym,meshtoon_vert:Jm,meshtoon_frag:Zm,points_vert:Km,points_frag:jm,shadow_vert:Qm,shadow_frag:t0,sprite_vert:e0,sprite_frag:n0},vt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},un={basic:{uniforms:ze([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:ze([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:ze([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:ze([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:ze([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:ze([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:ze([vt.points,vt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:ze([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:ze([vt.common,vt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:ze([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:ze([vt.sprite,vt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:ze([vt.common,vt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:ze([vt.lights,vt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};un.physical={uniforms:ze([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const hr={r:0,b:0,g:0},ti=new hn,i0=new me;function s0(i,t,e,n,s,r,a){const o=new Vt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const I=g(M);I===null?m(o,c):I&&I.isColor&&(m(I,1),_=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,_){const I=g(_);I&&(I.isCubeTexture||I.mapping===Ir)?(h===void 0&&(h=new T(new nt(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Qi(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ti.copy(_.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(ti)),h.material.toneMapped=re.getTransfer(I.colorSpace)!==de,(u!==I||f!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new T(new ue(2,2),new $n({name:"BackgroundMaterial",uniforms:Qi(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=re.getTransfer(I.colorSpace)!==de,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,_){M.getRGB(hr,hh(i)),n.buffers.color.setClear(hr.r,hr.g,hr.b,_,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),c=_,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(o,c)},render:v,addToRenderList:p,dispose:S}}function r0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(x,P,H,B,q){let J=!1;const k=u(B,H,P);r!==k&&(r=k,l(r.object)),J=d(x,B,H,q),J&&g(x,B,H,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,_(x,P,H,B),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,P,H){const B=H.wireframe===!0;let q=n[x.id];q===void 0&&(q={},n[x.id]=q);let J=q[P.id];J===void 0&&(J={},q[P.id]=J);let k=J[B];return k===void 0&&(k=f(c()),J[B]=k),k}function f(x){const P=[],H=[],B=[];for(let q=0;q<e;q++)P[q]=0,H[q]=0,B[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:H,attributeDivisors:B,object:x,attributes:{},index:null}}function d(x,P,H,B){const q=r.attributes,J=P.attributes;let k=0;const X=H.getAttributes();for(const z in X)if(X[z].location>=0){const ut=q[z];let ft=J[z];if(ft===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(ft=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(ft=x.instanceColor)),ut===void 0||ut.attribute!==ft||ft&&ut.data!==ft.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(x,P,H,B){const q={},J=P.attributes;let k=0;const X=H.getAttributes();for(const z in X)if(X[z].location>=0){let ut=J[z];ut===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(ut=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(ut=x.instanceColor));const ft={};ft.attribute=ut,ut&&ut.data&&(ft.data=ut.data),q[z]=ft,k++}r.attributes=q,r.attributesNum=k,r.index=B}function v(){const x=r.newAttributes;for(let P=0,H=x.length;P<H;P++)x[P]=0}function p(x){m(x,0)}function m(x,P){const H=r.newAttributes,B=r.enabledAttributes,q=r.attributeDivisors;H[x]=1,B[x]===0&&(i.enableVertexAttribArray(x),B[x]=1),q[x]!==P&&(i.vertexAttribDivisor(x,P),q[x]=P)}function S(){const x=r.newAttributes,P=r.enabledAttributes;for(let H=0,B=P.length;H<B;H++)P[H]!==x[H]&&(i.disableVertexAttribArray(H),P[H]=0)}function M(x,P,H,B,q,J,k){k===!0?i.vertexAttribIPointer(x,P,H,q,J):i.vertexAttribPointer(x,P,H,B,q,J)}function _(x,P,H,B){v();const q=B.attributes,J=H.getAttributes(),k=P.defaultAttributeValues;for(const X in J){const z=J[X];if(z.location>=0){let st=q[X];if(st===void 0&&(X==="instanceMatrix"&&x.instanceMatrix&&(st=x.instanceMatrix),X==="instanceColor"&&x.instanceColor&&(st=x.instanceColor)),st!==void 0){const ut=st.normalized,ft=st.itemSize,Dt=t.get(st);if(Dt===void 0)continue;const qt=Dt.buffer,Y=Dt.type,at=Dt.bytesPerElement,St=Y===i.INT||Y===i.UNSIGNED_INT||st.gpuType===Io;if(st.isInterleavedBufferAttribute){const ot=st.data,Pt=ot.stride,Ut=st.offset;if(ot.isInstancedInterleavedBuffer){for(let It=0;It<z.locationSize;It++)m(z.location+It,ot.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let It=0;It<z.locationSize;It++)p(z.location+It);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let It=0;It<z.locationSize;It++)M(z.location+It,ft/z.locationSize,Y,ut,Pt*at,(Ut+ft/z.locationSize*It)*at,St)}else{if(st.isInstancedBufferAttribute){for(let ot=0;ot<z.locationSize;ot++)m(z.location+ot,st.meshPerAttribute);x.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ot=0;ot<z.locationSize;ot++)p(z.location+ot);i.bindBuffer(i.ARRAY_BUFFER,qt);for(let ot=0;ot<z.locationSize;ot++)M(z.location+ot,ft/z.locationSize,Y,ut,ft*at,ft/z.locationSize*ot*at,St)}}else if(k!==void 0){const ut=k[X];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(z.location,ut);break;case 3:i.vertexAttrib3fv(z.location,ut);break;case 4:i.vertexAttrib4fv(z.location,ut);break;default:i.vertexAttrib1fv(z.location,ut)}}}}S()}function I(){D();for(const x in n){const P=n[x];for(const H in P){const B=P[H];for(const q in B)h(B[q].object),delete B[q];delete P[H]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const H in P){const B=P[H];for(const q in B)h(B[q].object),delete B[q];delete P[H]}delete n[x.id]}function C(x){for(const P in n){const H=n[P];if(H[x.id]===void 0)continue;const B=H[x.id];for(const q in B)h(B[q].object),delete B[q];delete H[x.id]}}function D(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function a0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function o0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const D=C===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Cn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==En&&!D)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:I,maxSamples:R}}function c0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new ii,o=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const S=r?0:n,M=S*4;let _=m.clippingState||null;c.value=_,_=h(g,f,M,d);for(let I=0;I!==M;++I)_[I]=e[I];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=d+v*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=d;M!==v;++M,_+=4)a.copy(u[M]).applyMatrix4(S,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function l0(i){let t=new WeakMap;function e(a,o){return o===Ga?a.mapping=$i:o===Ha&&(a.mapping=Yi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ga||o===Ha)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Ru(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Bi=4,Yc=[.125,.215,.35,.446,.526,.582],oi=20,_a=new Th,Jc=new Vt;let xa=null,Ma=0,ya=0,Sa=!1;const si=(1+Math.sqrt(5))/2,Di=1/si,Zc=[new U(-si,Di,0),new U(si,Di,0),new U(-Di,0,si),new U(Di,0,si),new U(0,si,-Di),new U(0,si,Di),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class bo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){xa=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xa,Ma,ya),this._renderer.xr.enabled=Sa,t.scissorTest=!1,dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===$i||t.mapping===Yi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xa=this._renderer.getRenderTarget(),Ma=this._renderer.getActiveCubeFace(),ya=this._renderer.getActiveMipmapLevel(),Sa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Cs,format:cn,colorSpace:Ki,depthBuffer:!1},s=Kc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h0(r)),this._blurMaterial=d0(r,t,e)}return s}_compileMaterial(t){const e=new T(this._lodPlanes[0],t);this._renderer.compile(e,_a)}_sceneToCubeUV(t,e,n,s){const o=new We(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Jc),h.toneMapping=Wn,h.autoClear=!1;const d=new mt({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new T(new nt,d);let v=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,v=!0):(d.color.copy(Jc),v=!0);for(let m=0;m<6;m++){const S=m%3;S===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):S===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));const M=this._cubeSize;dr(s,S*M,m>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===$i||t.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new T(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;dr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,_a)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zc[(s-r-1)%Zc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new T(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*oi-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):oi;p>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${oi}`);const m=[];let S=0;for(let C=0;C<oi;++C){const D=C/v,b=Math.exp(-D*D/2);m.push(b),C===0?S+=b:C<p&&(S+=2*b)}for(let C=0;C<m.length;C++)m[C]=m[C]/S;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const _=this._sizeLods[s],I=3*_*(s>M-Bi?s-M+Bi:0),R=4*(this._cubeSize-_);dr(e,I,R,3*_,2*_),c.setRenderTarget(e),c.render(u,_a)}}function h0(i){const t=[],e=[],n=[];let s=i;const r=i-Bi+1+Yc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Bi?c=Yc[a-i+Bi-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,p=2,m=1,S=new Float32Array(v*g*d),M=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let R=0;R<d;R++){const C=R%3*2/3-1,D=R>2?0:-1,b=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];S.set(b,v*g*R),M.set(f,p*g*R);const x=[R,R,R,R,R,R];_.set(x,m*g*R)}const I=new Ae;I.setAttribute("position",new Ye(S,v)),I.setAttribute("uv",new Ye(M,p)),I.setAttribute("faceIndex",new Ye(_,m)),t.push(I),s>Bi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kc(i,t,e){const n=new di(i,t,e);return n.texture.mapping=Ir,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function d0(i,t,e){const n=new Float32Array(oi),s=new U(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function jc(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jo(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Qc(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Jo(){return`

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
	`}function u0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ga||c===Ha,h=c===$i||c===Yi;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new bo(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new bo(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function f0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ni("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function p0(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const S=d.array;v=d.version;for(let M=0,_=S.length;M<_;M+=3){const I=S[M+0],R=S[M+1],C=S[M+2];f.push(I,R,R,C,C,I)}}else if(g!==void 0){const S=g.array;v=g.version;for(let M=0,_=S.length/3-1;M<_;M+=3){const I=M+0,R=M+1,C=M+2;f.push(I,R,R,C,C,I)}}else return;const p=new(ih(f)?lh:ch)(f,1);p.version=v;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function m0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/a,d[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let m=0;for(let S=0;S<g;S++)m+=d[S]*v[S];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function g0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function v0(i,t,e){const n=new WeakMap,s=new fe;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let x=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),p===!0&&(_=3);let I=o.attributes.position.count*_,R=1;I>t.maxTextureSize&&(R=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const C=new Float32Array(I*R*4*u),D=new rh(C,I,R,u);D.type=En,D.needsUpdate=!0;const b=_*4;for(let P=0;P<u;P++){const H=m[P],B=S[P],q=M[P],J=I*R*4*P;for(let k=0;k<H.count;k++){const X=k*b;g===!0&&(s.fromBufferAttribute(H,k),C[J+X+0]=s.x,C[J+X+1]=s.y,C[J+X+2]=s.z,C[J+X+3]=0),v===!0&&(s.fromBufferAttribute(B,k),C[J+X+4]=s.x,C[J+X+5]=s.y,C[J+X+6]=s.z,C[J+X+7]=0),p===!0&&(s.fromBufferAttribute(q,k),C[J+X+8]=s.x,C[J+X+9]=s.y,C[J+X+10]=s.z,C[J+X+11]=q.itemSize===4?s.w:1)}}f={count:u,texture:D,size:new ht(I,R)},n.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const v=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function _0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Ch=new He,tl=new _h(1,1),Ph=new rh,Lh=new uu,Ih=new uh,el=[],nl=[],il=new Float32Array(16),sl=new Float32Array(9),rl=new Float32Array(4);function es(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=el[s];if(r===void 0&&(r=new Float32Array(s),el[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fr(i,t){let e=nl[t];e===void 0&&(e=new Int32Array(t),nl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function b0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Te(e,n))return;rl.set(n),i.uniformMatrix2fv(this.addr,!1,rl),Re(e,n)}}function w0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Te(e,n))return;sl.set(n),i.uniformMatrix3fv(this.addr,!1,sl),Re(e,n)}}function E0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Te(e,n))return;il.set(n),i.uniformMatrix4fv(this.addr,!1,il),Re(e,n)}}function A0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function P0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function I0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function D0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function U0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tl.compareFunction=nh,r=tl):r=Ch,e.setTexture2D(t||r,s)}function N0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lh,s)}function O0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ih,s)}function F0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ph,s)}function B0(i){switch(i){case 5126:return x0;case 35664:return M0;case 35665:return y0;case 35666:return S0;case 35674:return b0;case 35675:return w0;case 35676:return E0;case 5124:case 35670:return A0;case 35667:case 35671:return T0;case 35668:case 35672:return R0;case 35669:case 35673:return C0;case 5125:return P0;case 36294:return L0;case 36295:return I0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return F0}}function k0(i,t){i.uniform1fv(this.addr,t)}function z0(i,t){const e=es(t,this.size,2);i.uniform2fv(this.addr,e)}function G0(i,t){const e=es(t,this.size,3);i.uniform3fv(this.addr,e)}function H0(i,t){const e=es(t,this.size,4);i.uniform4fv(this.addr,e)}function V0(i,t){const e=es(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W0(i,t){const e=es(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X0(i,t){const e=es(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q0(i,t){i.uniform1iv(this.addr,t)}function $0(i,t){i.uniform2iv(this.addr,t)}function Y0(i,t){i.uniform3iv(this.addr,t)}function J0(i,t){i.uniform4iv(this.addr,t)}function Z0(i,t){i.uniform1uiv(this.addr,t)}function K0(i,t){i.uniform2uiv(this.addr,t)}function j0(i,t){i.uniform3uiv(this.addr,t)}function Q0(i,t){i.uniform4uiv(this.addr,t)}function tg(i,t,e){const n=this.cache,s=t.length,r=Fr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ch,r[a])}function eg(i,t,e){const n=this.cache,s=t.length,r=Fr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lh,r[a])}function ng(i,t,e){const n=this.cache,s=t.length,r=Fr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ih,r[a])}function ig(i,t,e){const n=this.cache,s=t.length,r=Fr(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ph,r[a])}function sg(i){switch(i){case 5126:return k0;case 35664:return z0;case 35665:return G0;case 35666:return H0;case 35674:return V0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return $0;case 35668:case 35672:return Y0;case 35669:case 35673:return J0;case 5125:return Z0;case 36294:return K0;case 36295:return j0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}class rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B0(e.type)}}class ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}}class og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function al(i,t){i.seq.push(t),i.map[t.id]=t}function cg(i,t,e){const n=i.name,s=n.length;for(ba.lastIndex=0;;){const r=ba.exec(n),a=ba.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){al(e,l===void 0?new rg(o,i,t):new ag(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new og(o),al(e,u)),e=u}}}class Mr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);cg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ol(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const lg=37297;let hg=0;function dg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const cl=new Zt;function ug(i){re._getMatrix(cl,re.workingColorSpace,i);const t=`mat3( ${cl.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case br:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ll(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+dg(i.getShaderSource(t),a)}else return s}function fg(i,t){const e=ug(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pg(i,t){let e;switch(t){case wd:e="Linear";break;case Ed:e="Reinhard";break;case Ad:e="Cineon";break;case Wl:e="ACESFilmic";break;case Rd:e="AgX";break;case Cd:e="Neutral";break;case Td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ur=new U;function mg(){re.getLuminanceCoefficients(ur);const i=ur.x.toFixed(4),t=ur.y.toFixed(4),e=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function vg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ps(i){return i!==""}function hl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(i){return i.replace(xg,yg)}const Mg=new Map;function yg(i,t){let e=jt[t];if(e===void 0){const n=Mg.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wo(e)}const Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ul(i){return i.replace(Sg,bg)}function bg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===id?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Eg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Yi:t="ENVMAP_TYPE_CUBE";break;case Ir:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ag(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:t="ENVMAP_MODE_REFRACTION";break}return t}function Tg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lo:t="ENVMAP_BLENDING_MULTIPLY";break;case Sd:t="ENVMAP_BLENDING_MIX";break;case bd:t="ENVMAP_BLENDING_ADD";break}return t}function Rg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=wg(e),l=Eg(e),h=Ag(e),u=Tg(e),f=Rg(e),d=gg(e),g=vg(r),v=s.createProgram();let p,m,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ps).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ps).join(`
`),m.length>0&&(m+=`
`)):(p=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),m=[fl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,fg("linearToOutputTexel",e.outputColorSpace),mg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),a=wo(a),a=hl(a,e),a=dl(a,e),o=wo(o),o=hl(o,e),o=dl(o,e),a=ul(a),o=ul(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=S+p+a,_=S+m+o,I=ol(s,s.VERTEX_SHADER,M),R=ol(s,s.FRAGMENT_SHADER,_);s.attachShader(v,I),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(P){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(I).trim(),q=s.getShaderInfoLog(R).trim();let J=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,R);else{const X=ll(s,I,"vertex"),z=ll(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+H+`
`+X+`
`+z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||q==="")&&(k=!1);k&&(P.diagnostics={runnable:J,programLog:H,vertexShader:{log:B,prefix:p},fragmentShader:{log:q,prefix:m}})}s.deleteShader(I),s.deleteShader(R),D=new Mr(s,v),b=_g(s,v)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,lg)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=R,this}let Pg=0;class Lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ig(t),e.set(t,n)),n}}class Ig{constructor(t){this.id=Pg++,this.code=t,this.usedTimes=0}}function Dg(i,t,e,n,s,r,a){const o=new ah,c=new Lg,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,x,P,H,B){const q=H.fog,J=B.geometry,k=b.isMeshStandardMaterial?H.environment:null,X=(b.isMeshStandardMaterial?e:t).get(b.envMap||k),z=X&&X.mapping===Ir?X.image.height:null,st=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const ut=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ft=ut!==void 0?ut.length:0;let Dt=0;J.morphAttributes.position!==void 0&&(Dt=1),J.morphAttributes.normal!==void 0&&(Dt=2),J.morphAttributes.color!==void 0&&(Dt=3);let qt,Y,at,St;if(st){const ce=un[st];qt=ce.vertexShader,Y=ce.fragmentShader}else qt=b.vertexShader,Y=b.fragmentShader,c.update(b),at=c.getVertexShaderID(b),St=c.getFragmentShaderID(b);const ot=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Ut=B.isInstancedMesh===!0,It=B.isBatchedMesh===!0,Gt=!!b.map,Z=!!b.matcap,rt=!!X,E=!!b.aoMap,pt=!!b.lightMap,Q=!!b.bumpMap,gt=!!b.normalMap,ct=!!b.displacementMap,kt=!!b.emissiveMap,xt=!!b.metalnessMap,A=!!b.roughnessMap,y=b.anisotropy>0,G=b.clearcoat>0,K=b.dispersion>0,it=b.iridescence>0,j=b.sheen>0,Lt=b.transmission>0,_t=y&&!!b.anisotropyMap,Et=G&&!!b.clearcoatMap,ee=G&&!!b.clearcoatNormalMap,dt=G&&!!b.clearcoatRoughnessMap,Tt=it&&!!b.iridescenceMap,zt=it&&!!b.iridescenceThicknessMap,Wt=j&&!!b.sheenColorMap,Rt=j&&!!b.sheenRoughnessMap,ne=!!b.specularMap,Kt=!!b.specularColorMap,ge=!!b.specularIntensityMap,N=Lt&&!!b.transmissionMap,Mt=Lt&&!!b.thicknessMap,$=!!b.gradientMap,tt=!!b.alphaMap,wt=b.alphaTest>0,bt=!!b.alphaHash,Jt=!!b.extensions;let Se=Wn;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Se=i.toneMapping);const Ue={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:qt,fragmentShader:Y,defines:b.defines,customVertexShaderID:at,customFragmentShaderID:St,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:It,batchingColor:It&&B._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&B.instanceColor!==null,instancingMorph:Ut&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ki,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:Z,envMap:rt,envMapMode:rt&&X.mapping,envMapCubeUVHeight:z,aoMap:E,lightMap:pt,bumpMap:Q,normalMap:gt,displacementMap:f&&ct,emissiveMap:kt,normalMapObjectSpace:gt&&b.normalMapType===Dd,normalMapTangentSpace:gt&&b.normalMapType===Bo,metalnessMap:xt,roughnessMap:A,anisotropy:y,anisotropyMap:_t,clearcoat:G,clearcoatMap:Et,clearcoatNormalMap:ee,clearcoatRoughnessMap:dt,dispersion:K,iridescence:it,iridescenceMap:Tt,iridescenceThicknessMap:zt,sheen:j,sheenColorMap:Wt,sheenRoughnessMap:Rt,specularMap:ne,specularColorMap:Kt,specularIntensityMap:ge,transmission:Lt,transmissionMap:N,thicknessMap:Mt,gradientMap:$,opaque:b.transparent===!1&&b.blending===zi&&b.alphaToCoverage===!1,alphaMap:tt,alphaTest:wt,alphaHash:bt,combine:b.combine,mapUv:Gt&&v(b.map.channel),aoMapUv:E&&v(b.aoMap.channel),lightMapUv:pt&&v(b.lightMap.channel),bumpMapUv:Q&&v(b.bumpMap.channel),normalMapUv:gt&&v(b.normalMap.channel),displacementMapUv:ct&&v(b.displacementMap.channel),emissiveMapUv:kt&&v(b.emissiveMap.channel),metalnessMapUv:xt&&v(b.metalnessMap.channel),roughnessMapUv:A&&v(b.roughnessMap.channel),anisotropyMapUv:_t&&v(b.anisotropyMap.channel),clearcoatMapUv:Et&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ee&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&v(b.sheenRoughnessMap.channel),specularMapUv:ne&&v(b.specularMap.channel),specularColorMapUv:Kt&&v(b.specularColorMap.channel),specularIntensityMapUv:ge&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:Mt&&v(b.thicknessMap.channel),alphaMapUv:tt&&v(b.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(gt||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!J.attributes.uv&&(Gt||tt),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pt,skinning:B.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Dt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:kt&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===fn,flipSided:b.side===Fe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Jt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&b.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function m(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)x.push(P),x.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(S(x,b),M(x,b),x.push(i.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function S(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function M(b,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const x=g[b.type];let P;if(x){const H=un[x];P=wu.clone(H.uniforms)}else P=b.uniforms;return P}function I(b,x){let P;for(let H=0,B=h.length;H<B;H++){const q=h[H];if(q.cacheKey===x){P=q,++P.usedTimes;break}}return P===void 0&&(P=new Cg(i,x,b,r),h.push(P)),P}function R(b){if(--b.usedTimes===0){const x=h.indexOf(b);h[x]=h[h.length-1],h.pop(),b.destroy()}}function C(b){c.remove(b)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:I,releaseProgram:R,releaseShaderCache:C,programs:h,dispose:D}}function Ug(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ml(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function o(u,f,d,g,v,p){const m=a(u,f,d,g,v,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,g,v,p){const m=a(u,f,d,g,v,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||Ng),n.length>1&&n.sort(f||pl),s.length>1&&s.sort(f||pl)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Og(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ml,i.set(n,[a])):s>=r.length?(a=new ml,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Vt};break;case"SpotLight":e={position:new U,direction:new U,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Bg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let kg=0;function zg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gg(i){const t=new Fg,e=Bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const s=new U,r=new me,a=new me;function o(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,S=0,M=0,_=0,I=0,R=0,C=0;l.sort(zg);for(let b=0,x=l.length;b<x;b++){const P=l[b],H=P.color,B=P.intensity,q=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=H.r*B,u+=H.g*B,f+=H.b*B;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],B);C++}else if(P.isDirectionalLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const X=P.shadow,z=e.get(P);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=J,n.directionalShadowMatrix[d]=P.shadow.matrix,S++}n.directional[d]=k,d++}else if(P.isSpotLight){const k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(H).multiplyScalar(B),k.distance=q,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[v]=k;const X=P.shadow;if(P.map&&(n.spotLightMap[I]=P.map,I++,X.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[v]=X.matrix,P.castShadow){const z=e.get(P);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=J,_++}v++}else if(P.isRectAreaLight){const k=t.get(P);k.color.copy(H).multiplyScalar(B),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[p]=k,p++}else if(P.isPointLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const X=P.shadow,z=e.get(P);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=P.shadow.matrix,M++}n.point[g]=k,g++}else if(P.isHemisphereLight){const k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(B),k.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==d||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==p||D.hemiLength!==m||D.numDirectionalShadows!==S||D.numPointShadows!==M||D.numSpotShadows!==_||D.numSpotMaps!==I||D.numLightProbes!==C)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.directionalLength=d,D.pointLength=g,D.spotLength=v,D.rectAreaLength=p,D.hemiLength=m,D.numDirectionalShadows=S,D.numPointShadows=M,D.numSpotShadows=_,D.numSpotMaps=I,D.numLightProbes=C,n.version=kg++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0;const p=h.matrixWorldInverse;for(let m=0,S=l.length;m<S;m++){const M=l[m];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(M.isSpotLight){const _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:o,setupView:c,state:n}}function gl(i){const t=new Gg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Hg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new gl(i),t.set(s,[o])):r>=a.length?(o=new gl(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function Xg(i,t,e){let n=new Go;const s=new ht,r=new ht,a=new fe,o=new mf({depthPacking:Id}),c=new gf,l={},h=e.maxTextureSize,u={[qn]:Fe,[Fe]:qn,[fn]:fn},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Vg,fragmentShader:Wg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ae;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new T(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vl;let m=this.type;this.render=function(R,C,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const b=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Vn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=m!==wn&&this.type===wn,q=m===wn&&this.type!==wn;for(let J=0,k=R.length;J<k;J++){const X=R[J],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const st=z.getFrameExtents();if(s.multiply(st),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,z.mapSize.y=r.y)),z.map===null||B===!0||q===!0){const ft=this.type!==wn?{minFilter:ln,magFilter:ln}:{};z.map!==null&&z.map.dispose(),z.map=new di(s.x,s.y,ft),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const ut=z.getViewportCount();for(let ft=0;ft<ut;ft++){const Dt=z.getViewport(ft);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),H.viewport(a),z.updateMatrices(X,ft),n=z.getFrustum(),_(C,D,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===wn&&S(z,D),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,x,P)};function S(R,C){const D=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,d.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new di(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,D,f,v,null),d.uniforms.shadow_pass.value=R.mapPass.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,D,d,v,null)}function M(R,C,D,b){let x=null;const P=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)x=P;else if(x=D.isPointLight===!0?c:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const H=x.uuid,B=C.uuid;let q=l[H];q===void 0&&(q={},l[H]=q);let J=q[B];J===void 0&&(J=x.clone(),q[B]=J,C.addEventListener("dispose",I)),x=J}if(x.visible=C.visible,x.wireframe=C.wireframe,b===wn?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:u[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,D.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const H=i.properties.get(x);H.light=D}return x}function _(R,C,D,b,x){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===wn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);const B=t.update(R),q=R.material;if(Array.isArray(q)){const J=B.groups;for(let k=0,X=J.length;k<X;k++){const z=J[k],st=q[z.materialIndex];if(st&&st.visible){const ut=M(R,st,b,x);R.onBeforeShadow(i,R,C,D,B,ut,z),i.renderBufferDirect(D,null,B,ut,R,z),R.onAfterShadow(i,R,C,D,B,ut,z)}}}else if(q.visible){const J=M(R,q,b,x);R.onBeforeShadow(i,R,C,D,B,J,null),i.renderBufferDirect(D,null,B,J,R,null),R.onAfterShadow(i,R,C,D,B,J,null)}}const H=R.children;for(let B=0,q=H.length;B<q;B++)_(H[B],C,D,b,x)}function I(R){R.target.removeEventListener("dispose",I);for(const D in l){const b=l[D],x=R.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}const qg={[Ua]:Na,[Oa]:ka,[Fa]:za,[qi]:Ba,[Na]:Ua,[ka]:Oa,[za]:Fa,[Ba]:qi};function $g(i,t){function e(){let N=!1;const Mt=new fe;let $=null;const tt=new fe(0,0,0,0);return{setMask:function(wt){$!==wt&&!N&&(i.colorMask(wt,wt,wt,wt),$=wt)},setLocked:function(wt){N=wt},setClear:function(wt,bt,Jt,Se,Ue){Ue===!0&&(wt*=Se,bt*=Se,Jt*=Se),Mt.set(wt,bt,Jt,Se),tt.equals(Mt)===!1&&(i.clearColor(wt,bt,Jt,Se),tt.copy(Mt))},reset:function(){N=!1,$=null,tt.set(-1,0,0,0)}}}function n(){let N=!1,Mt=!1,$=null,tt=null,wt=null;return{setReversed:function(bt){if(Mt!==bt){const Jt=t.get("EXT_clip_control");Mt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);const Se=wt;wt=null,this.setClear(Se)}Mt=bt},getReversed:function(){return Mt},setTest:function(bt){bt?ot(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(bt){$!==bt&&!N&&(i.depthMask(bt),$=bt)},setFunc:function(bt){if(Mt&&(bt=qg[bt]),tt!==bt){switch(bt){case Ua:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case qi:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case ka:i.depthFunc(i.GREATER);break;case za:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=bt}},setLocked:function(bt){N=bt},setClear:function(bt){wt!==bt&&(Mt&&(bt=1-bt),i.clearDepth(bt),wt=bt)},reset:function(){N=!1,$=null,tt=null,wt=null,Mt=!1}}}function s(){let N=!1,Mt=null,$=null,tt=null,wt=null,bt=null,Jt=null,Se=null,Ue=null;return{setTest:function(ce){N||(ce?ot(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(ce){Mt!==ce&&!N&&(i.stencilMask(ce),Mt=ce)},setFunc:function(ce,en,_n){($!==ce||tt!==en||wt!==_n)&&(i.stencilFunc(ce,en,_n),$=ce,tt=en,wt=_n)},setOp:function(ce,en,_n){(bt!==ce||Jt!==en||Se!==_n)&&(i.stencilOp(ce,en,_n),bt=ce,Jt=en,Se=_n)},setLocked:function(ce){N=ce},setClear:function(ce){Ue!==ce&&(i.clearStencil(ce),Ue=ce)},reset:function(){N=!1,Mt=null,$=null,tt=null,wt=null,bt=null,Jt=null,Se=null,Ue=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,S=null,M=null,_=null,I=null,R=null,C=new Vt(0,0,0),D=0,b=!1,x=null,P=null,H=null,B=null,q=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,X=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=X>=2);let st=null,ut={};const ft=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),qt=new fe().fromArray(ft),Y=new fe().fromArray(Dt);function at(N,Mt,$,tt){const wt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(N,bt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<$;Jt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Mt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return bt}const St={};St[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(qi),Q(!1),gt(cc),ot(i.CULL_FACE),E(Vn);function ot(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Pt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ut(N,Mt){return u[N]!==Mt?(i.bindFramebuffer(N,Mt),u[N]=Mt,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Mt),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function It(N,Mt){let $=d,tt=!1;if(N){$=f.get(Mt),$===void 0&&($=[],f.set(Mt,$));const wt=N.textures;if($.length!==wt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Jt=wt.length;bt<Jt;bt++)$[bt]=i.COLOR_ATTACHMENT0+bt;$.length=wt.length,tt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,tt=!0);tt&&i.drawBuffers($)}function Gt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const Z={[ri]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};Z[od]=i.MIN,Z[cd]=i.MAX;const rt={[ld]:i.ZERO,[hd]:i.ONE,[dd]:i.SRC_COLOR,[Ia]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[md]:i.DST_COLOR,[fd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[gd]:i.ONE_MINUS_DST_COLOR,[pd]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[yd]:i.ONE_MINUS_CONSTANT_ALPHA};function E(N,Mt,$,tt,wt,bt,Jt,Se,Ue,ce){if(N===Vn){v===!0&&(Pt(i.BLEND),v=!1);return}if(v===!1&&(ot(i.BLEND),v=!0),N!==sd){if(N!==p||ce!==b){if((m!==ri||_!==ri)&&(i.blendEquation(i.FUNC_ADD),m=ri,_=ri),ce)switch(N){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,M=null,I=null,R=null,C.set(0,0,0),D=0,p=N,b=ce}return}wt=wt||Mt,bt=bt||$,Jt=Jt||tt,(Mt!==m||wt!==_)&&(i.blendEquationSeparate(Z[Mt],Z[wt]),m=Mt,_=wt),($!==S||tt!==M||bt!==I||Jt!==R)&&(i.blendFuncSeparate(rt[$],rt[tt],rt[bt],rt[Jt]),S=$,M=tt,I=bt,R=Jt),(Se.equals(C)===!1||Ue!==D)&&(i.blendColor(Se.r,Se.g,Se.b,Ue),C.copy(Se),D=Ue),p=N,b=!1}function pt(N,Mt){N.side===fn?Pt(i.CULL_FACE):ot(i.CULL_FACE);let $=N.side===Fe;Mt&&($=!$),Q($),N.blending===zi&&N.transparent===!1?E(Vn):E(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const tt=N.stencilWrite;o.setTest(tt),tt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),kt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){x!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),x=N)}function gt(N){N!==ed?(ot(i.CULL_FACE),N!==P&&(N===cc?i.cullFace(i.BACK):N===nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),P=N}function ct(N){N!==H&&(k&&i.lineWidth(N),H=N)}function kt(N,Mt,$){N?(ot(i.POLYGON_OFFSET_FILL),(B!==Mt||q!==$)&&(i.polygonOffset(Mt,$),B=Mt,q=$)):Pt(i.POLYGON_OFFSET_FILL)}function xt(N){N?ot(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function A(N){N===void 0&&(N=i.TEXTURE0+J-1),st!==N&&(i.activeTexture(N),st=N)}function y(N,Mt,$){$===void 0&&(st===null?$=i.TEXTURE0+J-1:$=st);let tt=ut[$];tt===void 0&&(tt={type:void 0,texture:void 0},ut[$]=tt),(tt.type!==N||tt.texture!==Mt)&&(st!==$&&(i.activeTexture($),st=$),i.bindTexture(N,Mt||St[N]),tt.type=N,tt.texture=Mt)}function G(){const N=ut[st];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(N){qt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),qt.copy(N))}function Rt(N){Y.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function ne(N,Mt){let $=l.get(Mt);$===void 0&&($=new WeakMap,l.set(Mt,$));let tt=$.get(N);tt===void 0&&(tt=i.getUniformBlockIndex(Mt,N.name),$.set(N,tt))}function Kt(N,Mt){const tt=l.get(Mt).get(N);c.get(Mt)!==tt&&(i.uniformBlockBinding(Mt,tt,N.__bindingPointIndex),c.set(Mt,tt))}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,ut={},u={},f=new WeakMap,d=[],g=null,v=!1,p=null,m=null,S=null,M=null,_=null,I=null,R=null,C=new Vt(0,0,0),D=0,b=!1,x=null,P=null,H=null,B=null,q=null,qt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Pt,bindFramebuffer:Ut,drawBuffers:It,useProgram:Gt,setBlending:E,setMaterial:pt,setFlipSided:Q,setCullFace:gt,setLineWidth:ct,setPolygonOffset:kt,setScissorTest:xt,activeTexture:A,bindTexture:y,unbindTexture:G,compressedTexImage2D:K,compressedTexImage3D:it,texImage2D:Tt,texImage3D:zt,updateUBOMapping:ne,uniformBlockBinding:Kt,texStorage2D:ee,texStorage3D:dt,texSubImage2D:j,texSubImage3D:Lt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Et,scissor:Wt,viewport:Rt,reset:ge}}function Yg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return d?new OffscreenCanvas(A,y):Er("canvas")}function v(A,y,G){let K=1;const it=xt(A);if((it.width>G||it.height>G)&&(K=G/Math.max(it.width,it.height)),K<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor(K*it.width),Lt=Math.floor(K*it.height);u===void 0&&(u=g(j,Lt));const _t=y?g(j,Lt):u;return _t.width=j,_t.height=Lt,_t.getContext("2d").drawImage(A,0,0,j,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+j+"x"+Lt+")."),_t}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),A;return A}function p(A){return A.generateMipmaps}function m(A){i.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(A,y,G,K,it=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=y;if(y===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),y===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),y===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),y===i.RGBA){const Lt=it?br:re.getTransfer(K);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Lt===de?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(A,y){let G;return A?y===null||y===hi||y===Ji?G=i.DEPTH24_STENCIL8:y===En?G=i.DEPTH32F_STENCIL8:y===Ss&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hi||y===Ji?G=i.DEPTH_COMPONENT24:y===En?G=i.DEPTH_COMPONENT32F:y===Ss&&(G=i.DEPTH_COMPONENT16),G}function I(A,y){return p(A)===!0||A.isFramebufferTexture&&A.minFilter!==ln&&A.minFilter!==mn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function R(A){const y=A.target;y.removeEventListener("dispose",R),D(y),y.isVideoTexture&&h.delete(y)}function C(A){const y=A.target;y.removeEventListener("dispose",C),x(y)}function D(A){const y=n.get(A);if(y.__webglInit===void 0)return;const G=A.source,K=f.get(G);if(K){const it=K[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(A),Object.keys(K).length===0&&f.delete(G)}n.remove(A)}function b(A){const y=n.get(A);i.deleteTexture(y.__webglTexture);const G=A.source,K=f.get(G);delete K[y.__cacheKey],a.memory.textures--}function x(A){const y=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(y.__webglFramebuffer[K]))for(let it=0;it<y.__webglFramebuffer[K].length;it++)i.deleteFramebuffer(y.__webglFramebuffer[K][it]);else i.deleteFramebuffer(y.__webglFramebuffer[K]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[K])}else{if(Array.isArray(y.__webglFramebuffer))for(let K=0;K<y.__webglFramebuffer.length;K++)i.deleteFramebuffer(y.__webglFramebuffer[K]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let K=0;K<y.__webglColorRenderbuffer.length;K++)y.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[K]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=A.textures;for(let K=0,it=G.length;K<it;K++){const j=n.get(G[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(G[K])}n.remove(A)}let P=0;function H(){P=0}function B(){const A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function q(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function J(A,y){const G=n.get(A);if(A.isVideoTexture&&ct(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,A,y);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function k(A,y){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Y(G,A,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function X(A,y){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Y(G,A,y);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function z(A,y){const G=n.get(A);if(A.version>0&&G.__version!==A.version){at(G,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}const st={[Xn]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},ut={[ln]:i.NEAREST,[Pd]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Wr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},ft={[Ud]:i.NEVER,[zd]:i.ALWAYS,[Nd]:i.LESS,[nh]:i.LEQUAL,[Od]:i.EQUAL,[kd]:i.GEQUAL,[Fd]:i.GREATER,[Bd]:i.NOTEQUAL};function Dt(A,y){if(y.type===En&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===mn||y.magFilter===Wr||y.magFilter===Os||y.magFilter===li||y.minFilter===mn||y.minFilter===Wr||y.minFilter===Os||y.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,st[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,st[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,st[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ut[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ut[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ft[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ln||y.minFilter!==Os&&y.minFilter!==li||y.type===En&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function qt(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",R));const K=y.source;let it=f.get(K);it===void 0&&(it={},f.set(K,it));const j=q(y);if(j!==A.__cacheKey){it[j]===void 0&&(it[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),it[j].usedTimes++;const Lt=it[A.__cacheKey];Lt!==void 0&&(it[A.__cacheKey].usedTimes--,Lt.usedTimes===0&&b(y)),A.__cacheKey=j,A.__webglTexture=it[j].texture}return G}function Y(A,y,G){let K=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(K=i.TEXTURE_3D);const it=qt(A,y),j=y.source;e.bindTexture(K,A.__webglTexture,i.TEXTURE0+G);const Lt=n.get(j);if(j.version!==Lt.__version||it===!0){e.activeTexture(i.TEXTURE0+G);const _t=re.getPrimaries(re.workingColorSpace),Et=y.colorSpace===zn?null:re.getPrimaries(y.colorSpace),ee=y.colorSpace===zn||_t===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let dt=v(y.image,!1,s.maxTextureSize);dt=kt(y,dt);const Tt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type);let Wt=M(y.internalFormat,Tt,zt,y.colorSpace,y.isVideoTexture);Dt(K,y);let Rt;const ne=y.mipmaps,Kt=y.isVideoTexture!==!0,ge=Lt.__version===void 0||it===!0,N=j.dataReady,Mt=I(y,dt);if(y.isDepthTexture)Wt=_(y.format===Zi,y.type),ge&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Wt,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Wt,dt.width,dt.height,0,Tt,zt,null));else if(y.isDataTexture)if(ne.length>0){Kt&&ge&&e.texStorage2D(i.TEXTURE_2D,Mt,Wt,ne[0].width,ne[0].height);for(let $=0,tt=ne.length;$<tt;$++)Rt=ne[$],Kt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Tt,zt,Rt.data):e.texImage2D(i.TEXTURE_2D,$,Wt,Rt.width,Rt.height,0,Tt,zt,Rt.data);y.generateMipmaps=!1}else Kt?(ge&&e.texStorage2D(i.TEXTURE_2D,Mt,Wt,dt.width,dt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt.width,dt.height,Tt,zt,dt.data)):e.texImage2D(i.TEXTURE_2D,0,Wt,dt.width,dt.height,0,Tt,zt,dt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Kt&&ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Wt,ne[0].width,ne[0].height,dt.depth);for(let $=0,tt=ne.length;$<tt;$++)if(Rt=ne[$],y.format!==cn)if(Tt!==null)if(Kt){if(N)if(y.layerUpdates.size>0){const wt=$c(Rt.width,Rt.height,y.format,y.type);for(const bt of y.layerUpdates){const Jt=Rt.data.subarray(bt*wt/Rt.data.BYTES_PER_ELEMENT,(bt+1)*wt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,bt,Rt.width,Rt.height,1,Tt,Jt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Rt.width,Rt.height,dt.depth,Tt,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Wt,Rt.width,Rt.height,dt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Rt.width,Rt.height,dt.depth,Tt,zt,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Wt,Rt.width,Rt.height,dt.depth,0,Tt,zt,Rt.data)}else{Kt&&ge&&e.texStorage2D(i.TEXTURE_2D,Mt,Wt,ne[0].width,ne[0].height);for(let $=0,tt=ne.length;$<tt;$++)Rt=ne[$],y.format!==cn?Tt!==null?Kt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Tt,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Wt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Rt.width,Rt.height,Tt,zt,Rt.data):e.texImage2D(i.TEXTURE_2D,$,Wt,Rt.width,Rt.height,0,Tt,zt,Rt.data)}else if(y.isDataArrayTexture)if(Kt){if(ge&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Wt,dt.width,dt.height,dt.depth),N)if(y.layerUpdates.size>0){const $=$c(dt.width,dt.height,y.format,y.type);for(const tt of y.layerUpdates){const wt=dt.data.subarray(tt*$/dt.data.BYTES_PER_ELEMENT,(tt+1)*$/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,dt.width,dt.height,1,Tt,zt,wt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Tt,zt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Wt,dt.width,dt.height,dt.depth,0,Tt,zt,dt.data);else if(y.isData3DTexture)Kt?(ge&&e.texStorage3D(i.TEXTURE_3D,Mt,Wt,dt.width,dt.height,dt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Tt,zt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Wt,dt.width,dt.height,dt.depth,0,Tt,zt,dt.data);else if(y.isFramebufferTexture){if(ge)if(Kt)e.texStorage2D(i.TEXTURE_2D,Mt,Wt,dt.width,dt.height);else{let $=dt.width,tt=dt.height;for(let wt=0;wt<Mt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Wt,$,tt,0,Tt,zt,null),$>>=1,tt>>=1}}else if(ne.length>0){if(Kt&&ge){const $=xt(ne[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Wt,$.width,$.height)}for(let $=0,tt=ne.length;$<tt;$++)Rt=ne[$],Kt?N&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Tt,zt,Rt):e.texImage2D(i.TEXTURE_2D,$,Wt,Tt,zt,Rt);y.generateMipmaps=!1}else if(Kt){if(ge){const $=xt(dt);e.texStorage2D(i.TEXTURE_2D,Mt,Wt,$.width,$.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,zt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Wt,Tt,zt,dt);p(y)&&m(K),Lt.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function at(A,y,G){if(y.image.length!==6)return;const K=qt(A,y),it=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);const j=n.get(it);if(it.version!==j.__version||K===!0){e.activeTexture(i.TEXTURE0+G);const Lt=re.getPrimaries(re.workingColorSpace),_t=y.colorSpace===zn?null:re.getPrimaries(y.colorSpace),Et=y.colorSpace===zn||Lt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const ee=y.isCompressedTexture||y.image[0].isCompressedTexture,dt=y.image[0]&&y.image[0].isDataTexture,Tt=[];for(let tt=0;tt<6;tt++)!ee&&!dt?Tt[tt]=v(y.image[tt],!0,s.maxCubemapSize):Tt[tt]=dt?y.image[tt].image:y.image[tt],Tt[tt]=kt(y,Tt[tt]);const zt=Tt[0],Wt=r.convert(y.format,y.colorSpace),Rt=r.convert(y.type),ne=M(y.internalFormat,Wt,Rt,y.colorSpace),Kt=y.isVideoTexture!==!0,ge=j.__version===void 0||K===!0,N=it.dataReady;let Mt=I(y,zt);Dt(i.TEXTURE_CUBE_MAP,y);let $;if(ee){Kt&&ge&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,ne,zt.width,zt.height);for(let tt=0;tt<6;tt++){$=Tt[tt].mipmaps;for(let wt=0;wt<$.length;wt++){const bt=$[wt];y.format!==cn?Wt!==null?Kt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,bt.width,bt.height,Wt,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,ne,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,0,0,bt.width,bt.height,Wt,Rt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt,ne,bt.width,bt.height,0,Wt,Rt,bt.data)}}}else{if($=y.mipmaps,Kt&&ge){$.length>0&&Mt++;const tt=xt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,ne,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(dt){Kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Tt[tt].width,Tt[tt].height,Wt,Rt,Tt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Tt[tt].width,Tt[tt].height,0,Wt,Rt,Tt[tt].data);for(let wt=0;wt<$.length;wt++){const Jt=$[wt].image[tt].image;Kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,Jt.width,Jt.height,Wt,Rt,Jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,ne,Jt.width,Jt.height,0,Wt,Rt,Jt.data)}}else{Kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Wt,Rt,Tt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Wt,Rt,Tt[tt]);for(let wt=0;wt<$.length;wt++){const bt=$[wt];Kt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,0,0,Wt,Rt,bt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,wt+1,ne,Wt,Rt,bt.image[tt])}}}p(y)&&m(i.TEXTURE_CUBE_MAP),j.__version=it.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function St(A,y,G,K,it,j){const Lt=r.convert(G.format,G.colorSpace),_t=r.convert(G.type),Et=M(G.internalFormat,Lt,_t,G.colorSpace),ee=n.get(y),dt=n.get(G);if(dt.__renderTarget=y,!ee.__hasExternalTextures){const Tt=Math.max(1,y.width>>j),zt=Math.max(1,y.height>>j);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,j,Et,Tt,zt,y.depth,0,Lt,_t,null):e.texImage2D(it,j,Et,Tt,zt,0,Lt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),gt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,it,dt.__webglTexture,0,Q(y)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,it,dt.__webglTexture,j),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(A,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){const K=y.depthTexture,it=K&&K.isDepthTexture?K.type:null,j=_(y.stencilBuffer,it),Lt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=Q(y);gt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,j,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,j,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,j,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,A)}else{const K=y.textures;for(let it=0;it<K.length;it++){const j=K[it],Lt=r.convert(j.format,j.colorSpace),_t=r.convert(j.type),Et=M(j.internalFormat,Lt,_t,j.colorSpace),ee=Q(y);G&&gt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Et,y.width,y.height):gt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Et,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Et,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(y.depthTexture);K.__renderTarget=y,(!K.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);const it=K.__webglTexture,j=Q(y);if(y.depthTexture.format===Gi)gt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(y.depthTexture.format===Zi)gt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ut(A){const y=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const K=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),K){const it=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,K.removeEventListener("dispose",it)};K.addEventListener("dispose",it),y.__depthDisposeCallback=it}y.__boundDepthTexture=K}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Pt(y.__webglFramebuffer,A)}else if(G){y.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[K]),y.__webglDepthbuffer[K]===void 0)y.__webglDepthbuffer[K]=i.createRenderbuffer(),ot(y.__webglDepthbuffer[K],A,!1);else{const it=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,j)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ot(y.__webglDepthbuffer,A,!1);else{const K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,it)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(A,y,G){const K=n.get(A);y!==void 0&&St(K.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ut(A)}function Gt(A){const y=A.texture,G=n.get(A),K=n.get(y);A.addEventListener("dispose",C);const it=A.textures,j=A.isWebGLCubeRenderTarget===!0,Lt=it.length>1;if(Lt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=y.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[_t]=[];for(let Et=0;Et<y.mipmaps.length;Et++)G.__webglFramebuffer[_t][Et]=i.createFramebuffer()}else G.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let _t=0;_t<y.mipmaps.length;_t++)G.__webglFramebuffer[_t]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let _t=0,Et=it.length;_t<Et;_t++){const ee=n.get(it[_t]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&gt(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _t=0;_t<it.length;_t++){const Et=it[_t];G.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[_t]);const ee=r.convert(Et.format,Et.colorSpace),dt=r.convert(Et.type),Tt=M(Et.internalFormat,ee,dt,Et.colorSpace,A.isXRRenderTarget===!0),zt=Q(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Tt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,G.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,y);for(let _t=0;_t<6;_t++)if(y.mipmaps&&y.mipmaps.length>0)for(let Et=0;Et<y.mipmaps.length;Et++)St(G.__webglFramebuffer[_t][Et],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Et);else St(G.__webglFramebuffer[_t],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);p(y)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let _t=0,Et=it.length;_t<Et;_t++){const ee=it[_t],dt=n.get(ee);e.bindTexture(i.TEXTURE_2D,dt.__webglTexture),Dt(i.TEXTURE_2D,ee),St(G.__webglFramebuffer,A,ee,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),p(ee)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_t=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,K.__webglTexture),Dt(_t,y),y.mipmaps&&y.mipmaps.length>0)for(let Et=0;Et<y.mipmaps.length;Et++)St(G.__webglFramebuffer[Et],A,y,i.COLOR_ATTACHMENT0,_t,Et);else St(G.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,_t,0);p(y)&&m(_t),e.unbindTexture()}A.depthBuffer&&Ut(A)}function Z(A){const y=A.textures;for(let G=0,K=y.length;G<K;G++){const it=y[G];if(p(it)){const j=S(A),Lt=n.get(it).__webglTexture;e.bindTexture(j,Lt),m(j),e.unbindTexture()}}}const rt=[],E=[];function pt(A){if(A.samples>0){if(gt(A)===!1){const y=A.textures,G=A.width,K=A.height;let it=i.COLOR_BUFFER_BIT;const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(A),_t=y.length>1;if(_t)for(let Et=0;Et<y.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Et=0;Et<y.length;Et++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Et]);const ee=n.get(y[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,it,i.NEAREST),c===!0&&(rt.length=0,E.length=0,rt.push(i.COLOR_ATTACHMENT0+Et),A.depthBuffer&&A.resolveDepthBuffer===!1&&(rt.push(j),E.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Et=0;Et<y.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Et]);const ee=n.get(y[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Q(A){return Math.min(s.maxSamples,A.samples)}function gt(A){const y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ct(A){const y=a.render.frame;h.get(A)!==y&&(h.set(A,y),A.update())}function kt(A,y){const G=A.colorSpace,K=A.format,it=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Ki&&G!==zn&&(re.getTransfer(G)===de?(K!==cn||it!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function xt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=J,this.setTexture2DArray=k,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=It,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=St,this.useMultisampledRTT=gt}function Jg(i,t){function e(n,s=zn){let r;const a=re.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Do)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.BYTE;if(n===$l)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===Io)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===Cs)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===Zl)return i.RGB;if(n===cn)return i.RGBA;if(n===Kl)return i.LUMINANCE;if(n===jl)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===No)return i.RED_INTEGER;if(n===th)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===mr||n===gr||n===vr||n===_r)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===$a)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Ja||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Ja)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo||n===ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===to)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===no)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===io)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lo)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ho)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===uo||n===fo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xr)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===po||n===mo||n===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Zg={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`;class Qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $n({vertexShader:Kg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new T(new ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tv extends ts{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const v=new Qg,p=e.getContextAttributes();let m=null,S=null;const M=[],_=[],I=new ht;let R=null;const C=new We;C.viewport=new fe;const D=new We;D.viewport=new fe;const b=[C,D],x=new yf;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let at=M[Y];return at===void 0&&(at=new wa,M[Y]=at),at.getTargetRaySpace()},this.getControllerGrip=function(Y){let at=M[Y];return at===void 0&&(at=new wa,M[Y]=at),at.getGripSpace()},this.getHand=function(Y){let at=M[Y];return at===void 0&&(at=new wa,M[Y]=at),at.getHandSpace()};function B(Y){const at=_.indexOf(Y.inputSource);if(at===-1)return;const St=M[at];St!==void 0&&(St.update(Y.inputSource,Y.frame,l||a),St.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<M.length;Y++){const at=_[Y];at!==null&&(_[Y]=null,M[Y].disconnect(at))}P=null,H=null,v.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,S=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",q),s.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let St=null,ot=null,Pt=null;p.depth&&(Pt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=p.stencil?Zi:Gi,ot=p.stencil?Ji:hi);const Ut={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new di(f.textureWidth,f.textureHeight,{format:cn,type:Cn,depthTexture:new _h(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const St={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new di(d.framebufferWidth,d.framebufferHeight,{format:cn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(Y){for(let at=0;at<Y.removed.length;at++){const St=Y.removed[at],ot=_.indexOf(St);ot>=0&&(_[ot]=null,M[ot].disconnect(St))}for(let at=0;at<Y.added.length;at++){const St=Y.added[at];let ot=_.indexOf(St);if(ot===-1){for(let Ut=0;Ut<M.length;Ut++)if(Ut>=_.length){_.push(St),ot=Ut;break}else if(_[Ut]===null){_[Ut]=St,ot=Ut;break}if(ot===-1)break}const Pt=M[ot];Pt&&Pt.connect(St)}}const k=new U,X=new U;function z(Y,at,St){k.setFromMatrixPosition(at.matrixWorld),X.setFromMatrixPosition(St.matrixWorld);const ot=k.distanceTo(X),Pt=at.projectionMatrix.elements,Ut=St.projectionMatrix.elements,It=Pt[14]/(Pt[10]-1),Gt=Pt[14]/(Pt[10]+1),Z=(Pt[9]+1)/Pt[5],rt=(Pt[9]-1)/Pt[5],E=(Pt[8]-1)/Pt[0],pt=(Ut[8]+1)/Ut[0],Q=It*E,gt=It*pt,ct=ot/(-E+pt),kt=ct*-E;if(at.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(kt),Y.translateZ(ct),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Pt[10]===-1)Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const xt=It+ct,A=Gt+ct,y=Q-kt,G=gt+(ot-kt),K=Z*Gt/A*xt,it=rt*Gt/A*xt;Y.projectionMatrix.makePerspective(y,G,K,it,xt,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function st(Y,at){at===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(at.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let at=Y.near,St=Y.far;v.texture!==null&&(v.depthNear>0&&(at=v.depthNear),v.depthFar>0&&(St=v.depthFar)),x.near=D.near=C.near=at,x.far=D.far=C.far=St,(P!==x.near||H!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,H=x.far),C.layers.mask=Y.layers.mask|2,D.layers.mask=Y.layers.mask|4,x.layers.mask=C.layers.mask|D.layers.mask;const ot=Y.parent,Pt=x.cameras;st(x,ot);for(let Ut=0;Ut<Pt.length;Ut++)st(Pt[Ut],ot);Pt.length===2?z(x,C,D):x.projectionMatrix.copy(C.projectionMatrix),ut(Y,x,ot)};function ut(Y,at,St){St===null?Y.matrix.copy(at.matrixWorld):(Y.matrix.copy(St.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(at.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(at.projectionMatrix),Y.projectionMatrixInverse.copy(at.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ji*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let ft=null;function Dt(Y,at){if(h=at.getViewerPose(l||a),g=at,h!==null){const St=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let ot=!1;St.length!==x.cameras.length&&(x.cameras.length=0,ot=!0);for(let Ut=0;Ut<St.length;Ut++){const It=St[Ut];let Gt=null;if(d!==null)Gt=d.getViewport(It);else{const rt=u.getViewSubImage(f,It);Gt=rt.viewport,Ut===0&&(t.setRenderTargetTextures(S,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(S))}let Z=b[Ut];Z===void 0&&(Z=new We,Z.layers.enable(Ut),Z.viewport=new fe,b[Ut]=Z),Z.matrix.fromArray(It.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(It.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Ut===0&&(x.matrix.copy(Z.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),ot===!0&&x.cameras.push(Z)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const Ut=u.getDepthInformation(St[0]);Ut&&Ut.isValid&&Ut.texture&&v.init(t,Ut,s.renderState)}}for(let St=0;St<M.length;St++){const ot=_[St],Pt=M[St];ot!==null&&Pt!==void 0&&Pt.update(ot,at,l||a)}ft&&ft(Y,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),g=null}const qt=new Rh;qt.setAnimationLoop(Dt),this.setAnimationLoop=function(Y){ft=Y},this.dispose=function(){}}}const ei=new hn,ev=new me;function nv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,hh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,S,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Fe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Fe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=t.get(m),M=S.envMap,_=S.envMapRotation;M&&(p.envMap.value=M,ei.copy(_),ei.x*=-1,ei.y*=-1,ei.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),p.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(ei)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,S,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Fe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const S=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){const _=M.program;n.uniformBlockBinding(S,_)}function l(S,M){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",p));const I=M.program;n.updateUBOMapping(S,I);const R=t.render.frame;r[S.id]!==R&&(f(S),r[S.id]=R)}function h(S){const M=u();S.__bindingPointIndex=M;const _=i.createBuffer(),I=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const M=s[S.id],_=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,C=_.length;R<C;R++){const D=Array.isArray(_[R])?_[R]:[_[R]];for(let b=0,x=D.length;b<x;b++){const P=D[b];if(d(P,R,b,I)===!0){const H=P.__offset,B=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let J=0;J<B.length;J++){const k=B[J],X=v(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,H+q,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,q),q+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,M,_,I){const R=S.value,C=M+"_"+_;if(I[C]===void 0)return typeof R=="number"||typeof R=="boolean"?I[C]=R:I[C]=R.clone(),!0;{const D=I[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return I[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(S){const M=S.uniforms;let _=0;const I=16;for(let C=0,D=M.length;C<D;C++){const b=Array.isArray(M[C])?M[C]:[M[C]];for(let x=0,P=b.length;x<P;x++){const H=b[x],B=Array.isArray(H.value)?H.value:[H.value];for(let q=0,J=B.length;q<J;q++){const k=B[q],X=v(k),z=_%I,st=z%X.boundary,ut=z+st;_+=st,ut!==0&&I-ut<X.storage&&(_+=I-ut),H.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=_,_+=X.storage}}}const R=_%I;return R>0&&(_+=I-R),S.__size=_,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function p(S){const M=S.target;M.removeEventListener("dispose",p);const _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}class sv{constructor(t={}){const{canvas:e=iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,m=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pe,this.toneMapping=Wn,this.toneMappingExposure=1;const _=this;let I=!1,R=0,C=0,D=null,b=-1,x=null;const P=new fe,H=new fe;let B=null;const q=new Vt(0);let J=0,k=e.width,X=e.height,z=1,st=null,ut=null;const ft=new fe(0,0,k,X),Dt=new fe(0,0,k,X);let qt=!1;const Y=new Go;let at=!1,St=!1;this.transmissionResolutionScale=1;const ot=new me,Pt=new me,Ut=new U,It=new fe,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function rt(){return D===null?z:1}let E=n;function pt(w,O){return e.getContext(w,O)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Po}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),E===null){const O="webgl2";if(E=pt(O,w),E===null)throw pt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,gt,ct,kt,xt,A,y,G,K,it,j,Lt,_t,Et,ee,dt,Tt,zt,Wt,Rt,ne,Kt,ge,N;function Mt(){Q=new f0(E),Q.init(),Kt=new Jg(E,Q),gt=new o0(E,Q,t,Kt),ct=new $g(E,Q),gt.reverseDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),kt=new g0(E),xt=new Ug,A=new Yg(E,Q,ct,xt,gt,Kt,kt),y=new l0(_),G=new u0(_),K=new bf(E),ge=new r0(E,K),it=new p0(E,K,kt,ge),j=new _0(E,it,K,kt),Wt=new v0(E,gt,A),dt=new c0(xt),Lt=new Dg(_,y,G,Q,gt,ge,dt),_t=new nv(_,xt),Et=new Og,ee=new Hg(Q),zt=new s0(_,y,G,ct,j,d,c),Tt=new Xg(_,j,gt),N=new iv(E,kt,gt,ct),Rt=new a0(E,Q,kt),ne=new m0(E,Q,kt),kt.programs=Lt.programs,_.capabilities=gt,_.extensions=Q,_.properties=xt,_.renderLists=Et,_.shadowMap=Tt,_.state=ct,_.info=kt}Mt();const $=new tv(_,E);this.xr=$,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(w){w!==void 0&&(z=w,this.setSize(k,X,!1))},this.getSize=function(w){return w.set(k,X)},this.setSize=function(w,O,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,X=O,e.width=Math.floor(w*z),e.height=Math.floor(O*z),V===!0&&(e.style.width=w+"px",e.style.height=O+"px"),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(k*z,X*z).floor()},this.setDrawingBufferSize=function(w,O,V){k=w,X=O,z=V,e.width=Math.floor(w*V),e.height=Math.floor(O*V),this.setViewport(0,0,w,O)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ft)},this.setViewport=function(w,O,V,W){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,O,V,W),ct.viewport(P.copy(ft).multiplyScalar(z).round())},this.getScissor=function(w){return w.copy(Dt)},this.setScissor=function(w,O,V,W){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,O,V,W),ct.scissor(H.copy(Dt).multiplyScalar(z).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(w){ct.setScissorTest(qt=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(w=!0,O=!0,V=!0){let W=0;if(w){let F=!1;if(D!==null){const lt=D.texture.format;F=lt===Fo||lt===Oo||lt===No}if(F){const lt=D.texture.type,yt=lt===Cn||lt===hi||lt===Ss||lt===Ji||lt===Do||lt===Uo,At=zt.getClearColor(),Ct=zt.getClearAlpha(),Xt=At.r,$t=At.g,Ot=At.b;yt?(g[0]=Xt,g[1]=$t,g[2]=Ot,g[3]=Ct,E.clearBufferuiv(E.COLOR,0,g)):(v[0]=Xt,v[1]=$t,v[2]=Ot,v[3]=Ct,E.clearBufferiv(E.COLOR,0,v))}else W|=E.COLOR_BUFFER_BIT}O&&(W|=E.DEPTH_BUFFER_BIT),V&&(W|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),zt.dispose(),Et.dispose(),ee.dispose(),xt.dispose(),y.dispose(),G.dispose(),j.dispose(),ge.dispose(),N.dispose(),Lt.dispose(),$.dispose(),$.removeEventListener("sessionstart",ec),$.removeEventListener("sessionend",nc),Yn.stop()};function tt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const w=kt.autoReset,O=Tt.enabled,V=Tt.autoUpdate,W=Tt.needsUpdate,F=Tt.type;Mt(),kt.autoReset=w,Tt.enabled=O,Tt.autoUpdate=V,Tt.needsUpdate=W,Tt.type=F}function bt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Jt(w){const O=w.target;O.removeEventListener("dispose",Jt),Se(O)}function Se(w){Ue(w),xt.remove(w)}function Ue(w){const O=xt.get(w).programs;O!==void 0&&(O.forEach(function(V){Lt.releaseProgram(V)}),w.isShaderMaterial&&Lt.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,V,W,F,lt){O===null&&(O=Gt);const yt=F.isMesh&&F.matrixWorld.determinant()<0,At=$h(w,O,V,W,F);ct.setMaterial(W,yt);let Ct=V.index,Xt=1;if(W.wireframe===!0){if(Ct=it.getWireframeAttribute(V),Ct===void 0)return;Xt=2}const $t=V.drawRange,Ot=V.attributes.position;let ie=$t.start*Xt,ae=($t.start+$t.count)*Xt;lt!==null&&(ie=Math.max(ie,lt.start*Xt),ae=Math.min(ae,(lt.start+lt.count)*Xt)),Ct!==null?(ie=Math.max(ie,0),ae=Math.min(ae,Ct.count)):Ot!=null&&(ie=Math.max(ie,0),ae=Math.min(ae,Ot.count));const we=ae-ie;if(we<0||we===1/0)return;ge.setup(F,W,At,V,Ct);let be,se=Rt;if(Ct!==null&&(be=K.get(Ct),se=ne,se.setIndex(be)),F.isMesh)W.wireframe===!0?(ct.setLineWidth(W.wireframeLinewidth*rt()),se.setMode(E.LINES)):se.setMode(E.TRIANGLES);else if(F.isLine){let Ft=W.linewidth;Ft===void 0&&(Ft=1),ct.setLineWidth(Ft*rt()),F.isLineSegments?se.setMode(E.LINES):F.isLineLoop?se.setMode(E.LINE_LOOP):se.setMode(E.LINE_STRIP)}else F.isPoints?se.setMode(E.POINTS):F.isSprite&&se.setMode(E.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)se.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))se.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ft=F._multiDrawStarts,Le=F._multiDrawCounts,oe=F._multiDrawCount,nn=Ct?K.get(Ct).bytesPerElement:1,mi=xt.get(W).currentProgram.getUniforms();for(let Xe=0;Xe<oe;Xe++)mi.setValue(E,"_gl_DrawID",Xe),se.render(Ft[Xe]/nn,Le[Xe])}else if(F.isInstancedMesh)se.renderInstances(ie,we,F.count);else if(V.isInstancedBufferGeometry){const Ft=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Le=Math.min(V.instanceCount,Ft);se.renderInstances(ie,we,Le)}else se.render(ie,we)};function ce(w,O,V){w.transparent===!0&&w.side===fn&&w.forceSinglePass===!1?(w.side=Fe,w.needsUpdate=!0,Ns(w,O,V),w.side=qn,w.needsUpdate=!0,Ns(w,O,V),w.side=fn):Ns(w,O,V)}this.compile=function(w,O,V=null){V===null&&(V=w),m=ee.get(V),m.init(O),M.push(m),V.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),w!==V&&w.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const W=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const lt=F.material;if(lt)if(Array.isArray(lt))for(let yt=0;yt<lt.length;yt++){const At=lt[yt];ce(At,V,F),W.add(At)}else ce(lt,V,F),W.add(lt)}),M.pop(),m=null,W},this.compileAsync=function(w,O,V=null){const W=this.compile(w,O,V);return new Promise(F=>{function lt(){if(W.forEach(function(yt){xt.get(yt).currentProgram.isReady()&&W.delete(yt)}),W.size===0){F(w);return}setTimeout(lt,10)}Q.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let en=null;function _n(w){en&&en(w)}function ec(){Yn.stop()}function nc(){Yn.start()}const Yn=new Rh;Yn.setAnimationLoop(_n),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(w){en=w,$.setAnimationLoop(w),w===null?Yn.stop():Yn.start()},$.addEventListener("sessionstart",ec),$.addEventListener("sessionend",nc),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,O,D),m=ee.get(w,M.length),m.init(O),M.push(m),Pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Y.setFromProjectionMatrix(Pt),St=this.localClippingEnabled,at=dt.init(this.clippingPlanes,St),p=Et.get(w,S.length),p.init(),S.push(p),$.enabled===!0&&$.isPresenting===!0){const lt=_.xr.getDepthSensingMesh();lt!==null&&Hr(lt,O,-1/0,_.sortObjects)}Hr(w,O,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(st,ut),Z=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Z&&zt.addToRenderList(p,w),this.info.render.frame++,at===!0&&dt.beginShadows();const V=m.state.shadowsArray;Tt.render(V,w,O),at===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=p.opaque,F=p.transmissive;if(m.setupLights(),O.isArrayCamera){const lt=O.cameras;if(F.length>0)for(let yt=0,At=lt.length;yt<At;yt++){const Ct=lt[yt];sc(W,F,w,Ct)}Z&&zt.render(w);for(let yt=0,At=lt.length;yt<At;yt++){const Ct=lt[yt];ic(p,w,Ct,Ct.viewport)}}else F.length>0&&sc(W,F,w,O),Z&&zt.render(w),ic(p,w,O);D!==null&&C===0&&(A.updateMultisampleRenderTarget(D),A.updateRenderTargetMipmap(D)),w.isScene===!0&&w.onAfterRender(_,w,O),ge.resetDefaultState(),b=-1,x=null,M.pop(),M.length>0?(m=M[M.length-1],at===!0&&dt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,S.pop(),S.length>0?p=S[S.length-1]:p=null};function Hr(w,O,V,W){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){W&&It.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pt);const yt=j.update(w),At=w.material;At.visible&&p.push(w,yt,At,V,It.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){const yt=j.update(w),At=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),It.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),It.copy(yt.boundingSphere.center)),It.applyMatrix4(w.matrixWorld).applyMatrix4(Pt)),Array.isArray(At)){const Ct=yt.groups;for(let Xt=0,$t=Ct.length;Xt<$t;Xt++){const Ot=Ct[Xt],ie=At[Ot.materialIndex];ie&&ie.visible&&p.push(w,yt,ie,V,It.z,Ot)}}else At.visible&&p.push(w,yt,At,V,It.z,null)}}const lt=w.children;for(let yt=0,At=lt.length;yt<At;yt++)Hr(lt[yt],O,V,W)}function ic(w,O,V,W){const F=w.opaque,lt=w.transmissive,yt=w.transparent;m.setupLightsView(V),at===!0&&dt.setGlobalState(_.clippingPlanes,V),W&&ct.viewport(P.copy(W)),F.length>0&&Us(F,O,V),lt.length>0&&Us(lt,O,V),yt.length>0&&Us(yt,O,V),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function sc(w,O,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new di(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Cs:Cn,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const lt=m.state.transmissionRenderTarget[W.id],yt=W.viewport||P;lt.setSize(yt.z*_.transmissionResolutionScale,yt.w*_.transmissionResolutionScale);const At=_.getRenderTarget();_.setRenderTarget(lt),_.getClearColor(q),J=_.getClearAlpha(),J<1&&_.setClearColor(16777215,.5),_.clear(),Z&&zt.render(V);const Ct=_.toneMapping;_.toneMapping=Wn;const Xt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),at===!0&&dt.setGlobalState(_.clippingPlanes,W),Us(w,V,W),A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Ot=0,ie=O.length;Ot<ie;Ot++){const ae=O[Ot],we=ae.object,be=ae.geometry,se=ae.material,Ft=ae.group;if(se.side===fn&&we.layers.test(W.layers)){const Le=se.side;se.side=Fe,se.needsUpdate=!0,rc(we,V,W,be,se,Ft),se.side=Le,se.needsUpdate=!0,$t=!0}}$t===!0&&(A.updateMultisampleRenderTarget(lt),A.updateRenderTargetMipmap(lt))}_.setRenderTarget(At),_.setClearColor(q,J),Xt!==void 0&&(W.viewport=Xt),_.toneMapping=Ct}function Us(w,O,V){const W=O.isScene===!0?O.overrideMaterial:null;for(let F=0,lt=w.length;F<lt;F++){const yt=w[F],At=yt.object,Ct=yt.geometry,Xt=W===null?yt.material:W,$t=yt.group;At.layers.test(V.layers)&&rc(At,O,V,Ct,Xt,$t)}}function rc(w,O,V,W,F,lt){w.onBeforeRender(_,O,V,W,F,lt),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(_,O,V,W,w,lt),F.transparent===!0&&F.side===fn&&F.forceSinglePass===!1?(F.side=Fe,F.needsUpdate=!0,_.renderBufferDirect(V,O,W,F,w,lt),F.side=qn,F.needsUpdate=!0,_.renderBufferDirect(V,O,W,F,w,lt),F.side=fn):_.renderBufferDirect(V,O,W,F,w,lt),w.onAfterRender(_,O,V,W,F,lt)}function Ns(w,O,V){O.isScene!==!0&&(O=Gt);const W=xt.get(w),F=m.state.lights,lt=m.state.shadowsArray,yt=F.state.version,At=Lt.getParameters(w,F.state,lt,O,V),Ct=Lt.getProgramCacheKey(At);let Xt=W.programs;W.environment=w.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(w.isMeshStandardMaterial?G:y).get(w.envMap||W.environment),W.envMapRotation=W.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,Xt===void 0&&(w.addEventListener("dispose",Jt),Xt=new Map,W.programs=Xt);let $t=Xt.get(Ct);if($t!==void 0){if(W.currentProgram===$t&&W.lightsStateVersion===yt)return oc(w,At),$t}else At.uniforms=Lt.getUniforms(w),w.onBeforeCompile(At,_),$t=Lt.acquireProgram(At,Ct),Xt.set(Ct,$t),W.uniforms=At.uniforms;const Ot=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=dt.uniform),oc(w,At),W.needsLights=Jh(w),W.lightsStateVersion=yt,W.needsLights&&(Ot.ambientLightColor.value=F.state.ambient,Ot.lightProbe.value=F.state.probe,Ot.directionalLights.value=F.state.directional,Ot.directionalLightShadows.value=F.state.directionalShadow,Ot.spotLights.value=F.state.spot,Ot.spotLightShadows.value=F.state.spotShadow,Ot.rectAreaLights.value=F.state.rectArea,Ot.ltc_1.value=F.state.rectAreaLTC1,Ot.ltc_2.value=F.state.rectAreaLTC2,Ot.pointLights.value=F.state.point,Ot.pointLightShadows.value=F.state.pointShadow,Ot.hemisphereLights.value=F.state.hemi,Ot.directionalShadowMap.value=F.state.directionalShadowMap,Ot.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ot.spotShadowMap.value=F.state.spotShadowMap,Ot.spotLightMatrix.value=F.state.spotLightMatrix,Ot.spotLightMap.value=F.state.spotLightMap,Ot.pointShadowMap.value=F.state.pointShadowMap,Ot.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=$t,W.uniformsList=null,$t}function ac(w){if(w.uniformsList===null){const O=w.currentProgram.getUniforms();w.uniformsList=Mr.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function oc(w,O){const V=xt.get(w);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function $h(w,O,V,W,F){O.isScene!==!0&&(O=Gt),A.resetTextureUnits();const lt=O.fog,yt=W.isMeshStandardMaterial?O.environment:null,At=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ki,Ct=(W.isMeshStandardMaterial?G:y).get(W.envMap||yt),Xt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,$t=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!V.morphAttributes.position,ie=!!V.morphAttributes.normal,ae=!!V.morphAttributes.color;let we=Wn;W.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(we=_.toneMapping);const be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,se=be!==void 0?be.length:0,Ft=xt.get(W),Le=m.state.lights;if(at===!0&&(St===!0||w!==x)){const Be=w===x&&W.id===b;dt.setState(W,w,Be)}let oe=!1;W.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Le.state.version||Ft.outputColorSpace!==At||F.isBatchedMesh&&Ft.batching===!1||!F.isBatchedMesh&&Ft.batching===!0||F.isBatchedMesh&&Ft.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ft.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ft.instancing===!1||!F.isInstancedMesh&&Ft.instancing===!0||F.isSkinnedMesh&&Ft.skinning===!1||!F.isSkinnedMesh&&Ft.skinning===!0||F.isInstancedMesh&&Ft.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ft.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ft.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ft.instancingMorph===!1&&F.morphTexture!==null||Ft.envMap!==Ct||W.fog===!0&&Ft.fog!==lt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==dt.numPlanes||Ft.numIntersection!==dt.numIntersection)||Ft.vertexAlphas!==Xt||Ft.vertexTangents!==$t||Ft.morphTargets!==Ot||Ft.morphNormals!==ie||Ft.morphColors!==ae||Ft.toneMapping!==we||Ft.morphTargetsCount!==se)&&(oe=!0):(oe=!0,Ft.__version=W.version);let nn=Ft.currentProgram;oe===!0&&(nn=Ns(W,O,F));let mi=!1,Xe=!1,ns=!1;const xe=nn.getUniforms(),Je=Ft.uniforms;if(ct.useProgram(nn.program)&&(mi=!0,Xe=!0,ns=!0),W.id!==b&&(b=W.id,Xe=!0),mi||x!==w){ct.buffers.depth.getReversed()?(ot.copy(w.projectionMatrix),ru(ot),au(ot),xe.setValue(E,"projectionMatrix",ot)):xe.setValue(E,"projectionMatrix",w.projectionMatrix),xe.setValue(E,"viewMatrix",w.matrixWorldInverse);const Ve=xe.map.cameraPosition;Ve!==void 0&&Ve.setValue(E,Ut.setFromMatrixPosition(w.matrixWorld)),gt.logarithmicDepthBuffer&&xe.setValue(E,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&xe.setValue(E,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,Xe=!0,ns=!0)}if(F.isSkinnedMesh){xe.setOptional(E,F,"bindMatrix"),xe.setOptional(E,F,"bindMatrixInverse");const Be=F.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),xe.setValue(E,"boneTexture",Be.boneTexture,A))}F.isBatchedMesh&&(xe.setOptional(E,F,"batchingTexture"),xe.setValue(E,"batchingTexture",F._matricesTexture,A),xe.setOptional(E,F,"batchingIdTexture"),xe.setValue(E,"batchingIdTexture",F._indirectTexture,A),xe.setOptional(E,F,"batchingColorTexture"),F._colorsTexture!==null&&xe.setValue(E,"batchingColorTexture",F._colorsTexture,A));const Ze=V.morphAttributes;if((Ze.position!==void 0||Ze.normal!==void 0||Ze.color!==void 0)&&Wt.update(F,V,nn),(Xe||Ft.receiveShadow!==F.receiveShadow)&&(Ft.receiveShadow=F.receiveShadow,xe.setValue(E,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Je.envMap.value=Ct,Je.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(Je.envMapIntensity.value=O.environmentIntensity),Xe&&(xe.setValue(E,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&Yh(Je,ns),lt&&W.fog===!0&&_t.refreshFogUniforms(Je,lt),_t.refreshMaterialUniforms(Je,W,z,X,m.state.transmissionRenderTarget[w.id]),Mr.upload(E,ac(Ft),Je,A)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Mr.upload(E,ac(Ft),Je,A),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&xe.setValue(E,"center",F.center),xe.setValue(E,"modelViewMatrix",F.modelViewMatrix),xe.setValue(E,"normalMatrix",F.normalMatrix),xe.setValue(E,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Be=W.uniformsGroups;for(let Ve=0,Vr=Be.length;Ve<Vr;Ve++){const Jn=Be[Ve];N.update(Jn,nn),N.bind(Jn,nn)}}return nn}function Yh(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Jh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(w,O,V){xt.get(w.texture).__webglTexture=O,xt.get(w.depthTexture).__webglTexture=V;const W=xt.get(w);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,O){const V=xt.get(w);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0};const Zh=E.createFramebuffer();this.setRenderTarget=function(w,O=0,V=0){D=w,R=O,C=V;let W=!0,F=null,lt=!1,yt=!1;if(w){const Ct=xt.get(w);if(Ct.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(E.FRAMEBUFFER,null),W=!1;else if(Ct.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Ct.__hasExternalTextures)A.rebindTextures(w,xt.get(w.texture).__webglTexture,xt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ot=w.depthTexture;if(Ct.__boundDepthTexture!==Ot){if(Ot!==null&&xt.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(yt=!0);const $t=xt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($t[O])?F=$t[O][V]:F=$t[O],lt=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?F=xt.get(w).__webglMultisampledFramebuffer:Array.isArray($t)?F=$t[V]:F=$t,P.copy(w.viewport),H.copy(w.scissor),B=w.scissorTest}else P.copy(ft).multiplyScalar(z).floor(),H.copy(Dt).multiplyScalar(z).floor(),B=qt;if(V!==0&&(F=Zh),ct.bindFramebuffer(E.FRAMEBUFFER,F)&&W&&ct.drawBuffers(w,F),ct.viewport(P),ct.scissor(H),ct.setScissorTest(B),lt){const Ct=xt.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ct.__webglTexture,V)}else if(yt){const Ct=xt.get(w.texture),Xt=O;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ct.__webglTexture,V,Xt)}else if(w!==null&&V!==0){const Ct=xt.get(w.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ct.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(w,O,V,W,F,lt,yt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At){ct.bindFramebuffer(E.FRAMEBUFFER,At);try{const Ct=w.texture,Xt=Ct.format,$t=Ct.type;if(!gt.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-W&&V>=0&&V<=w.height-F&&E.readPixels(O,V,W,F,Kt.convert(Xt),Kt.convert($t),lt)}finally{const Ct=D!==null?xt.get(D).__webglFramebuffer:null;ct.bindFramebuffer(E.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(w,O,V,W,F,lt,yt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=xt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At){const Ct=w.texture,Xt=Ct.format,$t=Ct.type;if(!gt.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=w.width-W&&V>=0&&V<=w.height-F){ct.bindFramebuffer(E.FRAMEBUFFER,At);const Ot=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ot),E.bufferData(E.PIXEL_PACK_BUFFER,lt.byteLength,E.STREAM_READ),E.readPixels(O,V,W,F,Kt.convert(Xt),Kt.convert($t),0);const ie=D!==null?xt.get(D).__webglFramebuffer:null;ct.bindFramebuffer(E.FRAMEBUFFER,ie);const ae=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await su(E,ae,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ot),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,lt),E.deleteBuffer(Ot),E.deleteSync(ae),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,O=null,V=0){w.isTexture!==!0&&(Ni("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,w=arguments[1]);const W=Math.pow(2,-V),F=Math.floor(w.image.width*W),lt=Math.floor(w.image.height*W),yt=O!==null?O.x:0,At=O!==null?O.y:0;A.setTexture2D(w,0),E.copyTexSubImage2D(E.TEXTURE_2D,V,0,0,yt,At,F,lt),ct.unbindTexture()};const Kh=E.createFramebuffer(),jh=E.createFramebuffer();this.copyTextureToTexture=function(w,O,V=null,W=null,F=0,lt=null){w.isTexture!==!0&&(Ni("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,w=arguments[1],O=arguments[2],lt=arguments[3]||0,V=null),lt===null&&(F!==0?(Ni("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=F,F=0):lt=0);let yt,At,Ct,Xt,$t,Ot,ie,ae,we;const be=w.isCompressedTexture?w.mipmaps[lt]:w.image;if(V!==null)yt=V.max.x-V.min.x,At=V.max.y-V.min.y,Ct=V.isBox3?V.max.z-V.min.z:1,Xt=V.min.x,$t=V.min.y,Ot=V.isBox3?V.min.z:0;else{const Ze=Math.pow(2,-F);yt=Math.floor(be.width*Ze),At=Math.floor(be.height*Ze),w.isDataArrayTexture?Ct=be.depth:w.isData3DTexture?Ct=Math.floor(be.depth*Ze):Ct=1,Xt=0,$t=0,Ot=0}W!==null?(ie=W.x,ae=W.y,we=W.z):(ie=0,ae=0,we=0);const se=Kt.convert(O.format),Ft=Kt.convert(O.type);let Le;O.isData3DTexture?(A.setTexture3D(O,0),Le=E.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(A.setTexture2DArray(O,0),Le=E.TEXTURE_2D_ARRAY):(A.setTexture2D(O,0),Le=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,O.unpackAlignment);const oe=E.getParameter(E.UNPACK_ROW_LENGTH),nn=E.getParameter(E.UNPACK_IMAGE_HEIGHT),mi=E.getParameter(E.UNPACK_SKIP_PIXELS),Xe=E.getParameter(E.UNPACK_SKIP_ROWS),ns=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,be.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,be.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Xt),E.pixelStorei(E.UNPACK_SKIP_ROWS,$t),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ot);const xe=w.isDataArrayTexture||w.isData3DTexture,Je=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){const Ze=xt.get(w),Be=xt.get(O),Ve=xt.get(Ze.__renderTarget),Vr=xt.get(Be.__renderTarget);ct.bindFramebuffer(E.READ_FRAMEBUFFER,Ve.__webglFramebuffer),ct.bindFramebuffer(E.DRAW_FRAMEBUFFER,Vr.__webglFramebuffer);for(let Jn=0;Jn<Ct;Jn++)xe&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,xt.get(w).__webglTexture,F,Ot+Jn),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,xt.get(O).__webglTexture,lt,we+Jn)),E.blitFramebuffer(Xt,$t,yt,At,ie,ae,yt,At,E.DEPTH_BUFFER_BIT,E.NEAREST);ct.bindFramebuffer(E.READ_FRAMEBUFFER,null),ct.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||xt.has(w)){const Ze=xt.get(w),Be=xt.get(O);ct.bindFramebuffer(E.READ_FRAMEBUFFER,Kh),ct.bindFramebuffer(E.DRAW_FRAMEBUFFER,jh);for(let Ve=0;Ve<Ct;Ve++)xe?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ze.__webglTexture,F,Ot+Ve):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Ze.__webglTexture,F),Je?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Be.__webglTexture,lt,we+Ve):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Be.__webglTexture,lt),F!==0?E.blitFramebuffer(Xt,$t,yt,At,ie,ae,yt,At,E.COLOR_BUFFER_BIT,E.NEAREST):Je?E.copyTexSubImage3D(Le,lt,ie,ae,we+Ve,Xt,$t,yt,At):E.copyTexSubImage2D(Le,lt,ie,ae,Xt,$t,yt,At);ct.bindFramebuffer(E.READ_FRAMEBUFFER,null),ct.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Je?w.isDataTexture||w.isData3DTexture?E.texSubImage3D(Le,lt,ie,ae,we,yt,At,Ct,se,Ft,be.data):O.isCompressedArrayTexture?E.compressedTexSubImage3D(Le,lt,ie,ae,we,yt,At,Ct,se,be.data):E.texSubImage3D(Le,lt,ie,ae,we,yt,At,Ct,se,Ft,be):w.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,lt,ie,ae,yt,At,se,Ft,be.data):w.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,lt,ie,ae,be.width,be.height,se,be.data):E.texSubImage2D(E.TEXTURE_2D,lt,ie,ae,yt,At,se,Ft,be);E.pixelStorei(E.UNPACK_ROW_LENGTH,oe),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,nn),E.pixelStorei(E.UNPACK_SKIP_PIXELS,mi),E.pixelStorei(E.UNPACK_SKIP_ROWS,Xe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,ns),lt===0&&O.generateMipmaps&&E.generateMipmap(Le),ct.unbindTexture()},this.copyTextureToTexture3D=function(w,O,V=null,W=null,F=0){return w.isTexture!==!0&&(Ni("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,w=arguments[2],O=arguments[3],F=arguments[4]||0),Ni('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,O,V,W,F)},this.initRenderTarget=function(w){xt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),ct.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,ct.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const vl="ABCDEFGHJKLMNPRSTUVWXYZ",_l=["DISTRITO CAPITAL","MIRANDA","CARABOBO","ARAGUA","LA GUAIRA","ZULIA","LARA"],xl=["CHACAÍTO · PETARE","PLAZA VZLA · ALTAMIRA","SILENCIO · LAS MERCEDES","EL VALLE · CHACAÍTO","LA CALIFORNIA · CATIA"],rv=[{bg:"#1e1b4b",accent:"#facc15",title:"AREPAS 24 HORAS",sub:"REINA PEPIADA · PABELLÓN",emoji:"🫓"},{bg:"#7f1d1d",accent:"#fbbf24",title:"EMPANADAS EXPRESS",sub:"CAZÓN · MECHADA · QUESO",emoji:"🥟"},{bg:"#064e3b",accent:"#34d399",title:"REPUESTOS EL CHIVO",sub:"CAUCHOS · CADENAS · ESCAPES",emoji:"🔧"},{bg:"#0f172a",accent:"#38bdf8",title:"CAFÉ EL ÁVILA",sub:"MARRÓN CLARITO · NEGRITO",emoji:"☕"},{bg:"#4c1d95",accent:"#f472b6",title:"TEQUEÑOS LA FAJARDO",sub:"FULL QUESO · SALSA TÁRTARA",emoji:"🧀"},{bg:"#7c2d12",accent:"#fde047",title:"MOTO-PIEZAS CRIOLLO",sub:"BERA · EMPIRE · KLR",emoji:"🏍️"}];function Bn(){return vl[Math.floor(Math.random()*vl.length)]}function Ui(){return String(Math.floor(Math.random()*10))}function av(i){return i?`${Ui()}${Ui()}${Bn()}${Bn()}${Ui()}${Bn()}${Bn()}`:`${Bn()}${Bn()}${Ui()}${Ui()}${Ui()}${Bn()}${Bn()}`}const ov=[],cv=[],us=[],fr=[];function lv(i){const t=document.createElement("canvas");t.width=256,t.height=128;const e=t.getContext("2d");e.fillStyle=i?"#fef3c7":"#f8fafc",e.fillRect(0,0,256,128),e.fillStyle="#0f3d91",e.fillRect(0,0,256,26),e.fillStyle="#facc15",e.fillRect(0,26,85,5),e.fillStyle="#1d4ed8",e.fillRect(85,26,86,5),e.fillStyle="#dc2626",e.fillRect(171,26,85,5),e.fillStyle="#ffffff",e.font="bold 12px Arial, sans-serif",e.textAlign="center",e.fillText("REPÚBLICA BOLIVARIANA DE VENEZUELA",128,17),e.fillStyle=i?"rgba(217, 119, 6, 0.14)":"rgba(148, 163, 184, 0.22)",e.beginPath(),e.moveTo(94,48),e.lineTo(132,42),e.lineTo(166,52),e.lineTo(156,78),e.lineTo(136,98),e.lineTo(112,92),e.lineTo(90,72),e.closePath(),e.fill(),e.strokeStyle="#1e293b",e.lineWidth=5,e.strokeRect(3,3,250,122);const n=av(i);e.fillStyle="#0f172a",e.font='900 46px "Arial Black", Impact, monospace',e.textAlign="center",e.fillText(n,128,86);const s=i?"TRANSPORTE PÚBLICO":_l[Math.floor(Math.random()*_l.length)];e.fillStyle=i?"#9a3412":"#1e3a8a",e.font="900 15px Arial, sans-serif",e.fillText(s,128,114);const r=new De(t);return r.colorSpace=pe,r}function yr(i){const t=i?cv:ov;if(t.length<14){const n=lv(i);return t.push(n),n}return t[Math.floor(Math.random()*t.length)]}function hv(){if(us.length<xl.length){const i=xl[us.length],t=document.createElement("canvas");t.width=256,t.height=96;const e=t.getContext("2d");e.fillStyle="#182130",e.fillRect(0,0,256,96),e.fillStyle="#facc15",e.fillRect(0,0,256,8),e.fillStyle="#1d4ed8",e.fillRect(0,8,256,8),e.fillStyle="#dc2626",e.fillRect(0,16,256,8),e.fillStyle="#fde047",e.font="900 17px Arial, sans-serif",e.textAlign="center",e.fillText(i,128,52),e.fillStyle="#e2e8f0",e.font="italic bold 14px Arial, sans-serif",e.fillText("★ DIOS ME GUÍA ★",128,78);const n=new De(t);return n.colorSpace=pe,us.push(n),n}return us[Math.floor(Math.random()*us.length)]}function dv(i){if(fr.length===0)for(const t of rv){const e=document.createElement("canvas");e.width=512,e.height=192;const n=e.getContext("2d");n.fillStyle=t.bg,n.fillRect(0,0,512,192),n.strokeStyle=t.accent,n.lineWidth=10,n.strokeRect(8,8,496,176),n.font="86px Arial, sans-serif",n.textAlign="left",n.fillText(t.emoji,28,128),n.fillStyle=t.accent,n.font='900 36px "Arial Black", Impact, sans-serif',n.fillText(t.title,134,88),n.fillStyle="#f8fafc",n.font="bold 21px Arial, sans-serif",n.fillText(t.sub,134,134);const s=new De(e);s.colorSpace=pe,fr.push(s)}return fr[i%fr.length]}let Ea=null;function uv(){if(Ea)return Ea;const i=document.createElement("canvas");i.width=128,i.height=256;const t=i.getContext("2d");t.fillStyle="#dcdcdc",t.fillRect(0,0,128,256);for(let n=0;n<256;n+=32){t.fillStyle="rgba(0, 0, 0, 0.16)",t.fillRect(0,n,128,5),t.fillStyle="rgba(255, 255, 255, 0.12)",t.fillRect(0,n+5,128,2);for(let s=10;s<120;s+=30)t.fillStyle="rgba(15, 23, 42, 0.45)",t.fillRect(s,n+10,18,16)}const e=new De(i);return e.wrapS=Xn,e.wrapT=Xn,e.colorSpace=pe,Ea=e,e}let Aa=null;function Sr(){if(Aa)return Aa;const i=document.createElement("canvas");i.width=64,i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,6,32,32,30);e.addColorStop(0,"rgba(0, 0, 0, 0.68)"),e.addColorStop(.65,"rgba(0, 0, 0, 0.32)"),e.addColorStop(1,"rgba(0, 0, 0, 0.0)"),t.fillStyle=e,t.fillRect(0,0,64,64);const n=new De(i);return Aa=n,n}const Ml=new Map;function fv(i,t){const e=`${i}_${t}`,n=Ml.get(e);if(n)return n;const s=document.createElement("canvas");s.width=64,s.height=64;const r=s.getContext("2d"),a=r.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,i),a.addColorStop(.28,t),a.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=a,r.fillRect(0,0,64,64);const o=new De(s);return o.colorSpace=pe,Ml.set(e,o),o}function dn(i,t,e,n=e,s=.85){const r=new ph({map:fv(i,t),blending:La,transparent:!0,opacity:s,depthWrite:!1}),a=new Pu(r);return a.scale.set(e,n,1),a}class pv{constructor(t){L(this,"pmrem");L(this,"cache",new Map);this.pmrem=new bo(t),this.pmrem.compileEquirectangularShader()}applyToScene(t,e,n){const s=`${e}_${n}`;let r=this.cache.get(s);if(!r){const a=new fh,o=document.createElement("canvas");o.width=32,o.height=128;const c=o.getContext("2d"),l=c.createLinearGradient(0,0,0,128);e==="day"?n==="rain"?(l.addColorStop(0,"#334155"),l.addColorStop(.5,"#64748b"),l.addColorStop(.55,"#334155"),l.addColorStop(1,"#1e293b")):(l.addColorStop(0,"#1d75d8"),l.addColorStop(.42,"#93d5ff"),l.addColorStop(.52,"#fff7d6"),l.addColorStop(.6,"#4b5563"),l.addColorStop(1,"#1f2937")):e==="night"?(l.addColorStop(0,"#040714"),l.addColorStop(.4,"#111b3b"),l.addColorStop(.52,"#3b4a7a"),l.addColorStop(.58,"#1e293b"),l.addColorStop(1,"#090d1a")):(l.addColorStop(0,"#1d1038"),l.addColorStop(.35,"#9d3666"),l.addColorStop(.5,"#ffad4d"),l.addColorStop(.56,"#ffd670"),l.addColorStop(.64,"#3a2b3d"),l.addColorStop(1,"#181421")),c.fillStyle=l,c.fillRect(0,0,32,128);const h=new De(o);h.colorSpace=pe;const u=new T(new _e(20,16,12),new mt({map:h,side:Fe}));a.add(u);const f=e==="night"?16765312:e==="day"?16777215:16765557,d=new T(new nt(6,2.5,1),new mt({color:f}));if(d.position.set(-4,6,-12),a.add(d),e!=="day"){const v=new mt({color:16762987});for(const p of[-10,10]){const m=new T(new nt(.8,1.5,14),v);m.position.set(p,4,0),a.add(m)}}r=this.pmrem.fromScene(a,.03).texture,this.cache.set(s,r),h.dispose()}t.environment=r}}function ni(i,t,e=.12){const n=new qo;n.moveTo(i[0][0],i[0][1]);for(let a=1;a<i.length;a++)n.lineTo(i[a][0],i[a][1]);n.closePath();const s=Math.max(.2,t-e*2),r=new Nr(n,{depth:s,bevelEnabled:!0,bevelThickness:e,bevelSize:e*.85,bevelSegments:3,curveSegments:8});return r.translate(0,0,-s/2),r.rotateY(Math.PI/2),r.computeVertexNormals(),r}let pr=null;function yl(){if(pr)return pr;const i=ni([[-2.12,.36],[2.08,.36],[2.16,.62],[2.02,.92],[1.08,1.02],[-1.32,1.02],[-2.08,.96],[-2.16,.68]],1.96,.13),t=ni([[-1.45,.96],[1.05,.96],[.48,1.56],[-.78,1.56],[-1.42,1.04]],1.62,.1),e=ni([[-2.35,.42],[2.32,.42],[2.42,.72],[2.26,1.18],[1.15,1.24],[-2.28,1.24],[-2.38,.85]],2.14,.14),n=ni([[-2.2,1.16],[1.12,1.16],[.62,1.92],[-1.85,1.92],[-2.22,1.28]],1.9,.12),s=ni([[-2.36,.42],[2.34,.42],[2.42,.72],[2.28,1.14],[1.15,1.2],[-2.34,1.16],[-2.38,.75]],2.1,.13),r=ni([[-.25,1.12],[1.18,1.12],[.65,1.84],[-.2,1.84]],1.84,.1),a=ni([[-3.38,.44],[3.32,.44],[3.44,.85],[3.35,1.55],[2.95,2.52],[-3.12,2.54],[-3.4,2.28],[-3.42,.85]],2.44,.16);return pr={sedanBody:i,sedanCabin:t,suvBody:e,suvCabin:n,pickupBody:s,pickupCabin:r,busetaBody:a},pr}class mv{constructor(t){L(this,"scene");L(this,"particles",[]);L(this,"sparkGeo",new Ds(.08,0));L(this,"sprayGeo",new _e(.11,6,6));L(this,"maxParticles",75);this.scene=t}clear(){for(const t of this.particles)this.scene.remove(t.mesh);this.particles=[]}emitSparks(t,e,n,s=10){for(let r=0;r<s&&!(this.particles.length>=this.maxParticles);r++){const a=new mt({color:Math.random()<.5?16707722:16739125,transparent:!0,opacity:1}),o=new T(this.sparkGeo,a);o.position.set(t,e,n),this.scene.add(o),this.particles.push({mesh:o,vx:(Math.random()-.5)*9,vy:2.5+Math.random()*5.5,vz:4+Math.random()*10,age:0,maxAge:.35+Math.random()*.25,baseScale:.7+Math.random()*.8,gravity:18})}}emitWaterSpray(t,e,n){if(this.particles.length>=this.maxParticles)return;const s=new mt({color:14412542,transparent:!0,opacity:.42}),r=new T(this.sprayGeo,s);r.position.set(t+(Math.random()-.5)*.35,.14,e+.85),this.scene.add(r),this.particles.push({mesh:r,vx:(Math.random()-.5)*2.2,vy:1.1+Math.random()*1.4,vz:n*.42+4,age:0,maxAge:.28+Math.random()*.18,baseScale:.9+Math.random()*.7,gravity:6.5})}emitTurboTrail(t,e,n){if(this.particles.length>=this.maxParticles)return;const s=new mt({color:n,transparent:!0,opacity:.75}),r=new T(this.sparkGeo,s);r.position.set(t+.28+(Math.random()-.5)*.12,.44,e+1.1),this.scene.add(r),this.particles.push({mesh:r,vx:(Math.random()-.5)*1.2,vy:.3+Math.random()*.8,vz:14+Math.random()*8,age:0,maxAge:.22+Math.random()*.12,baseScale:.9+Math.random()*.6,gravity:0})}update(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];n.age+=t,n.vy-=n.gravity*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y=Math.max(.04,n.mesh.position.y+n.vy*t),n.mesh.position.z+=n.vz*t;const s=n.age/n.maxAge,r=n.mesh.material;r.opacity=Math.max(0,(1-s)*.85),n.mesh.scale.setScalar(n.baseScale*(1+s*.8)),n.age>=n.maxAge&&(this.scene.remove(n.mesh),r.dispose(),this.particles.splice(e,1))}}}const Pe=17,Sl=3.4,Ta=-6.8,Eo=-5.1,kn=[-3.4,0,3.4,6.8],bl=[6.8],Cr=-7.65,Ts=7.65,je=55,gv=9,wl=[["CHACAÍTO","ALTAMIRA","→"],["PLAZA VZLA","SABANA GRANDE","↑"],["LAS MERCEDES","CHUAO","→"],["PETARE","LA CALIFORNIA","↑"],["EL VALLE","AUTOPISTA","←"],["LOS CORTIJOS","BOLEÍTA","→"],["PARQUE CENTRAL","BELLAS ARTES","↑"]];class vv{constructor(t){L(this,"scene");L(this,"chunks",[]);L(this,"sunGroup");L(this,"avilaGroup");L(this,"signCounter",0);L(this,"roadTexOffset",0);L(this,"hemiLight");L(this,"sunLight");L(this,"backLight");L(this,"skyCanvas");L(this,"skyTex");L(this,"sunMesh");L(this,"haloMesh");L(this,"cloudMat");L(this,"starsPoints");L(this,"mountainMatFar");L(this,"mountainMatNear");L(this,"roadMaterial");L(this,"roadPuddleTex");L(this,"groundMat");L(this,"lampGlowMat");L(this,"lampHalos",[]);L(this,"windowMat");L(this,"rainLines");L(this,"rainPositions");L(this,"rainCount",520);L(this,"isRaining",!1);L(this,"guacamayas",[]);L(this,"guacamayaTimer",2.5);L(this,"currentTimeOfDay","sunset");L(this,"worldClock",0);this.scene=t,this.groundMat=new ve({color:3877428,flatShading:!0}),this.lampGlowMat=new mt({color:16765312}),this.windowMat=new mt({color:16765557}),t.fog=new ai(14248771,.0046),t.background=new Vt(2956110),this.setupLighting(),this.sunGroup=this.createSunsetSky(),this.avilaGroup=this.createElAvilaRange(),this.roadMaterial=this.createRoadMaterial(),this.buildRoadChunks(),this.createRainSystem(),this.setAtmosphere("sunset","clear")}setupLighting(){this.hemiLight=new vf(16757885,2891840,1.15),this.scene.add(this.hemiLight),this.sunLight=new qc(16753755,1.85),this.sunLight.position.set(-45,38,-120),this.scene.add(this.sunLight),this.backLight=new qc(7166671,.55),this.backLight.position.set(30,20,60),this.scene.add(this.backLight)}createSunsetSky(){const t=new Bt;this.skyCanvas=document.createElement("canvas"),this.skyCanvas.width=32,this.skyCanvas.height=256,this.skyTex=new De(this.skyCanvas),this.skyTex.colorSpace=pe;const e=new _e(420,20,16),n=new mt({map:this.skyTex,side:Fe,fog:!1,depthWrite:!1}),s=new T(e,n);t.add(s);const r=new Hn(32,24),a=new mt({color:16765545,fog:!1});this.sunMesh=new T(r,a),this.sunMesh.position.set(-42,42,-340),t.add(this.sunMesh);const o=new Hn(56,24),c=new mt({color:16743225,transparent:!0,opacity:.28,fog:!1});this.haloMesh=new T(o,c),this.haloMesh.position.set(-42,42,-342),t.add(this.haloMesh);const l=260,h=new Float32Array(l*3);for(let d=0;d<l;d++){const g=Math.random()*Math.PI*2,v=Math.random()*Math.PI*.42,p=370;h[d*3]=p*Math.sin(v)*Math.cos(g),h[d*3+1]=p*Math.cos(v),h[d*3+2]=p*Math.sin(v)*Math.sin(g)}const u=new Ae;u.setAttribute("position",new Ye(h,3)),this.starsPoints=new Nu(u,new vh({color:16777215,size:2.2,fog:!1})),this.starsPoints.visible=!1,t.add(this.starsPoints),this.cloudMat=new mt({color:16752747,transparent:!0,opacity:.45,fog:!1});const f=new _e(1,10,8);for(let d=0;d<12;d++){const g=new Bt,v=12+d%4*5;for(let p=0;p<3;p++){const m=new T(f,this.cloudMat);m.scale.set(v*(p===1?1.15:.78),3.4+(p===1?1.8:0),5),m.position.set((p-1)*v*.72,p===1?1.2:0,0),g.add(m)}g.position.set(-185+d*35,56+d%3*14,-290-d%3*18),t.add(g)}return this.scene.add(t),t}createElAvilaRange(){const t=new Bt;this.mountainMatFar=new Nt({color:3877977,roughness:.94,metalness:.02,fog:!1}),this.mountainMatNear=new Nt({color:3099463,roughness:.92,metalness:.02,fog:!1});const e=(c,l,h,u,f)=>{const d=new ue(c,l,68,16);d.rotateX(-Math.PI/2);const g=d.attributes.position;for(let v=0;v<g.count;v++){const p=g.getX(v),m=g.getZ(v),S=1-Math.pow(Math.abs(m)/(l*.5),1.6),M=Math.max(0,1-Math.pow(Math.abs(p)/(c*.5),3.2)),_=Math.sin(p*.017+u)*.42+.58,I=Math.sin(p*.043+u*2.1)*.25,R=Math.cos(p*.088+m*.035+u)*.14,C=Math.exp(-Math.pow((p+88)/55,2))*.45,D=Math.exp(-Math.pow((p-95)/60,2))*.38,b=Math.max(0,(_+I+R+C+D)*S*M*h);g.setY(v,b-6)}return d.computeVertexNormals(),new T(d,f)},n=e(620,140,118,.8,this.mountainMatFar);n.position.set(0,0,-310),t.add(n);const s=e(560,125,92,2.3,this.mountainMatNear);s.position.set(-15,0,-255),t.add(s);const r=e(340,95,64,4.1,this.mountainMatNear);r.rotation.y=Math.PI/2,r.position.set(-148,0,-110),t.add(r);const a=new T(new Ht(3,3.2,16,14),new mt({color:16770237,fog:!1}));a.position.set(-88,108,-252),t.add(a);const o=dn("rgba(255,80,80,1)","rgba(255,30,30,0.5)",12,12,.9);return o.position.set(-88,117.5,-252),t.add(o),this.scene.add(t),t}createRoadMaterial(){const e=document.createElement("canvas");e.width=1024,e.height=1024;const n=e.getContext("2d");n.fillStyle="#30323c",n.fillRect(0,0,1024,1024);for(let l=0;l<6500;l++){const h=Math.random()*1024,u=Math.random()*1024;n.fillStyle=Math.random()>.5?"rgba(255,255,255,0.032)":"rgba(0,0,0,0.085)",n.fillRect(h,u,3,6)}n.fillStyle="rgba(14, 15, 22, 0.24)";const s=[102,307,512,717,922];for(const l of s)n.fillRect(l-36,0,20,1024),n.fillRect(l+16,0,20,1024);n.fillStyle="rgba(220, 38, 38, 0.14)",n.fillRect(12,0,184,1024),n.fillStyle="rgba(255, 224, 102, 0.65)";for(let l=140;l<1024;l+=512)n.fillRect(94,l,16,76),n.beginPath(),n.moveTo(66,l+72),n.lineTo(138,l+72),n.lineTo(102,l+124),n.closePath(),n.fill();n.fillStyle="#ececec",n.fillRect(8,0,10,1024),n.fillRect(1006,0,10,1024),n.fillStyle="#f5c242",n.fillRect(196,0,8,1024),n.fillRect(210,0,8,1024),n.fillStyle="#e8e8e8";const r=[410,614,819];for(const l of r)for(let h=0;h<1024;h+=128)n.fillRect(l-4,h+20,10,68);const a=new De(e);a.wrapS=Gn,a.wrapT=Xn,a.repeat.set(1,3),a.anisotropy=8,a.colorSpace=pe;const o=document.createElement("canvas");o.width=256,o.height=256;const c=o.getContext("2d");c.fillStyle="#d4d4d4",c.fillRect(0,0,256,256);for(let l=0;l<28;l++){const h=Math.random()*256,u=Math.random()*256,f=10+Math.random()*22,d=18+Math.random()*38,g=c.createRadialGradient(h,u,2,h,u,Math.max(f,d));g.addColorStop(0,"rgba(30, 30, 30, 0.85)"),g.addColorStop(1,"rgba(210, 210, 210, 0)"),c.fillStyle=g,c.fillRect(h-d,u-d,d*2,d*2)}for(let l=0;l<1800;l++)c.fillStyle=Math.random()>.5?"rgba(255,255,255,0.08)":"rgba(0,0,0,0.08)",c.fillRect(Math.random()*256,Math.random()*256,2,4);return this.roadPuddleTex=new De(o),this.roadPuddleTex.wrapS=Xn,this.roadPuddleTex.wrapT=Xn,this.roadPuddleTex.repeat.set(1,3),new Nt({map:a,bumpMap:this.roadPuddleTex,bumpScale:.04,roughnessMap:this.roadPuddleTex,roughness:.86,metalness:.06})}buildRoadChunks(){for(let t=0;t<gv;t++){const e=35-t*je,n=this.createChunkMesh(t);n.position.z=e,this.scene.add(n),this.chunks.push({group:n,zStart:e})}}createChunkMesh(t){const e=new Bt,n=new ue(Pe,je),s=new T(n,this.roadMaterial);s.rotation.x=-Math.PI/2,s.position.set(0,0,-je/2),e.add(s);const r=new T(new ue(140,je),this.groundMat);r.rotation.x=-Math.PI/2,r.position.set(-Pe/2-70,-.35,-je/2),e.add(r);const a=new T(new ue(140,je),this.groundMat);a.rotation.x=-Math.PI/2,a.position.set(Pe/2+70,-.35,-je/2),e.add(a);const o=new Nt({color:10853010,roughness:.88,metalness:.04}),c=new Nt({color:16036890,roughness:.5}),l=new qo;l.moveTo(-.42,0),l.lineTo(.42,0),l.lineTo(.32,.32),l.lineTo(.18,1.06),l.lineTo(-.18,1.06),l.lineTo(-.32,.32),l.closePath();const h=new Nr(l,{depth:je,bevelEnabled:!1});h.translate(0,0,-je);for(const f of[-1,1]){const d=new T(h,o);d.position.set(f*(Pe/2+.38),0,0),e.add(d);for(let g=-6;g>-je;g-=14){const v=new T(new nt(.4,.14,3.2),c);v.position.set(f*(Pe/2+.38),1.02,g),e.add(v)}}const u=new Nt({color:6580340,roughness:.45,metalness:.55});for(const f of[-12,-40])for(const d of[-1,1]){const g=new T(new Ht(.1,.14,7.6,8),u);g.position.set(d*(Pe/2+1.05),3.8,f),e.add(g);const v=new T(new nt(1.9,.14,.14),u);v.position.set(d*(Pe/2+.2),7.5,f),e.add(v);const p=new T(new nt(.65,.18,.32),this.lampGlowMat);p.position.set(d*(Pe/2-.55),7.36,f),e.add(p);const m=dn("rgba(255,220,140,0.9)","rgba(255,155,60,0.35)",4.6,4.6,.72);m.position.set(d*(Pe/2-.55),7.22,f),e.add(m),this.lampHalos.push(m)}if(this.populateScenery(e,t),t%3===1){const f=this.createHighwayGantry(this.signCounter++);f.position.set(0,0,-26),e.add(f)}else if(t%3===2){const f=t%2===0?1:-1,d=this.createBillboard(t,f);d.position.set(f*(Pe/2+5.8),0,-28),e.add(d)}return e}createBillboard(t,e){const n=new Bt,s=new Nt({color:4674921,roughness:.6,metalness:.4}),r=new T(new Ht(.26,.32,9.2,6),s);r.position.y=4.6,n.add(r);const a=new T(new nt(8.6,3.4,.35),s);a.position.set(0,9.6,0),a.rotation.y=e*-.22,n.add(a);const o=new T(new ue(8.3,3.15),new mt({map:dv(t)}));return o.position.set(0,9.6,.2),o.rotation.y=e*-.22,n.add(o),n}populateScenery(t,e){const n=[12084814,13930086,8019058,13073496,6114411,10245448],s=uv(),r=new Nt({color:4674921,roughness:.7}),a=new ve({color:7229244,flatShading:!0}),o=new ve({color:3043136,flatShading:!0});for(const c of[-1,1]){for(let l=0;l<3;l++){const h=Math.abs(Math.sin((e+1)*19.3+l*7.1+c*3.7)),u=6+h*10,f=8+h*13%7,d=9+h*37%28,g=n[Math.floor(h*n.length)%n.length],v=new T(new nt(u,d,f),new Nt({color:g,map:s,roughness:.82,metalness:.05})),p=c*(Pe/2+10+u*.5+l%2*8),m=-8-l*17;v.position.set(p,d*.5-.5,m),t.add(v);const S=new T(new nt(u*.35,2.2,f*.35),r);S.position.set(p,d+.5,m),t.add(S);const M=Math.min(4,Math.floor(d/5));for(let _=0;_<M;_++)if((_+l+e)%2===0){const I=new T(new nt(.25,1.1,f*.55),this.windowMat);I.position.set(p-c*(u*.5+.05),3.5+_*4.5,m),t.add(I)}}for(let l=0;l<2;l++){const h=new Bt,u=6.5+(e+l)%3*1.4,f=new T(new Ht(.18,.34,u,5),a);f.position.y=u*.5,f.rotation.z=c*-.08,h.add(f);for(let d=0;d<5;d++){const g=d/5*Math.PI*2+e,v=new T(new Rn(.65,3.2,4),o);v.position.set(Math.cos(g)*1.1,u+.1,Math.sin(g)*1.1),v.rotation.z=Math.cos(g)*-1.15,v.rotation.x=Math.sin(g)*1.15,h.add(v)}h.position.set(c*(Pe/2+3.6+l*1.6),0,-14-l*26),t.add(h)}}}createHighwayGantry(t){const e=new Bt,n=new ve({color:8159370,flatShading:!0});for(const h of[-1,1]){const u=new T(new nt(.55,8.6,.55),n);u.position.set(h*(Pe/2+1.2),4.3,0),e.add(u)}const s=new T(new nt(Pe+3,.55,.55),n);s.position.set(0,8.2,0),e.add(s);const r=wl[t%wl.length],a=document.createElement("canvas");a.width=512,a.height=144;const o=a.getContext("2d");o.fillStyle="#0e6b3e",o.fillRect(0,0,512,144),o.strokeStyle="#ffffff",o.lineWidth=8,o.strokeRect(8,8,496,128),o.fillStyle="#ffffff",o.font='900 40px "Arial Black", Impact, sans-serif',o.textAlign="left",o.fillText(r[0],30,62),o.font="700 30px Arial, sans-serif",o.fillStyle="#ffd966",o.fillText(r[1],30,110),o.font="900 66px Arial, sans-serif",o.fillStyle="#ffffff",o.textAlign="right",o.fillText(r[2],478,96);const c=new De(a);c.colorSpace=pe;const l=new T(new nt(9.6,2.5,.22),new mt({map:c}));return l.position.set(0,7.6,.35),e.add(l),e}createRainSystem(){this.rainPositions=new Float32Array(this.rainCount*6);for(let n=0;n<this.rainCount;n++)this.resetRaindrop(n,!0);const t=new Ae;t.setAttribute("position",new Ye(this.rainPositions,3));const e=new gh({color:13363455,transparent:!0,opacity:.52});this.rainLines=new Uu(t,e),this.rainLines.visible=!1,this.scene.add(this.rainLines)}resetRaindrop(t,e){const n=(Math.random()-.5)*34,s=e?Math.random()*18:14+Math.random()*6,r=-Math.random()*68,a=t*6;this.rainPositions[a]=n,this.rainPositions[a+1]=s,this.rainPositions[a+2]=r,this.rainPositions[a+3]=n-.14,this.rainPositions[a+4]=s-1.15,this.rainPositions[a+5]=r+.55}paintSkyGradient(t){const e=this.skyCanvas.getContext("2d"),n=e.createLinearGradient(0,0,0,256);for(const[s,r]of t)n.addColorStop(s,r);e.fillStyle=n,e.fillRect(0,0,32,256),this.skyTex.needsUpdate=!0}setAtmosphere(t,e){this.currentTimeOfDay=t,this.isRaining=e==="rain",this.rainLines.visible=this.isRaining,t==="night"&&this.clearGuacamayas();const n=this.sunMesh.material,s=this.haloMesh.material,r=this.rainLines.material;t==="day"?(this.isRaining?(this.paintSkyGradient([[0,"#2c3e50"],[.4,"#4a6073"],[.72,"#73899c"],[1,"#8fa3b0"]]),this.scene.fog=new ai(7308438,.0085),this.scene.background=new Vt(4874355),this.hemiLight.color.setHex(12111328),this.hemiLight.groundColor.setHex(3818061),this.hemiLight.intensity=1.1,this.sunLight.color.setHex(14083829),this.sunLight.intensity=.95,this.sunLight.position.set(25,85,-70),this.backLight.color.setHex(9085880),this.backLight.intensity=.45,this.sunMesh.visible=!1,this.haloMesh.visible=!1,this.cloudMat.color.setHex(5399411),this.cloudMat.opacity=.82,this.lampGlowMat.color.setHex(16769177),this.windowMat.color.setHex(16769162),this.mountainMatFar.color.setHex(3822168),this.mountainMatNear.color.setHex(2640708),this.groundMat.color.setHex(3489852),r.color.setHex(14348543)):(this.paintSkyGradient([[0,"#0f5fb8"],[.35,"#2b8ae2"],[.68,"#7cc6f7"],[.88,"#d4f1ff"],[1,"#bfe6ff"]]),this.scene.fog=new ai(10409205,.0032),this.scene.background=new Vt(2853602),this.hemiLight.color.setHex(15267583),this.hemiLight.groundColor.setHex(5401436),this.hemiLight.intensity=1.45,this.sunLight.color.setHex(16774876),this.sunLight.intensity=2.2,this.sunLight.position.set(35,110,-80),this.backLight.color.setHex(10212351),this.backLight.intensity=.65,this.sunMesh.visible=!0,this.haloMesh.visible=!0,this.sunMesh.position.set(55,128,-320),this.haloMesh.position.set(55,128,-322),n.color.setHex(16775106),s.color.setHex(16770688),s.opacity=.3,this.cloudMat.color.setHex(16777215),this.cloudMat.opacity=.78,this.lampGlowMat.color.setHex(9410211),this.windowMat.color.setHex(5005944),this.mountainMatFar.color.setHex(3833196),this.mountainMatNear.color.setHex(2976335),this.groundMat.color.setHex(4873800)),this.starsPoints.visible=!1):t==="night"?(this.paintSkyGradient(this.isRaining?[[0,"#04060f"],[.5,"#0b1224"],[.85,"#17233b"],[1,"#1d2b44"]]:[[0,"#030510"],[.42,"#0a1026"],[.74,"#182447"],[.92,"#24315c"],[1,"#1c2442"]]),this.scene.fog=new ai(this.isRaining?989227:1054512,this.isRaining?.0095:.0056),this.scene.background=new Vt(395800),this.hemiLight.color.setHex(5007006),this.hemiLight.groundColor.setHex(1119524),this.hemiLight.intensity=.68,this.sunLight.color.setHex(8563455),this.sunLight.intensity=.65,this.sunLight.position.set(40,80,-110),this.backLight.color.setHex(16752451),this.backLight.intensity=.35,this.sunMesh.visible=!this.isRaining,this.haloMesh.visible=!this.isRaining,this.sunMesh.position.set(70,112,-335),this.haloMesh.position.set(70,112,-337),n.color.setHex(15660799),s.color.setHex(8037111),s.opacity=.22,this.starsPoints.visible=!this.isRaining,this.cloudMat.color.setHex(1977159),this.cloudMat.opacity=this.isRaining?.85:.4,this.lampGlowMat.color.setHex(16764782),this.windowMat.color.setHex(16769154),this.mountainMatFar.color.setHex(1185840),this.mountainMatNear.color.setHex(1451062),this.groundMat.color.setHex(1316388),r.color.setHex(10208511)):(this.paintSkyGradient(this.isRaining?[[0,"#1b142e"],[.35,"#422c4a"],[.68,"#7d4a54"],[1,"#6e4e57"]]:[[0,"#140c2e"],[.28,"#381d5c"],[.48,"#8d2f63"],[.64,"#df5c43"],[.77,"#ff9d47"],[.87,"#ffd573"],[1,"#c85a3a"]]),this.scene.fog=new ai(this.isRaining?7030096:14248771,this.isRaining?.0082:.0046),this.scene.background=new Vt(2956110),this.hemiLight.color.setHex(this.isRaining?12751754:16757885),this.hemiLight.groundColor.setHex(2891840),this.hemiLight.intensity=this.isRaining?.92:1.15,this.sunLight.color.setHex(16753755),this.sunLight.intensity=this.isRaining?1.05:1.85,this.sunLight.position.set(-45,38,-120),this.backLight.color.setHex(7166671),this.backLight.intensity=.55,this.sunMesh.visible=!this.isRaining,this.haloMesh.visible=!this.isRaining,this.sunMesh.position.set(-42,42,-340),this.haloMesh.position.set(-42,42,-342),n.color.setHex(16765545),s.color.setHex(16743225),s.opacity=.28,this.starsPoints.visible=!1,this.cloudMat.color.setHex(this.isRaining?5716813:16752747),this.cloudMat.opacity=this.isRaining?.8:.45,this.lampGlowMat.color.setHex(16765312),this.windowMat.color.setHex(16765557),this.mountainMatFar.color.setHex(3877977),this.mountainMatNear.color.setHex(3099463),this.groundMat.color.setHex(3877428),r.color.setHex(16767170)),this.roadMaterial.color.setHex(this.isRaining?9348028:16777215),this.roadMaterial.roughness=this.isRaining?.22:.86,this.roadMaterial.metalness=this.isRaining?.28:.05,this.roadMaterial.needsUpdate=!0;const a=t!=="day"||this.isRaining,o=t==="night"?.85:this.isRaining?.55:.5;for(const c of this.lampHalos)c.visible=a,c.material.opacity=o}clearGuacamayas(){for(const t of this.guacamayas)this.scene.remove(t.group);this.guacamayas=[]}spawnGuacamayaFlock(){const t=2+Math.floor(Math.random()*3),e=Math.random()<.5,n=12+Math.random()*14,s=-45-Math.random()*65,r=e?-48:48,a=(e?1:-1)*(12+Math.random()*6),o=Math.random()<.35;for(let c=0;c<t;c++){const l=this.createGuacamayaMesh(o);l.group.position.set(r-Math.sign(a)*c*3.8+(Math.random()-.5)*2,n+(Math.random()-.5)*3.2,s-c*3.2),l.group.rotation.y=e?Math.PI/2:-Math.PI/2,this.scene.add(l.group),this.guacamayas.push({group:l.group,leftWing:l.leftWing,rightWing:l.rightWing,vx:a,vy:(Math.random()-.5)*.8,vz:2.5+Math.random()*2.5,phase:Math.random()*Math.PI*2})}}createGuacamayaMesh(t){const e=new Bt,n=new mt({color:t?15672124:959977}),s=new mt({color:16436245}),r=new mt({color:t?2450411:165063}),a=new mt({color:1976635}),o=new T(new nt(.45,.34,1.1),n);e.add(o);const c=new T(new nt(.42,.16,.95),s);c.position.y=-.14,e.add(c);const l=new T(new Rn(.18,1.75,4),r);l.rotation.x=Math.PI/2,l.position.set(0,0,-1.35),e.add(l);const h=new T(new Rn(.12,.32,4),a);h.rotation.x=-Math.PI/2,h.position.set(0,-.02,.68),e.add(h);const u=new nt(1.45,.08,.68);u.translate(-.72,0,0);const f=new T(u,n);f.position.set(-.18,.06,.05),e.add(f);const d=new nt(1.45,.08,.68);d.translate(.72,0,0);const g=new T(d,n);return g.position.set(.18,.06,.05),e.add(g),e.scale.setScalar(1.25),{group:e,leftWing:f,rightWing:g}}update(t,e=.016){this.worldClock+=e,this.roadTexOffset+=t;let n=1/0;for(const s of this.chunks)s.group.position.z+=t,s.group.position.z<n&&(n=s.group.position.z);for(const s of this.chunks)s.group.position.z>je+25&&(s.group.position.z=n-je,n=s.group.position.z);this.currentTimeOfDay!=="night"&&(this.guacamayaTimer-=e,this.guacamayaTimer<=0&&this.guacamayas.length<7&&(this.spawnGuacamayaFlock(),this.guacamayaTimer=5.5+Math.random()*6.5));for(let s=this.guacamayas.length-1;s>=0;s--){const r=this.guacamayas[s];r.group.position.x+=r.vx*e,r.group.position.y+=(r.vy+Math.sin(this.worldClock*3+r.phase)*.6)*e,r.group.position.z+=r.vz*e;const a=Math.sin(this.worldClock*11+r.phase)*.65;r.leftWing.rotation.z=-a,r.rightWing.rotation.z=a,(Math.abs(r.group.position.x)>78||r.group.position.z>25)&&(this.scene.remove(r.group),this.guacamayas.splice(s,1))}if(this.isRaining){const s=36*e,r=t*1.15;for(let a=0;a<this.rainCount;a++){const o=a*6;this.rainPositions[o+1]-=s,this.rainPositions[o+4]-=s,this.rainPositions[o+2]+=r,this.rainPositions[o+5]+=r,(this.rainPositions[o+1]<0||this.rainPositions[o+2]>4)&&this.resetRaindrop(a,!1)}this.rainLines.geometry.attributes.position.needsUpdate=!0}this.sunGroup.position.z=0,this.avilaGroup.position.z=0}}const Zo=[{id:"factory",name:"Original",price:0,swatch:"linear-gradient(135deg,#94a3b8,#475569)"},{id:"rojo",name:"Rojo Diablo",price:85,swatch:"#dc2626",primaryHex:14427686,accentHex:16707722},{id:"azul",name:"Azul Caribe",price:95,swatch:"#0284c7",primaryHex:165063,accentHex:3718648},{id:"amarillo",name:"Amarillo Taxi",price:110,swatch:"#eab308",primaryHex:15381256,accentHex:1579035},{id:"negro",name:"Negro Sigilo",price:165,swatch:"#18181b",primaryHex:1579035,accentHex:15680580},{id:"tricolor",name:"Dorado VIP",price:260,swatch:"linear-gradient(135deg,#facc15,#1d4ed8,#dc2626)",primaryHex:16096779,accentHex:2450411}],Dh=[{id:"none",name:"Sin Neón",price:0,swatch:"#1e293b"},{id:"cyan",name:"Neón Cian",price:140,swatch:"#00f5d4",neonHex:62932},{id:"magenta",name:"Neón Rosa",price:165,swatch:"#f43f5e",neonHex:16007006},{id:"gold",name:"Neón Oro",price:195,swatch:"#facc15",neonHex:16436245},{id:"lime",name:"Neón Tóxico",price:195,swatch:"#84cc16",neonHex:8702998}],Uh=[{id:"clasico",name:"Chaleco Clásico",price:0,swatch:"#ffe033",helmetHex:988970,vestHex:16769075},{id:"racing",name:"Casco Rojo Pro",price:95,swatch:"#ef4444",helmetHex:14427686,vestHex:16317180},{id:"delivery",name:"Estilo Yummy",price:120,swatch:"#10b981",helmetHex:16317180,vestHex:1096065},{id:"cyber",name:"Cyber Caracas",price:220,swatch:"#a855f7",helmetHex:8141549,vestHex:62932}],fi=[{id:"milan150",name:"BERA MILAN 150",cc:150,tag:"SCOOTER BÁSICA",description:"Tu scooter inicial. Automática, ágil en el tráfico y perfecta para arrancar.",price:0,baseTopSpeedKmh:72,speedPerEngineLvl:5,maxSpeedCapKmh:100,baseAccel:13,handlingMult:1.02,turboMult:.9,cargoStabilityBonus:.04,primaryColor:14753096,accentColor:16707722,swatchHex:"#e11d48",accentHex:"#fef08a",style:"scooter",enginePitchFactor:1.24,upgradeCostMult:1,tierIndex:0},{id:"horse150",name:"EMPIRE HORSE 150",cc:150,tag:"CLÁSICA MOTOTAXI",description:"Sincrónica guerrera: mejor empuje, parrilla más firme y respeto de la línea.",price:220,baseTopSpeedKmh:78,speedPerEngineLvl:4.5,maxSpeedCapKmh:100,baseAccel:15,handlingMult:1.08,turboMult:1,cargoStabilityBonus:.08,primaryColor:1928150,accentColor:3718648,swatchHex:"#1d6bd6",accentHex:"#38bdf8",style:"commuter",enginePitchFactor:1,upgradeCostMult:1.25,tierIndex:1},{id:"sbr200",name:"BERA SBR 200",cc:200,tag:"REINA DE PIRUETAS",description:"La 200cc más ágil de Caracas: culebreo rápido y salida explosiva hasta 100 km/h.",price:580,baseTopSpeedKmh:84,speedPerEngineLvl:4,maxSpeedCapKmh:100,baseAccel:17.5,handlingMult:1.18,turboMult:1.12,cargoStabilityBonus:.1,primaryColor:15906565,accentColor:16734558,swatchHex:"#f2b705",accentHex:"#ff595e",style:"sport",enginePitchFactor:1.1,upgradeCostMult:1.55,tierIndex:2},{id:"klr650",name:"KLR 650 CRIOLLA",cc:650,tag:"650CC DOBLE PROPÓSITO",description:"Salto a alta cilindrada: rompe la barrera de los 100 km/h y domina lluvia y carga.",price:1350,baseTopSpeedKmh:124,speedPerEngineLvl:10,maxSpeedCapKmh:185,baseAccel:21.5,handlingMult:1.24,turboMult:1.32,cargoStabilityBonus:.24,primaryColor:2853438,accentColor:9754669,swatchHex:"#2b8a3e",accentHex:"#94d82d",style:"enduro",enginePitchFactor:.76,upgradeCostMult:1.95,tierIndex:3},{id:"r1fajardo",name:"YAMAHA R1 FAJARDO",cc:1e3,tag:"MISIL 1000CC",description:"Superbike pura de pista. Velocidad brutal, culebreo quirúrgico y llamarada de nitro.",price:2900,baseTopSpeedKmh:165,speedPerEngineLvl:15,maxSpeedCapKmh:255,baseAccel:26.5,handlingMult:1.35,turboMult:1.55,cargoStabilityBonus:.14,primaryColor:8072383,accentColor:62932,swatchHex:"#7b2cbf",accentHex:"#00f5d4",style:"superbike",enginePitchFactor:1.3,upgradeCostMult:2.45,tierIndex:4}];function Pn(i){return fi.find(t=>t.id===i)??fi[0]}function ci(){return{engine:0,handling:0,exhaust:0,turbo:0,rack:0}}function Br(i,t){const e=i.baseTopSpeedKmh+t.engine*i.speedPerEngineLvl;return Math.min(i.maxSpeedCapKmh,Math.round(e))}function _v(i,t){return i>=4.8&&t>=8?"JEFE DE LA LÍNEA":i>=4.4&&t>=4?"LEYENDA DE LA FAJARDO":i>=4&&t>=2?"PANA CONFIABLE":"MOTOTAXISTA NOVATO"}const xv=[{key:"engine",name:"Motor y Cilindrada",icon:"⚙️",shortDesc:"Mejora la salida y velocidad punta (hasta 100 km/h en motos ≤200cc).",effectText:(i,t)=>`Vel. punta: ${Br(i,{...ci(),engine:t})} km/h`,baseCosts:[50,125,260,480]},{key:"handling",name:"Cauchos y Frenos",icon:"🛞",shortDesc:"Culebreo más preciso, frenada en seco, lluvia y control sobre gasoil.",effectText:(i,t)=>`Manejo: ${Math.round((i.handlingMult+t*.14)*100)}%`,baseCosts:[45,110,230,420]},{key:"exhaust",name:"Escape Tronador",icon:"📢",shortDesc:"Más conductores te oyen y obedecen tu corneta en la autopista.",effectText:(i,t)=>`Respeto corneta: ${Math.round(52+t*9)}%`,baseCosts:[45,115,240,440]},{key:"turbo",name:"Turbo Criollo",icon:"🔥",shortDesc:"Aceleración explosiva y recarga más rápida al chupar espejo.",effectText:(i,t)=>`Empuje nitro: ${Math.round((i.turboMult+t*.18)*100)}%`,baseCosts:[55,135,280,520]},{key:"rack",name:"Parrilla Reforzada",icon:"📦",shortDesc:"Aguanta mejor bombonas pesadas y tortas delicadas.",effectText:(i,t)=>`Estabilidad carga: +${Math.round((i.cargoStabilityBonus+t*.16)*100)}%`,baseCosts:[40,100,210,390]}];function Mv(i,t,e){const n=i.baseCosts[e]??999;return Math.round(n*t.upgradeCostMult/5)*5}const Nh="mototaxi_caracas_rush_v4",yv="mototaxi_caracas_rush_v3";function Oh(){return{milan150:ci(),horse150:ci(),sbr200:ci(),klr650:ci(),r1fajardo:ci()}}function Ko(){return{paint:"factory",neon:"none",gear:"clasico",ownedPaints:["factory"],ownedNeons:["none"],ownedGears:["clasico"]}}function Ao(){return{bank:0,completedJobs:0,bestCombo:1,bestEndlessMeters:0,reputation:3.8,selectedBikeId:"milan150",ownedBikes:["milan150"],bikeUpgrades:Oh(),cosmetics:Ko()}}function Sv(i){return{engine:fs((i==null?void 0:i.engine)??0,0,4),handling:fs((i==null?void 0:i.handling)??0,0,4),exhaust:fs((i==null?void 0:i.exhaust)??0,0,4),turbo:fs((i==null?void 0:i.turbo)??0,0,4),rack:fs((i==null?void 0:i.rack)??0,0,4)}}function bv(){try{const i=localStorage.getItem(Nh)||localStorage.getItem(yv);if(!i)return Ao();const t=JSON.parse(i),e=new Set(fi.map(c=>c.id)),n=Array.isArray(t.ownedBikes)?t.ownedBikes.filter(c=>e.has(c)):["milan150"];n.includes("milan150")||n.unshift("milan150");const s=t.selectedBikeId&&n.includes(t.selectedBikeId)?t.selectedBikeId:n[0],r=Oh();if(t.bikeUpgrades)for(const c of fi)r[c.id]=Sv(t.bikeUpgrades[c.id]);const a=Ko(),o=t.cosmetics?{paint:t.cosmetics.paint??a.paint,neon:t.cosmetics.neon??a.neon,gear:t.cosmetics.gear??a.gear,ownedPaints:Array.isArray(t.cosmetics.ownedPaints)?t.cosmetics.ownedPaints:a.ownedPaints,ownedNeons:Array.isArray(t.cosmetics.ownedNeons)?t.cosmetics.ownedNeons:a.ownedNeons,ownedGears:Array.isArray(t.cosmetics.ownedGears)?t.cosmetics.ownedGears:a.ownedGears}:a;return{bank:typeof t.bank=="number"?t.bank:0,completedJobs:typeof t.completedJobs=="number"?t.completedJobs:0,bestCombo:typeof t.bestCombo=="number"?t.bestCombo:1,bestEndlessMeters:typeof t.bestEndlessMeters=="number"?t.bestEndlessMeters:0,reputation:typeof t.reputation=="number"?Math.max(3,Math.min(5,t.reputation)):3.8,selectedBikeId:s,ownedBikes:n,bikeUpgrades:r,cosmetics:o}}catch{return Ao()}}function Vi(i){try{localStorage.setItem(Nh,JSON.stringify(i))}catch{}}function fs(i,t,e){return Math.max(t,Math.min(e,Math.floor(i)))}class wv{constructor(t){L(this,"root");L(this,"barPivot");L(this,"headlightGlow");L(this,"headlightBeam");L(this,"headlightTarget");L(this,"mirrorGlassMat");L(this,"phoneCanvas");L(this,"phoneCtx");L(this,"phoneTex");L(this,"lastPhoneDraw",0);L(this,"fairingMat");L(this,"accentMat");L(this,"barMat");L(this,"windscreen");L(this,"handguardsGroup");L(this,"crossbarMesh");L(this,"turboGlowLeft");L(this,"turboGlowRight");L(this,"activeBikeId","milan150");L(this,"dashboards");L(this,"milanNeedle");L(this,"horseSpeedNeedle");L(this,"horseRpmNeedle");L(this,"sbrTachNeedle");L(this,"dashCanvas");L(this,"dashCtx");L(this,"dashTex");L(this,"lastDashDraw",0);L(this,"shiftLightMesh");this.root=new Bt,this.barPivot=new Bt,this.root.add(this.barPivot);const e=new ve({color:1974312,flatShading:!0});this.barMat=new ve({color:13225689,flatShading:!0});const n=new ve({color:1315864,flatShading:!0});this.fairingMat=new ve({color:13183530,flatShading:!0}),this.accentMat=new ve({color:16234289,flatShading:!0}),this.mirrorGlassMat=new mt({color:10054023});const s=new T(new nt(.48,.22,.36),this.fairingMat);s.position.set(0,-.24,-.58),s.rotation.x=.22,this.barPivot.add(s);const r=new T(new nt(.49,.045,.37),this.accentMat);r.position.set(0,-.19,-.58),r.rotation.x=.22,this.barPivot.add(r);const a=new mt({color:1774896,transparent:!0,opacity:.55});this.windscreen=new T(new nt(.38,.18,.03),a),this.windscreen.position.set(0,-.1,-.68),this.windscreen.rotation.x=-.45,this.barPivot.add(this.windscreen),this.handguardsGroup=new Bt;for(const d of[-1,1]){const g=new T(new nt(.18,.075,.04),this.fairingMat);g.position.set(d*.44,-.115,-.35),g.rotation.y=d*.24,this.handguardsGroup.add(g);const v=new T(new nt(.185,.02,.045),this.accentMat);v.position.set(d*.44,-.095,-.352),v.rotation.y=d*.24,this.handguardsGroup.add(v)}this.handguardsGroup.visible=!1,this.barPivot.add(this.handguardsGroup);const o=new T(new Ht(.018,.018,.38,8),this.barMat);o.rotation.z=Math.PI/2,o.position.set(0,-.165,-.34),this.barPivot.add(o),this.crossbarMesh=new T(new Ht(.025,.025,.26,8),this.accentMat),this.crossbarMesh.rotation.z=Math.PI/2,this.crossbarMesh.position.set(0,-.145,-.33),this.crossbarMesh.visible=!1,this.barPivot.add(this.crossbarMesh);for(const d of[-1,1]){const g=new T(new Ht(.017,.017,.34,8),this.barMat);g.rotation.z=Math.PI/2-d*.14,g.rotation.y=d*.22,g.position.set(d*.31,-.14,-.3),this.barPivot.add(g);const v=new T(new Ht(.026,.026,.18,8),n);v.rotation.z=Math.PI/2-d*.14,v.rotation.y=d*.22,v.position.set(d*.45,-.125,-.265),this.barPivot.add(v);const p=new T(new nt(.14,.012,.02),this.barMat);p.position.set(d*.42,-.135,-.33),p.rotation.y=d*.25,this.barPivot.add(p);const m=new T(new Ht(.008,.008,.18,6),e);m.position.set(d*.37,-.04,-.34),m.rotation.z=d*-.42,this.barPivot.add(m);const S=new T(new nt(.15,.085,.025),e);S.position.set(d*.45,.04,-.35),S.rotation.y=d*-.25,this.barPivot.add(S);const M=new T(new ue(.13,.068),this.mirrorGlassMat);M.position.set(d*.45,.04,-.336),M.rotation.y=d*-.25,this.barPivot.add(M)}this.dashCanvas=document.createElement("canvas"),this.dashCanvas.width=256,this.dashCanvas.height=144,this.dashCtx=this.dashCanvas.getContext("2d"),this.dashTex=new De(this.dashCanvas),this.dashTex.colorSpace=pe,this.dashboards={milan150:this.buildMilanDash(e),horse150:this.buildHorseDash(e),sbr200:this.buildSbrDash(e),klr650:this.buildKlrDash(e),r1fajardo:this.buildR1Dash(e)};for(const d of Object.keys(this.dashboards))this.dashboards[d].visible=d==="milan150",this.barPivot.add(this.dashboards[d]);const c=new Bt;c.position.set(.165,-.098,-.405),c.rotation.x=-.42,c.rotation.y=-.18,c.rotation.z=-.05;const l=new T(new nt(.14,.225,.02),e);c.add(l),this.phoneCanvas=document.createElement("canvas"),this.phoneCanvas.width=256,this.phoneCanvas.height=400,this.phoneCtx=this.phoneCanvas.getContext("2d"),this.phoneTex=new De(this.phoneCanvas),this.phoneTex.colorSpace=pe;const h=new T(new ue(.125,.2),new mt({map:this.phoneTex}));h.position.z=.011,c.add(h);const u=new ve({color:16234289,flatShading:!0});for(const d of[-.084,.084]){const g=new T(new nt(.15,.012,.025),u);g.position.set(0,d,.002),c.add(g)}this.barPivot.add(c);const f=new mt({color:62932,transparent:!0,opacity:0});this.turboGlowLeft=new T(new nt(.03,.08,.16),f),this.turboGlowLeft.position.set(-.23,-.19,-.56),this.barPivot.add(this.turboGlowLeft),this.turboGlowRight=new T(new nt(.03,.08,.16),f),this.turboGlowRight.position.set(.23,-.19,-.56),this.barPivot.add(this.turboGlowRight),this.headlightGlow=new Yo(16773320,1.2,24),this.headlightGlow.position.set(0,-.15,-1.2),this.barPivot.add(this.headlightGlow),this.headlightTarget=new Me,this.headlightTarget.position.set(0,-1.6,-24),this.barPivot.add(this.headlightTarget),this.headlightBeam=new Ah(16774356,0,95,Math.PI/5.2,.55,1.1),this.headlightBeam.position.set(0,-.18,-.8),this.headlightBeam.target=this.headlightTarget,this.barPivot.add(this.headlightBeam),this.root.position.set(0,-.22,-.22),t.add(this.root),this.drawPhoneScreen({destination:"LISTO",cargoEmoji:"🏍️",remainingMeters:0,timeRemaining:0,speedKmh:0,chatLine:"Elige una carrerita..."},999)}createAnalogDialTexture(t,e,n){const s=document.createElement("canvas");s.width=160,s.height=160;const r=s.getContext("2d");r.fillStyle=n,r.beginPath(),r.arc(80,80,78,0,Math.PI*2),r.fill(),r.strokeStyle="#cbd5e1",r.lineWidth=6,r.stroke();for(let o=0;o<=10;o++){const c=Math.PI*.78+o/10*Math.PI*1.44,l=o>=8;r.strokeStyle=l?e:"#f8fafc",r.lineWidth=o%2===0?4:2,r.beginPath(),r.moveTo(80+Math.cos(c)*52,80+Math.sin(c)*52),r.lineTo(80+Math.cos(c)*68,80+Math.sin(c)*68),r.stroke()}r.fillStyle="#94a3b8",r.font="bold 16px monospace",r.textAlign="center",r.fillText(t,80,126);const a=new De(s);return a.colorSpace=pe,a}createNeedle(t,e){const n=new nt(.007,t,.006);return n.translate(0,t*.42,0),new T(n,new mt({color:e}))}buildMilanDash(t){const e=new Bt;e.position.set(-.065,-.115,-.44),e.rotation.x=-.52;const n=new T(new Ht(.088,.094,.036,16),this.fairingMat);n.rotation.x=Math.PI/2,e.add(n);const s=new T(new Hn(.075,16),new mt({map:this.createAnalogDialTexture("MILAN","#ef4444","#1b202e")}));s.position.z=.021,e.add(s),this.milanNeedle=this.createNeedle(.058,16707722),this.milanNeedle.position.z=.026,e.add(this.milanNeedle);const r=new T(new nt(.1,.026,.02),t);r.position.set(0,-.09,.005),e.add(r);const a=new T(new nt(.016,.012,.006),new mt({color:16096779}));a.position.set(-.022,-.09,.016),e.add(a);const o=new T(new nt(.016,.012,.006),new mt({color:3900150}));return o.position.set(.022,-.09,.016),e.add(o),e}buildHorseDash(t){const e=new Bt;e.position.set(-.065,-.115,-.45),e.rotation.x=-.52;const n=new ve({color:14410479,flatShading:!0}),s=new T(new nt(.24,.08,.022),t);e.add(s);const r=new T(new Ht(.065,.068,.036,16),n);r.rotation.x=Math.PI/2,r.position.set(-.072,.01,.004),e.add(r);const a=new T(new Hn(.058,16),new mt({map:this.createAnalogDialTexture("KM/H","#f59e0b","#0d1b2a")}));a.position.set(-.072,.01,.024),e.add(a),this.horseSpeedNeedle=this.createNeedle(.048,3718648),this.horseSpeedNeedle.position.set(-.072,.01,.029),e.add(this.horseSpeedNeedle);const o=new T(new Ht(.065,.068,.036,16),n);o.rotation.x=Math.PI/2,o.position.set(.072,.01,.004),e.add(o);const c=new T(new Hn(.058,16),new mt({map:this.createAnalogDialTexture("RPM","#ef4444","#0d1b2a")}));c.position.set(.072,.01,.024),e.add(c),this.horseRpmNeedle=this.createNeedle(.048,16729402),this.horseRpmNeedle.position.set(.072,.01,.029),e.add(this.horseRpmNeedle);const l=new T(new nt(.02,.035,.01),new mt({color:3718648}));return l.position.set(0,-.02,.014),e.add(l),e}buildSbrDash(t){const e=new Bt;e.position.set(-.065,-.112,-.45),e.rotation.x=-.5;const n=new T(new nt(.25,.125,.03),t);e.add(n);const s=new T(new Hn(.052,16),new mt({map:this.createAnalogDialTexture("RPM","#f43f5e","#18181b")}));s.position.set(-.062,0,.018),e.add(s),this.sbrTachNeedle=this.createNeedle(.044,16498468),this.sbrTachNeedle.position.set(-.062,0,.023),e.add(this.sbrTachNeedle);const r=new T(new ue(.115,.088),new mt({map:this.dashTex}));return r.position.set(.055,0,.018),e.add(r),e}buildKlrDash(t){const e=new Bt;e.position.set(-.065,-.085,-.47),e.rotation.x=-.35;const n=new T(new nt(.2,.185,.034),t);e.add(n);const s=new T(new nt(.21,.02,.07),this.fairingMat);s.position.set(0,.095,.02),e.add(s);const r=new T(new ue(.172,.145),new mt({map:this.dashTex}));return r.position.set(0,-.004,.02),e.add(r),e}buildR1Dash(t){const e=new Bt;e.position.set(-.065,-.105,-.46),e.rotation.x=-.44;const n=new T(new nt(.27,.145,.026),t);e.add(n),this.shiftLightMesh=new T(new nt(.22,.014,.012),new mt({color:62932})),this.shiftLightMesh.position.set(0,.062,.015),e.add(this.shiftLightMesh);const s=new T(new ue(.242,.112),new mt({map:this.dashTex}));return s.position.set(0,-.008,.016),e.add(s),e}setAtmosphere(t,e){t==="night"?(this.headlightGlow.intensity=2.6,this.headlightBeam.intensity=e==="rain"?140:120,this.headlightBeam.color.setHex(15660799),this.mirrorGlassMat.color.setHex(1779781)):t==="day"?(this.headlightGlow.intensity=e==="rain"?1.4:.4,this.headlightBeam.intensity=e==="rain"?28:0,this.headlightBeam.color.setHex(16774356),this.mirrorGlassMat.color.setHex(e==="rain"?6058112:8176885)):(this.headlightGlow.intensity=1.4,this.headlightBeam.intensity=e==="rain"?45:18,this.headlightBeam.color.setHex(16771509),this.mirrorGlassMat.color.setHex(e==="rain"?6443115:10054023))}setBikeModel(t,e){this.activeBikeId=t.id;const n=Zo.find(r=>r.id===(e==null?void 0:e.paint));this.fairingMat.color.setHex((n==null?void 0:n.primaryHex)??t.primaryColor),this.accentMat.color.setHex((n==null?void 0:n.accentHex)??t.accentColor),this.barMat.color.setHex(t.style==="superbike"||t.style==="enduro"?2830138:13225689),this.turboGlowLeft.material.color.setHex(t.accentColor);for(const r of Object.keys(this.dashboards))this.dashboards[r].visible=r===t.id;this.crossbarMesh.visible=t.style==="enduro",t.style==="scooter"?(this.windscreen.visible=!1,this.handguardsGroup.visible=!1):t.style==="commuter"?(this.windscreen.visible=!0,this.windscreen.scale.set(.85,.72,1),this.windscreen.position.set(0,-.12,-.67),this.handguardsGroup.visible=!1):t.style==="sport"?(this.windscreen.visible=!0,this.windscreen.scale.set(1,1,1),this.windscreen.position.set(0,-.1,-.68),this.handguardsGroup.visible=!0):t.style==="enduro"?(this.windscreen.visible=!0,this.windscreen.scale.set(1.05,1.38,1),this.windscreen.position.set(0,-.06,-.68),this.handguardsGroup.visible=!0):(this.windscreen.visible=!0,this.windscreen.scale.set(1.25,1.15,1),this.windscreen.position.set(0,-.08,-.7),this.handguardsGroup.visible=!1),this.lastDashDraw=0,this.drawDigitalDashboard(86,t.baseTopSpeedKmh,!1,performance.now())}update(t,e,n,s,r,a,o){const c=(Math.sin(o*55)*.002+Math.cos(o*87)*.0015)*(.4+n/140),l=-e*.14,h=-e*.22;this.barPivot.rotation.y+=(l-this.barPivot.rotation.y)*Math.min(1,t*12),this.barPivot.rotation.z+=(h-this.barPivot.rotation.z)*Math.min(1,t*11);const u=r*.42;this.barPivot.rotation.x+=(u-this.barPivot.rotation.x)*Math.min(1,t*10),this.barPivot.position.y=c+r*.11,this.barPivot.position.z=r*.08;const f=Math.min(1.12,n/Math.max(120,s)),d=f*4.8%1*.65+f*.35,g=2.15-f*4.3,v=2.15-Math.min(1.08,d)*4.3;if(this.milanNeedle.rotation.z=g,this.horseSpeedNeedle.rotation.z=g,this.horseRpmNeedle.rotation.z=v,this.sbrTachNeedle.rotation.z=v,this.activeBikeId==="r1fajardo"){const S=this.shiftLightMesh.material;if(a||f>.92){const M=Math.floor(o*16)%2===0;S.color.setHex(M?16719426:62932)}else f>.7?S.color.setHex(16436245):S.color.setHex(62932)}(this.activeBikeId==="sbr200"||this.activeBikeId==="klr650"||this.activeBikeId==="r1fajardo")&&this.drawDigitalDashboard(n,s,a,performance.now());const p=this.turboGlowLeft.material,m=a?.95:0;p.opacity+=(m-p.opacity)*Math.min(1,t*14)}drawDigitalDashboard(t,e,n,s){if(s-this.lastDashDraw<70)return;this.lastDashDraw=s;const r=this.dashCtx,a=this.dashCanvas.width,o=this.dashCanvas.height,c=Math.min(1,t/Math.max(120,e)),l=Math.min(6,Math.max(1,Math.floor(c*5.6)+1));if(this.activeBikeId==="sbr200")r.fillStyle="#072a3b",r.fillRect(0,0,a,o),r.strokeStyle="#38bdf8",r.lineWidth=5,r.strokeRect(4,4,a-8,o-8),r.fillStyle="#7dd3fc",r.font="bold 20px monospace",r.textAlign="left",r.fillText("SBR 200",16,30),r.textAlign="right",r.fillText(`M:${l}`,a-16,30),r.fillStyle=n?"#fde047":"#e0f2fe",r.font="900 66px monospace",r.textAlign="center",r.fillText(String(Math.round(t)),a/2,102),r.fillStyle="#38bdf8",r.font="bold 18px monospace",r.fillText("KM/H",a/2,130);else if(this.activeBikeId==="klr650"){r.fillStyle="#291b06",r.fillRect(0,0,a,o),r.strokeStyle="#f59e0b",r.lineWidth=6,r.strokeRect(4,4,a-8,o-8),r.fillStyle="#f59e0b",r.fillRect(12,12,a-24,24),r.fillStyle="#1c1103",r.font="900 16px monospace",r.textAlign="center",r.fillText("N · EL ÁVILA · KLR650",a/2,30),r.fillStyle="#fde68a",r.font="900 58px monospace",r.textAlign="left",r.fillText(String(Math.round(t)).padStart(3,"0"),18,100),r.fillStyle="#fb923c",r.font="900 36px monospace",r.textAlign="right",r.fillText(`G${l}`,a-18,96);const h=12,u=Math.round(c*h);for(let f=0;f<h;f++)r.fillStyle=f<u?f>9?"#ef4444":"#f59e0b":"#4a3210",r.fillRect(14+f*19,114,14,18)}else{r.fillStyle="#090912",r.fillRect(0,0,a,o);const h=16,u=Math.round(c*h);for(let f=0;f<h;f++){const d=f<9?"#00f5d4":f<13?"#facc15":"#ff1e42";r.fillStyle=f<u?d:"#1e2030";const g=14+f*1.2;r.fillRect(10+f*15,36-g,11,g)}r.fillStyle=n?"#00f5d4":"#ffffff",r.font="900 68px monospace",r.textAlign="left",r.fillText(String(Math.round(t)),16,110),r.fillStyle="#7b2cbf",r.fillRect(184,52,58,66),r.fillStyle="#ffffff",r.font="900 46px monospace",r.textAlign="center",r.fillText(String(l),213,100),r.fillStyle=n?"#ff1e42":"#94a3b8",r.font="900 15px monospace",r.textAlign="left",r.fillText(n?"🔥 NITRO ACTIVO":"R1 TRACK · KM/H",16,134)}this.dashTex.needsUpdate=!0}drawPhoneScreen(t,e){if(e-this.lastPhoneDraw<85)return;this.lastPhoneDraw=e;const n=this.phoneCtx,s=this.phoneCanvas.width,r=this.phoneCanvas.height;n.fillStyle="#0e131f",n.fillRect(0,0,s,r),n.fillStyle=t.alertColor??"#128c7e",n.fillRect(0,0,s,54),n.fillStyle="#ffffff",n.font="bold 20px Arial, sans-serif",n.fillText(`MOTO-APP ${t.weatherIcon??"4G"}`,14,34),n.textAlign="right",n.fillText(t.clockText??"18:15",s-14,34),n.textAlign="left",n.font="bold 42px Arial, sans-serif",n.fillText(t.cargoEmoji,16,114),n.fillStyle="#ffd166",n.font="900 26px Arial, sans-serif",n.fillText(t.destination.slice(0,12),74,96),n.fillStyle="#9fb3c8",n.font="bold 20px Arial, sans-serif",n.fillText(`${Math.max(0,Math.round(t.remainingMeters))} m`,74,124),n.fillStyle="#1b2438",n.fillRect(16,144,s-32,92),n.strokeStyle="#00f5d4",n.lineWidth=4,n.beginPath(),n.moveTo(s/2,224),n.lineTo(s/2,160),n.stroke(),n.fillStyle="#ff595e",n.beginPath(),n.moveTo(s/2,154),n.lineTo(s/2-12,174),n.lineTo(s/2+12,174),n.closePath(),n.fill(),n.fillStyle=t.timeRemaining<10&&t.timeRemaining>0?"#ff4d4d":"#ffffff",n.font="900 34px monospace",n.textAlign="center",n.fillText(t.timeRemaining>0?`${t.timeRemaining.toFixed(1)}s`:"LISTO",s/2,284),n.fillStyle="#1f2d42",n.fillRect(14,304,s-28,78),n.fillStyle="#7bf1a8",n.font="bold 16px Arial, sans-serif",n.textAlign="left",n.fillText("💬 MENSAJE:",24,326),n.fillStyle="#ffffff",n.font="bold 17px Arial, sans-serif";const a=t.chatLine;n.fillText(a.slice(0,22),24,350),a.length>22&&n.fillText(a.slice(22,44),24,372),this.phoneTex.needsUpdate=!0}}class Ev{constructor(t){L(this,"root");L(this,"tiltPivot");L(this,"wheeliePivot");L(this,"bikeBodyGroup");L(this,"frontWheel");L(this,"rearWheel");L(this,"brakeLightMat");L(this,"brakeGlow");L(this,"turboFlameMesh");L(this,"headlightBeam");L(this,"headlightTarget");L(this,"neonLight");L(this,"neonStripMesh");L(this,"riderHelmetMat");L(this,"riderVestMat");L(this,"riderGroup");L(this,"cargoMount");L(this,"cargoModels");L(this,"activeCargo",null);L(this,"chamoRightArm");L(this,"senoraUpperBody");L(this,"tortaStack");L(this,"bombonaCylinder");L(this,"empanadasBox");L(this,"dogHead");L(this,"dogLeftEar");L(this,"dogRightEar");L(this,"wheelSpin",0);this.root=new Bt,this.tiltPivot=new Bt,this.wheeliePivot=new Bt,this.wheeliePivot.position.set(0,.34,.72),this.tiltPivot.add(this.wheeliePivot),this.root.add(this.tiltPivot);const e=new T(new ue(1.5,2.7),new mt({map:Sr(),transparent:!0,depthWrite:!1}));e.rotation.x=-Math.PI/2,e.position.set(0,.025,0),this.root.add(e),this.brakeLightMat=new mt({color:13375520}),this.bikeBodyGroup=new Bt,this.bikeBodyGroup.position.set(0,-.34,-.72),this.wheeliePivot.add(this.bikeBodyGroup);const n=new Rn(.11,.85,7);n.rotateX(Math.PI/2),this.turboFlameMesh=new T(n,new mt({color:62932,transparent:!0,opacity:.9})),this.turboFlameMesh.position.set(.28,.08,.65),this.turboFlameMesh.visible=!1,this.wheeliePivot.add(this.turboFlameMesh),this.headlightTarget=new Me,this.headlightTarget.position.set(0,-1.2,-28),this.wheeliePivot.add(this.headlightTarget),this.headlightBeam=new Ah(16774356,0,105,Math.PI/4.8,.55,1.05),this.headlightBeam.position.set(0,.62,-1.65),this.headlightBeam.target=this.headlightTarget,this.wheeliePivot.add(this.headlightBeam),this.neonLight=new Yo(62932,0,9),this.neonLight.position.set(0,.25,0),this.root.add(this.neonLight),this.neonStripMesh=new T(new ue(1.15,2.2),new mt({color:62932,transparent:!0,opacity:.48,depthWrite:!1})),this.neonStripMesh.rotation.x=-Math.PI/2,this.neonStripMesh.position.set(0,.035,0),this.neonStripMesh.visible=!1,this.root.add(this.neonStripMesh),this.riderGroup=this.buildRider(),this.riderGroup.position.set(0,-.34,-.72),this.wheeliePivot.add(this.riderGroup),this.cargoMount=new Bt,this.cargoMount.position.set(0,.58,-.2),this.wheeliePivot.add(this.cargoMount),this.cargoModels={chamo:this.buildChamoPassenger(),senora:this.buildSenoraPassenger(),torta:this.buildTortaCargo(),bombona:this.buildBombonaCargo(),empanadas:this.buildEmpanadasCargo(),perro:this.buildPerroCargo()};for(const s of Object.keys(this.cargoModels))this.cargoModels[s].visible=!1,this.cargoMount.add(this.cargoModels[s]);t.add(this.root)}buildWheel(t,e){const n=new Bt,s=new Nt({color:1381916,roughness:.88}),r=new Nt({color:13751771,roughness:.28,metalness:.78}),a=new T(new Ht(t,t,e,12),s);a.rotation.z=Math.PI/2,n.add(a);const o=new T(new Ht(t*.56,t*.56,e+.02,8),r);o.rotation.z=Math.PI/2,n.add(o);const c=new T(new nt(e+.03,t*1.1,.05),r);return n.add(c),n}setBikeModel(t,e){for(;this.bikeBodyGroup.children.length>0;)this.bikeBodyGroup.remove(this.bikeBodyGroup.children[0]);const n=Zo.find(b=>b.id===(e==null?void 0:e.paint)),s=(n==null?void 0:n.primaryHex)??t.primaryColor,r=(n==null?void 0:n.accentHex)??t.accentColor,a=Dh.find(b=>b.id===(e==null?void 0:e.neon));a!=null&&a.neonHex?(this.neonLight.color.setHex(a.neonHex),this.neonLight.intensity=5.5,this.neonStripMesh.material.color.setHex(a.neonHex),this.neonStripMesh.visible=!0):(this.neonLight.intensity=0,this.neonStripMesh.visible=!1);const o=Uh.find(b=>b.id===(e==null?void 0:e.gear));(o==null?void 0:o.helmetHex)!==void 0&&this.riderHelmetMat.color.setHex(o.helmetHex),(o==null?void 0:o.vestHex)!==void 0&&this.riderVestMat.color.setHex(o.vestHex);const c=new Ge({color:s,roughness:.24,metalness:.34,clearcoat:.92,clearcoatRoughness:.12}),l=new Ge({color:r,roughness:.26,metalness:.3,clearcoat:.85}),h=new Nt({color:1974312,roughness:.52,metalness:.42}),u=new Nt({color:14870768,roughness:.16,metalness:.92}),f=new Nt({color:1447453,roughness:.84}),d=t.style==="scooter",g=t.style==="enduro",v=t.style==="superbike",p=d?.24:g?.36:.32,m=v?.24:.16;this.frontWheel=this.buildWheel(p,.15),this.frontWheel.position.set(0,p,-.78),this.bikeBodyGroup.add(this.frontWheel),this.rearWheel=this.buildWheel(p,m),this.rearWheel.position.set(0,p,.72),this.bikeBodyGroup.add(this.rearWheel);const S=new T(new As(p+.05,.065,8,14,Math.PI*.75),c);S.rotation.y=Math.PI/2,S.rotation.z=.35,S.position.set(0,p,-.78),this.bikeBodyGroup.add(S);for(const b of[-.11,.11]){const x=new T(new Ht(.024,.024,.78,8),u);x.position.set(b,p+.38,-.64),x.rotation.x=-.32,this.bikeBodyGroup.add(x)}if(d){const b=new T(new nt(.48,.08,.88),h);b.position.set(0,.32,-.1),this.bikeBodyGroup.add(b);const x=new T(new te(.25,.44,8,14),c);x.scale.set(1.05,1,.55),x.position.set(0,.68,-.58),x.rotation.x=-.22,this.bikeBodyGroup.add(x);const P=new T(new te(.27,.62,8,14),c);P.rotation.x=Math.PI/2,P.scale.set(1.05,1,.85),P.position.set(0,.58,.42),this.bikeBodyGroup.add(P);const H=new T(new te(.28,.52,6,12),l);H.rotation.x=Math.PI/2,H.scale.set(1.04,1,.25),H.position.set(0,.62,.42),this.bikeBodyGroup.add(H);const B=new T(new te(.21,.62,6,12),f);B.rotation.x=Math.PI/2,B.scale.set(1.05,1,.42),B.position.set(0,.84,.35),this.bikeBodyGroup.add(B)}else{const b=v?.54:.4,x=new T(new te(.19,.52,6,12),h);x.rotation.x=Math.PI/2,x.position.set(0,.54,-.02),this.bikeBodyGroup.add(x);const P=new T(new te(b*.52,.92,8,14),c);P.rotation.x=Math.PI/2,P.scale.set(1,1,.82),P.position.set(0,g?.78:.68,-.04),this.bikeBodyGroup.add(P);const H=new T(new te(b*.52,.34,8,14),l);H.rotation.x=Math.PI/2,H.scale.set(1.02,1,.68),H.position.set(0,g?.99:.89,-.25),this.bikeBodyGroup.add(H);const B=new T(new te(.18,.62,6,12),f);B.rotation.x=Math.PI/2,B.scale.set(1.05,1,.42),B.position.set(0,g?.96:.86,.34),this.bikeBodyGroup.add(B);const q=new T(new te(v?.26:.18,.24,8,12),c);if(q.rotation.x=Math.PI/2+.35,q.position.set(0,g?1.06:.94,-.68),this.bikeBodyGroup.add(q),t.style!=="commuter"){const k=new T(new Ht(.22,.24,g?.34:.24,12,1,!0,-Math.PI*.38,Math.PI*.76),new Ge({color:988970,roughness:.08,clearcoat:1,transparent:!0,opacity:.7,side:fn}));k.rotation.y=Math.PI,k.rotation.x=.42,k.position.set(0,g?1.24:1.1,-.66),this.bikeBodyGroup.add(k)}const J=new T(new nt(.46,.04,.44),u);J.position.set(0,g?.94:.84,.86),this.bikeBodyGroup.add(J)}const M=g?1.16:d?1.04:1.06,_=new T(new Ht(.024,.024,.88,10),v?h:u);_.rotation.z=Math.PI/2,_.position.set(0,M,-.54),this.bikeBodyGroup.add(_);for(const b of[-1,1]){const x=new T(new te(.04,.08,6,8),h);x.rotation.z=Math.PI/2,x.position.set(b*.44,M+.14,-.56),this.bikeBodyGroup.add(x)}const I=new T(new Ht(.06,.08,.92,12),u);I.rotation.x=Math.PI/2-.15,I.position.set(.28,.46,.46),this.bikeBodyGroup.add(I);const R=new T(new _e(.13,12,10),new mt({color:16775372}));R.position.set(0,g?1.04:.9,-.9),this.bikeBodyGroup.add(R);const C=new T(new te(.055,.22,6,8),this.brakeLightMat);C.rotation.z=Math.PI/2,C.position.set(0,d?.72:.84,.95),this.bikeBodyGroup.add(C),this.brakeGlow=dn("rgba(255,50,65,0.95)","rgba(255,0,25,0.35)",.95,.95,.45),this.brakeGlow.position.set(0,d?.72:.84,1.04),this.bikeBodyGroup.add(this.brakeGlow);const D=new T(new ue(.34,.19),new mt({map:yr(!1)}));D.position.set(0,d?.54:.64,.99),this.bikeBodyGroup.add(D),this.turboFlameMesh.material.color.setHex(t.accentColor)}buildRider(){const t=new Bt,e=new Nt({color:1976635,roughness:.72});this.riderVestMat=new Nt({color:16769075,roughness:.48});const n=new Nt({color:1981023,roughness:.82});this.riderHelmetMat=new Ge({color:988970,roughness:.16,metalness:.25,clearcoat:1});const s=new mt({color:3718648}),r=new T(new te(.22,.3,6,12),e);r.position.set(0,1.2,-.02),r.rotation.x=-.28,t.add(r);const a=new T(new Ht(.23,.21,.36,12),this.riderVestMat);a.position.set(0,1.2,-.01),a.rotation.x=-.28,t.add(a);const o=new T(new _e(.2,14,12),this.riderHelmetMat);o.position.set(0,1.62,-.14),t.add(o);const c=new T(new te(.05,.18,6,8),s);c.rotation.z=Math.PI/2,c.position.set(0,1.62,-.3),t.add(c);for(const l of[-1,1]){const h=new T(new te(.068,.42,6,8),e);h.rotation.x=Math.PI/2+.22,h.rotation.z=l*.18,h.position.set(l*.29,1.24,-.32),t.add(h);const u=new T(new te(.085,.36,6,8),n);u.position.set(l*.24,.68,-.08),u.rotation.x=-.32,t.add(u)}return t}buildChamoPassenger(){const t=new Bt,e=new Nt({color:15680580,roughness:.72}),n=new Nt({color:959977,roughness:.58}),s=new Nt({color:3359061,roughness:.82}),r=new Ge({color:16436245,roughness:.18,clearcoat:1}),a=new T(new te(.21,.28,6,12),e);a.position.set(0,.32,.14),a.rotation.x=-.15,t.add(a);const o=new T(new te(.17,.22,6,10),n);o.scale.set(1.1,1,.68),o.position.set(0,.34,.34),o.rotation.x=-.15,t.add(o);const c=new T(new _e(.19,14,12),r);c.position.set(0,.72,.08),t.add(c);const l=new T(new te(.062,.32,6,8),e);l.rotation.x=Math.PI/2,l.position.set(-.26,.34,-.06),t.add(l);const h=new te(.062,.34,6,8);h.translate(0,.2,0),this.chamoRightArm=new T(h,e),this.chamoRightArm.position.set(.28,.44,.12),this.chamoRightArm.rotation.z=-.4,t.add(this.chamoRightArm);for(const u of[-1,1]){const f=new T(new te(.08,.32,6,8),s);f.position.set(u*.25,-.1,.06),t.add(f)}return t}buildSenoraPassenger(){const t=new Bt,e=new Nt({color:11032055,roughness:.72}),n=new Nt({color:3868516,roughness:.8}),s=new Nt({color:14870768,roughness:.75}),r=new Nt({color:14261106,roughness:.65}),a=new Ge({color:16007006,roughness:.32,clearcoat:.6});this.senoraUpperBody=new Bt,this.senoraUpperBody.position.set(0,.06,.14);const o=new T(new te(.22,.26,6,12),e);o.position.set(0,.24,0),this.senoraUpperBody.add(o);const c=new T(new _e(.18,14,12),r);c.position.set(0,.62,-.02),this.senoraUpperBody.add(c);const l=new T(new _e(.12,10,10),s);l.position.set(0,.68,.14),this.senoraUpperBody.add(l);const h=new T(new _e(.19,12,10),a);h.scale.set(1,.75,1),h.position.set(0,.69,-.01),this.senoraUpperBody.add(h);for(const f of[-1,1]){const d=new T(new te(.06,.34,6,8),e);d.rotation.x=Math.PI/2,d.position.set(f*.27,.28,-.18),this.senoraUpperBody.add(d)}const u=new T(new te(.11,.14,6,10),a);u.scale.set(.6,1,1.15),u.position.set(.32,.12,.08),this.senoraUpperBody.add(u),t.add(this.senoraUpperBody);for(const f of[-1,1]){const d=new T(new te(.08,.3,6,8),n);d.position.set(f*.24,-.12,.06),t.add(d)}return t}buildTortaCargo(){const t=new Bt,e=new Nt({color:16317180,roughness:.7}),n=new Nt({color:16436245,roughness:.6}),s=new Nt({color:16020150,roughness:.45}),r=new Nt({color:16773618,roughness:.35}),a=new mt({color:16638023}),o=new T(new nt(.66,.08,.66),e);o.position.set(0,.02,.28),t.add(o);const c=new T(new nt(.68,.1,.08),n);c.position.set(0,.02,.28),t.add(c),this.tortaStack=new Bt,this.tortaStack.position.set(0,.06,.28);const l=new T(new Ht(.28,.29,.22,12),s);l.position.y=.11,this.tortaStack.add(l);const h=new T(new Ht(.2,.21,.19,12),r);h.position.y=.31,this.tortaStack.add(h);const u=new T(new Ht(.13,.14,.15,12),s);u.position.y=.47,this.tortaStack.add(u);for(const f of[-.06,0,.06]){const d=new T(new Ht(.015,.015,.12,6),r);d.position.set(f,.6,0),this.tortaStack.add(d);const g=new T(new _e(.026,6,6),a);g.position.set(f,.68,0),this.tortaStack.add(g)}return t.add(this.tortaStack),t}buildBombonaCargo(){const t=new Bt,e=new Nt({color:9741240,roughness:.4,metalness:.65}),n=new Nt({color:165063,roughness:.45,metalness:.4}),s=new Nt({color:16436245,roughness:.8});this.bombonaCylinder=new Bt,this.bombonaCylinder.position.set(0,.04,.3);const r=new T(new Ht(.24,.24,.64,12),e);r.position.y=.34,this.bombonaCylinder.add(r);const a=new T(new Ht(.246,.246,.16,12),n);a.position.y=.48,this.bombonaCylinder.add(a);const o=new T(new _e(.235,10,8),e);o.scale.set(1,.45,1),o.position.y=.66,this.bombonaCylinder.add(o);const c=new T(new Ht(.14,.15,.12,8,1,!0),n);c.position.y=.76,this.bombonaCylinder.add(c);for(const l of[.22,.44]){const h=new T(new As(.255,.02,6,14),s);h.rotation.x=Math.PI/2,h.position.y=l,this.bombonaCylinder.add(h)}return t.add(this.bombonaCylinder),t}buildEmpanadasCargo(){const t=new Bt,e=new Nt({color:16347926,roughness:.48,flatShading:!0}),n=new Nt({color:16707722,roughness:.5}),s=new Nt({color:15357964,roughness:.45});this.empanadasBox=new Bt,this.empanadasBox.position.set(0,.04,.28);const r=new T(new nt(.62,.58,.54),e);r.position.y=.3,this.empanadasBox.add(r);const a=new T(new nt(.64,.12,.56),n);a.position.y=.32,this.empanadasBox.add(a);const o=new T(new nt(.65,.08,.57),s);o.position.y=.61,this.empanadasBox.add(o);const c=new mt({color:16777215,transparent:!0,opacity:.55});for(const l of[-.14,0,.14]){const h=new T(new _e(.06,6,6),c);h.position.set(l,.74+Math.abs(l)*.4,0),this.empanadasBox.add(h)}return t.add(this.empanadasBox),t}buildPerroCargo(){const t=new Bt,e=new Nt({color:959977,roughness:.65,flatShading:!0}),n=new Nt({color:14251782,roughness:.8,flatShading:!0}),s=new Nt({color:16639626,roughness:.8}),r=new mt({color:988970}),a=new T(new nt(.46,.48,.34),e);a.position.set(0,.28,.14),t.add(a),this.dogHead=new Bt,this.dogHead.position.set(0,.66,.14);const o=new T(new nt(.32,.28,.3),n);this.dogHead.add(o);const c=new T(new nt(.18,.12,.14),s);c.position.set(0,-.04,.18),this.dogHead.add(c);const l=new T(new nt(.08,.06,.06),r);l.position.set(0,.01,.25),this.dogHead.add(l);const h=new T(new nt(.34,.09,.06),r);h.position.set(0,.05,.15),this.dogHead.add(h);const u=new nt(.1,.22,.12);u.translate(-.04,-.09,0),this.dogLeftEar=new T(u,n),this.dogLeftEar.position.set(-.16,.1,0),this.dogHead.add(this.dogLeftEar);const f=new nt(.1,.22,.12);return f.translate(.04,-.09,0),this.dogRightEar=new T(f,n),this.dogRightEar.position.set(.16,.1,0),this.dogHead.add(this.dogRightEar),t.add(this.dogHead),t}setCargo(t){this.activeCargo=t;for(const e of Object.keys(this.cargoModels))this.cargoModels[e].visible=e===t}setAtmosphere(t,e){t==="night"?(this.headlightBeam.intensity=e==="rain"?165:145,this.headlightBeam.color.setHex(15660799)):t==="day"?(this.headlightBeam.intensity=e==="rain"?32:0,this.headlightBeam.color.setHex(16774356)):(this.headlightBeam.intensity=e==="rain"?50:22,this.headlightBeam.color.setHex(16771509))}setVisible(t){this.root.visible=t}update(t,e,n,s,r,a,o,c,l,h,u,f=0){this.root.position.set(e,0,0);const d=f>0?Math.sin(u*22)*.32*f:0,g=f>0?Math.cos(u*22)*.18*f:0,v=-n*.34+g;this.tiltPivot.rotation.z+=(v-this.tiltPivot.rotation.z)*Math.min(1,t*12),this.tiltPivot.rotation.y+=(-n*.08+d-this.tiltPivot.rotation.y)*Math.min(1,t*12);const p=r*.48;if(this.wheeliePivot.rotation.x+=(p-this.wheeliePivot.rotation.x)*Math.min(1,t*10),this.wheelSpin-=s*t*2.8,this.frontWheel&&(this.frontWheel.rotation.x=this.wheelSpin),this.rearWheel&&(this.rearWheel.rotation.x=this.wheelSpin),this.brakeLightMat.color.setHex(o?16720418:10031642),this.brakeGlow){const m=this.brakeGlow.material;m.opacity=o?.95:.38,this.brakeGlow.scale.setScalar(o?1.45:.85)}if(this.turboFlameMesh.visible=a,a){const m=.8+Math.sin(u*65)*.28;this.turboFlameMesh.scale.set(1,1,m)}if(this.activeCargo==="torta"){const m=(100-c)/100*.36,S=-n*.24+Math.sin(u*14)*.04;this.tortaStack.rotation.z+=(S+m-this.tortaStack.rotation.z)*Math.min(1,t*9)}else if(this.activeCargo==="chamo"){const S=h>65||a||r>.3?-2.6+Math.sin(u*18)*.35:-.45;this.chamoRightArm.rotation.z+=(S-this.chamoRightArm.rotation.z)*Math.min(1,t*10)}else if(this.activeCargo==="senora"){const m=l/100,S=-.15-m*.45;this.senoraUpperBody.rotation.x+=(S-this.senoraUpperBody.rotation.x)*Math.min(1,t*8),this.senoraUpperBody.rotation.z=m>.4?Math.sin(u*36)*.08*m:0}else if(this.activeCargo==="bombona"){const m=l/100*.08;this.bombonaCylinder.rotation.z=-n*.1+Math.sin(u*28)*m}else if(this.activeCargo==="empanadas")this.empanadasBox.rotation.z=-n*.14,this.empanadasBox.position.y=.04+Math.sin(u*16)*.015;else if(this.activeCargo==="perro"){const m=.35+Math.sin(u*(14+s*.4))*.45;this.dogLeftEar.rotation.z=-m,this.dogRightEar.rotation.z=m,this.dogHead.rotation.y=-n*.45+Math.sin(u*4)*.12,this.dogHead.position.y=.66+(h>60?Math.abs(Math.sin(u*12))*.06:0)}}}class Av{constructor(t){L(this,"scene");L(this,"vehicles",[]);L(this,"hazards",[]);L(this,"nextId",1);L(this,"spawnDistAccum",0);L(this,"oncomingDistAccum",0);L(this,"hazardDistAccum",0);L(this,"oilDistAccum",0);L(this,"alcabalaDistAccum",0);L(this,"oilTexture",null);L(this,"clock",0);this.scene=t}clear(){for(const t of this.vehicles)this.scene.remove(t.mesh);for(const t of this.hazards)this.scene.remove(t.mesh);this.vehicles=[],this.hazards=[],this.spawnDistAccum=0,this.oncomingDistAccum=0,this.hazardDistAccum=0,this.oilDistAccum=0,this.alcabalaDistAccum=0}spawnTrancaJam(){const e=Math.floor(Math.random()*kn.length);for(let n=0;n<kn.length;n++){if(n===e)continue;const s=kn[n]+(Math.random()-.5)*.3,r=-215-n%2*5.5,a=["sedan","suv","buseta","taxi"],o=a[Math.floor(Math.random()*a.length)];this.spawnVehicleAtX(s,r,o,!1);const c=this.vehicles[this.vehicles.length-1];c&&(c.speedMs=6.5)}}createPiqueRivalMesh(){const{group:t}=this.buildVehicleMesh("moto",!1),e=new T(new Ds(.38,0),new mt({color:16436245}));return e.position.set(0,2.45,0),e.name="rivalBeacon",t.add(e),this.scene.add(t),t}seedInitialTraffic(){const t=[-68,-112,-156,-204,-252];for(let e=0;e<t.length;e++){const n=t[e],s=Math.floor(Math.random()*kn.length),r=kn[s]+(Math.random()-.5)*.55,a=e===1?"moto":Math.random()<.22?"buseta":void 0;this.spawnVehicleAtX(r,n,a,!1)}this.spawnVehicleAtX(Ta,-185,"sedan",!0)}applyHornWave(t,e,n,s){let r=0,a=0;for(const o of this.vehicles)if(!(o.kind==="accidentado"||o.oncoming)&&o.z<-2&&o.z>-e){const c=o.x-t;if(Math.abs(c)<4.8){const l=o.kind==="buseta"||o.kind==="suv"?-.18:o.kind==="moto"?.22:0,h=Ie.clamp(s+l,.22,.92);if(Math.random()>h){a++;continue}const u=c>=0?1:-1;o.laneChangeDir===-u&&(o.laneChangeDir=0,o.laneChangeTimer=0),o.hornNudgeOffset=Ie.clamp(o.hornNudgeOffset+u*n,-1.55,1.55),o.targetX=Ie.clamp(o.x+u*n,Eo+1.35,Ts-1.1),r++}}return{nudged:r,ignored:a}}update(t,e,n,s,r){this.clock+=t;const a={nearMisses:[],crashes:[],potholeHits:0,potholeWheelies:0,oilHits:0,alcabalasDodged:0},o=e*t;this.spawnDistAccum+=o,this.oncomingDistAccum+=o,this.hazardDistAccum+=o,this.oilDistAccum+=o,this.alcabalaDistAccum+=o;const c=Math.max(25,39-r*4.5);this.spawnDistAccum>=c&&this.vehicles.length<20&&(this.spawnDistAccum=0,this.spawnTrafficWave(r));const l=Math.max(58,92-r*10);if(this.oncomingDistAccum>=l){this.oncomingDistAccum=0;const v=-285-Math.random()*25;if(!this.vehicles.some(m=>m.oncoming&&Math.abs(m.z-v)<48)){const m=["sedan","suv","pickup","taxi"],S=m[Math.floor(Math.random()*m.length)];this.spawnVehicleAtX(Ta-.15+(Math.random()-.5)*.25,v,S,!0)}}const h=Math.max(66,98-r*10);this.hazardDistAccum>=h&&(this.hazardDistAccum=0,this.spawnPothole(-265-Math.random()*40));const u=Math.max(92,145-r*14);this.oilDistAccum>=u&&(this.oilDistAccum=0,this.spawnOilSlick(-275-Math.random()*35));const f=420-r*35;this.alcabalaDistAccum>=f&&(this.alcabalaDistAccum=0,this.spawnAlcabala(-305));const d=.48,g=1.08;for(let v=this.vehicles.length-1;v>=0;v--){const p=this.vehicles[v],m=e-p.speedMs;if(p.z+=m*t,p.kind==="accidentado"){const b=Math.floor(this.clock*5)%2===0;p.blinkerLeft&&(p.blinkerLeft.visible=b),p.blinkerRight&&(p.blinkerRight.visible=b)}if(!p.oncoming&&(p.kind==="buseta"||p.kind==="pickup"||p.kind==="suv"||p.kind==="moto")&&p.z>-120&&p.z<-28){const b=p.kind==="moto"?.48:p.kind==="buseta"?.36:.16;if(p.laneChangeTimer===0&&p.laneChangeDir===0&&Math.random()<t*b){const x=p.x>1.7?-1:1,P=p.x+x*Sl;P>=-3.6&&P<=7&&(p.laneChangeDir=x,p.laneChangeTimer=p.kind==="moto"?.55:.72)}}if(p.laneChangeTimer>0){p.laneChangeTimer-=t;const b=Math.floor(this.clock*12)%2===0;p.blinkerLeft&&(p.blinkerLeft.visible=p.laneChangeDir<0&&b),p.blinkerRight&&(p.blinkerRight.visible=p.laneChangeDir>0&&b),p.laneChangeTimer<=0&&p.laneChangeDir!==0&&(p.targetX=Ie.clamp(p.x+p.laneChangeDir*Sl,-3.5,6.9),p.laneChangeDir=0,p.blinkerLeft&&(p.blinkerLeft.visible=!1),p.blinkerRight&&(p.blinkerRight.visible=!1))}const S=p.x;p.x+=(p.targetX-p.x)*Math.min(1,t*(p.kind==="moto"?6.2:4.5));const M=(p.x-S)/Math.max(.001,t);p.mesh.position.set(p.x,0,p.z);const _=p.oncoming?Math.PI:0;p.mesh.rotation.y=_+Ie.clamp(-M*.03,-.14,.14),p.kind==="moto"&&(p.mesh.rotation.z=Ie.clamp(-M*.055,-.34,.34));const I=p.width*.5,R=p.length*.5,C=Math.abs(p.z)<R+g,D=Math.abs(p.x-n);if(!p.hit&&C&&D<I+d)p.hit=!0,a.crashes.push({source:"vehicle",x:p.x});else if(!p.hit&&!p.nearMissed&&p.z>-.5&&p.z<R+3.2&&e>12&&D>=I+d&&D<I+d+1.42){p.nearMissed=!0;const b=1-(D-(I+d))/1.38;a.nearMisses.push({vehicle:p,tightness:b})}(p.z>24||p.z<-340)&&(this.scene.remove(p.mesh),this.vehicles.splice(v,1))}for(let v=this.hazards.length-1;v>=0;v--){const p=this.hazards[v];if(p.z+=e*t,p.mesh.position.z=p.z,p.kind==="alcabala"&&p.sirenRed&&p.sirenBlue){const M=Math.floor(this.clock*8)%2===0;p.sirenRed.material.color.setHex(M?16720418:4458504),p.sirenBlue.material.color.setHex(M?529732:2263295),p.officerArms&&p.officerArms.forEach((_,I)=>{_.rotation.z=(I===0?-2.45:2.35)+Math.sin(this.clock*9+I*1.4)*.32})}const m=Math.abs(p.x-n),S=Math.abs(p.z)<p.length*.5+g;!p.resolved&&S&&m<p.width*.5+d?(p.resolved=!0,p.kind==="pothole"?s?a.potholeWheelies++:a.potholeHits++:p.kind==="oil"?a.oilHits++:p.kind==="alcabala"&&a.crashes.push({source:"alcabala",x:p.x})):!p.resolved&&p.kind==="alcabala"&&p.z>p.length*.5+2.5&&(p.resolved=!0,e>22&&a.alcabalasDodged++),p.z>24&&(this.scene.remove(p.mesh),this.hazards.splice(v,1))}return a}spawnTrafficWave(t){const e=-265-Math.random()*25,n=Math.random(),s=n<.12+t*.08?3:n<.72?2:1,r=[...kn];if(Math.random()<.3){const o=[-1.7,1.7,5.1];r[Math.floor(Math.random()*r.length)]=o[Math.floor(Math.random()*o.length)]}const a=r.sort(()=>Math.random()-.5).slice(0,s);for(let o=0;o<a.length;o++){const c=e-o*(16+Math.random()*14),l=(Math.random()-.5)*.65,h=Ie.clamp(a[o]+l,Eo+1.4,7.2);this.vehicles.some(f=>!f.oncoming&&Math.abs(f.x-h)<2.6&&Math.abs(f.z-c)<24)||this.spawnVehicleAtX(h,c,void 0,!1)}if(Math.random()<.24+t*.05){const o=bl[0],c=e-18-Math.random()*20;this.vehicles.some(h=>Math.abs(h.x-o)<2.5&&Math.abs(h.z-c)<34)||this.spawnVehicleAtX(o,c,Math.random()<.75?"accidentado":"taxi",!1)}}spawnVehicleAtX(t,e,n,s=!1){let r=n??"sedan";if(!n){const f=Math.random();f<.16?r="moto":f<.32?r="buseta":f<.54?r="suv":f<.68?r="taxi":f<.82?r="pickup":r="sedan"}const{group:a,width:o,length:c,blinkerLeft:l,blinkerRight:h}=this.buildVehicleMesh(r,s);a.position.set(t,0,e),s&&(a.rotation.y=Math.PI),this.scene.add(a);const u=s?-(14+Math.random()*6):r==="accidentado"?0:r==="moto"?15+Math.random()*4.5:r==="buseta"?9+Math.random()*3:10.5+Math.random()*4.5;this.vehicles.push({id:this.nextId++,kind:r,oncoming:s,mesh:a,x:t,targetX:t,z:e,speedMs:u,width:o,length:c,nearMissed:!1,hit:!1,laneChangeTimer:0,laneChangeDir:0,blinkerLeft:l,blinkerRight:h,hornNudgeOffset:0})}buildVehicleMesh(t,e=!1){const n=new Bt,s=yl(),r=new Nt({color:1447452,roughness:.86,metalness:.08}),a=new Nt({color:14870768,roughness:.2,metalness:.88}),o=new Nt({color:2106157,roughness:.52,metalness:.35}),c=new Ge({color:989740,roughness:.08,metalness:.35,clearcoat:1,clearcoatRoughness:.06}),l=new mt({color:16720946}),h=new mt({map:Sr(),transparent:!0,depthWrite:!1}),u=(k,X)=>{const z=new T(new ue(k*1.32,X*1.18),h);z.rotation.x=-Math.PI/2,z.position.y=.025,n.add(z)},f=(k,X,z,st,ut)=>{const ft=new T(new Ht(st,st,ut,16),r);ft.rotation.z=Math.PI/2,ft.position.set(k,X,z),n.add(ft);const Dt=new T(new Ht(st*.56,st*.56,ut+.02,12),a);Dt.rotation.z=Math.PI/2,Dt.position.set(k,X,z),n.add(Dt)};if(t==="moto"){u(.96*1.15,2.35*1.1);const z=[14034984,1928150,15906565,2853438,2042167],st=new Ge({color:z[Math.floor(Math.random()*z.length)],roughness:.25,metalness:.35,clearcoat:.85}),ut=[1976635,16769075,15087942,2450411],ft=new Nt({color:ut[Math.floor(Math.random()*ut.length)],roughness:.72}),Dt=new Ge({color:Math.random()<.5?1120295:16317180,roughness:.16,metalness:.2,clearcoat:1});for(const Q of[-.78,.78])f(0,.34,Q,.34,.16);const qt=new T(new te(.22,.55,6,12),st);qt.rotation.x=Math.PI/2,qt.position.set(0,.82,-.18),n.add(qt);const Y=new T(new te(.18,.45,6,10),o);Y.rotation.x=Math.PI/2,Y.position.set(0,.52,.05),n.add(Y);for(const Q of[-.11,.11]){const gt=new T(new Ht(.025,.025,.72,8),a);gt.position.set(Q,.68,-.62),gt.rotation.x=-.34,n.add(gt)}const at=new T(new Ht(.06,.075,.85,10),a);at.rotation.x=Math.PI/2-.14,at.position.set(.25,.44,.48),n.add(at);const St=new T(new Ht(.024,.024,.86,8),o);St.rotation.z=Math.PI/2,St.position.set(0,1.05,-.52),n.add(St);const ot=new T(new nt(.24,.12,.08),l);ot.position.set(0,.82,.9),n.add(ot);const Pt=dn("rgba(255,60,70,0.9)","rgba(255,0,30,0.35)",.9,.9,.65);Pt.position.set(0,.82,.98),n.add(Pt);const Ut=new T(new ue(.32,.18),new mt({map:yr(!1)}));Ut.position.set(0,.62,.94),n.add(Ut);const It=new T(new _e(.12,10,10),new mt({color:16775369}));It.position.set(0,.92,-.82),n.add(It);const Gt=new mt({color:16758531}),Z=new T(new _e(.07,8,8),Gt);Z.position.set(-.28,.8,.86),Z.visible=!1,n.add(Z);const rt=new T(new _e(.07,8,8),Gt);rt.position.set(.28,.8,.86),rt.visible=!1,n.add(rt);const E=new T(new te(.24,.34,6,12),ft);E.position.set(0,1.24,.08),E.rotation.x=-.24,n.add(E);const pt=new T(new _e(.21,14,12),Dt);if(pt.position.set(0,1.72,-.02),n.add(pt),Math.random()<.45){const Q=[16731471,16747520,1096065],gt=new Nt({color:Q[Math.floor(Math.random()*Q.length)],roughness:.55}),ct=new T(new nt(.52,.54,.42),gt);ct.position.set(0,1.32,.42),n.add(ct)}return{group:n,width:.96,length:2.35,blinkerLeft:Z,blinkerRight:rt}}if(t==="buseta"){u(2.48,6.9);const z=new Ge({color:16052970,roughness:.3,metalness:.15,clearcoat:.75,clearcoatRoughness:.2}),st=[14034984,30646,2792847,16219904],ut=new Ge({color:st[Math.floor(Math.random()*st.length)],roughness:.25,metalness:.25,clearcoat:.8}),ft=new T(s.busetaBody,z);n.add(ft);const Dt=new T(new nt(2.48+.06,.24,.22),a);Dt.position.set(0,.5,6.9*.5+.04),n.add(Dt);const qt=new T(new nt(2.48+.03,.44,6.9*.94),ut);qt.position.set(0,1.18,.02),n.add(qt);const Y=new T(new nt(2.48+.02,.62,6.9*.78),c);Y.position.set(0,1.94,.05),n.add(Y);const at=new T(new ue(2.48*.8,.78),new mt({map:hv()}));at.position.set(0,1.92,6.9*.5+.04),n.add(at);const St=new T(new ue(.68,.34),new mt({map:yr(!0)}));St.position.set(0,.84,6.9*.5+.05),n.add(St);const ot=new T(new te(.55,1.4,6,12),new Nt({color:14410479,roughness:.42}));ot.rotation.x=Math.PI/2,ot.scale.set(1.1,.32,1),ot.position.set(0,2.66,-.35),n.add(ot);const Pt=new mt({color:16758531});let Ut,It;for(const Gt of[-1,1]){const Z=new T(new nt(.46,.22,.08),l);Z.position.set(Gt*.86,.88,6.9*.5+.04),n.add(Z);const rt=dn("rgba(255,55,65,0.9)","rgba(255,0,20,0.3)",1.15,1.15,.6);rt.position.set(Gt*.86,.88,6.9*.5+.14),n.add(rt);const E=new T(new _e(.08,8,8),l);E.position.set(Gt*1,2.46,6.9*.5+.02),n.add(E);const pt=new T(new nt(.32,.22,.1),Pt);pt.position.set(Gt*1.02,1.16,6.9*.5+.06),pt.visible=!1,n.add(pt),Gt<0?Ut=pt:It=pt}for(const Gt of[-1,1])for(const Z of[-2.15,2.15])f(Gt*1.14,.42,Z,.42,.3);return{group:n,width:2.48,length:6.9,blinkerLeft:Ut,blinkerRight:It}}const d=[13187899,2450411,15067115,1483594,9584654,4674921,14711391,1976635],g=[1120295,16317180,3359061,417606,8917815,9741240],v=t==="taxi"?16173326:t==="accidentado"?9279918:t==="suv"?g[Math.floor(Math.random()*g.length)]:t==="pickup"?Math.random()<.5?15857145:3098712:d[Math.floor(Math.random()*d.length)],p=t==="suv"?2.16:t==="pickup"?2.12:1.98,m=t==="suv"||t==="pickup"?4.8:4.32;u(p,m);const S=new Ge({color:v,roughness:.26,metalness:.32,clearcoat:.9,clearcoatRoughness:.14});if(t==="suv"){n.add(new T(s.suvBody,S)),n.add(new T(s.suvCabin,c));const k=new T(new nt(1.74,.08,2.38),S);k.position.set(0,1.97,.58),n.add(k);for(const st of[-1,1]){const ut=new T(new Ht(.035,.035,2.25,8),a);ut.rotation.x=Math.PI/2,ut.position.set(st*.78,2.06,.58),n.add(ut)}const X=new T(new Ht(.38,.38,.24,16),r);X.rotation.x=Math.PI/2,X.position.set(.32,1.16,m*.5+.14),n.add(X);const z=new T(new Ht(.28,.28,.26,14),S);z.rotation.x=Math.PI/2,z.position.set(.32,1.16,m*.5+.15),n.add(z)}else if(t==="pickup"){n.add(new T(s.pickupBody,S)),n.add(new T(s.pickupCabin,c));const k=new T(new nt(1.7,.08,.85),S);k.position.set(0,1.88,-.25),n.add(k);const X=new T(new nt(1.76,.08,1.9),o);X.position.set(0,1.21,1.28),n.add(X);const z=new T(new As(.75,.055,8,14,Math.PI),o);z.position.set(0,1.16,.35),n.add(z)}else{n.add(new T(s.sedanBody,S)),n.add(new T(s.sedanCabin,c));const k=new T(new nt(1.48,.07,1.24),S);if(k.position.set(0,1.61,.14),n.add(k),t==="taxi"){const X=new T(new te(.11,.34,6,10),new mt({color:16774064}));X.rotation.z=Math.PI/2,X.position.set(0,1.74,.05),n.add(X)}}const M=new T(new nt(p+.02,.22,.16),o);M.position.set(0,.42,m*.5+.04),n.add(M);const _=new T(new nt(p+.02,.22,.16),o);_.position.set(0,.42,-(m*.5+.04)),n.add(_);const I=new T(new Ht(.055,.055,.24,10),a);I.rotation.x=Math.PI/2,I.position.set(p*.32,.34,m*.5+.12),n.add(I);for(const k of[-1,1]){const X=new T(new te(.06,.12,6,8),S);X.rotation.z=Math.PI/2,X.position.set(k*(p*.5+.06),t==="suv"?1.34:1.12,-.52),n.add(X)}const R=new mt({color:16758531});let C,D;const b=t==="suv"?.94:.8;for(const k of[-1,1]){const X=new T(new nt(.42,.16,.06),l);X.position.set(k*(p*.35),b,m*.5+.04),n.add(X);const z=dn("rgba(255,55,70,0.9)","rgba(255,0,25,0.3)",1.05,1.05,.58);if(z.position.set(k*(p*.35),b,m*.5+.14),n.add(z),t==="pickup"||t==="suv"||t==="accidentado"){const st=new T(new nt(.26,.16,.08),R);st.position.set(k*(p*.42),b+.18,m*.5+.06),st.visible=t==="accidentado",n.add(st),k<0?C=st:D=st}}if(t==="accidentado"){const k=new T(new Rn(.26,.85,12),new Nt({color:16734751,roughness:.55}));k.position.set(0,.42,m*.5+2.2),n.add(k)}const x=yr(t==="taxi"),P=new mt({map:x}),H=new T(new ue(.62,.31),P);H.position.set(t==="suv"?-.44:0,t==="suv"?.78:.68,m*.5+.05),n.add(H);const B=new T(new ue(.62,.31),P);B.rotation.y=Math.PI,B.position.set(0,.64,-(m*.5+.05)),n.add(B);const q=new mt({color:e?16777215:16707722});for(const k of[-1,1]){const X=new T(new nt(e?.44:.34,e?.2:.15,.08),q);if(X.position.set(k*(p*.35),t==="suv"?.92:.76,-(m*.5+.04)),n.add(X),e){const z=dn("rgba(255,255,235,1)","rgba(255,230,140,0.45)",2.4,2.4,.9);z.position.set(k*(p*.35),t==="suv"?.92:.76,-(m*.5+.2)),n.add(z)}}const J=t==="suv"||t==="pickup"?.39:.34;for(const k of[-1,1])for(const X of[-m*.31,m*.31])f(k*(p*.47),J,X,J,.25);return{group:n,width:p,length:m,blinkerLeft:C,blinkerRight:D}}spawnPothole(t){const e=[...kn,-1.7,1.7,5.1,...bl],n=e[Math.floor(Math.random()*e.length)]+(Math.random()-.5)*.5,s=new Bt,r=new T(new Ht(1.15,1.25,.06,7),new ve({color:16036890,flatShading:!0}));r.position.y=.03,s.add(r);const a=new T(new Ht(.95,.95,.08,7),new mt({color:723472}));a.position.y=.04,s.add(a);const o=new T(new Rn(.2,.68,5),new ve({color:16734751,flatShading:!0}));o.position.set(1.1,.34,-.35),s.add(o),s.position.set(n,0,t),this.scene.add(s),this.hazards.push({id:this.nextId++,kind:"pothole",mesh:s,x:n,z:t,width:1.9,length:1.9,resolved:!1})}getOilSlickTexture(){if(this.oilTexture)return this.oilTexture;const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d");e.clearRect(0,0,256,256);const n=(r,a,o,c)=>{const l=e.createRadialGradient(r,a,8,r,a,Math.max(o,c));l.addColorStop(0,"rgba(18, 16, 28, 0.94)"),l.addColorStop(.32,"rgba(124, 58, 237, 0.84)"),l.addColorStop(.55,"rgba(6, 182, 212, 0.78)"),l.addColorStop(.76,"rgba(132, 204, 22, 0.65)"),l.addColorStop(.92,"rgba(20, 20, 30, 0.45)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),e.save(),e.translate(r,a),e.scale(1,c/o),e.fillStyle=l,e.beginPath(),e.arc(0,0,o,0,Math.PI*2),e.fill(),e.restore()};n(128,128,92,118),n(92,95,58,72),n(164,158,54,66);const s=new De(t);return s.colorSpace=pe,this.oilTexture=s,s}spawnOilSlick(t){const e=[...kn,Ta],n=e[Math.floor(Math.random()*e.length)]+(Math.random()-.5)*.4,s=new Bt,r=new Ge({map:this.getOilSlickTexture(),transparent:!0,roughness:.08,metalness:.45,clearcoat:1,depthWrite:!1}),a=new T(new ue(3,5.4),r);a.rotation.x=-Math.PI/2,a.position.y=.045,s.add(a),s.position.set(n,0,t),this.scene.add(s),this.hazards.push({id:this.nextId++,kind:"oil",mesh:s,x:n,z:t,width:2.35,length:4.5,resolved:!1})}buildPoliceOfficer(t){const e=new Bt,n=new Nt({color:988970,roughness:.72}),s=new Nt({color:12513892,roughness:.42}),r=new Nt({color:14261106,roughness:.65}),a=new Nt({color:1981066,roughness:.5}),o=new mt({color:16436245}),c=new T(new ue(.95,.95),new mt({map:Sr(),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.03,e.add(c);for(const S of[-.13,.13]){const M=new T(new te(.09,.62,6,10),n);M.position.set(S,.42,0),e.add(M)}const l=new T(new te(.24,.34,6,12),n);l.position.y=1.15,e.add(l);const h=new T(new Ht(.255,.24,.44,12),s);h.position.y=1.15,e.add(h);const u=new T(new _e(.2,12,10),r);u.position.y=1.68,e.add(u);const f=new T(new Ht(.21,.19,.15,12),a);f.position.y=1.84,e.add(f);const d=new T(new nt(.28,.04,.2),n);d.position.set(0,1.77,.16),e.add(d);const g=new T(new _e(.045,8,8),o);g.position.set(0,1.84,.2),e.add(g);const v=new T(new te(.075,.4,6,8),n);v.position.set(t?-.34:.34,1.14,0),v.rotation.z=t?.16:-.16,e.add(v);const p=new te(.075,.42,6,8);p.translate(0,.24,0);const m=new T(p,n);if(m.position.set(t?.34:-.34,1.4,0),t){const S=new T(new Ht(.035,.035,.42,8),new mt({color:16734751}));S.position.set(0,.62,0),m.add(S);const M=dn("rgba(255,120,40,1)","rgba(255,60,0,0.4)",.9,.9,.85);M.position.set(0,.72,0),m.add(M)}else{const S=new T(new _e(.085,8,8),new mt({color:16317180}));S.position.set(0,.52,0),m.add(S)}return e.add(m),{group:e,waveArm:m}}spawnAlcabala(t){const e=[-1.8,1.6,4.9],n=e[Math.floor(Math.random()*e.length)],s=n<0?-1:1,r=yl(),a=new Bt,o=new T(new ue(3.2,5.4),new mt({map:Sr(),transparent:!0,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.025,a.add(o);const c=new Bt;c.rotation.y=s*.32;const l=new T(r.suvBody,new Ge({color:990259,roughness:.26,metalness:.35,clearcoat:.9}));c.add(l);const h=new T(r.suvCabin,new Ge({color:1121584,roughness:.1,metalness:.4,clearcoat:1}));c.add(h);const u=new T(new nt(1.74,.08,2.38),new Nt({color:16317180,roughness:.3}));u.position.set(0,1.97,.58),c.add(u),a.add(c);const f=new T(new te(.11,.36,6,8),new mt({color:16720418}));f.rotation.z=Math.PI/2,f.position.set(-.4,2.12,.1),a.add(f);const d=new T(new te(.11,.36,6,8),new mt({color:2263295}));d.rotation.z=Math.PI/2,d.position.set(.4,2.12,.1),a.add(d);const g=dn("rgba(255,50,60,1)","rgba(255,0,20,0.4)",2.2,2.2,.8);g.position.set(-.4,2.18,.1),a.add(g);const v=dn("rgba(60,160,255,1)","rgba(0,90,255,0.4)",2.2,2.2,.8);v.position.set(.4,2.18,.1),a.add(v);const p=this.buildPoliceOfficer(!0);p.group.position.set(-1.25,0,2.65),a.add(p.group);const m=this.buildPoliceOfficer(!1);m.group.position.set(1.25,0,2.55),a.add(m.group);const S=new Nt({color:16734751,roughness:.5});for(let M=-2;M<=2;M++){const _=new T(new Rn(.26,.85,12),S);_.position.set(M*.95,.42,3.65),a.add(_)}a.position.set(n,0,t),this.scene.add(a),this.hazards.push({id:this.nextId++,kind:"alcabala",mesh:a,x:n,z:t,width:4.3,length:5.8,resolved:!1,sirenRed:f,sirenBlue:d,officerArms:[p.waveArm,m.waveArm]})}}const El={salsa:"🎺 SALSA BRAVA 99.1",synth:"🌆 NOCHE CARAQUEÑA 104.5",off:"🔇 RADIO APAGADA"};class Tv{constructor(){L(this,"ctx",null);L(this,"masterGain",null);L(this,"engineOsc1",null);L(this,"engineOsc2",null);L(this,"engineGain",null);L(this,"engineFilter",null);L(this,"rainGain",null);L(this,"sirenOsc",null);L(this,"sirenGain",null);L(this,"sirenTimer",0);L(this,"station","salsa");L(this,"musicTimer",0);L(this,"musicStep",0);L(this,"musicPlaying",!1);L(this,"muted",!1);L(this,"running",!1)}unlock(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.muted?0:.42,this.masterGain.connect(this.ctx.destination),this.setupEngine()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:.42,this.ctx.currentTime,.03),this.muted}setupEngine(){if(!this.ctx||!this.masterGain)return;this.engineFilter=this.ctx.createBiquadFilter(),this.engineFilter.type="lowpass",this.engineFilter.frequency.value=320,this.engineFilter.Q.value=3,this.engineGain=this.ctx.createGain(),this.engineGain.gain.value=0,this.engineOsc1=this.ctx.createOscillator(),this.engineOsc1.type="sawtooth",this.engineOsc1.frequency.value=65,this.engineOsc2=this.ctx.createOscillator(),this.engineOsc2.type="square",this.engineOsc2.frequency.value=32.5;const t=this.ctx.createGain();t.gain.value=.35,this.engineOsc1.connect(this.engineFilter),this.engineOsc2.connect(t),t.connect(this.engineFilter),this.engineFilter.connect(this.engineGain),this.engineGain.connect(this.masterGain),this.engineOsc1.start(),this.engineOsc2.start();const e=this.ctx.sampleRate*2,n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);let r=0;for(let c=0;c<e;c++){const l=Math.random()*2-1;r=(r+.06*l)/1.06,s[c]=r*2.2}const a=this.ctx.createBufferSource();a.buffer=n,a.loop=!0;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=1450,o.Q.value=.7,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,a.connect(o),o.connect(this.rainGain),this.rainGain.connect(this.masterGain),a.start(),this.sirenOsc=this.ctx.createOscillator(),this.sirenOsc.type="triangle",this.sirenOsc.frequency.value=660,this.sirenGain=this.ctx.createGain(),this.sirenGain.gain.value=0,this.sirenOsc.connect(this.sirenGain),this.sirenGain.connect(this.masterGain),this.sirenOsc.start(),this.running=!0}setSiren(t){if(!this.running||!this.ctx||!this.sirenGain||!this.sirenOsc)return;const e=this.ctx.currentTime;if(window.clearInterval(this.sirenTimer),!t){this.sirenGain.gain.setTargetAtTime(0,e,.12);return}this.sirenGain.gain.setTargetAtTime(.2,e,.12);let n=!0;const s=()=>{!this.ctx||!this.sirenOsc||(this.sirenOsc.frequency.setTargetAtTime(n?880:620,this.ctx.currentTime,.06),n=!n)};s(),this.sirenTimer=window.setInterval(s,420)}getStation(){return this.station}cycleStation(){const t=["salsa","synth","off"],e=t.indexOf(this.station);return this.station=t[(e+1)%t.length],this.musicPlaying&&this.setMusicActive(this.station!=="off"),this.station}setMusicActive(t){if(this.musicPlaying=t,window.clearInterval(this.musicTimer),!t||this.station==="off"||!this.ctx)return;this.musicStep=0;const e=this.station==="salsa"?145:125;this.musicTimer=window.setInterval(()=>{!this.ctx||!this.masterGain||this.muted||this.station==="off"||(this.station==="salsa"?this.playSalsaStep(this.musicStep):this.playSynthStep(this.musicStep),this.musicStep=(this.musicStep+1)%16)},e)}playSalsaStep(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;if([0,3,6,10,12].includes(t)){const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(1680,e),a.frequency.exponentialRampToValueAtTime(1150,e+.03),o.gain.setValueAtTime(.06,e),o.gain.exponentialRampToValueAtTime(.001,e+.04),a.connect(o),o.connect(this.masterGain),a.start(e),a.stop(e+.045)}if([0,4,8,12,14].includes(t)){const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(t%4===0?785:587,e);const c=this.ctx.createBiquadFilter();c.type="bandpass",c.frequency.value=1400,o.gain.setValueAtTime(.035,e),o.gain.exponentialRampToValueAtTime(.001,e+.07),a.connect(c),c.connect(o),o.connect(this.masterGain),a.start(e),a.stop(e+.075)}const s={0:110,3:164.81,6:130.81,8:98,11:146.83,14:123.47}[t];if(s){const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="triangle",a.frequency.setValueAtTime(s,e),o.gain.setValueAtTime(.14,e),o.gain.exponentialRampToValueAtTime(.001,e+.2),a.connect(o),o.connect(this.masterGain),a.start(e),a.stop(e+.22)}const r={2:[440,523.25],5:[440,659.25],9:[392,493.88],13:[392,587.33]};if(r[t])for(const a of r[t]){const o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(a,e),c.gain.setValueAtTime(.045,e),c.gain.exponentialRampToValueAtTime(.001,e+.12),o.connect(c),c.connect(this.masterGain),o.start(e),o.stop(e+.13)}}playSynthStep(t){if(!this.ctx||!this.masterGain)return;const e=this.ctx.currentTime;if(t%4===0){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sine",s.frequency.setValueAtTime(135,e),s.frequency.exponentialRampToValueAtTime(42,e+.11),r.gain.setValueAtTime(.18,e),r.gain.exponentialRampToValueAtTime(.001,e+.13),s.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+.14)}if(t%2===0){const s=[82.41,82.41,98,98,110,110,73.42,98],r=s[t/2%s.length],a=this.ctx.createOscillator(),o=this.ctx.createBiquadFilter(),c=this.ctx.createGain();a.type="sawtooth",a.frequency.setValueAtTime(r,e),o.type="lowpass",o.frequency.value=540,c.gain.setValueAtTime(.09,e),c.gain.exponentialRampToValueAtTime(.001,e+.16),a.connect(o),o.connect(c),c.connect(this.masterGain),a.start(e),a.stop(e+.18)}const n={0:329.63,4:392,6:493.88,10:440,12:392,14:329.63};if(n[t]){const s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="square",s.frequency.setValueAtTime(n[t],e);const a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=1200,r.gain.setValueAtTime(.032,e),r.gain.exponentialRampToValueAtTime(.001,e+.22),s.connect(a),a.connect(r),r.connect(this.masterGain),s.start(e),s.stop(e+.24)}}playRadioChirp(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(1480,t),e.frequency.setValueAtTime(1920,t+.06),n.gain.setValueAtTime(.14,t),n.gain.exponentialRampToValueAtTime(.001,t+.14),e.connect(n),n.connect(this.masterGain),e.start(t),e.stop(t+.15)}setRainAmbience(t){!this.running||!this.ctx||!this.rainGain||this.rainGain.gain.setTargetAtTime(t?.14:0,this.ctx.currentTime,.25)}updateEngine(t,e,n,s,r,a=1){if(!this.running||!this.ctx||!this.engineOsc1||!this.engineOsc2||!this.engineGain||!this.engineFilter)return;const o=this.ctx.currentTime;if(!r){this.engineGain.gain.setTargetAtTime(0,o,.08);return}const l=t*4.5%1*.55+t*.45,u=(58-s*4)*a+l*(115+s*10)*a+(n?42:0);this.engineOsc1.frequency.setTargetAtTime(u,o,.04),this.engineOsc2.frequency.setTargetAtTime(u*.5,o,.04);const f=260+l*620+(n?750:0)+s*90;this.engineFilter.frequency.setTargetAtTime(f,o,.05);const d=(e?.16:.09)+(n?.07:0);this.engineGain.gain.setTargetAtTime(d,o,.05)}playHorn(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=430-t*22,s=(r,a)=>{if(!this.ctx||!this.masterGain)return;const o=this.ctx.createOscillator(),c=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="sawtooth",c.type="square",o.frequency.setValueAtTime(n,r),c.frequency.setValueAtTime(n*1.25,r);const h=this.ctx.createBiquadFilter();h.type="bandpass",h.frequency.value=1100,h.Q.value=1.4,l.gain.setValueAtTime(.001,r),l.gain.linearRampToValueAtTime(.28,r+.015),l.gain.setValueAtTime(.25,r+a-.02),l.gain.exponentialRampToValueAtTime(.001,r+a),o.connect(h),c.connect(h),h.connect(l),l.connect(this.masterGain),o.start(r),c.start(r),o.stop(r+a+.02),c.stop(r+a+.02)};s(e,.09),s(e+.12,.2)}playNearMiss(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle";const r=Math.min(980,390+t*55);n.frequency.setValueAtTime(r,e),n.frequency.exponentialRampToValueAtTime(r*1.5,e+.14),s.gain.setValueAtTime(.22,e),s.gain.exponentialRampToValueAtTime(.001,e+.18),n.connect(s),s.connect(this.masterGain),n.start(e),n.stop(e+.2)}playStuntBonus(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime;[523.25,659.25,783.99,1046.5].forEach((n,s)=>{if(!this.ctx||!this.masterGain)return;const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(n,t+s*.045),a.gain.setValueAtTime(.16,t+s*.045),a.gain.exponentialRampToValueAtTime(.001,t+s*.045+.14),r.connect(a),a.connect(this.masterGain),r.start(t+s*.045),r.stop(t+s*.045+.15)})}playSkid(){if(!this.ctx||!this.masterGain||this.muted)return;const t=this.ctx.currentTime,e=.55,n=Math.floor(this.ctx.sampleRate*e),s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=s.getChannelData(0);for(let l=0;l<n;l++){const h=Math.sin(l/n*Math.PI);r[l]=(Math.random()*2-1)*h}const a=this.ctx.createBufferSource();a.buffer=s;const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(1650,t),o.frequency.exponentialRampToValueAtTime(920,t+e),o.Q.value=5.5;const c=this.ctx.createGain();c.gain.setValueAtTime(.24,t),c.gain.exponentialRampToValueAtTime(.001,t+e),a.connect(o),o.connect(c),c.connect(this.masterGain),a.start(t)}playCrash(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime,n=this.ctx.sampleRate*(t?.34:.18),s=this.ctx.createBuffer(1,n,this.ctx.sampleRate),r=s.getChannelData(0);for(let u=0;u<n;u++)r[u]=(Math.random()*2-1)*Math.exp(-u/(n*.35));const a=this.ctx.createBufferSource();a.buffer=s;const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=t?520:880;const c=this.ctx.createGain();c.gain.setValueAtTime(t?.45:.28,e),c.gain.exponentialRampToValueAtTime(.001,e+(t?.34:.18)),a.connect(o),o.connect(c),c.connect(this.masterGain),a.start(e);const l=this.ctx.createOscillator(),h=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(t?120:160,e),l.frequency.exponentialRampToValueAtTime(34,e+.22),h.gain.setValueAtTime(.38,e),h.gain.exponentialRampToValueAtTime(.001,e+.24),l.connect(h),h.connect(this.masterGain),l.start(e),l.stop(e+.25)}playResult(t){if(!this.ctx||!this.masterGain||this.muted)return;const e=this.ctx.currentTime;(t?[523.25,659.25,783.99,1046.5]:[349.23,311.13,277.18,233.08]).forEach((s,r)=>{if(!this.ctx||!this.masterGain)return;const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type=t?"triangle":"sawtooth";const c=e+r*.11;a.frequency.setValueAtTime(s,c),o.gain.setValueAtTime(.2,c),o.gain.exponentialRampToValueAtTime(.001,c+.26),a.connect(o),o.connect(this.masterGain),a.start(c),a.stop(c+.28)})}}class Rv{constructor(t){L(this,"scene");L(this,"root");L(this,"riderGroup");L(this,"bikeGroup");L(this,"ambulanceGroup");L(this,"sirenRed");L(this,"sirenBlue");L(this,"sirenLight");L(this,"smokePuffs",[]);L(this,"active",!1);L(this,"elapsed",0);L(this,"riderX",0);L(this,"ambulanceStartZ",-75);L(this,"ambulanceTargetZ",-3.8);L(this,"ambulanceX",3.2);this.scene=t,this.root=new Bt,this.root.visible=!1,this.riderGroup=this.buildFallenRider(),this.bikeGroup=this.buildFallenBike(13183530,16234289),this.ambulanceGroup=this.buildAmbulance(),this.root.add(this.riderGroup),this.root.add(this.bikeGroup),this.root.add(this.ambulanceGroup),this.scene.add(this.root)}buildFallenRider(){const t=new Bt,e=new ve({color:14261106,flatShading:!0}),n=new ve({color:15087942,flatShading:!0}),s=new ve({color:16769075,flatShading:!0}),r=new ve({color:2508371,flatShading:!0}),a=new ve({color:16317180,flatShading:!0}),o=new ve({color:1914199,flatShading:!0}),c=new mt({color:723986}),l=new T(new nt(.56,.24,.72),n);l.position.set(0,.14,0),t.add(l);const h=new T(new nt(.58,.26,.45),s);h.position.set(0,.145,.04),t.add(h);const u=new T(new _e(.22,8,8),o);u.position.set(.05,.21,-.54),t.add(u);const f=new T(new nt(.28,.12,.12),c);f.position.set(.05,.27,-.62),t.add(f);const d=new T(new nt(.68,.16,.18),e);d.position.set(-.56,.1,-.18),d.rotation.y=.42,t.add(d);const g=new T(new nt(.68,.16,.18),e);g.position.set(.58,.1,.12),g.rotation.y=-.35,t.add(g);const v=new T(new nt(.22,.18,.85),r);v.position.set(-.24,.11,.74),v.rotation.y=-.28,t.add(v);const p=new T(new nt(.22,.18,.85),r);p.position.set(.26,.11,.72),p.rotation.y=.34,t.add(p);const m=new T(new nt(.18,.22,.28),a);m.position.set(-.4,.13,1.15),m.rotation.y=-.3,t.add(m);const S=new T(new nt(.18,.22,.28),a);return S.position.set(.45,.13,1.12),S.rotation.y=.4,t.add(S),t}buildFallenBike(t,e){const n=new Bt,s=new ve({color:t,flatShading:!0}),r=new ve({color:e,flatShading:!0}),a=new ve({color:1776932,flatShading:!0}),o=new T(new nt(.45,.55,1.55),s);o.name="bikePrimary",o.position.set(0,.52,0),n.add(o);const c=new T(new nt(.48,.25,.65),r);c.name="bikeAccent",c.position.set(0,.82,-.15),n.add(c);const l=new T(new Ht(.03,.03,.85,6),a);l.rotation.z=Math.PI/2,l.position.set(0,.96,-.58),n.add(l);for(const h of[-.68,.68]){const u=new T(new Ht(.32,.32,.18,10),a);u.rotation.z=Math.PI/2,u.position.set(0,.32,h),n.add(u)}return n.rotation.z=Math.PI/2-.12,n.position.set(2.1,.25,-1.6),n.rotation.y=.65,n}buildAmbulance(){const t=new Bt,e=new ve({color:16317180,flatShading:!0}),n=new ve({color:14753096,flatShading:!0}),s=new ve({color:1976635,flatShading:!0}),r=new ve({color:1119e3}),a=new T(new nt(2.45,2.25,4.4),e);a.position.set(0,1.55,-.6),t.add(a);const o=new T(new nt(2.3,1.65,1.85),e);o.position.set(0,1.25,2.45),t.add(o);const c=new T(new nt(2.05,.72,.1),s);c.position.set(0,1.58,3.38),c.rotation.x=-.18,t.add(c);const l=new T(new nt(2.5,.32,6.2),n);l.position.set(0,1.05,.3),t.add(l);for(const d of[-1,1]){const g=new T(new nt(.06,.3,1),n);g.position.set(d*1.24,1.85,-.6),t.add(g);const v=new T(new nt(.06,1,.3),n);v.position.set(d*1.24,1.85,-.6),t.add(v)}const h=new T(new nt(1,.06,.32),n);h.position.set(0,2.7,-.6),t.add(h);const u=new T(new nt(.32,.06,1),n);u.position.set(0,2.7,-.6),t.add(u);const f=new mt({color:16775369});for(const d of[-1,1]){const g=new T(new nt(.42,.24,.08),f);g.position.set(d*.82,.85,3.38),t.add(g)}this.sirenRed=new T(new nt(.7,.28,.36),new mt({color:16719426})),this.sirenRed.position.set(-.45,2.82,1.25),t.add(this.sirenRed),this.sirenBlue=new T(new nt(.7,.28,.36),new mt({color:2450411})),this.sirenBlue.position.set(.45,2.82,1.25),t.add(this.sirenBlue),this.sirenLight=new Yo(16719426,14,24),this.sirenLight.position.set(0,3.4,1.5),t.add(this.sirenLight);for(const d of[-1,1])for(const g of[-1.7,2.15]){const v=new T(new Ht(.44,.44,.3,8),r);v.rotation.z=Math.PI/2,v.position.set(d*1.18,.44,g),t.add(v)}return t}start(t,e){this.active=!0,this.elapsed=0,this.riderX=Ie.clamp(t,Cr+2,Ts-2);const n=this.bikeGroup.getObjectByName("bikePrimary"),s=this.bikeGroup.getObjectByName("bikeAccent");n&&n.material.color.setHex(e.primaryColor),s&&s.material.color.setHex(e.accentColor),this.riderGroup.position.set(this.riderX,0,-2.2),this.riderGroup.rotation.y=(Math.random()-.5)*.7;const r=this.riderX>0?-1:1;this.bikeGroup.position.set(this.riderX+r*2.1,.22,-4.1),this.ambulanceX=Ie.clamp(this.riderX-r*3.1,Cr+1.8,Ts-1.8),this.ambulanceStartZ=-78,this.ambulanceTargetZ=-5.2,this.ambulanceGroup.position.set(this.ambulanceX,0,this.ambulanceStartZ),this.ambulanceGroup.rotation.y=r*.14,this.clearSmoke(),this.root.visible=!0}hide(){this.active=!1,this.root.visible=!1,this.clearSmoke()}clearSmoke(){for(const t of this.smokePuffs)this.root.remove(t.mesh);this.smokePuffs=[]}update(t,e){if(!this.active)return;this.elapsed+=t;const n=Math.min(1,this.elapsed/2.25),s=1-Math.pow(1-n,3),r=Ie.lerp(this.ambulanceStartZ,this.ambulanceTargetZ,s);this.ambulanceGroup.position.z=r;const a=n>.65&&n<.98?Math.sin((n-.65)/.33*Math.PI)*.05:0;this.ambulanceGroup.rotation.x=a;const o=Math.floor(this.elapsed*9)%2===0;if(this.sirenRed.material.color.setHex(o?16719426:3868690),this.sirenBlue.material.color.setHex(o?661309:3718648),this.sirenLight.color.setHex(o?16719426:3718648),Math.random()<t*8&&this.smokePuffs.length<18){const d=new T(new Xo(.22+Math.random()*.15,0),new mt({color:9741240,transparent:!0,opacity:.58}));d.position.copy(this.bikeGroup.position),d.position.y+=.35,this.root.add(d),this.smokePuffs.push({mesh:d,age:0,maxAge:1.5+Math.random()*.6,vx:(Math.random()-.5)*.6,vy:1.4+Math.random()*.7,vz:(Math.random()-.5)*.6})}for(let d=this.smokePuffs.length-1;d>=0;d--){const g=this.smokePuffs[d];g.age+=t,g.mesh.position.x+=g.vx*t,g.mesh.position.y+=g.vy*t,g.mesh.position.z+=g.vz*t;const v=g.age/g.maxAge,p=1+v*2.1;g.mesh.scale.setScalar(p),g.mesh.material.opacity=Math.max(0,.58*(1-v)),g.age>=g.maxAge&&(this.root.remove(g.mesh),this.smokePuffs.splice(d,1))}const c=.25+Math.min(.65,this.elapsed*.18),l=Ie.lerp(5.2,8.6,Math.min(1,this.elapsed/2.2)),h=Ie.lerp(2.2,4.4,Math.min(1,this.elapsed/2)),u=this.riderX+Math.sin(c)*l*.65,f=-2.2+Math.cos(c)*l;e.position.lerp(new U(u,h,f),Math.min(1,t*3.8)),e.fov+=(60-e.fov)*Math.min(1,t*4),e.updateProjectionMatrix(),e.lookAt(this.riderX,.75,-3.2)}}class Cv{constructor(t){L(this,"root");L(this,"bannerCanvas");L(this,"bannerTex");L(this,"customerRightArm");L(this,"customerLeftArm");L(this,"padMat");L(this,"clock",0);L(this,"deliveryZoneMinX",2);this.root=new Bt,this.root.visible=!1;const e=new Nt({color:14870768,roughness:.4,metalness:.5}),n=new mt({color:2278750});for(const M of[-1,1]){const _=new T(new nt(.65,8.2,.65),e);_.position.set(M*(Pe/2+.9),4.1,0),this.root.add(_);const I=new T(new nt(.72,7.6,.14),n);I.position.set(M*(Pe/2+.9),4.1,.3),this.root.add(I)}this.bannerCanvas=document.createElement("canvas"),this.bannerCanvas.width=512,this.bannerCanvas.height=128,this.bannerTex=new De(this.bannerCanvas),this.bannerTex.colorSpace=pe;const s=new T(new nt(12.5,2.5,.3),new mt({map:this.bannerTex}));s.position.set(0,7.8,0),this.root.add(s);const r=document.createElement("canvas");r.width=256,r.height=32;const a=r.getContext("2d");for(let M=0;M<16;M++)for(let _=0;_<2;_++)a.fillStyle=(M+_)%2===0?"#ffffff":"#111827",a.fillRect(M*16,_*16,16,16);const o=new De(r);o.colorSpace=pe;const c=new T(new ue(Pe,2.2),new mt({map:o}));c.rotation.x=-Math.PI/2,c.position.set(0,.04,0),this.root.add(c),this.padMat=new mt({color:4906624,transparent:!0,opacity:.42,depthWrite:!1});const l=new T(new ue(5.6,12),this.padMat);l.rotation.x=-Math.PI/2,l.position.set(5.5,.05,0),this.root.add(l);const h=new Bt;h.position.set(Pe/2-.55,0,-.5),h.rotation.y=-.35;const u=new Nt({color:3718648,roughness:.75,flatShading:!0}),f=new Nt({color:1976635,roughness:.85,flatShading:!0}),d=new Nt({color:14261106,roughness:.7}),g=new T(new nt(.42,.85,.24),f);g.position.y=.42,h.add(g);const v=new T(new nt(.52,.7,.28),u);v.position.y=1.18,h.add(v);const p=new T(new _e(.22,8,8),d);p.position.y=1.72,h.add(p);const m=new nt(.14,.58,.14);m.translate(0,.25,0),this.customerLeftArm=new T(m,u),this.customerLeftArm.position.set(-.34,1.44,0),h.add(this.customerLeftArm),this.customerRightArm=new T(m,u),this.customerRightArm.position.set(.34,1.44,0),h.add(this.customerRightArm);const S=new T(new Ds(.42,0),new mt({color:4906624}));S.position.set(0,2.8,0),h.add(S),this.root.add(h),t.add(this.root)}configure(t){const e=this.bannerCanvas.getContext("2d");e.fillStyle="#064e3b",e.fillRect(0,0,512,128),e.strokeStyle="#4ade80",e.lineWidth=10,e.strokeRect(6,6,500,116),e.fillStyle="#fef08a",e.font="900 22px Arial, sans-serif",e.textAlign="center",e.fillText("🏁 ZONA DE ENTREGA · FRENA A LA DERECHA 🏁",256,38),e.fillStyle="#ffffff",e.font='900 50px "Arial Black", Impact, sans-serif',e.fillText(t,256,98),this.bannerTex.needsUpdate=!0,this.root.visible=!1}hide(){this.root.visible=!1}update(t,e){if(t>260||t<-20){this.root.visible=!1;return}this.root.visible=!0,this.root.position.z=-t,this.clock+=e,this.customerLeftArm.rotation.z=2.65+Math.sin(this.clock*11)*.42,this.customerRightArm.rotation.z=-2.65-Math.sin(this.clock*11+.6)*.42,this.padMat.opacity=.34+Math.sin(this.clock*8)*.14}}const Pv=[{cargo:"chamo",cargoLabel:"Chamo Apurado",emoji:"🏃‍♂️",description:"¡Llega tarde al examen! +60% propina por chupar espejo y caballitos.",steeringWeight:1,nearMissBonusMult:1.6,fragile:!1,nervous:!1,payFactor:1.05},{cargo:"torta",cargoLabel:"Torta de Cumpleaños",emoji:"🎂",description:"¡Cero choques ni huecos sin caballito! Si llega entera, paga doble.",steeringWeight:.94,nearMissBonusMult:1.15,fragile:!0,nervous:!1,payFactor:1.35},{cargo:"bombona",cargoLabel:"Bombona de Gas",emoji:"🧯",description:"Pesa un camión y gira lento, pero el flete paga una bola.",steeringWeight:.68,nearMissBonusMult:1.25,fragile:!1,nervous:!1,payFactor:1.75},{cargo:"senora",cargoLabel:"Señora Nerviosa",emoji:"👵",description:"Se persigna si pasas muy cerca, pero da tremenda propina si llegas rápido.",steeringWeight:.96,nearMissBonusMult:1.3,fragile:!1,nervous:!0,payFactor:1.3},{cargo:"empanadas",cargoLabel:"Empanadas Calientes",emoji:"🥟",description:"⭐ VIP: ¡Se enfrían si bajas el ritmo! Mantén gas y llega calienticas (+70% bono).",steeringWeight:1,nearMissBonusMult:1.35,fragile:!1,nervous:!1,hotFood:!0,isVip:!0,minJobs:2,payFactor:1.55},{cargo:"perro",cargoLabel:"Perro en Morral",emoji:"🐶",description:"⭐ VIP: ¡Ama el viento y las piruetas! Caballitos y near-miss disparan su propina x2.2.",steeringWeight:.98,nearMissBonusMult:2.2,fragile:!1,nervous:!1,dogJoy:!0,isVip:!0,minJobs:4,payFactor:1.75}],Lv=[{name:"CHACAÍTO",dist:920,diff:1},{name:"PLAZA VZLA",dist:1050,diff:1},{name:"ALTAMIRA",dist:1220,diff:2},{name:"LAS MERCEDES",dist:1350,diff:2},{name:"LOS CORTIJOS",dist:1500,diff:2},{name:"PETARE",dist:1700,diff:3},{name:"EL VALLE",dist:1620,diff:3}];function Fh(i,t=0,e=0,n=3.8){const s=Pv.filter(d=>!d.minJobs||e>=d.minJobs||n>=(d.cargo==="perro"?4.4:4)),r=s.filter(d=>d.isVip),a=s.filter(d=>!d.isVip);let o;if(r.length>0){const d=r[Math.floor(Math.random()*r.length)],g=[...a,...r.filter(v=>v!==d)].sort(()=>Math.random()-.5).slice(0,2);o=[d,...g].sort(()=>Math.random()-.5)}else o=[...a].sort(()=>Math.random()-.5).slice(0,3);const c=[...Lv].sort(()=>Math.random()-.5).slice(0,3),l=["day","sunset","night"].sort(()=>Math.random()-.5),h=Math.floor(Math.random()*3),u=Math.max(.85,i/90),f=1+Math.max(0,(n-3.8)*.25);return o.map((d,g)=>{const v=c[g],p=l[g],m=g===h||Math.random()<.3?"rain":"clear",S=Math.round(v.dist*u/50)*50,M=i/3.6*(.76+(v.diff-1)*.05),_=Math.max(24,Math.round(S/Math.max(15,M)+(m==="rain"?9:7))),I=(p==="night"?1.18:1)*(m==="rain"?1.22:1),R=Math.round((7+v.diff*3.5+t*4.5)*d.payFactor*I*f),C=m==="rain"?" 🌧️ Asfalto mojado (+25% pago).":p==="night"?" 🌙 Tarifa nocturna (+20% pago).":"";return{id:`${Date.now()}_${g}_${Math.random().toString(36).slice(2,6)}`,destination:v.name,cargo:d.cargo,cargoLabel:d.cargoLabel,emoji:d.emoji,description:d.description+C,distanceMeters:S,timeLimitSec:_,basePay:R,difficulty:v.diff,timeOfDay:p,weather:m,isVip:d.isVip,steeringWeight:d.steeringWeight,nearMissBonusMult:d.nearMissBonusMult,fragile:d.fragile,nervous:d.nervous,hotFood:d.hotFood,dogJoy:d.dogJoy}})}function Iv(i,t){return{id:`endless_${Date.now()}`,destination:"LA FAJARDO ∞",cargo:"chamo",cargoLabel:"Modo Infinito",emoji:"♾️",description:"Sobrevive todo lo que puedas con 3 vidas. La dificultad sube cada kilómetro.",distanceMeters:9999999,timeLimitSec:99999,basePay:0,difficulty:1,timeOfDay:i,weather:t,isEndless:!0,steeringWeight:1,nearMissBonusMult:1,fragile:!1,nervous:!1}}function Bh(i){switch(i){case"day":return{label:"DÍA",icon:"☀️",clock:"11:20"};case"sunset":return{label:"ATARDECER",icon:"🌅",clock:"18:15"};case"night":return{label:"NOCHE",icon:"🌙",clock:"22:40"}}}const Dv=["¡Qué palo de agua mano, cuidado que resbala!","¡Mosca con ese asfalto jabonoso!","¡Se vino el aguacero sobre el Ávila!"],ki={chamo:{start:["¡Dale rosca mano que cierran la puerta!","¡Métele turbo que estoy tardísimo!"],nearMiss:["¡AAAAH ESA ES MI MOTO!","¡Uff le rozaste el retrovisor!","¡Qué manejo tan salvaje!"],wheelie:["¡MOTOPIRUETA EN LA FAJARDO!","¡Activa el caballito chamo!"],crash:["¡Epa epa, cuidado pues!","¡Me vas a dejar el pantalón en el asfalto!"],win:["¡Llegué a tiempo! Toma tu propina, eres un crack.","¡5 estrellas en la app hermano!"],lose:["Qué va chamo, ya cerraron...","Tardamos demasiado con esa cola."]},torta:{start:["Ojo con el merengue, lleva tres pisos...","Porfa no frenes de golpe que es pa’ mi mamá."],nearMiss:["¡Fino pero sin tumbar la caja!","¡A milímetro, qué pulso!"],wheelie:["¡Saltaste el hueco sin dañar la torta!","¡Qué técnica tan criminal!"],crash:["¡NOOO, SE APLASTÓ EL MERENGUE!","¡Ay Dios mío la torta de cumpleaños!"],win:["¡Llegó intacta! Te ganaste el cielo y un buen billete.","¡Ni una vela torcida, maestro!"],lose:["Ya se derritió el merengue en el camino...","La torta no sobrevivió la Fajardo."]},bombona:{start:["Agárrala bien atrás que esa bombona pesa.","Con calma en las curvas que vamos pesados."],nearMiss:["¡Pasa pegadito pero sin chocar el cilindro!","¡Fino, abriendo trocha!"],wheelie:["¡Caballito con bombona incluida, leyenda!","¡Qué fuerza tiene esa parrilla!"],crash:["¡EPA QUE LLEVAMOS GAS ATRÁS!","¡Cuidado que nos volvemos cohete!"],win:["¡Gracias vale, ahora sí hay arepas en casa!","¡Flete pesado cumplido al pelo!"],lose:["Se nos fue el día en la autopista con esta bombona.","Nos quedamos cortos de tiempo."]},senora:{start:["Mijo por favor despacio que yo soy nerviosa...","En el nombre del Padre, arranca pues."],nearMiss:["¡AY SANTO CRISTO, CASI NOS MATAS!","¡MIJO ESE ESPEJO ME ROZÓ LA RODILLA!","¡DIOS MÍO BÁJALE DOS!"],wheelie:["¡BAJA ESA RUEDA QUE ME DA UN INFARTO!","¡AVE MARÍA PURÍSIMA!"],crash:["¡TE LO DIJE MIJO, TE LO DIJE!","¡Ay mis vértebras!"],win:["¡Qué susto pasé pero llegué rapidísimo! Dios te bendiga, toma.","¡Bendición mijo, maneja como loco pero llega!"],lose:["Tanto susto para llegar tarde...","Ay mijo, mejor me iba en camionetica."]},empanadas:{start:["¡Acaban de salir del aceite, dale gas pa’ que no se enfríen!","¡Cazón y mechada calienticas, vuela!"],nearMiss:["¡Así se reparte empanada en Caracas!","¡Puro fuego, sigue volando!"],wheelie:["¡Con salsa de ajo y caballito incluido!","¡Qué flow de delivery!"],crash:["¡EPA SE REGÓ LA GUASACACA!","¡Cuidado con el bolso térmico!"],win:["¡Llegaron crujientes y calienticas! 5 estrellas y propina gorda.","¡Mejor delivery de Caracas!"],lose:["Se enfriaron las empanadas en la autopista...","Qué lástima, llegaron frías."]},perro:{start:["¡Guau! Firulais ama el viento en la cara.","¡Ponte los lentes Firulais que arrancamos!"],nearMiss:["🐶 ¡GUAU GUAU! (Le encantó esa esquivada)","🐶 ¡Orejas al viento, felicidad máxima!"],wheelie:["🐶 ¡PERRO PIRUETERO EN LA FAJARDO!","🐶 ¡WOOOOF! ¡Más caballito!"],crash:["🐶 ¡Auuu! Cuidado que asustaste a Firulais.","🐶 ¡Epa, suave con el perrito!"],win:["¡Firulais llegó feliz moviendo la cola! Propina VIP para ti.","¡El paseo favorito de Firulais, 5 estrellas!"],lose:["Firulais se aburrió de esperar...","No llegamos a tiempo al parque."]}};function Oi(i){return i[Math.floor(Math.random()*i.length)]}class Uv{constructor(t,e,n){L(this,"renderer");L(this,"scene");L(this,"camera");L(this,"world");L(this,"cockpit");L(this,"playerBike");L(this,"traffic");L(this,"wreck");L(this,"finishZone");L(this,"envMap");L(this,"particles");L(this,"audio");L(this,"fxCanvas");L(this,"fxCtx");L(this,"callbacks");L(this,"keys",new Set);L(this,"analogSteer",0);L(this,"autoGas",!1);L(this,"mode","menu");L(this,"cameraMode","third");L(this,"wreckActive",!1);L(this,"wreckTimer",0);L(this,"activeJob",null);L(this,"activeBike",fi[0]);L(this,"upgrades",ci());L(this,"cosmetics",Ko());L(this,"playerX",0);L(this,"lateralVel",0);L(this,"speedMs",24);L(this,"wheelieAmount",0);L(this,"wheelieActive",!1);L(this,"turboEnergy",.35);L(this,"turboActive",!1);L(this,"hornCooldown",0);L(this,"hornMaxCooldown",2);L(this,"distanceCovered",0);L(this,"timeRemaining",45);L(this,"combo",1);L(this,"comboTimer",0);L(this,"maxCombo",1);L(this,"stuntTips",0);L(this,"nearMisses",0);L(this,"wheelieDodges",0);L(this,"alcabalasDodged",0);L(this,"crashes",0);L(this,"maxLives",3);L(this,"lives",3);L(this,"integrity",100);L(this,"foodTemp",100);L(this,"dogJoy",55);L(this,"passengerStress",12);L(this,"passengerHype",35);L(this,"invulnTimer",0);L(this,"shakeIntensity",0);L(this,"skidTimer",0);L(this,"skidDir",1);L(this,"clockSec",0);L(this,"lastChatLine","¡Listo pa’ rodar!");L(this,"wheelieTickAccum",0);L(this,"endlessMilestoneEarned",0);L(this,"nextEndlessMilestone",500);L(this,"nextEndlessEventMeters",650);L(this,"trancaTriggered",!1);L(this,"piqueTriggered",!1);L(this,"piqueActive",!1);L(this,"piqueRivalMesh",null);L(this,"piqueRivalZ",-18);L(this,"piqueRivalX",3.4);L(this,"piqueRivalSpeedMs",20);L(this,"piqueRemainingMeters",0);L(this,"piqueBonusEarned",0);L(this,"piqueReward",18);L(this,"wasBrakingAtFinish",!1);L(this,"rafId",0);L(this,"lastTime",0);L(this,"handleResize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight),this.resizeFxCanvas()});L(this,"handleKeyDown",t=>{const e=t.code;if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&this.mode==="playing"&&t.preventDefault(),e==="KeyM"&&!t.repeat){this.audio.toggleMute();return}if((e==="KeyP"||e==="Escape")&&!t.repeat){this.mode==="playing"?this.setPaused(!0):this.mode==="paused"&&this.setPaused(!1);return}this.mode==="playing"&&(e==="KeyE"||e==="KeyH")&&!t.repeat&&this.triggerHorn(),this.mode==="playing"&&e==="KeyC"&&!t.repeat&&this.toggleCamera(),this.mode==="playing"&&e==="KeyR"&&!t.repeat&&this.cycleRadio(),this.keys.add(e)});L(this,"handleKeyUp",t=>{this.keys.delete(t.code)});L(this,"loop",t=>{this.rafId=requestAnimationFrame(this.loop);const e=Math.min(.05,(t-this.lastTime)/1e3);this.lastTime=t,this.clockSec+=e,this.mode==="menu"?this.updateMenuBackdrop(e,t):this.mode==="result"?this.wreckActive?(this.wreck.update(e,this.camera),this.world.update(0,e)):this.updateMenuBackdrop(e,t):this.mode==="wrecked"?(this.wreck.update(e,this.camera),this.world.update(0,e),this.fxCtx.clearRect(0,0,this.fxCanvas.width,this.fxCanvas.height),this.wreckTimer-=e,this.wreckTimer<=0&&this.finishRun(!1,"¡3 CHOQUES! TE LLEVÓ LA AMBULANCIA")):this.mode==="playing"&&this.updateGameplay(e,t),this.renderer.render(this.scene,this.camera)});this.fxCanvas=e,this.fxCtx=e.getContext("2d"),this.callbacks=n,this.audio=new Tv,this.renderer=new sv({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.toneMapping=Wl,this.renderer.toneMappingExposure=1.08,this.scene=new fh,this.camera=new We(78,window.innerWidth/window.innerHeight,.08,520),this.camera.position.set(0,2.55,4.35),this.scene.add(this.camera),this.world=new vv(this.scene),this.envMap=new pv(this.renderer),this.envMap.applyToScene(this.scene,"sunset","clear"),this.particles=new mv(this.scene),this.cockpit=new wv(this.camera),this.playerBike=new Ev(this.scene),this.traffic=new Av(this.scene),this.wreck=new Rv(this.scene),this.finishZone=new Cv(this.scene),this.traffic.seedInitialTraffic(),this.applyCameraVisibility(),this.resizeFxCanvas(),this.bindEvents(),this.lastTime=performance.now(),this.rafId=requestAnimationFrame(this.loop)}bindEvents(){window.addEventListener("resize",this.handleResize),window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp)}resizeFxCanvas(){this.fxCanvas.width=window.innerWidth,this.fxCanvas.height=window.innerHeight}setVirtualKey(t,e){e?this.keys.add(t):this.keys.delete(t)}setAnalogSteer(t){this.analogSteer=Ie.clamp(t,-1,1)}setAutoGas(t){this.autoGas=t}isAutoGas(){return this.autoGas}pressHorn(){this.mode==="playing"&&(this.audio.unlock(),this.triggerHorn())}toggleCamera(){this.mode==="playing"&&(this.cameraMode=this.cameraMode==="third"?"first":"third",this.applyCameraVisibility(),this.callbacks.onEventPopup(this.cameraMode==="third"?"🎥 CÁMARA: TERCERA PERSONA":"🎥 CÁMARA: PRIMERA PERSONA","#e2e8f0"))}cycleRadio(){if(this.mode!=="playing")return;this.audio.unlock();const t=this.audio.cycleStation();this.callbacks.onEventPopup(`📻 ${El[t]}`,"#facc15")}applyCameraVisibility(){const t=this.cameraMode==="first"&&!this.wreckActive,e=this.cameraMode==="third"&&!this.wreckActive;this.cockpit.root.visible=t,this.playerBike.setVisible(e)}setBikeLoadout(t,e,n){this.activeBike=t,this.upgrades={...e},n&&(this.cosmetics=n),this.cockpit.setBikeModel(t,this.cosmetics),this.playerBike.setBikeModel(t,this.cosmetics)}clearPiqueRival(){this.piqueRivalMesh&&(this.scene.remove(this.piqueRivalMesh),this.piqueRivalMesh=null),this.piqueActive=!1}startJob(t,e,n,s){this.audio.unlock(),this.audio.setSiren(!1),this.wreck.hide(),this.clearPiqueRival(),this.wreckActive=!1,this.camera.rotation.set(0,0,0),this.setBikeLoadout(e,n,s),this.playerBike.setCargo(t.isEndless?null:t.cargo),t.isEndless?this.finishZone.hide():this.finishZone.configure(t.destination),this.applyCameraVisibility(),this.activeJob=t,this.mode="playing",this.playerX=0,this.lateralVel=0,this.speedMs=15,this.wheelieAmount=0,this.wheelieActive=!1,this.turboEnergy=.4,this.turboActive=!1,this.hornCooldown=0,this.hornMaxCooldown=Math.max(.45,.85-n.exhaust*.09),this.distanceCovered=0,this.timeRemaining=t.timeLimitSec,this.combo=1,this.comboTimer=0,this.maxCombo=1,this.stuntTips=0,this.nearMisses=0,this.wheelieDodges=0,this.alcabalasDodged=0,this.crashes=0,this.lives=this.maxLives,this.integrity=100,this.foodTemp=100,this.dogJoy=55,this.passengerStress=10,this.passengerHype=35,this.invulnTimer=.8,this.shakeIntensity=0,this.skidTimer=0,this.wheelieTickAccum=0,this.endlessMilestoneEarned=0,this.nextEndlessMilestone=500,this.nextEndlessEventMeters=650,this.trancaTriggered=!1,this.piqueTriggered=!1,this.piqueBonusEarned=0,this.wasBrakingAtFinish=!1,this.world.setAtmosphere(t.timeOfDay,t.weather),this.envMap.applyToScene(this.scene,t.timeOfDay,t.weather),this.particles.clear(),this.cockpit.setAtmosphere(t.timeOfDay,t.weather),this.playerBike.setAtmosphere(t.timeOfDay,t.weather),this.audio.setRainAmbience(t.weather==="rain"),this.audio.setMusicActive(!0),this.traffic.clear(),this.traffic.seedInitialTraffic();const r=t.isEndless?"¡Modo Infinito! Aguanta todo lo que puedas en la Fajardo.":t.weather==="rain"&&Math.random()<.6?Oi(Dv):Oi(ki[t.cargo].start);this.sayChatter(t.isEndless?"♾️ MODO INFINITO":t.cargoLabel.toUpperCase(),r)}setPaused(t){this.mode!=="playing"&&this.mode!=="paused"||(this.mode=t?"paused":"playing",this.keys.clear(),this.callbacks.onPauseToggle(t),t?(this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setMusicActive(!1)):this.activeJob&&(this.audio.setRainAmbience(this.activeJob.weather==="rain"),this.audio.setMusicActive(!0)))}returnToMenu(){this.mode="menu",this.activeJob=null,this.keys.clear(),this.wreck.hide(),this.finishZone.hide(),this.clearPiqueRival(),this.wreckActive=!1,this.playerBike.setCargo(null),this.applyCameraVisibility(),this.camera.rotation.set(0,0,0),this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setSiren(!1),this.audio.setMusicActive(!1),this.world.setAtmosphere("sunset","clear"),this.envMap.applyToScene(this.scene,"sunset","clear"),this.particles.clear(),this.cockpit.setAtmosphere("sunset","clear"),this.playerBike.setAtmosphere("sunset","clear")}sayChatter(t,e){this.lastChatLine=e,this.callbacks.onChatter(t,e)}triggerHorn(){if(this.hornCooldown>0)return;this.hornCooldown=this.hornMaxCooldown,this.audio.playHorn(this.upgrades.exhaust),this.callbacks.onHornPulse();const t=38+this.upgrades.exhaust*9,e=.95+this.upgrades.exhaust*.24,n=.52+this.upgrades.exhaust*.09,{nudged:s,ignored:r}=this.traffic.applyHornWave(this.playerX,t,e,n);s>0?this.callbacks.onEventPopup(`📢 ¡CORNETAZO! (${s} apartados)`,"#38bdf8"):r>0&&this.callbacks.onEventPopup("😤 ¡NI TE PARARON BOLA!","#fb923c")}updateMenuBackdrop(t,e){this.world.update(16*t,t),this.traffic.update(t,16,0,!1,1);const s=Math.sin(this.clockSec*.65)*1.3,r=Math.cos(this.clockSec*.65)*.28,a=16*3.6;this.cameraMode==="third"?(this.playerBike.setVisible(!0),this.cockpit.root.visible=!1,this.playerBike.update(t,s,r,16,0,!1,!1,100,0,30,this.clockSec),this.camera.position.set(s*.85,2.55,4.35),this.camera.lookAt(s,1.05,-7),this.camera.fov=78,this.camera.updateProjectionMatrix()):(this.playerBike.setVisible(!1),this.cockpit.root.visible=!0,this.camera.position.set(s,1.42+Math.sin(this.clockSec*2.1)*.02,0),this.camera.rotation.set(.01,0,-r*.14),this.camera.fov=74,this.camera.updateProjectionMatrix(),this.cockpit.update(t,r,a,this.activeBike.baseTopSpeedKmh,0,!1,this.clockSec),this.cockpit.drawPhoneScreen({destination:"CARACAS",cargoEmoji:"🏍️",remainingMeters:0,timeRemaining:0,speedKmh:a,chatLine:"Elige tu carrerita..."},e)),this.fxCtx.clearRect(0,0,this.fxCanvas.width,this.fxCanvas.height)}updateGameplay(t,e){const n=this.activeJob;if(!n)return;const s=this.keys.has("KeyS")||this.keys.has("ArrowDown"),r=(this.keys.has("KeyW")||this.keys.has("ArrowUp")||this.autoGas)&&!s,a=this.keys.has("KeyA")||this.keys.has("ArrowLeft"),o=this.keys.has("KeyD")||this.keys.has("ArrowRight"),c=this.keys.has("Space"),l=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),h=this.activeBike,u=n.weather==="rain",f=u?Math.min(.95,.64+this.upgrades.handling*.05+h.cargoStabilityBonus*.45):1,d=Br(h,this.upgrades),g=d/3.6,v=(34+this.upgrades.turbo*8)*h.turboMult/3.6,p=h.baseAccel+this.upgrades.engine*2.8,m=(28+this.upgrades.handling*4.5)*h.handlingMult*(u?.84:1),S=h.cargoStabilityBonus+this.upgrades.rack*.08,M=Math.min(1.08,n.steeringWeight+S),_=Math.max(.2,(.42-this.upgrades.turbo*.04)/Math.sqrt(h.turboMult));l&&this.turboEnergy>.04&&!s?(this.turboActive=!0,this.turboEnergy=Math.max(0,this.turboEnergy-_*t)):this.turboActive=!1,this.wheelieActive=c&&this.speedMs>12&&!s;const I=this.wheelieActive?1:0;if(this.wheelieAmount+=(I-this.wheelieAmount)*Math.min(1,t*9),this.wheelieActive){const E=(.09+this.upgrades.turbo*.02)*t;if(this.turboEnergy=Math.min(1,this.turboEnergy+E),this.wheelieTickAccum+=t,this.wheelieTickAccum>=1.1){this.wheelieTickAccum=0;const pt=.28*this.combo*n.nearMissBonusMult;this.stuntTips+=pt,this.callbacks.onEventPopup(`🔥 ¡CABALLITO! +$${pt.toFixed(2)}`,"#fbbf24")}}else this.wheelieTickAccum=0;const R=h.maxSpeedCapKmh/3.6,C=Math.min(R,g+(this.turboActive?v:0));if(this.turboActive)this.speedMs+=p*2.2*t;else if(r)this.speedMs+=p*t;else if(s){if(this.speedMs-=m*t,n.fragile&&this.speedMs>20&&Math.random()<t*2.2){const E=Math.max(1.5,4-this.upgrades.rack*.6);this.integrity=Math.max(0,this.integrity-E)}}else this.speedMs>11.5?this.speedMs-=6.5*t:this.speedMs+=7.5*t;this.speedMs=Ie.clamp(this.speedMs,8,C);const D=this.skidTimer>0,b=(o?1:0)-(a?1:0),x=b!==0?b:this.analogSteer,P=this.wheelieActive?.56:1,H=D?.28:1,B=h.handlingMult+this.upgrades.handling*.14,q=10.6*B*M*P,J=45*B*M*f*H,k=x*q;if(this.lateralVel+=(k-this.lateralVel)*Math.min(1,t*(J/4.2)),D){const E=(this.skidDir*2.6+Math.sin(this.clockSec*15)*3.4)*Math.min(1,this.skidTimer);this.lateralVel+=E*t*4.2,this.lateralVel=Ie.clamp(this.lateralVel,-q*1.15,q*1.15)}this.playerX+=this.lateralVel*t,this.playerX<=Cr?(this.playerX=Cr,this.lateralVel=Math.max(0,this.lateralVel),this.speedMs=Math.max(12,this.speedMs-22*t),this.shakeIntensity=Math.max(this.shakeIntensity,.18),Math.random()<t*18&&this.particles.emitSparks(this.playerX-.45,.45,0,2)):this.playerX>=Ts&&(this.playerX=Ts,this.lateralVel=Math.min(0,this.lateralVel),this.speedMs=Math.max(12,this.speedMs-22*t),this.shakeIntensity=Math.max(this.shakeIntensity,.18),Math.random()<t*18&&this.particles.emitSparks(this.playerX+.45,.45,0,2)),u&&Math.random()<t*28&&this.particles.emitWaterSpray(this.playerX,0,this.speedMs),this.turboActive&&Math.random()<t*36&&this.particles.emitTurboTrail(this.playerX,0,h.accentColor),this.particles.update(t),this.hornCooldown>0&&(this.hornCooldown=Math.max(0,this.hornCooldown-t)),this.invulnTimer>0&&(this.invulnTimer=Math.max(0,this.invulnTimer-t)),this.skidTimer>0&&(this.skidTimer=Math.max(0,this.skidTimer-t)),this.shakeIntensity>0&&(this.shakeIntensity=Math.max(0,this.shakeIntensity-t*2.4)),this.comboTimer>0&&(this.comboTimer-=t,this.comboTimer<=0&&(this.combo=1));const X=this.speedMs*t;this.distanceCovered+=X,n.isEndless||(this.timeRemaining-=t),this.wasBrakingAtFinish=s,this.world.update(X,t);const z=n.isEndless?9999:Math.max(0,n.distanceMeters-this.distanceCovered);n.isEndless||this.finishZone.update(z,t);const st=Math.floor(this.distanceCovered/1e3)+1,ut=n.isEndless?Math.min(4,1+this.distanceCovered/950):n.difficulty;if(n.isEndless){if(this.distanceCovered>=this.nextEndlessMilestone){const E=3.5+(st-1)*.75;this.endlessMilestoneEarned+=E,this.audio.playStuntBonus(),this.callbacks.onEventPopup(`♾️ ¡${this.nextEndlessMilestone}m! +$${E.toFixed(2)}`,"#4ade80"),this.nextEndlessMilestone+=500}this.distanceCovered>=this.nextEndlessEventMeters&&!this.piqueActive&&(this.nextEndlessEventMeters+=720+Math.random()*240,Math.random()<.5?(this.traffic.spawnTrancaJam(),this.audio.playRadioChirp(),this.sayChatter("📻 LÍNEA MOTOTAXI","¡Mosca que se armó tremenda tranca adelante!"),this.callbacks.onEventPopup("🚗 ¡TRANCA ADELANTE! USA CORNETA O CONTRAVÍA","#fb923c")):this.startPiqueDuel(g))}else!this.trancaTriggered&&this.distanceCovered>n.distanceMeters*.28&&z>320&&(this.trancaTriggered=!0,Math.random()<.72&&(this.traffic.spawnTrancaJam(),this.audio.playRadioChirp(),this.sayChatter("📻 LÍNEA MOTOTAXI","¡Mosca muchachos, se armó una tranca adelante!"),this.callbacks.onEventPopup("🚗 ¡TRANCA ADELANTE! USA CORNETA O CONTRAVÍA","#fb923c"))),!this.piqueTriggered&&this.distanceCovered>n.distanceMeters*.45&&z>380&&(this.piqueTriggered=!0,Math.random()<.78&&this.startPiqueDuel(g));this.piqueActive&&this.piqueRivalMesh&&this.updatePiqueDuel(t,X);const ft=this.traffic.update(t,this.speedMs,this.playerX,this.wheelieAmount>.45,ut),Dt=this.playerX<Eo;Dt&&this.speedMs>18&&(this.turboEnergy=Math.min(1,this.turboEnergy+.08*t));for(const E of ft.nearMisses){this.nearMisses++;const pt=E.vehicle.oncoming?1:.5;this.combo=Math.min(6,Number((this.combo+pt).toFixed(1))),this.comboTimer=4.5,this.maxCombo=Math.max(this.maxCombo,this.combo);const Q=E.vehicle.oncoming?1.85:1,gt=(.17+E.tightness*.1)*(1+this.upgrades.turbo*.22)*Q;this.turboEnergy=Math.min(1,this.turboEnergy+gt);const ct=(.45+E.tightness*.35)*this.combo*n.nearMissBonusMult*Q;this.stuntTips+=ct,this.shakeIntensity=Math.max(this.shakeIntensity,E.vehicle.oncoming?.16:.09),this.audio.playNearMiss(this.combo+(E.vehicle.oncoming?2:0)),this.passengerHype=Math.min(100,this.passengerHype+(E.vehicle.oncoming?34:22)),this.passengerStress=Math.min(100,this.passengerStress+(n.nervous?34:10)),n.dogJoy&&(this.dogJoy=Math.min(100,this.dogJoy+16));const kt=E.vehicle.oncoming?"⚡ ¡CONTRAVÍA DE INFARTO":E.vehicle.kind==="moto"?"🏍️ ¡PIQUE DE MOTORIZADO":E.vehicle.kind==="buseta"?"¡CHUPASTE BUSETA":"¡CHUPASTE ESPEJO",xt=E.vehicle.oncoming?"#facc15":E.vehicle.kind==="moto"?"#fb923c":"#00f5d4";this.callbacks.onEventPopup(`${kt} x${this.combo.toFixed(1)}! +$${ct.toFixed(2)}`,xt),!n.isEndless&&(Math.random()<.45||n.nervous||E.vehicle.oncoming)&&this.sayChatter(n.cargoLabel.toUpperCase(),Oi(ki[n.cargo].nearMiss))}if(ft.potholeWheelies>0){this.wheelieDodges+=ft.potholeWheelies,this.combo=Math.min(6,Number((this.combo+.5).toFixed(1))),this.comboTimer=5,this.maxCombo=Math.max(this.maxCombo,this.combo),this.turboEnergy=Math.min(1,this.turboEnergy+.26);const E=1*this.combo;this.stuntTips+=E,this.audio.playStuntBonus(),n.dogJoy&&(this.dogJoy=Math.min(100,this.dogJoy+18)),this.callbacks.onEventPopup(`🏍️ ¡CABALLITO SOBRE HUECO! +$${E.toFixed(2)}`,"#fbbf24"),n.isEndless||this.sayChatter(n.cargoLabel.toUpperCase(),Oi(ki[n.cargo].wheelie))}if(ft.alcabalasDodged>0){this.alcabalasDodged+=ft.alcabalasDodged,this.combo=Math.min(6,Number((this.combo+1).toFixed(1))),this.comboTimer=5,this.maxCombo=Math.max(this.maxCombo,this.combo),this.turboEnergy=Math.min(1,this.turboEnergy+.32);const E=1.6*this.combo;this.stuntTips+=E,this.audio.playStuntBonus(),this.callbacks.onEventPopup(`🚨 ¡ALCABALA BURLADA! +$${E.toFixed(2)}`,"#a78bfa")}if(ft.oilHits>0&&(this.skidTimer=Math.max(.85,1.5-this.upgrades.handling*.14),this.skidDir=Math.random()<.5?-1:1,this.wheelieActive=!1,this.speedMs=Math.max(11,this.speedMs*.86),this.shakeIntensity=Math.max(this.shakeIntensity,.24),this.passengerStress=Math.min(100,this.passengerStress+35),this.audio.playSkid(),this.particles.emitWaterSpray(this.playerX,0,this.speedMs),this.callbacks.onEventPopup("🛢️ ¡GASOIL EN LA VÍA! ¡DERRAPANDO!","#c084fc"),n.fragile)){const E=Math.max(5,11-this.upgrades.rack*1.5);this.integrity=Math.max(0,this.integrity-E)}if(ft.potholeHits>0&&this.invulnTimer<=0&&(this.speedMs=Math.max(12,this.speedMs*.62),this.combo=1,this.comboTimer=0,this.shakeIntensity=.35,this.passengerStress=Math.min(100,this.passengerStress+28),this.passengerHype=Math.max(0,this.passengerHype-22),this.audio.playCrash(!1),this.callbacks.onDamageFlash(),this.callbacks.onEventPopup("🕳️ ¡CAÍSTE EN UN HUECO! (Usa ESPACIO)","#fb923c"),n.fragile)){const E=Math.max(10,22-this.upgrades.rack*3);this.integrity=Math.max(0,this.integrity-E)}if(ft.crashes.length>0&&this.invulnTimer<=0){const E=ft.crashes[0];this.crashes++,this.lives=Math.max(0,this.lives-1),this.invulnTimer=1.15,this.speedMs=12,this.combo=1,this.comboTimer=0,this.turboActive=!1,this.shakeIntensity=.55,this.passengerStress=100,this.passengerHype=Math.max(0,this.passengerHype-45),n.dogJoy&&(this.dogJoy=Math.max(10,this.dogJoy-26));const pt=this.playerX>=E.x?1:-1;this.lateralVel=pt*8.5,this.audio.playCrash(!0),this.particles.emitSparks(this.playerX,.65,-.5,18),this.callbacks.onDamageFlash();const Q=this.lives>0?`(${this.lives} ${this.lives===1?"vida":"vidas"})`:"(SIN VIDAS)",gt=E.source==="alcabala"?`🚨 ¡TE PARÓ LA ALCABALA! -1 VIDA ${Q}`:`💥 ¡PORRAZO! -1 VIDA ${Q}`;if(E.source==="alcabala"&&(this.timeRemaining=Math.max(0,this.timeRemaining-3)),this.callbacks.onEventPopup(gt,"#ff4d6d"),this.sayChatter(n.cargoLabel.toUpperCase(),Oi(ki[n.cargo].crash)),n.fragile){const ct=Math.max(14,30-this.upgrades.rack*4);this.integrity=Math.max(0,this.integrity-ct)}}const qt=this.speedMs*3.6,Y=Ie.clamp((this.speedMs-8)/Math.max(8,g-8),0,1.35),at=this.lateralVel/q,ot=(this.cameraMode==="third"?78:74)+Y*14+(this.turboActive?9:0);this.camera.fov+=(ot-this.camera.fov)*Math.min(1,t*8),this.camera.updateProjectionMatrix();const Pt=(Math.random()-.5)*this.shakeIntensity*.45,Ut=(Math.random()-.5)*this.shakeIntensity*.45;if(this.playerBike.update(t,this.playerX,at,this.speedMs,this.wheelieAmount,this.turboActive,s,this.integrity,this.passengerStress,this.passengerHype,this.clockSec,this.skidTimer>0?Math.min(1,this.skidTimer):0),this.cameraMode==="third"){const E=this.playerX*.92+at*.35+Pt,pt=2.48+this.wheelieAmount*.22+Ut,Q=4.35+Y*.35+(this.turboActive?.3:0);this.camera.position.x+=(E-this.camera.position.x)*Math.min(1,t*11),this.camera.position.y+=(pt-this.camera.position.y)*Math.min(1,t*10),this.camera.position.z+=(Q-this.camera.position.z)*Math.min(1,t*8),this.camera.lookAt(this.playerX+at*.85,1.15+this.wheelieAmount*.25,-14),this.camera.rotation.z=-at*.055}else{this.camera.position.set(this.playerX+Pt,1.38+this.wheelieAmount*.24+Ut,0),this.camera.rotation.y=0;const E=-at*.14;this.camera.rotation.z+=(E-this.camera.rotation.z)*Math.min(1,t*11);const pt=this.wheelieAmount*.13+(s?-.035:0);this.camera.rotation.x+=(pt-this.camera.rotation.x)*Math.min(1,t*10),this.cockpit.update(t,at,qt,d,this.wheelieAmount,this.turboActive,this.clockSec)}const It=Bh(n.timeOfDay),Gt=Math.max(0,n.distanceMeters-this.distanceCovered);if(this.cockpit.drawPhoneScreen({destination:n.destination,cargoEmoji:n.emoji,remainingMeters:Gt,timeRemaining:Math.max(0,this.timeRemaining),speedKmh:qt,chatLine:this.lastChatLine,clockText:It.clock,weatherIcon:n.weather==="rain"?"🌧️":It.icon,alertColor:this.timeRemaining<10?"#dc2626":"#128c7e"},e),this.audio.updateEngine(Y,r,this.turboActive,this.upgrades.exhaust,!0,h.enginePitchFactor),this.drawSpeedlines(qt,this.turboActive,u),n.hotFood){const E=this.speedMs/Math.max(15,g);if(this.turboActive||E>.82)this.foodTemp=Math.min(100,this.foodTemp+1.5*t);else{const pt=E<.5?5.2:2.1;this.foodTemp=Math.max(0,this.foodTemp-pt*t)}}if(n.dogJoy&&(this.wheelieActive||this.turboActive?this.dogJoy=Math.min(100,this.dogJoy+10*t):this.dogJoy=Math.max(30,this.dogJoy-2.2*t)),this.turboActive||this.wheelieActive||Dt)this.passengerHype=Math.min(100,this.passengerHype+16*t),n.nervous&&(this.passengerStress=Math.min(100,this.passengerStress+18*t));else{const E=qt>68?60:28;this.passengerHype+=(E-this.passengerHype)*Math.min(1,t*.65),this.passengerStress=Math.max(8,this.passengerStress-11*t)}const Z=u?`${It.icon}🌧️`:It.icon,rt=this.distanceCovered%500/500;this.callbacks.onHudUpdate({speedKmh:Math.round(qt),distanceCovered:Math.round(this.distanceCovered),remainingMeters:n.isEndless?Math.round(500-this.distanceCovered%500):Math.round(Gt),progressRatio:n.isEndless?rt:Math.min(1,this.distanceCovered/n.distanceMeters),timeRemaining:Math.max(0,this.timeRemaining),isEndless:!!n.isEndless,endlessLevel:st,turboRatio:this.turboEnergy,hornReadyRatio:1-this.hornCooldown/this.hornMaxCooldown,combo:this.combo,earnedSoFar:n.basePay+this.endlessMilestoneEarned+this.stuntTips+this.piqueBonusEarned,isWheelie:this.wheelieActive,isTurbo:this.turboActive,isSkidding:this.skidTimer>0,inContravia:Dt,lives:this.lives,maxLives:this.maxLives,integrity:Math.round(this.integrity),showIntegrity:n.fragile,destination:n.destination,cargoBadge:`${n.emoji} ${n.cargoLabel.toUpperCase()} · ${Z}`,radioLabel:El[this.audio.getStation()],cargoStatus:this.buildCargoLiveStatus(n,qt,st),pique:{active:this.piqueActive,remainingMeters:Math.max(0,Math.round(this.piqueRemainingMeters)),winning:this.piqueRivalZ>=0,reward:this.piqueReward}}),this.lives<=0?this.enterWreckSequence():!n.isEndless&&this.distanceCovered>=n.distanceMeters?this.finishRun(!0,"¡CARRERITA COMPLETADA!"):n.fragile&&this.integrity<=0?this.finishRun(!1,"¡LA TORTA QUEDÓ HECHA PURÉ!"):!n.isEndless&&this.timeRemaining<=0&&this.finishRun(!1,"¡SE ACABÓ EL TIEMPO!")}buildCargoLiveStatus(t,e,n=1){if(t.isEndless){const r=Math.round(this.distanceCovered%500/500*100);return this.skidTimer>0?{avatar:"🛢️",name:`MODO INFINITO · NIVEL ${n}`,stateText:"¡PISASTE GASOIL, CONTROLA!",meterLabel:"HITO 500M",meterPct:r,mood:"danger"}:{avatar:"♾️",name:`MODO INFINITO · NIVEL ${n}`,stateText:`RECORRIDO: ${Math.round(this.distanceCovered).toLocaleString()} m`,meterLabel:"HITO +$",meterPct:r,mood:n>=3?"hype":"good"}}if(t.cargo==="torta"){const r=Math.round(this.integrity);return r>=80?{avatar:"🎂",name:"TORTA DE CUMPLEAÑOS",stateText:"INTACTA · AL PELO",meterLabel:"INTEGRIDAD",meterPct:r,mood:"good"}:r>=45?{avatar:"🍰",name:"TORTA DE CUMPLEAÑOS",stateText:"MERENGUE MOVIDO",meterLabel:"INTEGRIDAD",meterPct:r,mood:"warn"}:{avatar:"🫠",name:"TORTA DE CUMPLEAÑOS",stateText:"¡CASI APLASTADA!",meterLabel:"INTEGRIDAD",meterPct:r,mood:"danger"}}if(t.cargo==="senora"){const r=Math.round(Math.max(0,100-this.passengerStress));return this.passengerStress>=72?{avatar:"😱",name:"SEÑORA NERVIOSA",stateText:"¡AY SANTO CRISTO!",meterLabel:"CALMA",meterPct:r,mood:"danger"}:this.passengerStress>=40?{avatar:"😟",name:"SEÑORA NERVIOSA",stateText:"PERSIGNÁNDOSE...",meterLabel:"CALMA",meterPct:r,mood:"warn"}:{avatar:"👵",name:"SEÑORA NERVIOSA",stateText:"TRANQUILA · BENDECIDA",meterLabel:"CALMA",meterPct:r,mood:"good"}}if(t.cargo==="bombona"){const r=Math.round(Math.max(15,100-this.passengerStress*.85));return this.passengerStress>=68?{avatar:"⚠️",name:"BOMBONA DE GAS",stateText:"¡REBOTANDO ATRÁS!",meterLabel:"ESTABILIDAD",meterPct:r,mood:"danger"}:this.passengerStress>=36?{avatar:"🧯",name:"BOMBONA DE GAS",stateText:"VIBRANDO EN PARRILLA",meterLabel:"ESTABILIDAD",meterPct:r,mood:"warn"}:{avatar:"🧯",name:"BOMBONA DE GAS",stateText:"BIEN AMARRADA",meterLabel:"ESTABILIDAD",meterPct:r,mood:"good"}}if(t.cargo==="empanadas"){const r=Math.round(this.foodTemp);return r>=72?{avatar:"🥟",name:"EMPANADAS CALIENTES",stateText:"🔥 CRUJIENDO · CALIENTICAS",meterLabel:"CALOR",meterPct:r,mood:"hype"}:r>=42?{avatar:"🥟",name:"EMPANADAS CALIENTES",stateText:"TIBIAS · ¡DALE GAS!",meterLabel:"CALOR",meterPct:r,mood:"warn"}:{avatar:"🥶",name:"EMPANADAS CALIENTES",stateText:"¡SE ESTÁN ENFRIANDO!",meterLabel:"CALOR",meterPct:r,mood:"danger"}}if(t.cargo==="perro"){const r=Math.round(this.dogJoy);return r>=75?{avatar:"🐶",name:"FIRULAIS EN MORRAL",stateText:"¡OREJAS AL VIENTO · FELIZ!",meterLabel:"ALEGRÍA",meterPct:r,mood:"hype"}:r>=45?{avatar:"🐕",name:"FIRULAIS EN MORRAL",stateText:"DISFRUTANDO EL PASEO",meterLabel:"ALEGRÍA",meterPct:r,mood:"good"}:{avatar:"🥺",name:"FIRULAIS EN MORRAL",stateText:"ASUSTADO · TIRA CABALLITO",meterLabel:"ALEGRÍA",meterPct:r,mood:"warn"}}const s=Math.round(this.passengerHype);return this.timeRemaining<10?{avatar:"😰",name:"CHAMO APURADO",stateText:"¡APURA QUE CIERRAN!",meterLabel:"ADRENALINA",meterPct:s,mood:"danger"}:s>=70||this.turboActive?{avatar:"🤩",name:"CHAMO APURADO",stateText:"¡DALE ROSCA MANO!",meterLabel:"ADRENALINA",meterPct:s,mood:"hype"}:e<55?{avatar:"😤",name:"CHAMO APURADO",stateText:"¡MÉTELE GAS PUES!",meterLabel:"ADRENALINA",meterPct:s,mood:"warn"}:{avatar:"🏃‍♂️",name:"CHAMO APURADO",stateText:"ACTIVO · BUEN RITMO",meterLabel:"ADRENALINA",meterPct:s,mood:"good"}}startPiqueDuel(t){this.clearPiqueRival(),this.piqueActive=!0,this.piqueRemainingMeters=280,this.piqueRivalX=this.playerX>1.7?-1.2:3.4,this.piqueRivalZ=-12,this.piqueRivalSpeedMs=t*.87,this.piqueRivalMesh=this.traffic.createPiqueRivalMesh(),this.piqueRivalMesh.position.set(this.piqueRivalX,0,this.piqueRivalZ),this.audio.playRadioChirp(),this.sayChatter("📻 LÍNEA MOTOTAXI",`¡Un loco en moto te reta a un PIQUE por $${this.piqueReward}!`),this.callbacks.onEventPopup(`🔥 ¡PIQUE CALLEJERO! PÁSALO POR +$${this.piqueReward}`,"#facc15")}updatePiqueDuel(t,e){if(!this.piqueRivalMesh)return;this.piqueRemainingMeters-=e;const n=this.speedMs-this.piqueRivalSpeedMs;this.piqueRivalZ=Ie.clamp(this.piqueRivalZ+n*t,-48,28);const s=this.piqueRivalX+Math.sin(this.clockSec*1.4)*1.2;this.piqueRivalMesh.position.set(s,0,this.piqueRivalZ);const r=this.piqueRivalMesh.getObjectByName("rivalBeacon");if(r&&(r.rotation.y+=t*4),this.piqueRemainingMeters<=0){const a=this.piqueRivalZ>=-1;this.clearPiqueRival(),a?(this.piqueBonusEarned+=this.piqueReward,this.audio.playStuntBonus(),this.callbacks.onEventPopup(`🏆 ¡GANASTE EL PIQUE! +$${this.piqueReward}`,"#4ade80")):this.callbacks.onEventPopup("💨 TE DEJÓ BOTADO EN EL PIQUE","#fb923c")}}enterWreckSequence(){this.mode="wrecked",this.wreckActive=!0,this.wreckTimer=3.5,this.keys.clear(),this.cockpit.root.visible=!1,this.playerBike.setVisible(!1),this.finishZone.hide(),this.clearPiqueRival(),this.traffic.clear(),this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setMusicActive(!1),this.audio.playCrash(!0),this.audio.setSiren(!0),this.wreck.start(this.playerX,this.activeBike),this.callbacks.onWreckStart()}drawSpeedlines(t,e,n){const s=this.fxCtx,r=this.fxCanvas.width,a=this.fxCanvas.height;if(s.clearRect(0,0,r,a),n){s.save(),s.strokeStyle="rgba(186, 230, 253, 0.28)",s.lineWidth=1.4;const u=34;for(let f=0;f<u;f++){const d=f*97.3,g=(d*17+this.clockSec*120)%(r+120)-60,v=(d*31+this.clockSec*(780+t*3.5))%(a+120)-60;s.beginPath(),s.moveTo(g,v),s.lineTo(g-6,v+26+t*.12),s.stroke()}s.restore()}const o=e?1:Math.max(0,(t-115)/75);if(o<=.05)return;const c=r/2,l=a*.45,h=Math.floor(14+o*26);s.save(),s.strokeStyle=e?"rgba(0, 245, 212, 0.38)":"rgba(255, 224, 150, 0.22)",s.lineWidth=e?2.4:1.5;for(let u=0;u<h;u++){const f=u/h*Math.PI*2+Math.sin(this.clockSec*25+u)*.06,d=Math.min(r,a)*(.34+u*37%10*.015),g=Math.max(r,a)*.78;s.beginPath(),s.moveTo(c+Math.cos(f)*d,l+Math.sin(f)*d),s.lineTo(c+Math.cos(f)*g,l+Math.sin(f)*g),s.stroke()}s.restore()}finishRun(t,e){const n=this.activeJob;this.mode="result",this.keys.clear(),this.clearPiqueRival(),this.audio.updateEngine(0,!1,!1,this.upgrades.exhaust,!1),this.audio.setRainAmbience(!1),this.audio.setMusicActive(!1),this.audio.playResult(t);const s=!!n.isEndless,r=s?Math.round(this.endlessMilestoneEarned*100)/100:t?n.basePay:this.lives<=0?0:Math.round(n.basePay*.12),a=!s&&t?Math.round(this.timeRemaining*.35*100)/100:0,o=Math.round(this.stuntTips*(s||t?1:.25)*100)/100;let c=0;!s&&t&&n.fragile?c=Math.round(this.integrity/100*n.basePay*.6*100)/100:!s&&t&&n.hotFood&&this.foodTemp>=68||!s&&t&&n.dogJoy&&this.dogJoy>=72?c=Math.round(n.basePay*.5*100)/100:!s&&t&&n.nervous&&this.crashes===0&&(c=Math.round(n.basePay*.35*100)/100);const l=this.playerX>=this.finishZone.deliveryZoneMinX,h=!s&&t&&(l||this.wasBrakingAtFinish)?4:0,u=this.piqueBonusEarned,f=Math.round((r+a+o+c+h+u)*100)/100,d=s?this.distanceCovered>=1500?.08:0:t?this.crashes===0?.14:.06:-.14;this.callbacks.onRunFinished({success:s?this.distanceCovered>=1e3:t,reason:s?`♾️ RECORRISTE ${Math.round(this.distanceCovered).toLocaleString()} METROS`:e,job:n,basePay:r,speedBonus:a,stuntBonus:o,integrityBonus:c,finishZoneBonus:h,piqueBonus:u,totalEarned:f,reputationDelta:d,distanceMeters:Math.round(this.distanceCovered),nearMisses:this.nearMisses,wheelieDodges:this.wheelieDodges,alcabalasDodged:this.alcabalasDodged,crashes:this.crashes,maxCombo:this.maxCombo,timeRemaining:Math.max(0,this.timeRemaining),integrity:Math.round(this.integrity)})}}class Nv{constructor(t){L(this,"enabled",!1);L(this,"listening",!1);L(this,"rawAngle",0);L(this,"zeroOffset",0);L(this,"smoothedSteer",0);L(this,"onSteerChange");L(this,"handleOrientation",t=>{if(!this.enabled||t.beta===null||t.gamma===null)return;const e=this.getScreenAngle();let n=0;e===90?n=t.beta:e===270||e===-90?n=-t.beta:e===180?n=-t.gamma:n=t.gamma,this.rawAngle=n;const s=n-this.zeroOffset,r=3.5,a=22,o=Math.abs(s);let c=0;if(o>r){const l=Math.min(1,(o-r)/(a-r));c=Math.sign(s)*Math.pow(l,1.15)}this.smoothedSteer=this.smoothedSteer*.62+c*.38,Math.abs(this.smoothedSteer)<.015&&(this.smoothedSteer=0),this.onSteerChange(this.smoothedSteer)});this.onSteerChange=t}isSupported(){return typeof window<"u"&&"DeviceOrientationEvent"in window}isEnabled(){return this.enabled}async enable(){if(!this.isSupported())return{ok:!1,reason:"Tu dispositivo no soporta giroscopio."};const t=DeviceOrientationEvent;if(typeof t.requestPermission=="function")try{if(await t.requestPermission()!=="granted")return{ok:!1,reason:"Permiso de sensores denegado en iOS."}}catch{return{ok:!1,reason:"No se pudo solicitar permiso de giroscopio."}}return this.enabled=!0,this.zeroOffset=0,this.smoothedSteer=0,this.listening||(window.addEventListener("deviceorientation",this.handleOrientation,!0),this.listening=!0),{ok:!0}}disable(){this.enabled=!1,this.smoothedSteer=0,this.onSteerChange(0)}recenter(){this.zeroOffset=this.rawAngle,this.smoothedSteer=0,this.onSteerChange(0)}getScreenAngle(){if(screen.orientation&&typeof screen.orientation.angle=="number")return screen.orientation.angle;const t=window.orientation;return typeof t=="number"?t:0}}const Ov=document.getElementById("game-canvas"),Fv=document.getElementById("fx-canvas"),Ra=document.getElementById("damage-flash"),Ca=document.getElementById("horn-ring"),kr=document.getElementById("hud"),Bv=document.getElementById("hud-cargo-badge"),kv=document.getElementById("hud-destination"),zv=document.getElementById("hud-progress-fill"),Gv=document.getElementById("hud-distance"),Al=document.getElementById("hud-integrity-wrap"),Hv=document.getElementById("hud-integrity"),Vv=document.getElementById("hud-cargo-widget"),Wv=document.getElementById("hud-cargo-avatar"),Xv=document.getElementById("hud-cargo-name"),qv=document.getElementById("hud-cargo-state"),$v=document.getElementById("hud-cargo-meter-label"),Yv=document.getElementById("hud-cargo-meter-fill"),Jv=document.getElementById("hud-cargo-meter-val"),Tl=document.getElementById("hud-timer-card"),Rl=document.getElementById("hud-timer-label"),Cl=document.getElementById("hud-timer"),Pl=document.getElementById("hud-lives"),Zv=document.getElementById("hud-run-money"),Ll=document.getElementById("hud-combo"),Kv=document.getElementById("hud-radio-pill"),jv=document.getElementById("pique-banner"),Il=document.getElementById("pique-status"),Qv=document.getElementById("pique-dist"),t_=document.getElementById("hud-turbo-fill"),e_=document.getElementById("hud-horn-fill"),Dl=document.getElementById("hud-speed"),n_=document.getElementById("hud-wheelie-badge"),i_=document.getElementById("hud-contravia-badge"),s_=document.getElementById("hud-skid-badge"),jo=document.getElementById("wreck-banner"),Ul=document.getElementById("chatter-box"),r_=document.getElementById("chatter-speaker"),a_=document.getElementById("chatter-text"),ms=document.getElementById("event-feed"),zr=document.getElementById("menu-overlay"),o_=document.getElementById("menu-reputation"),c_=document.getElementById("menu-bank"),l_=document.getElementById("menu-bike-name"),Pa=document.getElementById("dispatch-vip-hint"),Nl=document.getElementById("jobs-grid"),h_=document.getElementById("endless-record"),d_=document.getElementById("endless-climate"),u_=document.getElementById("btn-start-endless"),Ol=document.getElementById("bikes-grid"),f_=document.getElementById("garage-owned-count"),p_=document.getElementById("garage-taller-title"),m_=document.getElementById("garage-lock-note"),Fl=document.getElementById("taller-grid"),Bl=document.getElementById("cosmetics-wrap"),g_=document.getElementById("btn-reroll"),v_=document.getElementById("btn-reset-save"),kh=document.getElementById("btn-mute-menu"),Gr=document.getElementById("result-overlay"),kl=document.getElementById("result-badge"),__=document.getElementById("result-title"),zl=document.getElementById("result-quote"),x_=document.getElementById("result-breakdown"),M_=document.getElementById("result-total-amount"),y_=document.getElementById("btn-next-job"),S_=document.getElementById("btn-go-taller"),Rs=document.getElementById("pause-overlay"),b_=document.getElementById("btn-resume"),w_=document.getElementById("btn-abort"),To=document.getElementById("rotate-overlay"),E_=document.getElementById("btn-dismiss-rotate"),A_=document.getElementById("touch-controls"),Ro=document.getElementById("btn-menu-tilt"),Co=document.getElementById("t-tilt-toggle"),Gl=document.getElementById("t-autogas"),T_=document.getElementById("tilt-dot");let et=bv(),pn=et.selectedBikeId,zh=Fh(Gh(),Hh(),et.completedJobs,et.reputation),Hl=0;function Gh(){const i=Pn(et.selectedBikeId);return Br(i,et.bikeUpgrades[i.id])}function Hh(){return Pn(et.selectedBikeId).tierIndex}function Wi(){zh=Fh(Gh(),Hh(),et.completedJobs,et.reputation)}const Yt=new Uv(Ov,Fv,{onHudUpdate:R_,onEventPopup:Xi,onChatter:C_,onDamageFlash:P_,onHornPulse:L_,onWreckStart:()=>{kr.classList.add("hidden"),Rs.classList.add("hidden"),jo.classList.remove("hidden")},onRunFinished:I_,onPauseToggle:i=>{Rs.classList.toggle("hidden",!i)}});Yt.setBikeLoadout(Pn(et.selectedBikeId),et.bikeUpgrades[et.selectedBikeId],et.cosmetics);function R_(i){Bv.textContent=i.cargoBadge,kv.textContent=i.destination,zv.style.width=`${(i.progressRatio*100).toFixed(1)}%`,Gv.textContent=i.isEndless?`Faltan ${i.remainingMeters} m pa’ hito`:`${i.remainingMeters.toLocaleString()} m`,Al.classList.toggle("hidden",!i.showIntegrity),i.showIntegrity&&(Hv.textContent=`${i.integrity}%`,Al.style.color=i.integrity<45?"#ff4d6d":"#fde047");const t=i.cargoStatus;Vv.className=`hud-card hud-cargo-widget mood-${t.mood}`,Wv.textContent=t.avatar,Xv.textContent=t.name,qv.textContent=t.stateText,$v.textContent=t.meterLabel,Yv.style.width=`${t.meterPct}%`,Jv.textContent=`${t.meterPct}%`,i.isEndless?(Rl.textContent=`DISTANCIA · NVL ${i.endlessLevel}`,Cl.textContent=`${i.distanceCovered.toLocaleString()}m`,Tl.classList.toggle("urgent",i.lives===1)):(Rl.textContent="TIEMPO",Cl.textContent=i.timeRemaining.toFixed(1),Tl.classList.toggle("urgent",i.timeRemaining<10||i.lives===1)),Pl.textContent="❤️".repeat(i.lives)+"🖤".repeat(Math.max(0,i.maxLives-i.lives)),Pl.classList.toggle("low-lives",i.lives===1),Zv.textContent=`$${i.earnedSoFar.toFixed(2)}`,Ll.textContent=`x${i.combo.toFixed(1)}`,Ll.classList.toggle("hot",i.combo>=2.5),Kv.innerHTML=`${i.radioLabel} <kbd>R</kbd>`,jv.classList.toggle("hidden",!i.pique.active),i.pique.active&&(Il.textContent=i.pique.winning?"🏆 ¡VAS GANANDO!":"💨 ¡METE GAS, TE PASA!",Il.style.color=i.pique.winning?"#4ade80":"#fb923c",Qv.textContent=`${i.pique.remainingMeters} m`),t_.style.width=`${(i.turboRatio*100).toFixed(1)}%`,e_.style.width=`${(i.hornReadyRatio*100).toFixed(1)}%`,Dl.textContent=String(i.speedKmh),Dl.classList.toggle("turbo-speed",i.isTurbo),n_.classList.toggle("hidden",!i.isWheelie),i_.classList.toggle("hidden",!i.inContravia),s_.classList.toggle("hidden",!i.isSkidding)}function Xi(i,t){const e=document.createElement("div");for(e.className="event-pill",e.style.borderColor=t,e.style.color=t,e.textContent=i,ms.appendChild(e);ms.children.length>4;)ms.removeChild(ms.firstChild);window.setTimeout(()=>{e.remove()},1450)}function C_(i,t){r_.textContent=i,a_.textContent=`"${t}"`,Ul.classList.remove("hidden"),window.clearTimeout(Hl),Hl=window.setTimeout(()=>{Ul.classList.add("hidden")},3100)}function P_(){Ra.classList.remove("active"),Ra.offsetWidth,Ra.classList.add("active")}function L_(){Ca.classList.remove("active"),Ca.offsetWidth,Ca.classList.add("active")}function I_(i){kr.classList.add("hidden"),Rs.classList.add("hidden"),jo.classList.add("hidden");const t=!!i.job.isEndless;et.bank=Math.round((et.bank+i.totalEarned)*100)/100,!t&&i.success&&et.completedJobs++,i.maxCombo>et.bestCombo&&(et.bestCombo=i.maxCombo);let e=!1;if(t&&i.distanceMeters>et.bestEndlessMeters&&(et.bestEndlessMeters=i.distanceMeters,e=!0),et.reputation=Math.round(Math.max(3,Math.min(5,et.reputation+i.reputationDelta))*100)/100,Vi(et),kl.textContent=i.reason,kl.className=`result-badge ${i.success?"win":"fail"}`,__.textContent=t?e?"🏆 ¡NUEVO RÉCORD INFINITO!":"FIN DEL RECORRIDO INFINITO":i.success?`LLEGASTE A ${i.job.destination}`:`NO LLEGASTE A ${i.job.destination}`,t)zl.textContent=e?`"¡${i.distanceMeters.toLocaleString()} metros en la Fajardo! ¡Nuevo récord personal!"`:`"Récord personal actual: ${et.bestEndlessMeters.toLocaleString()} m"`;else{const r=i.success?ki[i.job.cargo].win:ki[i.job.cargo].lose;zl.textContent=`"${Oi(r)}"`}const n=[[t?"Bonos por hitos (c/500m)":"Tarifa de carrerita",`$${i.basePay.toFixed(2)}`]];t||n.push(["Bono de rapidez",`+$${i.speedBonus.toFixed(2)}`]),n.push([`Chupar espejo (${i.nearMisses}) & piruetas`,`+$${i.stuntBonus.toFixed(2)}`]),i.integrityBonus>0&&n.push(["Bono VIP / entrega impecable",`+$${i.integrityBonus.toFixed(2)}`]),i.finishZoneBonus>0&&n.push(["🎯 Frenada en zona de entrega",`+$${i.finishZoneBonus.toFixed(2)}`]),i.piqueBonus>0&&n.push(["🏆 Pique callejero ganado",`+$${i.piqueBonus.toFixed(2)}`]);const s=i.reputationDelta>=0?"+":"";n.push(["⭐ Reputación en Moto-App",`${et.reputation.toFixed(2)} (${s}${i.reputationDelta.toFixed(2)})`]),n.push(["Choques sufridos",`${i.crashes} / 3`]),n.push(["Combo máximo / Huecos en caballito",`x${i.maxCombo.toFixed(1)} · ${i.wheelieDodges}`]),x_.innerHTML=n.map(([r,a])=>`<div class="bd-row"><span>${r}</span><strong>${a}</strong></div>`).join(""),M_.textContent=`+$${i.totalEarned.toFixed(2)}`,Gr.classList.remove("hidden"),Wi(),tn()}function Vh(i){const t=Pn(et.selectedBikeId),e=et.bikeUpgrades[t.id];pn=t.id,zr.classList.add("hidden"),Gr.classList.add("hidden"),Rs.classList.add("hidden"),jo.classList.add("hidden"),ms.innerHTML="",kr.classList.remove("hidden"),Yt.startJob(i,t,e,et.cosmetics)}function tn(){const i=Pn(et.selectedBikeId),t=Pn(pn),e=et.ownedBikes.includes(t.id),n=et.bikeUpgrades[t.id],s=_v(et.reputation,et.completedJobs);o_.textContent=`⭐ ${et.reputation.toFixed(1)} · ${s}`,c_.textContent=`$${et.bank.toFixed(2)}`,l_.textContent=i.name,h_.textContent=`🏆 Récord personal: ${et.bestEndlessMeters.toLocaleString()} m`,kh.textContent=Yt.audio.isMuted()?"🔇":"🔊",et.completedJobs<2&&et.reputation<4?Pa.textContent=`Completa ${2-et.completedJobs} carreritas más para desbloquear pedidos VIP (🥟 Empanadas y 🐶 Perro en Morral):`:et.completedJobs<4&&et.reputation<4.4?Pa.textContent=`⭐ ¡Empanadas VIP desbloqueadas! Sube a 4.4⭐ o completa ${Math.max(1,4-et.completedJobs)} más para 🐶 Perro en Morral:`:Pa.textContent="⭐ ¡Todos los pedidos VIP activos! Reputación alta aumenta las tarifas:",Nl.innerHTML="";for(const r of zh){const a=document.createElement("div");a.className=`job-card ${r.isVip?"vip-job":""}`;const o="★".repeat(r.difficulty)+"☆".repeat(3-r.difficulty),c=Bh(r.timeOfDay),l=r.weather==="rain"?'<span class="cond-chip rain">🌧️ LLUVIA</span>':"",h=r.isVip?'<span class="cond-chip vip">⭐ VIP</span>':"";a.innerHTML=`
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
    `,a.querySelector(".btn-accept").addEventListener("click",()=>Vh(r)),Nl.appendChild(a)}f_.textContent=`${et.ownedBikes.length} / ${fi.length} MOTOS`,Ol.innerHTML="";for(const r of fi){const a=et.ownedBikes.includes(r.id),o=et.selectedBikeId===r.id,c=pn===r.id,l=et.bikeUpgrades[r.id],h=Br(r,l),u=Math.min(100,Math.round(h/255*100)),f=Math.min(100,Math.round((r.handlingMult+l.handling*.14)/2*100)),d=Math.min(100,Math.round((r.turboMult+l.turbo*.18)/2.3*100)),g=l.engine+l.handling+l.exhaust+l.turbo+l.rack,v=!a&&et.bank>=r.price,p=document.createElement("div");p.className=`bike-card ${c?"inspecting":""} ${o?"equipped":""} ${a?"":"locked"}`;let m="";o?m='<button class="btn-bike-action equipped" disabled>✅ EQUIPADA</button>':a?m='<button class="btn-bike-action equip">🏍️ USAR MOTO</button>':m=`<button class="btn-bike-action buy" ${v?"":"disabled"}>💰 COMPRAR · $${r.price}</button>`,p.innerHTML=`
      <div class="bike-stripe" style="background: linear-gradient(90deg, ${r.swatchHex}, ${r.accentHex});"></div>
      <div class="bike-card-head">
        <div>
          <div class="bike-tag">${r.tag}</div>
          <div class="bike-name">${r.name}</div>
        </div>
        <span class="bike-status-pill ${o?"eq":a?"own":"lck"}">
          ${o?"EN USO":a?`TUNE ${g}/20`:`$${r.price}`}
        </span>
      </div>
      <p class="bike-desc">${r.description}</p>
      <div class="bike-bars">
        <div class="bbar-row"><span>VEL</span><div class="bbar"><i style="width:${u}%"></i></div><b>${h}</b></div>
        <div class="bbar-row"><span>MAN</span><div class="bbar"><i style="width:${f}%"></i></div></div>
        <div class="bbar-row"><span>TUR</span><div class="bbar"><i style="width:${d}%"></i></div></div>
      </div>
      ${m}
    `,p.addEventListener("click",M=>{M.target.closest("button")||(pn=r.id,Yt.setBikeLoadout(r,et.bikeUpgrades[r.id],et.cosmetics),tn())});const S=p.querySelector(".btn-bike-action");a?o||S.addEventListener("click",()=>{Yt.audio.unlock(),Yt.audio.playStuntBonus(),et.selectedBikeId=r.id,pn=r.id,Vi(et),Yt.setBikeLoadout(r,et.bikeUpgrades[r.id],et.cosmetics),Wi(),tn()}):S.addEventListener("click",()=>{et.bank<r.price||(Yt.audio.unlock(),Yt.audio.playResult(!0),et.bank=Math.round((et.bank-r.price)*100)/100,et.ownedBikes.push(r.id),et.selectedBikeId=r.id,pn=r.id,Vi(et),Yt.setBikeLoadout(r,et.bikeUpgrades[r.id],et.cosmetics),Wi(),tn())}),Ol.appendChild(p)}p_.textContent=`🔧 MEJORAS PARA: ${t.name}`,m_.classList.toggle("hidden",e),Fl.innerHTML="";for(const r of xv){const a=n[r.key],o=a>=r.baseCosts.length,c=o?0:Mv(r,t,a),l=e&&!o&&et.bank>=c,h=Array.from({length:r.baseCosts.length},(d,g)=>`<span class="pip ${g<a?"filled":""}"></span>`).join(""),u=document.createElement("div");u.className=`taller-card ${e?"":"locked-taller"}`,u.innerHTML=`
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
    `;const f=u.querySelector(".btn-buy");e&&!o&&f.addEventListener("click",()=>{et.bank<c||(Yt.audio.unlock(),Yt.audio.playStuntBonus(),et.bank=Math.round((et.bank-c)*100)/100,et.bikeUpgrades[t.id][r.key]=a+1,Vi(et),t.id===et.selectedBikeId&&(Yt.setBikeLoadout(t,et.bikeUpgrades[t.id],et.cosmetics),r.key==="engine"&&Wi()),tn())}),Fl.appendChild(u)}D_()}function D_(){Bl.innerHTML="";const i=(e,n,s,r,a)=>{const o=document.createElement("div");o.className="cos-group",o.innerHTML=`<div class="cos-title">${e}</div><div class="cos-row"></div>`;const c=o.querySelector(".cos-row");for(const l of n){const h=r.includes(l.id),u=s===l.id,f=!h&&et.bank>=l.price,d=document.createElement("button");d.className=`cos-chip ${u?"active":""} ${!h&&!f?"cant-buy":""}`,d.disabled=!h&&!f,d.innerHTML=`
        <span class="cos-dot" style="background:${l.swatch}"></span>
        <span>${l.name}</span>
        <strong>${u?"✓":h?"USAR":`$${l.price}`}</strong>
      `,d.addEventListener("click",()=>a(l.id,l.price,h)),c.appendChild(d)}Bl.appendChild(o)},t=()=>{Vi(et);const e=Pn(pn);Yt.setBikeLoadout(e,et.bikeUpgrades[e.id],et.cosmetics),tn()};i("🎨 Pintura",Zo,et.cosmetics.paint,et.cosmetics.ownedPaints,(e,n,s)=>{if(Yt.audio.unlock(),!s){if(et.bank<n)return;et.bank=Math.round((et.bank-n)*100)/100,et.cosmetics.ownedPaints.push(e)}et.cosmetics.paint=e,Yt.audio.playStuntBonus(),t()}),i("✨ Neón Inferior",Dh,et.cosmetics.neon,et.cosmetics.ownedNeons,(e,n,s)=>{if(Yt.audio.unlock(),!s){if(et.bank<n)return;et.bank=Math.round((et.bank-n)*100)/100,et.cosmetics.ownedNeons.push(e)}et.cosmetics.neon=e,Yt.audio.playStuntBonus(),t()}),i("🪖 Casco y Chaleco",Uh,et.cosmetics.gear,et.cosmetics.ownedGears,(e,n,s)=>{if(Yt.audio.unlock(),!s){if(et.bank<n)return;et.bank=Math.round((et.bank-n)*100)/100,et.cosmetics.ownedGears.push(e)}et.cosmetics.gear=e,Yt.audio.playStuntBonus(),t()})}function Qo(i){if(document.querySelectorAll(".tab-btn[data-tab]").forEach(t=>{t.classList.toggle("active",t.getAttribute("data-tab")===i)}),document.querySelectorAll(".tab-panel").forEach(t=>{t.classList.toggle("active",t.id===`tab-${i}`)}),i==="dispatch"){pn=et.selectedBikeId;const t=Pn(et.selectedBikeId);Yt.setBikeLoadout(t,et.bikeUpgrades[t.id],et.cosmetics)}}document.querySelectorAll(".tab-btn[data-tab]").forEach(i=>{i.addEventListener("click",()=>Qo(i.getAttribute("data-tab")))});g_.addEventListener("click",()=>{Wi(),tn()});u_.addEventListener("click",()=>{const i=d_.value;let t="sunset",e="clear";if(i==="random"){const n=["day","sunset","night"];t=n[Math.floor(Math.random()*n.length)],e=Math.random()<.38?"rain":"clear"}else{const[n,s]=i.split("_");t=n,e=s}Vh(Iv(t,e))});kh.addEventListener("click",()=>{Yt.audio.unlock(),Yt.audio.toggleMute(),tn()});v_.addEventListener("click",()=>{if(!window.confirm("¿Reiniciar tu plata, reputación, motos compradas y cosméticos?"))return;et=Ao(),pn=et.selectedBikeId,Vi(et);const i=Pn(et.selectedBikeId);Yt.setBikeLoadout(i,et.bikeUpgrades[i.id],et.cosmetics),Wi(),tn()});y_.addEventListener("click",()=>{Gr.classList.add("hidden"),Yt.returnToMenu(),Qo("dispatch"),zr.classList.remove("hidden")});S_.addEventListener("click",()=>{Gr.classList.add("hidden"),Yt.returnToMenu(),pn=et.selectedBikeId,Qo("garage"),tn(),zr.classList.remove("hidden")});b_.addEventListener("click",()=>Yt.setPaused(!1));w_.addEventListener("click",()=>{Rs.classList.add("hidden"),kr.classList.add("hidden"),Yt.returnToMenu(),tn(),zr.classList.remove("hidden")});const Wh="ontouchstart"in window||navigator.maxTouchPoints>0||window.matchMedia("(pointer: coarse)").matches;Wh&&document.body.classList.add("is-touch");let Xh=!1;function tc(){if(!Wh||Xh){To.classList.add("hidden");return}const i=window.innerHeight>window.innerWidth*1.05;To.classList.toggle("hidden",!i)}E_.addEventListener("click",()=>{Xh=!0,To.classList.add("hidden")});window.addEventListener("resize",tc);window.addEventListener("orientationchange",tc);tc();A_.addEventListener("contextmenu",i=>i.preventDefault());const Pr=new Set;document.querySelectorAll("#touch-controls [data-hold]").forEach(i=>{const t=i.getAttribute("data-hold"),e=s=>{s.preventDefault(),Yt.audio.unlock();try{i.setPointerCapture(s.pointerId)}catch{}i.classList.add("pressed"),Pr.add(t),Yt.setVirtualKey(t,!0)},n=s=>{s.preventDefault(),i.classList.remove("pressed"),Pr.delete(t),Yt.setVirtualKey(t,!1)};i.addEventListener("pointerdown",e),i.addEventListener("pointerup",n),i.addEventListener("pointercancel",n),i.addEventListener("lostpointercapture",n)});const pi=(i,t)=>{const e=document.getElementById(i);if(!e)return;e.addEventListener("pointerdown",s=>{s.preventDefault(),e.classList.add("pressed"),t()});const n=()=>e.classList.remove("pressed");e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n)};pi("t-horn-btn",()=>Yt.pressHorn());pi("t-horn-tilt",()=>Yt.pressHorn());pi("t-cam",()=>Yt.toggleCamera());pi("t-radio",()=>Yt.cycleRadio());pi("t-pause",()=>Yt.setPaused(!0));const ys=new Nv(i=>{Yt.setAnalogSteer(i);const t=50+i*42;T_.style.left=`${t.toFixed(1)}%`});function Lr(){const i=ys.isEnabled();document.body.classList.toggle("tilt-mode",i),Ro.textContent=i?"📱 Giroscopio: ON":"📱 Giroscopio: OFF",Ro.classList.toggle("active-toggle",i),Co.classList.toggle("active-toggle",i),Co.innerHTML=i?"📱<small>ON</small>":"📱<small>GIRO</small>";const t=Yt.isAutoGas();Gl.classList.toggle("active-toggle",t),Gl.innerHTML=t?"🔄<small>AUTO ON</small>":"🔄<small>AUTO</small>"}async function qh(){if(Yt.audio.unlock(),ys.isEnabled()){ys.disable(),Lr(),Xi("🎮 DIRECCIÓN POR BOTONES","#e2e8f0");return}const i=await ys.enable();if(!i.ok){Xi(`⚠️ ${i.reason??"Giroscopio no disponible"}`,"#fb923c"),window.alert(i.reason??"No se pudo activar el giroscopio en este navegador.");return}Yt.setAutoGas(!0),Lr(),Xi("📱 ¡GIROSCOPIO + AUTO-GAS ACTIVADOS!","#00f5d4")}Ro.addEventListener("click",()=>{qh()});Co.addEventListener("pointerdown",i=>{i.preventDefault(),qh()});pi("t-recenter",()=>{ys.recenter(),Xi("⚖️ GIROSCOPIO CALIBRADO","#38bdf8")});pi("t-autogas",()=>{const i=!Yt.isAutoGas();Yt.setAutoGas(i),Lr(),Xi(i?"⚡ AUTO-GAS ACTIVADO":"⚡ AUTO-GAS APAGADO","#4ade80")});Lr();window.addEventListener("blur",()=>{for(const i of Pr)Yt.setVirtualKey(i,!1);Pr.clear(),document.querySelectorAll("#touch-controls .pressed").forEach(i=>i.classList.remove("pressed"))});tn();
